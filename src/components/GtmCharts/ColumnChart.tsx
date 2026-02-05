import React, { useRef, useEffect, useState } from 'react'

interface ColumnChartProps {
	data: Array<{
		category: string
		series: Record<string, number>
	}>
	categories: string[]
	colors: Record<string, string>
}

const ColumnChart: React.FC<ColumnChartProps> = ({
	data,
	categories,
	colors,
}) => {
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
	const barWidth = 30
	const itemWidth = containerSize.width / categories.length
	const halfItemWidth = itemWidth / 2
	const barSpacing = 13
	const groupWidth = (barWidth + barSpacing) * seriesKeys.length - barSpacing

	return (
		<div className='p-6' style={{ width: '100%', height: '100%' }}>
			<svg
				ref={svgRef}
				viewBox={`0 0 ${containerSize.width} ${containerSize.height}`}
				className='w-full h-auto'
				style={{ overflow: 'visible' }}
			>
				{/* Вертикальные пунктирные линии */}
				{Array.from({ length: categories.length - 1 }).map((_, i) => (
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

				{/* Столбцы */}
				{data.map((categoryGroup, cIndex) =>
					seriesKeys.map((seriesKey, sIndex) => {
						const value = categoryGroup.series[seriesKey]
						return (
							<rect
								key={`${cIndex}-${seriesKey}`}
								x={
									itemWidth * (cIndex + 0.5) -
									groupWidth / 2 +
									sIndex * (barWidth + barSpacing)
								}
								y={
									containerSize.height -
									(value / maxValue) * (containerSize.height - 25)
								}
								width={barWidth}
								height={(value / maxValue) * (containerSize.height - 25)}
								fill={colors[seriesKey]}
								rx='4'
							/>
						)
					})
				)}

				{/* Метки месяцев */}
				{categories.map((month, i) => (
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

				{/* Значения на столбцах */}
				{data.map((categoryGroup, cIndex) =>
					seriesKeys.map((seriesKey, sIndex) => {
						const value = categoryGroup.series[seriesKey]
						return (
							<text
								key={`${cIndex}-${seriesKey}-label`}
								x={
									itemWidth * (cIndex + 0.5) -
									groupWidth / 2 +
									sIndex * (barWidth + barSpacing)
								}
								y={
									containerSize.height -
									(value / maxValue) * (containerSize.height - 25) -
									5
								}
								textAnchor='middle'
								style={{ fill: '#FFFFFF' }}
							>
								{value}
							</text>
						)
					})
				)}
			</svg>
		</div>
	)
}

export default ColumnChart
