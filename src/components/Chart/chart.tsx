import React, { useEffect, useRef, useState } from 'react'

interface DataSeries {
	id: string
	label: string
	values: number[]
	color: string
	isDashed?: boolean
	showPoints?: boolean
	textColor?: string
}

interface ChartProps {
	data: DataSeries[]
	months: string[]
	thresholds: { red: number; green: number; gray: number }
}

const ThresholdLine: React.FC<{
	y: number
	color: string
}> = ({ y, color }) => (
	<line x1='0' y1={y} x2='100%' y2={y} stroke={color} strokeWidth='2' />
)

const DataPoint: React.FC<{
	x: number
	y: number
	value: number
	color: string
	textColor?: string
}> = ({ x, y, value, color, textColor }) => (
	<g>
		<circle cx={x} cy={y} r='6' fill={color} stroke='#191E22' strokeWidth='2' />
		<text
			x={x}
			y={y - 10}
			textAnchor='middle'
			style={{ fill: textColor || '#FFFFFF' }}
		>
			{value}
		</text>
	</g>
)

const MonthLabel: React.FC<{
	x: number
	y: number
	month: string
}> = ({ x, y, month }) => (
	<g>
		<line x1={x} y1={y} x2={x} y2={y + 5} stroke='#76828C' strokeWidth='1' />
		<text x={x} y={y + 20} textAnchor='middle' style={{ fill: '#60707D' }}>
			{month}
		</text>
	</g>
)

const LegendItem: React.FC<{
	x: number
	color: string
	label: string
	isDashed?: boolean
}> = ({ x, color, label, isDashed }) => (
	<g transform={`translate(${x}, 4)`}>
		<line
			x1='0'
			y1='4'
			x2='20'
			y2='4'
			stroke={color}
			strokeWidth='2'
			strokeDasharray={isDashed ? '6 6' : undefined}
		/>
		<text x='30' y='12' style={{ fill: '#FFFFFF' }}>
			{label}
		</text>
	</g>
)

const Chart: React.FC<ChartProps> = ({ data, months, thresholds }) => {
	const svgRef = useRef<SVGSVGElement>(null)
	const [containerSize, setContainerSize] = useState({
		width: 1120,
		height: 356,
	})

	useEffect(() => {
		if (!svgRef.current) return

		const resizeObserver = new ResizeObserver(entries => {
			const entry = entries[0]
			const { width, height } = entry.contentRect
			setContainerSize({ width, height })
		})

		resizeObserver.observe(svgRef.current)

		return () => resizeObserver.disconnect()
	}, [])

	const allValues = [
		...data.flatMap(series => series.values),
		thresholds.red,
		thresholds.green,
		thresholds.gray,
	]
	const minY = Math.min(...allValues) - 5
	const maxY = Math.max(...allValues) + 5
	const itemWidth = containerSize.width / months.length
	const centerX = itemWidth / 2
	const scaleY = containerSize.height / (maxY - minY)

	return (
		<div className='border-2 border-[#242E36] p-6 rounded-2xl overflow-hidden group bg-pattern flex flex-col items-start justify-start gap-4'>
			<div className='flex justify-between items-center'>
				<div className='flex items-center gap-3'>
					<img
						src='/src/assets/SlashCircle.svg'
						alt='Логотип'
						className='w-4 h-4'
					/>
					<span className='text-[#BCC5CC]'>Динамика за отчётный период</span>
				</div>
			</div>

			<svg
				ref={svgRef}
				viewBox={`0 0 ${containerSize.width} ${containerSize.height}`}
				style={{ width: '100%', height: 'auto' }}
				className='overflow-visible'
			>
				{/* X-axis */}
				<line
					x1='0'
					y1={containerSize.height}
					x2={containerSize.width}
					y2={containerSize.height}
					stroke='#76828C'
					strokeWidth='1'
				/>

				{/* Vertical grid lines */}
				{Array.from({ length: months.length - 1 }, (_, i) => (
					<line
						key={`grid-${i}`}
						x1={(i + 1) * itemWidth}
						y1='20'
						x2={(i + 1) * itemWidth}
						y2={containerSize.height}
						stroke='#2C3740'
						strokeWidth='0.5'
						strokeDasharray='4 4'
					/>
				))}

				{/* Threshold lines */}
				{(['red', 'gray', 'green'] as const).map(color => {
					const value = thresholds[color]
					return (
						<ThresholdLine
							key={color}
							y={containerSize.height - (value - minY) * scaleY}
							color={
								color === 'red'
									? '#FF6B6B'
									: color === 'green'
									? '#00A74D'
									: '#60707D'
							}
						/>
					)
				})}

				{/* Data series */}
				{data.map(series => (
					<React.Fragment key={series.id}>
						{series.showPoints !== false &&
							series.values.map((value, index) => (
								<DataPoint
									key={`point-${series.id}-${index}`}
									x={centerX + index * itemWidth}
									y={containerSize.height - (value - minY) * scaleY}
									value={value}
									color={series.color}
									textColor={series.textColor}
								/>
							))}

						<polyline
							points={series.values
								.map(
									(value, index) =>
										`${centerX + index * itemWidth},${
											containerSize.height - (value - minY) * scaleY
										}`
								)
								.join(' ')}
							fill='none'
							stroke={series.color}
							strokeWidth='3'
							strokeDasharray={series.isDashed ? '6 6' : undefined}
						/>
					</React.Fragment>
				))}

				{/* Month labels */}
				{months.map((month, index) => (
					<MonthLabel
						key={`month-${index}`}
						x={centerX + index * itemWidth}
						y={containerSize.height}
						month={month}
					/>
				))}

				{/* Y-axis labels */}
				{(['red', 'gray', 'green'] as const).map((color, index) => {
					const value = thresholds[color]
					return (
						<text
							key={`threshold-${index}`}
							x='30'
							y={containerSize.height - (value - minY) * scaleY - 2}
							textAnchor='end'
							style={{ fill: '#60707D', opacity: 0.7 }}
						>
							{value}
						</text>
					)
				})}

				{/* Legend */}
				<g
					transform={`translate(${containerSize.width / 2 - 75}, ${
						containerSize.height + 40
					})`}
				>
					{data.map((series, index) => (
						<LegendItem
							key={`legend-${series.id}`}
							x={index * 100}
							color={series.color}
							label={series.label}
							isDashed={series.isDashed}
						/>
					))}
				</g>
			</svg>
		</div>
	)
}

export default Chart