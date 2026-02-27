<template>
	<view class="qdyPage flex_justifycenter" v-if="isQdy==true">
		<image src="/static/common/logo_qdy.png" class="logo" mode="widthFix"></image>
		<!-- <view class="qdytxt">让你啪哩啪哩一整晚</view> -->
		<view class="loading-text">
			加载中<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span>
		</view>
		<view class="qdybbtxt">版本2.1.1</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				isQdy: false,
			}
		},
		mounted() {
			this.isQdy = uni.getStorageSync('isQdy')
			if (this.isQdy == true) {
				setTimeout(() => {
					this.isQdy = false
					this.isQdy = uni.setStorageSync('isQdy', false)
				}, 1500)
			}

		},
		methods: {

		}
	}
</script>

<style lang="scss" scoped>
	.qdyPage {
		background: #fff;
		position: absolute;
		z-index: 999999999999999;
		width: 100%;
		height: 100vh;
		top: 0;
		flex-direction: column;

		.logo {
			width: 400rpx;
			height: 400rpx;
			margin-bottom: 200rpx;
		}

		.loading-text {
			font-size: 16px;
			color: #333;


			.dot {
				animation: blink 1.5s infinite;
			}

			/* 每个点延迟不同时间，形成依次闪烁效果 */
			.dot:nth-child(2) {
				animation-delay: 0.3s;
			}

			.dot:nth-child(3) {
				animation-delay: 0.6s;
			}

			.dot:nth-child(4) {
				animation-delay: 0.9s;
			}

			@keyframes blink {
				0% {
					opacity: 0;
				}

				50% {
					opacity: 1;
				}

				100% {
					opacity: 0;
				}
			}

		}

		.qdybbtxt {
			margin-top: 200rpx;
			font-size: 32rpx;
			color: #333;
		}

	}
</style>