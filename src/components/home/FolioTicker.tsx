import styles from "./FolioTicker.module.css";

// Darker variants of the SALT palette keep the small ticker labels legible.
const TICKER_LABELS = [
  { label: "STRATEGY", color: "#9c2f20" },
  { label: "MEDIA", color: "#006987" },
  { label: "CONTENT", color: "#875100" },
  { label: "PR", color: "#476612" },
  { label: "INFLUENCER MARKETING", color: "#663d8d" },
  { label: "#NOTWITHOUTUS", color: "#c40b63" },
] as const;

function TickerItems() {
  return (
    <>
      {TICKER_LABELS.map(({ label, color }) => {
        return (
          <li
            key={label}
            className={styles.item}
            style={{ color }}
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
      {TICKER_LABELS.map(({ label, color }) => {
        return (
          <span
            key={label}
            className={styles.item}
            style={{ color }}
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
