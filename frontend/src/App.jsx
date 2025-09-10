import React, { useState, useEffect } from 'react';

// --- Self-contained SVG components ---
const CheckCircle = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-8.69" />
    <path d="M22 4 12 14.01l-3-3" />
  </svg>
);
const Star = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const PenTool = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 19l7-7 3 3-7 7-3-3z" />
    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z" />
    <path d="M2 2l7.586 7.586" />
  </svg>
);
const Code = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);
const Settings = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2-0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const DollarSign = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" x2="12" y1="2" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
const TrendingUp = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);
const Users = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M6 3v1.87a4 4 0 0 1 3 3.87" />
  </svg>
);
const Heart = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.66 0-3.32 1-4.5 2-1.18-1-2.84-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);
const BarChart2 = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" x2="18" y1="20" y2="10" />
    <line x1="12" x2="12" y1="20" y2="4" />
    <line x1="6" x2="6" y1="20" y2="14" />
  </svg>
);
const Search = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const Menu = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);
const X = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);


// --- UI Components ---

const Notification = ({ message, onClose }) => {
    if (!message) return null;

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000); // Auto-close after 3 seconds
        return () => clearTimeout(timer);
    }, [message, onClose]);

    return (
        <div className="fixed top-5 right-5 bg-teal-500 text-white py-3 px-5 rounded-lg shadow-lg flex items-center z-50 animate-slide-in">
            <CheckCircle className="w-6 h-6 mr-3" />
            <span>{message}</span>
        </div>
    );
};

const MobileNav = ({ isOpen, onClose, setNotification }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center animate-fade-in">
            <button onClick={onClose} className="absolute top-5 right-5 text-gray-600 hover:text-teal-500">
                <X className="w-8 h-8" />
            </button>
            <nav className="flex flex-col items-center space-y-8">
                <a href="#" onClick={onClose} className="text-2xl text-gray-700 hover:text-teal-500 font-semibold">Jobs</a>
                <a href="#" onClick={onClose} className="text-2xl text-gray-700 hover:text-teal-500 font-semibold">Companies</a>
                <a href="#" onClick={onClose} className="text-2xl text-gray-700 hover:text-teal-500 font-semibold">Employers</a>
                <a href="#" onClick={onClose} className="text-2xl text-gray-700 hover:text-teal-500 font-semibold">Career Advice</a>
            </nav>
            <div className="mt-12 flex flex-col items-center space-y-4">
                 <button onClick={() => { setNotification("Login modal would appear here!"); onClose(); }} className="text-2xl text-gray-700 hover:text-teal-500 font-semibold">Login</button>
                 <button onClick={() => { setNotification("Registration form would appear here!"); onClose(); }} className="bg-teal-500 text-white px-8 py-3 rounded-full hover:bg-teal-600 transition-all duration-300 shadow-md hover:shadow-lg font-semibold text-xl">Register</button>
            </div>
        </div>
    );
};

// --- Page Section Components ---
const Header = ({ onMenuClick, setNotification }) => (
  <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-40 shadow-sm">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-teal-500">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="font-bold text-2xl text-gray-800">Radiant</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-600 hover:text-teal-500 transition-colors duration-300 font-medium py-2">Jobs</a>
          <a href="#" className="text-gray-600 hover:text-teal-500 transition-colors duration-300 font-medium py-2">Companies</a>
          <a href="#" className="text-gray-600 hover:text-teal-500 transition-colors duration-300 font-medium py-2">Employers</a>
          <a href="#" className="text-gray-600 hover:text-teal-500 transition-colors duration-300 font-medium py-2">Career Advice</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button onClick={() => setNotification("Login modal would appear here!")} className="hidden sm:block text-gray-600 hover:text-teal-500 transition-colors duration-300 font-semibold">Login</button>
          <button onClick={() => setNotification("Registration form would appear here!")} className="bg-teal-500 text-white px-5 py-2 rounded-full hover:bg-teal-600 transition-all duration-300 shadow-sm hover:shadow-md font-semibold">Register</button>
          <button onClick={onMenuClick} className="md:hidden text-gray-600 hover:text-teal-500">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  </header>
);

