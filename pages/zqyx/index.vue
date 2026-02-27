<template>
	<view class="page content">
		<view class="zqyxTitle flex_justifycenter text_600">赚钱游戏</view>
		<view class="container page_zy">
			<u-swiper :list="bannerlist" circular :autoplay="true" :height="120" :radius="10" @change="onChange"
				class="bannerBox">
				<template #default="{ item, index }">
					<view @click="goUrl(item.androidurl,item.id)">
						<image :src="item.imgs" class="list_b_img_bgh bannerImg" mode="widthFix" />
					</view>
				</template>
			</u-swiper>
		</view>
		<!-- 官方推荐 -->
		<view class="gftj page_pd text_600 flex_center">
			<view class="jx"></view>
			官方推荐 <zqList :type="1"></zqList>
		</view>
		<jggLists :id="140"></jggLists>
		<view class="gftj page_pd text_600 flex_center" v-if="hfList.length>0">
			<view class="jx"></view>
			最新活动 <zqList :type="1"></zqList>
		</view>
		<view class="zxhd page_pd">
			<view class="zxhd_list" v-for="(item,index) in hfList" :key="index" @click="goUrl(item.androidurl,item.id)">
				<view class="page_pd flex_between" v-if="index % 3 === 0">
					<view class="zxhd_zs text_600 font_000">🔥🔥🔥充值1000到账2000</view>
					<view class="zxhd_fx text_600 font_FC2067">充值返现100%</view>
				</view>
				<view class="page_pd flex_between" v-if="index % 3 === 1">
					<view class="zxhd_zs text_600 font_000">🔥🔥🔥提高中奖几率</view>
					<view class="zxhd_fx text_600 font_FC2067">100%中奖</view>
				</view>
				<view class="page_pd flex_between" v-if="index % 3 === 2">
					<view class="zxhd_zs text_600 font_000">🔥🔥🔥消费500返现500</view>
					<view class="zxhd_fx text_600 font_FC2067">消费返现100%</view>
				</view>
				<image :src="item.imgs" class="zxhdImg list_b_img_bgh"></image>
			</view>

		</view>
		<view class="gftj page_pd text_600 flex_center" v-if="rmyxList.length>0">
			<view class="jx"></view>
			热门游戏 <zqList :type="1"></zqList>
		</view>
		<view class="rmyx gird2 page_zy">
			<view class="rmtjList" v-for="(item,index) in rmyxList" :key="index"
				@click="goUrl(item.androidurl,item.id)">
				<image :src="item.imgs" class="rmtjImg ist_b_img_bgh"></image>
				<view class="txtBox page_zy flex_between">
					<view class="name text_600">{{item.name}}</view>
					<view class="people text_400">{{item.downnum}}人在玩</view>
				</view>
			</view>
		</view>

		<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
		<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
		<bottomVue></bottomVue>
		<xzZj :close="isClose" v-if="isClose" @openPopup="openPopup"></xzZj>
		<popup :imgshow="zpmTcShow" :key="zpmTcShow" :type="10" @closePopup="closePops()"></popup>
		<view style="width:100%;height: 100rpx;"></view>
	</view>
</template>

<script>
	import xzZj from '@/component/xzZj.vue'
	import {
		setWithExpiry,
		getWithExpiry
	} from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import zqList from '@/component/zqList.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import jggLists from '@/component/jggList.vue';
	import zqyxList from '@/component/zqyxList.vue'
	import popup from '@/component/popup.vue';
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		products
	} from '/utils/api.js';
	export default {
		components: {
			zqyxList,
			jggLists,
			popupGg,
			zqList,
			bottomVue,
			xzZj,
			popup
		},
		data() {
			return {
				floatShow: false,
				// 轮播图
				bannerlist: [],
				currentSwiper: 0,
				rmyxList: [],
				hfList: [],
				popupShowgg: false,
				isClose:true,
				zpmTcShow: false,

			}
		},
		onShow() {
			this.isClose=getApp().globalData.istjzpmShow
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
			getApp().$countPageSwitch();
			if (getWithExpiry('pageSwitchCount') > 4) {
				setWithExpiry('pageSwitchCount', 0)
				this.popupShowgg = true
			}
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
		},
		onLoad() {
			// 轮播图 141
			this.getproducts(141)
			// 142 [新]bc专栏-热门游戏
			this.getproducts(142)
			// 143[新]bc专栏-横幅广告
			this.getproducts(143)
		},
		methods: {
			closePops() {
				this.zpmTcShow = false
			},
			openPopup() {
				this.zpmTcShow = true
			},
			closegg() {
				this.popupShowgg = false
			},
			// 跳转
			goUrl(url, id) {
				window.open(url)
				getroiClick(id)
			},
			closeFloat() {
				this.floatShow = false
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 141) {
						// 轮播图
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.bannerlist = data.data.list
						for (const itema of this.bannerlist) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					} else if (val == 143) {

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
					} else if (val == 142) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.rmyxList = data.data.list
						for (const itema of this.rmyxList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					}

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			onChange(e) {
				this.currentSwiper = e.current;
			},
		}
	}
</script>

<style lang="scss" scoped>
	.page {
		.zqyxTitle {
			width: 100%;
			background: $color-bg;
			height: 100rpx;
			line-height: 100rpx;
			font-size: 36rpx;
			color: $font-black;
			position: fixed;
			top: 0;
			z-index: 999;
		}

		.container {
			.bannerBox {
				background: $color-bg !important;
				width: 100%;
				aspect-ratio: 375 / 118;
				border-radius: 20rpx;
				object-fit: cover;
				height: 220rpx !important;

				.bannerImg {
					width: 100% !important;
					height: 220rpx !important;
					object-fit: cover;
					aspect-ratio: 375 / 118 !important;

				}

				.bannerImg ::v-deep img {
					width: 100% !important;
					height: 220rpx !important;
					aspect-ratio: 375 / 118 !important;
					object-fit: cover !important;
				}
			}
		}

		.gftj {
			color: $title-fontColor;
			font-size: 24rpx;

			.jx {
				width: 6rpx;
				height: 30rpx;
				border-radius: 4rpx;
				background: #FC2067;
				margin-right: 12rpx;
			}
		}

		.zxhd {
			.zxhd_list {
				margin-bottom: 12rpx;
				border-radius: 20rpx;
				border: 2rpx solid $zqyx-border;
				background: $zqyx-bgColor;

				.zxhd_zs {
					font-size: 28rpx;
				}

				.zxhd_fx {
					font-size: 28rpx;
				}

				.zxhdImg {
					width: 100% !important;
					height: 220rpx !important;
					border-radius: 20rpx;
					aspect-ratio: 351/110 !important;
					object-fit: cover;
				}
			}
		}

		.rmyx {
			margin-bottom: 100rpx;

			.rmtjList {
				width: 100%;
				height: 248rpx;
				align-self: stretch;
				aspect-ratio: 43/31 !important;
				position: relative;

				.rmtjImg {
					border-radius: 20rpx;
					width: 100%;
					height: 248rpx;
					align-self: stretch;
					aspect-ratio: 43/31 !important;
				}

				.txtBox {
					width: calc(100% - 32rpx);
					position: absolute;
					bottom: 10rpx;

					.name {
						color: #FFF;
						font-size: 28rpx;
					}

					.people {
						color: #FFF;
						font-size: 20rpx;
					}
				}
			}
		}
	}
</style>