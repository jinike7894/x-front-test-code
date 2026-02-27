<template>
	<view class="page">
		<titleNav :title="name"></titleNav>
		<view>
			<view class="sr_nav gird4 page_zy">
				<view class=" sr_nav_li flex_justifycenter" @click="goNav(5)"
					:class="index==5?'text_600  font_fff bg_color':'font_400 font_000'">女优</view>
				<view class=" sr_nav_li flex_justifycenter" @click="goNav(1)"
					:class="index==1?'text_600  font_fff bg_color':'font_400 font_000'">视频</view>
				<view class=" sr_nav_li flex_justifycenter" @click="goNav(3)"
					:class="index==3?'text_600  font_fff bg_color':'font_400 font_000'">小说</view>
				<view class=" sr_nav_li flex_justifycenter" @click="goNav(4)"
					:class="index==4?'text_600  font_fff bg_color':'font_400 font_000'">漫画</view>
			</view>
		</view>
		<!-- 演员列表 -->
		<scroll-view :scroll-y="true" class="ztList" @scrolltolower="onReachBottom">
			<view class="sr_content" v-if="index==5">
				<image src="/static/common/noMessageS.png" class="noMessage" v-if="list.length==0"></image>
				<view class="sr_yyList gird3 page_pd" v-else>
					<view class="sr_yyli " v-for="(item,index) in list" :key="index">
						<view class="sr_yyli_imgBox" @click.stop="goZtdetail(item.id,item.name)">

							<!-- <u-lazy-load v-if="item.imgs" :image="item.imgs" class="sr_yyli_tx list_b_img_bgs" /> -->
							<image :src="item.imgs" class="sr_yyli_tx list_b_img_bgs"></image>

							<image src="/static/common/fav.png" class="sr_yyli_fav" v-if="item.is_collect==1"
								@click.stop="getdelActressCollect(item.id,index)"></image>
							<image src="/static/common/addLike.png" class="sr_yyli_fav" v-else
								@click.stop="getaddActressCollect(item.id,index)"></image>

						</view>
						<view class="sr_yyli_name text_600 ">{{item.name}}</view>
					</view>
				</view>
				<view class="cnxhList" v-if="list.length==0">
					<view class="list_title flex_center text_600  page_zy">
						<view class="title_dot bg_color"></view>
						猜你喜欢
						<zqList :type="1"></zqList>
					</view>
					<view class="sr_yyList gird3 page_pd">
						<view class="sr_yyli " v-for="(item,index) in actorCollectList" :key="index">
							<view class="sr_yyli_imgBox" @click.stop="goZtdetail(item.id,item.name)">
								<image :src="item.imgs" class="sr_yyli_tx list_b_img_bgs"></image>

								<image src="/static/common/fav.png" class="sr_yyli_fav" v-if="item.is_collect==1"
									@click.stop="getdelActressCollect(item.id,index)"></image>
								<image src="/static/common/addLike.png" class="sr_yyli_fav" v-else
									@click.stop="getaddActressCollect(item.id,index)"></image>

							</view>
							<view class="sr_yyli_name text_600 ">{{item.name}}</view>
						</view>
					</view>
				</view>
				<view class="gao"></view>
			</view>
			<!-- 长片列表 -->
			<view class="sr_content" v-if="index==1">
				<image src="/static/common/noMessageS.png" class="noMessage" v-if="list.length==0"></image>
				<avList :isMore="true" :smallShow="true" :list="list" v-else></avList>
				<avList :isMore="true" :titleShow="true" :title="title" :smallShow="true" :list="videoCollectList"
					v-if="list.length==0"></avList>
				<view class="gao"></view>
			</view>
			<!-- 小说列表 -->
			<view class="sr_content" v-if="index==3">
				<image src="/static/common/noMessageS.png" class="noMessage" v-if="list.length==0"></image>
				<novelList :isMore="true" :isLable='1' :bigShow="true" :list="list" v-else></novelList>
				<novelList :isMore="true" :titleShow="true" :title="title" :isLable='1' :bigShow="true"
					:list="novelCollectList" v-if="list.length==0"></novelList>
				<view class="gao"></view>
			</view>
			<!-- 漫画列表 -->
			<view class="sr_content" v-if="index==4">
				<image src="/static/common/noMessageS.png" class="noMessage" v-if="list.length==0"></image>
				<comicList :isMore="true" :isLable='1' :bigShow="true" :list="list" v-else></comicList>
				<comicList :isMore="true" :titleShow="true" :title="title" :isLable='1' :bigShow="true"
					:list="comicCollectList" v-if="list.length==0"></comicList>
				<view class="gao"></view>
			</view>
			<view v-if="list.length>0" class="flex_justifycenter noMore">
				<span v-if="this.last_page==1 || this.pageShow>this.last_page">没有更多了...</span>
			</view>
			<bottomVue></bottomVue>
		</scroll-view>
	</view>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true" v-if="ehShow" />
	<!-- <qdyPage></qdyPage> -->
	<popup :imgshow="wlShow" :key="wlShow" :type="val" @closePopup="closePops()"></popup>
	<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
	<tabbar :pageNum="6"></tabbar>
