<template>
	<view>
		<view class="list_title flex_center text_600  page_zy" v-if="titleShow">
			<view class="title_dot bg_color"></view>
			{{title}}
		</view>
		<view class=" page_pd">
			<!-- 超大图列表 -->
			<view v-if="superBig">
				<view class="list_sb" v-for="(item,index) in videoList" :key="index">
					<view class="yhclggsj" v-if="item.type=='hfAd'">
						<zqList></zqList>
						<!-- <u-lazy-load :image="item.imgs" border-radius="10"
					class="list_hf list_b_img_bgh" /> -->
					</view>
					<view class="list_sb_imgBox" v-else @click.stop="goVideo(item.id)">
						<!-- <u-lazy-load v-if="decryptedCache[item.enpic]" :image="decryptedCache[item.enpic].url"
						class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
					<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%" mode="scaleToFill"
						border-radius="10" @load="() => handleLazyLoad(item.enpic, index)" /> -->

						<image :src="item.imgs" class="list_b_img list_b_img_bgh" height="100%" border-radius="10">
						</image>

						<view class="cgBox">
							<image src="/static/common/rsHot.png" class="rshot"></image>
							<view class="cgTitle">
								{{item.title}}
							</view>
							<view class="cgTxt">{{item.cateName}} . {{item.date}}</view>
							<view class="cgTxt">
								<span style="margin-right: 8rpx;" v-for="(item,index) in item.tags"
									:key="index">{{item}}</span>
							</view>
						</view>

					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		gocgDetial
	} from '@/utils/goNextPage.js';
	import zqList from '@/component/zqList.vue'
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import CryptoJS from "crypto-js";
	import {
		addCollect,
		loadNewBatch,
		clickRecord
	} from '/utils/api.js';
	import {
		decryptImage,
		decryptImagea
	} from "@/utils/decryptImage.js";
	export default {
		props: {
			// 大图展示
			bigShow: {
				type: Boolean,
				default: false,
			},
			// 小图展示
			smallShow: {
				type: Boolean,
				default: false,
			},
			// 超大图展示
			superBig: {
				type: Boolean,
				default: false,
			},
			// 一排3展示
			gird3Show: {
				type: Boolean,
				default: false,
			},
			// 更多
			moreShow: {
				type: Boolean,
				default: false,
			},
			// title展示
			titleShow: {
				type: Boolean,
				default: false,
			},
			// 小说漫画视频 0视频 1漫画 2小说
			isLable: {
				type: Number,
				default: 0,
			},
			// title
			title: {
				type: String,
				default: "视频",
			},
			// 视频列表
			list: {
				type: Object,
				default: {},
			},
			// 是否触底加载更多
			isMore: {
				type: Boolean,
				default: false,
			},
			indexVal: {
				type: Number,
				default: 0,
			},
			delete: {
				type: Boolean,
				default: false,
			},
		},
		components: {
			zqList
		},
		data() {
			return {
				// 加载更多的列表
				videoList: [],
				// 不加载
				avList: [],
				decryptedCache: [], // 存储已解密的 Blob URL
				placeholder: '/static/common/bg_h.png',
			}
		},
		watch: {
			indexVal: {
				handler(newVal) {
					this.videoList = []
				},
			},
			list: {
				handler(newVal) {
					this.goImg()
				},
			},
			delete: {
				handler(newVal) {
					if (newVal == true) {
						this.videoList = []
						this.$emit('deleteBtn', true)
					}

				},
			}
		},

		mounted() {
			if (getApp().globalData.isWhice == 5) {
				this.placeholder = '/static/5lu/bg_h.png'
			}
			this.videoList = []
			this.goImg()
		},
		methods: {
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
			//下一步
			goVideo(id) {
				gocgDetial(id)
				// uni.navigateTo({
				// 	url: '/pages/index/cgRead?id=' + id
				// });

			},
			// 图片解密
			async goImg() {
				if (this.isMore == false) {} else {
					this.videoList.push(...this.list)
					for (const item of this.videoList.slice(-this.list.length)) {
						if (item.type == 'ad') {
							return
						} else {
							try {
								const {
									url
								} = await decryptImage(item.enpic);
								item.imgs = url; // 更新图片 URL
							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}

					}
				}

			},
			// 查看更多
			getMore() {
				let id = this.list.id
				let indexVal = this.indexVal
				// 向父组件传title的id
				this.$emit('sendId', {
					id,
					indexVal
				})
			},
			// 换一批
			async goChange(id) {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						cid: id,
					};
					const data = await loadNewBatch(params);
					this.list.videoList = data.data
					for (const item of this.list.videoList) {
						try {
							const {
								url
							} = await decryptImage(item.enpic);
							item.imgs = url; // 更新图片 URL
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}
					}



				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 收藏
			async goCollect(id, index) {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						vid: id,
					};
					const data = await addCollect(params);
					if (data.code == 1) {
						// 没有触底事件
						if (this.isMore == false) {
							if (this.avList[index].is_collect == 0) {
								this.avList[index].is_collect = 1
							} else {
								this.avList[index].is_collect = 0
							}
						} else {
							if (this.videoList[index].is_collect == 0) {
								this.videoList[index].is_collect = 1
							} else {
								this.videoList[index].is_collect = 0
							}
						}
					}
					uni.showToast({
						title: data.msg,
						icon: 'none',
					})


				} catch (error) {}
			},

		}
	}
