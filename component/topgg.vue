<template>
	<view>
		<view class="container" :style="margin==0?'margin-top:180rpx;':'margin-top:90rpx;'">
			<u-swiper :list="bannerlist" circular :autoplay="true" :radius="0" @change="onChange" class="bannerBox">
				<template #default="{ item, index }">
					<view class="yhclggsj" @click="goUrl(item.androidurl,item.id)">
						<image :src="item.imgs" class="list_b_img_bgh bannerImg" />
					</view>
				</template>
			</u-swiper>
		</view>
		<view class="urlBox flex_justifycenter" @click="shareContent()">
			<image src="/static/topgg/urlBg.png" class="urlBg"></image>
			<view class="urlTxt text_600">{{hostUrl}}</view>
		</view>
		<view class="topnav">
			<view class="topjpfx">
				<view class="jpfxLeft flex_column">
					<image class="jptjimg" src="/static/topgg/jptj.png"></image>
					<view class="jptjtxt text_400">{{jptj}}</view>
				</view>
				<view class="topRight gird4">
					<view class="jptjRight text_400" v-for="(item,index) in videoList" :key="index"
						@click="goZtdetail(item.id,item.title,1)">🔥{{item.title}}
					</view>

				</view>
			</view>
			<view class="topjpfx topbg">
				<view class="jpfxLeft flex_column">
					<image class="jptjimg" src="/static/topgg/zxdy.png"></image>
					<view class="jptjtxt text_400">{{zxdy}}</view>
				</view>
				<view class="topRight gird4">
					<view class="jptjRight text_400" v-for="(item,index) in tagList" :key="index"
						@click="goZtdetail(item.id,item.title,0)">{{item.title}}
					</view>

				</view>
			</view>
			<view class="topjpfx">
				<view class="jpfxLeft flex_column">
					<image class="jptjimg" src="/static/topgg/qsxs.png"></image>
					<view class="jptjtxt text_400">{{qsxs}}</view>
				</view>
				<view class="topRight gird4">
					<view class="jptjRight text_400" v-for="(item,index) in novelList" @click="goxsmh(item.id,0)"
						:key="index">
						{{item.title}}
					</view>

				</view>
			</view>
			<view class="topjpfx topbg">
				<view class="jpfxLeft flex_column">
					<image class="jptjimg" src="/static/topgg/xxmh.png"></image>
					<view class="jptjtxt text_400">{{xxmh}}</view>
				</view>
				<view class="topRight gird4">
					<view class="jptjRight text_400" v-for="(item,index) in comicList" @click="goxsmh(item.id,1)"
						:key="index">🔞{{item.title}}
					</view>

				</view>
			</view>
			<view class="topjpfx" v-if="tcypList.length>0">
				<view class="jpfxLeft flex_column">
					<image class="jptjimg" src="/static/topgg/tcyp.png"></image>
					<view class="jptjtxt text_400">{{tcyp}}</view>
				</view>
				<view class="topRight gird4">
					<view class="jptjRight text_400" v-for="(item,index) in tcypList" :key="index"
						@click="goUrl(item.androidurl,item.id)">👙{{item.name}}
					</view>
				</view>
			</view>
			<view class="topjpfx topbg" v-if="zqyxList.length>0">
				<view class="jpfxLeft flex_column">
					<image class="jptjimg" src="/static/topgg/zqyx.png"></image>
					<view class="jptjtxt text_400">{{zqyx}}</view>
				</view>
				<view class="topRight gird4">
					<view class="jptjRight text_400" v-for="(item,index) in zqyxList" :key="index"
						@click="goUrl(item.androidurl,item.id)">{{item.name}}</view>

				</view>
			</view>


		</view>
		<view class="topimage">
			<image v-for="(item,index) in hfList" :key="index" :src="item.imgs" @click="goUrl(item.androidurl,item.id)"
				class="ggImg list_b_img_bgh"></image>
		</view>
		<view class="txtGg">
			<view class="gird5">
				<view class="txtBox flex_justifycenter text_400" @click="goUrl(item.androidurl,item.id)" v-for="(item,index) in txtJggList"
					:key="index">
					{{item.name}}
				</view>

			</view>
		</view>
		<view class="gftjBox">
			<view class="gftjTitle flex_between">
				<view class="'titleTxt text_600">官方推荐</view>
				<view class="gftjRight text_400">{{qcwd}}</view>
			</view>
			<view class="tab">
				<u-tabs :list="list2" :scrollable="false"
					:itemStyle="{ padding: '0rpx', width: '112rpx', height:'66rpx' }" :inactiveStyle="{ color: '#333' }"
					:activeStyle="{
				    background: 'linear-gradient(90deg, #4800FF 0%, #F06 100%)',
				    WebkitBackgroundClip: 'text',
				    WebkitTextFillColor: 'transparent'
				  }" lineColor="linear-gradient(90deg, #4800FF 0%, #F06 100%)" @change="onTabChange" />
				<jggList :id="127" class="jggBox" v-if="tabIndex==0"></jggList>
				<view class="tabShow" v-else>
					<ggList :type="0" v-if="tabIndex==1"></ggList>
					<ggList :type="1" v-if="tabIndex==2"></ggList>
					<zqyx v-if="tabIndex==3"></zqyx>
					<cysc v-if="tabIndex==4"></cysc>
				</view>


			</view>
		</view>
	</view>
	<popup :imgshow="popupfuzhi" :type="9" @closePopup="closegg()"></popup>
</template>

<script>
	import popup from './popup.vue';
	import jggList from './jggList.vue';
	import ggList from './ggList.vue';
	import zqyx from './zqyx.vue';
	import cysc from './cysc.vue';
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		products,
		info,
		clickRecord,
		keywords,
		adVideoData
	} from '/utils/api.js';
	export default {
		components: {
			jggList,
			zqyx,
			ggList,
			cysc,
			popup
		},
		props: {
			margin: {
				type: Number,
				default: 100,
			}
		},
		data() {
			return {
				jptj: '\u7cbe\u54c1\u63a8\u8350',
				zxdy: '\u5728\u7ebf\u7535\u5f71',
				qsxs: '\u60c5\u8272\u5c0f\u8bf4',
				xxmh: '\u7f9e\u7f9e\u6f2b\u753b',
				tcyp: '\u540c\u57ce\u7ea6\u70ae',
				zqyx: '\u8d5a\u94b1\u6e38\u620f',
				qcwd: '\u0041\u0050\u0050\u4eb2\u6d4b\u65e0\u6bd2\uff0c\u72fc\u53cb\u591a\u4e0b\u8f7d\u51e0\u6b3e\u9632\u4e22\u5931',
				tjzmColor: '#FC2067',
				sqBtn: '#FC2067',
				// 轮播图
				bannerlist: [],
				xzUrl: '',
				channelShow: false,
				isWhice: 4,
				isZt: 4,
				list2: [{
					name: '\u70ed\u95e8\u63a8\u8350',
				}, {
					name: '\u6210\u4eba\u76f4\u64ad',
				}, {
					name: '\u62db\u5ad6\u7ea6\u70ae',
				}, {
					name: '\u8d5a\u94b1\u5a31\u4e50',
				}, {
					name: '\u60c5\u8da3\u7528\u54c1',
				}, ],
				tabIndex: 0,
				comicList: [],
				novelList: [],
				videoList: [],
				tagList: [],
				tcypList: [],
				zqyxList: [],
				hfList: [],
				txtJggList: [],
				hostUrl: '',
				popupfuzhi: false,
			}
		},
		mounted() {
			this.hostUrl = getApp().globalData.hostUrl
			if (getApp().globalData.isWhice == 5) {
				this.sqBtn = '#00FFFC'
				this.tjzmColor = '#39EF7F'
				this.isWhice = 5
			}
			this.isZt = getApp().globalData.isZt
			this.getInfo()

			this.getproducts(122)
			this.getproducts(151)
			this.getproducts(152)
			this.getproducts(153)
			this.getproducts(154)
			const url = sessionStorage.getItem('xzUrl');
			// if (url && url !== 'null' && url !== 'undefined') {
			// 	this.xzUrl = sessionStorage.getItem('xzUrl')
			// } else {
			// 	this.getHostUrl();
			// }
			const urlParams = new URLSearchParams(window.location.search)
			const raw = urlParams.get('channelCode') // ← 改成和链接一致
			const channelCode = raw ? raw.replace(/\.html$/, '') : '1'
			if (channelCode == 99 || channelCode == 100) {
				this.channelShow = false
			} else {
				this.channelShow = true
			}
			this.getAdVideoData()

		},
		methods: {
			goxsmh(id, val) {
				getApp().globalData.xsmhTab = val
				getApp().globalData.xsmhId = id
				const pages = getCurrentPages();
				const currentPage = pages[pages.length - 1];
				const currentRoute = '/' + currentPage.route;
				if (currentRoute ===
					'/pages/xsmhPage/index') {
					// 重新打开当前页面，相当于刷新 
					uni.reLaunch({
						url: '/pages/xsmhPage/index'
					});
				} else {
					uni.switchTab({
						url: '/pages/xsmhPage/index'
					});
				}

			},
			closegg() {
				this.popupfuzhi = false
			},
			async getInfo() {
				try {
					const params = {};
					const data = await info(params);
					this.hostUrl = data.data.address;
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			async shareContent() {
				if (navigator.share) {
					try {
						await navigator.share({
							title: '\u514d\u8d39\u89c6\u9891',
							text: '\u514d\u8d39\u770b\u7247-\u8bb0\u5f55\u4e16\u754c\u0020\u8bb0\u5f55\u4f60'+this.hostUrl,
						});
						console.log('分享成功');
					} catch (err) {
						uni.showToast({
							title: '取消分享',
							icon: 'none'
						});
					}
				} else {
					uni.showToast({
						title: '当前浏览器不支持分享',
						icon: 'none'
					});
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
						url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=2' +
							'&num=0'
					});
				} else if (num == 1) {
					uni.navigateTo({
						url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=2' +
							'&num=1'
					});
				} else if (num == 2) {
					uni.navigateTo({
						url: '/pages/found/detail?id=' + id + '&title=' + encodedTitle + '&index=1'
					});
				}

			},
			async getAdVideoData(val) {
				try {
					const params = {};
					const data = await adVideoData(params);
					this.comicList = data.data.comic_cate
					this.novelList = data.data.novel_cate
					this.videoList = data.data.video_cate
					this.tagList = data.data.video_tag
					console.log(data, 'https://6lu-origin.xx683.vip')

				} catch (error) {}
			},
			onChange(e) {
				this.currentSwiper = e.current;
			},
			// 跳转
			goUrl(url, vid) {
				window.open(url)
				getroiClick(vid)
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 13) {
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
					} else if (val == 151) {
						this.tcypList = data.data.list
						console.log(data, '151')
					} else if (val == 152) {
						this.zqyxList = data.data.list
					} else if (val == 153) {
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
					} else if (val == 154) {
						this.txtJggList = data.data.list
					}

				} catch (error) {}
			},
			onTabChange(a) {
				this.tabIndex = a.index
			}

		}
	}
