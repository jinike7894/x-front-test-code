<template>
	<view>
		<view class="page_component bg_fff">
			<!-- logo +Btn -->
			<view class="page_pd flex_between" style="max-width: 500px !important;" v-if="type==0">
				<image src="/static/common/logo_4lu.txt" class="av_logo_4lu" v-if="isWhice==4&&isZt==4"></image>
				<image src="/static/common/logo_5lu.txt" class="av_logo" v-if="isWhice==4&&isZt==5"></image>
				<image src="/static/common/logo_6lu.txt" class="av_logo_6lu" v-if="isWhice==4&&isZt==6"></image>
				<image src="/static/5lu/logo.txt" class="av_logo_5lu" v-if="isWhice==5"></image>
				<view class="av_title_right flexBox">
					<view class="av_title_btn border_1px text_400 font_FC2067" @click="goPopup()">永久域名</view>
					<view class="av_title_btn border_1px text_400 font_FC2067 flex_between" @click="goxz()"
						v-if="this.channelShow==true &&this.xzUrl!== ''">
						<u-icon name="star" :color="tjzmColor" size="16"></u-icon>
						添加桌面
					</view>
				</view>
			</view>
			<!-- logo + 搜索 -->
			<view class="page_sx av-title flex_between" v-if="type==1">
				<image src="/static/common/logo_4lu.txt" class="av_logo_4lu" v-if="isWhice==4&&isZt==4"></image>
				<image src="/static/common/logo_5lu.txt" class="av_logo" v-if="isWhice==4&&isZt==5"></image>
				<image src="/static/common/logo_6lu.txt" class="av_logo_6lu" v-if="isWhice==4&&isZt==6"></image>
				<image src="/static/5lu/logo.txt" class="av_logo_5lu" v-if="isWhice==5"></image>
				<view class="av_search_left flex_between" @click="goSearch()">
					<view class="flex_center" style="margin-left: 4rpx;">
						<image src="/static/common/search_h.png" class="av_search_img"></image>
						搜索
					</view>
					<view class="flex_center" style="gap: 4rpx;margin-right: 8rpx;">
						<view class="lable_li" @click.stop="goSearchs(item)" v-for="(item,index) in keyList"
							:key="index">{{item}}</view>
					</view>

				</view>
				<view class="av_title_r " v-if="this.channelShow==true" @click="goxz()">
					APP下载
				</view>
			</view>
			<view class="page_pd av-title flex_between" v-if="type==2">
				<image src="/static/common/logo_4lu.txt" class="av_logo_4lu" v-if="isWhice==4&&isZt==4"></image>
				<image src="/static/common/logo_5lu.txt" class="av_logo" v-if="isWhice==4&&isZt==5"></image>
				<image src="/static/common/logo_6lu.txt" class="av_logo_6lu" v-if="isWhice==4&&isZt==6"></image>
				<image src="/static/5lu/logo.txt" class="av_logo_5lu" v-if="isWhice==5"></image>
				<view class="av_search_left flex_between" @click="goSearch()">
					<view class="flex_center" style="margin-left: 4rpx;">
						<image src="/static/common/search_h.png" class="av_search_img"></image>
						搜索
					</view>
					<view class="flex_center" style="gap: 4rpx;margin-right: 8rpx;">
						<view class="lable_li" @click.stop="goSearchs(item)" v-for="(item,index) in keyList"
							:key="index">{{item}}</view>
					</view>

				</view>
				<view class="av_title_r " v-if="this.channelShow==true" @click="goxz()">
					APP下载
				</view>
			</view>
			<!-- 没有展开按钮 -->
			<!-- <view class=" page_zy navBox" v-if="isBtn==0">
				<view style="display: inline-block;"
					:class="ggIndex==index?'navName_active gird5_name text_600 font_FC2067 text_center ':'navName text_center gird5_name text_400'"
					@click="chooseNav(index,item.id)" v-for="(item,index) in list" :key="index">

					<view class="flex_column">
						<span>{{item.title}}</span>
						<view class="name_hr bg_color" v-if="ggIndex==index"></view>
					</view>

				</view>
			</view> -->
			<view class="flex_justifycenter navBox" v-if="isBtn==1">
				<view
					:class="xsmhIndex==0?'navName_active gird5_name text_600 font_FC2067 text_center ':'navName text_center gird5_name text_400'"
					@click="chooseXsmh(0)">
					<view class="flex_column">
						<span>小说</span>
						<view class="name_hr bg_color" v-if="xsmhIndex==0"></view>
					</view>

				</view>
				<view
					:class="xsmhIndex==1?'navName_active gird5_name text_600 font_FC2067 text_center ':'navName text_center gird5_name text_400'"
					@click="chooseXsmh(1)">
					<view class="flex_column">
						<span>漫画</span>
						<view class="name_hr bg_color" v-if="xsmhIndex==1"></view>
					</view>

				</view>
			</view>
			<!-- 搜索 -->
			<view class="av_search page_zy flex_between" @click="goSearch()" v-show="false">
				<view class="av_search_left flex_center">
					<image src="/static/common/search_h.png" class="av_search_img"></image>
					搜索
				</view>
				<view class="av_search_right border_1px font_FC2067 flex_justifycenter">
					<image src="/static/common/search_r.png" class="av_search_img"></image>
					搜索
				</view>
			</view>
		</view>
		<view class="container" style="padding-top: 180rpx;" v-if="type==8">
			<u-swiper :list="bannerlist" circular :autoplay="true" :radius="0" @change="onChange" class="bannerBox">
				<template #default="{ item, index }">
					<view class="yhclggsj" @click="goUrl(item.androidurl,item.id)">
						<image :src="item.imgs" class="list_b_img_bgh bannerImg" />
					</view>
				</template>
			</u-swiper>
		</view>
		<view class="container" style="padding-top: 100rpx;" v-if="swiper==9">
			<u-swiper :list="bannerlist" circular :autoplay="true" :radius="0" @change="onChange" class="bannerBox">
				<template #default="{ item, index }">
					<view class="yhclggsj" @click="goUrl(item.androidurl,item.id)">
						<image :src="item.imgs" class="list_b_img_bgh bannerImg" />
					</view>
				</template>
			</u-swiper>
		</view>
		<view v-if="isBtn==1||isBtn==2">
			<!-- 轮播图 -->
			<view class="container" :style="{ paddingTop: paddingTopValue }" v-if="type!==1 || type!==8">
				<u-swiper :list="bannerlist" circular :autoplay="true" :radius="0" @change="onChange" class="bannerBox">
					<template #default="{ item, index }">
						<view class="yhclggsj" @click="goUrl(item.androidurl,item.id)">
							<image :src="item.imgs" class="list_b_img_bgh bannerImg" mode="widthFix" />
						</view>
					</template>
				</u-swiper>
			</view>
			<!-- 1行5个 广告-->
			<view class="page_sx">
				<jggLists :id="127"></jggLists>
				<view v-if="isBtn==1||isBtn==2">
					<view v-if="isShow" class="gird5 page_zy" style="margin-top: 20rpx;">
						<view class="btn"
							:class="ggIndex==indexb?'choooseBtn  gird5_name text_600 font_allfff flex_justifycenter ':' flex_justifycenter  fontColor   gird5_name text_400'"
							@click="chooseNav(indexb,item.id)" v-for="(item,indexb) in list" :key="indexb">
							{{item.title}}
						</view>
						<view
							class="flex_justifycenter gird5_name text_400 fontColor font_FC2067 flex_justifycenter btn"
							@click="zkBtn()"><u-icon name="arrow-up" size="12" :color="sqBtn"
								class="showBtn"></u-icon>收起
						</view>
					</view>
					<view v-else class="gird5 page_zy" style="margin-top: 20rpx;">
						<view
							:class="ggIndex==indexa?'choooseBtn  gird5_name text_600 font_allfff flex_justifycenter ':' flex_justifycenter fontColor  gird5_name text_400'"
							@click="chooseNav(indexa,item.id)" v-for="(item,indexa) in list.slice(0, 4)" :key="indexa">
							{{item.title}}
						</view>
						<view class="gird5_name fontColor text_400 font_FC2067 flex_justifycenter" @click="zkBtn()">
							<u-icon name="arrow-down" size="12" :color="sqBtn" class="showBtn"></u-icon>展开
						</view>
					</view>
				</view>
			</view>
		</view>
		<popup :show="popupShow" :type="4" :title="popupTitle" @closePopup="closePop()" @sendData="goSend()"></popup>
	</view>
