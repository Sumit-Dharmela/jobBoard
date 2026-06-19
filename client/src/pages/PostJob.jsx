import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const PostJob = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    description: '',
    requirements: '',
    salary: '',
    skills: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      ...form,
      skills: form.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      await api.post('/jobs', payload);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '680px' }}>
      <div className="page-header">
        <h1>Post a Job</h1>
        <p>Fill in the details below to find your next great hire</p>
      </div>

      <div className="form-card">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Job Title *</label>
              <input
                name="title"
                placeholder="e.g. Frontend Developer"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Company Name *</label>
              <input
                name="company"
                placeholder="e.g. TechCorp Pvt Ltd"
                value={form.company}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Location *</label>
              <input
                name="location"
                placeholder="e.g. Bangalore / Remote"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Job Type *</label>
              <select name="type" value={form.type} onChange={handleChange}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Remote</option>
                <option>Contract</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Salary / Stipend</label>
            <input
              name="salary"
              placeholder="e.g. ₹6-8 LPA or ₹15,000/month stipend"
              value={form.salary}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Job Description *</label>
            <textarea
              name="description"
              rows={5}
              placeholder="Describe the role, responsibilities, team culture..."
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Requirements</label>
            <textarea
              name="requirements"
              rows={4}
              placeholder="List qualifications, experience, education requirements..."
              value={form.requirements}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Required Skills (comma separated)</label>
            <input
              name="skills"
              placeholder="React, Node.js, MongoDB, REST API"
              value={form.skills}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Posting...' : '🚀 Post Job'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
