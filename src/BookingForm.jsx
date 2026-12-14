import {useEffect, useState} from 'react';

export default function BookingForm({initialRoomId, initialDate}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    roomId: initialRoomId ? String(initialRoomId) : '1',
    owner: 'Nam',
    title: '',
    date: initialDate || '2026-12-16',
    startTime: '09:00',
    endTime: '10:00',
  });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      roomId: initialRoomId ? String(initialRoomId) : prev.roomId,
      date: initialDate || prev.date,
    }));
  }, [initialRoomId, initialDate]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await response.json();
    setIsError(!response.ok);
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Đặt phòng</h1>
      <form onSubmit={submit} className="booking-form">
        <label>
          Phòng
          <select {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Nội dung
          <input {...field('title')} placeholder="Nhập nội dung cuộc họp" />
        </label>
        <label>
          Ngày
          <input type="date" {...field('date')} />
        </label>
        <div className="time-row">
          <label>
            Từ
            <input type="time" {...field('startTime')} />
          </label>
          <label>
            Đến
            <input type="time" {...field('endTime')} />
          </label>
        </div>
        <button type="submit" className="btn-primary">
          Đặt phòng
        </button>
        {message && <p className={isError ? 'form-message error' : 'form-message success'}>{message}</p>}
      </form>
    </section>
  );
}
