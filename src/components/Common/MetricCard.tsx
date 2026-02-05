import React from 'react'

interface MetricCardProps {
	title: string
	value: number
	unit: string
	icon: string
	description: string
}

const MetricCard: React.FC<MetricCardProps> = ({
	title,
	value,
	unit,
	icon,
	description,
}) => {
	return (
		<div className='bg-[#191E22] border-2 border-[#242E36] p-6 rounded-2xl bg-pattern group hover:border-[#343D46] transition-colors duration-300 flex flex-col h-full'>
			{/* Заголовок и иконка */}
			<div className='flex items-center gap-2 mb-4'>
				<img src={icon} alt='Логотип' className='w-6 h-6' />
				<span className='text-[#BCC5CC] text-base font-medium'>{title}</span>
			</div>

			{/* Значение и единица измерения */}
			<div className='text-4xl font-bold flex items-baseline group-hover:text-[#76828C] transition-colors duration-300 gap-2 mb-2'>
				<span className='text-[36px] font-bold text-[#BCC5CC]'>{value}</span>
				<span className='text-[36px] font-bold text-[#60707D]'>{unit}</span>
			</div>

			{/* Описание */}
			<span className='text-[#76828CCC]'>{description}</span>
		</div>
	)
}

export default MetricCard
