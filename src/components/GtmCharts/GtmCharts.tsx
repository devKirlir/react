// src/components/GtmCharts/GtmCharts.tsx
import React from 'react'
import ColumnChart from './ColumnChart'
import LineChart from './LineChart'
import {  useUnit } from 'effector-react'
import {
	$pageData,
	$seriesVisibility,
	toggleSeriesVisibility,
} from '../../store/store'
import type { LegendItem } from '../../types'

const GtmCharts: React.FC = () => {
	const pageData = useUnit($pageData)
	const seriesVisibility = useUnit($seriesVisibility)
	// Проверяем, есть ли данные
	if (!pageData) {
		return <div>Загрузка...</div>
	}

	const gtmData = pageData['/gtm']?.charts

	// Проверяем, есть ли данные GTM
	if (!gtmData) {
		return <div>Загрузка...</div>
	}

	// Обработчик клика для переключения видимости
	const handleToggleVisibility = (type: string) => {
		// Теперь принимаем string, так как тип более общий
		toggleSeriesVisibility(type as 'zbs' | 'krs' | 'itogo')
		// Альтернатива: изменить тип события toggleSeriesVisibility на string, если нужно больше гибкости
	}

	// Фильтруем данные на основе видимости из стора
	const filteredColumnData = gtmData.columnData.map(item => ({
		category: item.category,
		series: Object.entries(item.series)
			.filter(([key]) => seriesVisibility[key as keyof typeof seriesVisibility])
			.reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {}),
	}))

	const filteredLineData = gtmData.lineData.map(item => ({
		month: item.month,
		series: Object.entries(item.series)
			.filter(([key]) => seriesVisibility[key as keyof typeof seriesVisibility])
			.reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {}),
	}))

	// Используем данные для легенды из стора, типизированные через импорт
	const legendItems: LegendItem[] = gtmData.legendItems || []

	return (
		<div className='border-2 border-[#242E36] rounded-2xl space-y-6 bg-pattern p-6'>
			{/* Header */}
			<div className='flex justify-between items-center'>
				<div className='flex items-center gap-3'>
					<img
						src='/src/assets/SlashCircle.svg'
						alt='Логотип'
						className='w-4 h-4'
					/>
					<span className='text-[#BCC5CC]'>Динамика за текущий период</span>
				</div>
			</div>

			{/* Charts Container */}
			<div className='flex flex-col md:flex-row gap-15'>
				{/* Column Chart */}
				<ColumnChart
					data={filteredColumnData}
					categories={['I квартал', 'II квартал']}
					colors={{
						zbs: '#2C3740',
						krs: '#465969',
						itogo: '#177CCF',
					}}
				/>

				{/* Line Chart */}
				<LineChart
					data={filteredLineData}
					months={['апрель', 'май', 'июнь']}
					colors={{
						zbs: '#2C3740',
						krs: '#465969',
						itogo: '#177CCF',
					}}
				/>
			</div>

			{/* Legend */}
			<div className='flex justify-center gap-6'>
				{legendItems.map((item: LegendItem, index: number) => (
					<button
						key={index}
						onClick={() => handleToggleVisibility(item.type)}
						className={`flex items-center gap-2 text-[#BCC5CC] text-sm ${
							!seriesVisibility[item.type as keyof typeof seriesVisibility]
								? 'opacity-50'
								: ''
						}`}
						type='button'
					>
						<div
							className={`w-3 h-3 rounded-full ${
								!seriesVisibility[item.type as keyof typeof seriesVisibility]
									? 'opacity-50'
									: ''
							}`}
							style={{ backgroundColor: item.color }}
						/>
						<span>{item.label}</span>
					</button>
				))}
			</div>
		</div>
	)
}

export default GtmCharts
