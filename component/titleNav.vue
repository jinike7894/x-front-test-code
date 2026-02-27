<template>
	
	<view class="titleNav flex_between page_pd bg_fff" v-if="type==1">
		<view class="goback flex_justifycenter" @click="goback()">
			<u-icon name="arrow-left" :color="gobackColor" size="16"></u-icon>
		</view>
		<view class="titleName text_600">{{title}}</view>

		<view class="delete flex_center text_600 font_FC2067" v-if="isdelete" @click="goisShow()">
			清空<u-icon name="trash" :color="gobackColor" size="16"></u-icon>
		</view>
		<view class="zwf" v-else></view>
	</view>
	<view class="found flex_between page_pd bg_fff" v-if="type==2">
		<view class="goback flex_justifycenter" @click="goback()">
			<u-icon name="arrow-left" :color="gobackColor" size="16"></u-icon>
		</view>
		<view class="titleName text_600">{{title}}</view>
		<view class="zwf" ></view>
	</view>
</template>

<script>
	export default {
		props: {
			type: {
				type: Number,
				default: 1,
			},
			title: {
				type: String,
				default: '',
			},
			isdelete: {
				type: Boolean,
				default: false,
			},
			isVideo: {
				type: Boolean,
				default: false,
			}
		},
		data() {
			return {
				gobackColor: '#fff',

			}
		},
		mounted() {
			if (getApp().globalData.isWhice == 5) {
				this.gobackColor = '#00FFFC'
			}
		},
		methods: {
			goback() {
				getApp().globalData.isProgrammaticBack = true
				const urlParams = new URLSearchParams(window.location.search);
				const channelCode = urlParams.get('channelCode');
				if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
					uni.navigateBack({
						delta: 1 // 返回层级，1 表示返回上一页
					})
				} else {
					if (this.isVideo == false) {
						uni.navigateBack({
							delta: 1 // 返回层级，1 表示返回上一页
						})
					} else {
						window.open('/pages/index/index?t=1', '_blank');
					}
				}



			},
			goisShow() {
				this.$emit('popupShow', true);
			},
		}
	}
</script>

<style lang="scss" scoped>
	.titleNav {
		position: fixed;
		top: 0;
		width: calc(100% - 48rpx);
		z-index: 9999999;

		.goback {
			width: 60rpx;
			height: 60rpx;
			border-radius: 60rpx;
			background: $goback-bg;
		}

		.titleName {
			color: $font-black;
			font-size: 36rpx;
		}

		.zwf {
			width: 60rpx;
			height: 60rpx;
		}

		.delete {
			font-size: 24rpx;
		}
	}
	.found {
		margin: 64rpx 0;
		padding: 0 20rpx;
		width: 100%;
		height: 80rpx;
		color: #FFFFFF;
		background: #FC2067;
	}
</style>