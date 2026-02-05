import { createStore, createEvent, createEffect, sample } from 'effector'
import {data} from './constants'

export const loadPageData = createEvent()


export const loadPageDataFx = createEffect(async () => {
	await new Promise(resolve => setTimeout(resolve, 100))

	return data
})
export const $pageData = createStore<typeof data | null>(null)

// Подключаем эффект к событию
sample({
	clock: loadPageData,
	target: loadPageDataFx,
})

// Обновляем стор при успешной загрузке данных
$pageData.on(loadPageDataFx.doneData, (_, data) => data)

// События для управления видимостью серий в графиках GTM
export const toggleSeriesVisibility = createEvent<'zbs' | 'krs' | 'itogo'>();
export const $seriesVisibility = createStore({
  zbs: true,
  krs: true,
  itogo: true,
}).on(toggleSeriesVisibility, (state, type) => ({
  ...state,
  [type]: !state[type],
}));
