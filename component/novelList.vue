<template>
	<view>
		<view class="page_component page_zy" v-if="isMore==false">
			<view class="list_title flex_center text_600 " v-if="titleShow">
				<view class="title_dot bg_color "></view>
				{{title}}
				<zqList :type="1"></zqList>
			</view>
			<view class=" gird3">
				<view v-for="(itema,index) in this.list.novelList" :key="index">
					<!-- 大图列表 -->
					<view class="list_b" v-if="gird3Show">
						<view v-if="itema.type=='ad'" @click="goUrl(item.androidurl,item.id)">
							<view class="list_b_imgBox list_b3_imgbl">
								<u-lazy-load :image="itema.imgs" border-radius="10" mode="widthFix"
									class="list_ad_3 list_b_img_bgh" />
								<view class="list_b_watchBox flex_between">
									<view class="list_b_watch flex_between text_600">
										<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
										2564
									</view>
									<!-- <view class="list_b_time text_600 font_fff">{{itema.duration}}</view> -->
								</view>
							</view>

							<view class="list_b_txtBox">
								<view class="list_b_name text_600">{{itema.name}}</view>
							</view>
						</view>
						<view v-else @click="goVideo(itema.id)">
							<view class="list_b_imgBox list_b3_imgbl">
								<u-lazy-load v-if="decryptedCache[itema.enpic]" :image="decryptedCache[itema.enpic].url"
									class="list_b_img " mode="widthFix" style="width: 220rpx;" border-radius="10" />
								<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
									mode="scaleToFill" border-radius="10"
									@load="() => handleLazyLoad(itema.enpic, index)" />
								<image src="/static/common/addLike.png" class="list_b_likeBtn"
									@click.stop="goCollect(itema.id,index)" v-if="itema.is_collect==0">
								</image>
								<image src="/static/common/like.png" class="list_b_likeBtn"
									@click.stop="goCollect(itema.id,index)" v-else></image>
								<view class="list_b_watchBox flex_between">
									<view class="list_b_watch flex_between text_600">
										<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
										{{itema.eyes}}
									</view>
									<!-- <view class="list_b_time text_600 font_fff">{{itema.duration}}</view> -->
								</view>
							</view>
							<view class="list_b_txtBox">
								<view class="list_b_name text_600">{{itema.title}}</view>
								<view class="list_b_txt text_600">共{{itema.chapterNum}}章</view>
							</view>
						</view>

					</view>
				</view>

			</view>
			<view class=" gird2">
				<!-- 大图列表 -->
				<view v-for="(item,index) in this.list.novelList" :key="index">

					<view class="list_b" v-if="bigShow">
						<view  v-if="item.type=='ad'" @click="goUrl(item.androidurl,item.id)">
							<view  class="list_b_imgBox list_b_imgbl">
								<u-lazy-load :image="item.imgs" border-radius="10" class="list_ad list_b_img_bgh" />
								<view class="list_b_watchBox flex_between">
									<view class="list_b_watch flex_between text_600">
										<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
										2564
									</view>
									<!-- <view class="list_b_time text_600 font_fff">{{itema.duration}}</view> -->
								</view>
							</view>
							
							<view class="list_b_txtBox">
								<view class="list_b_name text_600">{{item.name}}</view>
							</view>
						</view>
						<view v-else @click="goVideo(item.id)">
							<view class="list_b_imgBox list_b_imgbl">
								<u-lazy-load v-if="decryptedCache[item.enpic]" :image="decryptedCache[item.enpic].url"
									class="list_b_img " mode="widthFix" style="width: 380rpx;" border-radius="10" />
								<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
									mode="scaleToFill" border-radius="10"
									@load="() => handleLazyLoad(item.enpic, index)" />
								<!-- <image :src="item.imgs" class="list_b_img list_b_img_bg" lazy-load></image> -->
								<!-- <image src="/static/common/vip.png" class="list_b_imgVip"></image> -->
								<image src="/static/common/addLike.png" class="list_b_likeBtn"
									@click.stop="goCollect(item.id,index)" v-if="item.is_collect==0">
								</image>
								<image src="/static/common/like.png" class="list_b_likeBtn"
									@click.stop="goCollect(item.id,index)" v-else></image>
								<view class="list_b_watchBox flex_between">
									<view class="list_b_watch flex_between text_600">
										<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
										{{item.eye}}
									</view>
									<view></view>
								</view>

							</view>
							<view class="list_b_txtBox">
								<view class="list_b_name text_600">{{item.title}}</view>
								<view class="list_b_txt text_600">共{{item.chapterNum}}章</view>
							</view>
						</view>


					</view>
				</view>
			</view>
			<view v-if="this.bottowTxt">
				<ggList :type="3"></ggList>
			</view>
			<view class="live_more gird2 " v-if="moreShow">
				<view class="live_moreBtn flex_justifycenter text_400 " @click="getMore()">
					查看更多
					<u-icon name="arrow-right" :color="moreColor" size="16" class="live_change"></u-icon>
				</view>
				<view class="live_moreBtn flex_justifycenter text_400 " @click="getproducts(131,list.id)">
					换一批
					<u-icon name="reload" :color="moreColor" size="16" class="live_change"></u-icon>
				</view>

			</view>
			<zqList></zqList>
			<!-- <view style="margin-top: 20rpx;" v-if="list.hfList.imgs"
				@click="goUrl(list.hfList.androidurl,list.hfList.id)">
				<u-lazy-load :image="list.hfList.imgs" border-radius="10" class="list_hf list_b_img_bgh" />
			</view> -->
		</view>
		<view class="page_component page_pd" v-else>
			<view class="list_title flex_center text_600 " v-if="titleShow">
				<view class="title_dot bg_color"></view>
				{{title}}
				<zqList :type="1"></zqList>
			</view>
			<view class=" gird2">
				<!-- 大图列表 -->
				<view v-for="(item,index) in videoList" :key="index">
					<view class="list_b" v-if="bigShow">
						<view  v-if="item.type=='ad'" @click="goUrl(item.androidurl,item.id)">
							<view class="list_b_imgBox list_b_imgbl">
								<u-lazy-load :image="item.imgs" border-radius="10" class="list_ad list_b_img_bgh" />
							    <view class="list_b_watchBox flex_between">
							    	<view class="list_b_watch flex_between text_600">
							    		<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
							    		2564
							    	</view>
							    	<!-- <view class="list_b_time text_600 font_fff">{{itema.duration}}</view> -->
							    </view>
							</view>
							
							<view class="list_b_txtBox">
								<view class="list_b_name text_600">{{item.name}}</view>
							</view>
						</view>
						<view v-else @click="goVideo(item.id)">
							<view class="list_b_imgBox list_b_imgbl">
								<u-lazy-load v-if="decryptedCache[item.enpic]" :image="decryptedCache[item.enpic].url"
									class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
								<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
									mode="scaleToFill" border-radius="10"
									@load="() => handleLazyLoad(item.enpic, index)" />
								<!-- <image :src="item.imgs" class="list_b_img list_b_img_bg" lazy-load></image> -->
								<!-- <image src="/static/common/vip.png" class="list_b_imgVip"></image> -->
								<image src="/static/common/addLike.png" class="list_b_likeBtn"
									@click.stop="goCollect(item.id,index)" v-if="item.is_collect==0">
								</image>
								<image src="/static/common/like.png" class="list_b_likeBtn"
									@click.stop="goCollect(item.id,index)" v-else></image>
								<view class="list_b_watchBox flex_between">
									<view class="list_b_watch flex_between text_600">
										<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
										{{item.eye}}
									</view>
									<view></view>
								</view>
							</view>
							<view class="list_b_txtBox">
								<view class="list_b_name text_600">{{item.novel_name||item.title}}</view>
								<view class="list_b_txt text_600">共{{item.chapterNum}}章</view>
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
		goxsDetial
	} from '@/utils/goNextPage.js';
	import zqList from '@/component/zqList.vue'
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import CryptoJS from "crypto-js";
	import {
		addNovelCollect,
		novelLoadNewBatch,
		products,
		clickRecord,
		novelBatch
	} from '/utils/api.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	export default {
		components: {
			zqList,
		},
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
				type: [Array, Object], // ✅ 支持数组或对象
				default: () => ([]), // ✅ 默认值为数组（推荐用函数返回）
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
			hfList: {
				type: Object,
				default: {},
			},
			
		},
		data() {
			return {
				// 加载更多的列表
				videoList: [],
				// 不加载
				comicList: [],
				decryptedCache: [], // 存储已解密的 Blob URL
				placeholder: '/static/common/bg_s.png',
				adList: [],
				bottowTxt: [],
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
			this.bottowTxt = getApp().globalData.txtList
			if (getApp().globalData.isWhice == 5) {
				this.placeholder = '/static/5lu/bg_s.png'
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
			async getproducts(val, id) {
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
						this.goChange(id)
					}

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
				if (this.isLable == 0) {
					uni.navigateTo({
						url: '/pages/index/video?id=' + id
					});
				} else if (this.isLable == 1) {
					goxsDetial(id)
					// uni.navigateTo({
					// 	url: '/pages/comic/comicRead?isLable' + "=2" + '&id=' + id
					// });
				} else if (this.isLable == 2) {
					uni.navigateTo({
						url: '/pages/comic/video'
					});
				}

			},
			// 图片解密
			async goImg() {
				if (this.isMore == false) {} else {
					// 先过滤掉 list 中已经存在于 videoList 的元素
					const filteredList = this.list.filter(
						item => !this.videoList.some(v => v.id === item.id) // 判断 id 是否重复
					);

					if (filteredList.length > 5 || this.list.length < 6) {
						this.videoList.push(...filteredList);
					}
					for (const item of this.videoList.slice(-filteredList.length)) {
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
				const id = this.list.id
				const indexVal = this.indexVal
				// 向父组件传title的id
				this.$emit('sendId', {
					id,
					indexVal
				})
			},
			// 换一批
			async goChange(id) {
				if(id){
					try {
						const params = {
							cid: id,
						};
						const data = await novelLoadNewBatch(params);
						if (Array.isArray(data.data) && this.adList.length > 0) {
							const adItem = this.adList[Math.floor(Math.random() * this.adList.length)];
							const insertIndex = Math.min(
								Math.floor(Math.random() * 6) + 1,
								data.data.length
							);
							data.data.splice(insertIndex, 0, {
								...adItem,
								type: 'ad'
							});
						}
					
						this.list.novelList = data.data
					
					} catch (error) {
						console.error('获取首页长视频失败:', error);
					}
				}else{
					try {
						const params = {};
						const data = await novelBatch(params);
						if (Array.isArray(data.data) && this.adList.length > 0) {
							const adItem = this.adList[Math.floor(Math.random() * this.adList.length)];
							const insertIndex = Math.min(
								Math.floor(Math.random() * 4) + 1,
								data.data.length
							);
							data.data.splice(insertIndex, 0, {
								...adItem,
								type: 'ad'
							});
						}
						this.list.novelList= data.data
					
					} catch (error) {
						console.error('获取首页长视频失败:', error);
					}
				}
				
			},
			// 收藏
			async goCollect(id, index) {
				if (this.isMore == false) {
					if (this.list.novelList[index].is_collect == 0) {
						this.list.novelList[index].is_collect = 1
					} else {
						this.list.novelList[index].is_collect = 0
					}
				} else {
					if (this.videoList[index].is_collect == 0) {
						this.videoList[index].is_collect = 1
					} else {
						this.videoList[index].is_collect = 0
					}
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						nid: id,
					};
					const data = await addNovelCollect(params);
				} catch (error) {}
			},

		}
	}
</script>

<style lang="scss" scoped>
	.list_hf {
		display: block;
		border-radius: 8rpx;
		width: auto !important;
		height: 130rpx;
		object-fit: cover;
	}

	.list_hf ::v-deep img {
		aspect-ratio: 640 / 150 !important;
		object-fit: cover !important;
	}

	.list_hf ::v-deep .u-lazy-item {
		aspect-ratio: 640 / 150 !important;
		object-fit: cover !important;
	}

	.list_title {
		color: $title-fontColor;
		margin-bottom: 16rpx;
		font-size: 24rpx;
		margin-top: 16rpx;

		.title_dot {
			width: 6rpx;
			height: 24rpx;
			border-radius: 4rpx;
			margin-right: 16rpx;
		}
	}

	.list_b {
		.list_ad {
			display: block;
			border-radius: 8rpx;
			width: auto !important;
			height: 486rpx;
			object-fit: cover;
			// height: 100% !important;
			// width: 100% !important;
		}

		.list_ad ::v-deep img {
			// width: 100% !important;
			// height:180rpx !important;
			aspect-ratio: 170 / 243 !important;
			object-fit: cover !important;
		}

		.list_ad ::v-deep .u-lazy-item {
			// width: 100% !important;
			// aspect-ratio: 170 / 243 !important;
			height: 486rpx !important;
			object-fit: cover !important;
		}


		.list_ad_3 {
			display: block;
			border-radius: 8rpx;
			width: auto !important;
			height: 312rpx;
			object-fit: cover;
			// height: 100% !important;
			// width: 100% !important;
		}

		.list_ad_3 ::v-deep img {
			// width: 100% !important;
			// height:180rpx !important;
			aspect-ratio: 109 / 156 !important;
			object-fit: cover !important;
		}

		.list_ad_3 ::v-deep .u-lazy-item {
			// width: 100% !important;
			// aspect-ratio: 109 / 156 !important;
			height: 312rpx !important;
			object-fit: cover !important;
		}

		.list_s_imgBox {
			aspect-ratio: 170 / 93;
		}

		.list_b_imgbl {
			aspect-ratio: 170 / 243;
		}

		.list_b3_imgbl {
			aspect-ratio: 109 / 156;
		}

		.list_b_imgBox {
			border-radius: 8rpx;
			width: 100%;
			object-fit: cover;
			position: relative;
			overflow: hidden;

			.list_b_img {

				border-radius: 8rpx;
				width: 100%;
				height: 100% !important;
			}

			.list_b_imgVip {
				border-radius: 8rpx 0 0 0;
				position: absolute;
				top: 0;
				left: 0;
				width: 84rpx;
				height: 44rpx;
			}

			.list_b_likeBtn {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 8rpx;
				right: 8rpx;
			}

			.list_b_watchBox {
				width: calc(100% - 40rpx);
				background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%);
				padding: 8rpx 20rpx;
				position: absolute;
				bottom: 0;
				left: 0;

				.list_b_watch {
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

				.list_b_time {
					color: #fff;
					font-size: 24rpx;
				}
			}

		}

		.list_b_txtBox {
			.list_b_name {
				white-space: nowrap;
				/* 不换行 */
				overflow: hidden;
				/* 超出隐藏 */
				text-overflow: ellipsis;
				width: 100%;
				color: $video-fontColor;
				font-size: 28rpx;
				line-height: 40rpx;
			}

			.list_b_txt {
				font-size: 24rpx;
				color: #999999;
				line-height: 34rpx;
			}
		}
	}

	.list_sb {
		.list_sb_imgBox {
			border-radius: 8rpx;
			aspect-ratio: 351 / 194;
			width: 100%;
			object-fit: cover;
			position: relative;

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
			color: $more-fontColor;
			background-color: $more-bgColor;

			.live_change {
				width: 32rpx;
				height: 32rpx;
			}
		}
	}
</style>