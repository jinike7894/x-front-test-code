<template>
	<view class="page" style="overflow: hidden;">
		<view :scroll-y="true" :scroll-top="scrollTop" :scroll-into-view="toView" style="height: calc(100% -200rpx);"
			@scrolltolower="onReachBottom">
			<view class="navBox" style="z-index: 99;">
				<!-- <headerPage :list="lableList" @sendMessage="receiveMessage" :type="1" :index="tabIndex"
				  :keyList="keyList" :isBtn="3"  :paddingTopValue="paddingTopValue" ></headerPage> -->
				<!-- 首页 -->
				
			</view>
			<headerPage :type="1" :swiper="9" id="name"  class="page_zy"></headerPage>
			<jggList :id="127" style="margin-bottom: 20rpx;"></jggList>
			<cgList :isMore="true" :key="tabId" :superBig="true" :list="cgList" :indexVal="pageShow" />
			<u-loading-icon style="margin: 50rpx;" v-if="this.isLoad"></u-loading-icon>
			<bottomVue></bottomVue>
		</view>

	</view>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true" v-if="ehShow" />
	<!-- <qdyPage></qdyPage> -->
	<popup :imgshow="wlShow" :key="wlShow" :type="val" @closePopup="closePops()"></popup>

</template>

<script>
	import { setWithExpiry, getWithExpiry } from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import zqList from '@/component/zqList.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import pages from '@/component/pages.vue'
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		baiduTongji
	} from '@/utils/channel'
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		getroiClick,
	} from '@/utils/clickLog.js';
	import CryptoJS from "crypto-js";
	import fetchPublicData from "@/utils/login.js"
	import {
		videoList,
		moreVideo,
		loadNewBatch,
		products,
		chiguaList,
		keywords,
		addCollect,
		clickRecord
	} from '/utils/api.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import easyHover from '../../components/easy-hover.vue'
	import headerPage from '../../component/header.vue';
	import avList from '../../component/avList.vue';
	import qdyPage from '../../component/qdyPage.vue';
	import tabbar from '../../component/tabbar.vue';
	import popupGg from '../../component/popupGg.vue';
	import popup from '../../component/popup.vue';
	import cgList from '../../component/cgList.vue';
	import jggList from '../../component/jggList.vue';
	import ggList from '../../component/ggList.vue';
	export default {
		emits: ['sendId'],
		components: {
			zqyxList,
			headerPage,
			avList,
			tabbar,
			popupGg,
			cgList,
			qdyPage,
			jggList,
			easyHover,
			ggList,
			pages,
			popup,
			zqList,
			bottomVue
		},
		data() {
			return {
				isWhice:0,
				floatShow: false,
				val: 8,
				toView: '', // 控制滚动到哪个元素
				tcjyTitle: '同城交友',
				cyscTitle: '春药商城',
				ehShow: false,
				popupShow: false,
				// 展示页面
				pageShow: 0,
				// 长视频列表
				videoList: [],
				// 顶部分类
				lableList: [{
					title: '首页',
				}],
				// 分页
				page: 1,
				// 更多列表
				moreList: [],
				// 选中的tab
				tabIndex: 0,
				scrollTop: 0,
				// 选中tabid
				tabId: 0,
				moreListMap: [], // ✅ 用于缓存每个 tab 的数据
				pageMap: {}, // ✅ 每个 tab 的分页状态
				type: 5,
				ggImg: [],
				ggIndex: 0,
				tabIndex: 0,
				last_page: 100,
				cgList: [],
				isLoad: false,
				keyList: [],
				list1: [],
				videoRequestController: null,
				decryptedCache: [], // 存储已解密的 Blob URL
				placeholder: '/static/common/bg_h.png',
				adList: [], //视频列表广告
				hfList: [], //横幅广告
				syList: [], //首页
				cyUrl: [],
				lastTrackTime: 0,
				TRACK_INTERVAL: 1000,
				videoListArr: [],
				popupShowgg: false,
				dhList: [],
				wlShow: false,
				isSy: false, //是否在首页
				wdclList: [],
				nums:'',
				videoListShow:[],
			}
		},
		onLoad() {
			this.isSy = true
			this.isLoad = true
			this.getproducts(129)
			this.getproducts(137)
			this.getproducts(138)
			this.main()
			this.getKeywords()
		},
		onShow() {
			this.isWhice=getApp().globalData.isWhice
			this.nums=Number(localStorage.getItem('userCode'))
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			sessionStorage.setItem('wlShow', false)
			getApp().globalData.pageDepth = 1
			this.ehShow = true
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
				getApp().$countPageSwitch();
				if(getWithExpiry('pageSwitchCount') > 4){
					setWithExpiry('pageSwitchCount', 0) 
					this.popupShowgg = true
				}
			getInstall()
			
		},
		onHide() {
			this.isSy = false
			this.ehShow = false
		},
		watch: {
			tabIndex(newVal, oldVal) {}
		},
		methods: {
			closeFloat() {
				this.floatShow = false
			},
			// 关闭
			closePops() {
				this.wlShow = false
			},
			handleBeforeUnload(event) {
				event.preventDefault();
				event.returnValue = ''; // 浏览器会显示默认提示
			},
			// 解密
			async goCyList() {
				this.hsmyList_a = this.hsmyList.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.hsmyList_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}
				this.cqyList_a = this.cqyList.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.cqyList_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}
				this.ysbjzyList_a = this.ysbjzyList.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.ysbjzyList_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}
				this.yhfkList_a = this.yhfkList.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.yhfkList_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}
				this.ggTitle_a = this.ggTitle.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.ggTitle_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}



			},
			goTop() {
				this.toView = ''; // 先清空
				this.$nextTick(() => {
					this.toView = 'name'; // 再赋值，触发滚动
				});
			},
			onPageChange(newPage) {
				this.page = Number(newPage);
				this.moreListMap = []
				this.goTop()
				this.getmoreVideo(this.tabId)
			},
			goHsmy(id) {
				if (id) {
					this.toView = id; // 设置目标元素的 id
				} else {
					window.open(this.cyUrl[0].androidurl)
					getroiClick(this.cyUrl[0].id)
				}
			},
			closegg() {
				this.popupShowgg = false
			},
			async main() {
				// 首页
				try {
					await Promise.all([
						this.getproducts(14),
						this.getproducts(133),
						this.getCgList()
					]);
					this.videoList.forEach((item, index) => {
						// 插入 videoList 中的广告
						if (this.syList.length > 0) {
							const adItem = this.syList[index % this.syList.length];
							if (Array.isArray(item.videoList)) {
								const insertIndex = Math.min(
									Math.floor(Math.random() * 6) + 1,
									item.videoList.length
								);
								item.videoList.splice(insertIndex, 0, {
									...adItem,
									type: 'ad'
								});
							}
						}
						if (this.hfList.length > 0) {
							// 添加 hfList 广告（同级字段）
							const hfAdItem = this.hfList[index % this.hfList.length];
							item.hfList = {
								...hfAdItem,
								type: 'hfAd'
							};
						}
					});
					this.videoListShow=this.videoList
					this.isLoad = false
				} catch (error) {
					console.error('出错了:', error);
				}
			},

			// 跳转
			goUrl(url, id) {
				// this.goClick(id)
				window.open(url)
				getroiClick(id)
			},
			//记录点击
			async goClick(id) {
				const urlParams = new URLSearchParams(window.location.search)
				const raw = urlParams.get('channelCode') // ← 改成和链接一致
				const channelCode = raw ? raw.replace(/\.html$/, '') : '1'
				const subid = raw ? raw.split('.')[0] : '1';
				const inner = CryptoJS.SHA1('rinimei' + channelCode + "download" + id).toString()
				const outer = CryptoJS.SHA1('rinimei' + inner).toString()
				try {
					let params = {
						ua: navigator.userAgent,
						channel: channelCode,
						width: window.innerWidth,
						height: window.innerHeight,
						linkId: channelCode,
						sign: outer,
						type: 'download',
						id: id,
						c: window.innerWidth + '*' + window.innerHeight,
					}
					const data = await clickRecord(params);
				} catch (error) {}
			},
			async getKeywords() {
				try {
					const params = {};
					const data = await keywords(params);
					this.keyList = data.data
					if (data.code == 401) {
						fetchPublicData()
					}
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			getValidChannelCode() {
				const params = new URLSearchParams(window.location.search)
				let code = params.get('channelCode')

				if (!code || code === 'null') {
					code = sessionStorage.getItem('channelCode') || '1'
				}

				sessionStorage.setItem('channelCode', code)
				return code
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 126) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.ggImg = data.data.list
						for (const itema of this.ggImg) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
						if (this.ggImg.length > 0) {
							this.popupShow = localStorage.getItem('isShow')
						} else {
							this.type = 4
							this.popupShow = localStorage.getItem('isShow')
						}

					} else if (val == 129) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.adList = data.data.list
						for (const itema of this.adList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					} else if (val == 14) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.hfList = data.data.list
						for (const itema of this.hfList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}

					} else if (val == 133) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.syList = data.data.list
						for (const itema of this.syList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
						// this.getvideoList()
					} else if (val == 137) {
						this.cyUrl = data.data.list
					} else if (val == 138) {
						if (data.data.list.length > 0) {
							this.dhList = data.data.list
						}
					} else if (val == 139) {
						const list = data.data.list
						const randomIndex = Math.floor(Math.random() * list.length);
						window.location.href = list[randomIndex].androidurl
						getroiClick(list[randomIndex].id);
						// 用户策略0
						// this.wdclList = data.data.list
					}

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			goVideo(id) {
				uni.navigateTo({
					url: '/pages/index/video?id=' + id
				});

			},
			// 关闭
			closePop() {
				this.popupShow = false
				localStorage.setItem('isShow', false);
				if (this.type == 5) {
					if (this.ggImg.length > 0) {
						if (this.ggIndex + 1 < this.ggImg.length) {
							this.ggIndex++
							this.type = 5
							this.popupShow = true
						} else {
							this.type = 4
							this.popupShow = true
						}
					}
				} else {
					this.popupShow = false
				}
				// else if(this.type == 4){
				// 	this.type = 6
				// 	this.popupShow = true
				// }
			},
			onReachBottom() {
				if (this.tabId > 999) {
					this.isLoad = false
					return
				}
				let scrollTimer = null;

				if (this.pageShow != 0) {
					if (this.page < this.last_page || this.page == this.last_page) {
							this.isLoad = true
							this.page++
							this.getCgList()

					}

				}
			},
			// 回到顶部
			scrollToTop() {
				this.scrollTop = 1; // 设置一个非0值触发滚动
				this.$nextTick(() => {
					this.scrollTop = 0; // 再设置为0，确保滚动到顶部
				});
			},
			receiveMessage(data) {
				this.page = 1
				this.pageShow = data.index
				this.tabId = data.cid
				this.scrollToTop()
				this.last_page = 100
				
			},
			// 长视频首页
			async getvideoList() {
				try {
					const params = {};
					const data = await videoList(params);
					if (data.code == 1) {
						for (const item of data.data.video) {
							item.videoList = JSON.parse(item.videoList)
						}
						this.videoList = data.data.video
						this.lableList.push(...data.data.cate)
						this.list1 = this.lableList.map(item => ({
							name: item.title,
							cid: item.id,
							...(item.id >= 999 ? {
								badge: {
									isDot: true
								}
							} : {})
						}));

					} else if (data.code == 401) {
						fetchPublicData()
					}
					

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},


			// 查看更多
			async getmoreVideo(cid) {
				if (cid > 999) {
					this.isLoad = false
					return
				}
				// 取消上一个请求（如果存在）
				if (this.videoRequestController) {
					this.videoRequestController.abort();
				}
				// 创建新的控制器
				this.videoRequestController = new AbortController();
				const signal = this.videoRequestController.signal;
				// 创建新的解密任务 ID（用于标记当前请求）
				this.activeDecryptTaskId = Date.now();
				const currentTaskId = this.activeDecryptTaskId;
				uni.showLoading({
					title: '加载中...'
				});
				try {
					const params = {
						cid: cid,
						page: this.page,
						limit: 30,
						signal
					};

					const data = await moreVideo(params);
					if (data.code === 1) {
						this.isLoad = false
						this.last_page = data.data.videoList.last_page;
						this.moreListMap = data.data.videoList.data
						const adList = this.adList;
						const videoList = this.moreListMap
						const result = [];

						// 每 10 条插入一个广告
						for (let i = 0; i < videoList.length; i++) {
							result.push(videoList[i]);
							if ((i + 1) % 8 === 0 && adList.length > 0) {
								const adIndex = Math.floor(Math.random() * adList.length); // ✅ 随机选择广告
								const adItem = {
									...adList[adIndex],
									type: 'ad'
								};
								result.push(adItem);
							}
						}


						const newList = result;
						this.moreListMap = newList;
						uni.hideLoading();
						try {
							// 过滤掉不需要解密的项
							const tasks = this.moreListMap.map(async (item) => {
								if (item.type === 'ad' || item.type === 'hfAd') {
									return item; // 广告直接返回，不处理
								}
								try {
									const result = await decryptImage(item.enpic);
									item.imgs = result.url || result;
								} catch (e) {
									console.error("图片解密失败:", e);
								}
								return item;
							});

							// 并行执行所有解密任务
							await Promise.all(tasks);
						} catch (err) {
							console.error("批量解密出错:", err);
						}




					} else if (data.code === 401) {
						uni.hideLoading();
						fetchPublicData();
					}

				} catch (error) {
					if (error.name === 'AbortError') {
						console.warn('视频请求被取消:', cid);
					} else {
						console.error('获取首页长视频失败:', error);
					}
					uni.hideLoading();
				} finally {
					uni.hideLoading();
					this.isLoad = false;
				}
			},




			// 吃瓜列表
			async getCgList() {
				try {
					const params = {
						page: this.page,
					};
					const data = await chiguaList(params);
					if (data.code == 1) {

						const hfList = this.hfList;
						const originalList = data.data.data;
						const result = [];

						for (let i = 0; i < originalList.length; i++) {
							result.push(originalList[i]);

							// 每 5 条插入一个广告
							if ((i + 1) % 10 === 0 && hfList.length > 0) {
								const adIndex = Math.floor(i / 10) % hfList.length;
								const hfAdItem = {
									...hfList[adIndex],
									type: 'hfAd'
								};
								result.push(hfAdItem);
							}
						}

						data.data.data = result;

						this.cgList = data.data.data


						this.last_page = data.data.last_page
					} else if (data.code == 401) {
						fetchPublicData()
					}
					this.isLoad = false

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 查看更多
			getMore(val) {
				this.page = 1
				this.pageShow = val.indexVal + 1
				this.tabId = val.id
				this.tabIndex = val.indexVal + 1
				this.getmoreVideo(val.id)

			},
		}
	}
</script>

<style lang="scss" scoped>
	.cysc {
		background-color: #d15230;
		background-image: url(/static/common/cysc_bg.png);
		background-position: center;
		background-size: 100% auto;
		background-repeat: repeat-y;

		.zdBox {
			position: fixed;
			bottom: 400rpx;
			right: 20rpx;
			z-index: 99;
			display: flex;
			flex-direction: column;
			align-items: center;

			.zdBtn {
				width: 120rpx;
				height: 80rpx;
				background-image: url(/static/gg/b_bg.png);
				background-position: center;
				background-size: 100% 100%;
				background-repeat: repeat-y;
				color: rgb(250, 225, 193) !important;
				margin-top: 20rpx;
			}

			.goTop {
				margin-top: 100rpx;
				width: 60rpx;
				height: 60rpx;
				background: #000000;
				border-radius: 10rpx;
			}

		}


		.cqy {
			width: 100%;
			box-sizing: border-box;
			border-radius: 10rpx;
			background-color: #f8e1b8;
			background-image: url(/static/gg/bg-list.jpg);
			background-position: center;
			background-size: 100% auto;
			background-repeat: repeat-y;

			.yhfkLi {
				box-sizing: border-box;
				border-width: 1px;
				border-image: initial;
				border-radius: 10rpx;

				.hsmy_img {
					object-fit: cover;
					width: 100%;
					margin-top: 20rpx;
				}

				.cqy_img {
					height: 600rpx;
				}

				.hsmy_txt {
					font-size: 24rpx;
					color: #d2472a;
					display: -webkit-box;
					-webkit-box-orient: vertical;
					overflow: hidden;
					text-overflow: ellipsis;
					-webkit-line-clamp: 2;
				}

				.hsmy_gk {
					color: #d2472a;
					font-size: 24rpx;
				}
			}

			.hsmyLi {
				box-sizing: border-box;
				background: rgb(255, 246, 237);
				border-width: 1px;
				background: #d2472a;
				border-image: initial;
				border-radius: 10rpx;
				box-shadow: 0 0 20rpx 3px #f8e1b8 inset;

				.hsmy_img {
					object-fit: cover;
					width: 100%;
					height: 180rpx;
				}

				.hsmy_name {
					color: #fff;
					padding: 10rpx 0;
					font-size: 32rpx;
					font-weight: bold;
				}

				.hsmy_num {
					font-size: 24rpx;
					color: #fff;

				}

				.hsmy_hr {
					border-bottom: 1px solid #fff;
					margin: 14rpx 0;
				}

				.hsmy_txt {
					font-size: 24rpx;
					color: #fff;
					display: -webkit-box;
					-webkit-box-orient: vertical;
					overflow: hidden;
					text-overflow: ellipsis;
					-webkit-line-clamp: 2;
				}

				.hsmy_gk {
					color: #fff;
					font-size: 24rpx;
				}
			}
		}


		.cy_down {
			width: 200rpx;
			height: 80rpx;
			margin-top: 40rpx;
		}

		.hsmy {
			margin-top: 100rpx;
			width: 500rpx;
			height: 100rpx;
		}


	}

	.navBox {
		width: 100%;
		overflow: scroll;
		gap: 32rpx;
		font-family: PingFang SC;
		font-weight: 400;
		white-space: nowrap;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;
		position: fixed;
		top: 0rpx;
		z-index: 999;
		background-color: $color-bg;
		.five{
			:deep(.u-tabs__wrapper__nav__line){
			  background: linear-gradient(90deg, #BBE000, #02C072) !important;
			}
		}
         
		:deep(.u-tabs__wrapper__nav__item) {
			padding: 0 12rpx !important;
			height: 60rpx !important;
		}

		.btn {
			line-height: 64rpx;
		}

		.navName {
			display: inline-block;
			font-size: 32rpx;
			color: #AAAAAA;
			margin-right: 24rpx;
		}

		.navName_active {
			display: inline-block;
			font-size: 32rpx;
			color: #FC2067;
			margin-right: 24rpx;
		}

		.name_hr {
			width: 48rpx;
			height: 6rpx;
			border-radius: 4rpx;
			margin-top: 8rpx;
		}
	}

	.list_b_img {
		display: block;
		border-radius: 8rpx;
		width: auto !important;
		height: 180rpx;
		object-fit: cover;
	}

	.list_b_img ::v-deep img {
		aspect-ratio: 109 / 156 !important;
		object-fit: cover !important;
	}

	.list_b_img ::v-deep .u-lazy-item {
		aspect-ratio: 109 / 156 !important;
		object-fit: cover !important;
	}

	.list_b {


		.list_s_imgBox {
			aspect-ratio: 170 / 93;
		}

		.list_b_imgbl {
			aspect-ratio: 170 / 243;
		}

		.list_b3_imgbl {
			aspect-ratio: 109 / 156;
		}

		.list_b_imgBox {
			width: 100%;
			height: 180rpx;
			/* ✅ 必须设置高度 */
			border-radius: 8rpx;
			overflow: hidden;
			aspect-ratio: 64 / 35;
			/* ✅ 防止图片溢出 */
			position: relative;
			// aspect-ratio: 170 / 93 !important;

			.list_b_img {
				display: block;
				border-radius: 8rpx;
				width: auto !important;
				height: 180rpx;
				object-fit: cover;
				// height: 100% !important;
				// width: 100% !important;
			}

			.list_b_img ::v-deep img {
				// width: 100% !important;
				// height:180rpx !important;
				aspect-ratio: 109 / 156 !important;
				object-fit: cover !important;
			}

			.list_b_img ::v-deep .u-lazy-item {
				// width: 100% !important;
				aspect-ratio: 109 / 156 !important;
				// height: 180rpx !important;
				object-fit: cover !important;
			}



			.list_b_imgVip {
				border-radius: 8rpx 0 0 0;
				position: absolute;
				top: 0;
				left: 0;
				width: 84rpx;
				height: 44rpx;
			}

			.list_b_likeBtn {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 8rpx;
				right: 8rpx;
			}

			.list_b_watchBox {
				width: calc(100% - 40rpx);
				background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%);
				padding: 8rpx 20rpx;
				position: absolute;
				bottom: 0;
				left: 0;

				.list_b_watch {
					background: #00000080;
					color: $video-fontColor;
					padding: 0 16rpx;
					height: 42rpx;
					border-radius: 24rpx;
					font-size: 24rpx;

					.eye {
						margin-right: 4rpx;
					}

				}

				.list_b_time {
					color: $video-fontColor;
					font-size: 24rpx;
				}
			}

		}

		.list_b_txtBox {
			.list_b_name {
				white-space: nowrap;
				/* 不换行 */
				overflow: hidden;
				/* 超出隐藏 */
				text-overflow: ellipsis;
				width: 100%;
				color: $video-fontColor;
				font-size: 24rpx;
				// line-height: 34rpx;
			}

			.list_b_txt {
				font-size: 22rpx;
				color: $video-fontColor !important;
				// line-height: 30rpx;
				display: inline-block;
				margin-right: 8rpx;
			}
		}
	}

	.list_b_txtBox {
		.list_b_name {
			white-space: nowrap;
			/* 不换行 */
			overflow: hidden;
			/* 超出隐藏 */
			text-overflow: ellipsis;
			width: 100%;
			color: $video-fontColor;
			font-size: 24rpx;
			// line-height: 34rpx;
		}

		.list_b_txt {
			font-size: 22rpx;
			color: #999999 !important;
			// line-height: 30rpx;
			display: inline-block;
			margin-right: 8rpx;
		}
	}

	.noMessage {
		text-align: center;
		color: #333;
		font-size: 24rpx;
	}
</style>