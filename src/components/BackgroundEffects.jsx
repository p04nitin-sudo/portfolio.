
import { useEffect } from "react";

export default function BackgroundEffects() {
  useEffect(() => {
    const root = document.documentElement;

    root.classList.add("glow-background");

    return () => {
      root.classList.remove("glow-background");
    };
  }, []);

  return (
    <div
      className="floating-glow-background"
      aria-hidden="true"
    >
      <div className="glow-orb glow-orb-one" />
      <div className="glow-orb glow-orb-two" />
      <div className="glow-orb glow-orb-three" />
      <div className="glow-orb glow-orb-four" />
    </div>
  );
}
