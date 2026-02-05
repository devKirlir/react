// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useUnit } from 'effector-react' // Убедитесь, что импорт правильный
import { $pageData, loadPageData } from './store/store' // Исправленный путь
import { Layout } from './pages/layout'
import NotFoundPage from './pages/NotFoundPage'

// Импортируем страницы напрямую
import GraphPage from './pages/GraphPage'
import NktPage from './pages/NktPage'
import GtmPage from './pages/GtmPage'
import MapPage from './pages/MapPage'

const App = () => {
	const pageData = useUnit($pageData) // Используем useUnit

	useEffect(() => {
		
		if (pageData === null) {
			loadPageData()
		}
		// Мы НЕ пытаемся повторно загружать, если pageData уже объект (даже пустой {})
	}, [pageData]) // pageData в зависимостях обязательно

	// Отображаем индикатор загрузки на верхнем уровне, пока данные не пришли
	if (pageData === null) {
		return (
			<div className='app bg-[#191E22] min-h-screen flex items-center justify-center'>
				<div className='text-center'>
					<div className='animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#177CCF] mx-auto mb-4'></div>
					<p className='text-[#BCC5CC]'>Загрузка приложения...</p>
				</div>
			</div>
		)
	}


	return (
		<BrowserRouter>
			<div className='app'>
				<Routes>
					<Route path='/' element={<Layout />}>
						<Route index element={<Navigate to='/svr' replace />} />
						{/* Страницы рендерятся напрямую */}
						<Route path='/svr' element={<GraphPage />} />
						<Route path='/nkt' element={<NktPage />} />
						<Route path='/gtm' element={<GtmPage />} />
						<Route path='/map' element={<MapPage />} />
					</Route>
					<Route path='*' element={<NotFoundPage />} />
				</Routes>
			</div>
		</BrowserRouter>
	)
}

export default App
