import { useUnit } from 'effector-react'
import { $pageData } from '../store/store'
import {GtmCards, GtmCharts} from '../components'

const GtmPage = () => {
	const pageData = useUnit($pageData)

	// Проверяем, есть ли данные
	if (!pageData) {
		return  <div>Загрузка...</div>
	}

	const data = pageData['/nkt']

	if (!data) return null
	return (
		<>
			<GtmCards
				
			/>
			<GtmCharts
				
			/>
		</>
	)
}

export default GtmPage
