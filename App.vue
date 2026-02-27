<template>
	<view>
		<keep-alive>
			<router-view></router-view>
		</keep-alive>
	</view>
</template>

<script>
	import {
		setWithExpiry,
		getWithExpiry
	} from '@/utils/storage.js'
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import CryptoJS from 'crypto-js'
	import Fingerprint2 from 'fingerprintjs2';
	import {
		login,
		channelCodes,
		install,
		newH5UserLog,
		saveUserLog,
		getAddtime,
		products,
		userRule
	} from './utils/api.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	export default {
		onLaunch() {
			if (getWithExpiry('pageSwitchCount')) {
				if (getWithExpiry('pageSwitchCount') == 'NaN' || getWithExpiry('pageSwitchCount') == 'null') {
					setWithExpiry('pageSwitchCount', 5)
				}
			} else {
				setWithExpiry('pageSwitchCount', 5)
			}
			// 注册全局方法
			const app = getApp();
			app.$countPageSwitch = () => {
				if (getWithExpiry('pageSwitchCount')) {
					if (getWithExpiry('pageSwitchCount') == 'NaN' || getWithExpiry('pageSwitchCount') == 'null') {
						setWithExpiry('pageSwitchCount', 5)
					}
				}

				let num = getWithExpiry('pageSwitchCount') || 0;
				num++;
				setWithExpiry('pageSwitchCount', num)
			};
			sessionStorage.setItem('floatShow', true)
			this.getproducts(14)
			this.getproducts(145)
			this.getproducts(146)
			this.getproducts(139)
			this.getproducts(162)
			// 用户策略进来广告
			getApp().globalData.ggImg = []
			sessionStorage.removeItem('left')
			sessionStorage.removeItem('top')
			sessionStorage.setItem('qrCodeShow', 1);
			sessionStorage.setItem('isShow', true)


			// 全局计数器
			sessionStorage.removeItem('install_flag')
			const urlParams = new URLSearchParams(window.location.search)
			const raw = urlParams.get('channelCode') // ← 改成和链接一致
			this.channelCode = raw ? raw.replace(/\.html$/, '') : '1'
			getApp().globalData.channelCode = raw ? raw.replace(/\.html$/, '') : '1'
			this.subid = raw ? raw.split('.')[0] : '1';
			this.generateSignature()

			if (!localStorage.getItem('token')) {
				this.getFingerprint();
			} else {
				this.getUserRule(localStorage.getItem('fingerprint'))
			}
			localStorage.setItem('isQdy', true)
			this.getRoi()
			setTimeout(() => {
				this.goAddSj()
			}, 1500)
			if (getApp().globalData.isZt == 5 ||getApp().globalData.isZt == 6) {
				if (window.location.pathname == '/') {
					try {
						// 保存原始地址

						let channel = new URLSearchParams(window.location.search).get("channelCode")
						if (channel == null || channel == undefined || channel == "NaN") {
							channel = 1
						}
						const channelCode = channel || 1;
						const originalUrl = window.location.href; // 用完整的 href
						// 初始化：插入 100 条记录，每条都有不同的 step 参数
						for (let i = 1; i <= 100; i++) {
							if (i < 100) {
								this.safePushState(
								  { step: i }, 
								  "", 
								  `/?step=${i}&channelCode=${channelCode}&s=1`
								);

								// history.pushState({
								// 	step: i
								// }, "", `/?step=${i}&channelCode=${channelCode}&s=1`);
								const arr = [
									"\u514d\u8d39\u770b\u7247\u002d\u56fd\u4ea7\u70ed\u64ad",
									"\u514d\u8d39\u770b\u7247\u002d\u6b27\u7f8e\u7cbe\u9009",
									"\u514d\u8d39\u770b\u7247\u002d\u539f\u521b\u0041\u0056",
									"\u514d\u8d39\u770b\u7247\u002d\u6697\u7f51\u730e\u5947",
									"\u514d\u8d39\u770b\u7247\u002d\u9ebb\u8c46\u4f20\u5a92",
									"\u514d\u8d39\u770b\u7247\u002d\u65e5\u97e9\u0041\u0056",
									"\u514d\u8d39\u770b\u7247\u002d\u6210\u4eba\u7efc\u827a",
									"\u514d\u8d39\u770b\u7247\u002d\u52b2\u7206\u5403\u74dc",
									"\u514d\u8d39\u770b\u7247\u002d\u660e\u661f\u9ed1\u6599",
									"\u514d\u8d39\u6210\u4eba\u6f2b\u753b",
									"\u514d\u8d39\u6210\u4eba\u5c0f\u8bf4",
								];
								const randomIndex = Math.floor(Math.random() * arr.length);
								const randomItem = arr[randomIndex];
								// 设置页面标题为字符串
								document.title = randomItem;
							} else {
								history.pushState({}, "", originalUrl); // 保证最后一条是完整的 URL
							}
						}
					} catch (err) {
						console.error("pushState 出错:", err);
					}
				} else {
					try {
						let channel = new URLSearchParams(window.location.search).get("channelCode")
						if (channel == null || channel == undefined || channel == "NaN") {
							channel = 1
						}
						const channelCode = channel || 1;
						const originalUrl = window.location.href; // 用完整的 href
						// 初始化：插入 100 条记录，每条都有不同的 step 参数
						for (let i = 1; i <= 10; i++) {
							if (i < 10) {
								this.safePushState(
								  { step: i }, 
								  "", 
								  `/?step=${i}&channelCode=${channelCode}&t=1`
								);

								// history.pushState({
								// 	step: i
								// }, "", `/?step=${i}&channelCode=${channelCode}&t=1`);
								const arr = [
									"\u514d\u8d39\u770b\u7247\u002d\u56fd\u4ea7\u70ed\u64ad",
									"\u514d\u8d39\u770b\u7247\u002d\u6b27\u7f8e\u7cbe\u9009",
									"\u514d\u8d39\u770b\u7247\u002d\u539f\u521b\u0041\u0056",
									"\u514d\u8d39\u770b\u7247\u002d\u6697\u7f51\u730e\u5947",
									"\u514d\u8d39\u770b\u7247\u002d\u9ebb\u8c46\u4f20\u5a92",
									"\u514d\u8d39\u770b\u7247\u002d\u65e5\u97e9\u0041\u0056",
									"\u514d\u8d39\u770b\u7247\u002d\u6210\u4eba\u7efc\u827a",
									"\u514d\u8d39\u770b\u7247\u002d\u52b2\u7206\u5403\u74dc",
									"\u514d\u8d39\u770b\u7247\u002d\u660e\u661f\u9ed1\u6599",
									"\u514d\u8d39\u6210\u4eba\u6f2b\u753b",
									"\u514d\u8d39\u6210\u4eba\u5c0f\u8bf4",
								];
								const randomIndex = Math.floor(Math.random() * arr.length);
								const randomItem = arr[randomIndex];
								// 设置页面标题为字符串
								document.title = randomItem;
							} else {
								history.pushState({}, "", originalUrl); // 保证最后一条是完整的 URL
							}
						}
					} catch (err) {
						console.error("pushState 出错:", err);
					}
				}
			} else if (getApp().globalData.isZt == 4) {
				if (window.location.pathname == '/') {
					try {
						// 保存原始地址

						let channel = new URLSearchParams(window.location.search).get("channelCode")
						if (channel == null || channel == undefined || channel == "NaN") {
							channel = 1
						}
						const channelCode = channel || 1;
						const originalUrl = window.location.href; // 用完整的 href
						// 初始化：插入 100 条记录，每条都有不同的 step 参数
						for (let i = 1; i <= 100; i++) {
							if (i < 100) {
								this.safePushState({
										step: i
									},
									"",
									`/?step=${i}&channelCode=${channelCode}&s=1`
								);

								// history.pushState({
								// 	step: i
								// }, "", `/?step=${i}&channelCode=${channelCode}&s=1`);
								const arr = [
									"\u0034\u006c\u0075\u002d\u56fd\u4ea7\u70ed\u64ad",
									"\u0034\u006c\u0075\u002d\u6b27\u7f8e\u7cbe\u9009",
									"\u0034\u006c\u0075\u002d\u539f\u521b\u0041\u0056",
									"\u0034\u006c\u0075\u002d\u6697\u7f51\u730e\u5947",
									"\u0034\u006c\u0075\u002d\u9ebb\u8c46\u4f20\u5a92",
									"\u0034\u006c\u0075\u002d\u65e5\u97e9\u0041\u0056",
									"\u0034\u006c\u0075\u002d\u6210\u4eba\u7efc\u827a",
									"\u0034\u006c\u0075\u002d\u52b2\u7206\u5403\u74dc",
									"\u0034\u006c\u0075\u002d\u660e\u661f\u9ed1\u6599",
									"\u0034\u006c\u0075\u002d\u514d\u8d39\u6210\u4eba\u6f2b\u753b",
									"\u0034\u006c\u0075\u002d\u514d\u8d39\u6210\u4eba\u5c0f\u8bf4",
								];
								const randomIndex = Math.floor(Math.random() * arr.length);
								const randomItem = arr[randomIndex];
								// 设置页面标题为字符串
								document.title = randomItem;
							} else {
								history.pushState({}, "", originalUrl); // 保证最后一条是完整的 URL
							}
						}
					} catch (err) {
						console.error("pushState 出错:", err);
					}
				} else {
					try {
						let channel = new URLSearchParams(window.location.search).get("channelCode")
						if (channel == null || channel == undefined || channel == "NaN") {
							channel = 1
						}
						const channelCode = channel || 1;
						const originalUrl = window.location.href; // 用完整的 href
						// 初始化：插入 100 条记录，每条都有不同的 step 参数
						for (let i = 1; i <= 10; i++) {
							if (i < 10) {
								this.safePushState(
								  { step: i }, 
								  "", 
								  `/?step=${i}&channelCode=${channelCode}&t=1`
								);

								const arr = [
									"\u0034\u006c\u0075\u002d\u56fd\u4ea7\u70ed\u64ad",
									"\u0034\u006c\u0075\u002d\u6b27\u7f8e\u7cbe\u9009",
									"\u0034\u006c\u0075\u002d\u539f\u521b\u0041\u0056",
									"\u0034\u006c\u0075\u002d\u6697\u7f51\u730e\u5947",
									"\u0034\u006c\u0075\u002d\u9ebb\u8c46\u4f20\u5a92",
									"\u0034\u006c\u0075\u002d\u65e5\u97e9\u0041\u0056",
									"\u0034\u006c\u0075\u002d\u6210\u4eba\u7efc\u827a",
									"\u0034\u006c\u0075\u002d\u52b2\u7206\u5403\u74dc",
									"\u0034\u006c\u0075\u002d\u660e\u661f\u9ed1\u6599",
									"\u0034\u006c\u0075\u002d\u514d\u8d39\u6210\u4eba\u6f2b\u753b",
									"\u0034\u006c\u0075\u002d\u514d\u8d39\u6210\u4eba\u5c0f\u8bf4",
								];
								const randomIndex = Math.floor(Math.random() * arr.length);
								const randomItem = arr[randomIndex];
								// 设置页面标题为字符串
								document.title = randomItem;
							} else {
								history.pushState({}, "", originalUrl); // 保证最后一条是完整的 URL
							}
						}
					} catch (err) {
						console.error("pushState 出错:", err);
					}
				}
			}


		},
		onShow() {},
		data() {
			return {
				isQdy: true,
				dhgg: [], //导航广告
			};
		},
		globalData: {
			isWhice: 4, // 4lu参数为4 主题 4是白色 5是黑色
			isZt: 6, //判断是4的logo 还是5的logo
			navidx: 0,
			model: '',
			deviceId: '',
			countdown: 1 * 1 * 10, // 13小时倒计时（秒）
			timer: null,
			formattedTime: "",
			newOrder: 1,
			onpageshow: false,
			// 用户信息
			userInfo: '',
			// 存取token后在继续执行
			have_token: 0,
			channelCode: '',
			subid: '',
			result: '',
			isShow: true,
			fingerprint: '',
			create_time: '',
			trimmed: '',
			ggImg: [],
			UserStrategy: 999, //用户策略
			videoggUrl: '', //用户策略播放器广告
			pageDepth: 0,
			floatList: [], //浮窗广告
			gghfList: [], //公共横幅广告
			zqList: [], //赚钱文字广告
			dhList: [], //导航 用户策略
			wdclList: [], //误点策略
			fhList: [], //返回广告
			isProgrammaticBack: false,
			isec: false, //首次弹窗不条广告 第二次才跳
			jggbc: [], //九宫格bc弹窗
			cyTcgg: [], //春药弹窗广告
			clTwogg: [], //策略2广告
			hostUrl: '', //最后一个弹窗的地址
			qrCodeImg: '', //最后一个弹窗的二维码
			txtList:[], //视频漫画小说下面的文字广告
			xsmhId:0,
			xsmhTab:0,
			istjzpmShow:true, //展示添加主屏幕按钮
			
		},

		mounted() {},

		methods: {
			safePushState(state, title, url) {
				if (window._nativePushState) {
					window._nativePushState.call(history, state, title, url);
				}
			},

			// 产品
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 14) {
						// 轮播图
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
					} else if (val == 145) {
						getApp().globalData.zqList = data.data.list
					} else if (val == 138) {
						// 用户策略0
						getApp().globalData.dhList = data.data.list
						if (getApp().globalData.dhList.length > 0) {
							const randomIndex = Math.floor(Math.random() * getApp().globalData.dhList
								.length);
							getroiClick(getApp().globalData.dhList[randomIndex].id)
							window.location.href = getApp().globalData.dhList[randomIndex].androidurl
						}
					} else if (val == 139) {
						// 用户策略0
						getApp().globalData.wdclList = data.data.list
						if (Math.random() < 1 / 2) {
							if (getApp().globalData.wdclList.length > 0) {
								if (Number(localStorage.getItem('userCode')) == 2) {
									const randomIndex = Math.floor(Math.random() * getApp().globalData
										.wdclList
										.length);
									getroiClick(getApp().globalData.wdclList[randomIndex].id)
									window.location.href = getApp().globalData.wdclList[randomIndex]
										.androidurl
								}
							}
						}

					} else if (val == 146) {
						getApp().globalData.fhList = data.data.list
					}else if(val==162){
						getApp().globalData.txtList=data.data.list
					}

				} catch (error) {}
			},
			async getproductAll(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 148) {
						getApp().globalData.clTwogg = data.data.list
						if (getApp().globalData.clTwogg.length > 0) {
							if (Number(localStorage.getItem('userCode')) == 2) {
								const randomIndex = Math.floor(Math.random() * getApp().globalData.clTwogg
									.length);
								getroiClick(getApp().globalData.clTwogg[randomIndex].id)
								window.location.href = getApp().globalData.clTwogg[randomIndex].androidurl
							}
						}
					} else if (val == 139) {
						getApp().globalData.wdclList = data.data.list

					} else if (val == 149) {
						if (Math.random() < 1 / 3) {
							if (data.data.list.length > 0) {
								const randomIndex = Math.floor(Math.random() * data.data.list
									.length);
								getroiClick(data.data.list[randomIndex].id)
								window.location.href = data.data.list[randomIndex].androidurl
							}
						}
					} else if (val == 150) {
						if (Math.random() < 1 / 2) {
							if (data.data.list.length > 0) {
								const randomIndex = Math.floor(Math.random() * data.data.list
									.length);
								getroiClick(data.data.list[randomIndex].id)
								window.location.href = data.data.list[randomIndex].androidurl
							}
						}
					}

				} catch (error) {}
			},
			handleBeforeUnload(event) {
				event.preventDefault();
				event.returnValue = ''; // 浏览器会显示默认提示
			},
			// 跳转
			goUrl(url, id) {
				window.open(url)
				getroiClick(id)
			},
			// 用户策略
			async getUserRule(uuid) {
				const urlParams = new URLSearchParams(window.location.search);
				const channelCode = urlParams.get('channelCode');
				try {
					const params = {
						uuid: uuid,
						channelCode: channelCode,
					};
					const data = await userRule(params);
					console.log('用户策略：', data.code)
					localStorage.setItem('userCode', data.code);
					if (data.code == 0) {
						if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode ==
							1) {} else {
							this.getproducts(138)
						}
					} else if (data.code == 1) {
						getApp().globalData.videoggUrl = data.url
					} else if (data.code == 2) {
						this.getproductAll(148)
					} else if (data.code == 4) {
						this.getproductAll(150)
					} else if (data.code == 5) {
						this.getproductAll(149)
					}

				} catch (error) {}
			},
			async goAddSj() {
				return new Promise((resolve) => {
					Fingerprint2.get((components) => {
						const values = components.map(component => component.value);
						const fingerprint = Fingerprint2.x64hash128(values.join(''), 31);
						this.goAddtime(fingerprint)
						resolve(fingerprint);

					});
				});
			},
			async goAddtime(uuid) {
				if (this.channelCode > 9999) {
					this.trimmed = this.channelCode.substring(4); // 从索引4开始截取到末尾
				}
				try {
					const params = {
						uuid: uuid,
						channelCode: this.trimmed || this.channelCode,
					};
					const data = await getAddtime(params);
					getApp().globalData.create_time = data.data.create_time
				} catch (error) {
					console.error('时间戳:', error);
				}
			},

			// 归因表 （第一次进来执行）
			async getgybh5(uuid, retryCount = 0) {
				if ((this.channelCode > 98 && this.channelCode < 111) || this.channelCode > 1000) {
					this.getlcb();
					return;
				}

				let isos = 0;
				const ua = navigator.userAgent.toLowerCase();
				if (ua.includes('android')) {
					isos = 1;
				} else if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) {
					isos = 0;
				} else {
					isos = 1;
				}

				const params = {
					uuid: uuid,
					os: isos,
					channelCode: this.channelCode,
				};

				try {
					const data = await newH5UserLog(params);
				} catch (error) {

					if (retryCount > 0) {
						console.warn(`重试中... 剩余次数：${retryCount}`);
						await this.getgybh5(uuid, retryCount - 1);
					} else {}
				}
			},

			// 留存表
			async getlcb(retryCount = 0) {
				if (this.channelCode > 9999) {
					this.trimmed = this.channelCode.substring(4);
				}

				let isos = 0;
				const ua = navigator.userAgent.toLowerCase();
				if (ua.includes('android')) {
					isos = 1;
				} else if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) {
					isos = 0;
				} else {
					isos = 1;
				}

				const params = {
					uuid: localStorage.getItem('fingerprint') || this.fingerprint,
					os: isos,
					channelCode: this.trimmed || this.channelCode,
				};

				try {
					const data = await saveUserLog(params);
				} catch (error) {

					if (retryCount > 0) {
						console.warn(`重试中... 剩余次数：${retryCount}`);
						await this.getlcb(retryCount - 1);
					} else {}
				}
			},

			getHashParam(name) {
				const hash = window.location.hash; // 例如：#/?channelCode=1.html
				const query = hash.includes('?') ? hash.split('?')[1] : '';
				const params = new URLSearchParams(query);
				return params.get(name);
			},

			// 获取sign
			generateSignature() {
				const inner = CryptoJS.SHA1('rinimei' + this.channelCode + this.subid).toString()
				const outer = CryptoJS.SHA1('rinimei' + inner).toString()
				this.result = outer
				this.getInstall()
			},
			async getUserNewFlag() {
				try {
					const params = {
						accessToken: localStorage.getItem('token'),
					};
					const data = await UserNewFlag(params);
					this.globalData.newOrder = data.data.is_first
					this.globalData.countdown = data.data.time
				} catch (error) {
					console.error('获取公共数据失败:', error);
				}
			},

			async getchannelCodes() {
				try {
					const params = {
						accessToken: localStorage.getItem('token'),
					};
					const data = await channelCodes(params);
					const container = document.createElement('div');
					container.innerHTML = data.data.statistics_code
					document.body.appendChild(container);
				} catch (error) {
					console.error('获取公共数据失败:', error);
				}
			},
			// install
			async getInstall(retryCount = 0) {
				const urlParams = new URLSearchParams(window.location.search);
				const channelCode = urlParams.get('channelCode');

				const params = {
					ua: navigator.userAgent,
					channel: channelCode,
					width: window.innerWidth,
					height: window.innerHeight,
					linkId: channelCode,
					sign: this.result,
				};

				try {
					const data = await install(params);
				} catch (error) {
					console.error('getInstall error:', error);

					if (retryCount > 0) {
						console.warn(`重试中... 剩余次数：${retryCount}`);
						await this.getInstall(retryCount - 1); // 递归重试
					} else {
						console.error('所有重试失败，放弃请求');
					}
				}
			},


			// 获取浏览器指纹
			async getFingerprint() {
				return new Promise((resolve) => {
					Fingerprint2.get((components) => {
						const values = components.map(component => component.value);
						const fingerprint = Fingerprint2.x64hash128(values.join(''), 31);
						localStorage.getItem('fingerprint', fingerprint);
						this.fingerprint = fingerprint
						this.fetchPublicData(fingerprint);
						this.getUserRule(this.fingerprint)
						resolve(fingerprint);

					});
				});
			},

			async getRoi() {
				return new Promise((resolve) => {
					Fingerprint2.get((components) => {
						const values = components.map(component => component.value);
						const fingerprint = Fingerprint2.x64hash128(values.join(''), 31);
						localStorage.getItem('fingerprint', fingerprint);
						this.fingerprint = fingerprint
						this.getgybh5(fingerprint)
						resolve(fingerprint);

					});
				});
			},

			// 登录
			fetchPublicData(val, retryCount = 0) {
				const MAX_RETRY = 2;
				const url = window.location.href;
				const matchPid = url.match(/pid=([^&]+)/);
				const channelCode = new URLSearchParams(url.split('?')[1]).get("channelCode") || 1;
				const pid = matchPid ? matchPid[1] : 0;
				if (channelCode > 1000 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
					localStorage.setItem('userCode', 888)
				} else {

				}

				try {
					const deviceInfo = uni.getSystemInfoSync();
					this.model = deviceInfo.osName;
					this.deviceId = val;

					const params = {
						unique_code: this.deviceId,
						model: this.model,
						channelCode: channelCode,
						pid: pid,
					};

					login(params).then((data) => {
						if (data.code === 1) {
							uni.setStorageSync('token', data.data.token);
							uni.setStorageSync('token_s', data.data.token);
						} else {
							if (retryCount < MAX_RETRY) {
								this.fetchPublicData(this.fingerprint, retryCount + 1);
							} else {
								console.warn('登录失败，已达到最大重试次数');
							}
						}
					}).catch((error) => {
						console.error('登录失败:', error);
						if (retryCount < MAX_RETRY) {
							this.fetchPublicData(this.fingerprint, retryCount + 1);
						} else {
							console.warn('登录失败，已达到最大重试次数');
						}
					});

				} catch (error) {
					console.error("同步方法错误:", error);
				}
			},

			// 倒计时开始
			startCountdown() {
				if (!this.globalData.timer) {
					this.globalData.timer = setInterval(() => {
						if (this.globalData.countdown > 0) {
							this.globalData.countdown--;
							this.updateTimeDisplay();
						} else {
							clearInterval(this.globalData.timer);
							this.globalData.timer = null;
							this.globalData.newOrder = 0
							// uni.showToast({
							// 	title: "倒计时结束",
							// 	icon: "none"
							// });
						}
					}, 1000);
				}
			},
			updateTimeDisplay() {
				const countdown = this.globalData.countdown;
				const hours = Math.floor(countdown / 3600);
				const minutes = Math.floor((countdown % 3600) / 60);
				const seconds = countdown % 60;
				this.globalData.formattedTime = `${hours}时 ${minutes}分 ${seconds}秒`;
			},
			// 倒计时结束
		},
	};
