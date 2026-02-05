// src/components/YMap/YMap.tsx
import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react'

// === ТИПЫ ===
interface YandexMapOptions {
	center: [number, number]
	zoom: number
	
}

interface YandexPolylineOptions {
	strokeColor: string
	strokeWidth: number
	strokeOpacity: number
}

interface YandexPlacemarkOptions {
	preset?: string
	draggable?: boolean
}

type YandexGeoObject = object
type YandexPolyline = YandexGeoObject
type YandexPlacemark = YandexGeoObject

interface YandexGeoObjectCollection {
	add: (object: YandexGeoObject) => void
	removeAll: () => void
}

interface YandexMapEvent {
	get: (key: string) => [number, number]
}

interface YandexMap {
	geoObjects: YandexGeoObjectCollection
	events: {
		add: (event: string, callback: (e: YandexMapEvent) => void) => void
	}
	destroy: () => void
	setCenter: (center: [number, number], zoom?: number) => void
	controls: {
		remove: (controlName: string) => void
	}
}

interface YandexMapsAPI {
	Map: new (container: HTMLElement, options: YandexMapOptions) => YandexMap
	Polyline: new (
		points: [number, number][],
		data?: Record<string, unknown>,
		options?: YandexPolylineOptions
	) => YandexPolyline
	Placemark: new (
		coordinates: [number, number],
		data?: Record<string, unknown>,
		options?: YandexPlacemarkOptions
	) => YandexPlacemark
	ready: (callback: () => void) => void
}

declare global {
	interface Window {
		ymaps: YandexMapsAPI
	}
}

// === ИНТЕРФЕЙСЫ КОМПОНЕНТА ===
interface YMapProps {
	onPointsChange?: (points: [number, number][]) => void
}

export interface YMapHandle {
	clearPoints: () => void
}

// === ОСНОВНОЙ КОМПОНЕНТ ===
const YMap = forwardRef<YMapHandle, YMapProps>(({ onPointsChange }, ref) => {
	// === РЕФЫ ===
	const mapRef = useRef<HTMLDivElement>(null)
	const mapInstance = useRef<YandexMap | null>(null)
	const pointsRef = useRef<[number, number][]>([])
	const polylineRef = useRef<YandexPolyline | null>(null)
	const placemarksRef = useRef<YandexPlacemark[]>([])
	const isMapInitialized = useRef(false)

	// === ПУБЛИЧНЫЕ МЕТОДЫ ===
	useImperativeHandle(ref, () => ({
		clearPoints,
	}))

	// === ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===
	const setupMapControls = (map: YandexMap) => {
		const controlsToRemove = [
			'geolocationControl',
			'trafficControl',
			'typeSelector',
			'routePanelControl',
			'fullscreenControl',
		]

		controlsToRemove.forEach(control => {
			try {
				map.controls.remove(control)
			} catch (error) {
				console.warn(`Не удалось удалить контрол ${control}:`, error)
			}
		})
	}

	const updateRoute = (map: YandexMap) => {
		// Удаляем старую линию
		if (polylineRef.current) {
			map.geoObjects.removeAll()
			placemarksRef.current.forEach(placemark => {
				map.geoObjects.add(placemark)
			})
		}

		// Создаем новую линию
		if (pointsRef.current.length > 1) {
			const polyline: YandexPolyline = new window.ymaps.Polyline(
				pointsRef.current,
				{},
				{
					strokeColor: '#FF0000',
					strokeWidth: 4,
					strokeOpacity: 0.8,
				}
			)

			polylineRef.current = polyline
			map.geoObjects.add(polyline)
		}
	}

	function clearPoints() {
		if (mapInstance.current) {
			pointsRef.current = []
			placemarksRef.current = []
			polylineRef.current = null
			mapInstance.current.geoObjects.removeAll()
			onPointsChange?.([])
		}
	}

	// === ЭФФЕКТЫ ===
	useEffect(() => {
		if (!window.ymaps || !mapRef.current || isMapInitialized.current) return

		window.ymaps.ready(() => {
			if (!mapRef.current || isMapInitialized.current) return

			// Создаем карту
			const map: YandexMap = new window.ymaps.Map(mapRef.current, {
				center: [55.751244, 37.618423],
				zoom: 10,
				//type: 'yandex#satellite',
			})

			mapInstance.current = map
			isMapInitialized.current = true

			// Настраиваем элементы управления
			setupMapControls(map)

			// Добавляем обработчик клика
			map.events.add('click', (e: YandexMapEvent) => {
				const coords: [number, number] = e.get('coords')
				pointsRef.current = [...pointsRef.current, coords]

				// Создаем маркер
				const placemark = new window.ymaps.Placemark(
					coords,
					{ iconContent: pointsRef.current.length.toString() },
					{ preset: 'islands#blueCircleIcon' }
				)

				placemarksRef.current.push(placemark)
				map.geoObjects.add(placemark)
				updateRoute(map)
				onPointsChange?.(pointsRef.current)
			})

			// Очистка при размонтировании
			return () => {
				if (mapInstance.current) {
					mapInstance.current.destroy()
					mapInstance.current = null
					isMapInitialized.current = false
					pointsRef.current = []
					placemarksRef.current = []
					polylineRef.current = null
				}
			}
		})
	}, [onPointsChange])

	// === РЕНДЕР ===
	return (
		<div className='relative'>
			<div
				ref={mapRef}
				className='w-full h-[500px] shadow-md border-2 border-gray-500 rounded '
			/>
		</div>
	)
})

export default YMap
