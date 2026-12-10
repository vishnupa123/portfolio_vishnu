import { motion } from 'framer-motion';

/**
 * Soft blur-rise reveal used across the whole site.
 * A new, calmer motion language compared to the old slide fades.
 */
const Reveal = ({ children, delay = 0, y = 28, x = 0, className = '', amount = 0.25 }) => (
  <motion.div
    initial={{ opacity: 0, y, x, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, amount }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default Reveal;
