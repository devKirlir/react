const NotFoundPage = () => {
	return (
		<div className='bg-[#191E22] min-h-screen flex items-center justify-center p-4 md:p-8'>
			<div className='text-center max-w-[1200px] mx-auto'>
				<img
					src='/src/assets/Tatneft.svg' 
					alt='Логотип'
					className='w-24 h-auto mx-auto mb-6'
				/>
				<h1 className='text-3xl font-bold text-[#BCC5CC] mb-4'>
					Страница не найдена
				</h1>
				<p className='text-[#BCC5CC]'>
					Проверьте URL или вернитесь на{' '}
					<a href='/' className='text-[#61DAFB] underline'>
						главную страницу
					</a>
					.
				</p>
			</div>
		</div>
	)
}

export default NotFoundPage
