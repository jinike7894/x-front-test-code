<template>
	<view class="page content" >
		<scroll-view :scroll-y="true" class="ztList" @scrolltolower="onReachBottom">
			<topgg></topgg>
			<view>
				<titleNav :type="2" :title="name"></titleNav>
				<view class="sr_nav gird4 page_zy">
					<view class="flex_justifycenter" @click="goNav(1)"
						:class="index==1?'sr_nav_li_a text_600  font_fff bg_color':'sr_nav_li font_400 font_000'">视频</view>
					<view class="flex_justifycenter" @click="goNav(0)"
						:class="index==0?'sr_nav_li_a text_600  font_fff bg_color':'sr_nav_li font_400 font_000'">演员</view>
					<!-- <view class=" sr_nav_li flex_justifycenter" @click="goNav(2)"
						:class="index==2?'text_600  font_fff bg_color':'font_400 font_000'">短片</view> -->
					<view class="flex_justifycenter" @click="goNav(2)"
						:class="index==2?'sr_nav_li_a text_600  font_fff bg_color':'sr_nav_li font_400 font_000'">小说</view>
					<view class="flex_justifycenter" @click="goNav(3)"
						:class="index==3?'sr_nav_li_a text_600  font_fff bg_color':'sr_nav_li font_400 font_000'">漫画</view>
				</view>
			</view>
			<!-- 演员列表 -->
			<view class="sr_content" v-if="index==0">
				<image src="/static/common/noMessage.png" class="noMessage" v-if="nvList.length==0 && isWhice==4">
				</image>
				<image src="/static/5lu/noMessage.png" class="noMessage" v-if="nvList.length==0&&isWhice==5"></image>
				<view class="sr_yyList gird3 page_pd">
					<view class="sr_yyli " v-for="(item,index) in nvList" :key="index">
						<view class="sr_yyli_imgBox">
							<u-lazy-load v-if="decryptedCache[item.img]" :image="decryptedCache[item.img].url"
								class="sr_yyli_tx " style="width: 100%; object-position: center; border-radius: 50%;"
								mode="heightFix" border-radius="50%" />
							<u-lazy-load v-else :image="placeholder" class="sr_yyli_tx "
								style="width: 100%; object-position: center; border-radius: 50%;" mode="aspectFill"
								border-radius="50%" @load="() => handleLazyLoad(item.img, index)" />
							<!-- <image src="/static/clear/tx.png" class="sr_yyli_tx"></image> -->
							<image src="/static/common/fav.png" class="sr_yyli_fav" v-if="item.is_collect==1"
								@click.stop="getdelActressCollect(item.id,index)"></image>
							<image src="/static/common/addLike.png" class="sr_yyli_fav" v-else
								@click.stop="getaddActressCollect(item.id,index)"></image>
						</view>
						<view class="sr_yyli_name text_600 ">{{item.name}}</view>
					</view>
				</view>
			</view>
			<view class="sr_content" v-if="index==1">
				<avList :isMore="true" :smallShow="true" :list="vidoeList" :isSearch="1"></avList>
				<view v-if="isWhice==4">
					<image src="/static/common/noMessage.png" class="noMessage"
						v-if="this.vidoeList.length==0&&this.pagevideo<2"></image>
				</view>
				<view v-if="isWhice==5">
					<image src="/static/5lu/noMessage.png" class="noMessage"
						v-if="this.vidoeList.length==0&&this.pagevideo<2"></image>
				</view>


			</view>
			<view class="sr_content" v-if="index==2">
				<novelList :isMore="true" :isLable='1' :bigShow="true" :list="novelList"></novelList>
				<view v-if="isWhice==4">
					<image src="/static/common/noMessage.png" class="noMessage"
						v-if="this.novelList.length==0&&this.pagenovel<2"></image>
				</view>
				<view v-if="isWhice==5">
					<image src="/static/5lu/noMessage.png" class="noMessage"
						v-if="this.novelList.length==0&&this.pagenovel<2"></image>
				</view>
			</view>
			<view class="sr_content" v-if="index==3">
				<comicList :isMore="true" :isLable='1' :bigShow="true" :list="comicLists"></comicList>
				<view v-if="isWhice==4">
					<image src="/static/common/noMessage.png" class="noMessage"
						v-if="this.comicLists.length==0&&this.pagecomic<2"></image>
				</view>
				<view v-if="isWhice==5">
					<image src="/static/5lu/noMessage.png" class="noMessage"
						v-if="this.comicLists.length==0&&this.pagecomic<2"></image>
				</view>
			</view>
			<!-- <view v-if="this.pageShow>this.last_page " class="flex_justifycenter noMore">没有更多了...</view> -->
		</scroll-view>
	</view>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true" />
	<tabbar :pageNum="2"></tabbar>
	<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
</template>

