<template>
	<view class="page content">
		<titleNav :title="name" :isVideo="true"></titleNav>
		<scroll-view scroll-y="true" @scroll="handleScroll" style="height: 100vh;" @scrolltolower="handleReachBottom">
			<jggList></jggList>
			<!-- 横幅广告 -->
			<view class="an_hfgg page_pd list_b_img_bgh" v-for="(item,index) in jggList.slice(0,1)" :key="index"
				@click="goUrl(item.androidurl,item.id)">
				<image :src="item.imgs" class="an_hfggImg"></image>
			</view>
			<!-- 吃瓜 -->
			<view class="cgContent">
				<view class="cgTitle">{{cgList.title}}</view>
				<view class="timeBox" style="margin-top: 24rpx;">
					<view class="time_left" style="padding: 4rpx 0rpx;">时间</view>
					<view class="time_right">
						<view>{{cgList.update_time}}</view>
						<view class="time_hr"></view>
					</view>
				</view>
				<view class="timeBox">
					<view class="time_left" style="padding: 8rpx 0rpx;">标签</view>
					<view class="time_right ">
						<view class="lableLi flex_center lable_li_539F20" @click="goZtdetail(item.id,item.title)"
							v-for="(item,index) in tagList" :key="index">{{item.title}}</view>
						<view class="time_hr"></view>
					</view>
				</view>

				<view v-for="(item,index) in cgList.content" :key="index">
					<view class="cgText" v-if="item.type=='txt'">
						{{item.content}}
					</view>
					<image v-if="item.type=='img'" class="list_b_img_bgs cgImg" mode="widthFix" :src="item.imgs">
					</image>
					<view class="cg_video" v-if="item.type=='video'">
						<cgVideo :index="index" :url="item.content"></cgVideo>
					</view>
				</view>


			</view>
			<cgList :isMore="true" :superBig="true" :titleShow="true" :title="listName" :list="relatedList" />
			<view class="noText" v-if="this.page==this.last_page||this.page > this.last_page">没有更多了哦~</view>
		</scroll-view>
	</view>
	<popup :show="popupShow" :type="type" :title="popupTitle" :isType="3" :contentId="comicContent.id"
		@closePopup="closePop()"></popup>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true" />
	<tabbar :pageNum="0"></tabbar>
	<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
</template>

