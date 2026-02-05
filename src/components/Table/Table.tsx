// src/components/Table/Table.tsx
import React from 'react'
import ValueWithDelta from '../Common/ValueWithDelta' // Импортируем вынесенный компонент

interface TableRowData {
	value: string
	subtitle?: string
	delta?: string
	isUp?: boolean
	isDown?: boolean
	valueRight?: string
	deltaRight?: string
	isUpRight?: boolean
	isDownRight?: boolean
}

const Table: React.FC<{ rows: TableRowData[] }> = ({ rows }) => {
	return (
		<div className='bg-[#191E22] border-2 border-[#242E36] p-6 pb-3 rounded-2xl bg-pattern flex flex-col h-full'>
			<table className='w-full'>
				<thead>
					<tr className='grid grid-cols-2 gap-6 '>
						{/*ЛЕВАЯШАПКА(ПЕРВАЯ КОЛОНКА) */}
						<th className='flex items-center space-x-2'>
							<img
								src='/src/assets/Wells.svg'
								alt='wells'
								className='w-4 h-4'
							/>
							<span className='text-[#BCC5CC] text-base font-medium font inter'>
								Скважины с СП НКТ и пакрами с РУ
							</span>
						</th>
						{/*ПраваяШАПКА(Вторая КОЛОНКА) */}
						<th className='flex items-center space-x-2'>
							<img
								src='/src/assets/PieChart3.svg'
								alt='chart'
								className='w-4 h-4'
							/>
							<span className='text-[#BCC5CC] text-base font-medium font-inter'>
								Доля от эксплуатационного фонда
							</span>
						</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row, index, arr) => (
						<tr
							key={index}
							className={`col-span-2 grid grid-cols-2 ${
								index !== arr.length - 1
									? 'border-b-[1px] border-[#2C3740]'
									: ''
							}`}
						>
							<td className='py-3 pr-6'>
								<div className='flex flex-col gap-1.5'>
									<ValueWithDelta
										value={row.value}
										delta={row.delta}
										isUp={row.isUp}
										isDown={row.isDown}
										unit='шт.'
										align='left'
									/>
									{row.subtitle && (
										<p className='text-[#76828C] text-xs font-medium font-inter overflow-hidden whitespace-nowrap text-ellipsis'>
											{row.subtitle}
										</p>
									)}
								</div>
							</td>
							<td className='flex items-center space-x-2'>
								<ValueWithDelta
									value={row.valueRight || ''}
									delta={row.deltaRight}
									isUp={row.isUpRight}
									isDown={row.isDownRight}
									unit='%'
									align='right'
								/>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

export default Table