</template>

<script>
	import jggLists from './jggList.vue';
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import fetchPublicData from "@/utils/login.js"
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
		keywords
	} from '/utils/api.js';
	import CryptoJS from "crypto-js";
	import popup from './popup.vue';
	export default {
		components: {
			popup,
			jggLists
		},
		props: {
			// type=0 av
			type: {
				type: Number,
				default: 0,
			},
			swiper: {
				type: Number,
				default: 0,
			},
			// 列表
			list: {
				type: Array,
				default: [],
			},
			index: {
				type: Number,
				default: 0,
			},
			isBtn: {
				type: Number,
				default: 0,
			},
			indexs: {
				type: Number,
				default: 0,
			},
			keyList: {
				type: Array,
				default: [],
			},
			paddingTopValue: {
				type: String,
				default: '180rpx',
			},
			xsmhtab:{
				type: Number,
				default: 0,
			}
		},
		data() {
			return {
				tjzmColor: '#FC2067',
				sqBtn: '#FC2067',
				// 轮播图
				bannerlist: [],
				//选中广告
				ggIndex: 0,
				// 展开
				isShow: false,
				// 小说漫画
				xsmhIndex: '',
				// 反馈意见
				popupShow: false,
				// 弹窗名字
				popupTitle: '永久域名',
				xzUrl: '',
				channelShow: false,
				isWhice: 4,
				isZt: 4,
			}
		},
		mounted() {
			this.xsmhIndex = this.xsmhtab
			if (getApp().globalData.isWhice == 5) {
				this.sqBtn = '#00FFFC'
				this.tjzmColor = '#39EF7F'
				this.isWhice = 5
			}
			this.isZt = getApp().globalData.isZt

			this.getproducts(122)
			const url = sessionStorage.getItem('xzUrl');
			if (url && url !== 'null' && url !== 'undefined') {
				this.xzUrl = sessionStorage.getItem('xzUrl')
			} else {
				this.getHostUrl();
			}


			// this.getKeywords()
			const urlParams = new URLSearchParams(window.location.search)
			const raw = urlParams.get('channelCode') // ← 改成和链接一致
			const channelCode = raw ? raw.replace(/\.html$/, '') : '1'
			if (channelCode == 99 || channelCode == 100) {
				this.channelShow = false
			} else {
				this.channelShow = true
			}

		},
		watch: {
			index: {
				handler(newVal) {
					this.ggIndex = newVal
				},
			},
			indexs: {
				handler(newVal) {
					this.ggIndex = newVal
				},
			}
		},
		methods: {
			// 搜索
			goSearchs(name) {
				uni.navigateTo({
					url: '/pages/index/searchResult?keyword=' + name
				});

			},
			goxz() {
				const url = sessionStorage.getItem('xzUrl')
				window.open(url)
			},
			async getHostUrl() {
				try {
					const params = {};
					const data = await info(params);
					sessionStorage.setItem('xzUrl', data.data.app_down)
					this.xzUrl = data.data.app_down
					if (data.code == 401) {
						fetchPublicData()
					}
				} catch (error) {}
			},
			onChange(e) {
				this.currentSwiper = e.current;
			},
			// 跳转
			goUrl(url, vid) {
				// this.goClick(vid)
				window.open(url)
				getroiClick(vid)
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
			// 永久域名
			goPopup() {
				this.popupShow = true
			},
			// 关闭
			closePop() {
				this.popupShow = false
			},
			// 弹窗关闭
			goSend(data) {
				this.popupShow = false
			},

			// 展开按钮
			zkBtn() {
				this.isShow = !this.isShow
			},
			// 选择广告
			chooseNav(index, cid) {
				this.ggIndex = index
				this.$emit('sendMessage', {
					index,
					cid
				})
			},
			chooseXsmh(index) {
				this.xsmhIndex = index
				this.ggIndex = 0
				this.$emit('sendXsmhIndex', index)
			},
			// 搜索
			goSearch() {
				uni.navigateTo({
					url: '/pages/index/search'
				});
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
					}

				} catch (error) {}
			},

		}
	}