</script>

<style lang="scss" scoped>
	.container {
		.bannerBox {
			background: $search-bg !important;
			width: 100%;
			height: 238rpx !important;
			aspect-ratio: 375 / 118;
			padding: 10rpx 0;
			object-fit: cover;
			aspect-ratio: 375 / 118;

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

	.urlBox {
		margin: 16rpx 0 28rpx 0;
		position: relative;

		.urlBg {
			width: 100%;
			height: 108rpx;
		}

		.urlTxt {
			position: absolute;
			top: 18rpx;
			font-size: 36rpx;
			background: linear-gradient(270deg, #FC20A4 0%, #DF5FFF 48.56%, #7420FC 100%);
			background-clip: text;
			-webkit-background-clip: text;
			-webkit-text-fill-color: transparent;
		}
	}

	.topnav {
		.topbg {
			background: #FFF7FB;
		}

		.topjpfx {
			display: flex;
			padding: 12rpx 24rpx;

			.jpfxLeft {
				margin-right: 24rpx;

				.jptjimg {
					width: 80rpx;
					height: 80rpx;
				}

				.jptjtxt {
					font-size: 20rpx;
					color: #6B4A48;
				}

			}

			.topRight {
				.jptjRight {
					width: 148rpx;
					padding: 0 4rpx;
					font-size: 24rpx;
					color: #6B4A48;
				}
			}
		}
	}

	.topimage {
		margin: 56rpx 0;

		.ggImg {
			width: 100%;
			height: 176rpx;
			vertical-align: top;
		}
	}

	.txtGg {
		padding: 0 24rpx;
		margin-bottom: 56rpx;

		.txtBox {
			font-size: 24rpx;
			color: #C90B68;
			padding: 11rpx 0rpx;
			border-radius: 8rpx;
			border: 1px solid #FED1E7;
		}
	}

	.gftjBox {


		.gftjTitle {
			padding: 0 24rpx;
			margin-bottom: 12rpx;

			.titleTxt {
				color: #333;
				font-size: 28rpx;
			}

			.gftjRight {
				color: #1B09E8;
				font-size: 24rpx;
			}
		}

		.tab {
			padding: 0 8rpx;
			margin-bottom: 40rpx;

			.tabShow {
				width: 100%;
				height: 1100rpx;
				overflow-y: scroll;
			}

			.jggBox {
				margin-top: 16rpx;
			}
		}



	}
</style>