<script>
	import {
		setWithExpiry,
		getWithExpiry
	} from '@/utils/storage.js'
	import zqyxList from '@/component/zqyxList.vue'
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import CryptoJS from "crypto-js";
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		baseURL,
	} from "@/utils/http.js";
	import cgVideo from '@/component/cgVideo.vue'
	import {
		info,
		products,
		clickRecord,
		cgdetail
	} from '/utils/api.js';
	import tabbar from '../../component/tabbar.vue';
	import titleNav from '../../component/titleNav.vue';
	import jggList from '../../component/jggList.vue';
	import cgList from '../../component/cgList.vue';
	import popup from '../../component/popup.vue';
	export default {
		components: {
			zqyxList,
			tabbar,
			titleNav,
			jggList,
			popup,
			cgList,
			cgVideo,
			popupGg,
			easyHover,
		},
		data() {
			return {
				floatShow: false,
				popupShow: false,
				popupTitle: '提示',
				name: '',
				listName: '猜你喜欢',
				comicContent: {},
				// 是漫画 1 小说2
				isLable: 1,
				type: 3,
				urlShare: '',
				hostUrl: '',
				jggList: [],
				relatedList: [],
				page: 1,
				isId: 0,
				cgList: {},
				tagList: [],
				last_page: 100,
				hfList: [],
				popupShowgg: false,
			}
		},
		onLoad(options) {
			this.urlShare = window.location.hostname
			this.isId = options.id
			this.name = '黑料吃瓜'
			this.getproducts(14)
		},
		onShow() {
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
			getApp().$countPageSwitch();
			if (getWithExpiry('pageSwitchCount') > 4) {
				setWithExpiry('pageSwitchCount', 0)
				this.popupShowgg = true
			}
			getInstall()
		},
		methods: {
			closeFloat() {
				this.floatShow = false
			},
			closegg() {
				this.popupShowgg = false
			},
			handleScroll() {

			},
			encodeBase64(str) {
				const bytes = new TextEncoder().encode(str)
				const binary = Array.from(bytes).map(b => String.fromCharCode(b)).join('')
				return btoa(binary)
			},
			goZtdetail(id, title) {
				const encodedTitle = encodeURIComponent(this.encodeBase64(title))
				uni.navigateTo({
					url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=4'
				});
			},
			handleReachBottom() {
				if (this.pageShow != 0) {
					if (this.page < this.last_page || this.page == this.last_page) {
						this.page++
						this.getcgDetail(this.isId)
					}

					// this.getVideo(this.videoId)
				}
			},
			// 跳转
			goUrl(url, id) {
				this.goClick(id)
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
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 14) {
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
						this.getcgDetail(this.isId)
					}
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 关闭
			closePop() {
				this.popupShow = false
			},
			goRead() {
				uni.navigateTo({
					url: '/pages/common/read?id=' + this.comicContent.id + '&isLable=' + this.isLable
				});
			},
			// 获取漫画详情
			async getcgDetail(id) {
				try {
					const params = {
						id: id,
						page: this.page,
					};
					const data = await cgdetail(params);
					if (this.page == 1) {
						this.cgList = data.data.chigua
						this.tagList = data.data.tagList
						const hfList = this.hfList;
						const originalList = data.data.relatedList.data;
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

						data.data.relatedList.data = result;
						this.relatedList = data.data.relatedList.data
						this.last_page = data.data.relatedList.last_page
						for (const item of this.cgList.content) {
							if (item.type == 'img') {
								try {
									const {
										url
									} = await decryptImage(item.content);
									item.imgs = url; // 更新图片 URL
								} catch (decryptError) {
									console.error("图片解密失败:", decryptError);
								}
							}
						}
					} else {
						const hfList = this.hfList;
						const originalList = data.data.relatedList.data;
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

						data.data.relatedList.data = result;
						this.relatedList = data.data.relatedList.data
					}

				} catch (error) {
					console.error('请求失败:', error);
				}
			},

		}
	}
