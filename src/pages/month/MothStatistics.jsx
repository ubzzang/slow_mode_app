import { useEffect, useState } from "react";
import "./mothStatistics.css";
import {
  getMonthlyAverage,
  getMonthlyTasks,
  getTop3Habits,
} from "../../service/month.service";
import DonutChartCard from "../../components/cards/DonutChartCard";
import Calendar from "../../components/calendar/Calendar";
import { getMonthDays } from "../../utils/Date";
import useUserStore from "../../store/useUserStore";
import dailyScoreService from "../../service/dailyscore.service";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HabitStatCard from "../../components/cards/HabitStat";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

function MothStatistics() {
  gsap.registerPlugin(ScrollTrigger);

  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;

  const days = getMonthDays(year, month - 1);
  const currentUser = useUserStore((state) => state.user);

  const [progress, setProgress] = useState({});
  const [top3, setTop3] = useState([]);
  const [taskCards, setTaskCards] = useState([]);
  const [monthlyAvg, setMonthlyAvg] = useState(null);

  const goPrevMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  };

  const goNextMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  };

  /* -------------------- API 호출 -------------------- */
  useEffect(() => {
    getMonthlyTasks(year, month).then((res) => setTaskCards(res.data));
  }, [year, month]);

  useEffect(() => {
    dailyScoreService
      .getMonthlyProgress(year, month)
      .then((res) => setProgress(res.data));
  }, [year, month]);

  useEffect(() => {
    getMonthlyAverage(year, month).then((res) => setMonthlyAvg(res.data));
  }, [year, month]);

  useEffect(() => {
    getTop3Habits(year, month).then((res) => setTop3(res.data));
  }, [year, month]);

  /* -------------------- 계산 함수 -------------------- */
  const getRoutineDays = (progress) => Object.keys(progress).length;

  const getStreak = (progress) => {
    const dates = Object.keys(progress).sort();
    if (dates.length === 0) return 0;

    let streak = 1,
      max = 1;

    for (let i = 1; i < dates.length; i++) {
      const prev = new Date(dates[i - 1]);
      const curr = new Date(dates[i]);
      const diff = (curr - prev) / 86400000;

      if (diff === 1) {
        streak++;
        max = Math.max(max, streak);
      } else streak = 1;
    }
    return max;
  };

  const getPerfectDays = (progress) =>
    Object.values(progress).filter((v) => v === 100).length;

  const getIcon = (iconKey) => `/img/icons/${iconKey}.png`;

  /* -------------------------------
      ScrollTrigger 섹션 애니메이션 
  --------------------------------*/
  const animateSection = (section, items, options = {}) => {
    const sectionEl = document.querySelector(section);
    const itemEls = gsap.utils.toArray(items);
    if (!sectionEl || itemEls.length === 0) return;

    gsap.from(itemEls, {
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
      ...options,
    });
  };

  /* -------------------- 애니메이션 적용 -------------------- */

  // 메인 타이틀
  useEffect(() => {
    if (monthlyAvg)
      animateSection(".mainTit", ".mainTit", { y: 80, duration: 1 });
  }, [monthlyAvg]);

  // 캘린더
  useEffect(() => {
    animateSection(".calendar-section", ".calendar-section .con", {
      y: 80,
      duration: 1.2,
    });
  }, [progress]);

  // 카테고리 도넛그래프
  useEffect(() => {
    if (monthlyAvg)
      animateSection(
        ".category-donut-section",
        ".category-donut-section .con > div",
        { y: 40 }
      );
  }, [monthlyAvg]);

  // 루틴 발걸음 (Swiper)
  useEffect(() => {
    if (taskCards.length === 0) return;

    requestAnimationFrame(() => {
      animateSection(".task-card-section", ".task-card-section .swiper-slide", {
        y: 40,
      });
    });
  }, [taskCards]);

  // TOP3
  useEffect(() => {
    if (top3.length === 0) return;

    requestAnimationFrame(() => {
      animateSection(".top3-box", ".top3-itm", { y: 40 });
    });
  }, [top3]);

  return (
    <div className="container monthly-container">
      {monthlyAvg && (
        <div className="monthly-stats-box">

          {/* ---------------- 메인 타이틀 ---------------- */}
          <div className="mainTit">
            <div className="inner">
              <button onClick={goPrevMonth} className="preMonth">
                <img src="/img/sub/prevBtn.png" alt="" />
              </button>
              <img src="/img/character/summary.svg" alt="" />
              <h1>
                <span>{year}년 {month}월</span>
                <br />
                월간 통계
              </h1>
              <button onClick={goNextMonth} className="nextMonth">
                <img src="/img/sub/nextBtn.png" alt="" />
              </button>
            </div>
          </div>

          {/* ---------------- 캘린더 ---------------- */}
          <div className="calendar-box">
            <div className="inner">
              <div className="calendar-section">
                <div className="con">
                  <div className="calendar-box">
                    <Calendar
                      days={days}
                      boxType="white"
                      progress={progress}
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

                  <div className="summation-box">
                    <div><span>평균점수</span><p>{monthlyAvg.monthlyAverage}점</p></div>
                    <div><span>발걸음 수행</span><p>{getRoutineDays(monthlyAvg.dailyProgress)}일</p></div>
                    <div><span>연속일</span><p>{getStreak(monthlyAvg.dailyProgress)}일</p></div>
                    <div><span>100% 달성</span><p>{getPerfectDays(monthlyAvg.dailyProgress)}일</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ---------------- 카테고리 도넛 ---------------- */}
          <div className="category-donut-section">
            <div className="inner">
              <h2>카테고리별 달성률</h2>
              <p className="subTit">매월 1일부터 오늘까지 카테고리별 달성률</p>
              <div className="con">
                <DonutChartCard value={monthlyAvg.categoryAverage.body} category="body" />
                <DonutChartCard value={monthlyAvg.categoryAverage.food} category="food" />
                <DonutChartCard value={monthlyAvg.categoryAverage.mind} category="mind" />
                <DonutChartCard value={monthlyAvg.categoryAverage.life} category="life" />
              </div>
            </div>
          </div>

          {/* ---------------- 루틴 발걸음 ---------------- */}
          <div className="task-card-section">
            <div className="inner">
              <h2>루틴 발걸음</h2>
              <p className="subTit">매월 1일부터 오늘까지의 기록</p>

              {taskCards.length === 0 ? (
                <div className="no-data task-no-data">이 달은 수행된 루틴이 없어요</div>
              ) : (
                <Swiper slidesPerView="auto" spaceBetween={20}  className="taskSwiper">
                  {taskCards.map((stat) => (
                    <SwiperSlide key={stat.habitId}>
                      <HabitStatCard stat={stat} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>
          </div>

          {/* ---------------- TOP3 ---------------- */}
          <div className="top3-box">
            <div className="inner">
              <h2>
                이달의 <span>TOP 3</span>
              </h2>
              <p className="subTit">매월 1일부터 오늘까지의 기록이 반영된 결과예요.</p>

              <div className="top3-list">
                {top3.length === 0 ? (
                  <p className="no-data">이 달은 기록이 없어요</p>
                ) : (
                  top3.map((item, idx) => (
                    <div key={idx} className="top3-itm">
                      <div className="img">
                        <img src={getIcon(item.iconKey)} alt="" />
                      </div>
                      <div className="txt">
                        <p className="title">{item.title}</p>
                        <p className="count"><span>{item.count}</span> 회</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MothStatistics;
