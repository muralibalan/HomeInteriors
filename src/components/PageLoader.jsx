import { motion } from 'framer-motion';
import styles from './PageLoader.module.css';

function PageLoader() {
  return (
    <motion.div
      className={styles.loaderOverlay}
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.1, delay: 0.7 }}
    >
      <div className={styles.loaderShell}>
        <div className={styles.loaderRing} />
        <span>UrbanNest Interiors</span>
      </div>
    </motion.div>
  );
}

export default PageLoader;
