<template>
	<view class="xzzj flex_justifycenter" v-show="isShow">
		<view class="btnBox text_400 flex_justifycenter">
			<view class="downBtn flex_justifycenter" @click="gozpm()">
				<u-icon name="plus-circle" color="#fff" size="18" class="icon"></u-icon>添加到主屏幕
			</view>
			<view class="hr"></view>
			<view class="downBtn flex_justifycenter" @click="goxz">
				<image src="/static/topgg/phone.png" class="icon"></image>下载App
			</view>
			<view class="hr"></view>
			<view class="closeBtn" @click="close()">关闭</view>
		</view>
	</view>
</template>

<script>
	export default {
		props:{
			close: {
				type: Boolean,
				default: 0,
			},
		},
		data() {
			return {
                isShow:true,
			}
		},
		mounted() {
			this.isShow=getApp().globalData.istjzpmShow
		},
		methods: {
			goxz() {
				const url = sessionStorage.getItem('xzUrl')
				window.open(url)
			},
			gozpm(){
				this.$emit('openPopup', '1');
			},
			close(){
				this.isShow=false
				getApp().globalData.istjzpmShow=false
			},
		}
	}
</script>

<style lang="scss" scoped>
	.xzzj {
		width: 100%;
		position: fixed;
		bottom: 120rpx;
		z-index: 999;

		.btnBox {
			font-size: 24rpx;
			padding: 19rpx 70rpx;
			border-radius: 60rpx;
			color: #FFFFFF;
			background: rgba(252, 32, 103, 0.75);
			backdrop-filter: blur(2px);

			.hr {
				margin: 0 20rpx;
				width: 2rpx;
				height: 28rpx;
				background: rgba(255, 255, 255, 0.20);
			}

			.closeBtn {
				
			}

			.downBtn {

				.icon {
					width: 36rpx;
					height: 36rpx;
				}

			}
		}
	}
</style>