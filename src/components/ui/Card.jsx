const Card = ({ className = "", children, ...props }) => (
  <div
    className={`rounded-2xl border border-ink-100 bg-white p-4 shadow-sm shadow-ink-900/5 dark:border-ink-800 dark:bg-ink-900 dark:shadow-none ${className}`}
    {...props}
  >
    {children}
  </div>
);

export default Card;
