// src/components/GtmSmallCard.tsx
import React from 'react'

interface GtmSmallCardProps {
	title?: string
	value?: number | string
	unit?: string
	icon?: string // Путь к иконке
}

const GtmSmallCard: React.FC<GtmSmallCardProps> = ({
	title,
	value,
	unit = '',
	icon,
}) => {
	return (
		<div className='border-2 border-[#242E36] p-6 rounded-2xl overflow-hidden group bg-pattern flex flex-col items-start justify-start gap-6'>
			{/* Заголовок и иконка */}
			<div className='flex items-center gap-2'>
				<img src={icon} alt='Логотип' className='w-6 h-6' />
				<span className='text-[#BCC5CC] text-base font-medium'>{title}</span>
			</div>

			{/* Значение и единица измерения */}
			<div className='text-4xl font-bold flex items-baseline group-hover:text-[#76828C] transition-colors duration-300 gap-2'>
				<span className='text-[36px] font-bold text-[#BCC5CC]'>{value}</span>
				<span className='text-[36px] font-bold text-[#60707D]'>{unit}</span>
			</div>
		</div>
	)
}

export default GtmSmallCard
