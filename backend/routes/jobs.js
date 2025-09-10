const express = require('express');
const router = express.Router();
const { db } = require('../firebaseAdmin');
const { check, validationResult } = require('express-validator');

// @route   POST /api/jobs
// @desc    Recruiter creates a job
// @access  Private (Recruiter only)
router.post(
  '/',
  [
    check('title', 'Title is required').not().isEmpty(),
    check('description', 'Description is required').not().isEmpty(),
  ],
  async (req, res) => {
    if (req.user.role !== 'recruiter') {
      return res.status(403).json({ msg: 'Forbidden: Only recruiters can post jobs' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { title, description, skills, salary, location } = req.body;

      const newJob = {
        title,
        description,
        skills,
        salary,
        location,
        recruiterId: req.user.id,
        recruiterName: req.user.name || 'Recruiter',
        createdAt: new Date().toISOString(),
      };

      const docRef = await db.collection('jobs').add(newJob);
      res.status(201).json({ id: docRef.id, ...newJob });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   GET /api/jobs/:jobId/applicants
// @desc    Get applicants for a job (Recruiter only)
// @access  Private
router.get('/:jobId/applicants', async (req, res) => {
  if (req.user.role !== 'recruiter') {
    return res.status(403).json({ msg: 'Forbidden: Only recruiters can view applicants' });
  }

  try {
    const { jobId } = req.params;
    const jobDoc = await db.collection('jobs').doc(jobId).get();

    if (!jobDoc.exists || jobDoc.data().recruiterId !== req.user.id) {
      return res.status(403).json({ msg: 'Forbidden: You cannot access these applicants' });
    }

    const applicationsSnapshot = await db.collection('applications')
      .where('jobId', '==', jobId)
      .get();

    const applicants = applicationsSnapshot.docs.map(doc => ({
      applicationId: doc.id,
      ...doc.data(),
    }));

    res.json(applicants);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
