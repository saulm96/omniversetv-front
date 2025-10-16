// src/components/Navbar.tsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logoutContext } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutContext(); 
      navigate('/'); 
    } catch (error) {
      console.error("Failed to log out:", error);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to={user ? "/dashboard" : "/"} className={styles.brand}>OmniverseTV</Link>
        <div className={styles.navLinks}>
          {user ? (
            <>
              <Link to="/dashboard" className={styles.link}>Dashboard</Link>
              <Link to="/profile" className={styles.link}>Profile</Link>
              <button onClick={handleLogout} className={styles.link}>Logout</button>
            </>
          ) : (
            <Link to="/login" className={styles.link}>Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}