const Card = ({ className = "", children, ...props }) => (
  <div
    className={`rounded-2xl border border-ink-200/80 bg-white p-4 shadow-[0_12px_30px_-26px_rgba(29,51,69,0.5)] dark:border-ink-800 dark:bg-ink-900 dark:shadow-none ${className}`}
    {...props}
  >
    {children}
  </div>
);

export default Card;
