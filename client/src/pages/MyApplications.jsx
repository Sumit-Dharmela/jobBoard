import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const MyApplications = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get('/applications/myapplications');
        setApplications(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const statusCounts = applications.reduce(
    (acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    },
    {}
  );

  return (
    <div className="container">
      <div className="page-header">
        <h1>My Applications</h1>
        <p>Track the status of all your job applications, {user?.name}</p>
      </div>

      {/* Stats */}
      {applications.length > 0 && (
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-number">{applications.length}</div>
            <div className="stat-label">Total Applied</div>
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
          Loading your applications...
        </div>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <h3>No applications yet</h3>
          <p>Browse jobs and start applying!</p>
          <Link to="/jobs" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Type</th>
                <th>Job Status</th>
                <th>Application Status</th>
                <th>Applied On</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>
                    <Link
                      to={`/jobs/${app.job?._id}`}
                      className="text-link"
                      style={{ fontWeight: 600 }}
                    >
                      {app.job?.title}
                    </Link>
                  </td>
                  <td>{app.job?.company}</td>
                  <td>{app.job?.location}</td>
                  <td>
                    <span className="job-type-badge">{app.job?.type}</span>
                  </td>
                  <td>
                    <span
                      className={`status-badge ${
                        app.job?.isOpen ? 'status-accepted' : 'status-rejected'
                      }`}
                    >
                      {app.job?.isOpen ? 'Open' : 'Closed'}
                    </span>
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
                      year: 'numeric',
                    })}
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

export default MyApplications;
