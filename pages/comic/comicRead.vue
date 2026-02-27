<template>
	<view class="page">
		<!-- <titleNav :title="name" :isVideo="true"></titleNav> -->
		<scroll-view scroll-y="true" @scroll="handleScroll" style="height: 100vh;margin-top: -90rpx;" @scrolltolower="handleReachBottom">
			<topgg ></topgg>
			<view class="found flex_between">
				<u-icon name="arrow-left" color="#fff" size="16" @click="goback()"></u-icon>
				<view>详情</view>
				<view></view>
			</view>
			<view class="ggBox">
				<view class="gird2">
					<image v-for="(item,index) in threeggList.slice(0,2)" @click="goUrl(item.androidurl,item.id)"
						:key="index" class="videogg" :src="item.imgs"></image>
			
				</view>
				<image v-for="(item,index) in threeggList.slice(2)" @click="goUrl(item.androidurl,item.id)"
					class="videoBiggg" :src="item.imgs"></image>
			</view>
			<!-- 图片 -->
			<view class="comic_coverBox">
				<image :src="comicContent.imgs" class="comicCover comicCover_bg"></image>
				<view class="topBg"></view>
				<view class="bottomBg"></view>
				<view class="comic_b">
					<view class="comic_nameBox page_pd">
						<view class="comic_name text_600 font_fff">
							{{comicContent.title}}
						</view>
						<view class="comic_time text_400 font_fff" v-if="comicContent.is_finish==0">
							{{comicContent.comic_update_time}}更新
						</view>
						<view class="comic_time text_400 font_fff" v-else>
							已完结
						</view>
					</view>
					<view class="comic_content">
						<!-- 收藏栏 -->
						<view class="an_box flex_between">
							<view class="collect flex_justifycenter" @click="goCollect()"
								v-if="comicContent.is_collect==0">
								<u-icon name="heart" :color="sc_color" size="16" class="icon_mg"></u-icon>
								收藏
							</view>
							<view class="collect flex_justifycenter" @click="goCollect()" v-else>
								<u-icon name="heart" color="#FC2067" size="16" class="icon_mg"></u-icon>
								已收藏
							</view>
							<view class="an_hr"></view>
							<view class="collect flex_justifycenter" @click="shareContent()">
								<u-icon name="share" :color="sc_color" size="16" class="icon_mg"></u-icon>
								分享
							</view>
							<view class="an_hr"></view>
							<view class="collect flex_justifycenter" @click="goPopup()">
								<image src="/static/common/bc.png" class="icon icon_mg"></image>
								报错
							</view>
						</view>
						<view class="openRead page_zy">
							<view class="openReadBtn" @click="goRead()">
								开始阅读
							</view>
							<view class="bookMessage flexBox">
								<view class="bookMessage_li flex_center">
									<view class="bookMessage_title text_600">作者</view>
									<view class="bookMessage_txt text_600">{{comicContent.author}}</view>
								</view>
								<view class="bookMessage_li flex_center">
									<view class="bookMessage_title text_600">类型</view>
									<view class="bookMessage_txt text_600">短片</view>
								</view>
								<view class="bookMessage_li flex_center">
									<view class="bookMessage_title text_600">章节</view>
									<view class="bookMessage_txt text_600">{{comicContent.chapterNum}}</view>
								</view>
							</view>
						</view>
						<!-- 时间 -->
						<!-- <view class="an_lableBox page_zy">
						<view class="an_lableLi flexBox ">
							<view class="an_lableLi_Name">
								标签
							</view>
							<view class="an_lableLi_content gird4 ">
								<view class="lable_li flex_justifycenter lable_li_539F20"
									v-for="(item,index) in comicContent.cate_name" :key="index">
									{{item.title}}
								</view>
							</view>
						</view>
					</view> -->

					</view>

				</view>

			</view>
            <view>
            	<jggList :id="165" style="margin:24rpx; 0"></jggList>
            </view>
            <view class="txtggList" v-if="this.bottowTxt">
            	<ggList :type="3"></ggList>
            </view>
			<!-- 横幅广告 -->
			<!-- 横幅广告 -->
			<view class="an_hfgg page_pd list_b_img_bgh" v-for="(item,index) in jggList" :key="index"
				@click="goUrl(item.androidurl,item.id)">
				<image :src="item.imgs" class="an_hfggImg"></image>
			</view>
			<comicList v-if="isLable==1" :bigShow="true" :titleShow="true" :title="listName" :isMore="true" :isLable='1'
				:list="rvList"></comicList>
			<novelList v-else :bigShow="true" :titleShow="true" :title="listName" :isMore="true" :isLable='1'
				:list="rvList"></novelList>
			<bottomVue></bottomVue>
		</scroll-view>
	</view>
	<popupGg :type="5"></popupGg>
	<popup :show="popupShow" :type="type" :title="popupTitle" :isType="3" :contentId="comicContent.id"
		@closePopup="closePop()"></popup>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover iconUrl="/static/clear/clear1.png" :circle="true" />
	<tabbar :pageNum="4"></tabbar>
	<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
