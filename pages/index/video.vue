<template>
	<view class="page" style="overflow: hidden;">
		<view>
			<scroll-view scroll-y="true" :scroll-top="scrollTop" @scroll="handleScroll" :scroll-into-view="toView"
				style="height: 100vh;margin-top: -90rpx;">
				<topgg></topgg>
				<view class="found flex_between">
					<u-icon name="arrow-left" color="#fff" size="16" @click="goback()"></u-icon>
					<view>影片播放</view>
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
				<view class="bzym flex_justifycenter">
					<view class="flex_column">
						<view>
							<span class="text_600 font_hong">本站域名：{{hostUrl}}</span>
							<span class="text_600 font_lan" @click="shareContent()"> 复制 </span>
							<span class="text_400">永久发布页 </span>
							<span class="text_600 font_lan" @click="goPopup()">保存永久访问二维码</span>
						</view>
						<view style="margin-top: 8rpx;">
							<span class="text_400">强荐使用谷歌浏览器 </span>
							<span class="text_400">89看片看片APP </span>
							<span class="text_600 font_lan" @click="goxz()">点击下载</span>
						</view>

					</view>

				</view>
				<view class="playBox">
					<view class="play_gg" v-if="this.ggShow==true && this.videoGgList.length>0">
						<view class="djs_time font_fff text_400">{{djsTime}}秒 <span class="tgBtn"
								@click="stopCountdown()">跳过</span></view>
						<view class="container">
							<u-swiper :list="videoGgList" circular :autoplay="true" :height="230" :radius="0"
								@change="onChange" class="bannerBox">
								<template #default="{ item, index }">
									<view @click="goUrl(item.androidurl,item.id)">
										<image :src="item.imgs" class="list_b_img_bgh bannerImg" />
									</view>
								</template>
							</u-swiper>
						</view>
						<view class="videoBottom flex_center">
							<u-icon name="play-right-fill" color="#FFFFFF" size="16"></u-icon>
						</view>
					</view>
					<div id="player" style="height: 408rpx !important; background: #000;" @click.stop="showControls">
					</div>
					<div class="controls-overlay" id="customControls">
						<u-icon name="rewind-left-fill" color="#eee" size="18" class="control-btn"
							@click="seekBackward()"></u-icon>
						<u-icon name="rewind-right-fill" color="#eee" size="18" class="control-btn"
							@click="seekForward()"></u-icon>
					</div>
					<!-- 收藏栏 -->
					<view class="an_box flex_between" v-if="videoTxt.vod_name">
						<view class="collect flex_justifycenter" @click="goCollect()" v-if="videoTxt.is_collect==0">
							<u-icon name="heart" :color="sc_color" size="16" class="icon_mg"></u-icon>
							收藏
						</view>
						<view class="collect flex_justifycenter" @click="goCollect()" v-else>
							<u-icon name="heart" color="#FC2067" size="16" class="icon_mg"></u-icon>
							已收藏
						</view>
						<view class="an_hr"></view>
						<view class="collect flex_justifycenter" @click="onShareAppMessage()">
							<u-icon name="share" :color="sc_color" size="16" class="icon_mg"></u-icon>
							分享
						</view>
						<!-- <view class="an_hr"></view> -->
						<!-- <view class="collect flex_justifycenter" @click="popupShow=true">
							<image src="/static/common/bc.png" class="icon icon_mg"></image>
							报错
						</view> -->
					</view>
				</view>
				<view class="play_k" v-if="isFixed"></view>
				<zqList class="page_zy"></zqList>
				<u-loading-icon style="margin: 50rpx;" v-if="!videoTxt.vod_name"></u-loading-icon>

				<!-- 视频标题 -->
				<view class="an_videoName text_600 font_000 page_zy">
					{{videoTxt.vod_name}}
				</view>
				<!-- 时间 -->
				<view class="an_lableBox page_zy" v-if="videoTxt.vod_name">
					<!-- <view class="an_lableLi flexBox ">
						<view class="an_lableLi_Name font_400">
							时间
						</view>
						<view class="an_lableLi_content font_600 an_lableLi_border">
							{{videoTxt.create_time}}
						</view>
					</view> -->
					<!-- <view class="an_lableLi flexBox ">
						<view class="an_lableLi_Name" style="padding: 8rpx 0rpx;">
							标签
						</view>
						<view class="an_lableLi_content gird4 an_lableLi_border">
							<view class="lable_li flex_justifycenter lable_li_539F20"
								v-for="(item,index) in videoTxt.tag_params" :key="index"
								@click="goZtdetail(item.id,item.title,0)">{{item.title}}</view>
						</view>
					</view> -->
					<!-- <view class="an_lableLi flexBox">
						<view class="an_lableLi_Name" style="padding: 8rpx 0rpx;">
							分类
						</view>
						<view class="an_lableLi_content flex_center an_lableLi_ct">
							<view class="lable_li flex_justifycenter an_lableLi_ct lable_li_0D9CD5"
								@click="goZtdetail(videoTxt.cate_params.id,this.k_title,1)">
								{{k_title}}
							</view>
							<view class="lable_li flex_justifycenter an_lableLi_ct lable_li_0D9CD5"
								v-for="(item,index) in videoTxt.tag_params" :key="index"
								@click="goZtdetail(item.id,item.title,0)">{{item.title}}</view>
						</view>
					</view> -->
					<view class="txtGg">
						<view class="gird5">
							<view class="txtBox text_400" @click="goUrl(item.androidurl,item.id)"
								v-for="(item,index) in txtJggList" :key="index">
								{{item.name}}
							</view>

						</view>
					</view>
					<view class="flex_center lableBox gird5">
						<view class="lableLi flex_justifycenter" v-for="(item,index) in videoTxt.tag_params"
							:key="index" @click="goZtdetail(item.id,item.title,0)">#{{item.title}}</view>
					</view>
					<view class="txtggList" v-if="this.bottowTxt">
						<ggList :type="3"></ggList>
					</view>
					<view class="zxdzBox text_600 flex_between">
						<view class="ljzxdz">牢记最新地址</view>
						<view class="dzUrl flex_justifycenter" @click="shareContent()">{{hostUrl}}</view>
					</view>
					<view>
						<jggList :id="165" style="margin:12rpx; 0"></jggList>
					</view>
					<view class="txtggList" v-if="this.bottowTxt">
						<ggList :type="3"></ggList>
					</view>


				</view>
				<view class="nyBox" v-if="this.nyList.length>0">
					<view class=" flex_between  page_zy">
						<view class="list_title flex_center  text_600">
							<view class="title_dot bg_color"></view>
							演出女优
						</view>
						<view class="nyNum text_400">共{{this.nyList.length}}位</view>
					</view>
					<view class="nvList page_pd">
						<view class="nvLi padding_zy" v-for="(item,index) in nyList " :key="index"
							@click.stop="goZtdetail(item.id,item.name,2)">
							<view class="nvImgBox">
								<u-lazy-load :image="item.imgs" class="nvImg list_b_img_bgs" />
							</view>

							<view class="nvName">{{item.name}}</view>
							<view class="nvSc border_1px font_FC2067" v-if="item.is_collect==0"
								@click.stop="getaddActressCollect(item.id,index)">
								收藏
							</view>
							<view class="nvSc border_1px font_FC2067" v-else
								@click.stop="getdelActressCollect(item.id,index)">
								已收藏
							</view>
						</view>

					</view>
				</view>
				<view v-if="this.rvList.length>0">
					<avList :isMore="true" :titleShow="true" :key="rvList" :smallShow="true" :list="rvList"
						:indexVal="pageShow">
					</avList>
					<pages v-if="this.last_page>0" :currentPage="page" :totalPage="last_page" @change="onPageChange">
					</pages>
					<zqList class="page_zy"></zqList>
					<bottomVue></bottomVue>

				</view>


			</scroll-view>
			<view id="pageBox"></view>
		</view>

	</view>
	<popup :imgshow="popupfuzhi" :type="9" @closePopup="closegg()"></popup>
	<popup :imgshow="popupShow" :key="popupShow" :type="4" @closePopup="closegg()"></popup>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>

	<easyHover :circle="true" />
	<tabbar></tabbar>
	<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
