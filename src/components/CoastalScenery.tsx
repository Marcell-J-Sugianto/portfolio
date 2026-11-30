import styles from "@/styles/CoastalScenery.module.css";

export default function CoastalScenery() {
  return (
    <div className={styles.coast} aria-hidden="true">
      <span className={styles.sun} />
      <span className={`${styles.cloud} ${styles.cloudOne}`} />
      <span className={`${styles.cloud} ${styles.cloudTwo}`} />
      <span className={`${styles.cloud} ${styles.cloudThree}`} />
      <span className={styles.headland} />
      <span className={styles.sea} />
      <span className={styles.reflection} />
      <span className={styles.distantShore} />
      <span className={`${styles.wave} ${styles.waveOne}`} />
      <span className={`${styles.wave} ${styles.waveTwo}`} />
      <span className={`${styles.wave} ${styles.waveThree}`} />
      <span className={styles.skiff} />
      <span className={styles.sand} />
    </div>
  );
}
