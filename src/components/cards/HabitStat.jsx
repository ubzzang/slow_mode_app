import MiniCalendar from "../calendar/MiniCalendar";
import './HabitStat.css'

function HabitStatCard({ stat }) {
  const { title, iconKey, monthCount, checkedDates, category  } = stat;

  return (
    <div className="habit-stat-card">
      <div className="habit-stat-header">
        <img src={`/img/icons/${iconKey}.png`} alt="" />
        <div>
          <span className={`category-tag ${category}`}>
            {category}
          </span>
          <h3>{title}</h3>
          <div className="bar-graph">
            <div className="bar-full">
              <div
              className="bar"
              style={{ width: `${(monthCount / 30) * 100}%` }}
            />
            </div>
            <span>{monthCount}일</span>
          </div>
        </div>
      </div>

      <MiniCalendar checkedDates={checkedDates} />
    </div>
  );
}
export default HabitStatCard;