</template>

<script>
	import ggList from '@/component/ggList.vue';
	import {
		setWithExpiry,
		getWithExpiry
	} from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import zqList from '@/component/zqList.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import topgg from '../../component/topgg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import {
		avDetail,
		addCollect,
		info,
		clickRecord,
		products,
		delActressCollect,
		addActressCollect,
		novelComicData
	} from '/utils/api.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import CryptoJS from "crypto-js";
	import titleNav from '../../component/titleNav.vue';
	import jggList from '../../component/jggList.vue';
	import tabbar from '../../component/tabbar.vue';
	import avList from '../../component/avLists.vue';
	import popup from '../../component/popup.vue';
	import Player from 'xgplayer';
	import pages from '@/component/pages.vue'
	import HlsPlugin from 'xgplayer-hls';
	import 'xgplayer/dist/index.min.css';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	export default {
		components: {
			zqyxList,
			titleNav,
			tabbar,
			jggList,
			avList,
			popup,
			popupGg,
			easyHover,
			pages,
			zqList,
			bottomVue,
			topgg,
			ggList
		},
		data() {
			return {
				sc_color: '#000000',
				floatShow: false,
				toView: '',
				showFixedBanner: true,
				lastScrollTop: 0,
				// 轮播图
				bannerlist: [],
				ehShow: false,
				popupShow: false,
				popupfuzhi: false,
				// 弹窗名字
				popupTitle: '提示',
				name: '影片播放',
				title: '猜你喜欢',
				player: null,
				// 视频信息
				videoTxt: {},
				// 分页 
				page: 1,
				relatedVideoList: [], //相关视频推荐
				rvList: [],
				pageShow: 1, //传到组件的分页
				//视频id
				videoId: '',
				urlShare: '',
				hostUrl: '',
				hfList: [],
				adList: [],
				isFixed: false,
				playBoxTop: 0,
				playBoxHeight: 0,
				last_page: 0,
				nyList: [],
				k_title: '',
				coverImage: '',
				videoGgList: [],
				djsTime: 10,
				timer: null,
				ggShow: false,
				isLoad: false,
				popupShowgg: false,
				istop: true,
				bannerTop: '100rpx',
				ptTxt: 'relative',
				scrollTop: 0,
				isNext: false,
				yhclgg: [],
				isWhice: 4,
				threeggList: [],
				bottowTxt: [],
				txtJggList: [],
				novelAdList: [],
			}
		},
		onLoad(options) {
			this.urlShare = window.location.hostname
			this.videoId = options.id
			this.getproducts(129)
			this.getproducts(122)
			this.getproducts(139)
			this.getproducts(163)
			this.getproducts(164)
			this.getproducts(131)

			this.main()
		},
		onShow() {
			this.bottowTxt = getApp().globalData.txtList
			if (getApp().globalData.isWhice == 5) {
				this.sc_color = '#fff'
			}
			this.isWhice = getApp().globalData.isWhice
			setTimeout(() => {
				if (typeof getApp().$countPageSwitch === 'function') {
					getApp().$countPageSwitch();
				}
				if (getWithExpiry('pageSwitchCount') > 4) {
					setWithExpiry('pageSwitchCount', 0)
					this.popupShowgg = true
				}
			}, 100);
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}


			getInstall()
		},
		onUnload() {
			this.destroyPlayer()
			// this.player.destroy && this.player.destroy(); // 如果有 destroy 方法，调用销毁
			// this.player = null; // 清空引用
		},
		beforeDestroy() {
			this.destroyPlayer()
		},
		mounted() {
			this.hostUrl = getApp().globalData.hostUrl
			// 获取 playBox 的位置和高度
			this.$nextTick(() => {
				uni.createSelectorQuery()
					.select('#pageBox')
					.boundingClientRect(rect => {
						if (rect) {
							this.playBoxTop = rect.top;
							this.playBoxHeight = rect.height;
						}
					})
					.exec();
			});
		},
		methods: {
			goxz() {
				const url = sessionStorage.getItem('xzUrl')
				window.open(url)
			},
			goPopup() {
				this.popupShow = true
			},
			async onShareAppMessage() {
				if (navigator.share) {
					try {
						await navigator.share({
							title: '\u514d\u8d39\u770b\u7247',
							text: '\u514d\u8d39\u770b\u7247-\u8bb0\u5f55\u4e16\u754c\u0020\u8bb0\u5f55\u4f60'+this.hostUrl,
						});
						console.log('分享成功');
					} catch (err) {
						console.error('分享失败', err);
					}
				} else {
					uni.showToast({
						title: '当前浏览器不支持分享',
						icon: 'none'
					});
				}
			},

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
			goTop() {
				this.toView = ''; // 先清空
				this.$nextTick(() => {
					this.toView = 'name'; // 再赋值，触发滚动
				});
			},
			onPageChange(newPage) {
				this.page = Number(newPage);
				this.rvList = []
				this.getVideo(this.videoId, this.page)
				this.scrollTop = 1; // 设置一个非0值触发滚动
				this.$nextTick(() => {
					this.scrollTop = 1200; // 再设置为0，确保滚动到顶部
				});
				// this.goTop()
				// this.cgList = []
				// this.getChiguaList(this.cgListId)
				// 可在此触发接口请求
			},
			closegg() {
				this.popupShow = false
				this.popupShowgg = false
				this.popupfuzhi = false
			},
			async main() {
				try {
					await Promise.all([
						this.getproducts(132),
						this.getproducts(130),
						this.getVideo(this.videoId)
					]);
					const hfList = this.adList;
					const originalList = this.relatedVideoList;
					const result = [];
					for (let i = 0; i < originalList.length; i++) {
						result.push(originalList[i]);

						// 每 4 个插入广告，但排除最后一个元素
						if ((i + 1) % 4 === 0 && hfList.length > 0 && (i + 1) !== originalList.length) {
							const adIndex = Math.floor(i / 4) % hfList.length;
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
			onChange(e) {},
			startCountdown() {
				this.djsTime = 10; // 可根据需求设置初始秒数
				this.timer = setInterval(() => {
					if (this.djsTime > 0) {
						this.djsTime--;
					} else {
						clearInterval(this.timer);
						this.timer = null;
						this.ggShow = false
						// 可执行关闭弹窗、跳转等操作
					}
				}, 1000);
			},
			stopCountdown() {
				this.ggShow = false
			},

			// 收藏女优
			async getaddActressCollect(id, index) {
				this.nyList[index].is_collect = 1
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
				this.nyList[index].is_collect = 0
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

			handleReachBottom() {
				if (this.pageShow != 0) {
					if (this.page < this.last_page || this.page == this.last_page) {
						this.page++
						this.getVideo(this.videoId)
					}
				}
			},
			handleScroll(e) {
				const scrollTop = e.detail.scrollTop;
				const diff = scrollTop - this.lastScrollTop; // 本次与上次的差值

				// 只有当滚动差值超过 100px 时才执行逻辑
				if (Math.abs(diff) >= 100) {
					if (scrollTop === 0) {
						// 回到顶部 → 隐藏轮播图
						this.istop = true;
						this.showFixedBanner = true;
					} else if (diff > 0) {
						// 向下滚动 → 隐藏轮播图
						if (scrollTop >= 1200) {
							this.istop = false;
							this.showFixedBanner = false;
						}
					} else if (diff < 0) {
						// 向上滚动 → 显示轮播图
						if (scrollTop >= 800) { // 这里可以改成你需要的阈值
							this.istop = false;
							this.showFixedBanner = true;
						}
					}

					// 1200rpx 转换成 px
					const rpx2px = uni.getSystemInfoSync().windowWidth / 750;
					const threshold = 1200 * rpx2px;

					if (scrollTop >= threshold) {
						this.bannerTop = '0rpx';
						this.ptTxt = "fixed";
					} else {
						this.ptTxt = "relative";
						this.istop = true;
						this.bannerTop = '120rpx';
					}

					// 更新 lastScrollTop
					this.lastScrollTop = scrollTop;
				}
			},


			encodeBase64(str) {
				const bytes = new TextEncoder().encode(str)
				const binary = Array.from(bytes).map(b => String.fromCharCode(b)).join('')
				return btoa(binary)
			},


			goZtdetail(id, title, num) {
				const encodedTitle = encodeURIComponent(this.encodeBase64(title)) // Base64 编码并进行 URL 编码
				if (num == 0) {
					uni.navigateTo({
						url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=2' + '&num=0'
					});
				} else if (num == 1) {
					uni.navigateTo({
						url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=2' + '&num=1'
					});
				} else if (num == 2) {
					uni.navigateTo({
						url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=1'
					});
				}

			},
			seekForward() {
				if (this.player && this.player.video) {
					this.player.video.currentTime += 10;
				}
			},
			seekBackward() {
				if (this.player && this.player.video) {
					this.player.video.currentTime -= 10;
				}
			},
			// 自动隐藏逻辑
			showControls() {
				const controls = document.getElementById('customControls');
				if (controls) {
					if (controls.style.display == 'flex') {
						controls.style.display = 'none';
					} else {
						controls.style.display = 'flex';
						this.hideTimer = setTimeout(() => {
							controls.style.display = 'none';
						}, 3000);
					}

				}
			},
			shuffleAds(list) {
				for (let i = list.length - 1; i > 0; i--) {
					const j = Math.floor(Math.random() * (i + 1));
					[list[i], list[j]] = [list[j], list[i]];
				}
				return list;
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
					} else if (val == 129) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.adList = data.data.list
					} else if (val == 132) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.videoGgList = this.shuffleAds(data.data.list);
						for (const itema of this.videoGgList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
						if (this.videoGgList.length > 0) {
							this.ggShow = true
							this.startCountdown()
						}
					} else if (val == 122) {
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
					} else if (val == 139) {
						this.yhclgg = data.data.list
					} else if (val == 163) {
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

					} else if (val == 164) {
						this.txtJggList = data.data.list
					}
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			async shareContent() {
				try {
					const params = {};
					const data = await info(params);
					this.hostUrl = data.data.address;
					navigator.clipboard.writeText(this.hostUrl).then(() => {
						this.popupfuzhi = true;
					}).catch(err => {
						uni.showToast({
							title: '复制失败,请手动复制当前网址',
							icon: 'none'
						});
						console.error('复制失败', err);
					});
				} catch (error) {
					console.error('请求失败:', error);
				}
			},

			// 关闭
			closePop() {
				this.popupShow = false
				this.popupfuzhi = false
			},
			// 查看更多
			getMore(val) {
				this.page = 1
				this.pageShow = val.indexVal + 1
				this.tabId = val.id
				this.getVideo(this.videoId)
			},
			// 视频
			initPlayer(url) {
				if (url) {
					const isAndroid = /Android/.test(navigator.userAgent) && /Linux/.test(navigator.platform);
					if (isAndroid) {
						this.player = new Player({
							id: "player",
							url: url, // 替换为你的 m3u8 地址
							playsinline: true,
							// poster: this.coverImage,
							// forceEnableHls: true, // 强制启用 HLS
							// plugins: [HlsPlugin], // 使用 HLS 插件
							useCssFullscreen: true,
							autoplay: false,
							fluid: false,
							isLive: false, // 是否为直播流
							width: '100%',
							height: 204,
							keyboard: {
								seekStep: 10, // 每次快进/后退的秒数，单位：秒
								keyCodeMap: {
									left: {
										code: 37,
										action: 'seekBack'
									}, // ← 后退
									right: {
										code: 39,
										action: 'seek'
									} // → 快进
								}
							},
						});
					} else {
						this.player = new Player({
							id: "player",
							url: url, // 替换为你的 m3u8 地址
							playsinline: true,
							// poster: this.coverImage,
							forceEnableHls: true, // 强制启用 HLS
							plugins: [HlsPlugin], // 使用 HLS 插件
							useCssFullscreen: true,
							autoplay: false,
							fluid: false,
							isLive: false, // 是否为直播流
							width: '100%',
							height: 204,
							keyboard: {
								seekStep: 10, // 每次快进/后退的秒数，单位：秒
								keyCodeMap: {
									left: {
										code: 37,
										action: 'seekBack'
									}, // ← 后退
									right: {
										code: 39,
										action: 'seek'
									} // → 快进
								}
							},
						});
					}
					this.player.resize(); // 重新计算播放器大小
					// this.player.on('play', () => this.$emit('triggerEvent', true));
					this.player.on('play', () => {
						if (Number(localStorage.getItem('userCode')) == 1 || Number(localStorage.getItem(
								'userCode')) == 101) {
							const url = window.location.href;
							const channelCode = new URLSearchParams(url.split('?')[1]).get("channelCode") || 1;
							if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
								this.$emit('triggerEvent', true);
							} else {
								if (this.yhclgg.length > 0) {
									// 三分之一概率跳转广告
									if (Math.random() < 1 / 3) {
										const randomIndex = Math.floor(Math.random() * this.yhclgg.length);
										window.open(this.yhclgg[randomIndex].androidurl)
										getroiClick(this.yhclgg[randomIndex].id)
									} else {
										this.$emit('triggerEvent', true);
									}
								} else {
									this.$emit('triggerEvent', true);
								}
							}
						} else {
							this.$emit('triggerEvent', true);
						}


					});
					this.player.on('pause', () => this.$emit('triggerEvent', false));
					this.player.on("ready", () => {
						const videoEl = document.querySelector("video");
						if (videoEl) {
							videoEl.style.width = "100%";
							videoEl.style.height = "100%";
							videoEl.style.objectFit = "contain";
						}
					});

				}
			},
			destroyPlayer() {
				if (this.player) {
					try {
						// 停止播放（如果有 pause 方法）
						if (typeof this.player.pause === 'function') {
							this.player.pause();
						}

						// 销毁播放器（如果有 destroy 方法）
						if (typeof this.player.destroy === 'function') {
							this.player.destroy();
						}
					} catch (e) {
						console.warn('播放器销毁失败:', e);
					}

					// 清空引用
					this.player = null;
				}

				// 清除 DOM 中的 video 标签资源（可选）
				const videoEl = document.querySelector('video');
				if (videoEl) {
					videoEl.src = '';
					videoEl.load(); // 彻底清空资源
				}
			},

			// 跳转
			goUrl(url, id) {
				if (url == '') {
					return
				}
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
			// 长视频首页
			async getVideo(id) {
				uni.showLoading({
					title: '加载中...'
				});
				try {
					const params = {
						vid: id,
						page: this.page,
						limit: 40,
					};
					const data = await avDetail(params);

					if (data.code == 1) {
						if (this.page == 1) {
							if (this.isNext == false) {
								this.isNext = true
								uni.hideLoading();
								this.isLoad = true
								this.nyList = data.data.video.cast
								this.k_title = data.data.video.cate_params.k_title
								this.videoTxt = data.data.video
								this.last_page = data.data.relatedVideoList.last_page
								this.initPlayer(data.data.video.play_url)
								this.relatedVideoList = data.data.relatedVideoList.data
								if (getApp().globalData.isZt == 4) {
									uni.setNavigationBarTitle({
										title: '4lu-' + this.videoTxt.vod_name
									});
								} else if (getApp().globalData.isZt == 5) {
									uni.setNavigationBarTitle({
										title: 'mfkp-' + this.videoTxt.vod_name
									});
								}


								for (const item of this.nyList) {
									try {
										const {
											url
										} = await decryptImage(item.img);
										item.imgs = url; // 更新图片 URL
									} catch (decryptError) {
										console.error("图片解密失败:", decryptError);
									}
								}

							} else {
								console.log('555')
								const hfList = this.adList;
								const originalList = data.data.relatedVideoList.data;
								const result = [];
								for (let i = 0; i < originalList.length; i++) {
									result.push(originalList[i]);

									// 每 4 个插入广告，但排除最后一个元素
									if ((i + 1) % 4 === 0 && hfList.length > 0 && (i + 1) !== originalList.length) {
										const adIndex = Math.floor(i / 10) % hfList.length;
										const hfAdItem = {
											...hfList[adIndex],
											type: 'ad'
										};
										result.push(hfAdItem);
									}
								}
								this.rvList = result
								uni.hideLoading();
							}
						} else {

							const hfList = this.adList;
							const originalList = data.data.relatedVideoList.data;
							const result = [];
							for (let i = 0; i < originalList.length; i++) {
								result.push(originalList[i]);

								// 每 4 个插入广告，但排除最后一个元素
								if ((i + 1) % 4 === 0 && hfList.length > 0 && (i + 1) !== originalList.length) {
									const adIndex = Math.floor(i / 10) % hfList.length;
									const hfAdItem = {
										...hfList[adIndex],
										type: 'ad'
									};
									result.push(hfAdItem);
								}
							}
							this.rvList = result
							uni.hideLoading();
						}
					}
				} catch (error) {
					console.error('请求失败:', error);
				}
			},


			// 收藏
			async goCollect(id, index) {
				if (this.videoTxt.is_collect == 0) {
					this.videoTxt.is_collect = 1
				} else {
					this.videoTxt.is_collect = 0
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						vid: this.videoTxt.vid,
					};
					const data = await addCollect(params);


				} catch (error) {
					console.error('请求失败:', error);
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.page {
		.fixed-banner {
			// position: fixed;
			// top: 0rpx;
			left: 0;
			width: 100%;
			z-index: 999999;
			background: $color-bg;

			/* 关键：淡入淡出 */
			.bannerBox {
				background: $color-bg !important;
				width: 100%;
				aspect-ratio: 375 / 118;
				padding: 10rpx 0;
				object-fit: cover;
				height: 238rpx !important;

				.bannerImg {
					width: 100% !important;
					height: 238rpx !important;
					object-fit: cover;
					aspect-ratio: 375 / 118 !important;

				}

				.bannerImg ::v-deep img {
					width: 100% !important;
					height: 238rpx !important;
					aspect-ratio: 375 / 118 !important;
					object-fit: cover !important;
				}
			}
		}

		:deep(.slide-fade-enter-active),
		:deep(.slide-fade-leave-active) {
			transition: all 1s ease-in-out;
		}

		/* 进入初始状态：透明 + 上移 */
		:deep(.slide-fade-enter-from) {
			opacity: 1;
			transform: translateY(-205px);
		}

		/* 进入结束状态：不透明 + 归位 */
		:deep(.slide-fade-enter-to) {
			opacity: 1;
			transform: translateY(0);
		}

		/* 离开初始状态：不透明 + 归位 */
		:deep(.slide-fade-leave-from) {
			opacity: 1;
			transform: translateY(0);
		}

		/* 离开结束状态：透明 + 上移 */
		:deep(.slide-fade-leave-to) {
			opacity: 1;
			transform: translateY(-205px);
		}

		.container {
			.zwf {
				height: 205px;
				background: $color-bg;
			}

			.bannerBox {
				width: 100%;
				aspect-ratio: 375 / 205;
				padding: 10rpx 0;
				object-fit: cover;

				.bannerImg {
					width: 100% !important;
					object-fit: cover;
					aspect-ratio: 375 / 205 !important;

				}

				.bannerImg ::v-deep img {
					// width: 100% !important;
					// height:180rpx !important;
					aspect-ratio: 375 / 205 !important;
					object-fit: cover !important;
				}
			}
		}

		.play-box {
			background-color: #fff;
			width: 100%;
			transition: all 0.3s ease;
		}

		.fixed {
			position: fixed !important;
			top: 80rpx;
			z-index: 9999;
		}

		.play_k {
			width: 100%;
			height: 300rpx;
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

		.bzym {
			padding: 16rpx 0;
			font-size: 20rpx;
			margin: 24rpx 24rpx 72rpx 24rpx;
			border-radius: 16rpx;
			border: 1px solid #F6D9CF;
			background: #FFF7F1;

			.font_lan {
				color: #2036FC;
			}

			.font_hong {
				color: #FC2067;
			}
		}

		.found {
			margin: 64rpx 0;
			padding: 0 20rpx;
			width: 100%;
			height: 80rpx;
			color: #FFFFFF;
			background: #FC2067;
		}

		.playBox {
			margin-top: 20rpx;
			position: relative;


			.play_gg {
				position: absolute;
				top: 0;
				z-index: 99999;
				width: 100%;
				height: 420rpx;

				.djs_time {
					position: absolute;
					top: 0rpx;
					right: 0rpx;
					z-index: 99999;
					background: #000000B2;
					padding: 7rpx 24rpx;
					font-size: 24rpx;

					.tgBtn {
						color: #FFAE00;
						text-decoration: underline;
						font-size: 24rpx;
					}


				}

				.container {
					position: absolute;
					top: 0;
					width: 100%;
					height: 408rpx;
					overflow: hidden;

					.zwf {
						height: 205px;
						background: $color-bg;
					}

					.bannerBox {
						width: 100%;
						// height: 408rpx !important;
						aspect-ratio: 644 / 396;
						height: 100% !important;
						object-fit: cover;

						.bannerImg {
							width: 100% !important;
							height: 235px !important;
							/* 添加这一行 */
							object-fit: cover;
							// aspect-ratio: 375 / 205 !important;

						}

						.bannerImg ::v-deep img {
							width: 100% !important;
							height: 100% !important;
							/* 添加这一行 */
							object-fit: cover;
						}
					}
				}

				.videoBottom {
					padding-left: 20rpx;
					position: absolute;
					bottom: 0;
					width: calc(100% - 20rpx);
					height: 76rpx;
					z-index: 99999;
					background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%);

				}

				.swiper {
					height: 410rpx;
				}
			}

			.controls-overlay {
				position: absolute;
				z-index: 9999999999999999;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				display: flex;
				gap: 20px;
				opacity: 1;
				transition: opacity 0.5s;
				pointer-events: auto;
				display: none;

				/* 让视频控制不被遮挡 */
				.control-btn {
					pointer-events: auto;
					background-color: rgba(0, 0, 0, 0.4);
					color: white;
					width: 40px;
					height: 40px;
					border-radius: 50%;
					cursor: pointer;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}
		}

		.an_box {
			padding: 16rpx 0 24rpx 0;

			.an_hr {
				width: 2rpx;
				height: 48rpx;
				background: $read-hr;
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

		.an_hfgg {
			aspect-ratio: 351 / 82;

			.an_hfggImg {
				width: 100%;
				height: 100%;
			}
		}

		.an_videoName {
			font-size: 30rpx;
		}

		.an_lableBox {
			margin-bottom: 20rpx;

			.txtGg {
				margin: 16rpx 0;

				.txtBox {
					font-size: 24rpx;
					color: #C90B68;
					padding: 11rpx 16rpx;
					border-radius: 8rpx;
					border: 1px solid #FED1E7;
				}
			}

			.lableBox {
				margin-top: 16rpx;

				.lableLi {
					color: #FFF;
					font-size: 24rpx;
					border-radius: 8rpx;
					background: #629DF4;
					height: 56rpx;
				}
			}

			.txtggList {
				margin: 16rpx 0;

				.txt_lan {
					height: 56rpx;
					font-size: 24rpx;
					border-radius: 108rpx;
					background: #E9EDFF;
					color: #495697;
				}

				.txt_fen {
					height: 56rpx;
					font-size: 24rpx;
					border-radius: 108rpx;
					background: #FFF1ED;
					color: #CE5127;
				}
			}

			.zxdzBox {
				color: #FC2067;
				font-size: 24rpx;
				padding: 0 24rpx;
				margin: 24rpx 0;

				.ljzxdz {}

				.dzUrl {
					width: 70%;
					height: 48rpx;
					border-radius: 132rpx;
					background: #FFF2F6;
				}
			}

			.an_lableLi {
				align-items: flex-start;
				padding-top: 16rpx;

				.an_lableLi_Name {
					width: 60rpx;
					color: #999999;
					font-size: 24rpx;
					margin-right: 20rpx;
					padding: 4rpx 0rpx;
				}

				.an_lableLi_content {
					font-size: 28rpx;
					color: #666666;
					padding-bottom: 16rpx;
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
						padding: 4rpx 14rpx;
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

		.nyBox {
			.list_title {

				.title_dot {
					width: 6rpx;
					height: 30rpx;
					border-radius: 4rpx;
					margin-right: 16rpx;
				}
			}

			.nyNum {
				font-size: 24rpx;
				color: #ccc;
			}

			.nvList {
				display: flex;
				gap: 10rpx;
				overflow: scroll;

				.nvLi {
					display: flex;
					flex-direction: column;
					align-items: center;

					.nvImgBox {
						width: 128rpx;
						height: 128rpx;
						position: relative;
						overflow: hidden;

						.nvImg {
							width: auto !important;
							height: 100%;
							/* 高度自动按比例缩放 */
							object-fit: cover;
							border-radius: 50% !important;
							display: block;
						}

					}

					.nvName {
						font-size: 28rpx;
					}

					.nvSc {
						font-size: 28rpx;
						margin-top: 8rpx;
						padding: 4rpx 18rpx;
						border-radius: 40rpx;
					}

				}
			}
		}

		.noText {
			text-align: center;
			line-height: 100rpx;
			color: #999999;
			font-size: 24rpx;
		}
	}
</style>