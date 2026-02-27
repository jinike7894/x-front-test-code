<template>
	<view class="page">
		<view class="mine_box flex_between page_pd">
			<view class="mine_left flex_justifycenter page_pd">
				<image class="mine_left_avatar" src="/static/mine/avatar.png"></image>
				<view class="mine_user" v-if="isLogin==true">
					<view class="mine_name font_000 text_600">{{userInfo.username}}</view>
					<view class="mine_userId ">
						<image class="mine_userIdImg" src="/static/mine/id.png"></image>
						<span>{{userInfo.vip_expiration}}</span>
					</view>
				</view>
				<view class="mine_user" v-else  @click="goIn(0)">
					<view class="mine_name font_000 text_600">请登录</view>
					<view class="mine_userId ">
						<image class="mine_userIdImg" src="/static/mine/id.png"></image>
						<span>*********</span>
					</view>
				</view>
			</view>
			<view class="shareBtn bg_color font_fff text_600 flex_justifycenter" @click="shareContent()">分享APP</view>
		</view>
		<image src="/static/mine/bd.png" class="bdImg" @click="goIn(1)"></image>
		
		<input v-model="uuid"></input>
		<view class="mine_tab flex_between page_zy">
			<view class="mine_tab_li flex_center" @click="goNext(0)">
				<image src="/static/mine/collect.png" class="mine_tab_img"></image>
				<view>我的收藏</view>
			</view>
			<view class="mine_tab_li flex_center" @click="goNext(1)">
				<image src="/static/mine/history.png" class="mine_tab_img"></image>
				<view>观看记录</view>
			</view>
			<view class="mine_tab_li flex_center" @click="goNext(2)">
				<image src="/static/mine/feedback.png" class="mine_tab_img"></image>
				<view>求片反馈</view>
			</view>
			<view class="mine_tab_li flex_center" @click="goNext(3)">
				<image src="/static/mine/service.png" class="mine_tab_img"></image>
				<view >联系客服</view>
			</view>

		</view>
		<view class="mine_tabList page_zy">
			<!-- <view class="mine_tabList_li flex_between">
				<image class="mine_tabList_img" src="/static/mine/ai.png"></image>
				<view class="mine_tabList_right flex_between" @click="goAituoyi()">
					<view class="mine_tabList_txt text_400">AI脱衣</view>
					<u-icon name="arrow-right" color="#DDDDDD" size="14"></u-icon>
				</view>
			</view> -->
			
			<view class="mine_tabList_li flex_between" @click="goIn(1)" v-if="userInfo.is_update==0">
				<image class="mine_tabList_img" src="/static/mine/yx.png"></image>
				<view class="mine_tabList_right flex_between">
					<view class="mine_tabList_txt text_400">绑定邮箱</view>
					<u-icon name="arrow-right" color="#DDDDDD" size="14"></u-icon>
				</view>
			</view>
			<view class="mine_tabList_li flex_between" @click="goOut()" v-if="isLogin==true">
				<image class="mine_tabList_img" src="/static/mine/exit.png"></image>
				<view class="mine_tabList_right flex_between">
					<view class="mine_tabList_txt text_400">退出登录</view>
					<u-icon name="arrow-right" color="#DDDDDD" size="14"></u-icon>
				</view>
			</view>
			<view class="mine_tabList_li flex_between" @click="goIn(0)" v-else>
				<image class="mine_tabList_img" src="/static/mine/exit.png"></image>
				<view class="mine_tabList_right flex_between">
					<view class="mine_tabList_txt text_400">登录</view>
					<u-icon name="arrow-right" color="#DDDDDD" size="14"></u-icon>
				</view>
			</view>

		</view>
		<!-- 广告 -->
		<view class="ggList">
			<jggList :id="128" :title="true"></jggList>
		</view>
		<bottomVue></bottomVue>
	</view>
	<!-- <qdyPage></qdyPage> -->
	<popup :show="popupShow" :type="type" :title="popupTitle" @closePopup="closePop()" @sendData="goSend()"></popup>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true"  v-if="ehShow"/>
	<popup :imgshow="wlShow" :key="wlShow" :type="val" @closePopup="closePops()"></popup>
	<!-- <zqyxList v-if="floatShow"  @closeFloat="closeFloat"></zqyxList> -->
	<xzZj :close="isClose" v-if="isClose" @openPopup="openPopup"></xzZj>
	<popup :imgshow="zpmTcShow" :key="zpmTcShow" :type="10" @closePopup="closePops()"></popup>
</template>

