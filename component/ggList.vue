<template>
	<view class="page_zy">
		<!-- <view class="list_title page_sx flex_center text_600 ">
			<view class="title_dot bg_color"></view>
			{{title}}
		</view> -->
		<view class=" gird2" style="margin: 20rpx 0;" v-if="type==0">
			<!-- 大图列表 -->
			<view class="yhclggsj" v-for="(item,index) in ggImg" :key="index" @click="gogg(item.androidurl,item.id)">
				<view class="list_b">
					<view>
						<view class="list_b_imgBox list_b_imgbl">
							<u-lazy-load v-if="decryptedCache[item.imgs]" :image="decryptedCache[item.imgs].url"
								class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
							<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
								mode="scaleToFill" border-radius="10" @load="() => handleLazyLoad(item.imgs, index)" />
							<!-- <view class="jrzbjBtn text_600">
								进入直播间
							</view> -->
							<view class="mfBox">
								<image src="/static/topgg/mf.png" class="mf"></image>
							</view>
							<view class="list_b_watchBox flex_between">
								<view class="list_b_watch flex_center text_600">
									<!-- <view class="list_dot"></view> -->
									<!-- <view class="list_down text_600">{{item.downnum}}</view>人在线 -->
								</view>
								<view class="list_b_watch flex_center text_600">
									<image src="/static/common/zbz.png" class="zbzIcon"></image>
									直播中
								</view>
							</view>
						</view>
					</view>

				</view>
			</view>
		</view>
		<view class="tcjy" v-if="type==1">
			<view class="tcjy_titleBox flex_between">
				<view :class="tcjyIndex==0?'tcjy_tab_a':'tcjy_tab'" @click="choosetab(0)">全部</view>
				<view :class="tcjyIndex==1?'tcjy_tab_a':'tcjy_tab'" @click="choosetab(1)">小圈-经济型</view>
				<view :class="tcjyIndex==2?'tcjy_tab_a':'tcjy_tab'" @click="choosetab(2)">中圈-性价比</view>
				<view :class="tcjyIndex==3?'tcjy_tab_a':'tcjy_tab'" @click="choosetab(3)">大圈-高端网红</view>
			</view>
			<view class="tcypList" v-if="tcjyIndex==0">
				<view class="tcypList_li yhclggsj" v-for="(item,index) in tcypList" :key="index"
					@click="goPopup(item.androidurl,item.id)">
					<view class="tl_li_titleBox flex_between">
						<view class="tB_left flex_center">
							<u-lazy-load v-if="decryptedCache[item.imgs]" :image="decryptedCache[item.imgs].url"
								class="tB_tx " height="100%" mode="scaleToFill" border-radius="50" />
							<u-lazy-load v-else :image="placeholder" class="tB_tx " height="100%" mode="scaleToFill"
								border-radius="50" @load="() => handleLazyLoad(item.imgs, index)" />
							<!-- <image src="/static/clear/tx.png" class="tB_tx"></image> -->
							{{item.name}}
							<view class="mapBox flex_center">
								<u-icon name="map-fill" color="#8996C7" size="12"></u-icon>
								{{item.distance}}
							</view>
						</view>
						<view class="tB_right">
							查看联系方式
						</view>

					</view>
					<view class="tB_txt text_400">
						{{item.preferences}}
					</view>
					<view class="gird3">
						<view v-for="(itema,indexa) in item.pics" :key="indexa">
							<u-lazy-load v-if="decryptedCache[itema.img]" :image="decryptedCache[itema.img].url"
								class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
							<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
								mode="scaleToFill" border-radius="10" @load="() => handleLazyLoad(itema.img, indexa)" />
						</view>

					</view>

				</view>
			</view>
			<view class="tcypList" v-if="tcjyIndex==1">
				<view class="tcypList_li yhclggsj" v-for="(item,index) in tcypLista" :key="index"
					@click="goPopup(item.androidurl,item.id)">
					<view class="tl_li_titleBox flex_between">
						<view class="tB_left flex_center">
							<u-lazy-load v-if="decryptedCache[item.imgs]" :image="decryptedCache[item.imgs].url"
								class="tB_tx " height="100%" mode="scaleToFill" border-radius="50" />
							<u-lazy-load v-else :image="placeholder" class="tB_tx " height="100%" mode="scaleToFill"
								border-radius="50" @load="() => handleLazyLoad(item.imgs, index)" />
							<!-- <image src="/static/clear/tx.png" class="tB_tx"></image> -->
							{{item.name}}
							<view class="mapBox flex_center">
								<u-icon name="map-fill" color="#8996C7" size="12"></u-icon>
								{{item.distance}}
							</view>
						</view>
						<view class="tB_right">
							查看联系方式
						</view>

					</view>
					<view class="tB_txt text_400">
						{{item.preferences}}
					</view>
					<view class="gird3">
						<view v-for="(itema,indexa) in item.pics" :key="indexa">
							<u-lazy-load v-if="decryptedCache[itema.img]" :image="decryptedCache[itema.img].url"
								class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
							<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
								mode="scaleToFill" border-radius="10" @load="() => handleLazyLoad(itema.img, indexa)" />
						</view>

					</view>

				</view>
			</view>
			<view class="tcypList" v-if="tcjyIndex==2">
				<view class="tcypList_li yhclggsj" v-for="(item,index) in tcypListb" :key="index"
					@click="goPopup(item.androidurl,item.id)">
					<view class="tl_li_titleBox flex_between">
						<view class="tB_left flex_center">
							<u-lazy-load v-if="decryptedCache[item.imgs]" :image="decryptedCache[item.imgs].url"
								class="tB_tx " height="100%" mode="scaleToFill" border-radius="50" />
							<u-lazy-load v-else :image="placeholder" class="tB_tx " height="100%" mode="scaleToFill"
								border-radius="50" @load="() => handleLazyLoad(item.imgs, index)" />
							<!-- <image src="/static/clear/tx.png" class="tB_tx"></image> -->
							{{item.name}}
							<view class="mapBox flex_center">
								<u-icon name="map-fill" color="#8996C7" size="12"></u-icon>
								{{item.distance}}
							</view>
						</view>
						<view class="tB_right">
							查看联系方式
						</view>

					</view>
					<view class="tB_txt text_400">
						{{item.preferences}}
					</view>
					<view class="gird3">
						<view v-for="(itema,indexa) in item.pics" :key="indexa">
							<u-lazy-load v-if="decryptedCache[itema.img]" :image="decryptedCache[itema.img].url"
								class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
							<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
								mode="scaleToFill" border-radius="10" @load="() => handleLazyLoad(itema.img, indexa)" />
						</view>

					</view>

				</view>
			</view>
			<view class="tcypList" v-if="tcjyIndex==3">
				<view class="tcypList_li yhclggsj" v-for="(item,index) in tcypListc" :key="index"
					@click="goPopup(item.androidurl,item.id)">
					<view class="tl_li_titleBox flex_between">
						<view class="tB_left flex_center">
							<u-lazy-load v-if="decryptedCache[item.imgs]" :image="decryptedCache[item.imgs].url"
								class="tB_tx " height="100%" mode="scaleToFill" border-radius="50" />
							<u-lazy-load v-else :image="placeholder" class="tB_tx " height="100%" mode="scaleToFill"
								border-radius="50" @load="() => handleLazyLoad(item.imgs, index)" />
							<!-- <image src="/static/clear/tx.png" class="tB_tx"></image> -->
							{{item.name}}
							<view class="mapBox flex_justifycenter">
								<u-icon name="map-fill" color="#8996C7" size="12"></u-icon>
								{{item.distance}}
							</view>
						</view>
						<view class="tB_right">
							查看联系方式
						</view>

					</view>
					<view class="tB_txt text_400">
						{{item.preferences}}
					</view>
					<view class="gird3">
						<view v-for="(itema,indexa) in item.pics" :key="indexa">
							<u-lazy-load v-if="decryptedCache[itema.img]" :image="decryptedCache[itema.img].url"
								class="list_b_img " height="100%" mode="scaleToFill" border-radius="10" />
							<u-lazy-load v-else :image="placeholder" class="list_b_img " height="100%"
								mode="scaleToFill" border-radius="10" @load="() => handleLazyLoad(itema.img, indexa)" />
						</view>

					</view>

				</view>
			</view>
		</view>
		<view class="cysc" v-if="type==2">
			<!-- <iframe :src="cyUrl" width="100%" height="500" frameborder="0"></iframe> -->

		</view>
		<view class="txtggList gird5" v-if="type==3">
			<view :class="[index % 2 === 0 ? 'txt_lan' : 'txt_fen', 'flex_justifycenter', 'text_400']"
				v-for="(item,index) in txtList" :key="index" @click="gogg(item.androidurl,item.id)">
				{{ item.name }}
			</view>

		</view>

		<popup :type="7" :imgshow="popupShow" @closePopup="closePop()" :url='ggUrl' :ggid="ggid"></popup>
	</view>
