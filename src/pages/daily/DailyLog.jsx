import { useEffect, useState } from "react";
import { getMyHabits, reshuffleHabits } from "../../service/userhabit.service";
import TaskCard from "../../components/cards/TaskCard";
import Calendar from "../../components/calendar/Calendar";
import "./DailyLog.css";
import { checkHabitBatch } from "../../service/habitlog.service";
import dailyScoreService from "../../service/dailyscore.service";
import { getMonthDays } from "../../utils/Date";
import useUserStore from "../../store/useUserStore";
import { getBadHabits } from "../../service/habit.service";
import BadHabitPopup from "../../components/popup/BadHabitPopup";
import BadHabits from "../../components/cards/BadHabits";
import html2canvas from "html2canvas";
import { getCutImages } from "../../utils/scoreToImage";
import CutImageCard from "../../components/cards/CutImageCard";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function DailyLog() {
  gsap.registerPlugin(ScrollTrigger);
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const days = getMonthDays(year, month - 1);

  const [showPopup, setShowPopup] = useState(false);
  const [badHabitList, setBadHabitList] = useState([]);
  const [habits, setHabits] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [calendarProgress, setCalendarProgress] = useState({});
  const [reportedHabits, setReportedHabits] = useState([]);
  const [todayScore, setTodayScore] = useState(null);
  const [cutImages, setCutImages] = useState(null);

  const currentUser = useUserStore((state) => state.user);

  const getBadHabitKey = () => {
    const todayKey = new Date().toISOString().slice(0, 10);
    return `reportedBadHabits_${currentUser?.id}_${todayKey}`;
  };

  const loadHabits = () => {
    getMyHabits()
      .then((res) => setHabits(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadHabits();
  }, []);

  useEffect(() => {
    getBadHabits().then((res) => setBadHabitList(res.data));
  }, []);


  useEffect(() => {
    if (!currentUser?.id) return;
    setReportedHabits([]);
  }, [currentUser?.id]);

  useEffect(() => {
    if (!currentUser?.id || badHabitList.length === 0) return;

    const saved = localStorage.getItem(getBadHabitKey());
    if (saved) {
      const ids = JSON.parse(saved);
      const mapped = badHabitList.filter((h) => ids.includes(h.id));
      setReportedHabits(mapped);
    }
  }, [badHabitList, currentUser?.id]);



  // ⭐ habits 변경 감지 자동 재계산 제거 - reshuffle에서만 처리
  // useEffect(() => {
  //   if (habits.length === 0) return;
  //   const todayKey = new Date().toISOString().slice(0, 10);
  //   dailyScoreService
  //     .recalcDay(todayKey)
  //     .then(() => refreshCalendar())
  //     .catch((err) => console.error(err));
  // }, [habits]);

  useEffect(() => {
    if (todayScore) {
      setCutImages(getCutImages(todayScore));
    }
  }, [todayScore]);

  const refreshCalendar = () => {
    dailyScoreService
      .getMonthlyProgress(year, month)
      .then((res) => setCalendarProgress(res.data))
      .catch((err) => console.error(err));
  };

  const refreshTodayScore = () => {
    dailyScoreService.getTodayScore().then((res) => {
      setTodayScore(res.data);
      setCutImages(getCutImages(res.data));
    });
  };

  const handleOpenBadPopup = () => {
    setShowPopup(true);
  };

  const handleCheckAll = async () => {
    const unchecked = habits
      .filter(h => !h.checkedToday && selectedIds.includes(h.id))
      .map(h => h.id);

    if (unchecked.length === 0) {
      alert("이미 오늘 완료한 습관입니다.");
      return;
    }

    try {
      await checkHabitBatch(unchecked);
      await loadHabits();
      setSelectedIds([]);

      // ⭐ 점수 갱신
      refreshTodayScore();
      refreshCalendar();

    } catch (e) {
      console.error(e);
    }
  };

  const handleReshuffle = async () => {
    try {
      // ⭐ reshuffle은 백엔드에서 점수 재계산까지 완료
      const res = await reshuffleHabits();
      setHabits(res.data);
      setSelectedIds([]);

      // ⭐ UI 갱신
      refreshTodayScore();
      refreshCalendar();

    } catch (err) {
      console.error(err);
    }
  };

  const completedCount = habits.filter((h) => h.checkedToday).length;

  function getDayCount(createdAt) {
    if (!createdAt) return 1;
    const start = new Date(createdAt);
    const today = new Date();
    const diffMs = today - start;
    return Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
  }

  const dayCount = getDayCount(currentUser?.createTime);

  // 초기 로드
  useEffect(() => {
    refreshTodayScore();
    refreshCalendar();
  }, []);

  const handleDownload = () => {
    const element = document.getElementById("cut-wrapper");

    if (!element) {
      alert("이미지가 준비되지 않았어요!");
      return;
    }

    html2canvas(element).then((canvas) => {
      const link = document.createElement("a");
      link.download = `daily_cut_${new Date().toISOString().slice(0, 10)}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".calBox", {
      opacity: 0,
      y: 50,
      duration: 1.5,
      ease: "power3.out",
    });
    gsap.from(".taskBox", {
      opacity: 0,
      y: 50,
      duration: 1.5,
      ease: "power3.out",
    });
  }, []);

  return (
    <div className="container">
      <div className="inner">
        <div className="dailyLog">
          <div className="calBox">
            <div className="top">
              <div className="cha">
                <img src="/img/character/basic.svg" alt="" />
              </div>
              <div className="text">
                발걸음<br />
                <span>{dayCount}일 </span>째
              </div>
            </div>

            <Calendar
              days={days}
              boxType="black"
              progress={calendarProgress}
              joinDate={currentUser?.createTime}
              year={year}
              month={month}
            />

            <div className="colorBox">
              <ul>
                <li><div className="legend miss"></div><span>미수행</span></li>
                <li><div className="legend low"></div><span>0~29점</span></li>
                <li><div className="legend mid-low"></div><span>30~49점</span></li>
                <li><div className="legend mid"></div><span>50~74점</span></li>
                <li><div className="legend high"></div><span>75~99점</span></li>
                <li><div className="legend perfect"></div><span>100점</span></li>
              </ul>
            </div>
          </div>

          <div className="taskBox">
            <div className="top">
              <div className="txtInfo">
                <div className="date">
                  {year}년 {month}월 {day}일
                </div>
                <div className="progressText">
                  {habits.length}개 중 <span>{completedCount}개</span> 완료
                </div>
              </div>
              <div className="btn-box">
                <button className="changeBtn" onClick={handleReshuffle}>
                  Task 변경
                </button>
                <button className="badBtn" onClick={handleOpenBadPopup}>
                  고속노화 신고
                </button>
                <button onClick={handleCheckAll} id="checkAll">
                  완료
                </button>
              </div>
            </div>

            <TaskCard
              habits={habits}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
            />

            {reportedHabits.length > 0 && (
              <div className="reported-box">
                <h4>고속노화 목록</h4>
                <BadHabits habits={reportedHabits} readOnly={true} />
              </div>
            )}

            <div className="cut-box-wrap">
              <div className="tit">
                <h4>하루요약</h4>
                <button onClick={handleDownload} className="cutBtn">
                  네컷 다운로드
                </button>
              </div>
              <div className="cut-box">
                {cutImages && (
                  <div className="hidden-capture">
                    <CutImageCard images={cutImages} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <BadHabitPopup
        show={showPopup}
        habits={badHabitList}
        onClose={() => setShowPopup(false)}
        onReported={(ids) => {
          localStorage.setItem(getBadHabitKey(), JSON.stringify(ids));
          const mapped = badHabitList.filter((h) => ids.includes(h.id));
          setReportedHabits(mapped);

          refreshTodayScore();
          refreshCalendar();
        }}
      />
    </div>
  );
}

export default DailyLog;