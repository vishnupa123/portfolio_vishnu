import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Wraps content in a spring that gently follows the cursor.
 */
const Magnetic = ({ children, strength = 0.28, className = '' }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (event) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: (event.clientX - (rect.left + rect.width / 2)) * strength,
      y: (event.clientY - (rect.top + rect.height / 2)) * strength,
    });
  };

  const handleLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 240, damping: 18, mass: 0.4 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
