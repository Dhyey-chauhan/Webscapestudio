import { Button } from '@/components/ui/Button';
import styles from './not-found.module.css';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main id="main" data-ground="night" className={styles.page}>
      <div className="wrap">
        <p className="t-label t-muted">404</p>
        <h1 className={`t-h1 ${styles.title}`}>This page doesn’t exist.</h1>
        <Button href="/">Back to the home page</Button>
      </div>
    </main>
  );
}