</template>

<script>
	import topgg from '../../component/topgg.vue';
	import {
		setWithExpiry,
		getWithExpiry
	} from '@/utils/storage.js'
	import {
		goread
	} from '@/utils/goNextPage.js';
	import bottomVue from '@/component/bottom.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import easyHover from '../../components/easy-hover.vue'
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import CryptoJS from "crypto-js";
	import fetchPublicData from "@/utils/login.js"
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		comicDetail,
		novelDetail,
		addComicCollect,
		addNovelCollect,
		info,
		products,
		clickRecord
	} from '/utils/api.js';
	import popupGg from '../../component/popupGg.vue';
	import tabbar from '../../component/tabbar.vue';
	import titleNav from '../../component/titleNav.vue';
	import jggList from '../../component/jggList.vue';
	import comicList from '../../component/comicList.vue';
	import novelList from '../../component/novelList.vue';
	import popup from '../../component/popup.vue';
	export default {
		components: {
			zqyxList,
			tabbar,
			titleNav,
			jggList,
			comicList,
			novelList,
			popup,
			popupGg,
			easyHover,
			bottomVue,
			topgg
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
				popupShowgg: false,
				adList: [],
				rvList: [],
				sc_color: '#000000',
				threeggList: [],
				bottowTxt: [],
			}
		},
		onLoad(options) {
			this.urlShare = window.location.hostname
			this.isLable = options.isLable
			this.isId = options.id
			if (options.isLable == 1) {
				this.name = '漫画阅读'
				this.getcomicDetail(options.id)
			} else {
				this.name = '小说阅读'
				this.getnovelDetail(options.id)
			}
			this.getproducts(130)
			

		},
		onShow() {
			this.bottowTxt = getApp().globalData.txtList
			this.getproducts(163)
			if (getApp().globalData.isWhice == 5) {
				this.sc_color = '#fff'
			}
			getApp().$countPageSwitch();
			if (getWithExpiry('pageSwitchCount') > 4) {
				setWithExpiry('pageSwitchCount', 0)
				this.popupShowgg = true
			}
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}

			this.page = 1
			getInstall()
		},
		methods: {
			goback() {
				getApp().globalData.isProgrammaticBack = true
				const urlParams = new URLSearchParams(window.location.search);
				const channelCode = urlParams.get('channelCode');
				if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
					uni.navigateBack({
						delta: 1 // 返回层级，1 表示返回上一页
					})
				} else {
					window.open('/pages/index/index?t=1', '_blank');
				}
			},
			closeFloat() {
				this.floatShow = false
			},
			closegg() {
				this.popupShowgg = false
			},
			handleReachBottom() {
				if (this.pageShow != 0) {
					this.page++
					if (this.isLable == 1) {
						this.mainComic()
					} else {
						this.main()
					}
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
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 130) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.jggList = data.data.list
						for (const itema of this.jggList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					} else if (val == 131) {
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
					}else if(val==163){
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.threeggList = data.data.list
						for (const itema of this.threeggList) {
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
			async main() {
				try {
					await Promise.all([
						this.getproducts(131),
						this.getnovelDetail(this.isId)
					]);
					const hfList = this.adList;
					const originalList = this.relatedList;
					const result = [];
					// 每 4 个插入广告，但排除最后一个元素
					for (let i = 0; i < originalList.length; i++) {
						result.push(originalList[i]);
						if ((i + 1) % 4 === 0 && hfList.length > 0) {
							const adIndex = Math.floor(i / 10) % hfList.length;
							const hfAdItem = {
								...hfList[adIndex],
								type: 'ad'
							};
							result.push(hfAdItem);
						}
					}
					this.rvList = result

				} catch (error) {
					console.error('出错了:', error);
				}
			},
			async mainComic() {
				try {
					await Promise.all([
						this.getproducts(131),
						this.getcomicDetail(this.isId)
					]);
					const hfList = this.adList;
					const originalList = this.relatedList;
					const result = [];
					for (let i = 0; i < originalList.length; i++) {
						result.push(originalList[i]);
						if ((i + 1) % 4 === 0 && hfList.length > 0) {
							const adIndex = Math.floor(i / 10) % hfList.length;
							const hfAdItem = {
								...hfList[adIndex],
								type: 'ad'
							};
							result.push(hfAdItem);
						}
					}
					this.rvList = result

				} catch (error) {
					console.error('出错了:', error);
				}
			},
			async shareContent() {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
					};
					const data = await info(params);
					if (data.code == 1) {
						this.hostUrl = data.data.address
						uni.setClipboardData({
							data: this.hostUrl,
							success: function() {
								uni.showToast({
									title: '复制成功',
									icon: 'success'
								});
							},
							fail: function() {
								uni.showToast({
									title: '请手动复制当前网址',
									icon: 'none'
								});
							}
						});
					} else if (data.code == 401) {
						fetchPublicData()
					}

				} catch (error) {}
			},
			goPopup() {
				this.popupShow = true
				if (this.isLable == 1) {
					this.type = 4
				} else {
					this.type = 3
				}
			},
			// 关闭
			closePop() {
				this.popupShow = false
			},
			goRead() {
				goread(this.comicContent.id, this.isLable)
				// uni.navigateTo({
				// 	url: '/pages/common/read?id=' + this.comicContent.id + '&isLable=' + this.isLable
				// });
			},
			// 获取漫画详情
			async getcomicDetail(id) {
				uni.showLoading({
					title: '加载中...',
					mask: true
				});

				try {
					const params = {
						id: id,
						page: this.page,
						limit: 20,
					};
					const data = await comicDetail(params);
					if (data.code == 1) {
						try {
							const {
								url
							} = await decryptImage(data.data.enpic);
							data.data.imgs = url
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}

						if (this.page == 1) {
							data.data.cate_name = data.data.cate_name
							data.data.RelatedList = data.data.RelatedList
							this.relatedList = data.data.RelatedList.data
							this.comicContent = data.data
						} else {
							this.relatedList = data.data.RelatedList.data
						}
						console.log(data, '漫画详情')
					} else if (data.code == 401) {
						fetchPublicData()
					}

					uni.hideLoading();

				} catch (error) {}
			},
			// 获取小说详情
			async getnovelDetail(id) {
				uni.showLoading({
					title: '加载中...',
					mask: true
				});
				try {
					const params = {
						id: id,
						page: this.page,
						limit: 20,
					};
					const data = await novelDetail(params);
					uni.hideLoading();
					if (data.code == 1) {
						try {
							const {
								url
							} = await decryptImage(data.data.enpic);
							data.data.imgs = url
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
						if (this.page == 1) {
							data.data.cate_name = data.data.cate_name
							data.data.RelatedList = data.data.RelatedList
							this.relatedList = data.data.RelatedList.data
							this.comicContent = data.data
						} else {
							this.relatedList = data.data.RelatedList.data
						}
						console.log(data, '小说详情')
					} else if (data.code == 401) {
						fetchPublicData()
					}

				} catch (error) {}
			},
			goCollect() {
				if (this.isLable == 1) {
					this.gocomicCollect()
				} else {
					this.gonovelCollect()
				}
			},
			// 收藏
			async gocomicCollect() {
				if (this.comicContent.is_collect == 0) {
					this.comicContent.is_collect = 1
				} else {
					this.comicContent.is_collect = 0
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						comic_id: this.comicContent.id,
					};
					const data = await addComicCollect(params);
				} catch (error) {}
			},
			async gonovelCollect() {
				if (this.comicContent.is_collect == 0) {
					this.comicContent.is_collect = 1
				} else {
					this.comicContent.is_collect = 0
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						nid: this.comicContent.id,
					};
					const data = await addNovelCollect(params);
				} catch (error) {}
			},
		}
	}
