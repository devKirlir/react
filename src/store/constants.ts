import type { LegendItem } from "../types";

export const data = {
	'/svr': {
		contacts: {
			customers: [
				{
					name: 'Татнефть-Добыча',
					phone: '+7 (8553) 307-326',
					contactPerson: 'Нургалиев А.А.',
				},
			],
			executors: [
				{
					name: 'ТН-сервис',
					phone: '+7 (8553) 378-660',
					contactPerson: 'Исламов Р.Р.',
				},
			],
		},
		glossaryItems: [
			{ term: 'НКТ ', definition: '- насосно-компрессорные трубы' },
		],
		chartData: [
			{
				id: 'fact',
				label: 'Факт',
				values: [198, 205, 310, 320, 356],
				color: '#3B82F6',
				textColor: '#FFFFFF',
			},
			{
				id: 'plan',
				label: 'План',
				values: [185, 172, 168, 208, 280],
				color: '#3B82F6',
				isDashed: true,
				textColor: '#FFFFFF',
			},
			{
				id: 'ostatok',
				label: 'Остаток',
				values: [150, 130, 120, 105, 90],
				color: '#6D3F5B',
				isDashed: true,
				textColor: '#FFFFFF',
			},
		],
		months: ['янв', 'фев', 'мар', 'апр', 'июн'],
		thresholds: { red: 110, gray: 100, green: 90 },
		metrics: {
			quality: {
				value: 109,
				unit: '%',
				description: 'Относительно целеполаганий',
			},
			quantity: {
				value: 37,
				unit: 'млн.',
				description: 'Относительно целеполаганий',
			},
		},
	},
	'/nkt': {
		contacts: {
			customers: [
				{
					name: 'Татнефть-Добыча',
					phone: '+7 (8553) 307-326',
					contactPerson: 'Нургалиев А.А.',
				},
			],
			executors: [
				{
					name: 'ТН-сервис',
					phone: '+7 (8553) 378-660',
					contactPerson: 'Исламов Р.Р.',
				},
			],
		},
		glossaryItems: [
			{ term: 'НКТ ', definition: '– насосно-компрессорные трубы' },
			{
				term: 'СП НКТ ',
				definition: '– стеклопластиковые насосно-компрессорные трубы...',
			},
			{
				term: 'Пакер ',
				definition:
					'– это устройство, которое предназначено для разобщения зон ствола скважины и изоляции внутреннего пространства эксплуатационной колонны от воздействия скважинной среды.',
			},
			{
				term: 'Разъединительное устройство (РУ) пакера ',
				definition:
					'– это компонент конструкции пакера, предназначенный для обеспечения возможности разъединения колонны насосно-компрессорных труб (НКТ) над пакером без необходимости извлечения всего пакера из скважины.',
			},
			{
				term: 'АПШ ',
				definition:
					'– агрегат для транспортировки длинномерных грузов по всем видам дорог: назначение: погрузка, разгрузка и монтаж длинномерного нефтепромыслового и различного оборудования.',
			},
		],
		table: {
			rows: [
				{
					value: '3720',
					delta: '+1 шт.',
					isUp: true,
					subtitle: 'Стеклопластиковые НКТ',
					valueRight: '8,96',
					deltaRight: '+0,01%',
					isUpRight: true,
				},
				{ value: '1483', subtitle: 'Пакера с РУ', valueRight: '3,57' },
				{ value: '27', subtitle: 'СП НКТ и пакера с РУ', valueRight: '0,07' },
			],
		},
		charts: [
			{
				title: 'Доля ремонтов скважин без подъема НКТ',
				icon: '/src/assets/PieChart3.svg',
				data: [
					{ value: 18.5 },
					{ value: 25 },
					{ value: 22.7, unit: '%', delta: '+6 %', isUp: true },
				],
				months: ['май', 'июнь', 'тек. день'],
				color: '#2C3740',
			},
			{
				title: 'Удельное количество рейсов АПШ',
				icon: '/src/assets/Wells.svg',
				data: [
					{ value: 1.7 },
					{ value: 1.6 },
					{ value: 2, unit: 'шт.', delta: '+0.5 шт.', isErrorUp: true },
				],
				months: ['май', 'июнь', 'тек. день'],
				color: '#2C3740',
			},
			{
				title: 'Доля НКТ, вывезенных на ремонт',
				icon: '/src/assets/PieChart3.svg',
				data: [
					{ value: 40.1 },
					{ value: 42 },
					{ value: 46, unit: '%', delta: '-4.2%', isDown: true },
				],
				months: ['май', 'июнь', 'тек. день'],
				color: '#2C3740',
			},
			{
				title: 'Доля НКТ, вывезенных на ремонт',
				icon: '/src/assets/PieChart3.svg',
				data: [
					{ value: 40.1 },
					{ value: 42 },
					{ value: 46, unit: '%', delta: '-4.2%', isDown: true },
				],
				months: ['май', 'июнь', 'тек. день'],
				color: '#2C3740',
			},
		],
	},
	'/gtm': {
		contacts: {
			customers: [
				{
					name: 'Департамент разработки месторождений ',
					phone: '+7 (8553) 307-309',
					contactPerson: 'Ганиев Б.Г.',
				},
			],
			executors: [
				{
					name: 'Управление по ремонту скважин и ПНП ',
					phone: '+7 (8553) 307-004',
					contactPerson: 'Рахманов А.Р.',
				},
				{
					name: 'Управление по строительству скважин',
					phone: '+7 (8553) 307-183',
					contactPerson: 'Бурганов И.Ф.',
				},
			],
		},
		glossaryItems: [
			{ term: 'ГТМ ', definition: '– геолого-технические мероприятия.' },
			{ term: 'НЭФ ', definition: '– неэксплуатационный фонд.' },
			{ term: 'БДФ ', definition: '– бездействующий фонд.' },
			{ term: 'БС ', definition: '– боковой ствол.' },
			{ term: 'БГС ', definition: '– боковой горизонтальный ствол.' },
			{
				term: 'Зарезка БС,БГС ',
				definition:
					'– Зарезка бокового ствола, бокового горизонтального ствола.',
			},
			{ term: 'КРС ', definition: '– капитальный ремонт скважин.' },
		],
		// Данные для карточек GTM
		cards: {
			qualitative: {
				smallCard: {
					title: 'Количество',
					value: '0',
					unit: 'шт.',
					icon: '/src/assets/Barchart.svg',
				},
				bigCard: {
					title: 'ГТМ за месяц',
					value: '60',
					unit: 'шт.',
					icon: '/src/assets/Barchart.svg',
					description: 'Запущено в работу',
					additionalInfo: [
						{ value: '14', unit: 'шт.', note: 'Зарезка БС, БГС' },
						{ value: '46', unit: 'шт.', note: 'КРС' },
					],
				},
			},
			quantitative: {
				bigCards: [
					{
						title: 'ГТМ с начала года',
						value: '283',
						unit: 'шт.',
						icon: '/src/assets/Barchart.svg',
						description: 'Запущено в работу',
						additionalInfo: [
							{ value: '70', unit: 'шт.', note: 'Зарезка БС, БГС' },
							{ value: '213', unit: 'шт.', note: 'КРС' },
						],
					},
					{
						title: 'Запущено скважин в работе с начала проекта',
						value: '937',
						unit: 'шт.',
						icon: '/src/assets/Wells.svg',
					},
				],
			},
		},
		// Данные для графиков GTM
		charts: {
			columnData: [
				{ category: 'I квартал', series: { zbs: 41, krs: 83, itogo: 124 } },
				{ category: 'II квартал', series: { zbs: 29, krs: 130, itogo: 159 } },
			],
			lineData: [
				{ month: 'апрель', series: { zbs: 7, krs: 35, itogo: 42 } },
				{ month: 'май', series: { zbs: 8, krs: 49, itogo: 57 } },
				{ month: 'июнь', series: { zbs: 14, krs: 46, itogo: 60 } },
			],
			// Данные для легенды
			legendItems: [
				{ color: '#2C3740', label: 'ЗБС', type: 'zbs' },
				{ color: '#465969', label: 'КРС', type: 'krs' },
				{ color: '#177CCF', label: 'Итого', type: 'itogo' },
			] as LegendItem[],
		},
	},
}