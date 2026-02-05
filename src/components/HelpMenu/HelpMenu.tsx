// src/components/HelpMenu/HelpMenu.tsx
import React, { useRef, useEffect, useState } from 'react'
import ReactDOM from 'react-dom'
import Section from './Section'
import ContactsSection from '../ContactSections/ContactsSection'
import GlossarySection from './GlosarySection'
import type { ContactGroup, GlossaryItem } from '../../types'

interface HelpMenuProps {
	onClose: () => void
	contacts: ContactGroup
	glossaryItems: GlossaryItem[]
}

const HelpMenu: React.FC<HelpMenuProps> = ({
	onClose,
	contacts,
	glossaryItems,
}) => {
	const [isVisible, setIsVisible] = useState(false)
	const menuRef = useRef<HTMLDivElement>(null)
	const isMobile = () => window.innerWidth <= 712

	useEffect(() => {
		setTimeout(() => setIsVisible(true), 10)
		const handleClickOutside = (event: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				handleClose()
			}
		}
		document.addEventListener('mousedown', handleClickOutside)
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [onClose])

	const handleClose = () => {
		setIsVisible(false)
		setTimeout(() => {
			onClose()
		}, 300)
	}

	return ReactDOM.createPortal(
		<div
			ref={menuRef}
			className={`fixed top-0 right-0 bottom-0 bg-[#1C2227] border border-[#2C3740] overflow-y-auto z-50 transition-transform duration-300 ease-in-out ${
				isMobile() ? 'w-full h-full' : 'w-108 h-full'
			} ${isVisible ? 'translate-x-0' : 'translate-x-108'}`}
		>
			{/* Заголовок меню */}
			<div className='flex justify-between items-center px-4 py-3 border-b border-[#2C3740]'>
				<div className='flex items-center gap-2'>
					<img
						src='/src/assets/QuestionMarkCircle.svg'
						alt='Логотип'
						className='w-5 h-5'
					/>
					<span className='text-xl font-bold text-[#FFFFFF]'>Справка</span>
				</div>
				<button
					onClick={handleClose}
					className='text-[#76828C] flex items-center justify-center'
				>
					<span className='flex items-center justify-center w-6 h-6 rounded-lg bg-[#242E36]'>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
							strokeLinecap='round'
							strokeLinejoin='round'
							className='w-4 h-4'
						>
							<line x1='18' y1='6' x2='6' y2='18'></line>
							<line x1='6' y1='6' x2='18' y2='18'></line>
						</svg>
					</span>
				</button>
			</div>

			{/* Секция контактов */}
			<div className='px-6 pt-4 pb-3'>
				<Section title='Контакты:'>
					<ContactsSection contacts={contacts} orientation='vertical' />
				</Section>
			</div>

			{/* Секция глоссария */}
			<div className='px-6 pt-3 pb-4'>
				<Section title='Глоссарий:'>
					<GlossarySection items={glossaryItems} />
				</Section>
			</div>
		</div>,
		document.body
	)
}

export default HelpMenu
