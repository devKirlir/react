// src/pages/MapPage.tsx
import React, { useRef, useState } from 'react'
import YMap from '../components/YMap/YMap'
import type { YMapHandle } from '../components/YMap/YMap'

const MapPage: React.FC = () => {
	const mapRef = useRef<YMapHandle>(null)
	const pointsRef = useRef<[number, number][]>([])
	const [distance, setDistance] = useState<number>(0)

	const handlePointsChange = (points: [number, number][]) => {
		pointsRef.current = points
		console.log('Точки маршрута:', points)

		// Рассчитываем общее расстояние
		const totalDistance = calculateTotalDistance(points)
		setDistance(totalDistance)
	}

	// Функция для расчета общего расстояния между точками
	const calculateTotalDistance = (points: [number, number][]): number => {
		if (points.length < 2) return 0

		let total = 0
		for (let i = 1; i < points.length; i++) {
			const distance = calculateDistance(points[i - 1], points[i])
			total += distance
		}
		return Math.round(total) // Округляем до метров
	}

	// Функция для расчета расстояния между двумя точками (в метрах)
	const calculateDistance = (
		point1: [number, number],
		point2: [number, number]
	): number => {
		const [lat1, lon1] = point1
		const [lat2, lon2] = point2

		// Радиус Земли в метрах
		const R = 6371000

		// Преобразуем градусы в радианы
		const lat1Rad = (lat1 * Math.PI) / 180
		const lat2Rad = (lat2 * Math.PI) / 180
		const deltaLatRad = ((lat2 - lat1) * Math.PI) / 180
		const deltaLonRad = ((lon2 - lon1) * Math.PI) / 180

		// Формула гаверсинусов
		const a =
			Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
			Math.cos(lat1Rad) *
				Math.cos(lat2Rad) *
				Math.sin(deltaLonRad / 2) *
				Math.sin(deltaLonRad / 2)

		const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

		return R * c // Расстояние в метрах
	}

	const handleClearAll = () => {
		if (mapRef.current) {
			mapRef.current.clearPoints()
			pointsRef.current = []
			setDistance(0)
		}
	}

	// Функция для форматирования расстояния
	const formatDistance = (meters: number): string => {
		if (meters < 1000) {
			return `${meters} м`
		} else {
			return `${(meters / 1000).toFixed(2)} км`
		}
	}

	return (
		<div className='p-6 max-w mx-auto'>
			<h1 className='text-2xl text-[#FFFF] font-bold mb-4'>Интерактивная карта Яндекс</h1>
			<p className='text-gray-600 mb-4'>
				Кликните по карте, чтобы добавить точки маршрута. Линия будет
				автоматически соединять все точки.
			</p>

			{/* Основной контейнер с картой и информацией справа */}
			<div className='flex flex-col lg:flex-row gap-4'>
				{/* Левая часть - карта с кнопкой очистить снизу */}
				<div className='w-full lg:w-2/3'>
					<div className='relative mb-4'>
						<YMap ref={mapRef} onPointsChange={handlePointsChange} />
					</div>

					{/* Кнопка очистить снизу */}
					<div className='flex justify-center'>
						<button
							onClick={handleClearAll}
							className='bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg shadow-md'
						>
							Очистить всё
						</button>
					</div>
				</div>

				{/* Правая часть - информация о расстоянии */}
				<div className='w-full lg:w-1/3'>
					<div className='bg-[#0e1929] p-4 rounded-lg shadow-md '>

						<div className='space-y-3'>
							<div>
								<p className='text-gray-600'>Количество точек:</p>
								<p className='text-2xl font-bold text-blue-600'>
									{pointsRef.current.length}
								</p>
							</div>

							{distance > 0 && (
								<div>
									<p className='text-gray-600'>Общее расстояние:</p>
									<p className='text-2xl font-bold text-green-600'>
										{formatDistance(distance)}
									</p>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default MapPage
