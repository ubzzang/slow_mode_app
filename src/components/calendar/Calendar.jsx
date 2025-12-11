import styled from "styled-components";

const CalendarWrapper = styled.div`
  width: 100%;
  padding: ${(props) =>
    props.$type === "white" ? "" : "24px"};
  border-radius: 0;
  background-color: ${(props) =>
    props.$type === "black" ? "#104063" : "#fff"};
  color: ${(props) =>
    props.$type === "black" ? "#fff" : "#000"};
  transition: 0.3s ease;
  padding-top: ${(props) =>
    props.$type === "black" ? "30px" : ""};
  margin-top: ${(props) =>
    props.$type === "black" ? "-27px" : ""};
  box-shadow: ${(props) =>
    props.$type === "black" ? "4px 4px #042D4B" : ""};
  border: ${(props) =>
    props.$type === "black" ? "2px solid #000" : ""};
`;

const CalendarHeader = styled.div`
  font-size: 24px;
  text-align: center;
  margin-bottom: 12px;
  font-weight: 600;
`;

const WeekDaysRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  margin-bottom: 8px;
  font-weight: 600;
  gap: 4px;
`;

const WeekDay = styled.div``;

const DatesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
`;

const DateBox = styled.div`
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-indent: ${(props) =>
    props.$type === "white" ? "0" : props.$today ? "0" : "-9999px"};
  background-color: ${(props) => props.$bgColor};
  border-radius: 6px;
  border: 1px solid rgba(255,255,255,0.2);
  ${(props) =>
    props.$type === "white" &&
    `
      border: 1px solid #ddd;
      height:50px;
    `}
  transition: 0.2s ease;
  color: ${(props) =>
    props.$perfect
      ? "#fff"
      : props.$beforeJoin
        ? "#fff"
        : props.$type === "white"
          ? "#000"
          : "#000"};

`;


const Calendar = ({ days, boxType = "white", progress = {}, joinDate, year, month }) => {
  const today = new Date();

  const weekDays = ["월", "화", "수", "목", "금", "토", "일"];

  const toDateOnly = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

  const joinDateObj = joinDate ? new Date(joinDate) : null;

  const getColorByProgress = (value, isBeforeJoin, isFuture) => {
    if (isBeforeJoin) return "#012A47";    // 가입 전
    if (isFuture) return "transparent";     // 미래 날짜

    if (value == null) return "#FF4949";    // 미수행
    if (value === 100) return "#397edaff";    // 완벽 수행 (100점)
    if (value >= 75) return "#48baf0ff";      // 75~99
    if (value >= 50) return "#60D7EC";      // 50~74
    if (value >= 30) return "#BCE2FF";      // 30~49
    if (value >= 0) return "#FFE5B4";       // 0~29

    return "#FF4949"; // fallback (거의 안 쓰임)
  };


  return (
    <CalendarWrapper $type={boxType}>
      <CalendarHeader>{month}월</CalendarHeader>

      <WeekDaysRow>
        {weekDays.map((day) => (
          <WeekDay key={day}>{day}</WeekDay>
        ))}
      </WeekDaysRow>

      <DatesGrid>
        {days.map((d, idx) => {
          const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const progressValue = progress[dateKey];

          const dateObj = new Date(year, month - 1, d);

          const isBeforeJoin =
            joinDateObj &&
            toDateOnly(dateObj) < toDateOnly(joinDateObj);

          const isFuture =
            dateObj > today;

          const bgColor = getColorByProgress(progressValue, isBeforeJoin, isFuture);

          const isToday =
            year === today.getFullYear() &&
            month === today.getMonth() + 1 &&
            d === today.getDate();

          return (
            <DateBox
              key={idx}
              $bgColor={bgColor}
              $today={isToday}
              $type={boxType}
              $beforeJoin={isBeforeJoin}
              $perfect={progressValue === 100}
            >
              {d}
            </DateBox>
          );
        })}
      </DatesGrid>
    </CalendarWrapper>
  );
};
export default Calendar;