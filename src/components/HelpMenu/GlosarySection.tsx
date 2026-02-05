import React from 'react'
import type { GlossaryItem } from '../../types'

interface GlossaryProps {
	items: GlossaryItem[]
}

const GlossarySection: React.FC<GlossaryProps> = ({ items }) => {
	return (
		<ul className='space-y-3'>
			{items.map((item, index) => (
				<li key={index} className='text-[#BCC5CC]'>
					<span className='font-medium'>{item.term}</span>
					<span>{item.definition}</span>
				</li>
			))}
		</ul>
	)
}

export default GlossarySection