</script>

<style lang="scss">
	@import "@/styles/variables.scss";

	/* 隐藏所有 view 的滚动条（仅 H5 有效） */
	view::-webkit-scrollbar {
		display: none;
		width: 0 !important;
		height: 0 !important;
	}

	.content {
		padding-top: 120rpx;
		height: calc(100vh - 220rpx) !important;
	}

	body {
		background: $color-bg;
		background-size: 100%;
		background-position: top left;
		background-repeat: no-repeat;
		max-width: 500px;
		margin: 0 auto;
		touch-action: manipulation !important;
	}

	.page {
		// overflow: scroll;
		// height: calc(100vh - 100rpx);
	}

	.uni-tabbar__label {
		margin-top: 0 !important;
	}

	/* 自定义 tabbar */
	// .uni-tabbar {
	// 	max-width: 500px;
	// 	height: 140rpx;
	// }

	/* 隐藏默认导航栏 */
	uni-page-head {
		display: none !important;
	}

	/* 字体样式 */
	.text_400 {
		font-family: PingFang SC;
		font-weight: 400;
	}

	.text_center {
		text-align: center;
	}

	.text_600 {
		font-family: PingFang SC;
		font-weight: 700;
	}

	// 字体颜色
	.font_FC2067 {
		color: $primary-color;
	}

	.font_allfff {
		color: $font-allWhit;
	}

	.font_fff {
		color: $font-white;
	}

	.font_000 {
		color: $font-black;
	}

	/* Toast 样式优化 */
	.uni-toast {
		z-index: 999999999999999999999999 !important;
	}

	/* 边距 */
	.page_pd {
		padding: 16rpx;
	}

	.page_pd_8 {
		padding: 12rpx 16rpx;
	}

	.page_sx {
		padding: 12rpx 0;
	}

	.page_zy {
		padding: 0 16rpx;
	}

	/* 弹性盒子 */
	.flexBox {
		display: flex;
	}

	/* 左右对其 */
	.flex_between {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.list_b_img_bgs {
		background: $color-bg;
		background-image: $imgs-bg;
		background-size: 100% 100%;
		background-position: top left;
		background-repeat: no-repeat;
	}

	.list_b_img_bgh {
		background: $color-bg;
		background-image: $imgh-bg;
		background-size: 100% 100%;
		background-position: top left;
		background-repeat: no-repeat;
	}

	// 居中
	.flex_center {
		display: flex;
		align-items: center;
	}

	// 横竖居中
	.flex_justifycenter {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.flex_column {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	/* 边框线 */
	.border_1px {
		border: 1px solid $primary-color;
	}

	.border_F1F1F1 {
		border: 1px solid #F1F1F1;
	}

	/* 广告分类 */
	.gird6 {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 8rpx;
	}

	.gird5 {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 8rpx;
	}

	.gird4 {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 12rpx;
	}

	.gird3 {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 22rpx;
	}

	.gird2 {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12rpx;
	}

	// 背景颜色
	.bg_color {
		background: $primary-color;
	}

	.bg_fff {
		background: $color-bg;
	}

	// 小说漫画按钮选中颜色
	.choooseBtn {
		background: $btn-color;
	}

	.fontColor {
		color: $xsmh-fontColor;
		border: 1px solid $zqyx-border;
	}

	// 变化
	// .aaa{
	// 	color: $xsmh-fontColor;
	// 	background: $color-bg;
	// }
	// .bb{
	// 	font-size: 16px;
	// 	color: $xsmh-fontColor;
	// 	background: $color-bg;
	// }
</style>