</script>
<style lang="scss" scoped>
	.page {
		.comic_coverBox {
			margin-top: 24rpx;
			position: relative;

			.topBg {
				background: linear-gradient(180deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%);
				width: 100%;
				height: 180rpx;
				position: absolute;
				top: 0;

			}

			.bottomBg {
				background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.6) 32.56%);
				width: 100%;
				height: 520rpx;
				position: absolute;
				bottom: 10rpx;
			}

			.comicCover {
				width: 100%;
				height: 1020rpx;
			}

			.comicCover_bg {
				background: #fff;
				background-image: url('/static/common/bg_h.png');
				background-size: 100%;
				background-position: top left;
				background-repeat: round;
			}

			.comic_b {
				position: absolute;
				bottom: 0;
				width: 100%;

				.comic_nameBox {
					.comic_name {
						font-size: 36rpx;
					}

					.comic_time {
						font-size: 24rpx;
					}
				}

				.comic_content {
					background: #fff;
					border-top-left-radius: 20rpx;
					border-top-right-radius: 20rpx;

					.an_box {
						padding: 16rpx 0 24rpx 0;

						.an_hr {
							width: 2rpx;
							height: 48rpx;
							background: #00000014;
						}

						.collect {
							width: 33%;
							font-size: 24rpx;

							.icon {
								width: 40rpx;
								height: 40rpx;
							}

							.icon_mg {
								margin-right: 8rpx;
							}
						}
					}

					.openRead {
						.openReadBtn {
							width: 100%;
							height: 100rpx;
							background: $u-primary;
							border-radius: 100rpx;
							line-height: 100rpx;
							text-align: center;
							font-size: 40rpx;
						}

						.bookMessage {
							padding-top: 24rpx;

							.bookMessage_li {
								margin-right: 16rpx;

								.bookMessage_title {
									width: 88rpx;
									height: 48rpx;
									border-top-left-radius: 5px;
									border-bottom-left-radius: 5px;
									background: #FFDDE8;
									text-align: center;
									line-height: 48rpx;
									font-size: 24rpx;
									color: #00000099;
								}

								.bookMessage_txt {
									height: 48rpx;
									border-top-right-radius: 5px;
									border-bottom-right-radius: 5px;
									padding: 0 10px;
									text-align: center;
									line-height: 48rpx;
									font-size: 24rpx;
									background: $u-primary;
								}
							}
						}
					}

					.an_lableBox {
						.an_lableLi {
							align-items: flex-start;
							padding-top: 32rpx;

							.an_lableLi_Name {
								width: 60rpx;
								color: #999999;
								font-size: 24rpx;
								margin-right: 20rpx;
							}

							.an_lableLi_content {
								font-size: 28rpx;
								color: #666666;
								// padding-bottom: 32rpx;
								width: calc(100% - 60rpx);

								.lable_li {
									height: 42rpx;
									color: #539F20;
									font-size: 24rpx;
									border-radius: 30rpx;

								}

								.lable_li_539F20 {
									color: #539F20;
									border: 2rpx solid #539F20;
								}

								.lable_li_0D9CD5 {
									color: #0D9CD5;
									border: 2rpx solid #0D9CD5;
								}
							}

							.an_lableLi_border {
								border-bottom: 2rpx solid #F6F6F6;
							}

							.an_lableLi_ct {
								padding: 4rpx 14rpx;
								flex-wrap: wrap;
								gap: 8rpx;
							}
						}

					}
				}
			}


		}

		.an_hfgg {
			aspect-ratio: 351 / 82;
			margin-top: 24rpx;

			.an_hfggImg {
				width: 100%;
				height: 100%;
			}
		}

		.noText {
			line-height: 100rpx;
			font-family: PingFang SC;
			font-weight: 400;
			font-style: Regular;
			font-size: 28rpx;
			width: 100%;
			color: #999;
			text-align: center;
		}

		.cgContent {
			padding: 24rpx;

			.cgTitle {
				font-family: PingFang SC;
				font-weight: 600;
				font-style: Semibold;
				font-size: 36rpx;
				leading-trim: NONE;
				line-height: 100%;
				letter-spacing: 0%;
				vertical-align: bottom;
				color: $zz-font;

			}

			.timeBox {
				display: flex;
				padding: 28rpx 0;

				.time_left {
					font-family: PingFang SC;
					font-weight: 400;
					font-style: Regular;
					font-size: 28rpx;
					leading-trim: NONE;
					line-height: 100%;
					letter-spacing: 0%;
					color: #999999;
					margin-right: 20rpx;
				}

				.time_right {
					display: flex;
					flex-wrap: wrap;
					gap: 8rpx;
					font-family: PingFang SC;
					font-weight: 600;
					font-style: Semibold;
					font-size: 28rpx;
					leading-trim: NONE;
					line-height: 100%;
					letter-spacing: 0%;
					color: #666666;
					width: 80%;

					.lableLi {
						height: 42rpx;
						color: #539F20;
						font-size: 24rpx;
						border-radius: 30rpx;
					}

					.lable_li_539F20 {
						color: #539F20;
						border: 2rpx solid #539F20;
						padding: 4rpx 14rpx;
					}

					.time_hr {
						margin-top: 32rpx;
						width: 100%;
						height: 2rpx;
						background: #F6F6F6;
					}
				}
			}


			.cgText {
				font-family: PingFang SC;
				font-weight: 400;
				font-style: Regular;
				font-size: 28rpx;
				margin: 24rpx 0;
				color: $font-black;
			}

			.cgImg {
				width: 100%;
			}
		}

		.an_videoName {
			font-size: 36rpx;
		}

	}
</style>