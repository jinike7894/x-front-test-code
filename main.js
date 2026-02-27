import App from './App'
import {
	getroiClick
} from '@/utils/clickLog.js'

import {
	injectChannelCode,
	baiduTongji,
	hasBaiduStatCookie
} from '@/utils/channel'
if (!window._nativePushState) {
	window._nativePushState = history.pushState;
}
// ✅ 公共变量和函数统一放顶部
let hasInjected = false
let lastTrackTime = 0
const TRACK_INTERVAL = 1000

// 安全获取渠道号
function getValidChannelCode() {
	const params = new URLSearchParams(window.location.search)
	let code = params.get('channelCode')
	if (!code || code === 'null') {
		code = sessionStorage.getItem('channelCode') || '1'
	}
	sessionStorage.setItem('channelCode', code)
	return code
}

// 统一的 safeTrack
function safeTrack() {
	const now = Date.now()
	if (now - lastTrackTime < TRACK_INTERVAL) return
	lastTrackTime = now
	const channelCode = getValidChannelCode()
	// 4lu [11,19,20,27]
	//5lu [13,23,24] 
	// 6lu [10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]
	const channelList =[10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]
	if (channelList.includes(Number(channelCode))) {
		if (hasBaiduStatCookie()) {
			console.log("本地已有cookie");
		} else {
			baiduTongji(channelCode)
		}
	} else {
		baiduTongji(channelCode)
	}



}

// #ifndef VUE3
import Vue from 'vue'
import '@/uni.promisify.adaptor'
Vue.config.productionTip = false

if (process.env.UNI_PLATFORM === 'h5') {
	document.addEventListener('click', (e) => {
		const urlParams = new URLSearchParams(window.location.search)
		if (urlParams.has('channeCode')) urlParams.delete('channeCode')
		safeTrack()

		const target = e.target
		if (Number(localStorage.getItem('userCode')) == 101) {
			if (!(target.classList.contains('yhclggsj') || target.closest('.yhclggsj'))) {
				const url = window.location.href
				const channelCode = new URLSearchParams(url.split('?')[1]).get("channelCode") || 1
				const list = getApp().globalData.wdclList
				if (!(channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1)) {
					if (list.length > 0 && Math.random() < 1 / 3) {
						const randomIndex = Math.floor(Math.random() * list.length)
						window.open(list[randomIndex].androidurl)
						getroiClick(list[randomIndex].id)
					}
				}
			}
		}
	})
}

Vue.mixin({
	onShow() {
		if (process.env.UNI_PLATFORM === 'h5') {
			const url = window.location.pathname
			const query = window.location.search
			const urlParams = new URLSearchParams(query)

			if (urlParams.has('channeCode')) urlParams.delete('channeCode')

			let channelCode = urlParams.get('channelCode')

			if (!hasInjected) {
				hasInjected = true
				if (channelCode && channelCode !== 'null') {
					sessionStorage.setItem('channelCode', channelCode)
				} else {
					const cachedCode = sessionStorage.getItem('channelCode') || '1'
					sessionStorage.setItem('channelCode', cachedCode)
					urlParams.set('channelCode', cachedCode)
					const newUrl = `${url}?${urlParams.toString()}`
					window.location.replace(newUrl)
					return
				}
			}

			if (!urlParams.has('channelCode')) {
				const finalCode = getValidChannelCode()
				urlParams.set('channelCode', finalCode)
				const newUrl = `${url}?${urlParams.toString()}`
				window.history.replaceState({}, '', newUrl)
			}

			safeTrack()
		}
	}
})

App.mpType = 'app'
const app = new Vue({
	...App
})
app.$mount()
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
import uView from 'uview-plus'

export function createApp() {
	const app = createSSRApp(App)
	app.use(uView)

	if (process.env.UNI_PLATFORM === 'h5') {
		document.addEventListener('click', (e) => {
			const urlParams = new URLSearchParams(window.location.search)
			if (urlParams.has('channeCode')) urlParams.delete('channeCode')
			safeTrack()
		})
	}

	app.mixin({
		onShow() {
			if (process.env.UNI_PLATFORM === 'h5') {
				const url = window.location.pathname
				const query = window.location.search
				const urlParams = new URLSearchParams(query)

				if (urlParams.has('channeCode')) urlParams.delete('channeCode')

				let channelCode = urlParams.get('channelCode')

				if (!hasInjected) {
					hasInjected = true
					if (channelCode && channelCode !== 'null') {
						sessionStorage.setItem('channelCode', channelCode)
					} else {
						const cachedCode = sessionStorage.getItem('channelCode') || '1'
						sessionStorage.setItem('channelCode', cachedCode)
						urlParams.set('channelCode', cachedCode)
						const newUrl = `${url}?${urlParams.toString()}`
						window.location.replace(newUrl)
						return
					}
				}

				if (!urlParams.has('channelCode')) {
					const finalCode = getValidChannelCode()
					urlParams.set('channelCode', finalCode)
					const newUrl = `${url}?${urlParams.toString()}`
					window.history.replaceState({}, '', newUrl)
				}

				safeTrack()
			}
		}
	})

	return {
		app
	}
}
// #endif