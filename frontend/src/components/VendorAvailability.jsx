import React from 'react';
import Calendar from './Calendar.jsx';

// Storage key for manual blocks (not booked-by-system)
const AVAIL_KEY = 'festly_availability';

function loadBlocks() {
  try { return JSON.parse(localStorage.getItem(AVAIL_KEY) || '{}'); } catch { return {}; }
}
function saveBlocks(obj) {
  localStorage.setItem(AVAIL_KEY, JSON.stringify(obj));
}

export default function VendorAvailability({ vendorId }) {
  const [blocks, setBlocks] = React.useState(() => loadBlocks());
  const [bookings, setBookings] = React.useState([]);

  React.useEffect(() => {
    const b = JSON.parse(localStorage.getItem('festly_bookings') || '[]');
    setBookings(b);
  }, []);

  // Derive sets
  const blockedDates = React.useMemo(() => new Set(Object.keys(blocks[vendorId] || {})), [blocks, vendorId]);
  const bookedDates = React.useMemo(() => new Set(
    bookings
      .filter(b => b.vendorId === vendorId && (b.status === 'confirmed' || b.status === 'completed'))
      .map(b => b.eventDate)
  ), [bookings, vendorId]);
  const pendingDates = React.useMemo(() => new Set(
    bookings
      .filter(b => b.vendorId === vendorId && b.status === 'pending')
      .map(b => b.eventDate)
  ), [bookings, vendorId]);

  const statusMap = React.useMemo(() => {
    const map = {};
    pendingDates.forEach(d => { map[d] = 'pending'; });
    bookedDates.forEach(d => { map[d] = 'booked'; });
    blockedDates.forEach(d => { if (!map[d]) map[d] = 'blocked'; });
    return map;
  }, [pendingDates, bookedDates, blockedDates]);

  const disableDates = React.useMemo(() => new Set([...bookedDates]), [bookedDates]);

  const toggleBlock = (dateStr) => {
    // Don't allow toggling if booked or pending
    if (bookedDates.has(dateStr) || pendingDates.has(dateStr)) return;
    const next = { ...blocks };
    if (!next[vendorId]) next[vendorId] = {};
    if (next[vendorId][dateStr]) {
      delete next[vendorId][dateStr];
    } else {
      next[vendorId][dateStr] = 'blocked';
    }
    setBlocks(next);
    saveBlocks(next);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Availability Calendar</h3>
        <p className="text-sm text-gray-500">Click a day to block/unblock</p>
      </div>
      <Calendar
        value={undefined}
        onChange={toggleBlock}
        statusMap={statusMap}
        disableDates={disableDates}
        allowPast={false}
      />
      <div className="mt-4 text-sm text-gray-600">
        <p><strong>Notes:</strong></p>
        <ul className="list-disc list-inside">
          <li>Red = booked (from confirmed/completed bookings)</li>
          <li>Yellow = pending requests (awaiting your action)</li>
          <li>Gray = manually blocked by you</li>
          <li>Green = available</li>
        </ul>
      </div>
    </div>
  );
}
