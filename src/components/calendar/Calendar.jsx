import styled from "styled-components";

const CalendarWrapper = styled.div`
  width: 100%;
  padding: 24px;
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
  text-indent: ${(props) => (props.$today ? "0" : "-9999px")};
  background-color: ${(props) => props.$bgColor};
  border-radius: 6px;
  border: 1px solid rgba(255,255,255,0.2);
  transition: 0.2s ease;
`;

const Calendar = ({ days, boxType = "white", progress = {}, joinDate }) => {
  const today = new Date();
  const month = today.getMonth() + 1;
  const todayDate = today.getDate();

  const weekDays = [ "월", "화", "수", "목", "금", "토" ,"일"];
  const toDateOnly = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  };

  const joinDateObj = joinDate ? new Date(joinDate) : null;

  const getColorByProgress = (value, isBeforeJoin, isFuture) => {
    if (isBeforeJoin) return "#012A47"; // 가입 전 날짜
    if (isFuture) return "transparent";

    if (value == null) return "#FF4949";    // 가입 후 기록 없음(0%)
    if (value >= 90) return "#0090F4";
    if (value >= 40) return "#06BAD9";
    if (value > 0) return "#BCE2FF";

    return "#FF4949"; // value === 0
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
          const dateKey = `${today.getFullYear()}-${String(month).padStart(
            2,
            "0"
          )}-${String(d).padStart(2, "0")}`;

          const progressValue = progress[dateKey];
          const dateObj = new Date(dateKey);  // yyyy-mm-dd → 00:00:00

          const joinDateObjFull = new Date(joinDate);
          const joinDateOnly = toDateOnly(joinDateObjFull); // 시간 제거
          const dateOnly = toDateOnly(dateObj);             // 시간 제거

          const isBeforeJoin = joinDateOnly ? dateOnly < joinDateOnly : false;

          const isFuture = dateObj > today;

          const bgColor = getColorByProgress(progressValue, isBeforeJoin, isFuture);
          const isToday = d === todayDate;

          return (
            <DateBox key={idx} $bgColor={bgColor} $today={isToday}>
              {d}
            </DateBox>
          );
        })}
      </DatesGrid>
    </CalendarWrapper>
  );
};

export default Calendar;
