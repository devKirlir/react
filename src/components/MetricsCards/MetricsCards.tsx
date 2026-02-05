import React from 'react'
import MetricCard from '../Common/MetricCard'

interface Metric {
	value: number
	unit: string
	description: string
}

interface MetricsCardsProps {
	quality: Metric
	quantity: Metric
}

const MetricsCards: React.FC<MetricsCardsProps> = ({ quality, quantity }) => {
	return (
		<div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
			<MetricCard
				title='Качественная динамика'
				value={quality.value}
				unit={quality.unit}
				icon='/src/assets/BarChart.svg'
				description={quality.description}
			/>
			<MetricCard
				title='Количественная динамика'
				value={quantity.value}
				unit={quantity.unit}
				icon='/src/assets/BarChart.svg'
				description={quantity.description}
			/>
		</div>
	)
}

export default MetricsCards
