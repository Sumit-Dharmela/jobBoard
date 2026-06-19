import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [role, setRole] = useState('candidate');
  const [form, setForm] = useState({ name: '', email: '', password: '', company: '', skills: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      name: form.name,
      email: form.email,
      password: form.password,
      role,
    };

    if (role === 'recruiter') payload.company = form.company;
    if (role === 'candidate' && form.skills) {
      payload.skills = form.skills.split(',').map((s) => s.trim()).filter(Boolean);
    }

    try {
      const res = await api.post('/auth/register', payload);
      login(res.data.user, res.data.token);

      if (role === 'recruiter') {
        navigate('/dashboard');
      } else {
        navigate('/jobs');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <h1 className="form-title">Join HireHub 🚀</h1>
        <p className="form-subtitle">Create your account — it's free</p>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Role selector */}
        <div className="role-selector">
          <div
            className={`role-option ${role === 'candidate' ? 'active' : ''}`}
            onClick={() => setRole('candidate')}
          >
            <h4>🧑‍💼 Candidate</h4>
            <p>I'm looking for a job</p>
          </div>
          <div
            className={`role-option ${role === 'recruiter' ? 'active' : ''}`}
            onClick={() => setRole('recruiter')}
          >
            <h4>🏢 Recruiter</h4>
            <p>I'm hiring talent</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="At least 6 characters"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </div>

          {role === 'recruiter' && (
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                name="company"
                placeholder="Your company"
                value={form.company}
                onChange={handleChange}
              />
            </div>
          )}

          {role === 'candidate' && (
            <div className="form-group">
              <label>Your Skills (comma separated)</label>
              <input
                type="text"
                name="skills"
                placeholder="React, Node.js, MongoDB"
                value={form.skills}
                onChange={handleChange}
              />
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#718096', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" className="text-link">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