</template>

<script>
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import popup from './popup.vue';
	import {
		products
	} from '/utils/api.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	export default {
		props: {
			title: {
				type: String,
				default: "\u5728\u7ebf\u76f4\u64ad",
			},
			type: {
				type: Number,
				default: 1,
			},
		},
		components: {
			popup
		},
		data() {
			return {
				ggImg: [],
				decryptedCache: [], // 存储已解密的 Blob URL
				placeholder: '/static/common/bg_s.png',
				tcjyIndex: 0,
				tcypList: [],
				cyUrl: '',
				popupShow: false,
				ggUrl: '',
				ggid: 0,
				tcypLista: [],
				tcypListb: [],
				tcypListc: [],
				txtList: [],

			}
		},
		watch: {
			type: {
				handler(newVal) {

				},
			},
		},
		mounted() {
			if (this.type == 0) {
				this.getproducts(156)
			} else if (this.type == 1) {
				this.getproducts(157)
			} else if (this.type == 2) {
				this.getproducts(137)
			}
			this.txtList = getApp().globalData.txtList
			// this.getproducts(136)
			// this.getproducts(135)
			// this.getproducts(137)
		},
		methods: {

			gogg(url, id) {
				window.open(url)
				getroiClick(id)
			},
			goPopup(url, id) {
				this.ggUrl = url
				this.ggid = id
				this.popupShow = true
			},
			closePop() {
				this.popupShow = false
			},
			// 选择tab
			choosetab(index) {
				this.tcjyIndex = index
			},
			// 解密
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
			async getproducts(val) {
				uni.showLoading({
					title: '正在加载中...'
				});
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 156) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.ggImg = data.data.list
						console.log(this.ggImg, 'this.ggImg')
					} else if (val == 157) {
						console.log(data, '135')
						data.data.list.forEach(item => {
							// 拼接主图地址
							item.imgs = baseURL + item.img;

							// 拆分 name 字段为结构化信息
							if (item.name) {
								const lines = item.name.split('\n');
								item.name = lines[0] || '';
								item.distance = lines[1] || '';
								item.preferences = lines[2] || ''
							}

							// 拆分 pics 字段为图片数组
							if (item.pics) {
								item.pics = item.pics
									.split('|')
									.filter(pic => pic) // 去除空项
									.map(pic => ({
										img: baseURL + pic
									}));
								console.log(item.pics[0].img, 'item.pics[0]')
							}
						});

						try {
							const {
								url
							} = await decryptImage(data.data.list[0].pics[0].img);
							// itema.imgs = url; // 更新图片 URL
							console.log(url, 'ddd')
						} catch (decryptError) {
							console.error("图片解密失败:", decryptError);
						}

						this.tcypList = data.data.list;
						if (this.tcypList.length < 3) {
							this.tcypLista = data.data.list
							this.tcypListb = data.data.list
							this.tcypListc = data.data.list
						} else if (this.tcypList.length > 3) {
							// 假设平均分成三份
							const partLength = Math.ceil(this.tcypList.length / 3);

							this.tcypLista = this.tcypList.slice(0, partLength);
							this.tcypListb = this.tcypList.slice(partLength, partLength * 2);
							this.tcypListc = this.tcypList.slice(partLength * 2)
						}


						console.log('135', this.tcypList)
					} else if (val == 137) {
						getroiClick(data.data.list[0].id)
						this.cyUrl = data.data.list[0].androidurl
					}
					uni.hideLoading();

				} catch (error) {}
			},

		}
	}
