<template>
	<view class="page">
		<scroll-view :scroll-y="true" :scroll-top="scrollTop" style="height: 100vh;"  @scrolltolower="onReachBottom">
			<headerPage :list="lableList" @sendMessage="receiveMessage" :index="tabIndex"></headerPage>
			<!-- 首页 -->
			<view v-if="pageShow==0">
				<view v-for="(item,index) in videoList" :key="index">
					<!-- index==1 为1行3个-->
					<avList v-if="index==1" :gird3Show="true" :moreShow="true" :titleShow="true" :title="item.title"
						:list="item" @sendId="getMore" :indexVal="index"></avList>
					<avList v-else :bigShow="true" :moreShow="true" :titleShow="true" :title="item.title" :list="item"
						:indexVal="index" @sendId="getMore">
					</avList>
				</view>
			</view>
			<view v-else>
				<avList :isMore="true" :bigShow="true" :list="moreList" :indexVal="pageShow"></avList>
			</view>
		</scroll-view>

	</view>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true"  />
	<tabbar :pageNum="1"></tabbar>
	<!-- <zqyxList v-if="floatShow"  @closeFloat="closeFloat"></zqyxList> -->
</template>

<script>
	import zqyxList from '@/component/zqyxList.vue'
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		shortVideo,
		moreVideo
	} from '/utils/api.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import headerPage from '../../component/header.vue';
	import avList from '../../component/avList.vue';
	import tabbar from '../../component/tabbar.vue';
	export default {
		components: {
			zqyxList,
			headerPage,
			avList,
			tabbar,
			popupGg,
			easyHover,
		},
		data() {
			return {
				floatShow:false,
				// 展示页面
				pageShow: 0,
				// 长视频列表
				videoList: [],
				// 顶部分类
				lableList: [{
					title: '首页',
				}],
				// 分页
				page: 1,
				// 更多列表
				moreList: [],
				// 选中的tab
				tabIndex: 0,
				scrollTop: 0,
				// 选中tabid
				tabId:0,
				popupShowgg:false,
			}
		},
		onLoad() {
			this.getvideoList()
		},
		onShow() {
			this.floatShow=JSON.parse(sessionStorage.getItem('floatShow'))
			if (sessionStorage.getItem('pageSwitchCount') > 4 ) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg =true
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
			onReachBottom() {
				if(this.pageShow!=0){
					this.page++
					this.getmoreVideo(this.tabId)
				}
			  },
			// 回到顶部
			scrollToTop() {
				this.scrollTop = 1; // 设置一个非0值触发滚动
				this.$nextTick(() => {
					this.scrollTop = 0; // 再设置为0，确保滚动到顶部
				});
			},
			receiveMessage(data) {
				this.page=1
				this.pageShow = data.index
				this.tabId=data.cid
				this.scrollToTop()
				if (data.index == 0) {
					// this.getvideoList()
				} else {
					this.getmoreVideo(data.cid)
				}
			},
			// 长视频首页
			async getvideoList() {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
					};
					const data = await shortVideo(params);
					if (data.code == 1) {
						for (const item of data.data.video) {
							item.videoList = JSON.parse(item.videoList)
						}
						this.videoList = data.data.video
						this.lableList.push(...data.data.cate)
					} 

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 查看更多
			async getmoreVideo(cid) {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						cid: cid,
						page: this.page,
						limit: 20,
					};
					const data = await moreVideo(params);
					if (data.code == 1) {
						this.moreList = data.data.videoList.data
					}

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 查看更多
			getMore(val) {
				this.page=1
				this.pageShow = val.indexVal + 1
				this.tabId=val.id
				this.getmoreVideo(val.id)
				this.tabIndex = val.indexVal + 1
			}
		}
	}
</script>

<style lang="scss" scoped>

</style>