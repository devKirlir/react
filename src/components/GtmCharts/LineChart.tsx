// LineChart.tsx
import React, { useRef, useEffect, useState } from 'react'

interface LineChartData {
	month: string
	series: Record<string, number>
}

interface LineChartProps {
	data: LineChartData[]
	months: string[]
	colors: Record<string, string>
}

const LineChart: React.FC<LineChartProps> = ({ data, months, colors }) => {
	const svgRef = useRef<SVGSVGElement>(null)
	const [containerSize, setContainerSize] = useState({
		width: 530,
		height: 325,
	})

	useEffect(() => {
		if (!svgRef.current) return
		const observer = new ResizeObserver(entries => {
			setContainerSize({
				width: entries[0].contentRect.width,
				height: entries[0].contentRect.height,
			})
		})
		observer.observe(svgRef.current)
		return () => observer.disconnect()
	}, [])

	// Получаем уникальные ключи серий из данных
	const seriesKeys = Object.keys(data[0]?.series || {})

	// Расчет максимального значения для масштабирования
	const maxValues = data.flatMap(item => Object.values(item.series))
	const maxValue = Math.max(...maxValues)

	// Геометрические параметры
	const pointRadius = 4
	const itemWidth = containerSize.width / months.length
	const halfItemWidth = itemWidth / 2

	return (
		<div className='p-6' style={{ width: '100%', height: '100%' }}>
			<svg
				ref={svgRef}
				viewBox={`0 0 ${containerSize.width} ${containerSize.height}`}
				className='w-full h-auto'
				style={{ overflow: 'visible' }}
			>
				{/* Вертикальные пунктирные линии */}
				{Array.from({ length: months.length - 1 }).map((_, i) => (
					<line
						key={`grid-${i}`}
						x1={(i + 1) * itemWidth}
						y1='0'
						x2={(i + 1) * itemWidth}
						y2={containerSize.height}
						stroke='#2C3740'
						strokeWidth='1'
						strokeDasharray='4 4'
					/>
				))}

				{/* Ось X */}
				<line
					x1='0'
					y1={containerSize.height}
					x2={containerSize.width}
					y2={containerSize.height}
					stroke='#60707D'
					strokeWidth='1'
				/>

				{/* Линии и точки */}
				{seriesKeys.map(seriesKey => (
					<>
						<path
							d={months
								.map((_, i) => {
									const x = halfItemWidth + i * itemWidth
									const y =
										containerSize.height -
										(data[i].series[seriesKey] / maxValue) *
											(containerSize.height - 25)
									return `${i === 0 ? 'M' : 'L'} ${x},${y}`
								})
								.join(' ')}
							stroke={colors[seriesKey]}
							strokeWidth='2'
							fill='none'
						/>
						{months.map((_, i) => (
							<circle
								key={`${seriesKey}-${i}`}
								cx={halfItemWidth + i * itemWidth}
								cy={
									containerSize.height -
									(data[i].series[seriesKey] / maxValue) *
										(containerSize.height - 25)
								}
								r={pointRadius}
								fill={colors[seriesKey]}
							/>
						))}
					</>
				))}

				{/* Метки месяцев */}
				{months.map((month, i) => (
					<g key={`month-${i}`}>
						<line
							x1={halfItemWidth + i * itemWidth}
							y1={containerSize.height}
							x2={halfItemWidth + i * itemWidth}
							y2={containerSize.height + 5}
							stroke='#60707D'
							strokeWidth='1'
						/>
						<text
							x={halfItemWidth + i * itemWidth}
							y={containerSize.height + 20}
							textAnchor='middle'
							className='text-[#60707D]'
							style={{ fill: '#60707D' }}
						>
							{month}
						</text>
					</g>
				))}

				{/* Значения на точках */}
				{months.map((_, i) =>
					seriesKeys.map(seriesKey => (
						<text
							key={`${seriesKey}-${i}-label`}
							x={halfItemWidth + i * itemWidth}
							y={
								containerSize.height -
								(data[i].series[seriesKey] / maxValue) *
									(containerSize.height - 25) -
								8
							}
							textAnchor='middle'
							style={{ fill: '#FFFFFF' }}
						>
							{data[i].series[seriesKey]}
						</text>
					))
				)}
			</svg>
		</div>
	)
}

export default LineChart
