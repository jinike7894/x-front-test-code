<template>
	<view class="logoTitle">
		<!-- logo -->
		<view class="page_pd av-title flex_between" style="max-width: 500px;">
			<image src="/static/common/logo_4lu.txt" class="av_logo"  v-if="isWhice==4&&isZt==4"></image>
			<image src="/static/common/logo_5lu.txt" class="av_logo" v-if="isWhice==4&&isZt==5"></image>
			<image src="/static/5lu/logo.txt" class="av_logo_5lu" v-if="isWhice==5"></image>
			<image src="/static/common/logo_6lu.txt" class="av_logo_6lu" v-if="isWhice==4&&isZt==6"></image>
			<view class="av_title_right flexBox">
				<view class="av_title_btn border_1px text_400 font_FC2067 "  @click="goPopup()">永久域名</view>
				<view class="av_title_btn border_1px text_400 font_FC2067 flex_between" v-if="this.channelShow==true &&this.xzUrl!== ''" @click="goxz()">
					<u-icon name="star" :color="tjzmColor" size="16"></u-icon>添加桌面
				</view>
			</view>
		</view>
	</view>
	<popup :imgshow="popupShow" :type="4" :title="popupTitle" @closePopup="closePop()" @sendData="goSend()"></popup>
</template>

<script>
	import {
		info
	} from '/utils/api.js';
	import popup from './popup.vue';
	export default {
		components: {
			popup
		},
		data() {
			return {
				tjzmColor: '#FC2067',
				// 反馈意见
				popupShow: false,
				// 弹窗名字
				popupTitle: '永久域名',
				xzUrl:'',
				channelShow:false,
				isWhice:4,
			}
		},
		mounted() {
			if (getApp().globalData.isWhice == 5) {
				this.tjzmColor='#39EF7F'
				this.isWhice=5
			}
			const url = sessionStorage.getItem('xzUrl');
			if (url && url !== 'null' && url !== 'undefined') {
			  this.xzUrl = sessionStorage.getItem('xzUrl')
			} else {
			  this.getHostUrl();
			}
			const urlParams = new URLSearchParams(window.location.search)
			const raw = urlParams.get('channelCode') // ← 改成和链接一致
			const channelCode = raw ? raw.replace(/\.html$/, '') : '1'
			if(channelCode==98 || channelCode==99){
				this.channelShow=false
			}else{
				this.channelShow=true
			}
		},
		methods:{
			// 永久域名
			goPopup() {
				this.popupShow = true
			},
			// 关闭
			closePop() {
				this.popupShow = false
			},
			// 弹窗关闭
			goSend(data) {
				this.popupShow = false
			},
			goxz() {
				const url = sessionStorage.getItem('xzUrl')
				window.open(url)
			},
			async getHostUrl() {
				try {
					const params = {};
					const data = await info(params);
					sessionStorage.setItem('xzUrl', data.data.app_down)
					this.xzUrl = data.data.app_down
				} catch (error) {}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.logoTitle{
		width: 100%;
		background: $color-bg;
		.av-title {
			.av_logo {
				width: 188rpx;
				height: 56rpx;
			}
			.av_logo_5lu{
				width: 140rpx;
				height: 60rpx;
			}
			.av_logo_6lu{
				width: 164rpx;
				height: 52rpx;
			}
		
			.av_title_right {
				gap: 16rpx;
		
				.av_title_btn {
					font-size: 26rpx;
					border-radius: 60rpx;
					padding: 8rpx 16rpx;
		
					.av_title_img {
						width: 32rpx;
						height: 32rpx;
					}
				}
			}
		}
	}
</style>