</template>

<script>
	import {
		setWithExpiry,
		getWithExpiry
	} from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import {
		baseURL,
	} from "@/utils/http.js";
	import zqList from '@/component/zqList.vue'
	import titleNav from '../../component/titleNav.vue';
	import zqyxList from '@/component/zqyxList.vue'
	import popup from '../../component/popup.vue';
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import qdyPage from '../../component/qdyPage.vue';
	import fetchPublicData from "@/utils/login.js"
	import {
		favoriteRecord,
		delActressCollect,
		addActressCollect,
		actorListCollect,
		videoListCollect,
		novelListCollect,
		commicListCollect,
		products
	} from '/utils/api.js';
	import logoTitle from '../../component/logoTitle.vue';
	import tabbar from '../../component/tabbar.vue';
	import avList from '../../component/avList.vue';
	import novelList from '../../component/novelList.vue';
	import comicList from '../../component/comicList.vue';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	export default {
		components: {
			zqyxList,
			logoTitle,
			tabbar,
			avList,
			novelList,
			comicList,
			qdyPage,
			popupGg,
			easyHover,
			popup,
			titleNav,
			zqList,
			bottomVue
		},
		data() {
			return {
				floatShow: false,
				ehShow: false,
				// 选中的nav
				index: 5,
				list: [],
				pageShow: 1,
				last_page: 100,
				popupShowgg: false,
				wlShow: false,
				val: 8,
				name: '我的收藏',
				actorCollectList: [],
				videoCollectList: [],
				novelCollectList: [],
				comicCollectList: [],
				title: '猜你喜欢',
				adList: [],
				spggList: [],

			}
		},
		onHide() {
			this.ehShow = false
		},
		onShow() {
			this.getproducts(131)
			this.getproducts(133)
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			this.wlShow = JSON.parse(sessionStorage.getItem('wlShow'));
			this.ehShow = true
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
			getApp().$countPageSwitch();
			if (getWithExpiry('pageSwitchCount') > 4) {
				setWithExpiry('pageSwitchCount', 0)
				this.popupShowgg = true
			}
			this.goNav(5)
			getInstall()
		},

		methods: {
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 131) {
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
					} else if (val == 133) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.spggList = data.data.list
						for (const itema of this.spggList) {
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

				} catch (error) {}
			},
			encodeBase64(str) {
				const bytes = new TextEncoder().encode(str)
				const binary = Array.from(bytes).map(b => String.fromCharCode(b)).join('')
				return btoa(binary)
			},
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
			closegg() {
				this.popupShowgg = false
			},
			goZtdetail(id, title) {
				const encodedTitle = encodeURIComponent(this.encodeBase64(title))
				uni.navigateTo({
					url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=2' + '&num=0'
				});
			},
			onReachBottom() {
				this.pageShow++
				if (this.list.length > 0) {
					this.getList()
				}

			},
			goNav(idx) {
				this.index = idx
				this.pageShow = 1
				this.last_page = 100
				this.list = []
				this.getList()
				if (this.list.length == 0) {
					if (idx == 1) {
						if (this.videoCollectList.length == 0) {
							this.getvideoListCollect()
						}
					} else if (idx == 3) {
						if (this.novelCollectList.length == 0) {
							this.getnovelListCollect()
						}
					} else if (idx == 4) {
						if (this.comicCollectList.length == 0) {
							this.getcommicListCollect()
						}
					}
				}

			},
			// 首页
			async getList() {
				if (this.pageShow > this.last_page) {
					return
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						type: this.index,
						page: this.pageShow,
						limit: 20,
					};
					const data = await favoriteRecord(params);
					if (data.code == 1) {
						if (this.index == 5) {
							this.list.push(...data.data.data)
							this.list.forEach(item => {
								item.is_collect = 1
							})
							if (this.list.length == 0) {
								this.getActorListCollect()
							}

						} else {
							this.list = data.data.data
						}
						this.last_page = data.data.last_page
					} else if (data.code == 401) {
						fetchPublicData()
					}

					if (this.list) {
						for (const item of this.list.slice(-20)) {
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
			// 取消收藏女友
			async getdelActressCollect(id, index) {
				this.list[index].is_collect = 0
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						actress_id: id,
					};
					const data = await delActressCollect(params);
					if (data.code == 401) {
						fetchPublicData()
					}
				} catch (error) {
					console.error('收藏女友失败:', error);
				}
			},
			// 收藏女优
			async getaddActressCollect(id, index) {
				this.list[index].is_collect = 1
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						actress_id: id,
					};
					const data = await addActressCollect(params);
					if (data.code == 401) {
						fetchPublicData()
					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			async getActorListCollect(id, index) {
				try {
					const params = {};
					const data = await actorListCollect(params);
					this.actorCollectList = data.data
					for (const item of this.actorCollectList) {
						try {
							const {
								url
							} = await decryptImage(item.img);
							item.imgs = url; // 更新图片 URL
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
					}

					console.log(data, '视频')
					if (data.code == 401) {
						fetchPublicData()
					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			async getvideoListCollect(id, index) {
				try {
					const params = {};
					const data = await videoListCollect(params);
					const videos = data.data;
					const ads = this.spggList;
					const result = [];
					let adIndex = 0;
					for (let i = 0; i < videos.length; i++) {
						result.push(videos[i]);

						if ((i + 1) % 6 === 0 && ads.length > 0) {
							const adIndex = ((i + 1) / 6 - 1) % ads.length; // 循环广告索引
							result.push({
								...ads[adIndex],
								type: 'ad'
							});
						}
					}
					this.videoCollectList = result;
					for (const item of this.videoCollectList) {
						if (item.type == 'ad') {

						} else {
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
					if (data.code == 401) {
						fetchPublicData()
					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			async getnovelListCollect(id, index) {
				try {
					const params = {};
					const data = await novelListCollect(params);
					const videos = data.data;
					const ads = this.adList;
					const result = [];
					let adIndex = 0;
					for (let i = 0; i < videos.length; i++) {
						result.push(videos[i]);

						if ((i + 1) % 4 === 0 && ads.length > 0) {
							const adIndex = ((i + 1) / 4 - 1) % ads.length; // 循环广告索引
							result.push({
								...ads[adIndex],
								type: 'ad'
							});
						}
					}

					this.novelCollectList = result;
					for (const item of this.novelCollectList) {
						if (item.type == 'ad') {

						} else {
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

					console.log(this.novelCollectList, 'novelCollectList')
					if (data.code == 401) {
						fetchPublicData()
					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			async getcommicListCollect(id, index) {
				try {
					const params = {};
					const data = await commicListCollect(params);
					const videos = data.data;
					const ads = this.adList;
					const result = [];
					let adIndex = 0;
					for (let i = 0; i < videos.length; i++) {
						result.push(videos[i]);

						if ((i + 1) % 4 === 0 && ads.length > 0) {
							const adIndex = ((i + 1) / 4 - 1) % ads.length; // 循环广告索引
							result.push({
								...ads[adIndex],
								type: 'ad'
							});
						}
					}
					this.comicCollectList = result;
					for (const item of this.comicCollectList) {
						if (item.type == 'ad') {

						} else {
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
					if (data.code == 401) {
						fetchPublicData()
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
		overflow: hidden;

		.sr_nav {
			padding-top: 120rpx;

			.sr_nav_li {
				font-size: 24rpx;
				border-radius: 10rpx;
				height: 64rpx;
				border: 1px solid #F1F1F1
			}
		}

		.ztList {
			margin-top: 40rpx;
			height: calc(100vh - 380rpx);
		}

		.sr_content {
			.gao {
				width: 100%;
				height: 200rpx;
			}

			.noMessage {
				width: 100%;
				height: 80rpx;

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
							object-fit: cover;
							border-radius: 50% !important;
							display: block;
							background-size: 100% !important;
						}

						/* 深度穿透 uni-image 内部 div（Vue scoped 样式） */
						::v-deep uni-image>div {
							background-size: 100% !important;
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
						font-size: 28rpx;
						text-align: center;
					}

				}
			}

			.cnxhList {
				margin-bottom: 100rpx;

				.list_title {
					font-size: 24rpx;

					.title_dot {
						width: 6rpx;
						height: 30rpx;
						border-radius: 4rpx;
						margin-right: 16rpx;
					}
				}
			}


		}

		.noMore {
			font-family: PingFang SC;
			font-weight: 400;
			font-style: Regular;
			font-size: 12px;
			leading-trim: NONE;
			line-height: 100%;
			letter-spacing: 0px;
			text-align: center;
			color: #333;
		}
	}
</style>