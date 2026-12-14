import {useEffect, useState} from 'react';

function formatDateVN(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate || '';
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export default function Rooms({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    Promise.all([
      fetch('/api/rooms').then((r) => {
        if (!r.ok) throw new Error('Không tải được danh sách phòng');
        return r.json();
      }),
      fetch(`/api/bookings?date=${encodeURIComponent(selectedDate)}`).then((r) => {
        if (!r.ok) throw new Error('Không tải được lịch đặt phòng');
        return r.json();
      }),
    ])
      .then(([roomList, bookingList]) => {
        if (active) {
          setRooms(roomList);
          setBookings(bookingList);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>
      <div className="date-toolbar">
        <label className="date-pill">
          <span>Ngày: {formatDateVN(selectedDate)}</span>
          <input
            type="date"
            className="date-picker-input"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            aria-label="Chọn ngày xem phòng"
          />
        </label>
      </div>
      {error && <p className="error-banner">{error}</p>}
      {loading ? (
        <p className="muted-text">Đang tải danh sách phòng...</p>
      ) : (
        <div className="card-grid">
          {rooms.map((room) => {
            const activeSlots = bookings.filter((b) => b.roomId === room.id && b.status === 'booked');
            return (
              <article key={room.id} className="info-card">
                <div className="card-body">
                  <h2 className="card-title">{room.name}</h2>
                  <p className="card-meta">Sức chứa: {room.capacity} người</p>
                  {activeSlots.length === 0 ? (
                    <p className="card-meta">Còn trống cả ngày</p>
                  ) : (
                    activeSlots.map((slot) => (
                      <p key={slot.id} className="card-meta">
                        {slot.startTime}–{slot.endTime} đã đặt
                      </p>
                    ))
                  )}
                </div>
                <div className="card-footer">
                  <button type="button" className="btn-primary" onClick={() => onBookRoom(room.id, selectedDate)}>
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
