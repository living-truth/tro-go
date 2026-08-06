const SegmentedControl = ({ options, value, onChange }) => (
  <div className="flex rounded-xl bg-ink-100 p-1 dark:bg-ink-800">
    {options.map((opt) => (
      <button
        key={opt.value}
        onClick={() => onChange(opt.value)}
        className={`flex-1 rounded-lg py-1.5 text-sm font-semibold transition ${
          value === opt.value
            ? "bg-white text-ink-900 shadow-sm dark:bg-ink-950 dark:text-ink-50"
            : "text-ink-500 dark:text-ink-400"
        }`}
      >
        {opt.label}
      </button>
    ))}
  </div>
);

export default SegmentedControl;
