import React from 'react'
import NktChart from '../Common/NktChart'

interface DataPoint {
	value: number
	delta?: string
	isUp?: boolean
	isDown?: boolean
	unit?: string
	isErrorUp?: boolean
}

interface NktChartConfig {
	title: string
	icon: string
	data: DataPoint[]
	months: string[]
	threshold?: number
	color?: string
}

const NktCharts: React.FC<{ charts: NktChartConfig[] }> = ({ charts }) => {
	return (
		<div className='mt-6 mb-6'>
			<div className='grid grid-cols-2 gap-6'>
				{charts.map((chart, index) => (
					<NktChart
						key={index}
						title={chart.title}
						icon={chart.icon}
						data={chart.data}
						months={chart.months}
						threshold={chart.threshold}
						color={chart.color}
					/>
				))}
			</div>
		</div>
	)
}

export default NktCharts
