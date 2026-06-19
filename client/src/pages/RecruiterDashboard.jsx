import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchMyJobs = async () => {
    try {
      const res = await api.get('/jobs/recruiter/myjobs');
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handleToggleOpen = async (job) => {
    try {
      await api.put(`/jobs/${job._id}`, { isOpen: !job.isOpen });
      setJobs((prev) =>
        prev.map((j) => (j._id === job._id ? { ...j, isOpen: !j.isOpen } : j))
      );
    } catch (err) {
      alert('Failed to update job status');
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    setDeletingId(jobId);
    try {
      await api.delete(`/jobs/${jobId}`);
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
    } catch (err) {
      alert('Failed to delete job');
    } finally {
      setDeletingId(null);
    }
  };

  const totalApplications = jobs.reduce((sum, j) => sum + j.applicationsCount, 0);
  const openJobs = jobs.filter((j) => j.isOpen).length;

  return (
    <div className="container">
      {/* Header */}
      <div className="flex-between mb-16" style={{ flexWrap: 'wrap', gap: '12px' }}>
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1>Recruiter Dashboard</h1>
          <p>Welcome back, {user?.name} 👋</p>
        </div>
        <Link to="/post-job" className="btn btn-primary">
          + Post New Job
        </Link>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-number">{jobs.length}</div>
          <div className="stat-label">Total Jobs Posted</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{openJobs}</div>
          <div className="stat-label">Open Positions</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{totalApplications}</div>
          <div className="stat-label">Total Applications</div>
        </div>
      </div>

      {/* Jobs Table */}
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Loading your jobs...
        </div>
      ) : jobs.length === 0 ? (
        <div className="empty-state">
          <h3>No jobs posted yet</h3>
          <p>Post your first job to start receiving applications</p>
          <Link to="/post-job" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Post a Job
          </Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Location</th>
                <th>Type</th>
                <th>Applications</th>
                <th>Status</th>
                <th>Posted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>
                    <Link to={`/jobs/${job._id}`} className="text-link" style={{ fontWeight: 600 }}>
                      {job.title}
                    </Link>
                  </td>
                  <td>{job.location}</td>
                  <td>
                    <span className="job-type-badge">{job.type}</span>
                  </td>
                  <td>
                    <Link
                      to={`/applicants/${job._id}`}
                      className="text-link"
                      style={{ fontWeight: 700 }}
                    >
                      👥 {job.applicationsCount}
                    </Link>
                  </td>
                  <td>
                    <span
                      className={`status-badge ${job.isOpen ? 'status-accepted' : 'status-rejected'}`}
                    >
                      {job.isOpen ? 'Open' : 'Closed'}
                    </span>
                  </td>
                  <td style={{ color: '#718096', fontSize: '0.85rem' }}>
                    {new Date(job.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        className={`btn btn-sm ${job.isOpen ? 'btn-secondary' : 'btn-success'}`}
                        onClick={() => handleToggleOpen(job)}
                      >
                        {job.isOpen ? 'Close' : 'Reopen'}
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(job._id)}
                        disabled={deletingId === job._id}
                      >
                        {deletingId === job._id ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
