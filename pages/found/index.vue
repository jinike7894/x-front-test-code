<template>
	<view class="page">
		<!-- logo -->
		<view class="header">
			<headerPage :type="2" ></headerPage>
		</view>
		<topgg :margin="2"></topgg>
		<view class="found flex_justifycenter">发现</view>
		<view class="sr_nav gird3 page_zy">
			<view class="flex_justifycenter" @click="goNav(0)"
				:class="index==0?'text_600 sr_nav_li_a':'sr_nav_li  font_400 font_000'">专题</view>
			<view class="flex_justifycenter" @click="goNav(1)"
				:class="index==1?'text_600 sr_nav_li_a':'sr_nav_li font_400 font_000'">女优列表</view>
			<view class="flex_justifycenter" @click="goNav(2)"
				:class="index==2?'text_600 sr_nav_li_a':'sr_nav_li font_400 font_000'">视频分类</view>
			<!-- <view class=" sr_nav_li flex_justifycenter" @click="goNav(3)"
				:class="index==3?'text_600  font_fff bg_color':'font_400 font_000'">短片分类</view> -->
			<!-- 	<view class=" sr_nav_li flex_justifycenter" @click="goNav(3)"
				:class="index==3?'text_600  font_fff bg_color':'font_400 font_000'">自制列表</view> -->
		</view>

		<!-- 专题 -->
		<view class="sr_zt page_pd" v-if="index==0">
			<view class="sr_ztLi" v-for="(itema,indexa) in zoneList" :key="indexa"
				@click="goZtdetail(itema.id,itema.title)">
				<view class="sr_ztLiimgBox">
					<image :src="itema.imgs" class="sr_ztLiimg sr_ztLiimg_bg"></image>
					<view class="sr_ztnum flex_justifycenter">
						<u-icon name="play-circle-fill" color="#FFFFFF" size="22"></u-icon>
						<view class="sr_num text_600 ">{{itema.video_count}}</view>
					</view>
				</view>
				<view class="sr_ztTxt font_000 text_600 ">
					{{itema.title}}
				</view>
			</view>
			<bottomVue></bottomVue>
		</view>
		<!-- 女优专列 -->
		<view class="sr_content" v-if="index==1">
			<view class="sr_yyList gird3 page_pd">
				<view class="sr_yyli" v-for="(itemb,indexb) in actressList" :key="indexb"
					@click.stop="goZtdetail(itemb.id,itemb.name)">
					<view class="sr_yyli_imgBox">
						<u-lazy-load :image="itemb.imgs" class="sr_yyli_tx list_b_img_bgs" />
						<!-- <image :src="itemb.imgs" class="sr_yyli_tx sr_yyli_tx_bg"></image> -->
						<image src="/static/common/fav.png" class="sr_yyli_fav" v-if="itemb.is_collect==1"
							@click.stop="getdelActressCollect(itemb.id,indexb)"></image>
						<image src="/static/common/addLike.png" class="sr_yyli_fav" v-else
							@click.stop="getaddActressCollect(itemb.id,indexb)"></image>
					</view>
					<view class="sr_yyli_name text_600 ">{{itemb.name}}</view>
				</view>
			</view>
			<bottomVue></bottomVue>
			<view style="width:100%;height: 100rpx;"></view>
		</view>
		<!-- 长片 -->
		<view class="sr_content" v-if="index==2">
			<view class="sr_yyList gird3 page_pd">
				<view class="sr_yyli " v-for="(itemc,indexc) in longvideoList" :key="indexc"
					@click.stop="goZtdetail(itemc.id,itemc.title)">
					<image :src="itemc.imgs" class="sr_cpli_img sr_cpli_img_bg"></image>
					<view class="sr_yyli_name text_600 ">{{itemc.title}}</view>
				</view>
			</view>
			<bottomVue></bottomVue>
			<view style="width:100%;height: 100rpx;"></view>
		</view>
		<!-- 短片 -->
		<!-- <view class="sr_content" v-if="index==3">
			<view class="sr_yyList gird2 page_pd">
				<view class="sr_yyli " v-for="(itemd,indexd) in shortvideoList" :key="indexd">
					<image :src="itemd.imgs" class="sr_dpli_img sr_dpli_img_bg"></image>
					<view class="sr_yyli_name text_600 ">{{itemd.title}}</view>
				</view>
			</view>
		</view> -->
		<!-- 自制 -->
		<view class="sr_content" v-if="index==3">
			<view class="sr_zzli" v-for="(item,index) in zzList" :key="index">
				<view class="sr_zzli_title  flex_center text_600 page_pd">
					<view class="title_dot bg_color"></view>
					{{item.cate_name}}
				</view>
				<view class="sr_yyList gird3 page_zy" v-if="item.isShow==true">
					<view class="sr_yyli " v-for="(itema,indexa) in item.data.slice(0,2)" :key="indexa"
						@click.stop="goZtdetail(itema.id,itema.name)">
						<image :src="itema.imgs" class="sr_zzli_img"></image>
						<view class="sr_yyli_name text_600 ">{{itema.name}}</view>
					</view>
				</view>
				<view class="sr_yyList gird3 page_zy" v-else>
					<view class="sr_yyli " v-for="(itema,indexa) in item.data" :key="indexa"
						@click.stop="goZtdetail(itema.id,itema.name)">
						<image :src="itema.imgs" class="sr_zzli_img"></image>
						<view class="sr_yyli_name text_600 ">{{itema.name}}</view>
					</view>
				</view>
				<view v-if="item.data.length>3">
					<view class="sr_zzMore flex_justifycenter page_sx" v-if="item.isShow==true"
						@click="goIsshow(index)">
						展开 <u-icon name="arrow-down" color="#AAAAAA" size="18" class="sr_zzMore_down"></u-icon>
					</view>
					<view class="sr_zzMore flex_justifycenter page_sx" v-else @click="goIsshow(index)">
						收起 <u-icon name="arrow-up" color="#AAAAAA" size="18" class="sr_zzMore_down"></u-icon>
					</view>
				</view>

			</view>
            
		</view>
	</view>
	<popup :show="popupShow" :type="4" :title="popupTitle" @closePopup="closePop()" @sendData="goSend()"
	style="position: relative;z-index: 999999999999;"></popup>
	<!-- <tabbar :pageNum="2"></tabbar> -->
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true"  v-if="ehShow" />
	<!-- <qdyPage></qdyPage> -->
	<popup :imgshow="wlShow" :key="wlShow" :type="val" @closePopup="closePops()"></popup>
	<!-- <zqyxList v-if="floatShow"  @closeFloat="closeFloat"></zqyxList> -->
	<xzZj :close="isClose" v-if="isClose" @openPopup="openPopup"></xzZj>
	<popup :imgshow="zpmTcShow" :key="zpmTcShow" :type="10" @closePopup="closePops()"></popup>
