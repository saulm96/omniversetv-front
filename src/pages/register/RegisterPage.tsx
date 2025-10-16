import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as authService from '../../services/authService';
import styles from './RegisterPage.module.css';
import GoogleLoginButton from '../../components/googleLoginButton/GoogleLoginButton';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    preferred_language: 'en',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true); 

    try {
      await authService.register(formData);
      setSuccess('¡Registro exitoso! Por favor, revisa tu email para verificar tu cuenta.');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false); 
    }
  };

  if (success) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>¡Revisa tu Email!</h2>
        <p className={styles.success}>{success}</p>
        <p className={styles.loginLink}>
          Una vez verificado, puedes <Link to="/login">iniciar sesión aquí</Link>.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Crear Cuenta</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="username" className={styles.label}>Username</label>
          <input id="username" name="username" type="text" onChange={handleChange} required className={styles.input} disabled={isLoading} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input id="email" name="email" type="email" onChange={handleChange} required className={styles.input} disabled={isLoading} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="password" className={styles.label}>Contraseña</label>
          <input id="password" name="password" type="password" onChange={handleChange} required className={styles.input} disabled={isLoading} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="preferred_language" className={styles.label}>Idioma</label>
          <select id="preferred_language" name="preferred_language" onChange={handleChange} value={formData.preferred_language} className={styles.input} disabled={isLoading}>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>
        <button type="submit" className={styles.button} disabled={isLoading}>
          {isLoading ? 'Registrando...' : 'Registrarse'}
        </button>
        
        {error && <p className={styles.error}>{error}</p>}
      </form>
      <div className={styles.googleLoginContainer}>
        <GoogleLoginButton />
      </div>
      <p className={styles.loginLink}>
        ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  );
} 