<template>
	<view class="page">
		<view class="titleBox">
			<!-- <view class="titleNav flex_between page_pd bg_fff">
				<view class="goback flex_justifycenter" @click="goback()">
					<u-icon name="arrow-left" :color="gobackColor" size="16"></u-icon>
				</view>
				<view class="titleName text_600">{{title}}</view>
				<view class="zjName"></view>
			</view> -->
			<!-- 专题 -->
			<scroll-view :scroll-y="true" class="ztList" @scrolltolower="onReachBottom">
				<topgg></topgg>
				<titleNav :type="2" :title="title"></titleNav>
				<avList :isMore="true" :superBig="true" :list="list" v-if="isShow==0"></avList>
				<view v-if="isShow==1">
					<!-- 女友信息 -->
					<view class="nyPage page_pd">
						<view class="nyMessage flex_between">
							<view class="nyMessage_left flex_justifycenter">
								<!-- <image :src="this.actress.imgs" class="ny_Img"></image> -->
								<view class="ny_Img">
									<u-lazy-load :image="this.actress.imgs"
										class="sr_yyli_tx list_b_img_bgs" />
								</view>
								<view class="ny_text">
									<view class="ny_name font_600">{{this.actress.name}}作品</view>
									<!-- <view class="ny_txt font_400">罩杯: D</view> -->
								</view>
							</view>
							<view class="nyMessage_rightBtn bg_color page_pd text_400 font_fff"
								v-if="this.actress.is_collect==1" @click="getdelActressCollect(actress.id)">
								<span>已收藏</span>
							</view>
							<view class="nyMessage_rightBtn bg_color page_pd text_400 font_fff" v-else
								@click="getaddActressCollect(actress.id)">
								<span>收藏</span>
							</view>
						</view>
					</view>
					<view class="listTitle page_zy flex_center">
						<view class="lt_hr bg_color"></view>
						<view class="lt_num text_600">
							所有作品({{this.total}})
						</view>

					</view>
					<avList :isMore="true" :superBig="true" :list="list"></avList>
				</view>
				<view v-if="isShow==2">
					<view class="listTitle page_zy flex_center">
						<view class="lt_hr bg_color"></view>
						<view class="lt_num text_600">
							所有作品({{this.total}})
						</view>

					</view>
					<avList :isMore="true" :smallShow="true" :list="list"></avList>
				</view>

				<view v-if="isShow==3">
					<!-- 女友信息 -->
					<view class="nyPage page_pd">
						<view class="nyMessage flex_between">
							<view class="nyMessage_left flex_justifycenter">
								<image :src="media.imgs" class="ny_Img list_b_img_bgs"></image>
								<view class="ny_text">
									<view class="ny_name font_600">{{media.name}}作品</view>
									<view class="ny_txt font_400">更新时间：{{media.create_time}}</view>
								</view>
							</view>
						</view>
					</view>
					<view class="listTitle page_zy flex_center">
						<view class="lt_hr bg_color"></view>
						<view class="lt_num text_600">
							所有作品({{this.total}})
						</view>

					</view>
					<avList :isMore="true" :smallShow="true" :list="list"></avList>
				</view>
                <view v-if="isShow==4">
                	<view class="listTitle page_zy flex_center">
                		<view class="lt_hr bg_color"></view>
                		<view class="lt_num text_600">
                			所有作品({{this.total}})
                		</view>
                
                	</view>
                	<cgList :isMore="true" :superBig="true" :list="list"></cgList>
                </view>
				<view v-if="list.length>0" class="flex_justifycenter noMore">
					<span v-if="this.last_page==1 || this.pageShow>this.last_page">没有更多了...</span>
				</view>
                   <bottomVue></bottomVue>
			</scroll-view>

		</view>
	</view>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover iconUrl="/static/clear/clear1.png" :circle="true"  />
	<tabbar :pageNum="2"></tabbar>
	<!-- <zqyxList v-if="floatShow"  @closeFloat="closeFloat"></zqyxList> -->
</template>

