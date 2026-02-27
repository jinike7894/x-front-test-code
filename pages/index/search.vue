<template>
	<view class="page content">
		<view class="search page_pd flex_between bg_fff ">
			<view class="search_left flex_between">
				<view class="flex_center">
					<u-icon name="search" color="#AAAAAA" size="18" class="search_icon"></u-icon>
					<input placeholder="搜索" v-model="searchContent" />
				</view>
				<view class="flexBox">
					<view class="flex_center" style="gap: 4rpx;">
						<view class="lable_li" @click="goSearch(1,item)" v-for="(item,index) in keyList" :key="index">
							{{item}}
						</view>
					</view>
					<view class="search_btn font_400 flex_justifycenter" @click="goSearch(0)">
						<u-icon name="search" color="#ffffff" size="18" class="eye"></u-icon>
						搜索
					</view>
				</view>

			</view>
			<u-icon name="close-circle" color="#E7E7E7" size="34" @click="goDelete()"></u-icon>
		</view>
		<!-- 历史记录 -->
		<view class="search_list" v-if="false">
			<view class="search_title page_zy flex_between">
				<view class="list_title flex_center text_600 ">
					<view class="title_dot bg_color"></view>
					历史搜索
				</view>
				<view class="list_title_right flex_justifycenter font_400" @click="deleteHistory()">
					清空
					<u-icon name="trash-fill" color="#AAAAAA" size="18"></u-icon>
				</view>
			</view>
			<view class="noHistory page_zy font_400" v-if="historyList.length==0">
				没有搜寻纪录~
			</view>
			<view class="history_list page_zy font_400 flexBox" v-else>
				<view class="history_list_li" v-for="item in historyList" @click="goSearch(1,item)">{{item}}</view>
			</view>
		</view>

		<!-- tag分类 -->
		<view class="search_list" v-if="false" v-for="(item,index) in tagList" :key="index">
			<view class="search_title page_zy flex_between">
				<view class="list_title flex_center text_600 ">
					<view class="title_dot bg_color"></view>
					{{item.title}}
					<zqList :type="1"></zqList>
				</view>
			</view>
			<view class="history_list page_zy font_400 flexBox">
				<view class="list_li border_1px font_FC2067" v-for="(itema,indexa) in item.tagList" :key="indexa"
					@click="goZtdetail(itema.tag_id,itema.title)">{{itema.title}}</view>

			</view>
		</view>
		<!-- 历史记录 -->
		<view class="search_list">
			<view class="search_title page_zy flex_between">
				<view class="list_title flex_center text_600 ">
					<view class="title_dot bg_color"></view>
					热门标签
				</view>
				<view class="list_title_right flex_justifycenter font_400" @click="changetag()">
					换一批
					<u-icon name="reload" :color="changce" size="18"></u-icon>
				</view>
			</view>
			<view class="history_list page_zy font_400 flexBox">
				<view class="history_list_li flex_justifycenter" v-for="(item,index) in tagHotList" :key="index"
					@click="goZtdetail(item.id,item.title)">
					{{item.title }}
					<image src="/static/common/tagHot.png" class="tagHot" v-if="index < 3"></image>
				</view>
			</view>
		</view>
		<zqList class="page_zy"></zqList>

		<!-- 热榜 -->
		<view class="hotList">
			<!-- tag -->
			<view class="hotTag gird4 page_pd">
				<view :class="tagInd==0?'hotLi_a text_600':'hotLi text_400'" @click="goChange(0)">视频榜</view>
				<view :class="tagInd==1?'hotLi_a text_600':'hotLi text_400'" @click="goChange(1)">漫画榜</view>
				<view :class="tagInd==2?'hotLi_a text_600':'hotLi text_400'" @click="goChange(2)">小说榜</view>
				<view :class="tagInd==3?'hotLi_a text_600':'hotLi text_400'" @click="goChange(3)">女优榜</view>
			</view>
			<view class="hotliBox " v-if="tagInd==0">
				<view class="flex_justifycenter" style="width: 100%;" v-if="vidList.length==0">
					<u-loading-icon style="margin: 50rpx;"></u-loading-icon>
				</view>

				<view class="hotli page_pd" v-for="(item,index) in vidList" :key="index">
					<view class="hotName text_600">{{item.title}}</view>
					<view class="videoList" v-for="(itema,indexa) in item.videoLista" :key="indexa">
						<view class="videoLi flexBox" v-if="itema.type=='ad'" @click="goUrl(itema.androidurl,itema.id)">
							<view class="imgBox">
								<view class="listNum flex_justifycenter text_600" style="background: #525252;"
									v-if="indexa>2">{{indexa+1}}</view>
								<image :src="itema.imgs" class="imgCover list_b_img_bgh"></image>
							</view>
							<view class="videoName text_400">
								{{itema.name}}
							</view>
						</view>
						<view class="videoLi flexBox" v-else @click.stop="goVideo(itema.vid,0)">
							<view class="imgBox">
								<view class="listNum flex_justifycenter text_600" style="background: #FF000D;"
									v-if="indexa==0">{{indexa+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #FF5E00;"
									v-if="indexa==1">{{indexa+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #E0C600;"
									v-if="indexa==2">{{indexa+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #525252;"
									v-if="indexa>2">{{indexa+1}}</view>
								<image :src="itema.imgs" class="imgCover list_b_img_bgh"></image>
							</view>
							<view class="videoName text_400">
								{{itema.vod_name}}
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="hotliBox" v-if="tagInd==1">
				<view class="flex_justifycenter" style="width: 100%;" v-if="comicList.length==0">
					<u-loading-icon style="margin: 50rpx;"></u-loading-icon>
				</view>
				<view class="novelList page_pd">
					<view v-for="(item,index) in comicList" :key="index">
						<view class="novelLi flexBox" v-if="item.type=='ad'" @click="goUrl(item.androidurl,item.id)">
							<view class="novelcover">
								<view class="listNum flex_justifycenter text_600" style="background: #FF000D;"
									v-if="index==0">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #FF5E00;"
									v-if="index==1">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #E0C600;"
									v-if="index==2">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #525252;"
									v-if="index>2">{{index+1}}</view>
								<image :src="item.imgs" class="cover list_b_img_bgs"></image>
							</view>
							<view class="novelBox flexBox">
								<view class="novelTitle ">
									<view class="novelName text_600">{{item.name}}</view>
								</view>
							</view>
						</view>
						<view class="novelLi flexBox" v-else @click.stop="goVideo(item.id,1)">
							<view class="novelcover">
								<view class="listNum flex_justifycenter text_600" style="background: #FF000D;"
									v-if="index==0">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #FF5E00;"
									v-if="index==1">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #E0C600;"
									v-if="index==2">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #525252;"
									v-if="index>2">{{index+1}}</view>
								<image :src="item.imgs" class="cover list_b_img_bgs"></image>
							</view>
							<view class="novelBox flexBox">
								<view class="novelTitle ">
									<view class="novelName text_600">{{item.title}}</view>
									<view class="novelml text_400">共{{item.chapterNum}}章</view>
								</view>
								<view class="novelWatch">{{formatToWan()}}万次观看</view>
							</view>
						</view>

					</view>

				</view>
			</view>
			<view class="hotliBox" v-if="tagInd==2">
				<view class="flex_justifycenter" style="width: 100%;" v-if="novelList.length==0">
					<u-loading-icon style="margin: 50rpx;"></u-loading-icon>
				</view>
				<view class="novelList page_pd">
					<view v-for="(item,index) in novelList" :key="index">
						<view class="novelLi flexBox" v-if="item.type=='ad'" @click="goUrl(item.androidurl,item.id)">
							<view class="novelcover">
								<view class="listNum flex_justifycenter text_600" style="background: #FF000D;"
									v-if="index==0">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #FF5E00;"
									v-if="index==1">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #E0C600;"
									v-if="index==2">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #525252;"
									v-if="index>2">{{index+1}}</view>
								<image :src="item.imgs" class="cover list_b_img_bgs"></image>
							</view>
							<view class="novelBox flexBox">
								<view class="novelTitle ">
									<view class="novelName text_600">{{item.name}}</view>
								</view>
							</view>
						</view>
						<view class="novelLi flexBox" v-else @click.stop="goVideo(item.id,2)">
							<view class="novelcover">
								<view class="listNum flex_justifycenter text_600" style="background: #FF000D;"
									v-if="index==0">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #FF5E00;"
									v-if="index==1">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #E0C600;"
									v-if="index==2">{{index+1}}</view>
								<view class="listNum flex_justifycenter text_600" style="background: #525252;"
									v-if="index>2">{{index+1}}</view>
								<image :src="item.imgs" class="cover list_b_img_bgs"></image>
							</view>
							<view class="novelBox flexBox">
								<view class="novelTitle ">
									<view class="novelName text_600">{{item.title}}</view>
									<view class="novelml text_400">共{{item.chapterNum}}章</view>
								</view>
								<view class="novelWatch">{{formatToWan(item.downnum)}}万次观看</view>
							</view>
						</view>
					</view>


				</view>
			</view>

			<view class="sr_content" v-if="tagInd==3">
				<view class="flex_justifycenter" style="width: 100%;" v-if="nyList.length==0">
					<u-loading-icon style="margin: 50rpx;"></u-loading-icon>
				</view>
				<view class="sr_yyList gird3 page_pd">
					<view class="sr_yyli " v-for="(item,index) in nyList" :key="index">
						<view class="sr_yyli_imgBox" @click.stop="goZtdetail(item.id,item.name)">
							<view class="listNum flex_justifycenter text_600" style="background: #FF000D;"
								v-if="index==0">{{index+1}}</view>
							<view class="listNum flex_justifycenter text_600" style="background: #FF5E00;"
								v-if="index==1">{{index+1}}</view>
							<view class="listNum flex_justifycenter text_600" style="background: #E0C600;"
								v-if="index==2">{{index+1}}</view>
							<view class="listNum flex_justifycenter text_600" style="background: #525252;"
								v-if="index>2">{{index+1}}</view>
							<image :src="item.imgs" class="sr_yyli_tx list_b_img_bgs"></image>
						</view>
						<view class="sr_yyli_name text_600 ">{{item.name}}</view>
					</view>
				</view>

			</view>
			<bottomVue></bottomVue>
			<view style="width:100%;height: 100rpx;"></view>
		</view>



	</view>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true" />
	<tabbar :pageNum="2"></tabbar>
	<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
</template>
<script>
	import { setWithExpiry, getWithExpiry } from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import {
		getroiClick,
	} from '@/utils/clickLog.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import zqList from '@/component/zqList.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		tagList,
		keywords,
		actorList,
		tagHot,
		tagBatch,
		searchVideo,
		searchComic,
		searchNovel,
		products
	} from '/utils/api.js';
	import tabbar from '../../component/tabbar.vue';
	export default {
		components: {
			zqyxList,
			tabbar,
			popupGg,
			easyHover,
			zqList,
			bottomVue
		},
		data() {
			return {
				changce:'#FC2067',
				floatShow: false,
				// 搜索内容
				searchContent: '',
				// 历史记录
				historyList: [],
				// 标签列表
				tagList: [],
				keyList: [],
				popupShow: false,
				popupShowgg: false,
				tagInd: 0,
				nyList: [], //女友列表
				tagHotList: [], //热门标签列表
				videoList: [], //视频列表
				comicList: [], //漫画列表
				novelList: [], //小说列表
				spggList: [], //视频广告列表
				vidList: [], //展示的视频列表
				xsggList: [], //小说广告
			}
		},
		onLoad() {
			// 获取本地历史记录
			this.historyList = uni.getStorageSync('search_history') || [];
			// this.gettagList()
			this.getKeywords()
			this.gettagHot()
			this.getproducts(131),
				Promise.all([
					this.getproducts(133),
					this.getsearchVideo()
				])
				.then(async () => {
					for (const itema of this.videoList) {
						// 插入广告
						const videos = itema.videoLista;
						const ads = this.spggList;
						const result = [];

						let adIndex = 0;
						for (let i = 0; i < videos.length; i++) {
							result.push(videos[i]);

							// 每 4 个视频插入一个广告
							if ((i + 1) % 3 === 0 && adIndex < ads.length) {
								result.push({
									...ads[adIndex],
									type: 'ad'
								});
								adIndex++;
							}
						}
						itema.videoLista = result;
					}

					this.vidList = this.videoList

					for (const itema of this.vidList) {
						// 解密图片
						for (const itemb of itema.videoLista) {
							if (itemb.type == 'ad') {
								
							} else {
								try {
									const {
										url
									} = await decryptImage(itemb.enpic);
									itemb.imgs = url; // 更新图片 URL
								} catch (decryptError) {
									console.error("图片解密失败:", decryptError);
								}
							}

						}
					}


					console.log("视频和广告处理完成 ✅", this.videoList);
				})
				.catch(err => {
					console.error("有方法执行失败:", err);
				});


		},
		onShow() {
			if(getApp().globalData.isWhice==5){
				this.changce='#39EF7F'
				
			}
			getApp().$countPageSwitch();
			if(getWithExpiry('pageSwitchCount') > 4){
				setWithExpiry('pageSwitchCount', 0) 
				this.popupShowgg = true
			}
			
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
			
			getInstall()
		},

		methods: {
			formatToWan() {
				const num = Math.floor(Math.random() * 90) + 10;
				return num.toString();
			},
			// 跳转
			goUrl(url, id) {
				// this.goClick(id)
				window.open(url)
				getroiClick(id)
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 133) {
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
					} else if (val == 131) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.xsggList = data.data.list
						for (const itema of this.xsggList) {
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
			//下一步
			goVideo(id, val) {
				if (val == 0) {
					uni.navigateTo({
						url: '/pages/index/video?id=' + id
					});
				} else if (val == 1) {
					uni.navigateTo({
						url: '/pages/comic/comicRead?isLable' + "=1" + '&id=' + id
					});
				} else if (val == 2) {
					uni.navigateTo({
						url: '/pages/comic/comicRead?isLable' + "=2" + '&id=' + id
					});
				}

			},
			goZtdetail(id, title) {
				const encodedTitle = encodeURIComponent(this.encodeBase64(title))
				uni.navigateTo({
					url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=1'
				});
			},
			goChange(val) {
				this.tagInd = val
				if (val == 1) {
					if (this.comicList.length == 0) {
						this.getsearchComic()
					}

				} else if (val == 2) {
					if (this.novelList.length == 0) {
						this.getsearchNovel()
					}
				} else if (val == 3) {
					if (this.nyList.length == 0) {
						this.getActorList()
					}

				}
			},
			closeFloat() {
				this.floatShow = false
			},
			closegg() {
				this.popupShowgg = false
			},
			async getKeywords() {
				try {
					const params = {};
					const data = await keywords(params);
					this.keyList = data.data
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			encodeBase64(str) {
				const bytes = new TextEncoder().encode(str)
				const binary = Array.from(bytes).map(b => String.fromCharCode(b)).join('')
				return btoa(binary)
			},
			goZtdetail(id, title) {
				const encodedTitle = encodeURIComponent(this.encodeBase64(title))
				uni.navigateTo({
					url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=2' + '&num=0'
				});
			},
			// 搜索
			goSearch(val, name) {
				if (val == 0) {
					if (this.searchContent) {
						this.historyList.unshift(this.searchContent)
						const history = this.historyList.slice(0, 10); // 最多保留10条
						uni.setStorageSync('search_history', history);
						uni.navigateTo({
							url: '/pages/index/searchResult?keyword=' + this.searchContent
						});
					}
				} else {
					uni.navigateTo({
						url: '/pages/index/searchResult?keyword=' + name
					});
				}

			},
			// 删除历史记录
			deleteHistory() {
				this.historyList = []
				uni.removeStorageSync('search_history');
			},
			goDelete() {
				uni.navigateBack();
			},
			// 获取搜索页标签
			async gettagList() {
				try {
					const params = {};
					const data = await tagList(params);
					this.tagList = data.data.tag
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 获取搜索页标签
			async getActorList() {
				try {
					const params = {};
					const data = await actorList(params);
					console.log(data, 'actorList')
					this.nyList = data.data
					for (const itema of this.nyList) {
						try {
							const {
								url
							} = await decryptImage(itema.img);
							itema.imgs = url; // 更新图片 URL

						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 获取搜索页标签
			async gettagHot() {
				try {
					const params = {};
					const data = await tagHot(params);
					console.log(data, 'tagHotList')
					this.tagHotList = data.data

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			async changetag() {
				try {
					const params = {};
					const data = await tagBatch(params);
					console.log(data, 'tagHotList')
					this.tagHotList = data.data

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			async getsearchVideo() {
				try {
					const params = {};
					const data = await searchVideo(params);
					console.log(data, 'videoList')
					this.videoList = data.data.video
					for (const itema of this.videoList) {
						// 转成数组
						itema.videoLista = JSON.parse(itema.videoList);
					}

				} catch (error) {
					console.error('获取搜索视频失败:', error);
				}
			},

			async getsearchComic() {
				try {
					const params = {};
					const data = await searchComic(params);
					const videos = data.data;
					const ads = this.xsggList;
					const result = [];
					let adIndex = 0;
					for (let i = 0; i < videos.length; i++) {
						result.push(videos[i]);

						// 每 4 个视频插入一个广告
						if ((i + 1) % 3 === 0 && adIndex < ads.length) {
							result.push({
								...ads[adIndex],
								type: 'ad'
							});
							adIndex++;
						}
					}
					console.log(result, 'result')
					this.comicList = result;
					for (const itema of this.comicList) {
						if (itema.type == 'ad') {} else {
							try {
								const {
									url
								} = await decryptImage(itema.enpic);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					}
				} catch (error) {
					console.error('获取搜索漫画失败:', error);
				}
			},
			async getsearchNovel() {
				try {
					const params = {};
					const data = await searchNovel(params);
					// 插入广告
					const videos = data.data;
					const ads = this.xsggList;
					const result = [];
					let adIndex = 0;
					for (let i = 0; i < videos.length; i++) {
						result.push(videos[i]);

						// 每 4 个视频插入一个广告
						if ((i + 1) % 3 === 0 && adIndex < ads.length) {
							result.push({
								...ads[adIndex],
								type: 'ad'
							});
							adIndex++;
						}
					}
					console.log(result, 'result')
					this.novelList = result;
					for (const itema of this.novelList) {
						if (itema.type == 'ad') {} else {
							try {
								const {
									url
								} = await decryptImage(itema.enpic);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					}
				} catch (error) {
					console.error('获取搜索漫画失败:', error);
				}
			},
		}
	}
</script>
<style lang="scss" scoped>
	.content {
		padding-bottom: 120rpx;
	}

	.search {
		position: fixed;
		top: 0;
		width: calc(100% - 24rpx);
		z-index: 99;

		.search_left {
			background: $search-bg;
			padding-left: 28rpx;
			border-radius: 32rpx;
			height: 68rpx;
			width: 85%;

			input {
				color: $video-fontColor;
				width: 150rpx;
			}

			.lable_li {
				display: inline-block;
				background-color: $hotCi-bgColor;
				border-radius: 66rpx;
				padding: 4rpx;
				font-family: PingFang SC;
				font-weight: 400;
				font-size: 24rpx;
				text-align: center;
				color: #818181;
			}

			.search_icon {
				margin-right: 16rpx;
			}

			.search_btn {
				width: 120rpx;
				float: right;
				height: 68rpx;
				border-radius: 112rpx;
				background: $btn-color;
				font-size: 26rpx;
				color: #FFFFFF;
				padding: 0 20rpx;
			}
		}


	}

	.search_list {
		.search_title {
			margin: 24rpx 0 16rpx 0;

			.list_title {
				color:$title-fontColor;
				margin-bottom: 16rpx;
				font-size: 28rpx;

				.title_dot {
					width: 6rpx;
					height: 30rpx;
					border-radius: 4rpx;
					margin-right: 16rpx;
				}
			}

			.list_title_right {
				height: 34rpx;
				font-size: 24rpx;
				color: $primary-color;
			}
		}

		.noHistory {
			font-size: 28rpx;
			color: #AAAAAA;
		}

		.history_list {
			gap: 10rpx;
			flex-wrap: wrap;

			.history_list_li {
				background: $search-Hotbg;
				padding: 8rpx 32rpx;
				border-radius: 88rpx;
				color: $xsmh-fontColor;
				text-align: center;
				font-family: "PingFang SC";
				font-size: 26rpx;
				font-style: normal;
				font-weight: 400;
				line-height: normal;

				.tagHot {
					margin-left: 8rpx;
					width: 24rpx;
					height: 24rpx;
				}
			}

			.list_li {
				font-size: 26rpx;
				padding: 8rpx 32rpx;
				border-radius: 88rpx;
			}
		}
	}

	.hotList {
		margin-bottom: 100rpx;

		.hotTag {
			.hotLi {
				color: #AAA;
				font-size: 32rpx;
			}

			.hotLi_a {
				color: $primary-color;
				font-size: 32rpx;
			}
		}

		.hotliBox {
			width: 100%;
			overflow: scroll;
			display: flex;

			// gap: 16rpx;
			.hotli {
				width: 540rpx;
				border-radius: 20rpx;
				background:$spb-bg;
				margin: 0 8rpx;

				.hotName {
					font-size: 28rpx;
					margin-bottom: 16rpx;
					color: $video-fontColor;
				}

				.videoList {
					.videoLi {
						margin-bottom: 24rpx;

						.imgBox {
							width: 160rpx !important;
							height: 90rpx !important;
							position: relative;
							margin-right: 12rpx;

							.listNum {
								position: absolute;
								top: 0;
								width: 24rpx;
								height: 24rpx;
								border-radius: 4rpx;
								background: #FF000D;
								z-index: 9;
								color: #fff;
								font-size: 20rpx;
							}

							.imgCover {
								width: 100%;
								height: 100%;
							}
						}

						.videoName {
							display: -webkit-box;
							-webkit-box-orient: vertical;
							-webkit-line-clamp: 2;
							overflow: hidden;
							text-overflow: ellipsis;
							line-height: 1.5;
							max-height: calc(1.5em * 2);
							width: 320rpx;
							color: $video-fontColor;
							font-size: 24rpx;
						}
					}

				}
			}

			.novelList {

				.novelLi {
					margin-bottom: 16rpx;

					.novelcover {
						border-radius: 8rpx;
						width: 120rpx;
						height: 172rpx;
						aspect-ratio: 30/43;
						position: relative;
						margin-right: 24rpx;

						.cover {
							border-radius: 8rpx;
							width: 100%;
							height: 100%;
						}

						.listNum {
							position: absolute;
							top: 0;
							width: 24rpx;
							height: 24rpx;
							border-radius: 4rpx;
							z-index: 9;
							color: #fff;
							font-size: 20rpx;
						}
					}

					.novelBox {
						flex-direction: column;
						justify-content: space-between;

						.novelTitle {
							.novelml {
								margin-top: 8rpx;
								color: #999;
							}

							.novelName {
								color:$video-fontColor;
							}

							font-size: 24rpx;

						}

						.novelWatch {
							font-size: 24rpx;
							color: #999;
						}
					}
				}
			}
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

						.listNum {
							position: absolute;
							top: 0;
							width: 24rpx;
							height: 24rpx;
							border-radius: 4rpx;
							background: #FF000D;
							z-index: 9;
							color: #fff;
							font-size: 20rpx;
						}

						/* 深度穿透 uni-image 内部 div（Vue scoped 样式） */
						::v-deep uni-image>div {
							background-size: 100% !important;
						}
					}

					.sr_yyli_name {
						color: $video-fontColor;
						font-size: 24rpx;
						text-align: center;
					}

				}
			}
		}

	}
</style>