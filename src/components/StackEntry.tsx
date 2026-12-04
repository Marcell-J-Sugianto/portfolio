import Image from "next/image";
import { useState } from "react";

import styles from "@/styles/StackEntry.module.css";
import { useTheme } from "@/theme/ThemeContext";

const sharedIconFilenames: Partial<Record<string, string>> = {
  "skill-icons--ansible": "skill-icons--ansible.svg",
  "skill-icons--docker": "skill-icons--docker.svg",
  "skill-icons--cs": "skill-icons--cs.svg",
  "claude-ai-icon": "claude-ai-icon.webp",
};

type StackEntryProps = {
  name: string;
  icon: string;
};

export default function StackEntry({ name, icon }: StackEntryProps) {
  const { theme } = useTheme();
  const [pressCount, setPressCount] = useState(0);
  const filename = sharedIconFilenames[icon] ?? `${icon}-${theme}.svg`;

  return (
    <li className={styles.entry}>
      <button className={styles.button} type="button" onClick={() => setPressCount((count) => count + 1)}>
        <Image
          key={pressCount}
          className={`${styles.icon} ${pressCount > 0 ? styles.bounce : ""}`}
          src={`/stack-icon-${theme}/${filename}`}
          alt=""
          width={40}
          height={40}
        />
        <span className={styles.name}>{name}</span>
      </button>
    </li>
  );
}
