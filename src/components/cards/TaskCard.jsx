//import { checkHabitBatch } from "../../service/habitlog.service";
import './taskCard.css'
function TaskCard({ habits, selectedIds, setSelectedIds }) {
  const difficultyMap = {
    easy: 1,
    medium: 2,
    difficult: 3,
  };

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(v => v !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const renderStarImages = (difficulty) => {
    const count = difficultyMap[difficulty];

    return (
      <div className="stars">
        {Array.from({ length: count }, (_, i) => (
          <img
            key={i}
            src="/img/star_filled.svg"
            alt="star"
            className="star-img"
          />
        ))}
      </div>
    );
  };

  const getIcon = (iconKey) => `/img/icons/${iconKey}.png`;

  return (
    <div className="task-card-list" >
      {habits.map((h) => (
        <div key={h.id}  className={`task-card ${h.checkedToday ? "completed" : ""}`}>
          <input
            type="checkbox"
            id={h.id}
            checked={selectedIds.includes(h.id)}
            onChange={() => toggleSelect(h.id)}
          />
          <label htmlFor={h.id} className="checkObjLabel" />

          <div className="info">
            <span className={`category-tag ${h.category}`}>
              {h.category?.toUpperCase()}
            </span>
            {renderStarImages(h.difficulty)}
          </div>

          <div className="img">
            <img
              src={getIcon(h.iconKey)}
              alt="habit icon"
              className="habit-icon"
            />
          </div>

          <div className="title">
            <h3>{h.name}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskCard;
