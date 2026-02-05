// src/components/Loader/Loader.tsx
import React from 'react'

interface LoaderProps {
	isLoading: boolean
	message?: string
}

const Loader: React.FC<LoaderProps> = ({
	isLoading,
	message = 'Загрузка...',
}) => {
	if (!isLoading) return null

	return (
		<div className='flex items-center justify-center p-8'>
			<div className='relative'>
				<div className='w-12 h-12 border-4 border-[#2C3740] border-opacity-30 rounded-full animate-spin'></div>
				<div className='absolute top-0 left-0 w-12 h-12 border-4 border-[#177CCF] border-t-transparent rounded-full animate-spin'></div>
			</div>
			<span className='ml-3 text-[#BCC5CC]'>{message}</span>
		</div>
	)
}

export default Loader
