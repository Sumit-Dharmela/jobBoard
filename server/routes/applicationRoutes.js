const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  getApplicantsForJob,
  updateApplicationStatus,
} = require('../controllers/applicationController');
const { protect, recruiterOnly, candidateOnly } = require('../middleware/auth');

// Candidate routes
router.post('/:jobId', protect, candidateOnly, applyForJob);
router.get('/myapplications', protect, candidateOnly, getMyApplications);

// Recruiter routes
router.get('/job/:jobId', protect, recruiterOnly, getApplicantsForJob);
router.patch('/:id/status', protect, recruiterOnly, updateApplicationStatus);

module.exports = router;
