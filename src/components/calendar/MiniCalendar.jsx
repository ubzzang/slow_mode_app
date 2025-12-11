import './MiniCalendar.css'
function MiniCalendar({ checkedDates }) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const days = new Date(year, month, 0).getDate();

  const dateSet = new Set(checkedDates); // 빠른 체크용

  return (
    <div className="calendar-grid">
      {Array.from({ length: days }, (_, idx) => {
        const day = idx + 1;
        const dateStr = `${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
        const isChecked = dateSet.has(dateStr);

        return (
          <div className={`calendar-day ${isChecked ? 'checked' : ''}`}>
            <span>{day}</span>
          </div>
        );
      })}
    </div>
  );
}

export default MiniCalendar;
