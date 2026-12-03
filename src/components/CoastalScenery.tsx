import type { CSSProperties } from "react";

import styles from "@/styles/CoastalScenery.module.css";

const seaLineCount = 9;
const seaLineGapRatio = 1.4;
const seaLineMinThickness = 0.5;
const seaLineMaxThickness = 3.5;
const seaLineThicknessRatio = (seaLineMaxThickness / seaLineMinThickness) ** (1 / (seaLineCount - 1));
const seaLines = Array.from({ length: seaLineCount }, (_, index) => {
  // Sum the growing gaps, including the last gap from the ninth line to the beach.
  const depth = (seaLineGapRatio ** (index + 1) - 1) / (seaLineGapRatio ** (seaLineCount + 1) - 1);
  const thickness = seaLineMinThickness * seaLineThicknessRatio ** index;
  return { index, depth, thickness };
});

export default function CoastalScenery() {
  return (
    <div className={styles.coast} aria-hidden="true">
      <span className={styles.sun} />
      <span className={`${styles.cloud} ${styles.cloudOne}`} />
      <span className={`${styles.cloud} ${styles.cloudOne} ${styles.fastCloudThird}`} />
      <span className={`${styles.cloud} ${styles.cloudTwo}`} />
      <span className={`${styles.cloud} ${styles.cloudTwo} ${styles.slowCloudSecond}`} />
      <span className={`${styles.cloud} ${styles.cloudThree}`} />
      <span className={`${styles.cloud} ${styles.cloudThree} ${styles.mediumCloudSecond}`} />
      <span className={styles.headland} />
      <span className={styles.sea} />
      {seaLines.map(({ index, depth, thickness }) => (
        <span
          key={index}
          className={styles.seaLine}
          style={{ "--line-depth": depth, "--line-thickness": `${thickness}px` } as CSSProperties}
        />
      ))}
      <span className={styles.ripple} />
      <span className={`${styles.ripple} ${styles.rippleSecond}`} />
      <span className={`${styles.ripple} ${styles.rippleThird}`} />
      <span className={styles.distantShore} />
      <span className={`${styles.cloud} ${styles.cloudOne} ${styles.fastCloudSecond}`} />
      <span className={styles.skiff} />
      <span className={styles.sand} />
    </div>
  );
}
