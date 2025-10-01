import { useLocation, useNavigate } from 'react-router-dom';

function Welcome() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state?.user;

  if (!user) {
    navigate('/');
    return null;
  }

  return (
    <div className="welcome-container">
      <h2>Welcome, {user.name}!</h2>
      <div className="user-details">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Account Created:</strong> {new Date(user.createdAt).toLocaleString()}</p>
      </div>
      <button onClick={() => navigate('/')} className="logout-btn">
        Logout
      </button>
    </div>
  );
}

export default Welcome;