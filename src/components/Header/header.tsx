// src/components/Header/Header.tsx
import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom'
import { useLocation } from 'react-router'
import HelpMenu from '../HelpMenu/HelpMenu'
import { useUnit } from 'effector-react'
import { $pageData } from '../../store/store'

const Header: React.FC = () => {
	const location = useLocation()
	const [isHelpMenuOpen, setIsHelpMenuOpen] = useState(false)
	const pageData = useUnit($pageData)

	// Проверяем, есть ли данные
	if (!pageData) {
		return null // или можно вернуть заглушку
	}

	const isLoading = Object.keys(pageData).length === 0

	// Объект с заголовками для каждой страницы
	const pageTitles: Record<string, string> = {
		'/svr': 'ЧИСТАЯ ПРИБЫЛЬ ПО СЕРВИСНЫМ ПРЕДПРИЯТИЯМ',
		'/nkt': 'ПОКАЗАТЕЛИ ПО НКТ',
		'/gtm': 'ВЫПОЛНЕНИЕ ГТМ на НЭФ и БДФ',
		'/map': 'Карта Яндекс',
		
		
	}

	// Получаем текущий маршрут
	const currentPath = location.pathname.toLowerCase()

	// Заголовок шапки
	const currentTitle = pageTitles[currentPath] || 'Неизвестная страница'

	// Данные для справки
	const currentPageData = pageData[currentPath as keyof typeof pageData] || null

	// Блокировка скролла при открытии справки
	useEffect(() => {
		if (isHelpMenuOpen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [isHelpMenuOpen])

	return (
		<header className='flex flex-col md:flex-row justify-between items-center mb-8'>
			{isLoading && (
				<div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
					<div className='animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white'></div>
				</div>
			)}

			{/* Логотип и заголовок */}
			<div className='flex items-center gap-4 w-full md:w-auto'>
				<img src='/src/assets/TatNeft.svg' alt='Логотип' className='w-8 h-8' />
				<h1 className='text-lg md:text-3xl font-bold text-[#BCC5CC]'>
					{currentTitle}
				</h1>
			</div>

			{/* Правая часть шапки */}
			<div className='flex flex-col md:flex-row items-center gap-4 mt-4 md:mt-0 w-full md:w-auto'>
				{/* Дата обновления */}
				<div className='flex items-center gap-2 w-full md:w-auto'>
					<img src='/src/assets/Timer3.svg' alt='Таймер' className='w-6 h-6' />
					<span className='text-[#76828C]'>14.07.2025</span>
				</div>
				{/* Кнопка "Справка" */}
				<button
					onClick={() => setIsHelpMenuOpen(true)}
					className='bg-[#242E36] px-4 py-2 rounded-sm flex items-center gap-2 hover:bg-[#343D46] transition-colors w-full md:w-auto'
					disabled={!currentPageData} // Блокируем кнопку, если нет данных
				>
					<img
						src='/src/assets/QuestionMarkCircle(1).svg'
						alt='Справка'
						className='w-4 h-4'
					/>
					<span className='text-[#BCC5CC]'>Справка</span>
				</button>
				{/* Меню справки */}
				{isHelpMenuOpen &&
					currentPageData &&
					ReactDOM.createPortal(
						<HelpMenu
							onClose={() => setIsHelpMenuOpen(false)}
							contacts={currentPageData.contacts}
							glossaryItems={currentPageData.glossaryItems}
						/>,
						document.body
					)}
			</div>
		</header>
	)
}

export default Header
