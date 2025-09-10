const express = require('express');
const router = express.Router();
const { db } = require('../firebaseAdmin');
const { check, validationResult } = require('express-validator');

// @route   POST /api/applications
// @desc    Apply for a job
// @access  Private (Job Seeker only)
router.post(
  '/',
  [
    check('jobId', 'Job ID is required').not().isEmpty(),
    check('resumeUrl', 'Resume URL is required').isURL(),
  ],
  async (req, res) => {
    if (req.user.role !== 'jobSeeker') {
      return res.status(403).json({ msg: 'Forbidden: Only job seekers can apply' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { jobId, resumeUrl } = req.body;

    try {
      const existingApplication = await db.collection('applications')
        .where('jobId', '==', jobId)
        .where('jobSeekerId', '==', req.user.id)
        .get();

      if (!existingApplication.empty) {
        return res.status(400).json({ msg: 'You have already applied for this job' });
      }

      const newApplication = {
        jobId,
        jobSeekerId: req.user.id,
        resumeUrl,
        status: 'applied',
        appliedAt: new Date().toISOString(),
      };

      const docRef = await db.collection('applications').add(newApplication);
      res.status(201).json({ id: docRef.id, ...newApplication });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   PUT /api/applications/:appId/status
// @desc    Update application status
// @access  Private (Recruiter only)
router.put('/:appId/status',
  [check('status', 'Status is required').isIn(['shortlisted', 'rejected', 'applied'])],
  async (req, res) => {
    if (req.user.role !== 'recruiter') {
      return res.status(403).json({ msg: 'Forbidden: Only recruiters can update status' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { appId } = req.params;
      const { status } = req.body;

      const appRef = db.collection('applications').doc(appId);
      const appDoc = await appRef.get();

      if (!appDoc.exists) {
        return res.status(404).json({ msg: 'Application not found' });
      }

      const jobDoc = await db.collection('jobs').doc(appDoc.data().jobId).get();
      if (!jobDoc.exists || jobDoc.data().recruiterId !== req.user.id) {
        return res.status(403).json({ msg: 'Forbidden: You cannot update this application' });
      }

      await appRef.update({ status });
      res.json({ msg: 'Application status updated', id: appId, status });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

module.exports = router;
