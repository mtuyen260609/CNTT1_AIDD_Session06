import {useEffect, useState} from 'react';

function formatDateVN(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate || '';
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmingId, setConfirmingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/bookings?owner=Nam')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách lịch');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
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
  }, []);

  const handleConfirmCancel = async (id) => {
    setCancellingId(id);
    setError('');
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || 'Không thể hủy lịch');
      }
      setBookings((prev) => prev.map((item) => (item.id === id ? {...item, status: 'cancelled'} : item)));
      setConfirmingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Lịch của tôi</h1>
      {error && <p className="error-banner">{error}</p>}
      {loading ? (
        <p className="muted-text">Đang tải lịch đặt phòng...</p>
      ) : bookings.length === 0 ? (
        <p className="muted-text">Bạn chưa có lịch đặt phòng nào.</p>
      ) : (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isBooked = booking.status === 'booked';
            const isConfirming = confirmingId === booking.id;
            return (
              <article key={booking.id} className="info-card">
                <div className="card-body">
                  <h2 className="card-title">{booking.title}</h2>
                  <p className="card-meta">{booking.roomName}</p>
                  <p className="card-meta">
                    {formatDateVN(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                  <div className="badge-row">
                    <span className={isBooked ? 'status-badge booked' : 'status-badge cancelled'}>
                      {isBooked ? 'Đã đặt' : 'Đã hủy'}
                    </span>
                  </div>
                </div>
                {isBooked && (
                  <div className="card-footer">
                    {isConfirming ? (
                      <div className="confirm-box">
                        <p className="confirm-text">Bạn có chắc chắn muốn hủy lịch này không?</p>
                        <div className="confirm-actions">
                          <button
                            type="button"
                            className="btn-primary"
                            disabled={cancellingId === booking.id}
                            onClick={() => handleConfirmCancel(booking.id)}
                          >
                            Chắc chắn hủy
                          </button>
                          <button
                            type="button"
                            className="btn-secondary"
                            disabled={cancellingId === booking.id}
                            onClick={() => setConfirmingId(null)}
                          >
                            Giữ lại
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="btn-outline-danger"
                        onClick={() => setConfirmingId(booking.id)}
                      >
                        Hủy lịch
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
