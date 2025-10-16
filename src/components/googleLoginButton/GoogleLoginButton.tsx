import styles from './GoogleLoginButton.module.css';



const GOOGLE_ICON_URL = "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg";

export default function GoogleLoginButton() {
  const googleLoginUrl = `${import.meta.env.VITE_API_URL}/auth/google`;

  return (
    <a href={googleLoginUrl} className={styles.googleBtn}>
      <img src={GOOGLE_ICON_URL} alt="Google logo" className={styles.googleIcon} />
      <span>Continuar con Google</span>
    </a>
  );
}