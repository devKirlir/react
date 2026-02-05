import React from 'react'

interface Contact {
	name: string
	phone: string
	contactPerson?: string
}

interface ContactsSectionProps {
	contacts: {
		customers: Contact[]
		executors: Contact[]
	}
	orientation: 'horizontal' | 'vertical'
}

const ContactsSection: React.FC<ContactsSectionProps> = ({
	contacts,
	orientation,
}) => {
	return (
		<div>
			{orientation === 'horizontal' ? (
				<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
					{/* Заказчики */}
					<div className='bg-[#242E3640] border border-[#191E22] p-6 rounded-lg'>
						<div className='flex flex-col gap-2'>
							<p className='text-lg font-semibold text-[#76828C]'>Заказчик</p>
							{contacts.customers.map((customer, index) => (
								<div key={index} className='space-y-2'>
									<p className='text-lg font-semibold text-[#BCC5CC]'>
										{customer.name}
									</p>
									<a
										href={`tel:${customer.phone}`}
										className='text-lg font-semibold text-[#00A74D]'
										style={{
											fontFamily: 'Inter',
											fontSize: '20px',
											fontWeight: 600,
										}}
									>
										{customer.phone}
									</a>
									{customer.contactPerson && (
										<p className='text-lg font-normal text-[#BCC5CCB2]'>
											{customer.contactPerson}
										</p>
									)}
								</div>
							))}
						</div>
					</div>

					{/* Исполнители */}
					<div className='bg-[#242E3640] border border-[#191E22] p-6 rounded-lg relative'>
						<div className='flex flex-col gap-2'>
							<p className='text-lg font-semibold text-[#76828C]'>
								Исполнитель
							</p>
							{contacts.executors.map((executor, index) => (
								<div key={index} className='space-y-2'>
									<p className='text-lg font-semibold text-[#BCC5CC]'>
										{executor.name}
									</p>
									<a
										href={`tel:${executor.phone}`}
										className='text-lg font-semibold text-[#00A74D] '
										style={{
											fontFamily: 'Inter',
											fontSize: '20px',
											fontWeight: 600,
										}}
									>
										{executor.phone}
									</a>
									{executor.contactPerson && (
										<p className='text-lg font-normal text-[#BCC5CCB2]'>
											{executor.contactPerson}
										</p>
									)}
								</div>
							))}
						</div>
					</div>
				</div>
			) : (
				<div>
					{/* Заказчики */}
					<div className='mb-4 bg-[#242E3640] border border-[#191E22] p-6 rounded-lg'>
						<p className='text-[#76828C] font-semibold'>Заказчик</p>
						{contacts.customers.map((customer, index) => (
							<div key={index} className='space-y-2 mt-2'>
								<p className='text-[#BCC5CC]'>{customer.name}</p>
								<a
									href={`tel:${customer.phone}`}
									className='text-lg font-semibold text-[#00A74D] '
									style={{
										fontFamily: 'Inter',
										fontSize: '20px',
										fontWeight: 600,
									}}
								>
									{customer.phone}
								</a>
								{customer.contactPerson && (
									<p className='text-[#BCC5CCB2]'>{customer.contactPerson}</p>
								)}
							</div>
						))}
					</div>

					{/* Исполнители */}
					<div className='mb-4 bg-[#242E3640] border border-[#191E22] p-6 rounded-lg'>
						<p className='text-[#76828C] font-semibold'>Исполнитель</p>
						{contacts.executors.map((executor, index) => (
							<div key={index} className='space-y-2 mt-2'>
								<p className='text-[#BCC5CC]'>{executor.name}</p>
								<a
									href={`tel:${executor.phone}`}
									className='text-lg font-semibold text-[#00A74D] '
									style={{
										fontFamily: 'Inter',
										fontSize: '20px',
										fontWeight: 600,
									}}
								>
									{executor.phone}
								</a>
								{executor.contactPerson && (
									<p className='text-[#BCC5CCB2]'>{executor.contactPerson}</p>
								)}
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	)
}

export default ContactsSection
