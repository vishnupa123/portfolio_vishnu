import { useState, useRef } from "react";

/**
 * A hook that tracks mouse cursor position relative to an element
 * and outputs CSS transformation styles to produce a smooth 3D tilt effect.
 * @param {number} maxRotate - Maximum rotation in degrees.
 * @returns {object} { cardRef, style, handleMouseMove, handleMouseLeave }
 */
export const use3DTilt = (maxRotate = 12) => {
  const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse position inside element
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angles
    // rotateX is rotation around X-axis (up/down tilt, driven by mouse Y)
    // rotateY is rotation around Y-axis (left/right tilt, driven by mouse X)
    const rotateX = ((centerY - y) / centerY) * maxRotate;
    const rotateY = ((x - centerX) / centerX) * maxRotate;

    setCoords({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    // Reset to neutral position
    setCoords({ rotateX: 0, rotateY: 0 });
  };

  const style = {
    transform: `perspective(1000px) rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg)`,
    transition: "transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)",
    transformStyle: "preserve-3d",
  };

  return { cardRef, style, handleMouseMove, handleMouseLeave };
};
