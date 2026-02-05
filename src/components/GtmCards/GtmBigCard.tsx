import React from 'react'

interface GtmBigCardProps {
	title?: string
	value?: number | string
	unit?: string
	icon?: string
	description?: string
	additionalInfo?: {
		value: number | string
		unit?: string
		note?: string
	}[]
}

const GtmBigCard: React.FC<GtmBigCardProps> = ({
	title,
	value,
	unit = '',
	icon,
	description,
	additionalInfo = [],
}) => {
	return (
		<div className='border-2 border-[#242E36] p-6 rounded-2xl overflow-hidden group bg-pattern flex flex-col md:flex-row gap-6'>
			{/* Левая колонка */}
			<div className='flex-1 flex flex-col items-start justify-start gap-6'>
				{/* Заголовок и иконка */}
				<div className='flex items-center gap-2'>
					<img src={icon} alt='Логотип' className='w-6 h-6' />
					<span className='text-[#BCC5CC] text-base font-medium'>{title}</span>
				</div>

				{/* Основное значение и описание */}
				<div className='flex flex-col items-start '>
					{' '}
					{/* Новая обёртка для значения и описания */}
					<div className='text-5xl font-bold flex items-baseline group-hover:text-[#76828C] transition-colors duration-300 gap-2 '>
						<span className='text-[36px] font-bold text-[#BCC5CC]'>
							{value}
						</span>
						<span className='text-[36px] font-bold text-[#60707D]'>{unit}</span>
					</div>
					{description && (
						<span className='text-[#76828CCC] '>{description}</span>
					)}
				</div>
			</div>

			{/* Правая колонка (если есть дополнительная информация) */}
			{additionalInfo.length > 0 && (
				<div className='flex-1 flex flex-col items-start justify-start gap-6'>
					<span className='text-[#BCC5CC]'>В том числе</span>
					<div className='flex flex-col gap-6'>
						{additionalInfo.map((item, index) => (
							<div key={index} className='flex flex-col items-start'>
								<div className='flex items-baseline gap-2 '>
									<span className='text-[30px] font-bold text-[#BCC5CC]'>
										{item.value}
									</span>
									<span className='text-[30px] font-bold text-[#60707D]'>
										{item.unit}
									</span>
								</div>
								{item.note && (
									<span className='text-[#76828CCC] '>{item.note}</span>
								)}
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	)
}

export default GtmBigCard
