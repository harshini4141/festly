import React from 'react';

// Utility: format Date -> 'YYYY-MM-DD'
function fmt(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addMonths(date, delta) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + delta);
  return d;
}

const weekdayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar({
  value,                // selected date string 'YYYY-MM-DD'
  onChange,             // (dateString) => void
  statusMap = {},       // { 'YYYY-MM-DD': 'booked'|'blocked'|'pending'|'available' }
  disableDates = new Set(), // Set of strings of disabled dates
  minDate,              // optional 'YYYY-MM-DD'
  maxDate,              // optional 'YYYY-MM-DD'
  startMonth,           // optional Date object month to show initially
  allowPast = false,    // if false, past days are disabled
  compact = false       // smaller cell styles
}) {
  const today = React.useMemo(() => fmt(new Date()), []);
  const [month, setMonth] = React.useState(() => startMonth ? new Date(startMonth) : (value ? new Date(value) : new Date()));

  const y = month.getFullYear();
  const m = month.getMonth();

  const firstOfMonth = new Date(y, m, 1);
  const startDay = firstOfMonth.getDay(); // 0..6
  const daysInMonth = new Date(y, m + 1, 0).getDate();

  const days = [];
  // leading blanks
  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(new Date(y, m, d));
  }

  const isDisabled = (dateStr) => {
    if (!allowPast && dateStr < today) return true;
    if (minDate && dateStr < minDate) return true;
    if (maxDate && dateStr > maxDate) return true;
    return disableDates.has(dateStr);
  };

  const onSelect = (d) => {
    const dateStr = fmt(d);
    if (isDisabled(dateStr)) return;
    onChange && onChange(dateStr);
  };

  const classByStatus = (status) => {
    switch (status) {
      case 'booked': return 'bg-red-100 text-red-700 border-red-300';
      case 'blocked': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'available': return 'bg-green-100 text-green-700 border-green-300';
      default: return '';
    }
  };

  const cellBase = compact ? 'h-10' : 'h-12';

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          className="px-3 py-1 rounded border text-gray-700 hover:bg-gray-50"
          onClick={() => setMonth(addMonths(month, -1))}
        >
          ←
        </button>
        <div className="font-semibold text-gray-800">
          {month.toLocaleString('default', { month: 'long' })} {y}
        </div>
        <button
          type="button"
          className="px-3 py-1 rounded border text-gray-700 hover:bg-gray-50"
          onClick={() => setMonth(addMonths(month, 1))}
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-1">
        {weekdayLabels.map(lbl => (
          <div key={lbl} className="py-1">{lbl}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((d, idx) => {
          if (!d) return <div key={`blank-${idx}`} />;
          const dateStr = fmt(d);
          const selected = value === dateStr;
          const status = statusMap[dateStr];
          const disabled = isDisabled(dateStr);
          const classes = [
            'border rounded flex items-center justify-center select-none',
            cellBase,
            selected ? 'ring-2 ring-purple-500' : '',
            disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-purple-50',
            status ? classByStatus(status) : ''
          ].join(' ');
          return (
            <button key={dateStr} type="button" className={classes} onClick={() => onSelect(d)}>
              <span className="text-sm">{d.getDate()}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-600">
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-green-200 border border-green-400"/> Available</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-amber-200 border border-amber-400"/> Pending</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-red-200 border border-red-400"/> Booked</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-gray-200 border border-gray-400"/> Blocked</div>
      </div>
    </div>
  );
}
