import {  useUnit } from 'effector-react'
import { $pageData } from '../store/store'
import { Chart, MetricsCards } from '../components'

const GraphPage = () => {
	
	const pageData = useUnit($pageData)

	// Проверяем, есть ли данные
	if (!pageData) {
		return null // или <div>Загрузка...</div>
	}

	const data = pageData['/svr']


	if (!data) return null

	return (
		<>
			<MetricsCards
				quality={data.metrics.quality}
				quantity={data.metrics.quantity}
			/>
			<Chart
				data={data.chartData}
				months={data.months}
				thresholds={data.thresholds}
			/>
		</>
	)
}

export default GraphPage