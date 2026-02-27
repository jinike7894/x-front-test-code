<template>
	<view>
		<view class="list_title font_000 flex_center text_600  page_zy" v-if="titleShow">
			<view class="title_dot bg_color"></view>
			{{title}}
			<zqList :type="1"></zqList>
		</view>
		<view class="page_component page_pd" v-if="isMore==false">
			<!-- 小图列表 -->
			<view>
				<view class="list_sb" v-for="(item,index) in list.videoList.slice(0,1)" :key="index"
					@click="goVideo(item.vid)">
					<view class="list_sb_imgBox">
						<u-lazy-load v-if="decryptedCache[item.enpic]" :image="decryptedCache[item.enpic].url"
							class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
						<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%" mode="scaleToFill"
							border-radius="10" @load="() => handleLazyLoad(item.enpic, index)" />
						<image src="/static/common/addLike.png" class="list_sb_likeBtn"
							@click.stop="goCollect(item.vid,index)" v-if="item.is_collect==0"></image>
						<image src="/static/common/like.png" class="list_sb_likeBtn"
							@click.stop="goCollect(item.vid,index)" v-else></image>
						<view class="list_sb_watchBox flex_between">
							<view class="list_sb_watch flex_between text_600">
								<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
								{{item.eyes}}
							</view>
							<view class="list_sb_time text_600">{{item.duration}}</view>
						</view>

					</view>
					<view class="list_sb_txtBox">
						<view class="list_sb_name text_600">{{item.vod_name||item.title}}</view>
						<view class="list_b_txt text_600" style="color: #999;font-size: 24rpx;">
							<span v-for="(items,indexs) in item.tags" :key="indexs"
								style="margin-right:8rpx;">{{items.title}}</span>
						</view>
					</view>
				</view>
			</view>
			<view class="gird2">
				<view v-for="(item,index) in list.videoList.slice(1)" :key="index">
					<view class="list_b yhclggsj" v-if="item.type=='ad'" @click="goUrl(item.androidurl,item.id)">
						<view class="list_s_imgBox list_b_imgBox">
							<u-lazy-load :image="item.imgs" border-radius="10" height="100%" mode="scaleToFill"
								class="list_ad list_b_img_bgh" />
							<view class="list_b_watchBox flex_between">
								<view class="list_b_watch flex_between text_600">
									<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
									2456
								</view>
								<view class="list_b_time text_600">23:20</view>
							</view>
						</view>
						<view class="list_b_txtBox">
							<view class="list_b_name text_600">{{item.name}}</view>
						</view>

					</view>
					<view v-else class="list_b " @click="goVideo(item.vid)">
						<view class="list_s_imgBox list_b_imgBox">
							<u-lazy-load v-if="decryptedCache[item.enpic]" :image="decryptedCache[item.enpic].url"
								class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
							<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
								mode="scaleToFill" border-radius="10" @load="() => handleLazyLoad(item.enpic, index)" />
							<!-- <image :src="item.imgs" class="list_b_img list_b_img_bgh" lazy-load></image> -->
							<!-- <image :src="item.imgs" class="list_b_img"></image> -->
							<!-- <image src="/static/common/vip.png" class="list_b_imgVip"></image> -->
							<image src="/static/common/addLike.png" class="list_b_likeBtn"
								@click.stop="goCollect(item.vid,index+1)" v-if="item.is_collect==0"></image>
							<image src="/static/common/like.png" class="list_b_likeBtn"
								@click.stop="goCollect(item.vid,index+1)" v-else></image>
							<view class="list_b_watchBox flex_between">
								<view class="list_b_watch flex_between text_600">
									<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
									{{item.eyes}}
								</view>
								<view class="list_b_time text_600">{{item.duration}}</view>
							</view>
						</view>
						<view class="list_b_txtBox">
							<view class="list_b_name text_600">{{item.vod_name}}</view>
							<view class="list_b_txt text_600">
								<span v-for="(items,indexs) in item.tags" :key="indexs"
									style="margin-right:8rpx;">{{items.title}}</span>
							</view>
						</view>
					</view>
				</view>

			</view>
			<view v-if="this.bottowTxt">
				<ggList :type="3"></ggList>
			</view>


			<view class="live_more gird2 ">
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
		</view>
		<view class="page_component page_pd" v-else>
			<view class=" gird2">
				<!-- 大图列表 -->
				<view v-for="(item,index) in videoList" :key="index" v-if="bigShow">
					<view class="list_b" @click="goVideo(item.vid)">
						<view>
							<view class="list_b_imgBox list_b_imgbl">
								<u-lazy-load v-if="decryptedCache[item.enpic]" :image="decryptedCache[item.enpic].url"
									class="list_b_img " mode="scaleToFill" style="width: 100rpx; max-height: 180rpx;"
									border-radius="10" />
								<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
									mode="aspectFill" border-radius="10"
									@load="() => handleLazyLoad(item.enpic, index)" />
								<image src="/static/common/addLike.png" class="list_b_likeBtn"
									@click.stop="goCollect(item.vid,index)" v-if="item.is_collect==0">
								</image>
								<image src="/static/common/like.png" class="list_b_likeBtn"
									@click.stop="goCollect(item.vid,index)" v-else></image>
								<view class="list_sb_watchBox flex_between">
									<view class="list_sb_watch flex_between text_600">
										<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
										{{item.eyes}}
									</view>
									<view class="list_b_time text_600">{{item.duration}}</view>
								</view>
							</view>
							<view class="list_b_txtBox">
								<view class="list_b_name text_600">{{item.vod_name ||item.title}}</view>
								<view class="list_b_txt text_600" style="color: #999;font-size: 24rpx;">
									<span v-for="(items,indexs) in item.tags" :key="indexs"
										style="margin-right:8rpx;">{{items.title}}</span>
								</view>
							</view>
						</view>

					</view>
				</view>
				<!-- 小图列表 -->
				<!-- 小图列表 -->
				<view v-for="(item,index) in videoList" :key="index" v-if="smallShow">
					<view v-if="item.type=='ad'" class="list_b yhclggsj" @click="goUrl(item.androidurl,item.id)">
						<view class="list_s_imgBox list_b_imgBox">
							<u-lazy-load :image="item.imgs" border-radius="10" height="100%" mode="scaleToFill"
								class="list_ad list_b_img_bgh" />
						</view>
						<view class="list_b_watchBox flex_between">
							<view class="list_b_watch flex_between text_600">
								<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
								2456
							</view>
							<view class="list_b_time text_600">23:20</view>
						</view>
						<view class="list_b_txtBox">
							<view class="list_b_name text_600">{{item.name}}</view>
						</view>
					</view>

					<view class="list_b" v-else @click="goVideo(item.vid)">
						<view class="list_s_imgBox list_b_imgBox">
							<image :src="item.imgs" class="list_b_img list_b_img_bgh" lazy-load></image>
							<!-- <image src="/static/common/vip.png" class="list_b_imgVip"></image> -->
							<image src="/static/common/addLike.png" class="list_b_likeBtn"
								@click.stop="goCollect(item.vid,index)" v-if="item.is_collect==0"></image>
							<image src="/static/common/like.png" class="list_b_likeBtn"
								@click.stop="goCollect(item.vid,index)" v-else></image>
							<view class="list_b_watchBox flex_between">
								<view class="list_b_watch flex_between text_600">
									<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
									{{item.eyes}}
								</view>
								<view class="list_b_time text_600">{{item.duration}}</view>
							</view>
						</view>
						<view class="list_b_txtBox">
							<view class="list_b_name text_600">{{item.vod_name ||item.title}}</view>
							<view class="list_b_txt text_600" style="color: #999;font-size: 24rpx;">
								<span v-for="(items,indexs) in item.tags" :key="indexs"
									style="margin-right:8rpx;">{{items.title}}</span>
							</view>
						</view>
					</view>
				</view>
			</view>
			<!-- 超大图列表 -->
			<view v-if="superBig">
				<view class="list_sb" v-for="(item,index) in videoList" :key="index">
					<view class="yhclggsj" style="margin-top: 20rpx;" v-if="item.type=='hfAd'"
						@click="goUrl(item.androidurl,item.id)">
						<u-lazy-load :image="item.imgs" border-radius="10" class="list_hf list_b_img_bgh" />
					</view>
					<view v-else>
						<view class="list_sb_imgBox" @click="goVideo(item.vid)">
							<u-lazy-load v-if="decryptedCache[item.enpic]" :image="decryptedCache[item.enpic].url"
								class="list_b_img " height="100%" mode="aspectFill" border-radius="10" />
							<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%" mode="aspectFill"
								border-radius="10" @load="() => handleLazyLoad(item.enpic, index)" />
							<image src="/static/common/addLike.png" class="list_sb_likeBtn"
								@click.stop="goCollect(item.vid,index)" v-if="item.is_collect==0"></image>
							<image src="/static/common/like.png" class="list_sb_likeBtn"
								@click.stop="goCollect(item.vid,index)" v-else></image>
							<view class="list_sb_watchBox flex_between">
								<view class="list_sb_watch flex_between text_600">
									<u-icon name="eye-fill" color="#FFFFFF" size="16" class="eye"></u-icon>
									{{item.eyes}}
								</view>
								<view class="list_b_time text_600">{{item.duration}}</view>
							</view>

						</view>
						<view class="list_sb_txtBox">
							<view class="list_sb_name text_600">{{item.vod_name}}</view>
							<view class="list_b_txt text_600" v-for="(items,indexs) in item.tags" :key="indexs"
								style="color: #999;font-size: 24rpx;display: inline-block;">
								{{items.title}}
							</view>
						</view>
					</view>

				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import ggList from './ggList.vue';
	import zqList from '@/component/zqList.vue'
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import CryptoJS from "crypto-js";
	import {
		addCollect,
		loadNewBatch,
		clickRecord,
		products
	} from '/utils/api.js';
	import {
		decryptImage,
		decryptImagea
	} from "@/utils/decryptImage.js";
	import {
		govideoDetial
	} from '@/utils/goNextPage.js';
	export default {
		components: {
			zqList,
			ggList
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
			tabId: {
				type: Number,
				default: 0,
			},
			hfList: {
				type: Object,
				default: {},
			},
			isSearch: {
				type: Number,
				default: 0,
			}

		},
		data() {
			return {
				moreColor: '#FFFFFF',
				// 加载更多的列表
				videoList: [],
				// 不加载
				avList: [],
				decryptedCache: [], // 存储已解密的 Blob URL
				placeholder: '/static/common/bg_h.png',
				oldId: '',
				isActive: true, // 控制当前组件是否仍然活跃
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
			},
			tabId(newVal, oldVal) {
				this.oldId = oldVal
				// 你的逻辑
			},

		},
		beforeDestroy() {
			this.isActive = false; // 组件销毁时标记为不活跃
		},

		mounted() {
			if (getApp().globalData.isWhice == 5) {
				this.placeholder = '/static/5lu/bg_h.png'
				this.moreColor = '#FFFFFF99'
			}
			this.videoList = []
			this.isActive = true
			this.goImg()
			this.bottowTxt = getApp().globalData.txtList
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
					// 检查组件是否仍然活跃
					if (!this.isActive) {
						return;
					}
					this.$set(this.decryptedCache, encryptedPath, url);
				} catch (e) {
					console.error('图片解密失败:', e);
				}
			},
			//下一步
			goVideo(id) {
				if (this.isLable == 0) {
					govideoDetial(id)
					// uni.navigateTo({
					// 	url: '/pages/index/video?id=' + id
					// });
				} else if (this.isLable == 1) {
					uni.navigateTo({
						url: '/pages/comic/comicRead?isLable' + "=1"
					});
				} else if (this.isLable == 2) {
					uni.navigateTo({
						url: '/pages/comic/video'
					});
				}

			},
			// 图片解密
			async goImg() {
				if (this.isMore == false) {
					for (const item of this.list.videoList) {
						if (item.type === 'ad' || item.type === 'hfAd') {
							try {
								const {
									url
								} = await decryptImage(item.imgs);
								item.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					}

				} else {
					if (Array.isArray(this.list)) {
						if (this.isSearch == 1) {
							for (const item of this.list) {
								// 判断 this.videoList 里是否已经存在相同 vid
								const exists = this.videoList.some(v => v.vid === item.vid);

								if (!exists) {
									this.videoList.push(item);
								}
							}
						} else {
							this.videoList.push(...this.list)
						}

						for (const item of this.videoList.slice(-this.list.length)) {
							if (item.type === 'ad' || item.type === 'hfAd') {
								return
							} else {
								try {
									const result = await decryptImage(item.enpic);
									// 根据返回值结构判断
									item.imgs = result.url || result;
								} catch (decryptError) {
									console.error("图片解密失败:", decryptError);
								}
							}

							const exists = this.videoList.some(v => v.vid === item.vid);
							if (!exists) {
								this.videoList.push(item);
							}
						}


						console.log(this.videoList, 'this.videoList');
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
			// 换一批
			async goChange(id) {
				try {
					const params = {
						cid: id,
					};
					const data = await loadNewBatch(params);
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
					console.log(this.list.videoList, data, '换一批')
					this.list.videoList = data.data
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 收藏
			async goCollect(id, index) {
				if (this.isMore == false) {
					if (this.list.videoList[index].is_collect == 0) {
						this.list.videoList[index].is_collect = 1
					} else {
						this.list.videoList[index].is_collect = 0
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
						vid: id,
					};
					const data = await addCollect(params);

				} catch (error) {}
			},

		}
	}
</script>

<style lang="scss" scoped>
	.list_title {
		font-size: 24rpx;

		.title_dot {
			width: 6rpx;
			height: 30rpx;
			border-radius: 4rpx;
			margin-right: 16rpx;
		}
	}

	.list_ad {
		display: block;
		border-radius: 8rpx;
		width: auto !important;
		height: 180rpx !important;
		object-fit: cover;
		// height: 100% !important;
		// width: 100% !important;
	}

	.list_ad ::v-deep img {
		// width: 100% !important;
		height: 180rpx !important;
		// aspect-ratio: 109 / 156 !important;
		object-fit: cover !important;
	}

	.list_ad ::v-deep .u-lazy-item {
		// width: 100% !important;
		// aspect-ratio: 109 / 156 !important;
		height: 180rpx !important;
		object-fit: cover !important;
	}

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

	.list_b {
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
			width: 100%;
			height: 180rpx;
			/* ✅ 必须设置高度 */
			border-radius: 8rpx;
			overflow: hidden;
			aspect-ratio: 64 / 35;
			/* ✅ 防止图片溢出 */
			position: relative;
			// aspect-ratio: 170 / 93 !important;

			.list_b_img {
				display: block;
				border-radius: 8rpx;
				width: auto !important;
				height: 180rpx;
				object-fit: cover;
				background-color: $color-bg;
				// height: 100% !important;
				// width: 100% !important;
			}

			.list_b_img ::v-deep img {
				// width: 100% !important;
				// height:180rpx !important;
				aspect-ratio: 109 / 156 !important;
				object-fit: cover !important;
			}

			.list_b_img ::v-deep .u-lazy-item {
				// width: 100% !important;
				aspect-ratio: 109 / 156 !important;
				// height: 180rpx !important;
				object-fit: cover !important;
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
					color: $video-time;
					padding: 0 16rpx;
					height: 42rpx;
					border-radius: 24rpx;
					font-size: 24rpx;

					.eye {
						margin-right: 4rpx;
					}

				}

				.list_b_time {
					color: $video-time;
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
				font-size: 24rpx !important;
				// line-height: 34rpx;
			}

			.list_b_txt {
				font-size: 22rpx;
				color: #999999 !important;
				// line-height: 30rpx;
				// display: inline-block;
				margin-right: 8rpx;
			}
		}

	}

	.list_sb {
		margin-bottom: 8rpx;

		.list_sb_imgBox {
			border-radius: 8rpx;
			aspect-ratio: 351 / 194 !important;
			width: 100%;
			// height: 384rpx;
			object-fit: cover;
			position: relative;
			overflow: hidden;

			.list_sb_img {
				border-radius: 8rpx;
				width: 100%;
				height: 100%;
				background-color: $color-bg ;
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
					color: $video-time;
					padding: 0 16rpx;
					height: 42rpx;
					border-radius: 24rpx;
					font-size: 24rpx;

					.eye {
						margin-right: 4rpx;
					}

				}

				.list_b_time {
					color: $video-time;
					font-size: 24rpx;
				}

				.list_sb_time {
					color: $video-time;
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
				color: $video-fontColor;
				font-size: 24rpx;
				// line-height: 34rpx;
			}

			.list_sb_txt {
				font-size: 22rpx;
				color: #999999;
				// line-height: 30rpx;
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