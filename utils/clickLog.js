// utils/api.js
import {
	clickLog
} from '@/utils/api.js';
import Fingerprint2 from 'fingerprintjs2';
/**
 * 获取 hash 参数
 */
// function getHashParam(name) {
//   const hash = window.location.hash; // 例如：#/?channelCode=1.html
//   const query = hash.includes('?') ? hash.split('?')[1] : '';
//   const params = new URLSearchParams(query);
//   return params.get(name);
// }

// /**
//  * 归因埋点方法
//  */
// export async function getroiClick(id) {
//  const urlParams = new URLSearchParams(window.location.search)
//  const raw = urlParams.get('channelCode') // ← 改成和链接一致
//  const channelCode = raw ? raw.replace(/\.html$/, '') : '1'
//  if(channelCode > 999){
// 	 var aa =channelCode.substring(4)
//  }
//   let isos = 1;
//   const ua = navigator.userAgent.toLowerCase();
//   if (ua.includes('android')) {
//     isos = 1;
//   } else if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) {
//     isos = 0;
//   }

//   try {
//     const params = {
//       uuid: uni.getStorageSync('fingerprint'),
//       os: isos,
//       channelCode:aa||channelCode,
//       pid: id,
// 	   new_time:getApp().globalData.create_time,
//     };
//     const data = await clickLog(params);
//   } catch (error) {
//     console.error('roi点击失败:', error);
//   }
// }.


// utils/clickHandler.js
import {
	clickRecord
} from '@/utils/api.js'
import CryptoJS from 'crypto-js'


export async function getroiClick(id) {
	return new Promise((resolve) => {
		Fingerprint2.get((components) => {
			const values = components.map(component => component.value);
			const fingerprint = Fingerprint2.x64hash128(values.join(''), 31);
			click(id, fingerprint).then(resolve).catch(resolve); // ✅ 执行 click 并处理结果
		});
	});
}

export async function handleClick() {
		if (Number(localStorage.getItem('userCode')) == 0) {
			const list = getApp().globalData.dhList
			const randomIndex = Math.floor(Math.random() * list.length)
			console.log(randomIndex, 'randomIndex')
			window.open(list[randomIndex].androidurl)
			this.getroiClick(list[randomIndex].id)
		}
	}
	async function click(id, uuid) {
		const urlParams = new URLSearchParams(window.location.search);
		const raw = urlParams.get('channelCode');
		const channelCode = raw ? raw.replace(/\.html$/, '') : '1';
		const subid = raw ? raw.split('.')[0] : '1';
		const inner = CryptoJS.SHA1('rinimei' + channelCode + "download" + id).toString();
		const outer = CryptoJS.SHA1('rinimei' + inner).toString();
        const code =Number(localStorage.getItem('userCode'))
		const params = {
			ua: navigator.userAgent,
			channel: channelCode,
			width: window.innerWidth,
			height: window.innerHeight,
			linkId: channelCode,
			sign: outer,
			type: 'download',
			id: id,
			c: window.innerWidth * window.innerHeight,
			uuid: uuid,
			code:code,
		};

		try {
			await clickRecord(params);
		} catch (error) {
			throw error; // ✅ 让上层 Promise 能捕获失败
		}
	}