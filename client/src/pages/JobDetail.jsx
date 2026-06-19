import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const JobDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch {
        navigate('/jobs');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, navigate]);

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setApplying(true);
    try {
      await api.post(`/applications/${id}`, { coverLetter });
      setApplied(true);
      setShowModal(false);
      setMessage('🎉 Application submitted successfully!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to apply.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return (
    <div className="loading">
      <div className="spinner"></div>
      Loading job...
    </div>
  );

  if (!job) return null;

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <Link to="/jobs" className="text-link" style={{ display: 'inline-block', marginBottom: '20px' }}>
        ← Back to Jobs
      </Link>

      {/* Header */}
      <div className="job-detail-header">
        <div className="flex-between" style={{ flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="job-type-badge">{job.type}</span>
            {!job.isOpen && (
              <span className="status-badge status-rejected" style={{ marginLeft: '8px' }}>Closed</span>
            )}
          </div>
          <span style={{ fontSize: '0.85rem', color: '#a0aec0' }}>
            Posted {new Date(job.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'long', year: 'numeric'
            })}
          </span>
        </div>

        <h1 className="job-detail-title" style={{ marginTop: '12px' }}>{job.title}</h1>
        <div className="job-detail-company">{job.company || job.postedBy?.company}</div>

        <div className="job-detail-meta">
          <span>📍 {job.location}</span>
          <span>💰 {job.salary}</span>
          <span>👥 {job.applicationsCount} applicants</span>
        </div>

        {job.skills?.length > 0 && (
          <div className="job-skills">
            {job.skills.map((skill, i) => (
              <span className="skill-tag" key={i}>{skill}</span>
            ))}
          </div>
        )}

        {message && (
          <div className={`alert ${message.startsWith('🎉') ? 'alert-success' : 'alert-error'}`} style={{ marginTop: '16px' }}>
            {message}
          </div>
        )}

        {/* Apply Button */}
        {user?.role === 'candidate' && job.isOpen && !applied && (
          <button
            className="btn btn-primary"
            style={{ marginTop: '20px' }}
            onClick={() => setShowModal(true)}
          >
            Apply Now →
          </button>
        )}
        {applied && (
          <div className="alert alert-success" style={{ marginTop: '16px' }}>
            ✅ You've applied for this job
          </div>
        )}
        {!user && (
          <p style={{ marginTop: '16px', color: '#718096', fontSize: '0.9rem' }}>
            <Link to="/login" className="text-link">Login</Link> to apply for this job
          </p>
        )}
      </div>

      {/* Description */}
      <div className="job-section">
        <h3>Job Description</h3>
        <p>{job.description}</p>
      </div>

      {/* Requirements */}
      {job.requirements && (
        <div className="job-section">
          <h3>Requirements</h3>
          <p>{job.requirements}</p>
        </div>
      )}

      {/* About Company */}
      <div className="job-section">
        <h3>About the Recruiter</h3>
        <p style={{ color: '#4a5568' }}>
          <strong>{job.postedBy?.name}</strong>
          {job.postedBy?.company && ` at ${job.postedBy.company}`}
        </p>
      </div>

      {/* Apply Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 200, padding: '20px'
        }}>
          <div style={{ background: 'white', borderRadius: '16px', padding: '32px', maxWidth: '500px', width: '100%' }}>
            <h2 style={{ fontWeight: 800, marginBottom: '8px' }}>Apply for {job.title}</h2>
            <p style={{ color: '#718096', marginBottom: '20px', fontSize: '0.9rem' }}>at {job.company}</p>

            <div className="form-group">
              <label>Cover Letter (optional)</label>
              <textarea
                rows={5}
                placeholder="Tell the recruiter why you're a great fit..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-primary" onClick={handleApply} disabled={applying}>
                {applying ? 'Submitting...' : 'Submit Application'}
              </button>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