</script>
<style lang="scss" scoped>
	.page {
		.found {
			margin: 64rpx 0;
			padding: 0 20rpx;
			width: 100%;
			height: 80rpx;
			color: #FFFFFF;
			background: #FC2067;
		}
		.ggBox {
			padding: 0 24rpx;
		
			.videogg {
				width: 346rpx;
				height: 190rpx;
				aspect-ratio: 173/95;
			}
		
			.videoBiggg {
				margin-top: 10rpx;
				width: 700rpx;
				height: 164rpx;
				aspect-ratio: 350/82;
			}
		}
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
				background: $color-bg;
				background-image: $imgs-bg;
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
						color: $font-black;
						font-size: 36rpx;
					}

					.comic_time {
						color: $font-black;
						font-size: 24rpx;
					}
				}

				.comic_content {
					background: $color-bg;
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
							color: $font-black;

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
							color: $font-black;
							background: $btn-color;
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
									background: $zz-Bg;
									text-align: center;
									line-height: 48rpx;
									font-size: 24rpx;
									color: $zz-font;
								}

								.bookMessage_txt {
									color: $font-black;
									height: 48rpx;
									border-top-right-radius: 5px;
									border-bottom-right-radius: 5px;
									padding: 0 10px;
									text-align: center;
									line-height: 48rpx;
									font-size: 24rpx;
									background: $zz-nameBg;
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

		.an_videoName {
			font-size: 36rpx;
		}

	}
</style>