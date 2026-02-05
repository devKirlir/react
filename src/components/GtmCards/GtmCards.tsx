// src/components/GtmCards/GtmCards.tsx
import React from 'react'
import GtmSection from './GtmSection'
import GtmBigCard from './GtmBigCard'
import GtmSmallCard from './GtmSmallCard'
import { useStore } from 'effector-react'
import { $pageData } from '../../store/store'

// Интерфейсы для типизации данных
interface AdditionalInfo {
	value: number | string
	unit?: string
	note?: string
}

interface BigCardData {
	title?: string
	value?: number | string
	unit?: string
	icon?: string
	description?: string
	additionalInfo?: AdditionalInfo[]
}

interface QualitativeData {
	smallCard: {
		title?: string
		value?: number | string
		unit?: string
		icon?: string
	}
	bigCard: BigCardData
}

interface QuantitativeData {
	bigCards: BigCardData[]
}

interface GtmCardsData {
	qualitative: QualitativeData
	quantitative: QuantitativeData
}

const GtmCards: React.FC = () => {
	const pageData = useStore($pageData)

	// Проверяем, есть ли данные вообще
	if (!pageData) {
		return null // или <div>Загрузка...</div>
	}

	const gtmData = pageData['/gtm']?.cards

	// Проверяем, есть ли данные для GTM
	if (!gtmData) return null
	return (
		<div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-4 pb-4'>
			{/* Качественные */}
			<GtmSection title='Качественные'>
				<div className='grid grid-cols-1 gap-4'>
					<GtmSmallCard
						title={gtmData.qualitative.smallCard.title}
						value={gtmData.qualitative.smallCard.value}
						unit={gtmData.qualitative.smallCard.unit}
						icon={gtmData.qualitative.smallCard.icon}
					/>
					<GtmBigCard
						title={gtmData.qualitative.bigCard.title}
						value={gtmData.qualitative.bigCard.value}
						unit={gtmData.qualitative.bigCard.unit}
						icon={gtmData.qualitative.bigCard.icon}
						additionalInfo={gtmData.qualitative.bigCard.additionalInfo}
						description={gtmData.qualitative.bigCard.description}
					/>
				</div>
			</GtmSection>

			{/* Количественные */}
			<GtmSection title='Количественные'>
				<div className='grid grid-cols-1 gap-4'>
					{/* Внешние отступы между карточками */}
					{gtmData.quantitative.bigCards.map(
						(card: BigCardData, index: number) => (
							<GtmBigCard
								key={index}
								title={card.title}
								value={card.value}
								unit={card.unit}
								icon={card.icon}
								additionalInfo={card.additionalInfo}
								description={card.description}
							/>
						)
					)}
				</div>
			</GtmSection>
		</div>
	)
}

export default GtmCards
