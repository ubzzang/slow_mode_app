// components/popup/BadHabits.jsx
import React from "react";
import "./badHabits.css";

function BadHabits({ habits, selectedIds = [], toggleSelect, readOnly = false }) {
  const getIcon = (iconKey) => `/img/icons/${iconKey}.png`;

  return (
    <div className={`habit-list ${readOnly ? "" : "popup"}`}>
      {habits.map((h) => {
        const inputId = `habit-${h.id}`; // 숫자 대신 안전한 문자열 ID로 변환!

        return (
          <div key={h.id} className="habit-item">

            {/* readOnly가 아닐 때만 체크박스 표시 */}
            {!readOnly && (
              <>
                <input
                  type="checkbox"
                  id={inputId}
                  checked={selectedIds.includes(h.id)}
                  onChange={() => toggleSelect(h.id)}
                />
                <label htmlFor={inputId} className="checkObjLabel"></label>
              </>
            )}

            <div className="flex">
              <div className="img">
                <img src={getIcon(h.iconKey)} alt="" className="habit-icon" />
              </div>

              <div className="txt">
                <span className={`category-tag ${h.category}`}>
                  {h.category?.toUpperCase()}
                </span>
                <span className="title">{h.name}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BadHabits;
