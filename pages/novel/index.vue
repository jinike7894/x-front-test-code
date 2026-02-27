<template>
	<view class="page">
		<scroll-view :scroll-y="true" :scroll-top="scrollTop" :scroll-into-view="toView" style="height: 100vh;"
			@scrolltolower="onReachBottom">
			<headerPage :list="lableList" @sendMessage="receiveMessage" @sendXsmhIndex="receiveSxmh" :index="tabIndex"
				:isBtn="2" :type="1" :indexs="tabIndex" :keyList="keyList" :paddingTopValue="paddingTopValue"
				class="page_zy">
			</headerPage>

			<view>
				<view v-if="this.tabId==1000">
					<ggList :type="1" :title="tcjyTitle"></ggList>
				</view>

				<view v-if="this.tabId==1001">
					<ggList :type="0" :title="\u5728\u7ebf\u76f4\u64ad"></ggList>
				</view>
				<view class="cysc page_pd" v-if="this.tabId==1002">
					<view class="zdBox ">
						<view class="zdBtn flex_justifycenter" @click="goHsmy('hsmy')">&#x8FF7;&#x836F;</view>
						<view class="zdBtn flex_justifycenter" @click="goHsmy('cqy')">&#x50AC;&#x60C5;</view>
						<view class="zdBtn flex_justifycenter" @click="goHsmy('ys')">&#x58EE;&#x9633;</view>
						<view class="zdBtn flex_justifycenter" @click="goHsmy()">下载</view>
						<view class="goTop flex_justifycenter" @click="scrollToTop()">
							<u-icon name="arrow-upward" color="#fff" size="16"></u-icon>
						</view>
					</view>
					<view class="flex_between">
						<view></view>
						<image src="/static/common/cy_down.png" class="cy_down"></image>
					</view>
					<view class="flex_justifycenter" id="hsmy" v-if="ggTitle_a">
						<image :src="ggTitle_a[0].imgs" class="hsmy"></image>
					</view>
					<view class="hsmyList gird2" @click="goHsmy()">
						<view class="hsmyLi page_pd" v-for="(item,index) in hsmyList_a" :key="index">
							<image :src="item.imgs" class="hsmy_img"></image>
							<view class="hsmy_name">{{item.name}}</view>
							<view class="hsmy_num">编号：{{item.num}}</view>
							<view class="hsmy_hr"></view>
							<view class="flexBox">
								<span class="hsmy_gk">{{item.gk}}</span>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
							</view>
							<view class="hsmy_txt">
								{{item.txt}}
							</view>
						</view>

					</view>
					<view class="flex_justifycenter" v-if="ggTitle_a">
						<image :src="ggTitle_a[1].imgs" class="hsmy" id="cqy"></image>
					</view>
					<view class="cqy" @click="goHsmy()">
						<view class=" page_pd">
							<view class="hsmyLi page_pd" v-for="(item,index) in cqyList_a.slice(0,1)" :key="index">
								<image :src="item.imgs" class="hsmy_img"></image>
								<view class="hsmy_name">{{item.name}}</view>
								<view class="hsmy_num">编号：{{item.num}}</view>
								<view class="hsmy_hr"></view>
								<view class="hsmy_txt">
									{{item.txt}}
								</view>
							</view>
						</view>
						<view class="gird2 page_pd">
							<view class="hsmyLi page_pd" v-for="(item,index) in cqyList_a.slice(1)" :key="index">
								<image :src="item.imgs" class="hsmy_img"></image>
								<view class="hsmy_name">{{item.name}}</view>
								<view class="hsmy_num">编号：{{item.num}}</view>
								<view class="hsmy_hr"></view>
								<view class="hsmy_txt">
									{{item.txt}}
								</view>
							</view>
						</view>
					</view>
					<view class="flex_justifycenter" v-if="ggTitle_a">
						<image :src="ggTitle_a[2].imgs" class="hsmy" id="ys"></image>
					</view>
					<view class="hsmyList gird2" @click="goHsmy()">
						<view class="hsmyLi page_pd" v-for="(item,index) in ysbjzyList_a" :key="index">
							<image :src="item.imgs" class="hsmy_img"></image>
							<view class="hsmy_name">{{item.name}}</view>
							<view class="hsmy_num">编号：{{item.num}}</view>
							<view class="hsmy_hr"></view>
							<view class="flexBox">
								<span class="hsmy_gk">{{item.gk}}</span>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
							</view>
							<view class="hsmy_txt">
								{{item.txt}}
							</view>
						</view>

					</view>

					<view class="flex_justifycenter" v-if="ggTitle_a">
						<image :src="ggTitle_a[3].imgs" class="hsmy"></image>
					</view>
					<view class="cqy" @click="goHsmy()">
						<view class=" page_pd">
							<view class="yhfkLi page_pd" v-for="(item,index) in yhfkList_a" :key="index">
								<view class="flexBox">
									<span class="hsmy_gk">{{item.gk}}</span>
									<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
									<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
									<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
									<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
									<u-icon name="star-fill" color="#C83E22" size="14"></u-icon>
								</view>
								<view class="hsmy_txt">
									{{item.txt}}
								</view>
								<image :src="item.imgs" class="cqy_img hsmy_img"></image>
							</view>
						</view>
					</view>

				</view>
				<view v-if="this.tabId < 1000">
					<view v-if="this.tabId ==0 ||this.tabId ==undefined ||this.tabId ==''">
						<view v-for="(item,index) in videoList" :key="index">
							<!-- index==1 为1行3个-->
							<novelList v-if="index==1" :gird3Show="true" :moreShow="true" :titleShow="true"
								:title="item.title" :hfList='item.hfList' :list="item" @sendId="getMore"
								:indexVal="index" :isLable='1'>
							</novelList>
							<novelList v-else :bigShow="true" :moreShow="true" :titleShow="true" :title="item.title"
								:list="item" :indexVal="index" @sendId="getMore" :isLable='1'>
							</novelList>
						</view>
					</view>
					<view v-else>
						<novelList v-if="pageShow !== 0" :key="tabId" :isMore="true" :isLable='1' :bigShow="true"
							:list="moreListn" :indexVal="pageShow"></novelList>
					</view>
				</view>
			</view>
			<!-- <bottomVue></bottomVue> -->
		</scroll-view>
		<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
		<easyHover :circle="true" v-if="ehShow" />
		<!-- <qdyPage></qdyPage> -->
		<popup :imgshow="wlShow" :key="wlShow" :type="val" @closePopup="closePops()"></popup>
		<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
	</view>
