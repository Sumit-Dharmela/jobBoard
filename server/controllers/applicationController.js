const Application = require('../models/Application');
const Job = require('../models/Job');

// @route   POST /api/applications/:jobId
// @desc    Apply for a job
// @access  Private (candidate)
const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { coverLetter } = req.body;

    // Check if job exists and is open
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (!job.isOpen) return res.status(400).json({ message: 'This job is closed' });

    // Check if already applied
    const existing = await Application.findOne({
      job: jobId,
      applicant: req.user.id,
    });
    if (existing) {
      return res.status(400).json({ message: 'You already applied for this job' });
    }

    // Create application
    const application = await Application.create({
      job: jobId,
      applicant: req.user.id,
      coverLetter: coverLetter || '',
    });

    // Increment application count on job
    await Job.findByIdAndUpdate(jobId, { $inc: { applicationsCount: 1 } });

    await application.populate('job', 'title company location');
    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route   GET /api/applications/myapplications
// @desc    Get all applications by logged-in candidate
// @access  Private (candidate)
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id })
      .populate('job', 'title company location type salary isOpen')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route   GET /api/applications/job/:jobId
// @desc    Get all applicants for a specific job (recruiter)
// @access  Private (recruiter)
const getApplicantsForJob = async (req, res) => {
  try {
    // Verify recruiter owns this job
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email skills bio')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route   PATCH /api/applications/:id/status
// @desc    Update application status (recruiter)
// @access  Private (recruiter)
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'reviewed', 'accepted', 'rejected'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id).populate(
      'job',
      'postedBy'
    );

    if (!application) return res.status(404).json({ message: 'Application not found' });

    // Check recruiter owns the job
    if (application.job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application.status = status;
    await application.save();

    res.json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getApplicantsForJob,
  updateApplicationStatus,
};
