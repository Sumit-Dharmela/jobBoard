const Job = require('../models/Job');

// @route   GET /api/jobs
// @desc    Get all open jobs (with search & filter)
// @access  Public
const getAllJobs = async (req, res) => {
  try {
    const { search, location, type, skill } = req.query;

    let filter = { isOpen: true };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    if (type) {
      filter.type = type;
    }

    if (skill) {
      filter.skills = { $in: [new RegExp(skill, 'i')] };
    }

    const jobs = await Job.find(filter)
      .populate('postedBy', 'name company')
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route   GET /api/jobs/:id
// @desc    Get single job by ID
// @access  Public
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      'postedBy',
      'name company email'
    );

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route   POST /api/jobs
// @desc    Create a new job
// @access  Private (recruiter only)
const createJob = async (req, res) => {
  try {
    const { title, company, location, type, description, requirements, salary, skills } =
      req.body;

    const job = await Job.create({
      title,
      company,
      location,
      type,
      description,
      requirements,
      salary,
      skills: skills || [],
      postedBy: req.user.id,
    });

    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route   PUT /api/jobs/:id
// @desc    Update a job
// @access  Private (recruiter who posted it)
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Only the recruiter who posted can update
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route   DELETE /api/jobs/:id
// @desc    Delete a job
// @access  Private (recruiter who posted it)
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: 'Job not found' });

    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await job.deleteOne();
    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route   GET /api/jobs/recruiter/myjobs
// @desc    Get all jobs posted by logged-in recruiter
// @access  Private (recruiter)
const getMyPostedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllJobs, getJobById, createJob, updateJob, deleteJob, getMyPostedJobs };
