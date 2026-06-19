import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <div className="hero">
        <h1>
          Find Your <span>Dream Job</span>
          <br />
          or Your Next Hire
        </h1>
        <p>
          HireHub connects talented candidates with top companies. Browse hundreds
          of jobs or post your opening today.
        </p>
        <div className="hero-btns">
          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs →
          </Link>
          {!user && (
            <Link to="/register" className="btn btn-secondary">
              Get Started
            </Link>
          )}
          {user?.role === 'recruiter' && (
            <Link to="/post-job" className="btn btn-secondary">
              Post a Job
            </Link>
          )}
        </div>
      </div>

      {/* Stats section */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-number">500+</div>
          <div className="stat-label">Jobs Posted</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">1200+</div>
          <div className="stat-label">Candidates</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">200+</div>
          <div className="stat-label">Companies</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">98%</div>
          <div className="stat-label">Satisfaction</div>
        </div>
      </div>

      {/* How it works */}
      <div style={{ marginTop: '20px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px', fontSize: '1.5rem', fontWeight: 800, color: '#1a202c' }}>
          How HireHub Works
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          {[
            { icon: '📝', title: 'Create Account', desc: 'Sign up as a candidate or recruiter in 30 seconds.' },
            { icon: '🔍', title: 'Browse / Post Jobs', desc: 'Search and filter jobs, or post your opening.' },
            { icon: '📤', title: 'Apply with Cover Letter', desc: 'Apply with one click and a personalized message.' },
            { icon: '🎉', title: 'Get Hired', desc: 'Track your status and get selected for interviews.' },
          ].map((step, i) => (
            <div key={i} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{step.icon}</div>
              <h3 style={{ fontWeight: 700, marginBottom: '8px', color: '#1a202c' }}>{step.title}</h3>
              <p style={{ color: '#718096', fontSize: '0.9rem' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