</script>

<style lang="scss" scoped>
	.showBtn {
		margin-right: 4rpx;
	}

	.page_component {
		position: fixed;
		top: 0;
		z-index: 99;
		width: 100%;

		.navBox {
			width: 100% !important;
			overflow: scroll;
			gap: 32rpx;
			font-family: PingFang SC;
			font-weight: 400;
			white-space: nowrap;
			-webkit-overflow-scrolling: touch;
			scrollbar-width: none;

			.btn {
				line-height: 64rpx;
			}

			.navName {
				display: inline-block;
				font-size: 26rpx;
				color: #AAAAAA;
				margin-right: 24rpx;
			}

			.navName_active {
				display: inline-block;
				font-size: 26rpx;
				color: #FC2067;
				margin-right: 24rpx;
			}

			.name_hr {
				width: 48rpx;
				height: 6rpx;
				border-radius: 4rpx;
				margin-top: 8rpx;
			}
		}
		.av-title_a {
			width: 100%;
		
			.av_search_left {
				width: 340rpx;
				height: 68rpx;
				border-radius: 112rpx;
				background: $search-bg;
				font-size: 24rpx;
				color: #AAAAAA;
		
				.av_search_img {
					// margin: 0 14rpx 0 24rpx;
					width: 32rpx;
					height: 32rpx;
				}
		
				.lable_li {
					display: inline-block;
					background-color: $hotCi-bgColor;
					border-radius: 66rpx;
					padding: 2rpx;
				}
		
			}
		
			.av_title_r {
				width: 128rpx;
				height: 68rpx;
				padding: 0rpx 16rpx;
				border-radius: 100rpx;
				font-family: PingFang SC;
				font-weight: 600;
				font-size: 24rpx;
				line-height: 68rpx;
				text-align: center;
				color: #FFFFFF;
				background: $btn-color;
			}
		}

		.av-title {
			width: calc(100% - 36rpx);

			.av_search_left {
				width: 340rpx;
				height: 68rpx;
				border-radius: 112rpx;
				background: $search-bg;
				font-size: 24rpx;
				color: #AAAAAA;

				.av_search_img {
					// margin: 0 14rpx 0 24rpx;
					width: 32rpx;
					height: 32rpx;
				}

				.lable_li {
					display: inline-block;
					background-color: $hotCi-bgColor;
					border-radius: 66rpx;
					padding: 2rpx;
				}

			}

			.av_title_r {
				width: 128rpx;
				height: 68rpx;
				padding: 0rpx 16rpx;
				border-radius: 100rpx;
				font-family: PingFang SC;
				font-weight: 600;
				font-size: 24rpx;
				line-height: 68rpx;
				text-align: center;
				color: #FFFFFF;
				background: $btn-color;
			}
		}

	}

	.av_logo {
		width: 140rpx;
		height: 60rpx;
	}

	.av_logo_4lu {
		width: 160rpx;
		height: 52rpx;
	}

	.av_logo_5lu {
		width: 140rpx;
		height: 60rpx;
	}

	.av_logo_6lu {
		width: 164rpx;
		height: 52rpx;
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


	.gird5_name {
		height: 64rpx;
		border-radius: 10rpx;
		font-size: 24rpx;
	}

	.btn {
		height: 64rpx;
		border-radius: 10rpx;
		font-size: 24rpx;
	}

	.av_search {
		margin: 14rpx 0;

		.av_search_left {
			width: 526rpx;
			height: 68rpx;
			border-radius: 112rpx;
			background: $search-bg;
			font-size: 24rpx;
			color: #AAAAAA;

			.av_search_img {
				margin: 0 14rpx 0 24rpx;
				width: 32rpx;
				height: 32rpx;
			}




		}

		.av_search_right {
			width: 160rpx;
			height: 68rpx;
			border-radius: 60rpx;

			.av_search_img {
				width: 34rpx;
				height: 34rpx;
			}

		}
	}

	.av_notice {
		background: #F9F9F9;

		.av_notice_left {
			font-size: 32rpx;
			color: #000000;

			.av_notice_img {
				margin-right: 24rpx;
				width: 108rpx;
				height: 80rpx;
			}
		}

		.av_notice_close {
			width: 60rpx;
			height: 60rpx;
			margin-right: 24rpx;
		}
	}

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

	.swiper {
		height: 410rpx;
	}
</style>