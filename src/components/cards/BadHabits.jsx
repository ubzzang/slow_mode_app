// components/cards/BadHabits.jsx
import React from "react";
import "./badHabits.css";

function BadHabits({
  habits = [],
  selectedIds = [],
  toggleSelect,
  readOnly = false,
}) {
  const getIcon = (iconKey) => `/img/icons/${iconKey}.png`;

  return (
    <div className="habit-list">
      {habits.map((h) => {
        const inputId = `habit-${h.id}`;
        const checked = selectedIds.includes(h.id); // 체크 상태

        return (
          <div className="habit-item" key={h.id}>
            {/* 체크박스를 표시할지 여부 결정 */}
            {!readOnly && (
              <>
                <input
                  type="checkbox"
                  id={inputId}
                  checked={checked}
                  onChange={() => toggleSelect(h.id)} // 체크박스 클릭 시 toggle
                />
                <label htmlFor={inputId}></label>
              </>
            )}

            <div className="flex" onClick={!readOnly ? () => toggleSelect(h.id) : undefined}>
              <div className="img">
                <img src={getIcon(h.iconKey)} alt="" />
              </div>

              <div className="txt">
                <span className={`category-tag ${h.category}`}>
                  {h.category?.toUpperCase()}
                </span>

                <p className="title">{h.name}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BadHabits;