</script>

<style lang="scss" scoped>
	.list_title {
		margin-bottom: 16rpx;
		color: $title-fontColor;

		.title_dot {
			width: 6rpx;
			height: 30rpx;
			border-radius: 4rpx;
			margin-right: 16rpx;
		}
	}



	.list_sb {
		margin-bottom: 14rpx;

		.list_hf {
			background: $color-bg !important;
			display: block;
			border-radius: 8rpx;
			width: auto !important;
			height: 130rpx;
			object-fit: cover;
		}

		.list_hf ::v-deep img {
			background: $color-bg !important;
			aspect-ratio: 640 / 150 !important;
			object-fit: cover !important;
		}

		.list_hf ::v-deep .u-lazy-item {
			aspect-ratio: 640 / 150 !important;
			object-fit: cover !important;
		}

		.list_sb_imgBox {
			border-radius: 8rpx;
			aspect-ratio: 640 / 350 !important;
			width: 100%;
			height: 384rpx;
			object-fit: cover;
			position: relative;
			overflow: hidden;

			.list_b_img {
				background-size: 100% 100%;
				display: block;
				border-radius: 8rpx;
				// aspect-ratio: 640 / 350 !important;
				object-fit: cover !important;
				width: 100%;
				background: $color-bg;
				// height: 450rpx;
			}

			.list_b_img ::v-deep uni-view {
				aspect-ratio: 640 / 350 !important;
				width: 100% !important;
				height: 100% !important;
				object-fit: cover !important;
			}

			.list_b_img ::v-deep img {
				aspect-ratio: 640 / 350 !important;
				width: 100% !important;
				height: 100% !important;
				object-fit: cover !important;
			}

			.list_b_img ::v-deep .u-lazy-item {
				aspect-ratio: 640 / 350 !important;
				width: 100% !important;
				height: 100% !important;
				object-fit: cover !important;
			}

			.list_sb_img {
				border-radius: 8rpx;
				width: 100%;
				height: 100%;
			}

			.list_sb_imgVip {
				border-radius: 8rpx 0 0 0;
				position: absolute;
				top: 0;
				left: 0;
				width: 84rpx;
				height: 44rpx;
			}

			.list_sb_likeBtn {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 8rpx;
				right: 8rpx;
			}

			.list_sb_watchBox {
				width: calc(100% - 40rpx);
				background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%);
				padding: 20rpx;
				position: absolute;
				bottom: 0;
				left: 0;

				.list_sb_watch {
					background: #00000080;
					color: #fff;
					padding: 0 16rpx;
					height: 42rpx;
					border-radius: 24rpx;
					font-size: 24rpx;

					.eye {
						margin-right: 4rpx;
					}

				}

				.list_sb_time {
					color: #fff;
					font-size: 24rpx;
				}
			}

			.cgBox {
				height: calc(100% - 96rpx);
				background: rgba(0, 0, 0, 0.4);
				/* 仅背景半透明 */
				position: absolute;
				top: 0;
				padding: 48rpx 32rpx;

				.rshot {
					width: 180rpx;
					height: 106rpx;
					position: absolute;
					right: 0;
					top: 0;
				}

				.cgTitle {
					font-family: PingFang SC;
					font-weight: 500;
					font-size: 40rpx;
					text-align: center;
					color: #FFFFFF;
					margin-bottom: 40rpx;
				}

				.cgTxt {
					font-family: PingFang SC;
					font-weight: 500;
					font-size: 26rpx;
					text-align: center;
					color: #FFFFFF;
					margin-bottom: 8rpx;
				}
			}
		}

		.list_sb_txtBox {
			.list_sb_name {
				white-space: nowrap;
				/* 不换行 */
				overflow: hidden;
				/* 超出隐藏 */
				text-overflow: ellipsis;
				width: 100%;
				color: #000000;
				font-size: 28rpx;
				line-height: 40rpx;
			}

			.list_sb_txt {
				font-size: 24rpx;
				color: #999999;
				line-height: 34rpx;
			}
		}
	}

	.live_more {
		margin-top: 16rpx;

		.live_moreBtn {
			line-height: 2rem;
			border-radius: 10rpx;
			height: 64rpx;
			font-size: 24rpx;

			.live_change {
				width: 32rpx;
				height: 32rpx;
			}
		}
	}
</style>