<script>
	import topgg from '../../component/topgg.vue';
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
		baseURL,
	} from "@/utils/http.js";
	import {
		actressSearch,
		longVideoSearch,
		novelSearch,
		comicSearch,
		delActressCollect,
		addActressCollect,
		products
	} from '/utils/api.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import titleNav from '../../component/titleNav.vue';
	import tabbar from '../../component/tabbar.vue';
	import avList from '../../component/avList.vue';
	import novelList from '../../component/novelList.vue';
	import comicList from '../../component/comicList.vue';
	export default {
		components: {
			zqyxList,
			titleNav,
			tabbar,
			avList,
			novelList,
			comicList,
			popupGg,
			easyHover,
			topgg
		},
		data() {
			return {
				isWhice: 4,
				floatShow: false,
				name: '搜索结果',
				// 选中的nav
				index: 1,
				// 搜索内容
				searchTxt: '',
				// 视频列表
				vidoeList: [],
				// 小说列表
				novelList: [],
				nvList: [],
				hfList: [],
				comicLists: [],
				// 分页
				pageNy: 0,
				pagevideo: 0,
				pagenovel: 0,
				pagecomic: 0,
				last_page: 100,
				decryptedCache: [], // 存储已解密的 Blob URL
				placeholder: '/static/common/bg_h.png',
				popupShowgg: false,
			}
		},
		onLoad(options) {
			this.searchTxt = options.keyword
			this.getproducts(129)
			this.goNav(1)
			this.name = '搜索结果-' + options.keyword
		},
		onShow() {
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
			this.isWhice = getApp().globalData.isWhice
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
			// 收藏女优
			async getaddActressCollect(id, index) {
				this.nvList[index].is_collect = 1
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
				this.nvList[index].is_collect = 0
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
			async handleLazyLoad(encryptedPath, index) {
				if (typeof encryptedPath !== 'string') {
					return;
				}
				try {
					const url = await decryptImage(encryptedPath);
					this.$set(this.decryptedCache, encryptedPath, url);
				} catch (e) {
					console.error('图片解密失败:', e);
				}
			},
			onReachBottom() {
				if (this.index == 0) {
					this.pageNy++
					this.getactressSearch(this.searchTxt)
				} else if (this.index == 1) {
					this.pagevideo++
					this.getlongVideoSearch(this.searchTxt)
				} else if (this.index == 2) {
					this.pagenovel++
					this.getnovelSearch(this.searchTxt)
				} else {
					this.pagecomic++
					this.getcomicSearch(this.searchTxt)
				}
			},
			goNav(idx) {
				this.index = idx
				if (idx == 0) {
					this.pageNy = 0
					this.getactressSearch(this.searchTxt)
				} else if (idx == 1) {
					this.pagevideo = 1
					this.getlongVideoSearch(this.searchTxt)
				} else if (idx == 2) {
					this.pagenovel = 1
					this.getnovelSearch(this.searchTxt)
				} else {
					this.pagecomic = 1
					this.getcomicSearch(this.searchTxt)
				}
			},
			// 搜索女友列表
			async getactressSearch(val) {
				let searchContent = btoa(unescape(encodeURIComponent(val)))
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						limit: 20,
						page: this.pageNy,
						keyword: searchContent,
					};
					const data = await actressSearch(params);
					this.nvList = data.data.data
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 搜索长视频
			async getlongVideoSearch(val) {
				let searchContent = btoa(unescape(encodeURIComponent(val)))
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						limit: 20,
						page: this.pagevideo,
						keyword: searchContent,
					};

					const data = await longVideoSearch(params);
					this.last_page = data.data.last_page;
					const hfList = this.hfList;
					const originalList = data.data.data;
					const result = [];
					for (let i = 0; i < originalList.length; i++) {
						result.push(originalList[i]);
						if ((i + 1) % 8 === 0 && hfList.length > 0) {
							const adIndex = Math.floor(i / 8) % hfList.length;
							const hfAdItem = {
								...hfList[adIndex],
								type: 'ad'
							};
							result.push(hfAdItem);
						}
					}
					data.data.data = result;

					// data.data.data.forEach((item, index) => {
					// 	if (this.hfList.length > 0) {
					// 		// 添加 hfList 广告（同级字段）
					// 		const hfAdItem = this.hfList[index % this.hfList.length];
					// 		item.hfList = {
					// 			...hfAdItem,
					// 			type: 'ad'
					// 		};
					// 	}
					// });
					this.vidoeList = data.data.data
				} catch (error) {
					console.error('获取首页长视频失败:', error);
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
					}

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 搜索小说
			async getnovelSearch(val) {
				let searchContent = btoa(unescape(encodeURIComponent(val)))
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						limit: 20,
						page: this.pagenovel,
						keyword: searchContent,
					};
					const data = await novelSearch(params);
					this.last_page = data.data.last_page
					this.novelList = data.data.data
					console.log('小说列表', this.novelList)
				} catch (error) {
					console.error('搜索小说:', error);
				}
			},
			// 搜索漫画
			async getcomicSearch(val) {
				let searchContent = btoa(unescape(encodeURIComponent(val)))
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						limit: 20,
						page: this.pagecomic,
						keyword: searchContent,
					};
					const data = await comicSearch(params);
					this.last_page = data.data.last_page
					this.comicLists = data.data.data
					console.log('漫画列表', this.comicLists)
				} catch (error) {
					console.error('搜索小说:', error);
				}
			},

		}
	}
</script>

<style lang="scss" scoped>
	.page {
		height: calc(100% - 300px);

		.sr_nav {
			margin-bottom: 20rpx;

			.sr_nav_li_a {
				font-size: 24rpx;
				border-radius: 10rpx;
				height: 64rpx;
				border: 1px solid $found-btnborder;
				background: $found-btnbg-a;
			}

			.sr_nav_li {
				font-size: 24rpx;
				border-radius: 10rpx;
				height: 64rpx;
				border: 1px solid $found-btnborder;

			}
		}

		.ztList {
			margin-top: -200rpx;
			height: calc(100vh - 80rpx);
		}

		.sr_content {
			.noMessage {
				width: 120rpx;
				height: 170rpx;
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
			}

			.sr_yyList {
				.sr_yyli {
					.sr_yyli_imgBox {
						width: 218rpxs;
						height: 218rpx;
						position: relative;

						.sr_yyli_tx {
							width: 100%;
							height: 100%;
							border-radius: 81rpx;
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