<script>
	import topgg from '../../component/topgg.vue';
	import titleNav from '../../component/titleNav.vue';
	import { setWithExpiry, getWithExpiry } from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import tabbar from '../../component/tabbar.vue';
	import avList from '../../component/avList.vue';
	import cgList from '../../component/cgList.vue';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		zoneVideoList,
		actressVideoList,
		videoFilter,
		mediaList,
		delActressCollect,
		addActressCollect,
		tagVideoList,
		tagChiguaList,
		products
	} from '/utils/api.js';
	export default {
		components: {
			zqyxList,
			avList,
			tabbar,
			cgList,
			popupGg,
			easyHover,
			bottomVue,
			topgg,
			titleNav
		},
		data() {
			return {
				floatShow:false,
				title: '', //页面name
				list: '', //列表
				// 展示页面
				pageShow: 1,
				ztId: '', //专题id
				nyList: [], //女优列表
				isShow: 0,
				last_page: 100,
				total: 100,
				// 女友信息
				actress: {},
				media: {},
				num:0,
				hfList: [],
				adList:[],
				popupShowgg:false,
				gobackColor:'#fff',

			}
		},
		onLoad(options) {
			this.title =this.decodeBase64(decodeURIComponent(options.title))
			this.ztId = options.id
			this.isShow = options.index
			this.num=options.num
			this.getproducts(129)
			this.getproducts(14)
			if (this.isShow == 0) {
				this.geztList()
			} else if (this.isShow == 1) {
				this.getnyList()
			} else if (this.isShow == 2) {
				if(options.num==0){
					this.gettagvideoList()
				}else{
					this.getvideoList()
				}
				
			} else if (this.isShow == 3) {
				this.getmediaList()
			}else if(this.isShow == 4){
				this.gettagChiguaList()
			}

		},
		onShow() {
			if(getApp().globalData.isWhice==5){
				this.gobackColor='#00FFFC'
			}
			getApp().$countPageSwitch();
			if(getWithExpiry('pageSwitchCount') > 4){
				setWithExpiry('pageSwitchCount', 0) 
				this.popupShowgg = true
			}
			this.floatShow=JSON.parse(sessionStorage.getItem('floatShow'))
			if (sessionStorage.getItem('pageSwitchCount') > 4 ) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg =true
			}
			getInstall()
		},
		methods: {
			closeFloat(){
				this.floatShow=false
			},
			closegg(){
				this.popupShowgg = false
			},
			decodeBase64(str) {
			  const binary = atob(str)
			  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0))
			  return new TextDecoder().decode(bytes)
			},


			goback() {
				getApp().globalData.isProgrammaticBack =true
				uni.navigateBack({
				  delta: 1 // 返回层级，1 表示返回上一页
				})
			},
			onReachBottom() {
				this.pageShow++
				if (this.isShow == 0) {
					this.geztList()
				} else if (this.isShow == 1) {
					this.getnyList()
				} else if (this.isShow == 2) {
					if(this.num==0){
						this.gettagvideoList()
					}else{
						this.getvideoList()
					}
				} else if (this.isShow == 3) {
					this.getmediaList()
				}else if(this.isShow == 4){
				this.gettagChiguaList()
			}
			},

			// 长视频首页
			async geztList() {
				if (this.pageShow > this.last_page) {
					return
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						topic_id: this.ztId,
						page: this.pageShow,
						limit: 20,
					};
					const data = await zoneVideoList(params);
					if (data.code == 1) {
						const hfList = this.hfList;
						const originalList = data.data.data;
						const result = [];
						for (let i = 0; i < originalList.length; i++) {
						  result.push(originalList[i]);
						  if ((i + 1) % 8 === 0 && hfList.length > 0) {
						    const adIndex = Math.floor(i / 8) % hfList.length;
						    const hfAdItem = {
						      ...hfList[adIndex],
						      type: 'hfAd'
						    };
						    result.push(hfAdItem);
						  }
						}
						data.data.data = result;
						this.list = data.data.data
						this.last_page = data.data.last_page
					}

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 女优
			async getnyList() {
				if (this.pageShow > this.last_page) {
					return
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						actress_id: this.ztId,
						page: this.pageShow,
						limit: 20,
					};
					const data = await actressVideoList(params);
					if (data.code == 1) {
						const hfList = this.hfList;
						const originalList = data.data.data;
						const result = [];
						for (let i = 0; i < originalList.length; i++) {
						  result.push(originalList[i]);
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
						this.list = data.data.data
						this.last_page = data.data.last_page
						this.total = data.data.total
						this.actress = data.data.actress
						try {
							const {
								url
							} = await decryptImage(this.actress.img);
							this.actress.imgs = url; // 更新图片 URL
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
					}
				} catch (error) {
					console.error('获取女友详情失败:', error);
				}
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 129) {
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
					}else if (val == 14) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.hfList= data.data.list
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
					}
			
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 视频
			async getvideoList() {
				if (this.pageShow > this.last_page) {
					return
				}
				try {
					const params = {
						cid: this.ztId,
						page: this.pageShow,
						limit: 20,
						sort: '',
					};
					const data = await videoFilter(params);
					if (data.code == 1) {
						const adList = this.adList;
						const videoList = data.data.data;
						const result = [];
									
						// ✅ 每 10 条插入一个广告
						for (let i = 0; i < videoList.length; i++) {
						  result.push(videoList[i]);
									
						  if ((i + 1) % 10 === 0 && adList.length > 0) {
						    const adIndex = Math.floor(i / 10) % adList.length;
						    const adItem = {
						      ...adList[adIndex],
						      type: 'ad'
						    };
						    result.push(adItem);
						  }
						}
						this.list = result
						this.last_page = data.data.last_page
						this.total = data.data.total
					} 

				} catch (error) {
					console.error('获取女友详情失败:', error);
				}
			},
			// 视频
			async gettagvideoList() {
				if (this.pageShow > this.last_page) {
					return
				}
				try {
					const params = {
						tag_id: this.ztId,
						page: this.pageShow,
						limit: 20,
						sort: '',
					};
					const data = await tagVideoList(params);
					if (data.code == 1) {
						const adList = this.adList;
						const videoList = data.data.data;
						const result = [];
									
						// ✅ 每 10 条插入一个广告
						for (let i = 0; i < videoList.length; i++) {
						  result.push(videoList[i]);
									
						  if ((i + 1) % 10 === 0 && adList.length > 0) {
						    const adIndex = Math.floor(i / 10) % adList.length;
						    const adItem = {
						      ...adList[adIndex],
						      type: 'ad'
						    };
						    result.push(adItem);
						  }
						}
						this.list = result
						this.last_page = data.data.last_page
						this.total = data.data.total
					}
			
				} catch (error) {
					console.error('获取女友详情失败:', error);
				}
			},
			async gettagChiguaList() {
				if (this.pageShow > this.last_page) {
					return
				}
				try {
					const params = {
						tag_id: this.ztId,
						page: this.pageShow,
					};
					const data = await tagChiguaList(params);
					if (data.code == 1) {
						if(data.data.data.length==0){
							return
						}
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
						this.list = data.data.data
						this.last_page = data.data.last_page
						this.total = data.data.total
					}
			
				} catch (error) {
					console.error('获取吃瓜列表失败:', error);
				}
			},
			async getmediaList() {
				if (this.pageShow > this.last_page) {
					return
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						media_id: this.ztId,
						page: this.pageShow,
						limit: 20,
					};
					const data = await mediaList(params);
					if (data.code == 1) {
						this.media = data.data.media
						try {
							const {
								url
							} = await decryptImage(this.media.img);
							this.media.imgs = url; // 更新图片 URL
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
						this.list = data.data.data
						this.last_page = data.data.last_page
					} 

				} catch (error) {
					console.error('获取女友详情失败:', error);
				}
			},
			// 取消收藏女友
			async getdelActressCollect(id) {
				this.$set(this.actress, 'is_collect', 0)
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						actress_id: id,
					};
					const data = await delActressCollect(params);
				} catch (error) {
					console.error('收藏女友失败:', error);
				}
			},
			// 收藏女优
			async getaddActressCollect(id) {
				this.$set(this.actress, 'is_collect', 1)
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

		}
	}
