import { useState } from "react";
import { reportBadHabitsBatch } from "../../service/habit.service";
import "./popup.css";
import BadHabits from "../cards/BadHabits";

function BadHabitPopup({ show, habits, onClose, onReported }) {
  const [selectedIds, setSelectedIds] = useState([]);


  if (!show) return null;

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    if (selectedIds.length === 0) {
      alert("최소 1개 이상 선택해주세요.");
      return;
    }

    reportBadHabitsBatch(selectedIds)
      .then(() => {
        alert("신고 완료! 오늘 점수가 차감되었습니다.");

        // 🔥 오늘 날짜 key 생성
        const todayKey = new Date().toISOString().slice(0, 10);
        localStorage.setItem(`reportedBadHabits_${todayKey}`, JSON.stringify(selectedIds));

        if (onReported) onReported(selectedIds);
        onClose();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h3>저속 노화 신고</h3>

        <BadHabits
          habits={habits}
          selectedIds={selectedIds}
          toggleSelect={toggleSelect}

        />

        <div className="popup-buttons">
          <button className="submit-btn" onClick={handleSubmit}>
            신고하기
          </button>
          <button className="cancel-btn" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

export default BadHabitPopup;
