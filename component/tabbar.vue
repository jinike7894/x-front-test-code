<template>
	<view class="tabbar gird5 bg_fff" v-if="isWhice==4">
		<view class="tabbar_li flex_justifycenter" @click="goPage(0)">
			<image src="/static/tabbar/av_a.png" class="av_icon" v-if="index==0"></image>	
            <image src="/static/tabbar/av.png" class="av_icon" v-else></image>
			<view :class="index==0?'font_FC2067 av_name text_600':'av_name text_600'">{{kp}}</view>
		</view>
		<!-- <view class="tabbar_li flex_justifycenter" @click="goPage(1)">
			<image src="/static/tabbar/dp_a.png" class="av_icon" v-if="index==1"></image>	
		    <image src="/static/tabbar/dp.png" class="av_icon" v-else></image>
			<view :class="index==1?'font_FC2067 av_name text_600':'av_name text_600'">短片</view>
		</view> -->
		<view class="tabbar_li flex_justifycenter" @click="goPage(2)">
			<image src="/static/tabbar/fx_a.png" class="av_icon" v-if="index==2"></image>	
		    <image src="/static/tabbar/fx.png" class="av_icon" v-else></image>
			<view :class="index==2?'font_FC2067 av_name text_600':'av_name text_600'">发现</view>
		</view>
		<view class="tabbar_li flex_justifycenter" @click="goPage(3)">
			<image src="/static/tabbar/yx_a.png" class="av_icon" v-if="index==3"></image>	
		    <image src="/static/tabbar/yx.png" class="av_icon" v-else></image>
			<view :class="index==3?'font_FC2067 av_name text_600':'av_name text_600'">{{zqyx}}</view>
		</view>
		<view class="tabbar_li flex_justifycenter" @click="goPage(4)">
			<image src="/static/tabbar/xs_a.png" class="av_icon" v-if="index==4"></image>	
		    <image src="/static/tabbar/xs.png" class="av_icon" v-else></image>
			<view :class="index==4?'font_FC2067 av_name text_600':'av_name text_600'">小说漫画</view>
		</view>
		<!-- <view class="tabbar_li flex_justifycenter" @click="goPage(5)">
			<image src="/static/tabbar/sc_a.png" class="av_icon" v-if="index==5"></image>	
		    <image src="/static/tabbar/sc.png" class="av_icon" v-else></image>
			<view :class="index==5?'font_FC2067 av_name text_600':'av_name text_600'">收藏</view>
		</view> -->
		<view class="tabbar_li flex_justifycenter" @click="goPage(6)">
			<image src="/static/tabbar/wd_a.png" class="av_icon" v-if="index==6"></image>	
		    <image src="/static/tabbar/wd.png" class="av_icon" v-else></image>
			<view :class="index==6?'font_FC2067 av_name text_600':'av_name text_600'">我的</view>
		</view>
	</view>
	<view class="tabbar gird6 fiveluBg" v-if="isWhice==5">
		<view class="tabbar_li flex_justifycenter" @click="goPage(0)">
		    <image src="/static/5lutabbar/av.png" class="av_icon"></image>
			<view :class="index==0?'font_000 av_name text_600':'av_name av_color text_600'">{{kp}}</view>
		</view>
		<view class="tabbar_li flex_justifycenter" @click="goPage(2)">
		    <image src="/static/5lutabbar/fx.png" class="av_icon" ></image>
			<view :class="index==2?'font_000 av_name text_600':'av_name av_color text_600'">发现</view>
		</view>
		<view class="tabbar_li flex_justifycenter" @click="goPage(3)">
		    <image src="/static/5lutabbar/yx.png" class="av_icon"></image>
			<view :class="index==3?'font_000 av_name text_600':'av_name av_color text_600'">{{zqyx}}</view>
		</view>
		<view class="tabbar_li flex_justifycenter" @click="goPage(7)">
		    <image src="/static/5lutabbar/hl.png" class="av_icon"></image>
			<view :class="index==7?'font_000 av_name text_600':'av_name av_color text_600'">{{hl}}</view>
		</view>
		<view class="tabbar_li flex_justifycenter" @click="goPage(8)">
		    <image src="/static/5lutabbar/mh.png" class="av_icon"></image>
			<view :class="index==8?'font_000 av_name text_600':'av_name av_color text_600'">漫画</view>
		</view>
		<view class="tabbar_li flex_justifycenter" @click="goPage(9)">
		    <image src="/static/5lutabbar/xs.png" class="av_icon"></image>
			<view :class="index==9?'font_000 av_name text_600':'av_name av_color text_600'">小说</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			// tabbar跳转到哪
			pageNum: {
				type: Number,
				default: 0,
			},
			},
		data() {
			return {
				// 选中的tab
				index: 0,
				isWhice:4,
				zqyx:'\u8d5a\u94b1\u6e38\u620f',
				kp:'\u770b\u7247',
				hl:'\u9ed1\u6599',
			}
		},
		mounted() {
			if(getApp().globalData.isWhice==5){
				this.isWhice=5
			}
			
		  this.index = this.pageNum;
		},
		methods: {
			// 选择广告
			goPage(idx) {
				this.index=idx
				if(idx==0){
					uni.switchTab({
					  url: '/pages/index/index'
					});
				}else if(idx==1){
					uni.switchTab({
					  url: '/pages/xsmhPage/index'
					});
				}else if(idx==2){
					uni.switchTab({
					  url: '/pages/found/index'
					});
				}else if(idx==3){
					uni.switchTab({
					  url: '/pages/zqyx/index'
					});
				}else if(idx==4){
					uni.switchTab({
					  url: '/pages/xsmhPage/index'
					});
					// uni.navigateTo({
					//   url: '/pages/novel/index'
					// });
				}else if(idx==5){
					uni.switchTab({
					  url: '/pages/collect/index'
					});
				}else if(idx==6){
					uni.switchTab({
					  url: '/pages/mine/index'
					});
				}else if(idx==7){
					uni.switchTab({
					  url: '/pages/hlPage/index'
					});
				}else if(idx==8){
					uni.switchTab({
					  url: '/pages/comic/index'
					});
				}else if(idx==9){
					uni.switchTab({
					  url: '/pages/novel/index'
					});
				}
				
			},
	
		}
	}
</script>

<style lang="scss" scoped>
	.fiveluBg{
		background: #191927;
	}
	.tabbar{
		max-width: 500px;
		width: 100%;
		z-index: 99;
		position: fixed;
		bottom: 0;
		padding: 10rpx 0;
		.tabbar_li{
			flex-direction: column;
			.av_name{
				font-size: 22rpx;
			}
			.av_color{
				color:#FFFFFF80;
			}
			.av_icon{
				width: 48rpx;
				height: 48rpx;
			}
		}
	}
	
</style>