const HeroSection = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [experience, setExperience] = useState('');
  const [location, setLocation] = useState('Kanpur, Uttar Pradesh');
  const handleSearch = () => { /* Implement search logic here */ };

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-teal-50">
      <div className="py-16 md:py-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2 p-4 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 mb-4 leading-tight">
              Find Your Next <span className="text-teal-500">Career Move Today!</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto md:mx-0">
              Find jobs that match your skills and ambitions from thousands of listings. Your dream role is just a click away.
            </p>
            <div className="bg-white p-2 rounded-full shadow-lg flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-2">
              <input type="text" placeholder="Job title or keyword" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="w-full flex-1 px-4 py-3 rounded-full border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500"/>
              <select value={experience} onChange={(e) => setExperience(e.target.value)} className="w-full flex-1 px-4 py-3 rounded-full border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white">
                <option value="">Experience Level</option>
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior Level</option>
              </select>
              <button onClick={handleSearch} className="bg-teal-500 text-white px-6 py-3 rounded-full hover:bg-teal-600 transition-colors duration-300 w-full md:w-auto flex-shrink-0 font-semibold flex items-center justify-center">
                <Search className="w-5 h-5 mr-2" />
                Search
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
              {['UI/UX Designer', 'Web Developer', 'Data Entry', 'Product Designer'].map((tag) => (
                <span key={tag} className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm hover:bg-teal-200 transition-colors duration-300 cursor-pointer font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 flex items-center justify-center p-4 relative">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="Professionals collaborating" className="w-full max-w-md rounded-3xl shadow-2xl" />
              <div className="absolute top-1/4 -left-16 bg-white p-4 rounded-xl shadow-lg transform -translate-x-1/2 hidden lg:block animate-float">
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2 text-gray-700 font-medium"><CheckCircle className="text-green-500 w-5 h-5" /><span>Job Alerts</span></li>
                  <li className="flex items-center space-x-2 text-gray-700 font-medium"><CheckCircle className="text-green-500 w-5 h-5" /><span>Verified Jobs</span></li>
                </ul>
              </div>
              <div className="absolute bottom-1/4 -right-16 bg-white p-3 rounded-full shadow-lg transform translate-x-1/2 hidden lg:block animate-float-delay">
                <p className="text-sm text-gray-600 text-center font-semibold">10K+ Candidates Hired</p>
                <div className="flex -space-x-2 mt-2 justify-center">
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&auto=format&fit=crop" alt="Candidate 1" />
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=50&auto=format&fit=crop" alt="Candidate 2" />
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&auto=format&fit=crop" alt="Candidate 3" />
                  <span className="flex items-center justify-center h-10 w-10 rounded-full bg-teal-500 text-white text-sm font-bold ring-2 ring-white">+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const JobCategories = () => {
    const categoryIcons = { 'Design': <PenTool className="text-teal-600" />, 'Technology': <Code className="text-teal-600" />, 'Operations': <Settings className="text-teal-600" />, 'Finance': <DollarSign className="text-teal-600" />, 'Sales': <TrendingUp className="text-teal-600" />, 'Human Resources': <Users className="text-teal-600" />, 'Healthcare': <Heart className="text-teal-600" />, 'Marketing': <BarChart2 className="text-teal-600" />, };
    const categories = [ { name: 'Design', openings: '100+ openings'}, { name: 'Technology', openings: '10K+ openings'}, { name: 'Operations', openings: '200+ openings'}, { name: 'Finance', openings: '10K+ openings'}, { name: 'Sales', openings: '30K+ openings'}, { name: 'Human Resources', openings: '800+ openings'}, { name: 'Healthcare', openings: '2K+ openings'}, { name: 'Marketing', openings: '1K+ openings'}, ];
    return (
      <div className="py-16 sm:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-10">Explore by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div key={category.name} className="flex flex-col items-start p-6 bg-white rounded-2xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer border border-gray-100 hover:border-teal-300">
              <div className="p-3 rounded-full bg-teal-100 mb-4">{categoryIcons[category.name]}</div>
              <h3 className="font-semibold text-gray-800 text-lg">{category.name}</h3>
              <p className="text-gray-500 text-sm mt-1">{category.openings}</p>
            </div>
          ))}
        </div>
      </div>
    );
};

