<template>
	<view class="page_pd flex_justifycenter bottomTab text_400" >
		Copyright© 2026 mfkp.vip All Rights Reserved
	</view>
</template>

<script>
	export default {
		data() {
			return {
                isWhice:4,
			}
		},
		mounted() {
			if(getApp().globalData.isWhice==5){
				this.isWhice=5
			}
		},
	}
</script>

<style lang="scss" scoped>
	.bottomTab {
		height: 150rpx;
		line-height: 100rpx;
		margin-bottom: 50rpx;
		font-size: 24rpx;
		color: #999;
	}
</style>