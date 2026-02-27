<template>
	<view class="page content">
		<view class="titleBox">
			<view class="titleNav flex_center page_pd">
				<view class="goback flex_justifycenter" @click="goback()">
					<u-icon name="arrow-left" :color="gobackColor" size="16"></u-icon>
				</view>
				<view class="titleName text_600">{{infoTitle}}</view>
			</view>
			<view class="zjName text_600  page_pd">{{comicTitle}}</view>
		</view>

		<scroll-view :scroll-y="true" :scroll-top="scrollTop" class="comic_Box" v-if="isLable==1">
			<view v-for="(item,index) in comicImgList" :key="index" class="comic_list">
				<image :src="item.imgs" class="comic_img list_b_img_bgh" mode="widthFix"></image>
			</view>
			<view style="height: 130rpx;"></view>
		</scroll-view>
		<scroll-view :scroll-y="true" :scroll-top="scrollTop" class="comic_Box" v-else>
			<view class="comic_list page_pd">
				<view style="margin-bottom: 130rpx;">
					<rich-text :nodes="comicImgList"></rich-text>
				</view>
				<!-- {{comicImgList}} -->

			</view>
		</scroll-view>
		<view class="tabbar bg_fff">
			<view class="tabbarBox flex_between page_pd gird4">
				<view class="tabbarBox_li flex_justifycenter tabbarBox_li_Color" @click="goback()">
					<image src="/static/5lu/back.png" class="tabbarBox_li_img" v-if="isWhice==5"></image>
					<image src="/static/read/back.png" class="tabbarBox_li_img" v-if="isWhice==4"></image>
					返回
				</view>
				<view class="tabbarBox_li flex_justifycenter tabbarBox_li_Color" @click="open()">
					<image src="/static/5lu/ml.png" class="tabbarBox_li_img" v-if="isWhice==5"></image>
					<image src="/static/read/ml.png" class="tabbarBox_li_img" v-if="isWhice==4"></image>
					目录
				</view>
				<view class="tabbarBox_li flex_justifycenter tabbarBox_li_Color" @click="goUp()">
					<image src="/static/5lu/syg.png" class="tabbarBox_li_img" v-if="isWhice==5"></image>
					<image src="/static/read/syg.png" class="tabbarBox_li_img" v-if="isWhice==4"></image>
					上一话
				</view>
				<view class="tabbarBox_li flex_justifycenter tabbarBox_li_xygColor" @click="goNext()">
					下一话
					<image src="/static/read/xyg.png" class="tabbarBox_li_img" v-if="isWhice==4"></image>
					<image src="/static/5lu/xyg.png" class="tabbarBox_li_img" v-if="isWhice==5"></image>
				</view>
			</view>
		</view>
		<u-popup :show="show" mode="left" @close="close" @open="open">
			<view class="popup">
				<view class="popup_title text_600 flex_justifycenter">
					{{infoTitle}}
				</view>
				<view class="popup_all flex_justifycenter">总共<span
						class="popup_num text_600">{{comicContent.count}}</span>章</view>
			</view>
			<scroll-view :scroll-y="true" class="catalogue page_pd">
				<view class="catalogue_li" v-for="(item,index) in comicList" :key="index" @click="goZj(item.id)">
					<view class="hr"></view>
					<view class="catalogue_li_name text_400 page_pd">{{item.name}}</view>
				</view>
				<view style="height: 200rpx;"></view>
			</scroll-view>
		</u-popup>
		<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
		<easyHover iconUrl="/static/clear/clear1.png" :circle="true" />
		<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
	</view>
</template>