const FeaturedJobs = ({ setNotification }) => {
    const jobs = [
        { company: 'TCS', logo: 'https://placehold.co/80x80/1E3A8A/FFFFFF?text=TCS', title: 'Senior UI/UX Designer', days: '1 day ago', type: 'Full-time', level: 'Senior', salary: '₹8 - 10 LPA', location: 'Hyderabad, India' },
        { company: 'Myntra', logo: 'https://placehold.co/80x80/F43F5E/FFFFFF?text=M', title: 'Web Developer', days: '3 days ago', type: 'Full-time', level: 'Mid-level', salary: '₹5 - 7 LPA', location: 'New Delhi, India' },
        { company: 'Schbang', logo: 'https://placehold.co/80x80/000000/FFFFFF?text=S', title: 'Copywriter', days: '7 days ago', type: 'Part-time', level: 'Intern', salary: '₹3 - 5 LPA', location: 'Mumbai, India' },
        { company: 'Amazon', logo: 'https://placehold.co/80x80/FF9900/FFFFFF?text=A', title: 'Software Engineer', days: '8 days ago', type: 'Full-time', level: 'Senior', salary: '₹14 - 16 LPA', location: 'Bengaluru, India' },
    ];
    return (
      <div className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
            <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Featured Jobs</h2>
                <p className="text-gray-500 mt-1">250 jobs added today</p>
            </div>
            <a href="#" className="bg-white text-teal-600 px-5 py-2 rounded-full font-semibold shadow-sm hover:bg-teal-50 transition-colors duration-300">See all jobs →</a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {jobs.map((job) => (
                <div key={job.title + job.company} className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-start transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 hover:border-teal-300">
                <div className="flex items-center space-x-4 mb-4">
                    <img src={job.logo} alt={`${job.company} logo`} className="rounded-xl w-12 h-12" />
                    <div>
                    <span className="text-xs text-gray-500">{job.days}</span>
                    <h3 className="font-bold text-gray-800 text-lg">{job.company}</h3>
                    </div>
                </div>
                <h4 className="font-semibold text-xl text-gray-900">{job.title}</h4>
                <div className="flex items-center space-x-2 my-3">
                    <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full font-medium">{job.type}</span>
                    <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full font-medium">{job.level}</span>
                </div>
                <div className="flex items-center justify-between w-full mt-auto pt-4">
                    <div>
                    <p className="text-teal-600 text-base font-semibold">{job.salary}</p>
                    <p className="text-gray-500 text-sm">{job.location}</p>
                    </div>
                    <button onClick={() => setNotification(`Applied to ${job.title} at ${job.company}!`)} className="bg-teal-100 text-teal-800 px-4 py-2 rounded-lg hover:bg-teal-200 transition-colors duration-300 font-semibold">Apply</button>
                </div>
                </div>
            ))}
            </div>
        </div>
      </div>
    );
};