</script>

<style lang="scss" scoped>
	.page {}

	.titleBox {
		position: fixed;
		top: 0;
		z-index: 99;
		width: 100%;
		background: $color-bg;
	}

	.titleNav {
		width: calc(100% - 48rpx);
		flex-direction: row;

		.goback {
			width: 60rpx;
			height: 60rpx;
			border-radius: 60rpx;
			background: $goback-bg;
			margin-right: 16rpx;
		}

		.zjName {
			width: 60rpx;
			height: 60rpx;
		}

		.titleName {
			font-size: 28rpx;
			color: $font-black;
		}

		.zwf {
			width: 60rpx;
			height: 60rpx;
		}
	}

	.ztList {
		height: calc(100vh - 80rpx);
		background: $color-bg;
		margin-top: -90rpx;

		.noMore {
			padding-bottom: 180rpx;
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

		.nyPage {
			.nyMessage {
				.nyMessage_left {
					.ny_Img {
						width: 120rpx;
						height: 120rpx;
						position: relative;
						overflow: hidden;
						margin-right: 24rpx;
						
						.sr_yyli_tx {
							  width: auto !important;
							  height: 100%; /* 高度自动按比例缩放 */
							  object-fit: cover;
							  border-radius: 50% !important;
							  display: block;
						}
					}

					.ny_text {
						.ny_name {
							color: $font-black;
							font-size: 36rpx;
						}

						.ny_txt {
							font-size: 24rpx;
						}
					}
				}

				.nyMessage_rightBtn {
					font-size: 24rpx;
					padding: 14rpx 38rpx;
					border-radius: 120rpx;

				}
			}
		}

		.listTitle {
			.lt_hr {
				width: 6rpx;
				height: 30rpx;
				border-radius: 4rpx;
				margin-right: 16rpx;
			}

			.lt_num {
				font-size: 28rpx;
				color: $title-fontColor;
			}
		}
	}
</style>