</script>

<style lang="scss" scoped>
	.list_title {
		font-size: 28rpx;
		color: $font-black;

		.title_dot {
			width: 6rpx;
			height: 30rpx;
			border-radius: 4rpx;
			margin-right: 16rpx;

		}
	}

	.list_b {
		.list_b_imgbl {
			aspect-ratio: 170 / 243;
		}

		.list_b_imgBox {
			border-radius: 8rpx;
			width: 100%;
			object-fit: cover;
			position: relative;
			overflow: hidden;

			.list_b_img {
				aspect-ratio: 173 / 247 !important;
				border-radius: 8rpx;
				width: 100%;
				height: 247px !important;
			}

			.jrzbjBtn {
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				border-radius: 62rpx;
				opacity: 0.8;
				background: linear-gradient(270deg, #FC2067 0%, #FC20E6 100%), #000;
				box-shadow: 0 0 10px 0 #FF00A6;
				padding: 20rpx 40rpx;
				white-space: nowrap;
				font-size: 24rpx;
				color: #fff;
			}

			.mfBox {
				.mf {
					position: absolute;
					top: 10rpx;
					left: 10rpx;
					width: 86rpx;
					height: 44rpx;
					z-index: 66;
				}
			}

			.list_b_watchBox {
				width: calc(100% - 40rpx);
				padding: 8rpx 20rpx;
				position: absolute;
				bottom: 20rpx;
				left: 0;

				.list_b_watch {
					color: #fff;
					font-size: 24rpx;

					.list_dot {
						width: 8rpx;
						height: 8rpx;
						border-radius: 8rpx;
						background: #0F1;
						box-shadow: 0 0 4px 0 #0DFF00;
					}

					.list_down {
						color: #48FF54;
						margin: 0 2rpx;
					}

				}

				.zbzIcon {
					width: 20rpx;
					height: 20rpx;
				}
			}

		}
	}

	.tcjy {
		margin-top: 20rpx;

		.tcjy_titleBox {
			height: 72rpx;
			font-size: 24rpx;
			border-radius: 16rpx;
			background: $cy-bgColor;

			.tcjy_tab_a {
				padding: 0 20rpx;
				border-radius: 20rpx;
				background: $btn-color;
				height: 72rpx;
				line-height: 72rpx;
				text-align: center;
				color: #fff;
			}

			.tcjy_tab {
				padding: 0 20rpx;
				height: 72rpx;
				line-height: 72rpx;
				text-align: center;
				padding: 0 20rpx;
				color: $font-black;
			}
		}

		.tcypList {
			.tcypList_li {
				margin-top: 20rpx;
				padding: 10rpx;
				border-radius: 20rpx;
				background: $cy-bgColor;

				.tl_li_titleBox {
					.tB_left {
						color: $cy-contentColor;
						font-size: 32rpx;

						.tB_tx {
							width: 100rpx;
							height: 100rpx;
							margin-right: 16rpx;
						}

						.mapBox {
							font-size: 24rpx;
							margin-left: 8rpx;
							padding: 2rpx 8rpx;
							border-radius: 14rpx;
							border: 1px solid rgba(0, 0, 0, 0.10);
						}
					}

					.tB_right {
						font-size: 28rpx;
						color: #fff;
						padding: 10rpx 20rpx;
						border-radius: 60rpx;
						background: linear-gradient(90deg, #FF512F 0%, #F09819 100%);
					}
				}

				.tB_txt {
					color: $cy-contentColor;
					font-family: "PingFang SC";
					font-size: 24rpx;
					font-style: normal;
					font-weight: 400;
					line-height: 20px;
					/* 166.667% */
				}

				.list_b_img {
					display: block;
					border-radius: 8rpx;
					width: auto !important;
					height: 280rpx;
					object-fit: cover;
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
			}
		}
	}

	.cysc {
		background-color: #d15230;
		background-image: url(/static/common/cysc_bg.png);
		background-position: center;
		background-size: 100% auto;
		background-repeat: repeat-y;

		.cy_down {}

	}

	.txtggList {
		margin-top: 56rpx;
		margin-bottom: 12rpx;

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
</style>