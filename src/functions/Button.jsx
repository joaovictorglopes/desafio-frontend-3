import styles from './Button.module.css';

export default function Button({ label, onClick, variant, wide }) {
  return (
    <button
      className={`${styles.btn} ${styles[variant] || ''} ${wide ? styles.wide : ''}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}
