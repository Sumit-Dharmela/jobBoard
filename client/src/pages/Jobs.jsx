import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', location: '', type: '' });

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.location) params.location = filters.location;
      if (filters.type) params.type = filters.type;

      const res = await api.get('/jobs', { params });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchJobs, 400); // debounce
    return () => clearTimeout(timer);
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ search: '', location: '', type: '' });
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Browse Jobs</h1>
        <p>{jobs.length} job{jobs.length !== 1 ? 's' : ''} found</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="search-bar">
        <div className="search-group">
          <label>Search</label>
          <input
            type="text"
            name="search"
            placeholder="Job title, company, keyword..."
            value={filters.search}
            onChange={handleFilterChange}
          />
        </div>

        <div className="search-group">
          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="City or Remote"
            value={filters.location}
            onChange={handleFilterChange}
          />
        </div>

        <div className="search-group" style={{ maxWidth: '180px' }}>
          <label>Job Type</label>
          <select name="type" value={filters.type} onChange={handleFilterChange}>
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
            <option value="Contract">Contract</option>
          </select>
        </div>

        {(filters.search || filters.location || filters.type) && (
          <button className="btn btn-secondary btn-sm" onClick={clearFilters}>
            Clear
          </button>
        )}
      </div>

      {/* Jobs Grid */}
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Loading jobs...
        </div>
      ) : jobs.length === 0 ? (
        <div className="empty-state">
          <h3>No jobs found</h3>
          <p>Try adjusting your search filters</p>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <Link to={`/jobs/${job._id}`} className="job-card" key={job._id}>
              <div className="flex-between" style={{ marginBottom: '8px' }}>
                <span className="job-type-badge">{job.type}</span>
                <span style={{ fontSize: '0.8rem', color: '#a0aec0' }}>
                  {new Date(job.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short'
                  })}
                </span>
              </div>

              <div className="job-card-title">{job.title}</div>
              <div className="job-card-company">
                🏢 {job.company || job.postedBy?.company}
              </div>

              <div className="job-card-meta">
                <span>📍 {job.location}</span>
                <span>💰 {job.salary}</span>
                <span>👥 {job.applicationsCount} applied</span>
              </div>

              <p style={{ color: '#718096', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {job.description.slice(0, 100)}...
              </p>

              {job.skills?.length > 0 && (
                <div className="job-skills">
                  {job.skills.slice(0, 3).map((skill, i) => (
                    <span className="skill-tag" key={i}>{skill}</span>
                  ))}
                  {job.skills.length > 3 && (
                    <span className="skill-tag">+{job.skills.length - 3}</span>
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;
