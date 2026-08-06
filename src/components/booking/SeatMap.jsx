import { Fragment } from "react";

const ROWS = 11;
const COLS = 4; // 2 + aisle + 2

const SeatMap = ({ takenSeats, selected, onSelect }) => {
  let seatNumber = 0;

  return (
    <div className="mx-auto flex w-fit flex-col gap-2">
      {Array.from({ length: ROWS }).map((_, row) => (
        <div key={row} className="flex items-center gap-2">
          {Array.from({ length: COLS }).map((_, col) => {
            seatNumber++;
            const n = seatNumber;
            const taken = takenSeats.has(n);
            const isSelected = selected === n;
            return (
              <Fragment key={n}>
                {col === 2 && <div className="w-3" />}
                <button
                  disabled={taken}
                  onClick={() => onSelect(n)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition ${
                    taken
                      ? "cursor-not-allowed bg-ink-100 text-ink-300 dark:bg-ink-800 dark:text-ink-600"
                      : isSelected
                      ? "bg-brand-500 text-white"
                      : "border border-ink-200 text-ink-700 hover:border-brand-400 dark:border-ink-700 dark:text-ink-200"
                  }`}
                >
                  {n}
                </button>
              </Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default SeatMap;
