// components/popup/BadHabitPopup.jsx
import { useState } from "react";
import { reportBadHabitsBatch } from "../../service/habit.service";
import "./popup.css";
import BadHabits from "../cards/BadHabits";

function BadHabitPopup({ show, habits = [], onClose, onReported }) {
  const [selectedIds, setSelectedIds] = useState([]);

  if (!show) return null;

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (selectedIds.length === 0) {
      alert("최소 1개 이상 선택해주세요.");
      return;
    }

    try {
      // 1) 나쁜 습관 신고 API
      await reportBadHabitsBatch(selectedIds);
      alert("신고 완료! 오늘 점수가 차감되었습니다.");

      // 2) 오늘 신고한 내역 localStorage에 저장
      const todayKey = new Date().toISOString().slice(0, 10);
      localStorage.setItem(
        `reportedBadHabits_${todayKey}`,
        JSON.stringify(selectedIds)
      );

      // 3) 부모 컴포넌트에 알림
      if (onReported) {
        onReported(selectedIds);
      }

      // 4) 선택값 초기화 후 닫기
      setSelectedIds([]);
      onClose();
    } catch (err) {
      console.error(err);
      alert("신고 처리 중 오류가 발생했습니다.");
    }
  };

  const handleClose = () => {
    setSelectedIds([]);
    onClose();
  };

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div
        className="popup-wrap"
        onClick={(e) => e.stopPropagation()} // 바깥 클릭 시만 닫히도록
      >
        <div className="popup-header">
          <h2>저속 노화 신고</h2>
        </div>

        <div className="popup-body">
          {/* 체크박스 리스트 렌더링 */}
          <BadHabits
            habits={habits}
            selectedIds={selectedIds}
            toggleSelect={toggleSelect}
            readOnly={false}
          />
        </div>

        <div className="popup-buttons">
          <button className="btn primary" onClick={handleSubmit}>
            신고하기
          </button>
          <button className="btn secondary" onClick={handleClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

export default BadHabitPopup;
