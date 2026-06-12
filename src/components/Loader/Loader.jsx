import styles from './Loader.module.css';

const Loader = ({ text = 'Loading...' }) => (
  <div className={styles.loaderWrapper}>
    <div className={styles.spinner}></div>
    <p className={styles.text}>{text}</p>
  </div>
);

export default Loader;