const TopCompanies = ({ setNotification }) => {
    const companies = [ { name: 'Google', logo: 'https://placehold.co/80x80/4285F4/FFFFFF?text=G', rating: '4.5', reviews: '7K+ reviews', description: 'A tech company focusing on search, cloud computing, software, and hardware.', openings: '100+ openings' }, { name: 'Zomato', logo: 'https://placehold.co/80x80/E23744/FFFFFF?text=Z', rating: '4.2', reviews: '10K+ reviews', description: 'An Indian multinational restaurant aggregator and food delivery company.', openings: '30+ openings' }, { name: 'Amazon', logo: 'https://placehold.co/80x80/FF9900/FFFFFF?text=A', rating: '4.0', reviews: '5K+ reviews', description: 'Focuses on e-commerce, cloud computing, digital streaming, and AI.', openings: '50+ openings' }, { name: 'IndiGo', logo: 'https://placehold.co/80x80/0033A0/FFFFFF?text=I', rating: '3.8', reviews: '2K+ reviews', description: 'India’s largest passenger airline known for its low-cost and on-time travel.', openings: '10+ openings' }, ];
    return (
      <div className="py-16 sm:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Top Companies Hiring</h2>
            <p className="text-gray-500 mt-1">Find the job that qualifies your life.</p>
          </div>
          <a href="#" className="bg-white text-teal-600 px-5 py-2 rounded-full font-semibold shadow-sm hover:bg-teal-50 transition-colors duration-300">See all companies →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {companies.map((company) => (
            <div key={company.name} className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-start transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 hover:border-teal-300">
              <div className="flex items-center space-x-4 mb-4">
                <img src={company.logo} alt={`${company.name} logo`} className="rounded-full w-12 h-12" />
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{company.name}</h3>
                  <div className="flex items-center text-sm text-gray-500"><Star className="w-4 h-4 text-yellow-400 mr-1" /><span>{company.rating}</span><span className="mx-1">•</span><span>{company.reviews}</span></div>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-4 h-20 overflow-hidden">{company.description}</p>
              <div className="flex items-center justify-between w-full mt-auto pt-4 border-t border-gray-100">
                <div className="text-sm font-semibold text-teal-600">{company.openings}</div>
                <button onClick={() => setNotification(`Viewing jobs at ${company.name}`)} className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors duration-300 font-semibold text-sm">View Jobs</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
};

const HowItWorks = () => {
    const steps = [ { title: 'Create Your Profile', description: 'Showcase your skills and experience so employers can find you easily.' }, { title: 'Search For Jobs', description: 'Browse thousands of openings tailored to your skills and preferences.' }, { title: 'Apply In One Click', description: 'Submit your application instantly and effortlessly without lengthy forms.' }, { title: 'Get Hired!', description: 'Connect with employers, ace your interview, and start your new career.' }, ];
    const cardColors = ['from-purple-200 to-cyan-200', 'from-red-200 to-yellow-200', 'from-blue-200 to-indigo-200', 'from-green-200 to-lime-200'];
    return (
      <div className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-10">How It Works?</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
                <div key={index} className={`bg-gradient-to-br ${cardColors[index]} p-6 rounded-2xl shadow-lg`}>
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-800 font-bold text-lg mb-4">{index + 1}</div>
                <h3 className="font-semibold text-lg text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-700 text-sm">{step.description}</p>
                </div>
            ))}
            </div>
        </div>
      </div>
    );
};

const EmployerCandidateSection = ({ setNotification }) => (
    <div className="py-16 sm:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-teal-50 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-3xl font-bold text-gray-800 mb-2">For Employers</h3>
            <p className="text-gray-600 mb-6">Find professionals from around the world and across all skills.</p>
            <button onClick={() => setNotification("Job posting form would appear here!")} className="bg-teal-500 text-white px-6 py-3 rounded-full hover:bg-teal-600 transition-colors duration-300 font-semibold">Post a Job</button>
          </div>
          <img src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=200&auto=format&fit=crop" alt="Employer" className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-2xl flex-shrink-0" />
        </div>
        <div className="bg-cyan-50 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-3xl font-bold text-gray-800 mb-2">For Candidates</h3>
            <p className="text-gray-600 mb-6">Build your professional profile, find new job opportunities.</p>
            <button onClick={() => setNotification("Resume upload modal would appear here!")} className="bg-cyan-500 text-white px-6 py-3 rounded-full hover:bg-cyan-600 transition-colors duration-300 font-semibold">Upload Resume</button>
          </div>
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&auto=format&fit=crop" alt="Candidate" className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-2xl flex-shrink-0" />
        </div>
      </div>
    </div>
);

const CallToAction = ({ setNotification }) => (
    <div className="py-16 sm:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between text-center md:text-left shadow-lg">
        <div className="mb-6 md:mb-0">
          <h2 className="text-3xl font-bold mb-2">Find the Job That Fits Your Future</h2>
          <p className="opacity-90">Discover thousands of opportunities from top companies. Your next step starts here.</p>
        </div>
        <button onClick={() => setNotification("Registration form would appear here!")} className="bg-white text-teal-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors duration-300 mt-4 md:mt-0 flex-shrink-0 shadow-md hover:shadow-lg">Register Now</button>
      </div>
    </div>
);

const Footer = () => (
    <footer className="bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-teal-500"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
              <span className="font-bold text-2xl text-white">Radiant</span>
            </div>
            <p className="text-sm">Radiant is your go-to platform for finding the perfect career move.</p>
            <div className="mt-4">
              <label htmlFor="email-footer" className="block text-white text-sm font-medium mb-2">Sign up for updates</label>
              <div className="flex">
                <input type="email" id="email-footer" placeholder="Your email address" className="flex-grow px-4 py-2 rounded-l-full bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-teal-500 border-transparent"/>
                <button className="bg-teal-500 text-white px-5 py-2 rounded-r-full hover:bg-teal-600 transition-colors duration-300 font-semibold text-sm">Subscribe</button>
              </div>
            </div>
          </div>
          <div><h4 className="font-semibold text-white mb-4">Company</h4><ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-white">About</a></li><li><a href="#" className="hover:text-white">Careers</a></li><li><a href="#" className="hover:text-white">Employer home</a></li><li><a href="#" className="hover:text-white">Sitemap</a></li></ul></div>
          <div><h4 className="font-semibold text-white mb-4">Resources</h4><ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-white">Help center</a></li><li><a href="#" className="hover:text-white">Grievances</a></li><li><a href="#" className="hover:text-white">Report issues</a></li></ul></div>
          <div><h4 className="font-semibold text-white mb-4">Legal</h4><ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-white">Privacy policy</a></li><li><a href="#" className="hover:text-white">Terms & conditions</a></li><li><a href="#" className="hover:text-white">Trust & safety</a></li></ul></div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-500">
          <p>©️ {new Date().getFullYear()} Radiant. All Rights Reserved.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Legal</a>
          </div>
        </div>
      </div>
    </footer>
);

// --- Main App Component ---
export default function App() {
  const [notification, setNotification] = useState(null);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">
        <Notification message={notification} onClose={() => setNotification(null)} />
        <MobileNav isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} setNotification={setNotification} />
        <Header onMenuClick={() => setMobileMenuOpen(true)} setNotification={setNotification} />
        <main>
            <HeroSection />
            <JobCategories />
            <FeaturedJobs setNotification={setNotification} />
            <TopCompanies setNotification={setNotification} />
            <HowItWorks />
            <EmployerCandidateSection setNotification={setNotification} />
            <CallToAction setNotification={setNotification} />
        </main>
        <Footer />
    </div>
  );
}