<script>
	import {
		goreadBack
	} from '@/utils/goNextPage.js';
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
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		comicChapterContent,
		comicChapter,
		novelChapter,
		novelContent
	} from '/utils/api.js';
	export default {
		components: {
			zqyxList,
			popupGg,
			easyHover,
		},
		data() {
			return {
				isWhice: 4,
				floatShow: false,
				show: false,
				// 章节目录
				comicList: [],
				// 章节内容
				comicContent: {},
				// 当前漫画内容
				comicTitle: '',
				// 当前漫画
				comicImgList: [],
				// 当前id
				currentId: 0,
				isLable: 0,
				scrollTop: 0,
				infoTitle: '',
				popupShowgg: false,
				gobackColor: '#fff',
				isId: '',
			}
		},
		onLoad(options) {
			this.isLable = options.isLable
			this.isId = options.id
			if (options.isLable == 1) {
				this.getComicList(options.id)
			} else {
				this.getnovelList(options.id)
			}

		},
		onShow() {
			try {
				let channel = new URLSearchParams(window.location.search).get("channelCode")
				if (channel == null || channel == undefined || channel == "NaN") {
					channel = 1
				}
				const channelCode = channel || 1;
				history.pushState({}, "",
					`/pages/comic/comicRead?channelCode=${channelCode}&id=${this.isId}&isLable=${this.isLable}`);
			} catch (err) {}

			if (getApp().globalData.isWhice == 5) {
				this.gobackColor = '#00FFFC'
				this.isWhice = 5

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
			getInstall()
		},
		methods: {
			closeFloat() {
				this.floatShow = false
			},
			closegg() {
				this.popupShowgg = false
			},
			goback() {
				goreadBack(this.isId, this.isLable)
			},
			open() {
				this.show = true
			},
			close() {
				this.show = false
			},
			// 点击章节
			goZj(id) {
				if (this.isLable == 1) {
					this.getComicChapterContent(id)
				} else {
					this.getnovelContent(id)
				}

			},
			// 上一章
			goUp() {
				this.comicList.forEach((item, index) => {
					if (item.id == this.currentId) {
						if (index == 0) {
							uni.showToast({
								title: '已经是第一章了',
								icon: 'none',
							});
						} else {
							this.scrollTop = 1;
							setTimeout(() => {
								this.scrollTop = 0;
							}, 100);
							if (this.isLable == 1) {
								this.getComicChapterContent(this.comicList[index - 1].id);
							} else {
								this.getnovelContent(this.comicList[index - 1].id);
							}

						}
					}
				});


			},
			// 下一章
			goNext() {
				this.comicList.forEach((item, index) => {
					if (item.id == this.currentId) {
						if (index == this.comicList.length - 1) {
							uni.showToast({
								title: '已经是最后一章了',
								icon: 'none',
							});
						} else {
							this.scrollTop = 1;
							setTimeout(() => {
								this.scrollTop = 0;
							}, 100);
							if (this.isLable == 1) {
								this.getComicChapterContent(this.comicList[index + 1].id);
							} else {
								this.getnovelContent(this.comicList[index + 1].id);

							}

						}
					}
				});
			},
			// 按章节获取内容
			async getComicChapterContent(id) {
				this.show = false
				try {
					const params = {
						chapter_id: id,
					};
					const data = await comicChapterContent(params);
					this.comicTitle = data.data.name
					this.currentId = data.data.id
					this.comicImgList = data.data.content
					for (const itema of this.comicImgList) {
						try {
							const {
								url
							} = await decryptImage(itema.enpic);
							itema.imgs = url; // 更新图片 URL
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
					}
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 获取漫画章节目录
			async getComicList(id) {
				try {
					const params = {
						id: id,
					};
					const data = await comicChapter(params);
					this.comicList = data.data.list
					this.comicContent = data.data
					this.infoTitle = data.data.info.title
					uni.setNavigationBarTitle({
						title: 'mfkp-' + this.infoTitle
					});
					this.getComicChapterContent(this.comicList[0].id)

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 获取小说章节目录
			async getnovelList(id) {
				try {
					const params = {
						id: id,
					};
					const data = await novelChapter(params);
					this.comicList = data.data.list
					this.comicContent = data.data
					this.infoTitle = data.data.info.title
					uni.setNavigationBarTitle({
						title: 'mfkp-' + this.infoTitle
					});
					this.getnovelContent(this.comicList[0].id)

				} catch (error) {}
			},
			// 按小说章节获取内容
			async getnovelContent(id) {
				this.show = false
				try {
					const params = {
						chapter_id: id,
					};
					const data = await novelContent(params);
					this.comicTitle = data.data.name
					this.currentId = data.data.id
					this.comicImgList = data.data.content
				} catch (error) {}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.titleBox {
		position: fixed;
		top: 0;
		z-index: 99;
		width: 100%;
		background: $color-bg;
	}

	.titleNav {
		width: calc(100% - 23rpx);
		flex-direction: row;
		background: $title-bg;

		.goback {
			width: 60rpx;
			height: 60rpx;
			border-radius: 60rpx;
			background: $goback-bg;
			margin-right: 16rpx;
		}

		.titleName {
			color: $font-black;
			font-size: 28rpx;
		}

		.zwf {
			width: 60rpx;
			height: 60rpx;
		}
	}

	.zjName {
		width: 100%;
		// height: 40rpx;
		background: $xsName-bg;
		color: $font-black;
		font-size: 48rpx;
		text-align: center;
		line-height: 80rpx;
	}

	.comic_Box {
		margin-top: 80rpx;
		height: calc(100vh - 310rpx);

		.comic_list {
			color: $read-color;

			.comic_img {
				width: 100%;
				// background-image: url('/static/common/bg_h.png');
			}
		}
	}

	.tabbar {
		position: fixed;
		bottom: 0;
		width: 100%;

		.tabbarBox {
			.tabbarBox_li {
				background: #FAEDF4;
				color: $font-black;
				border-radius: 10rpx;
				height: 68rpx;

				.tabbarBox_li_img {
					width: 36rpx;
					height: 36rpx;
				}
			}

			.tabbarBox_li_Color {
				background: $read-btnBg;
			}

			.tabbarBox_li_xygColor {
				background: $read-nextBtn;
			}
		}
	}

	:deep(.u-popup__content) {
		background: $read-listBg;
	}

	.popup {
		width: 400rpx !important;


		.popup_title {
			margin-top: 56rpx;
			font-size: 44rpx;
			color: $video-fontColor;
			line-height: 62rpx;
		}

		.popup_all {
			margin-top: 8rpx;
			margin-bottom: 58rpx;
			font-size: 24rpx;
			color: $video-fontColor;
			line-height: 34rpx;

			.popup_num {
				color: $primary-color;
			}
		}
	}

	.catalogue {
		width: 400rpx !important;
		height: calc(100vh - 300rpx);
		overflow-y: scroll;

		.catalogue_li {
			.hr {
				width: 100%;
				height: 2rpx;
				background: $read-hr;
			}

			.catalogue_li_name {
				font-size: 24rpx;
				color: #2B2B2B;
				line-height: 36rpx;
				color: $video-fontColor;
			}
		}
	}
</style>