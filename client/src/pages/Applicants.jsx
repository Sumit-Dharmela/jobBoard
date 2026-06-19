import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';

const Applicants = () => {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appsRes, jobRes] = await Promise.all([
          api.get(`/applications/job/${jobId}`),
          api.get(`/jobs/${jobId}`),
        ]);
        setApplications(appsRes.data);
        setJob(jobRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [jobId]);

  const handleStatusChange = async (appId, newStatus) => {
    setUpdatingId(appId);
    try {
      const res = await api.patch(`/applications/${appId}/status`, {
        status: newStatus,
      });
      setApplications((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status: res.data.status } : a))
      );
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="container">
      <Link to="/dashboard" className="text-link" style={{ display: 'inline-block', marginBottom: '20px' }}>
        ← Back to Dashboard
      </Link>

      <div className="page-header">
        <h1>Applicants for: {job?.title}</h1>
        <p>{job?.company} · {job?.location} · {job?.type}</p>
      </div>

      {/* Stats */}
      {applications.length > 0 && (
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-number">{applications.length}</div>
            <div className="stat-label">Total Applicants</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{statusCounts.pending || 0}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{statusCounts.reviewed || 0}</div>
            <div className="stat-label">Reviewed</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: '#68d391' }}>
              {statusCounts.accepted || 0}
            </div>
            <div className="stat-label">Accepted</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: '#fc8181' }}>
              {statusCounts.rejected || 0}
            </div>
            <div className="stat-label">Rejected</div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Loading applicants...
        </div>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <h3>No applications yet</h3>
          <p>Share the job link to attract candidates</p>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Email</th>
                  <th>Skills</th>
                  <th>Status</th>
                  <th>Applied On</th>
                  <th>Actions</th>
                  <th>Cover Letter</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app._id}>
                    <td style={{ fontWeight: 600 }}>{app.applicant?.name}</td>
                    <td style={{ color: '#718096', fontSize: '0.85rem' }}>
                      {app.applicant?.email}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {app.applicant?.skills?.slice(0, 2).map((s, i) => (
                          <span className="skill-tag" key={i}>{s}</span>
                        ))}
                        {app.applicant?.skills?.length > 2 && (
                          <span className="skill-tag">+{app.applicant.skills.length - 2}</span>
                        )}
                        {(!app.applicant?.skills || app.applicant.skills.length === 0) && (
                          <span style={{ color: '#a0aec0', fontSize: '0.85rem' }}>—</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge status-${app.status}`}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                    </td>
                    <td style={{ color: '#718096', fontSize: '0.85rem' }}>
                      {new Date(app.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </td>
                    <td>
                      <select
                        value={app.status}
                        disabled={updatingId === app._id}
                        onChange={(e) => handleStatusChange(app._id, e.target.value)}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '6px',
                          border: '2px solid #e2e8f0',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          outline: 'none',
                        }}
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td>
                      {app.coverLetter ? (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setSelectedApp(app)}
                        >
                          View
                        </button>
                      ) : (
                        <span style={{ color: '#a0aec0', fontSize: '0.85rem' }}>None</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cover Letter Modal */}
          {selectedApp && (
            <div
              style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 200, padding: '20px',
              }}
              onClick={() => setSelectedApp(null)}
            >
              <div
                style={{
                  background: 'white', borderRadius: '16px', padding: '32px',
                  maxWidth: '560px', width: '100%', maxHeight: '80vh', overflowY: 'auto',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <h2 style={{ fontWeight: 800, marginBottom: '4px' }}>
                  Cover Letter
                </h2>
                <p style={{ color: '#718096', marginBottom: '20px', fontSize: '0.9rem' }}>
                  from {selectedApp.applicant?.name}
                </p>
                <p style={{ color: '#4a5568', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                  {selectedApp.coverLetter}
                </p>
                <button
                  className="btn btn-primary"
                  style={{ marginTop: '24px' }}
                  onClick={() => setSelectedApp(null)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Applicants;