<script>
	import xzZj from '@/component/xzZj.vue'
	import { setWithExpiry, getWithExpiry } from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import qdyPage from '../../component/qdyPage.vue';
	import {
		userInfo,
		info
	} from '@/utils/api.js';
	import {
		getInstall
	} from '@/utils/install.js';
	import jggList from '../../component/jggList.vue';
	import tabbar from '../../component/tabbar.vue';
	import popup from '../../component/popup.vue';
	export default {
		components: {
			zqyxList,
			tabbar,
			popup,
			jggList,
			qdyPage,
			popupGg,
			easyHover,
			bottomVue,
			xzZj
		},
		data() {
			return {
				floatShow:false,
				ehShow:false,
				// 反馈意见
				popupShow: false,
				// 退出弹窗
				goOutShow: true,
				// 弹窗名字
				popupTitle: '提示',
				// 个人信息
				userInfo: {},
				type: 100,
				// 是否登录
				isLogin: false,
				urlShare:'',
				hostUrl:'',
				aiTuoyi:'',
				popupShowgg:false,
				wlShow: false,
				val: 8,
				uuid:'',
				isClose:true,
				zpmTcShow: false,
			}
		},
		onLoad() {
			this.urlShare = window.location.hostname
			
		},
		onHide(){
			this.ehShow=false
		},
		onShow() {
			this.isClose=getApp().globalData.istjzpmShow
			this.uuid=uni.getStorageSync('fingerprint') 
			this.floatShow=JSON.parse(sessionStorage.getItem('floatShow'))
			this.wlShow=JSON.parse(sessionStorage.getItem('wlShow'));
			this.ehShow=true
			if (sessionStorage.getItem('pageSwitchCount') > 4 ) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg =true
			}
				getApp().$countPageSwitch();
				if(getWithExpiry('pageSwitchCount') > 4){
					setWithExpiry('pageSwitchCount', 0) 
					this.popupShowgg = true
				}
			this.getuserInfo()
			getInstall()
		},
		methods: {
			openPopup() {
				this.zpmTcShow = true
			},
			closeFloat(){
				this.floatShow=false
			},
			// 关闭
			closePops() {
				this.wlShow = false
				this.zpmTcShow = false
			},
			handleBeforeUnload(event) {
				event.preventDefault();
				event.returnValue = ''; // 浏览器会显示默认提示
			},
			closegg(){
				this.popupShowgg = false
			},
			async shareContent() {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
					};
					const data = await info(params);
					this.hostUrl = data.data.address
					uni.setClipboardData({
					  data: this.hostUrl,
					  success: function () {
					    uni.showToast({
					      title: '复制成功',
					      icon: 'success'
					    });
					  },
					  fail: function () {
					    uni.showToast({
					      title: '请手动复制当前网址',
					      icon: 'none'
					    });
					  }
					});
			
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 跳转下一步
			goNext(val) {
				if(val == 0){
					uni.navigateTo({
					  url: '/pages/collect/index'
					});
				}else if (val == 1) {
					uni.navigateTo({
						url: '/pages/mine/history'
					});
				} else if (val == 2) {
					this.popupShow = true
					this.type=0
					this.popupTitle = "求片反馈"
				}else if(val == 3){
					this.popupShow = true
					this.type=5
					this.popupTitle = "客服联系"
				}
			},
			goAituoyi(){
				window.open(this.aiTuoyi)
			},
			// 关闭
			closePop() {
				this.popupShow = false
			},
			// 弹窗关闭
			goSend(data) {
				this.popupShow = false
				this.userInfo = {}
				this.isLogin = false
			},
			// 获取个人信息
			async getuserInfo() {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
					};
					const data = await userInfo(params);
					if(data.code==1){
						this.isLogin = true
						this.userInfo = data.data
						this.aiTuoyi=data.data.ai_tuoyi
					}else{
						this.isLogin = false
					}
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 退出登录
			goOut() {
				this.type = 1
				this.popupShow = true
			},
			// 去登陆
			goIn(val) {
				uni.navigateTo({
					url: '/pages/mine/login?index='+val
				});
			}

		}
	}
</script>

<style lang="scss" scoped>
	.page {
		.mine_box {
			background-image: url('/static/mine/bg.png');
			background-size: 100%;
			background-position: top left;
			background-repeat: no-repeat;
			// width: 100%;
			height: 270rpx;

			.mine_left {
				.mine_left_avatar {
					width: 120rpx;
					height: 120rpx;
					margin-right: 24rpx;
				}

				.mine_user {
					.mine_name {}

					.mine_userId {
						font-size: 24rpx;
						color: #70688F;

						.mine_userIdImg {
							width: 24rpx;
							height: 24rpx;
							margin-right: 4rpx;
						}
					}
				}
			}

			.shareBtn {
				width: 180rpx;
				height: 80rpx;
				font-size: 24rpx;
				border-radius: 80rpx;
			}
		}
		.bdImg{
			width: 100%;
			height:100rpx;
		}

		.mine_tab {
			margin-top: 40rpx;
			.mine_tab_li {
				flex-direction: column;

				.mine_tab_img {
					width: 60rpx;
					height: 60rpx;
				}
			}
		}

		.mine_tabList {
			margin-top: 40rpx;

			.mine_tabList_li {
				.mine_tabList_img {
					width: 32rpx;
					height: 32rpx;
				}

				.mine_tabList_right {
					width: calc(100% - 60rpx);
					height: 100rpx;
					border-bottom: 1px solid #F0F0F0;

					.mine_tabList_txt {
						margin-top: 2rpx;
						font-size: 22rpx;
						color: #333333;
					}
				}
			}
		}
		.ggList{
			.ggTitle{
				font-size: 28rpx;
				.ggHr{
					width: 6rpx;
					height: 30rpx;
					border-radius: 4rpx;
					background: #FC2067;
					margin-right: 16rpx;
				}
			}
		}
	}
</style>