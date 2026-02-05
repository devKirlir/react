import React, { useEffect, useRef, useState } from "react";
import ValueWithDelta from "./ValueWithDelta";

interface DataPoint {
  value: number;
  delta?: string;
  isUp?: boolean;
  isDown?: boolean;
  unit?: string;
  isErrorUp?: boolean; // Добавлено поле для единицы измерения
}

interface NktChartProps {
  title: string;
  icon: string;
  data: DataPoint[];
  months: string[];
  threshold?: number;
  color?: string;
}

const NktChart: React.FC<NktChartProps> = ({
  title,
  icon,
  data,
  months,
  threshold,
  color = "#3A4B5D",
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [containerSize, setContainerSize] = useState({
    width: 400,
    height: 90,
  });

  useEffect(() => {
    if (!svgRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      setContainerSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    observer.observe(svgRef.current);
    return () => observer.disconnect();
  }, []);

  // Расчет меток
  const allValues = [...data.map((d) => d.value), threshold || 0];
  const minY = Math.min(...allValues) - 5;
  const maxY = Math.max(...allValues) + 5;
  const itemWidth = containerSize.width / months.length;
  const halfItemWidth = itemWidth / 2; // Для центрирования линий
  const scaleY = containerSize.height / (maxY - minY);

  return (
    <div className="bg-[#191E22] border-2 border-[#242E36] p-6 rounded-2xl bg-pattern flex flex-col h-full gap-6">
      {/* Шапка */}
      <div className="flex items-center gap-2">
        <img src={icon} alt="chart-icon" className="w-4 h-4" />
        <span className="text-[#BCC5CC] text-base font-medium">{title}</span>
      </div>

      {/* Блок с значением и дельтой */}
      <div className="flex justify-between items-end">
        <ValueWithDelta
          value={data[data.length - 1].value.toString()}
          delta={data[data.length - 1].delta}
          isUp={data[data.length - 1].isUp}
          isDown={data[data.length - 1].isDown}
          unit={data[data.length - 1].unit} // Передаем единицу измерения
          isErrorUp={data[data.length - 1].isErrorUp}
        />
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${containerSize.width} ${containerSize.height}`}
        style={{ width: "100%", height: "auto" }}
        className="overflow-visible mt-4 mb-4">
        {/* График */}
        <polyline
          points={data
            .map(
              (point, i) =>
                `${halfItemWidth + i * itemWidth},${
                  containerSize.height - (point.value - minY) * scaleY
                }`
            )
            .join(" ")}
          fill="none"
          stroke={color}
          strokeWidth="2"
        />

        {/* Точки */}
        {data.map((point, i) => (
          <g key={i}>
            <circle
              cx={halfItemWidth + i * itemWidth}
              cy={containerSize.height - (point.value - minY) * scaleY}
              r="4"
              fill="#FF6B6B"
              stroke="#FF6B6B"
              strokeWidth="2"
            />
            <text
              x={halfItemWidth + i * itemWidth}
              y={containerSize.height - (point.value - minY) * scaleY - 14}
              textAnchor="middle"
              dominantBaseline="central"
              style={{ fill: "#FFFFFF" }}>
              {point.value}
            </text>
          </g>
        ))}

        {/* Вертикальные разделители */}
        {Array.from({ length: months.length - 1 }, (_, i) => (
          <line
            key={`grid-${i}`}
            x1={(i + 1) * itemWidth}
            y1="0"
            x2={(i + 1) * itemWidth}
            y2={containerSize.height}
            stroke="#2C3740"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        ))}

        {/* Ось X */}
        <line
          x1="0"
          y1={containerSize.height}
          x2={containerSize.width}
          y2={containerSize.height}
          stroke="#60707D"
          strokeWidth="2"
        />

        {/* Метки месяцев */}
        {months.map((month, i) => (
          <g key={`month-${i}`}>
            <line
              x1={halfItemWidth + i * itemWidth}
              y1={containerSize.height}
              x2={halfItemWidth + i * itemWidth}
              y2={containerSize.height + 5}
              stroke="#60707D"
              strokeWidth="1"
            />
            <text
              x={halfItemWidth + i * itemWidth}
              y={containerSize.height + 20}
              textAnchor="middle"
              className="text-[#60707D] "
              style={{ fill: "#60707D" }}>
              {month}
            </text>
          </g>
        ))}

        {/* Пороговая линия */}
        {threshold && (
          <line
            x1="0"
            y1={containerSize.height - (threshold - minY) * scaleY}
            x2={containerSize.width}
            y2={containerSize.height - (threshold - minY) * scaleY}
            stroke="#60707D"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        )}
      </svg>
    </div>
  );
};

export default NktChart;
