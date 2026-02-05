// src/components/GtmSection.tsx
import React from 'react'

const GtmSection: React.FC<{ title: string; children: React.ReactNode }> = ({
	title,
	children,
}) => {
	return (
		<div className='bg-[#191E22] rounded-2xl'>
			<h2 className='text-white font-inter text-[20px] font-medium leading-[32px] overflow-hidden whitespace-nowrap truncate mb-4'>
				{title}
			</h2>
			<div>{children}</div>
		</div>
	)
}

export default GtmSection