</template>

<script>
	import xzZj from '@/component/xzZj.vue'
	import topgg from '../../component/topgg.vue';
	import { setWithExpiry, getWithExpiry } from '@/utils/storage.js'
	import headerPage from '../../component/header.vue';
	import bottomVue from '@/component/bottom.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import {initPage} from '@/utils/pageDepth.js' 
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import logoTitle from '../../component/logoTitle.vue';
	import popup from '../../component/popup.vue';
	import qdyPage from '../../component/qdyPage.vue';
	import {
		zoneList,
		actressList,
		delActressCollect,
		addActressCollect,
		longCateList,
		shortCateList,
		video_media
	} from '/utils/api.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import tabbar from '../../component/tabbar.vue';
	export default {
		name: 'FoundIndex', // 必须设置
		components: {
			zqyxList,
			tabbar,
			popup,
			logoTitle,
			qdyPage,
			popupGg,
			easyHover,
			bottomVue,
			headerPage,
			topgg,
			xzZj
		},
		data() {
			return {
				floatShow:false,
				ehShow:false,
				// 选中的nav
				index: 0,
				// 专题列表
				zoneList: [],
				// 女优列表
				actressList: [],
				// 长片列表
				longvideoList: [],
				// 短片列表
				shortvideoList: [],
				// 自制列表
				zzList: [],
				// 反馈意见
				popupShow: false,
				// 弹窗名字
				popupTitle: '永久域名',
				popupShowgg:false,
				wlShow: false,
				val: 8,
				isClose:true,
				zpmTcShow: false,
			}
		},
		onLoad() {
			initPage()
			this.getzoneList()
		},
		onShow() {
			this.isClose=getApp().globalData.istjzpmShow
			this.floatShow=JSON.parse(sessionStorage.getItem('floatShow'))
			this.wlShow=JSON.parse(sessionStorage.getItem('wlShow'));
			this.ehShow=true
			if (sessionStorage.getItem('pageSwitchCount') > 4 ) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg =true
			}
				getApp().$countPageSwitch();
				if (getWithExpiry('pageSwitchCount') > 4 || getWithExpiry('pageSwitchCount') == 'NaN' || getWithExpiry(
						'pageSwitchCount') == null) {
					setWithExpiry('pageSwitchCount', 0)
					this.popupShowgg = true
				}
			getInstall()
		},
		onHide(){
			this.ehShow=false
		},
		methods: {
			openPopup() {
				this.zpmTcShow = true
			},
			closeFloat(){
				this.floatShow=false
			},
			// 关闭
			closePops() {
				this.wlShow = false
				this.zpmTcShow = false
			},
			handleBeforeUnload(event) {
				event.preventDefault();
				event.returnValue = ''; // 浏览器会显示默认提示
			},
			// 永久域名
			goPopup() {
				this.popupShow = true
			},
			// 关闭
			closePop() {
				this.popupShow = false
			},
			closegg(){
				this.popupShowgg = false
			},
			// 弹窗关闭
			goSend(data) {
				this.popupShow = false
			},
			goIsshow(index) {
				this.zzList[index].isShow = !this.zzList[index].isShow
			},
			encodeBase64(str) {
			  const bytes = new TextEncoder().encode(str)
			  const binary = Array.from(bytes).map(b => String.fromCharCode(b)).join('')
			  return btoa(binary)
			},
			goZtdetail(id, title) {
				const encodedTitle = encodeURIComponent(this.encodeBase64(title)) // Base64 编码并进行 URL 编码
				uni.navigateTo({
					url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=' + this.index
				});
			},
			goNav(idx) {
				this.index = idx
				if (idx == 1) {
					this.getactressList()
				} else if (idx == 2) {
					this.getlongCateList()
				} else if (idx == 3) {
					this.getzzList()
				}
			},
			// 专题
			async getzoneList() {
				try {
					const params = {};
					const data = await zoneList(params);
					this.zoneList = data.data
					for (const item of this.zoneList) {
						try {
							const {
								url
							} = await decryptImage(item.img_url);
							item.imgs = url; // 更新图片 URL
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 女友列表actressList
			async getactressList() {
				try {
					const params = {};
					const data = await actressList(params);
					this.actressList = data.data
					for (const item of this.actressList) {
						try {
							const {
								url
							} = await decryptImage(item.img);
							item.imgs = url; // 更新图片 URL
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 收藏女优
			async getaddActressCollect(id, index) {
				this.actressList[index].is_collect = 1
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						actress_id: id,
					};
					const data = await addActressCollect(params);
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 取消收藏女友
			async getdelActressCollect(id, index) {
				this.actressList[index].is_collect = 0
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						actress_id: id,
					};
					const data = await delActressCollect(params);
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 长片列表
			async getlongCateList() {
				try {
					const params = {};
					const data = await longCateList(params);
					this.longvideoList = data.data
					for (const item of this.longvideoList) {
						try {
							const {
								url
							} = await decryptImage(item.img);
							item.imgs = url; // 更新图片 URL
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			//自制
			async getzzList() {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
					};
					const data = await video_media(params);
					this.zzList = data.data
					for (const itema of this.zzList) {
						if (itema.data.length > 3) {
							itema.isShow = true
						}
						for (const item of itema.data) {
							try {
								const {
									url
								} = await decryptImage(item.img);
								item.imgs = url; // 更新图片 URL
							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					}

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.page {

		.header {
			position: fixed;
			top: 0;
			width: 100%;
			background: $color-bg;
			z-index: 999999;

			.av-title {
				.av_logo {
					width: 188rpx;
					height: 56rpx;
				}

				.av_title_right {
					gap: 16rpx;

					.av_title_btn {
						font-size: 26rpx;
						border-radius: 60rpx;
						padding: 8rpx 16rpx;

						.av_title_img {
							width: 32rpx;
							height: 32rpx;
						}
					}
				}
			}

			

		}
		.found{
			margin: 64rpx 0;
			width: 100%;
			height: 80rpx;
			color: #FFFFFF;
			background: #FC2067;
		}
		.sr_nav {
			margin-top: 10rpx;
			max-width: 500px;
			background: $color-bg;
		
			.sr_nav_li {
				font-size: 24rpx;
				border-radius: 10rpx;
				height: 64rpx;
				border: 1px solid $found-btnborder;
				background: $found-btnbg;
			}
			.sr_nav_li_a{
				font-size: 24rpx;
				border-radius: 10rpx;
				height: 64rpx;
				border: 1px solid $found-btnborder;
				background: $found-btnbg-a;
				color: $font-allWhit;
			}
		}

		.sr_zt {
			height: calc(100vh - 100rpx);
			margin-bottom: 200rpx;

			.sr_ztLi {
				margin-top: 16rpx;

				.sr_ztLiimgBox {
					width: 100%;
					height: 330rpx;
					border-radius: 8rpx;
					position: relative;

					.sr_ztLiimg {
						width: 100%;
						height: 100%;
						border-radius: 8rpx;
					}

					.sr_ztLiimg_bg {
						background: $color-bg;
						background-image: $imgh-bg;
						background-size: 100%;
						background-position: top left;
						background-repeat: round;
					}

					.sr_ztnum {
						position: absolute;
						bottom: 0;
						right: 0;
						width: 200rpx;
						height: 60rpx;
						background-color: $u-primary;
						border-radius: 80rpx 0 8rpx 0;

						.sr_num {
							font-size: 32rpx;
							margin-left: 8rpx;
							color: $font-allWhit;
						}
					}
				}

				.sr_ztTxt {
					font-size: 26rpx;

				}
			}
		}

		.sr_content {
			margin-top: 40rpx;
			height: calc(100vh - 100rpx);
			margin-bottom: 100rpx;

			.sr_zzli {
				.sr_zzli_title {
					.title_dot {
						width: 6rpx;
						height: 30rpx;
						border-radius: 4rpx;
						margin-right: 16rpx;
					}
				}
			}

			.sr_yyList {
				.sr_yyli {
					.sr_yyli_imgBox {
						width: 218rpx;
						height: 218rpx;
						position: relative;
						overflow: hidden;

						.sr_yyli_tx {
							width: auto !important;
							height: 100%;
							/* 高度自动按比例缩放 */
							object-fit: cover;
							border-radius: 50% !important;
							display: block;
						}

						.sr_yyli_tx_bg {
							background: $color-bg;
							background-image: $imgs-bg;
							background-size: 100%;
							background-position: top left;
							background-repeat: round;
						}

						.sr_yyli_fav {
							width: 48rpx;
							height: 48rpx;
							border-radius: 96rpx;
							position: absolute;
							right: 0;
							top: 0;
						}
					}

					.sr_yyli_name {
						font-size: 26rpx;
						text-align: center;
						color: $found-nvname;
					}

					.sr_cpli_img {
						width: 100%;
						height: auto;
						border-radius: 8rpx;
						object-fit: cover;
						aspect-ratio: 109/ 156;
					}

					.sr_cpli_img_bg {
						background: $color-bg;
						background-image: $imgh-bg;
						background-size: 100%;
						background-position: top left;
						background-repeat: round;
					}

					.sr_dpli_img {
						width: 100%;
						height: 186rpx;
						border-radius: 8rpx;
					}

					.sr_dpli_img_bg {
						background: #fff;
						background-image: url('/static/common/bg_h.png');
						background-size: 100%;
						background-position: top left;
						background-repeat: round;
					}

					.sr_zzli_img {
						width: 218rpx;
						height: 218rpx;
						border-radius: 218rpx;
					}

				}
			}

			.sr_zzMore {
				width: 100%;
				color: #aaa;

				.sr_zzMore_down {
					margin-left: 4rpx;
				}
			}
		}

	}
</style>