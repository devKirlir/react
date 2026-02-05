import { useUnit } from 'effector-react'
import { $pageData } from '../store/store'
import {NktCharts,Table} from '../components'

const NktPage = () => {
	const pageData = useUnit($pageData)

	// Проверяем, есть ли данные
	if (!pageData) {
		return  <div>Загрузка...</div>
	}

	const data = pageData['/nkt']

	if (!data) return null
	return (
		<div >
			<Table rows={data.table.rows} />
			<NktCharts charts={data.charts} />
		</div>
	)
}

export default NktPage