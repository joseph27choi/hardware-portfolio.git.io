import styles from './CueCirclePreview.module.css';

export function CueCirclePreview() {
  return (
    <figure className={styles.preview}>
      <div className={styles.screens}>
        <section className={styles.screen} aria-label="CueCircle overview illustration">
          <header className={styles.header}>
            <span className={styles.wordmark}>CueCircle</span>
            <p className={styles.heading}>Overview</p>
          </header>
          <div className={styles.location}>
            <span>Last location</span>
            <strong>Near the park</strong>
          </div>
          <p className={styles.sectionLabel}>Your family</p>
          <ul className={styles.members}>
            <li><strong>You</strong><span className={styles.sharing}>Sharing</span></li>
            <li><strong>Family member</strong><span className={styles.paused}>Paused</span></li>
          </ul>
          <div className={styles.habit}>
            <strong>Picked up your phone?</strong>
            <span>Log a pickup cue</span>
          </div>
        </section>

        <section className={styles.screen} aria-label="CueCircle family chat illustration">
          <header className={styles.header}>
            <span className={styles.wordmark}>CueCircle</span>
            <p className={styles.heading}>Family chat</p>
          </header>
          <ul className={styles.feed}>
            <li className={styles.incoming}>
              <strong>Family member</strong>
              <span>Ready for dinner?</span>
            </li>
            <li className={styles.outgoing}>
              <strong>You</strong>
              <span>I’ll set the table.</span>
            </li>
            <li className={styles.cue}>
              <strong>Pickup cue</strong>
              <span>You logged a phone pickup.</span>
            </li>
          </ul>
        </section>
      </div>
      <figcaption>Overview and family chat illustrated with sample data</figcaption>
    </figure>
  );
}