</template>

<script>
	import {
		setWithExpiry,
		getWithExpiry
	} from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import popup from '../../component/popup.vue';
	import {
		initPage
	} from '@/utils/pageDepth.js'
	import easyHover from '../../components/easy-hover.vue'
	import popupGg from '../../component/popupGg.vue';
	import {
		getInstall
	} from '@/utils/install.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import jggList from '../../component/jggList.vue';
	import ggList from '../../component/ggList.vue';
	import qdyPage from '../../component/qdyPage.vue';
	import {
		comicIndex,
		comicByCid,
		novelIndex,
		novelByCid,
		keywords,
		products
	} from '/utils/api.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import headerPage from '../../component/header.vue';
	import comicList from '../../component/comicList.vue';
	import novelList from '../../component/novelList.vue';
	import tabbar from '../../component/tabbar.vue';
	export default {
		components: {
			zqyxList,
			headerPage,
			comicList,
			tabbar,
			novelList,
			qdyPage,
			jggList,
			popupGg,
			easyHover,
			ggList,
			popup,
			bottomVue
		},
		data() {
			return {
				floatShow: false,
				toView: '', // 控制滚动到哪个元素
				tcjyTitle: '同城交友',
				cyscTitle: '春药商城',
				ehShow: false,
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
				moreListn: [],
				moreList: [],
				// 选中的tab
				tabIndex: 0,
				scrollTop: 0,
				// 选中tabid
				tabId: 0,
				isShow: 0,
				moreListMap: {}, // ✅ 用于缓存每个 tab 的数据
				morecomic: {}, // ✅ 用于缓存每个 tab 的数据
				last_page: 100,
				keyList: [],
				adList: [],
				hfList: [],
				popupShowgg: false,
				hsmyList_a: [],
				paddingTopValue: '100rpx',
				hsmyList: [{
						name: '三唑伦',
						num: 'A1',
						txt: '因为此药在体内代谢极快，被誉为“奸人手无形”“”强奸不犯法”由于查不出任何证据，使警察也束手无策，只能千瞪眼。',
						img: '/static/gg/hsmy1.jpg',
						gk: 'ac****dt',
					},
					{
						name: '可瑞敏-進口春药水',
						num: 'A2',
						txt: '曾经的女生还不是要在我胯下',
						img: '/static/gg/hsmy2.jpg',
						gk: 'yu****',
					},
					{
						name: '催眠香味蜡烛',
						num: 'A3',
						txt: '不知不觉让她进入睡眠，任我摆布',
						img: '/static/gg/hsmy3.jpg',
						gk: 'ok****ef',
					},
					{
						name: '立顿奶茶金装迷昏药',
						num: 'A4',
						txt: '5-10分钟见效，随意玩弄',
						img: '/static/gg/hsmy4.jpg',
						gk: 'go****we',
					}
				],
				ysbjzyList_a: [],
				ysbjzyList: [{
						name: '小绿瓶绿巨人Plus',
						num: 'A10',
						txt: '增大增粗的作用、保持更硬更饱满的勃起、平衡性激素以及增加性活力、性欲和活力。',
						img: '/static/gg/ys1.jpg',
					},
					{
						name: '黑马双效效片',
						num: 'A11',
						txt: '让你迅速的坚硬勃起，提升的性爱时间',
						img: '/static/gg/ys2.jpg',
					}, {
						name: '绿水鬼',
						num: 'A12',
						txt: '延时助勃两种功效24小时内有效，3-6小时效果最佳',
						img: '/static/gg/ys3.jpg',
					}, {
						name: '超级希爱力',
						num: 'A13',
						txt: '超级助勃，时间长达3天同时可以治疗勃起功能障碍和早泄',
						img: '/static/gg/ys4.jpg',
					}, {
						name: '巅峰蓝P',
						num: 'A14',
						txt: '帮助男性在性刺激下更好的勃起  并延长勃起时间',
						img: '/static/gg/ys5.jpg',
					}, {
						name: '蓝蝌蚪',
						num: 'A15',
						txt: '延时房事时间，解决勃起障碍',
						img: '/static/gg/ys6.jpg',
					}, {
						name: '金女郎',
						num: 'A16',
						txt: '延时成分多，效果好，助勃能力出众',
						img: '/static/gg/ys7.jpg',
					}, {
						name: '医尔蓝钻',
						num: 'A17',
						txt: '超级助勃+超级延时',
						img: '/static/gg/ys8.jpg',
					}, {
						name: 'COT红魔',
						num: 'A18',
						txt: '超强助勃+ 超长延时适用于中重度勃起不坚时间短的人群',
						img: '/static/gg/ys9.jpg',
					}, {
						name: 'Big PENIS',
						num: 'A19',
						txt: '当男性受到性刺激时神经系统会释放一下 物质这些物质会导致阴茎内血管扩张  帮助男性在性刺激下更好的勃起  并延长勃起时间',
						img: '/static/gg/ys10.jpg',
					},
				],
				cqyList_a: [],
				cqyList: [{
						name: '花痴',
						num: 'A5',
						txt: '正品【花痴】超強女性口服高浓缩催情春药水 改善女性性冷感 3隻/盒',
						img: '/static/gg/cqy1.jpg',
					},
					{
						name: 'CAYENNE',
						num: 'A6',
						txt: '正品卡宴CAYENNE強效女性催情口服液 增強女性性慾望提升高潮',
						img: '/static/gg/cqy2.jpg',
					}, {
						name: '日本精华素',
						num: 'A7',
						txt: '日本精華素女性口服助情催愛春藥水 激發性愛渴望 改善性冷感 8隻/盒',
						img: '/static/gg/cqy3.jpg',
					},
					{
						name: '女孩獵人',
						num: 'A8',
						txt: '新品日本原裝進口女孩獵人 愛を射止める魅惑 高濃縮強效口服催情淫蕩春藥 15ml/隻',
						img: '/static/gg/cqy4.jpg',
					},
					{
						name: '金苍蝇',
						num: 'A9',
						txt: '新金蒼蠅迷情液-女性口服改善性冷感提升高潮體驗 10ml/盒',
						img: '/static/gg/cqy5.jpg',
					},
				],
				yhfkList_a: [],
				yhfkList: [{
						gk: 'ok****ef',
						txt: '曾经的女神，还不是要在我胯下',
						img: '/static/gg/yhfk1.jpg',
					},
					{
						gk: 'ac****dt',
						txt: '大学美女教师，有文化还是照样拿下，气质这方面没的说',
						img: '/static/gg/yhfk2.jpg',
					},
					{
						gk: 'go****we',
						txt: '效果很好 可以操草到我梦寐以求的女神，终于上手了',
						img: '/static/gg/yhfk3.jpg',
					},
					{
						gk: 'wq****ui',
						txt: '体验到了更强烈的性愉悦而且见效也非常的快，实在泰库拉，还无副作用！醒来还问我来的呢！',
						img: '/static/gg/yhfk4.jpg',
					},
				],
				ggTitle_a: [],
				ggTitle: [{
					img: '/static/gg/hsmy.txt',
				}, {
					img: '/static/gg/cqy.png',
				}, {
					img: '/static/gg/ys.png',
				}, {
					img: '/static/gg/yhfk.png',
				}],
				cyUrl: [],
				wlShow: false,
				val: 8,
			}
		},
		onLoad() {
			this.getproducts(131)
			this.getproducts(14)
			this.getKeywords()
		},
		onShow() {
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			this.wlShow = JSON.parse(sessionStorage.getItem('wlShow'));
			this.ehShow = true
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
			getApp().$countPageSwitch();
			if (getWithExpiry('pageSwitchCount') > 4) {
				setWithExpiry('pageSwitchCount', 0)
				this.popupShowgg = true
			}
			getInstall()
		},
		onHide() {
			this.ehShow = false
		},
		methods: {
			closeFloat() {
				this.floatShow = false
			},
			// 关闭
			closePops() {
				this.wlShow = false
			},
			goHsmy(id) {
				if (id) {
					this.toView = id; // 设置目标元素的 id
				} else {
					window.open(this.cyUrl[0].androidurl)
					getroiClick(this.cyUrl[0].id)
				}
			},
			// 解密
			async goCyList() {
				this.hsmyList_a = this.hsmyList.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.hsmyList_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}
				this.cqyList_a = this.cqyList.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.cqyList_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}
				this.ysbjzyList_a = this.ysbjzyList.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.ysbjzyList_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}
				this.yhfkList_a = this.yhfkList.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.yhfkList_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}
				this.ggTitle_a = this.ggTitle.map(item => ({
					...item,
					img: baseURL + item.img
				}));
				for (const item of this.ggTitle_a) {
					try {
						const {
							url
						} = await decryptImage(item.img);
						item.imgs = url; // 更新图片 URL

					} catch (decryptError) {
						console.error("图片解密失败:", decryptError);
					}
				}



			},
			closegg() {
				this.popupShowgg = false
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 126) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.ggImg = data.data.list
						for (const itema of this.ggImg) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
						if (this.ggImg.length > 0) {
							this.popupShow = uni.getStorageSync('isShow')
						}

					} else if (val == 131) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.adList = data.data.list
						for (const itema of this.adList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					} else if (val == 14) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.hfList = data.data.list
						for (const itema of this.hfList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
						this.getnovelList()
					} else if (val == 137) {
						this.cyUrl = data.data.list
					}

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			async getKeywords() {
				try {
					const params = {};
					const data = await keywords(params);
					this.keyList = data.data
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			onReachBottom() {
				if (this.pageShow != 0) {
					if (this.page < this.last_page || this.page == this.last_page) {
						this.page++
						if (this.isShow == 0) {
							this.getNovelVideo(this.tabId)
						} else {
							this.getmoreVideo(this.tabId)
						}
					}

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
				this.page = 1
				this.pageShow = data.index
				if (data.cid == undefined) {
					this.tabId = 0
				} else {
					this.tabId = data.cid
				}
				this.scrollToTop()
				if (data.cid > 999) {
					if (data.cid == 1002) {
						this.goCyList()
					}
					return
				}
				if (data.index == 0) {
					return
				}
				if (this.moreListMap[this.tabId]) {
					this.pageShow = 1
					return
				}
				this.getNovelVideo(data.cid)

			},
			receiveSxmh(data) {
				this.lableList = [{
					title: '首页',
				}]
				this.tabId = 0
				this.tabIndex = 0
				this.isShow = data
				this.pageShow = 0
				this.getnovelList()
			},
			// 长视频首页
			async getcomicIndex() {
				try {
					const params = {};
					const data = await comicIndex(params);
					if (data.code == 1) {
						for (const item of data.data.comic) {
							item.list = JSON.parse(item.list)
						}
						data.data.comic.forEach((item, index) => {
							// 插入 videoList 中的广告
							if (this.adList.length > 0) {
								const adItem = this.adList[index % this.adList.length];
								if (Array.isArray(item.list)) {
									const insertIndex = Math.min(
										Math.floor(Math.random() * 6) + 1,
										item.list.length
									);
									item.list.splice(insertIndex, 0, {
										...adItem,
										type: 'ad'
									});
								}
							}
							if (this.hfList.length > 0) {
								// 添加 hfList 广告（同级字段）
								const hfAdItem = this.hfList[index % this.hfList.length];
								item.hfList = {
									...hfAdItem,
									type: 'hfAd'
								};
							}
						});
						this.videoList = data.data.comic
						this.lableList.push(...data.data.cate)
					}

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 小说首页
			async getnovelList() {
				try {
					const params = {};
					const data = await novelIndex(params);
					if (data.code == 1) {
						data.data.novel.forEach((item, index) => {
							// 插入 videoList 中的广告
							if (this.adList.length > 0) {
								const adItem = this.adList[index % this.adList.length];
								if (Array.isArray(item.novelList)) {
									const insertIndex = Math.min(
										Math.floor(Math.random() * 6) + 1,
										item.novelList.length
									);
									item.novelList.splice(insertIndex, 0, {
										...adItem,
										type: 'ad'
									});
								}
							}
							if (this.hfList.length > 0) {
								// 添加 hfList 广告（同级字段）
								const hfAdItem = this.hfList[index % this.hfList.length];
								item.hfList = {
									...hfAdItem,
									type: 'hfAd'
								};
							}
						});
						this.videoList = data.data.novel
						console.log(this.videoList, 'this.videoList')
						this.lableList.push(...data.data.cate)
					}

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 查看更多
			async getmoreVideo(cid) {
				if (cid > 999) {
					return
				}
				this.moreList = []
				try {
					const params = {
						cid: cid,
						page: this.page,
						limit: 20,
					};
					const data = await comicByCid(params);
					if (data.code == 1) {
						const adList = this.adList;
						const comicList = data.data.comicList.data;
						const result = [];

						// ✅ 每 10 条插入一个广告
						for (let i = 0; i < comicList.length; i++) {
							result.push(comicList[i]);

							if ((i + 1) % 10 === 0 && adList.length > 0) {
								const adIndex = Math.floor(i / 10) % adList.length;
								const adItem = {
									...adList[adIndex],
									type: 'ad'
								};
								result.push(adItem);
							}
						}

						data.data.comicList.data = result;
						const newList = data.data.comicList.data;


						this.moreList = data.data.comicList.data
						this.last_page = data.data.comicList.last_page
						// ✅ 合并旧数据（分页加载）
						const oldList = this.morecomic[cid] || [];
						this.morecomic = {
							...this.morecomic,
							[cid]: [...oldList, ...newList]
						};

					}
				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 查看更多
			async getNovelVideo(cid) {
				if (cid > 999) {
					return
				}
				this.moreListn = []
				if (this.page > this.last_page) {
					uni.showToast({
						title: '没有更多了哦！',
						icon: 'none',
					})
					return
				}
				try {
					const params = {
						cid: cid,
						page: this.page,
						limit: 20,
					};
					const data = await novelByCid(params);
					if (data.code == 1) {
						const adList = this.adList;
						const novelList = data.data.novelList.data;
						const result = [];

						// ✅ 每 10 条插入一个广告
						for (let i = 0; i < novelList.length; i++) {
							result.push(novelList[i]);

							if ((i + 1) % 10 === 0 && adList.length > 0) {
								const adIndex = Math.floor(i / 10) % adList.length;
								const adItem = {
									...adList[adIndex],
									type: 'ad'
								};
								result.push(adItem);
							}
						}

						data.data.novelList.data = result;
						const newList = data.data.novelList.data
						this.moreListn = data.data.novelList.data
						this.last_page = data.data.novelList.last_page

						// ✅ 合并旧数据（分页加载）
						const oldList = this.moreListMap[cid] || [];
						this.moreListMap = {
							...this.moreListMap,
							[cid]: [...oldList, ...newList]
						};

					}

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},

			getMore(val) {
				this.page = 1
				this.pageShow = val.indexVal + 1
				this.tabIndex = val.indexVal + 1
				this.tabId = val.id
				if (this.isShow == 0) {
					this.getNovelVideo(this.tabId)
				} else {
					this.getmoreVideo(this.tabId)
				}

			},
		}
	}
</script>

<style lang="scss" scoped>
	.cysc {
		background-color: #d15230;
		background-image: url(/static/common/cysc_bg.png);
		background-position: center;
		background-size: 100% auto;
		background-repeat: repeat-y;

		.zdBox {
			position: fixed;
			bottom: 400rpx;
			right: 20rpx;
			z-index: 99;
			display: flex;
			flex-direction: column;
			align-items: center;

			.zdBtn {
				width: 120rpx;
				height: 80rpx;
				background-image: url(/static/gg/b_bg.png);
				background-position: center;
				background-size: 100% 100%;
				background-repeat: repeat-y;
				color: rgb(250, 225, 193) !important;
				margin-top: 20rpx;
			}

			.goTop {
				margin-top: 100rpx;
				width: 60rpx;
				height: 60rpx;
				background: #000000;
				border-radius: 10rpx;
			}

		}


		.cqy {
			width: 100%;
			box-sizing: border-box;
			border-radius: 10rpx;
			background-color: #f8e1b8;
			background-image: url(/static/gg/bg-list.jpg);
			background-position: center;
			background-size: 100% auto;
			background-repeat: repeat-y;

			.yhfkLi {
				box-sizing: border-box;
				border-width: 1px;
				border-image: initial;
				border-radius: 10rpx;

				.hsmy_img {
					object-fit: cover;
					width: 100%;
					margin-top: 20rpx;
				}

				.cqy_img {
					height: 600rpx;
				}

				.hsmy_txt {
					font-size: 24rpx;
					color: #d2472a;
					display: -webkit-box;
					-webkit-box-orient: vertical;
					overflow: hidden;
					text-overflow: ellipsis;
					-webkit-line-clamp: 2;
				}

				.hsmy_gk {
					color: #d2472a;
					font-size: 24rpx;
				}
			}

			.hsmyLi {
				box-sizing: border-box;
				background: rgb(255, 246, 237);
				border-width: 1px;
				background: #d2472a;
				border-image: initial;
				border-radius: 10rpx;
				box-shadow: 0 0 20rpx 3px #f8e1b8 inset;

				.hsmy_img {
					object-fit: cover;
					width: 100%;
					height: 180rpx;
				}

				.hsmy_name {
					color: #fff;
					padding: 10rpx 0;
					font-size: 32rpx;
					font-weight: bold;
				}

				.hsmy_num {
					font-size: 24rpx;
					color: #fff;

				}

				.hsmy_hr {
					border-bottom: 1px solid #fff;
					margin: 14rpx 0;
				}

				.hsmy_txt {
					font-size: 24rpx;
					color: #fff;
					display: -webkit-box;
					-webkit-box-orient: vertical;
					overflow: hidden;
					text-overflow: ellipsis;
					-webkit-line-clamp: 2;
				}

				.hsmy_gk {
					color: #fff;
					font-size: 24rpx;
				}
			}
		}


		.cy_down {
			width: 200rpx;
			height: 80rpx;
			margin-top: 40rpx;
		}

		.hsmy {
			margin-top: 100rpx;
			width: 500rpx;
			height: 100rpx;
		}

		.hsmyList {
			margin-top: 20rpx;

			.hsmyLi {
				box-sizing: border-box;
				background: rgb(255, 246, 237);
				border-width: 1px;
				border-style: solid;
				border-color: rgb(217, 160, 93);
				border-image: initial;
				border-radius: 10rpx;

				.hsmy_img {
					width: 100%;
					height: 180rpx;
				}

				.hsmy_name {
					color: red;
					padding: 10rpx 0;
					font-size: 32rpx;
					font-weight: bold;
				}

				.hsmy_num {
					font-size: 24rpx;
					color: #888;

				}

				.hsmy_hr {
					border-bottom: 1px solid #d9a05d;
					margin: 14rpx 0;
				}

				.hsmy_gk {
					color: #c83e22;
					font-size: 24rpx;
				}

				.hsmy_txt {
					font-size: 24rpx;
					color: #f4684d;
					display: -webkit-box;
					-webkit-box-orient: vertical;
					overflow: hidden;
					text-overflow: ellipsis;
					-webkit-line-clamp: 2;
				}
			}
		}


	}
</style>