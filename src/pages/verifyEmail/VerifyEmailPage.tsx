import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import * as authService from '../../services/authService';
import styles from './VerifyEmailPage.module.css';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState('Verificando tu cuenta...');
  const [isError, setIsError] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setMessage('Token de verificación no encontrado o inválido.');
      setIsError(true);
      return;
    }

    const verify = async () => {
      try {
        await authService.verifyEmail(token);
        setMessage('¡Cuenta verificada con éxito! Ya puedes iniciar sesión.');
        setIsVerified(true);
      } catch (err: any) {
        setMessage(err.message || 'Ha ocurrido un error al verificar tu cuenta. El enlace puede haber caducado.');
        setIsError(true);
      }
    };

    verify();
  }, [token]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Verificación de Email</h1>
      <p className={`${styles.message} ${isError ? styles.error : styles.success}`}>
        {message}
      </p>
      {isVerified && (
        <Link to="/login" className={styles.loginButton}>
          Ir a Iniciar Sesión
        </Link>
      )}
    </div>
  );
}