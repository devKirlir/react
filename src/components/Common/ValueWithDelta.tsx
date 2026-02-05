import React from 'react'

interface ValueWithDeltaProps {
	value: string
	delta?: string
	isUp?: boolean // Зелёная стрелка вверх
	isDown?: boolean // Зелёная стрелка вниз
	isErrorUp?: boolean // Красная стрелка вверх
	unit?: string // Единица измерения
	align?: 'left' | 'right'
}

const ValueWithDelta: React.FC<ValueWithDeltaProps> = ({
	value,
	delta,
	isUp,
	isDown,
	isErrorUp,
	unit,
	align = 'left',
}) => {
	return (
		<div className={`flex items-end ${align === 'right' ? 'justify-end' : ''}`}>
			<span className='text-[#BCC5CC] text-3xl font-bold font-inter'>
				{value}
				{unit && <span className='text-[#60707D] ml-1'>{unit}</span>}
			</span>

			{delta && (
				<div
					className={`
            ml-6 flex items-center
            ${isErrorUp ? 'text-[#FF6B6B]' : ''}
            ${isUp ? 'text-[#00A74D]' : ''}
            ${isDown ? 'text-[#00A74D]' : ''}
          `}
					style={{
						fontFamily: 'Inter',
						fontSize: '24px',
						fontWeight: 600,
					}}
				>
					{/* Стрелки с фоном */}
					{isErrorUp && (
						<div
							className='w-6 h-6 rounded-full flex items-center justify-center mr-1'
							style={{ backgroundColor: 'rgba(255, 107, 107, 0.12)' }}
						>
							<img
								src='/src/assets/ArrowUpRed.svg'
								alt='error increase'
								className='w-6 h-6'
							/>
						</div>
					)}

					{isUp && (
						<div
							className='w-6 h-6 rounded-full flex items-center justify-center mr-1'
							style={{ backgroundColor: 'rgba(0, 167, 77, 0.12)' }}
						>
							<img
								src='/src/assets/ArrowUpgr.svg'
								alt='increase'
								className='w-6 h-6'
							/>
						</div>
					)}

					{isDown && (
						<div
							className='w-6 h-6 rounded-full flex items-center justify-center mr-1'
							style={{ backgroundColor: 'rgba(0, 167, 77, 0.12)' }}
						>
							<img
								src='/src/assets/Arrowdwngr.svg'
								alt='decrease'
								className='w-6 h-6'
							/>
						</div>
					)}

					<span>{delta}</span>
				</div>
			)}
		</div>
	)
}

export default ValueWithDelta
