import styles from "./FolioTicker.module.css";

const TICKER_LABELS = [
  "STRATEGY",
  "MEDIA",
  "CONTENT",
  "PR",
  "INFLUENCER MARKETING",
  "#NOTWITHOUTUS",
] as const;

function TickerItems() {
  return (
    <>
      {TICKER_LABELS.map((label) => {
        const isTag = label === "#NOTWITHOUTUS";
        return (
          <li
            key={label}
            className={`${styles.item} ${isTag ? styles.accentItem : ""}`}
          >
            <span>{label}</span>
            <span aria-hidden="true" className={styles.separator}>
              —
            </span>
          </li>
        );
      })}
    </>
  );
}

function DuplicateTickerItems() {
  return (
    <div aria-hidden="true" className={`${styles.list} ${styles.duplicate}`}>
      {TICKER_LABELS.map((label) => {
        const isTag = label === "#NOTWITHOUTUS";
        return (
          <span
            key={label}
            className={`${styles.item} ${isTag ? styles.accentItem : ""}`}
          >
            <span>{label}</span>
            <span className={styles.separator}>—</span>
          </span>
        );
      })}
    </div>
  );
}

export function FolioTicker() {
  return (
    <div
      role="region"
      aria-label="SALT Worldwide core disciplines"
      tabIndex={0}
      className={styles.ticker}
    >
      <div className={styles.track}>
        <div className={styles.half}>
          <ul className={styles.list}>
            <TickerItems />
          </ul>
          <DuplicateTickerItems />
        </div>

        <div aria-hidden="true" className={`${styles.half} ${styles.duplicate}`}>
          <DuplicateTickerItems />
          <DuplicateTickerItems />
        </div>
      </div>
    </div>
  );
}
