<template>
	<view class="hover-wrapper yhclggsj"
		:style="{'width':width+'rpx','height':height+'rpx','top':top+'px','left':left+'px'}"
		@touchmove.prevent="touchmove" @touchend="touchend"  @click="goUrl()"  v-if="bannerlist.length>0">

		<!-- @tap="doTap" -->
		<!-- <image :src="iconUrl" mode="aspectFill" class="icon"
			:style="{'width':width+'rpx','height':height+'rpx','border-radius':circle?'50%':'0'}"></image> -->
		<u-swiper :list="bannerlist" circular :autoplay="true" :mouse-drag="false" :interval="5000" :height="100"
			:radius="0" class="bannerBox" @change="onSwiperChange" @click="goUrl()">
			<template #default="{ item, index }">
				<view style="margin: 2rpx; padding: 0; background-color: transparent;">
					<image :src="item.imgs" mode="widthFix"
						:style="{'width':width+'rpx','height':height+'rpx'}" />
				</view>
			</template>
		</u-swiper>
	</view>
</template>

<script>
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		products
	} from '@/utils/api.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	export default {
		name: 'easy-hover',
		props: {
			/**
			 * 初始化方向
			 */
			/**
			 * 初始化距离上部距离rpx
			 */
			initMarginTop: {
				type: Number,
				default: 100
			},
			/**
			 * 图标地址
			 */
			iconUrl: {
				type: String,
				default: ''
			},
			/**
			 * 宽度
			 */
			width: {
				type: Number,
				default: 170
			},
			/**
			 * 高度
			 */
			height: {
				type: Number,
				default: 170
			},
			/**
			 * 是否是圆形
			 */
			circle: {
				type: Boolean,
				default: false
			},
			/**
			 * 是否贴边
			 */
			stickSide: {
				type: Boolean,
				default: true
			}

		},
		data() {
			return {
				screenWidthMax: 0,
				screenHeightMax: 0,
				widthMiddle: 0,
				xOffset: 0,
				yOffset: 0,
				menuHeight: 0,
				isMove: false,
				top: 0,
				left: 0,
				animation: {},
				animationData: {},
				bannerlist: [],
				initSide: 'right',
				chooseIndex: 0,
			}
		},
		mounted() {
			if (getApp().globalData.ggImg.length > 0) {
				this.bannerlist = getApp().globalData.ggImg
			} else {
				this.getproducts(134)
			}
			this.initParams()
		},
		methods: {
			onSwiperChange(index) {
				this.chooseIndex = index.current
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 134) {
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
						getApp().globalData.ggImg = this.bannerlist

					}

				} catch (error) {}
			},
			goUrl() {
				const id = this.bannerlist[this.chooseIndex].id
				const url = this.bannerlist[this.chooseIndex].androidurl
				window.open(url)
				getroiClick(id)
			},
			/**
			 * 初始化参数封装，主要处理界面参数
			 */
			initParams() {
				let phoneParam = uni.getSystemInfoSync()
				this.screenWidthMax = phoneParam.screenWidth
				this.screenHeightMax = phoneParam.screenHeight
				this.widthMiddle = phoneParam.windowWidth / 2
				this.menuHeight = phoneParam.windowTop
				//计算偏移量
				this.xOffset = this.width * 375 / 750
				this.yOffset = this.height * 375 / 750
				//计算top和left
				if (sessionStorage.getItem('left') == null) {
					// this.top = this.menuHeight + (this.initMarginTop * 375 / 750)
					// this.left = this.initSide === 'left' ? (this.xOffset / 2) : this.initSide === 'right' ? (this
					// 	.screenWidthMax - this
					// 	.xOffset / 2) : 0
					this.left = this.xOffset / 2;
					this.top = this.screenHeightMax - this.yOffset - 300; // 距离底部 50px
				} else {
					this.top = sessionStorage.getItem('top')
					this.left = sessionStorage.getItem('left')
				}
				sessionStorage.setItem('left', this.left)
				sessionStorage.setItem('top', this.top)

			},
			/**
			 * 长按拖动
			 */
			touchmove(e) {
				this.isMove = true;
				let touch = e.touches[0] || e.changedTouches[0];
				this.left = touch.clientX;
				this.top = touch.clientY;
				sessionStorage.setItem('left', this.left)
				sessionStorage.setItem('top', this.top)
			},
			/**
			 * 长按结束
			 * 计算贴什么边,如果开启贴边则计算，否则不计算
			 * 计算时注意下边和右边要减去一半的偏移量
			 * 贴边计算时因为质心为中心，需要加上偏移量
			 */
			touchend(e) {
				//超过边界放置于边界，不属于贴边，属于通用
				let touch = e.touches[0] || e.changedTouches[0];
				//开启贴边，贴边原则，只要一遍碰到边就，只要过中线也贴
				if (this.stickSide) {
					//x方向小于贴边
					if (touch.clientX < this.xOffset / 2) {
						this.left = this.xOffset / 2
					}
					//x方向大于贴边
					if (touch.clientX < this.screenWidthMax - this.xOffset / 2) {
						this.left = this.screenWidthMax - this.xOffset / 2
					}
					//x中线贴边
					if (touch.clientX < this.widthMiddle) {
						this.left = this.xOffset / 2
					}
					if (touch.clientX > this.widthMiddle) {
						this.left = this.screenWidthMax - this.xOffset / 2
					}
					//y方向小于贴边
					if (touch.clientY < this.yOffset) {
						this.top = this.menuHeight
					}
					//y方向大于贴边
					if (touch.clientY > this.screenHeightMax - this.yOffset) {
						//需要计算偏移量
						this.top = this.screenHeightMax - this.yOffset
					}

				} else {
					if (touch.clientX < 0) {
						this.left = this.xOffset / 2
					}
					if (touch.clientX > this.screenWidthMax) {
						this.left = this.screenWidthMax - this.xOffset / 2
					}
					if (touch.clientY < 0) {
						this.top = this.menuHeight
					}
					if (touch.clientY > this.screenHeightMax) {
						//需要计算偏移量
						this.top = this.screenHeightMax - this.yOffset
					}
				}
				sessionStorage.setItem('left', this.left)
				sessionStorage.setItem('top', this.top)

			},
			/**
			 * 显示动画
			 */
			doAnimation(param, derection) {},
			/**
			 * 被点击
			 */
			doTap() {
				this.$emit('taped')
			}
		},
		created() {


		}
	}
</script>

<style lang="scss" scoped>
	.hover-wrapper {
		z-index: 999999 !important;
		position: fixed;
		overflow: hidden;
		display: flex;
		transform: translate(-50%, 0);
		justify-content: center;
		align-items: center;

		.bannerBox ::v-deep .u-swiper__wrapper {
			background-color: transparent;
			touch-action: none;
			/* 禁止滑动 */
			pointer-events: none;
			/* 保留点击 */
			margin: 2rpx;
		}

		.bannerBox {
			background-color: transparent !important;
			width: 100%;
			height: 100%;

			image {
				background-color: transparent !important;
				width: 100%;
				height: 100%;
			}
		}
	}
</style>