import { LogoMark } from './LogoMark';
import styles from './Wordmark.module.css';

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={[styles.wordmark, className].filter(Boolean).join(' ')}>
      <LogoMark className={styles.mark} />
      WebScapeStudio
    </span>
  );
}
