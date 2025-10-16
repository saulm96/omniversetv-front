import styles from "./Loader.module.css";

export default function OrbeLoader() {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.loader}>
        {[0, 1, 2, 3, 4].map((index) => (
          <div
            key={index}
            className={styles.orbe}
            style={{ "--index": index } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
