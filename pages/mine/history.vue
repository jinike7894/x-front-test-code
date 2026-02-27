<template>
	<view class="page content">
		<view>
			<titleNav :title="name" :isdelete="true" @popupShow="goShow"></titleNav>
			<view class="sr_nav gird3 page_zy">
				<view class=" sr_nav_li flex_justifycenter" @click="goNav(1)"
					:class="index==1?'text_600  font_fff bg_color':'font_400 font_000'">视频</view>
				<!-- <view class=" sr_nav_li flex_justifycenter" @click="goNav(1)"
					:class="index==1?'text_600  font_fff bg_color':'font_400 font_000'">短片</view> -->
				<view class=" sr_nav_li flex_justifycenter" @click="goNav(3)"
					:class="index==3?'text_600  font_fff bg_color':'font_400 font_000'">小说</view>
				<view class=" sr_nav_li flex_justifycenter" @click="goNav(4)"
					:class="index==4?'text_600  font_fff bg_color':'font_400 font_000'">漫画</view>
			</view>
		</view>
		<scroll-view :scroll-y="true" class="ztList" @scrolltolower="onReachBottom">
			<!-- 长片列表 -->
			<view class="sr_content" v-if="index==1">
				<image src="/static/common/noMessage.png" class="noMessage" v-if="this.last_page==0"></image>
				<avList :isMore="true" :smallShow="true" :list="list" :delete="isdelete" @deleteBtn="deleteBtn()"></avList>
			</view>
			<!-- 小说列表 -->
			<view class="sr_content" v-if="index==3">
				<image src="/static/common/noMessage.png" class="noMessage" v-if="this.last_page==0"></image>
				<novelList :isMore="true" :isLable='1' :bigShow="true" :list="list" :delete="isdelete" v-else></novelList>
			</view>
			<!-- 漫画列表 -->
			<view class="sr_content" v-if="index==4">
				<image src="/static/common/noMessage.png" class="noMessage" v-if="this.last_page==0"></image>
				<comicList :isMore="true" :isLable='1' :bigShow="true" :list="list" :delete="isdelete" v-else></comicList>
			</view>
			<view v-if="list.length>0" class="flex_justifycenter noMore">
				<span v-if="this.last_page==1 || this.pageShow>this.last_page">没有更多了...</span>
			</view>
			<bottomVue></bottomVue>
		</scroll-view>
	</view>
	<popup :show="popupShow" :type="2" :title="popupTitle" @closePopup="closePop()" @sendData="goSend()"></popup>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true"  />
	<tabbar :pageNum="6"></tabbar>
	<!-- <zqyxList v-if="floatShow"  @closeFloat="closeFloat"></zqyxList> -->
</template>

<script>
	import { setWithExpiry, getWithExpiry } from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		watchRecord,
		deleteWatchRecord
	} from '/utils/api.js';
	import titleNav from '../../component/titleNav.vue';
	import tabbar from '../../component/tabbar.vue';
	import avList from '../../component/avList.vue';
	import novelList from '../../component/novelList.vue';
	import comicList from '../../component/comicList.vue';
	import popup from '../../component/popup.vue';
	export default {
		components: {
			zqyxList,
			titleNav,
			tabbar,
			avList,
			novelList,
			comicList,
			popup,
			popupGg,
			easyHover,
			bottomVue
		},
		data() {
			return {
				floatShow:false,
				popupShow: false,
				// 弹窗名字
				popupTitle: '提示',
				name: '观看记录',
				// 选中的nav
				index: 1,
				pageShow: 1,
				last_page: 100,
				list: [],
				isdelete:false,
				popupShowgg:false,
			}
		},
		onLoad() {
			this.gethistoryList()
		},
		onShow() {
			this.floatShow=JSON.parse(sessionStorage.getItem('floatShow'))
			if (sessionStorage.getItem('pageSwitchCount') > 4 ) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg =true
			}
				getApp().$countPageSwitch();
				if(getWithExpiry('pageSwitchCount') > 4){
					setWithExpiry('pageSwitchCount', 0) 
					this.popupShowgg = true
				}
			getInstall()
		},
		methods: {
			closeFloat(){
				this.floatShow=false
			},
			closegg(){
				this.popupShowgg = false
			},
			deleteBtn(){
				this.last_page=0
			},
			goShow(){
				this.popupShow=true
			},
			onReachBottom() {
				this.pageShow++
				this.gethistoryList()
			},
			goNav(idx) {
				if(this.index!==idx){
					this.list = []
					this.pageShow = 1
					this.last_page = 100
					this.index = idx
					this.gethistoryList()
				}
				
			},
			// 长视频首页
			async gethistoryList() {
				if (this.pageShow > this.last_page) {
					return
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						type: this.index,
						page: this.pageShow,
						limit: 20,
					};
					const data = await watchRecord(params);
					if (data.code == 1) {
						this.list = data.data.data
						this.last_page = data.data.last_page
					}

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 删除
			async getdelete() {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						type: this.index,
					};
					const data = await deleteWatchRecord(params);
					if(data.code==1){
						this.list = []
						this.isdelete=true
					}

				} catch (error) {
					console.error('清空视频失败:', error);
				}
			},

			// 关闭
			closePop() {
				this.popupShow = false
			},
			// 弹窗关闭
			goSend(data) {
				this.getdelete()
				this.popupShow = false
				
				
			},

		}
	}
</script>

<style lang="scss" scoped>
	.page {
		.sr_nav {
			.sr_nav_li {
				font-size: 24rpx;
				border-radius: 10rpx;
				height: 64rpx;
				border: 1px solid #F1F1F1
			}
		}

		.ztList {
			height: calc(100vh - 340rpx);
		}

		.sr_content {
			.noMessage {
				width: 120rpx;
				height: 170rpx;
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
			}

			.sr_yyList {
				.sr_yyli {
					.sr_yyli_imgBox {
						width: 218rpxs;
						height: 218rpx;
						position: relative;

						.sr_yyli_tx {
							width: 100%;
							height: 100%;
							border-radius: 81rpx;
						}

						.sr_yyli_fav {
							width: 48rpx;
							height: 48rpx;
							border-radius: 96rpx;
							position: absolute;
							right: 0;
							top: 0;
						}
					}

					.sr_yyli_name {
						font-size: 28rpx;
						text-align: center;
					}

				}
			}
		}

		.noMore {
			font-family: PingFang SC;
			font-weight: 400;
			font-style: Regular;
			font-size: 12px;
			leading-trim: NONE;
			line-height: 100%;
			letter-spacing: 0px;
			text-align: center;
			color: #333;
		}
	}
</style>