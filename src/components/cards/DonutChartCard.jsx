import { PieChart, Pie, Cell } from "recharts";
import "./donutChartCard.css";

function DonutChartCard({ value, category }) {

  // 🔥 CSS 변수에서 색상 읽기
  const colorMap = {
    body: getComputedStyle(document.documentElement).getPropertyValue("--body-color"),
    food: getComputedStyle(document.documentElement).getPropertyValue("--food-color"),
    mind: getComputedStyle(document.documentElement).getPropertyValue("--mind-color"),
    life: getComputedStyle(document.documentElement).getPropertyValue("--life-color"),
  };

  const mainColor = colorMap[category] || "#4dabf7"; // fallback

  const data = [
    { name: "complete", value: value },
    { name: "remain", value: 100 - value },
  ];

  const COLORS = [mainColor, "#ddd"];

  return (
    <div className="donut-card">

      {category && (
        <span className={`category-tag ${category}`}>
          {category.toUpperCase()}
        </span>
      )}

      <div className="donut-chart-wrapper">
        <PieChart width={180} height={180}>
          <Pie
            data={data}
            innerRadius={55}
            outerRadius={80}
            startAngle={90}
            endAngle={-270}
            paddingAngle={1}
            dataKey="value"
          >
            {data.map((entry, idx) => (
              <Cell key={idx} fill={COLORS[idx]} />
            ))}
          </Pie>
        </PieChart>

        <div className="donut-center">
          <b>{value}%</b>
        </div>
      </div>
    </div>
  );
}

export default DonutChartCard;
