import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import styles from "@/styles/ViewportTooltip.module.css";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type ViewportTooltipProps = {
  anchorRef: RefObject<HTMLAnchorElement | null>;
  label: string;
  visible: boolean;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
};

export default function ViewportTooltip({ anchorRef, label, visible, onPointerEnter, onPointerLeave }: ViewportTooltipProps) {
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const [position, setPosition] = useState<{ left: number; top: number }>();
  const container = typeof document === "undefined" ? null : document.querySelector("[data-theme]");

  useBrowserLayoutEffect(() => {
    if (!visible) return;
    function updatePosition() {
      const anchor = anchorRef.current;
      const tooltip = tooltipRef.current;
      if (!anchor || !tooltip) return;
      const target = anchor.getBoundingClientRect();
      const tip = tooltip.getBoundingClientRect();
      const margin = 8;
      const gap = 8;
      const left = Math.max(margin, Math.min(target.left + (target.width - tip.width) / 2, window.innerWidth - tip.width - margin));
      const above = target.top - tip.height - gap;
      const top = above >= margin ? above : Math.min(target.bottom + gap, window.innerHeight - tip.height - margin);
      setPosition({ left, top: Math.max(margin, top) });
    }
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [anchorRef, label, visible]);

  if (!visible || !container) return null;
  return createPortal(
    <span ref={tooltipRef} className={styles.tooltip} aria-hidden="true" style={position ?? { visibility: "hidden" }} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave}>
      {label}
    </span>,
    container,
  );
}
