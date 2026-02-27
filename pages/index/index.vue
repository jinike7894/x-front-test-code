<template>
	<view class="page">
		<!-- <view id="top" style="margin-top: 180rpx;"></view> -->
		<view :scroll-y="true" :scroll-top="scrollTop" :scroll-into-view="toView" style="height: calc(100% -200rpx);"
			@scrolltolower="onReachBottom">

			<view class=" page_zy navBox" style="z-index: 99;">
				<headerPage :list="lableList" @sendMessage="receiveMessage" :type="1" :index="tabIndex"
					:keyList="keyList"></headerPage>
				<!-- 首页 -->
				<view style="padding-top:110rpx;padding-bottom: 20rpx;" v-if="isWhice==4">
					<u-tabs :list="list1" :current="tabIndex" @click="chooseNav" lineColor="#FC2067"
						v-if="list1.length>0">
						<template #default="{ item, index,active}">
							<view v-if="item.cid==undefined" :style="tabIndex==index 
								  ? { color: '#FC2067', fontWeight: '600', fontSize: '26rpx' } 
								  : { color: '#AAAAAA', fontWeight: '400', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
							<view v-if="item.cid < 999" :style="tabIndex==index 
								  ? { color: '#FC2067', fontWeight: '600', fontSize: '26rpx' } 
								  : { color: '#AAAAAA', fontWeight: '400', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
							<view v-if="item.cid == 1000"
								:style="tabIndex==index 
								  ? { color:'#FC2067', fontWeight: '600', fontSize: '26rpx' } 
								  : {background: 'linear-gradient(90deg, #F09819, #FF2A00)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
							<view v-if="item.cid == 1001"
								:style="tabIndex==index
							  ? { color: '#FC2067', fontWeight: '600', fontSize: '26rpx' } 
							  : {background: 'linear-gradient(90deg, #E149FF, #FF0004)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
							<view v-if="item.cid == 1002"
								:style="tabIndex==index
							  ? { color: '#FC2067', fontWeight: '600', fontSize: '26rpx' } 
							  : {background: 'linear-gradient(90deg, #00C3FF, #0015FF)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
						</template>
					</u-tabs>
				</view>
				<view class="five" style="padding-top:90rpx;padding-bottom: 20rpx;" v-if="isWhice==5">
					<u-tabs :list="list1" :current="tabIndex" @click="chooseNav" lineColor="#fff">
						<template #default="{ item, index,active}">
							<view v-if="item.cid==undefined" :style="tabIndex==index 
				                  ? { background: 'linear-gradient(90deg, #BBE000, #02C072)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' } 
				                  : { color: '#AAAAAA', fontWeight: '400', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
							<view v-if="item.cid < 999" :style="tabIndex==index 
				                  ? { background: 'linear-gradient(90deg, #BBE000, #02C072)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' } 
				                  : { color: '#AAAAAA', fontWeight: '400', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
							<view v-if="item.cid == 1000"
								:style="tabIndex==index 
				                  ? {background: 'linear-gradient(90deg, #BBE000, #02C072)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' } 
				                  : {background: 'linear-gradient(90deg, #F09819, #FF2A00)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
							<view v-if="item.cid == 1001"
								:style="tabIndex==index
				                ? {background: 'linear-gradient(90deg, #BBE000, #02C072)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' } 
				                : {background: 'linear-gradient(90deg, #E149FF, #FF0004)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
							<view v-if="item.cid == 1002"
								:style="tabIndex==index
				                ? { background: 'linear-gradient(90deg, #BBE000, #02C072)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' } 
				                : {background: 'linear-gradient(90deg, #00C3FF, #0015FF)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent', fontWeight: '600', fontSize: '26rpx' }">
								{{ item.name }}
							</view>
						</template>
					</u-tabs>
				</view>

			</view>
			<!-- <headerPage :type="8" id="name" v-if="tabId<1000"></headerPage> -->

			<topgg :margin='0'></topgg>

			<!-- <jggList :id="127" style="margin-bottom: 20rpx;" v-if="tabId<1000"></jggList> -->

			<view v-for="(item,index) in list1" :key="index">
				<view v-if="tabIndex==index">
					<view v-if="this.tabId==1000" style="margin-top: 200rpx;">
						<ggList :type="1" :title="tcjyTitle"></ggList>
					</view>
					<view v-if="this.tabId==1001" style="margin-top: 200rpx;">
						<ggList :type="0"></ggList>
					</view>
					<view class="cysc page_pd" v-if="this.tabId==1002" style="margin-top: 200rpx;">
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
						<view class="flex_justifycenter" id="hsmy">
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
						<view class="flex_justifycenter">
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
						<view class="flex_justifycenter">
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

						<view class="flex_justifycenter">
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
						<view v-if="this.tabId !==4">
							<view v-if="tabIndex==0">
								<view v-for="(item,index) in videoListShow" :key="index">
									<avList v-if="item.id!==4" :smallShow="true" :moreShow="true" :titleShow="true"
										:title="item.title" :list="item" :hfList='item.hfList' :indexVal="index"
										@sendId="getMore">
									</avList>

								</view>
								<view>
									<novelList :bigShow="true" :moreShow="true" :titleShow="true" :title="novelTitle"
										:list="novelList" :indexVal="index" @sendId="getMoreNovel(0)" :isLable='1'>
									</novelList>
									<comicList :bigShow="true" :moreShow="true" :titleShow="true" :title="comicTitle"
										:list="comicList" :indexVal="index" @sendId="getMoreNovel(1)" :isLable='1'>
									</comicList>
								</view>
							</view>
							<view class="page_component page_pd" v-if="!tabIndex==0">
								<view class="found flex_justifycenter">影视-{{list1[tabIndex].name}}</view>
								<view class=" gird2">
									<view v-for="(item,index) in moreListMap" :key="index">
										<view class="list_b" v-if="item.type=='ad'"
											@click="goUrl(item.androidurl,item.id)">
											<view class="list_s_imgBox list_b_imgBox">
												<image :src="item.imgs" class="list_b_img list_b_img_bgh" lazy-load>
												</image>
												<view class="list_b_watchBox flex_between">
													<view class="list_b_watch flex_between text_600">
														<u-icon name="eye-fill" color="#FFFFFF" size="16"
															class="eye"></u-icon>
														2456
													</view>
													<view class="list_b_time text_600">23:20</view>
												</view>
											</view>


											<view class="list_b_txtBox">
												<view class="list_b_name text_600">{{item.name}}</view>
											</view>
										</view>
										<view class="list_b" v-else @click.stop="goVideo(item.vid)">
											<view class="list_s_imgBox list_b_imgBox">
												<image :src="item.imgs" class="list_b_img list_b_img_bgh" lazy-load>
												</image>
												<image src="/static/common/addLike.png" class="list_b_likeBtn"
													@click.stop="goCollect(item.vid,index)" v-if="item.is_collect==0">
												</image>
												<image src="/static/common/like.png" class="list_b_likeBtn"
													@click.stop="goCollect(item.vid,index)" v-else></image>
												<view class="list_b_watchBox flex_between">
													<view class="list_b_watch flex_between text_600">
														<u-icon name="eye-fill" color="#FFFFFF" size="16"
															class="eye"></u-icon>
														{{item.eyes}}
													</view>
													<view class="list_b_time text_600">{{item.duration}}</view>
												</view>
											</view>
											<view class="list_b_txtBox">
												<view class="list_b_name text_600">{{item.vod_name ||item.title}}</view>
												<view class="list_b_txt text_400" v-for="(items,indexs) in item.tags"
													:key="indexs" style="color: #999;font-size: 24rpx;">
													{{items.title}}
												</view>
											</view>
										</view>
									</view>
								</view>

								<pages v-if="this.moreListMap.length>0" :currentPage="page" :totalPage="last_page"
									@change="onPageChange"></pages>
								<zqList></zqList>
							</view>
						</view>
						<view v-else>
							<cgList :isMore="true" :key="tabId" :superBig="true" :list="cgList" :indexVal="pageShow" />
						</view>
					</view>

				</view>
			</view>
			<u-loading-icon style="margin: 50rpx;" v-if="this.isLoad"></u-loading-icon>
			<bottomVue></bottomVue>
		</view>

	</view>
	<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
	<easyHover :circle="true" v-if="ehShow" />
	<!-- <qdyPage></qdyPage> -->
	<xzZj :close="isClose" v-if="isClose" @openPopup="openPopup"></xzZj>
	<popup :imgshow="wlShow" :key="wlShow" :type="val" @closePopup="closePops()"></popup>
	<popup :imgshow="zpmTcShow" :key="zpmTcShow" :type="10" @closePopup="closePops()"></popup>

</template>

<script>
	import comicList from '../../component/comicList.vue';
	import novelList from '@/component/novelList.vue';
	import {
		setWithExpiry,
		getWithExpiry
	} from '@/utils/storage.js'
	import bottomVue from '@/component/bottom.vue'
	import zqList from '@/component/zqList.vue'
	import zqyxList from '@/component/zqyxList.vue'
	import pages from '@/component/pages.vue'
	import xzZj from '@/component/xzZj.vue'

	import {
		getInstall
	} from '@/utils/install.js';
	import {
		baiduTongji
	} from '@/utils/channel'
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		getroiClick,
	} from '@/utils/clickLog.js';
	import CryptoJS from "crypto-js";
	import fetchPublicData from "@/utils/login.js"
	import {
		govideoDetial
	} from '@/utils/goNextPage.js';

	import {
		videoList,
		moreVideo,
		loadNewBatch,
		products,
		chiguaList,
		keywords,
		addCollect,
		clickRecord,
		novelComicData
	} from '/utils/api.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import easyHover from '../../components/easy-hover.vue'
	import headerPage from '../../component/header.vue';
	import topgg from '../../component/topgg.vue';
	import avList from '../../component/avList.vue';
	import qdyPage from '../../component/qdyPage.vue';
	import tabbar from '../../component/tabbar.vue';
	import popupGg from '../../component/popupGg.vue';
	import popup from '../../component/popup.vue';
	import cgList from '../../component/cgList.vue';
	import jggList from '../../component/jggList.vue';
	import ggList from '../../component/ggList.vue';

	export default {
		emits: ['sendId'],
		components: {
			zqyxList,
			headerPage,
			avList,
			tabbar,
			popupGg,
			cgList,
			qdyPage,
			jggList,
			easyHover,
			ggList,
			pages,
			popup,
			zqList,
			bottomVue,
			topgg,
			xzZj,
			novelList,
			comicList
		},
		data() {
			return {
				novelTitle: '\u60c5\u8272\u5c0f\u8bf4',
				comicTitle: '\u8272\u8272\u6f2b\u753b',
				isWhice: 0,
				floatShow: false,
				val: 8,
				toView: '', // 控制滚动到哪个元素
				tcjyTitle: '\u540c\u57ce\u4ea4\u53cb',
				cyscTitle: '\u6625\u836f\u5546\u57ce',
				ehShow: false,
				popupShow: false,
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
				scrollTop: 0,
				// 选中tabid
				tabId: 0,
				moreListMap: [], // ✅ 用于缓存每个 tab 的数据
				pageMap: {}, // ✅ 每个 tab 的分页状态
				type: 5,
				ggImg: [],
				ggIndex: 0,
				tabIndex: 0,
				last_page: 100,
				cgList: [],
				isLoad: false,
				keyList: [],
				list1: [],
				videoRequestController: null,
				decryptedCache: [], // 存储已解密的 Blob URL
				placeholder: '/static/common/bg_h.png',
				adList: [], //视频列表广告
				hfList: [], //横幅广告
				syList: [], //首页
				cyUrl: [],
				lastTrackTime: 0,
				TRACK_INTERVAL: 1000,
				videoListArr: [],
				popupShowgg: false,
				hsmyList_a: [],
				hsmyList: [{
						name: '\u4e09\u5511\u4f26',
						num: 'A1',
						txt: '\u56e0\u4e3a\u6b64\u836f\u5728\u4f53\u5185\u4ee3\u8c22\u6781\u5feb\uff0c\u88ab\u8a89\u4e3a\u201c\u5978\u4eba\u624b\u65e0\u5f62\u201d\u201c\u201d\u5f3a\u5978\u4e0d\u72af\u6cd5\u201d\u7531\u4e8e\u67e5\u4e0d\u51fa\u4efb\u4f55\u8bc1\u636e\uff0c\u4f7f\u8b66\u5bdf\u4e5f\u675f\u624b\u65e0\u7b56\uff0c\u53ea\u80fd\u5343\u77aa\u773c\u3002',
						img: '/static/gg/hsmy1.jpg',
						gk: 'ac****dt',
					},
					{
						name: '\u53ef\u745e\u654f\u002d\u9032\u53e3\u6625\u836f\u6c34',
						num: 'A2',
						txt: '\u66fe\u7ecf\u7684\u5973\u751f\u8fd8\u4e0d\u662f\u8981\u5728\u6211\u80ef\u4e0b',
						img: '/static/gg/hsmy2.jpg',
						gk: 'yu****',
					},
					{
						name: '\u50ac\u7720\u9999\u5473\u8721\u70db',
						num: 'A3',
						txt: '\u4e0d\u77e5\u4e0d\u89c9\u8ba9\u5979\u8fdb\u5165\u7761\u7720\uff0c\u4efb\u6211\u6446\u5e03',
						img: '/static/gg/hsmy3.jpg',
						gk: 'ok****ef',
					},
					{
						name: '\u7acb\u987f\u5976\u8336\u91d1\u88c5\u8ff7\u660f\u836f',
						num: 'A4',
						txt: '\u0035\u002d\u0031\u0030\u5206\u949f\u89c1\u6548\uff0c\u968f\u610f\u73a9\u5f04',
						img: '/static/gg/hsmy4.jpg',
						gk: 'go****we',
					}
				],
				ysbjzyList_a: [],
				ysbjzyList: [{
						name: '\u5c0f\u7eff\u74f6\u7eff\u5de8\u4eba\u0050\u006c\u0075\u0073',
						num: 'A10',
						txt: '\u589e\u5927\u589e\u7c97\u7684\u4f5c\u7528\u3001\u4fdd\u6301\u66f4\u786c\u66f4\u9971\u6ee1\u7684\u52c3\u8d77\u3001\u5e73\u8861\u6027\u6fc0\u7d20\u4ee5\u53ca\u589e\u52a0\u6027\u6d3b\u529b\u3001\u6027\u6b32\u548c\u6d3b\u529b\u3002',
						img: '/static/gg/ys1.jpg',
					},
					{
						name: '\u9ed1\u9a6c\u53cc\u6548\u6548\u7247',
						num: 'A11',
						txt: '\u8ba9\u4f60\u8fc5\u901f\u7684\u575a\u786c\u52c3\u8d77\uff0c\u63d0\u5347\u7684\u6027\u7231\u65f6\u95f4',
						img: '/static/gg/ys2.jpg',
					}, {
						name: '\u7eff\u6c34\u9b3c',
						num: 'A12',
						txt: '\u5ef6\u65f6\u52a9\u52c3\u4e24\u79cd\u529f\u6548\u0032\u0034\u5c0f\u65f6\u5185\u6709\u6548\uff0c\u0033\u002d\u0036\u5c0f\u65f6\u6548\u679c\u6700\u4f73',
						img: '/static/gg/ys3.jpg',
					}, {
						name: '\u8d85\u7ea7\u5e0c\u7231\u529b',
						num: 'A13',
						txt: '\u8d85\u7ea7\u52a9\u52c3\uff0c\u65f6\u95f4\u957f\u8fbe\u0033\u5929\u540c\u65f6\u53ef\u4ee5\u6cbb\u7597\u52c3\u8d77\u529f\u80fd\u969c\u788d\u548c\u65e9\u6cc4',
						img: '/static/gg/ys4.jpg',
					}, {
						name: '\u5dc5\u5cf0\u84dd\u0050',
						num: 'A14',
						txt: '\u5e2e\u52a9\u7537\u6027\u5728\u6027\u523a\u6fc0\u4e0b\u66f4\u597d\u7684\u52c3\u8d77\u0020\u0020\u5e76\u5ef6\u957f\u52c3\u8d77\u65f6\u95f4',
						img: '/static/gg/ys5.jpg',
					}, {
						name: '\u84dd\u874c\u86aa',
						num: 'A15',
						txt: '\u5ef6\u65f6\u623f\u4e8b\u65f6\u95f4\uff0c\u89e3\u51b3\u52c3\u8d77\u969c\u788d',
						img: '/static/gg/ys6.jpg',
					}, {
						name: '\u91d1\u5973\u90ce',
						num: 'A16',
						txt: '\u5ef6\u65f6\u6210\u5206\u591a\uff0c\u6548\u679c\u597d\uff0c\u52a9\u52c3\u80fd\u529b\u51fa\u4f17',
						img: '/static/gg/ys7.jpg',
					}, {
						name: '\u533b\u5c14\u84dd\u94bb',
						num: 'A17',
						txt: '\u8d85\u7ea7\u52a9\u52c3\u002b\u8d85\u7ea7\u5ef6\u65f6',
						img: '/static/gg/ys8.jpg',
					}, {
						name: '\u0043\u004f\u0054\u7ea2\u9b54',
						num: 'A18',
						txt: '\u8d85\u5f3a\u52a9\u52c3\u002b\u0020\u8d85\u957f\u5ef6\u65f6\u9002\u7528\u4e8e\u4e2d\u91cd\u5ea6\u52c3\u8d77\u4e0d\u575a\u65f6\u95f4\u77ed\u7684\u4eba\u7fa4',
						img: '/static/gg/ys9.jpg',
					}, {
						name: 'Big PENIS',
						num: 'A19',
						txt: '\u5f53\u7537\u6027\u53d7\u5230\u6027\u523a\u6fc0\u65f6\u795e\u7ecf\u7cfb\u7edf\u4f1a\u91ca\u653e\u4e00\u4e0b\u0020\u7269\u8d28\u8fd9\u4e9b\u7269\u8d28\u4f1a\u5bfc\u81f4\u9634\u830e\u5185\u8840\u7ba1\u6269\u5f20\u0020\u0020\u5e2e\u52a9\u7537\u6027\u5728\u6027\u523a\u6fc0\u4e0b\u66f4\u597d\u7684\u52c3\u8d77\u0020\u0020\u5e76\u5ef6\u957f\u52c3\u8d77\u65f6\u95f4',
						img: '/static/gg/ys10.jpg',
					},
				],
				cqyList_a: [],
				cqyList: [{
						name: '\u82b1\u75f4',
						num: 'A5',
						txt: '\u6b63\u54c1\u3010\u82b1\u75f4\u3011\u8d85\u5f37\u5973\u6027\u53e3\u670d\u9ad8\u6d53\u7f29\u50ac\u60c5\u6625\u836f\u6c34\u0020\u6539\u5584\u5973\u6027\u6027\u51b7\u611f\u0020\u0033\u96bb\u002f\u76d2',
						img: '/static/gg/cqy1.jpg',
					},
					{
						name: 'CAYENNE',
						num: 'A6',
						txt: '\u6b63\u54c1\u5361\u5bb4\u0043\u0041\u0059\u0045\u004e\u004e\u0045\u5f37\u6548\u5973\u6027\u50ac\u60c5\u53e3\u670d\u6db2\u0020\u589e\u5f37\u5973\u6027\u6027\u617e\u671b\u63d0\u5347\u9ad8\u6f6e',
						img: '/static/gg/cqy2.jpg',
					}, {
						name: '\u65e5\u672c\u7cbe\u534e\u7d20',
						num: 'A7',
						txt: '\u65e5\u672c\u7cbe\u83ef\u7d20\u5973\u6027\u53e3\u670d\u52a9\u60c5\u50ac\u611b\u6625\u85e5\u6c34\u0020\u6fc0\u767c\u6027\u611b\u6e34\u671b\u0020\u6539\u5584\u6027\u51b7\u611f\u0020\u0038\u96bb\u002f\u76d2',
						img: '/static/gg/cqy3.jpg',
					},
					{
						name: '\u5973\u5b69\u7375\u4eba',
						num: 'A8',
						txt: '\u65b0\u54c1\u65e5\u672c\u539f\u88dd\u9032\u53e3\u5973\u5b69\u7375\u4eba\u0020\u611b\u3092\u5c04\u6b62\u3081\u308b\u9b45\u60d1\u0020\u9ad8\u6fc3\u7e2e\u5f37\u6548\u53e3\u670d\u50ac\u60c5\u6deb\u8569\u6625\u85e5\u0020\u0031\u0035\u006d\u006c\u002f\u96bb',
						img: '/static/gg/cqy4.jpg',
					},
					{
						name: '\u91d1\u82cd\u8747',
						num: 'A9',
						txt: '\u65b0\u91d1\u84bc\u8805\u8ff7\u60c5\u6db2\u002d\u5973\u6027\u53e3\u670d\u6539\u5584\u6027\u51b7\u611f\u63d0\u5347\u9ad8\u6f6e\u9ad4\u9a57\u0020\u0031\u0030\u006d\u006c\u002f\u76d2',
						img: '/static/gg/cqy5.jpg',
					},
				],
				yhfkList_a: [],
				yhfkList: [{
						gk: 'ok****ef',
						txt: '\u66fe\u7ecf\u7684\u5973\u795e\uff0c\u8fd8\u4e0d\u662f\u8981\u5728\u6211\u80ef\u4e0b',
						img: '/static/gg/yhfk1.jpg',
					},
					{
						gk: 'ac****dt',
						txt: '\u5927\u5b66\u7f8e\u5973\u6559\u5e08\uff0c\u6709\u6587\u5316\u8fd8\u662f\u7167\u6837\u62ff\u4e0b\uff0c\u6c14\u8d28\u8fd9\u65b9\u9762\u6ca1\u7684\u8bf4',
						img: '/static/gg/yhfk2.jpg',
					},
					{
						gk: 'go****we',
						txt: '\u6548\u679c\u5f88\u597d\u0020\u53ef\u4ee5\u64cd\u8349\u5230\u6211\u68a6\u5bd0\u4ee5\u6c42\u7684\u5973\u795e\uff0c\u7ec8\u4e8e\u4e0a\u624b\u4e86',
						img: '/static/gg/yhfk3.jpg',
					},
					{
						gk: 'wq****ui',
						txt: '\u4f53\u9a8c\u5230\u4e86\u66f4\u5f3a\u70c8\u7684\u6027\u6109\u60a6\u800c\u4e14\u89c1\u6548\u4e5f\u975e\u5e38\u7684\u5feb\uff0c\u5b9e\u5728\u6cf0\u5e93\u62c9\uff0c\u8fd8\u65e0\u526f\u4f5c\u7528\uff01\u9192\u6765\u8fd8\u95ee\u6211\u6765\u7684\u5462\uff01',
						img: '/static/gg/yhfk4.jpg',
					},
				],
				ggTitle_a: [],
				ggTitle: [{
					img: '/static/gg/hsmy.png',
				}, {
					img: '/static/gg/cqy.png',
				}, {
					img: '/static/gg/ys.png',
				}, {
					img: '/static/gg/yhfk.png',
				}],
				dhList: [],
				wlShow: false,
				isSy: false, //是否在首页
				wdclList: [],
				nums: '',
				videoListShow: [],
				novelAdList: [],
				novelList: [{
					novelList: []
				}],
				comicList: [{
					list: []
				}],
				zpmTcShow: false,
				isClose: true,
			}
		},
		onLoad() {
			this.isSy = true
			this.isLoad = true
			this.getproducts(129)
			this.getproducts(137)
			this.getproducts(138)
			this.getproducts(131)
			this.main()
			this.getKeywords()
		},
		onReady() {
			if (process.env.UNI_PLATFORM === 'h5') {
				history.pushState(null, null, location.href);
				window.addEventListener("popstate", (event) => {
					// 如果是程序触发的返回，不执行拦截逻辑
					if (getApp().globalData.isProgrammaticBack) {
						getApp().globalData.isProgrammaticBack = false; // 重置标记
						return;
					}
					const url = window.location.href;
					const channelCode = new URLSearchParams(url.split('?')[1]).get("channelCode") || 1;
					// 用户手动点击浏览器返回按钮时才执行下面逻辑
					if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
						if (window.location.pathname === '/') {
							if (this.isSy == true) {
								window.location.reload();
							} else {
								this.isSy = true
							}
						} else {
							this.isSy = false
						}

					} else {
						const pages = getCurrentPages();
						console.log(pages, 'pages')
						const currentPage = pages[pages.length - 1];
						if (window.location.pathname === '/') {
							if (this.isSy == true) {
								const list = getApp().globalData.fhList;
								const randomIndex = Math.floor(Math.random() * list.length);
								if (list.length > 0) {
									window.open(list[randomIndex].androidurl);
									// getroiClick(list[randomIndex].id);
									// window.location.reload();
									getroiClick(list[randomIndex].id).then(() => {
										window.location.reload();
									});
								} else {
									window.location.reload();
								}


							} else {
								this.isSy = true
							}
						} else {
							this.isSy = false
						}

						const userCode = Number(localStorage.getItem('userCode'));
						if (userCode === 0) {
							const list = getApp().globalData.dhList;
							const randomIndex = Math.floor(Math.random() * list.length);
							window.open(list[randomIndex].androidurl);
							getroiClick(list[randomIndex].id);
						} else if (userCode === 1) {
							const pages = getCurrentPages();
							const currentPage = pages[pages.length - 1];
							// console.log(currentPage.route,'currentPage.route')
							console.log(window.location.pathname, 'window.location.pathname')
							if (window.location.pathname === '/') {
								if (this.isSy == true) {
									this.getproducts(146)

								} else {
									this.isSy = true
								}
							} else {
								this.isSy = false
							}
						} else if (userCode === 888) {}
					}

				});
			}

		},
		onUnload() {
			if (process.env.UNI_PLATFORM === 'h5') {
				history.pushState(null, null, location.href);
				window.addEventListener("popstate", (event) => {
					// 如果是程序触发的返回，不执行拦截逻辑
					if (getApp().globalData.isProgrammaticBack) {
						getApp().globalData.isProgrammaticBack = false; // 重置标记
						return;
					}
					const url = window.location.href;
					const channelCode = new URLSearchParams(url.split('?')[1]).get("channelCode") || 1;
					// 用户手动点击浏览器返回按钮时才执行下面逻辑
					if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {} else {
						const pages = getCurrentPages();
						const currentPage = pages[pages.length - 1];
						if (window.location.pathname === '/') {
							if (this.isSy == true) {
								const list = getApp().globalData.fhList;
								const randomIndex = Math.floor(Math.random() * list.length);
								window.open(list[randomIndex].androidurl);
								// getroiClick(list[randomIndex].id);
								getroiClick(list[randomIndex].id).then(() => {
									window.location.reload();
								});
							} else {
								this.isSy = true
							}
						} else {
							this.isSy = false
						}

						const userCode = Number(localStorage.getItem('userCode'));
						if (userCode === 0) {
							const list = getApp().globalData.dhList;
							const randomIndex = Math.floor(Math.random() * list.length);
							window.open(list[randomIndex].androidurl);
							getroiClick(list[randomIndex].id);
						} else if (userCode === 1) {
							const pages = getCurrentPages();
							const currentPage = pages[pages.length - 1];
							// console.log(currentPage.route,'currentPage.route')
							console.log(window.location.pathname, 'window.location.pathname')
							if (window.location.pathname === '/') {
								if (this.isSy == true) {
									this.getproducts(146)

								} else {
									this.isSy = true
								}
							} else {
								this.isSy = false
							}
						} else if (userCode === 888) {}
					}

				});
			}
		},
		onShow() {
			this.isClose = getApp().globalData.istjzpmShow
			if (getApp().globalData.isWhice == 5) {
				this.lableList = [{
					title: '精选',
				}]

			}
			if (typeof getApp().$countPageSwitch === 'function') {
				console.log('555')
				getApp().$countPageSwitch();
			}
			if (getWithExpiry('pageSwitchCount') > 4 || getWithExpiry('pageSwitchCount') == 'NaN' || getWithExpiry(
					'pageSwitchCount') == null) {
				setWithExpiry('pageSwitchCount', 0)
				this.popupShowgg = true
			}


			this.isWhice = getApp().globalData.isWhice
			this.nums = Number(localStorage.getItem('userCode'))
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			sessionStorage.setItem('wlShow', false)
			getApp().globalData.pageDepth = 1
			this.ehShow = true
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
			getInstall()



		},
		onHide() {
			this.isSy = false
			this.ehShow = false
		},
		watch: {
			tabIndex(newVal, oldVal) {}
		},
		methods: {
			openPopup() {
				this.zpmTcShow = true
			},
			async getnovelComicData() {
				try {
					const params = {};
					const data = await novelComicData(params);

					if (data.code == 1) {
						if (this.novelAdList.length > 0 && Array.isArray(data.data.novel_list)) {
							const adItem = this.novelAdList[Math.floor(Math.random() * this.novelAdList.length)];
							const insertIndex = Math.min(
								Math.floor(Math.random() * 4) + 1,
								data.data.novel_list.length
							);
							data.data.novel_list.splice(insertIndex, 0, {
								...adItem,
								type: 'ad'
							});
						}

						if (this.novelAdList.length > 0 && Array.isArray(data.data.commic_list)) {
						  // 随机选一个广告
						  const adItem = this.novelAdList[Math.floor(Math.random() * this.novelAdList.length)];
						  // 随机插入位置（1~4之间，且不超过数组长度）
						  const insertIndex = Math.min(
						    Math.floor(Math.random() * 4) + 1,
						    data.data.commic_list.length
						  );
						  // 插入广告
						  data.data.commic_list.splice(insertIndex, 0, {
						    ...adItem,
						    type: 'ad'
						  });
						}

						this.comicList.list = data.data.commic_list
						this.novelList.novelList = data.data.novel_list
						console.log(this.comicList.list, this.novelList.novelList, '545555444444444444422222222222')
					}
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			closeFloat() {
				this.floatShow = false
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
			goTop() {
				this.toView = ''; // 先清空
				this.$nextTick(() => {
					this.toView = 'name'; // 再赋值，触发滚动
				});
			},
			onPageChange(newPage) {
				this.page = Number(newPage);
				this.moreListMap = []
				this.goTop()
				this.getmoreVideo(this.tabId)
			},
			goHsmy(id) {
				if (id) {
					this.toView = id; // 设置目标元素的 id
				} else {
					window.open(this.cyUrl[0].androidurl)
					getroiClick(this.cyUrl[0].id)
				}
			},
			closegg() {
				this.popupShowgg = false
			},
			async main() {
				// 首页
				try {
					await Promise.all([
						// this.getproducts(14),
						this.getproducts(133),
						this.getvideoList()
					]);
					this.videoList.forEach((item, index) => {
						// 插入 videoList 中的广告
						if (this.syList.length > 0) {
							const adItem = this.syList[index % this.syList.length];
							if (Array.isArray(item.videoList)) {
								const insertIndex = Math.min(
									Math.floor(Math.random() * 6) + 1,
									item.videoList.length
								);
								item.videoList.splice(insertIndex, 0, {
									...adItem,
									type: 'ad'
								});
							}
						}
						// if (this.hfList.length > 0) {
						// 	// 添加 hfList 广告（同级字段）
						// 	const hfAdItem = this.hfList[index % this.hfList.length];
						// 	item.hfList = {
						// 		...hfAdItem,
						// 		type: 'hfAd'
						// 	};
						// }
					});
					this.videoListShow = this.videoList
					this.isLoad = false
				} catch (error) {
					console.error('出错了:', error);
				}
			},

			// 跳转
			goUrl(url, id) {
				// this.goClick(id)
				window.open(url)
				getroiClick(id)
			},
			//记录点击
			async goClick(id) {
				const urlParams = new URLSearchParams(window.location.search)
				const raw = urlParams.get('channelCode') // ← 改成和链接一致
				const channelCode = raw ? raw.replace(/\.html$/, '') : '1'
				const subid = raw ? raw.split('.')[0] : '1';
				const inner = CryptoJS.SHA1('rinimei' + channelCode + "download" + id).toString()
				const outer = CryptoJS.SHA1('rinimei' + inner).toString()
				try {
					let params = {
						ua: navigator.userAgent,
						channel: channelCode,
						width: window.innerWidth,
						height: window.innerHeight,
						linkId: channelCode,
						sign: outer,
						type: 'download',
						id: id,
						c: window.innerWidth + '*' + window.innerHeight,
					}
					const data = await clickRecord(params);
				} catch (error) {}
			},
			async handleLazyLoad(enpic, index) {
				if (typeof enpic !== 'string') return;

				// 跳过旧任务
				if (this.activeDecryptTaskId !== this.activeDecryptTaskId) return;

				// 跳过已解密
				if (this.decryptedCache?.[enpic]) return;

				try {
					// 记录开始时间
					const start = performance.now();

					const {
						url
					} = await decryptImage(enpic);

					// 记录结束时间
					const end = performance.now();
					const duration = end - start;

					this.$set(this.decryptedCache, enpic, {
						url
					});

					const item = this.moreList?.[index];
					if (item && !item.imgs) item.imgs = url;
				} catch (err) {
					console.warn('懒加载解密失败:', err);
				}
			},


			// 收藏
			async goCollect(id, index) {
				if (this.moreListMap[this.tabId][index].is_collect == 0) {
					this.moreListMap[this.tabId][index].is_collect = 1
				} else {
					this.moreListMap[this.tabId][index].is_collect = 0
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						vid: id,
					};
					const data = await addCollect(params);

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			async getKeywords() {
				try {
					const params = {};
					const data = await keywords(params);
					this.keyList = data.data
					if (data.code == 401) {
						fetchPublicData()
					}
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 选择tab
			chooseNava() {
				this.moreListMap = []
				this.tabIndex = index
				this.page = 1
				this.pageShow = index
				this.scrollToTop()

				if (index == 0) {
					this.tabId = 888
				} else {
					this.tabId = item.cid
				}
				if (item.cid > 999) {
					if (item.cid == 1002) {
						this.goCyList()
					}
					return
				}

				this.last_page = 100
				if (index == 0) {

				} else if (item.cid == 4) {
					// 黑料吃瓜
					this.getCgList()
					this.isLoad = true
				} else if (item.cid !== 4 && index !== 0) {
					this.getmoreVideo(item.cid)
					this.isLoad = true
				}
				console.log(this.tabId, this.tabIndex, '66667')
			},
			chooseNav(item, index, cid) {

				this.moreListMap = []
				this.tabIndex = index
				this.page = 1
				this.pageShow = index
				this.scrollToTop()

				if (index == 0) {
					this.tabId = 888
				} else {
					this.tabId = item.cid
				}
				if (item.cid > 999) {
					if (item.cid == 1002) {
						this.goCyList()
					}
					return
				}

				this.last_page = 100
				if (index == 0) {

				} else if (item.cid == 4) {
					// 黑料吃瓜
					this.getCgList()
					this.isLoad = true
				} else if (item.cid !== 4 && index !== 0) {
					this.getmoreVideo(item.cid)
					this.isLoad = true
				}
				console.log(this.tabId, this.tabIndex, '6666')
			},
			getValidChannelCode() {
				const params = new URLSearchParams(window.location.search)
				let code = params.get('channelCode')

				if (!code || code === 'null') {
					code = sessionStorage.getItem('channelCode') || '1'
				}

				sessionStorage.setItem('channelCode', code)
				return code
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
						} else {
							this.type = 4
							this.popupShow = uni.getStorageSync('isShow')
						}

					} else if (val == 129) {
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

					} else if (val == 133) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.syList = data.data.list
						// for (const itema of this.syList) {
						// 	try {
						// 		const {
						// 			url
						// 		} = await decryptImage(itema.imgs);
						// 		itema.imgs = url; // 更新图片 URL

						// 	} catch (decryptError) {
						// 		console.error("图片解密失败:", decryptError);
						// 	}
						// }
						// this.getvideoList()
					} else if (val == 137) {
						this.cyUrl = data.data.list
					} else if (val == 138) {
						if (data.data.list.length > 0) {
							this.dhList = data.data.list
						}
					} else if (val == 146) {
						const list = data.data.list
						const randomIndex = Math.floor(Math.random() * list.length);
						window.location.href = list[randomIndex].androidurl
						getroiClick(list[randomIndex].id);
						// 用户策略0
						// this.wdclList = data.data.list
					} else if (val == 131) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.novelAdList = data.data.list
						for (const itema of this.novelAdList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
						this.getnovelComicData()
					}

				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			goVideo(id) {
				govideoDetial(id)
				// window.open('/pages/index/video?id=' + id, '_blank');
				// uni.navigateTo({
				// 	url: '/pages/index/video?id=' + id
				// });
			},
			// 关闭
			closePop() {
				this.popupShow = false
				uni.setStorageSync('isShow', false);
				if (this.type == 5) {
					if (this.ggImg.length > 0) {
						if (this.ggIndex + 1 < this.ggImg.length) {
							this.ggIndex++
							this.type = 5
							this.popupShow = true
						} else {
							this.type = 4
							this.popupShow = true
						}
					}
				} else {
					this.popupShow = false
				}
				// else if(this.type == 4){
				// 	this.type = 6
				// 	this.popupShow = true
				// }
			},
			onReachBottom() {
				if (this.tabId > 999) {
					this.isLoad = false
					return
				}
				let scrollTimer = null;

				if (this.pageShow != 0) {
					if (this.page < this.last_page || this.page == this.last_page) {
						if (this.tabId == 4) {
							this.isLoad = true
							this.page++
							this.getCgList()
						} else {

						}

					}

				}
			},
			// 回到顶部
			scrollToTop() {
				// const el = document.getElementById('top');
				// if (el) {
				// 	el.scrollIntoView({
				// 		behavior: 'smooth'
				// 	}); // 平滑滚动到元素位置 
				// 	}
				// 	console.log('huidao dingbu ')
				// 获取屏幕宽度（px） 
				const screenWidth = uni.getSystemInfoSync().windowWidth;
				// 1rpx = 屏幕宽度 / 750 px 
				const pxPerRpx = screenWidth / 750; // 180rpx 转换成 px 
				const targetPx = 0 * pxPerRpx;
				uni.pageScrollTo({
					scrollTop: targetPx,
					duration: 300
					// 平滑滚动时间，单位 ms 
				});

			},
			receiveMessage(data) {
				this.page = 1
				this.pageShow = data.index
				this.tabId = data.cid
				this.scrollToTop()
				this.last_page = 100
				if (data.index == 0) {

				} else if (data.cid == 4) {
					// 黑料吃瓜
					this.getCgList()
					this.isLoad = true
				} else if (data.cid !== 4 && data.index !== 0) {
					this.getmoreVideo(data.cid)
					this.isLoad = true
				}
			},
			// 长视频首页
			async getvideoList() {
				try {
					const params = {};
					const data = await videoList(params);
					if (data.code == 1) {
						for (const item of data.data.video) {
							item.videoList = JSON.parse(item.videoList)
						}
						this.videoList = data.data.video
						this.lableList.push(...data.data.cate)
						this.list1 = this.lableList.map(item => ({
							name: item.title,
							cid: item.id,
							...(item.id >= 999 ? {
								badge: {
									isDot: true
								}
							} : {})
						}));

					} else if (data.code == 401) {
						fetchPublicData()
					}


				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},


			// 查看更多
			async getmoreVideo(cid) {
				if (cid > 999) {
					this.isLoad = false
					return
				}
				// 取消上一个请求（如果存在）
				if (this.videoRequestController) {
					this.videoRequestController.abort();
				}
				// 创建新的控制器
				this.videoRequestController = new AbortController();
				const signal = this.videoRequestController.signal;
				// 创建新的解密任务 ID（用于标记当前请求）
				this.activeDecryptTaskId = Date.now();
				const currentTaskId = this.activeDecryptTaskId;
				uni.showLoading({
					title: '加载中...'
				});
				try {
					const params = {
						cid: cid,
						page: this.page,
						limit: 30,
						signal
					};

					const data = await moreVideo(params);
					if (data.code === 1) {
						this.isLoad = false
						this.last_page = data.data.videoList.last_page;
						console.log(data.data.videoList.data, 'data.data.videoList.data')
						this.moreListMap = data.data.videoList.data
						const adList = this.adList;
						const videoList = this.moreListMap
						const result = [];

						// 每 10 条插入一个广告
						for (let i = 0; i < videoList.length; i++) {
							result.push(videoList[i]);
							if ((i + 1) % 8 === 0 && adList.length > 0) {
								const adIndex = Math.floor(Math.random() * adList.length); // ✅ 随机选择广告
								const adItem = {
									...adList[adIndex],
									type: 'ad'
								};
								result.push(adItem);
							}
						}
						const newList = result;
						this.moreListMap = newList;
						uni.hideLoading();
						try {
							// 过滤掉不需要解密的项
							const tasks = this.moreListMap.map(async (item) => {
								if (item.type === 'ad' || item.type === 'hfAd') {
									return item; // 广告直接返回，不处理
								}
								try {
									const result = await decryptImage(item.enpic);
									item.imgs = result.url || result;
								} catch (e) {
									console.error("图片解密失败:", e);
								}
								return item;
							});

							// 并行执行所有解密任务
							await Promise.all(tasks);
						} catch (err) {
							console.error("批量解密出错:", err);
						}
					} else if (data.code === 401) {
						uni.hideLoading();
						fetchPublicData();
					}

				} catch (error) {
					if (error.name === 'AbortError') {
						console.warn('视频请求被取消:', cid);
					} else {
						console.error('获取首页长视频失败:', error);
					}
					uni.hideLoading();
				} finally {
					uni.hideLoading();
					this.isLoad = false;
				}
			},




			// 吃瓜列表
			async getCgList() {
				try {
					const params = {
						page: this.page,
					};
					const data = await chiguaList(params);
					if (data.code == 1) {

						const hfList = this.hfList;
						const originalList = data.data.data;
						const result = [];

						for (let i = 0; i < originalList.length; i++) {
							result.push(originalList[i]);

							// 每 5 条插入一个广告
							if ((i + 1) % 10 === 0 && hfList.length > 0) {
								const adIndex = Math.floor(i / 10) % hfList.length;
								const hfAdItem = {
									...hfList[adIndex],
									type: 'hfAd'
								};
								result.push(hfAdItem);
							}
						}

						data.data.data = result;

						this.cgList = data.data.data


						this.last_page = data.data.last_page
					} else if (data.code == 401) {
						fetchPublicData()
					}
					this.isLoad = false

				} catch (error) {
					console.error('获取首页长视频失败:', error);
				}
			},
			// 查看更多
			getMore(val) {
				this.page = 1
				this.pageShow = val.indexVal + 1
				this.tabId = val.id
				this.tabIndex = val.indexVal + 1
				this.getmoreVideo(val.id)

			},
			getMoreNovel(val) {
				// if (this.val == 0) {
				// 	this.getNovelVideo(this.tabId)
				// } else {
				// 	this.getmoreVideo(this.tabId)
				// }
				uni.switchTab({
					url: '/pages/xsmhPage/index'
				});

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

	.found {
		margin: 64rpx 0;
		width: 100%;
		height: 80rpx;
		color: #FFFFFF;
		background: #FC2067;
	}

	.navBox {
		width: 100%;
		overflow: scroll;
		gap: 32rpx;
		font-family: PingFang SC;
		font-weight: 400;
		white-space: nowrap;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;
		position: fixed;
		top: 0rpx;
		z-index: 999;
		background-color: $color-bg;

		.five {
			:deep(.u-tabs__wrapper__nav__line) {
				background: linear-gradient(90deg, #BBE000, #02C072) !important;
			}
		}

		:deep(.u-tabs__wrapper__nav__item) {
			padding: 0 12rpx !important;
			height: 60rpx !important;
		}

		.btn {
			line-height: 64rpx;
		}

		.navName {
			display: inline-block;
			font-size: 32rpx;
			color: #AAAAAA;
			margin-right: 24rpx;
		}

		.navName_active {
			display: inline-block;
			font-size: 32rpx;
			color: #FC2067;
			margin-right: 24rpx;
		}

		.name_hr {
			width: 48rpx;
			height: 6rpx;
			border-radius: 4rpx;
			margin-top: 8rpx;
		}
	}

	.list_b_img {
		display: block;
		border-radius: 8rpx;
		width: auto !important;
		height: 180rpx;
		object-fit: cover;
	}

	.list_b_img ::v-deep img {
		aspect-ratio: 109 / 156 !important;
		object-fit: cover !important;
	}

	.list_b_img ::v-deep .u-lazy-item {
		aspect-ratio: 109 / 156 !important;
		object-fit: cover !important;
	}


	.list_b {


		.list_s_imgBox {
			aspect-ratio: 170 / 93;
		}

		.list_b_imgbl {
			aspect-ratio: 170 / 243;
		}

		.list_b3_imgbl {
			aspect-ratio: 109 / 156;
		}

		.list_b_imgBox {
			width: 100%;
			height: 180rpx;
			/* ✅ 必须设置高度 */
			border-radius: 8rpx;
			overflow: hidden;
			aspect-ratio: 64 / 35;
			/* ✅ 防止图片溢出 */
			position: relative;
			// aspect-ratio: 170 / 93 !important;

			.list_b_img {
				display: block;
				border-radius: 8rpx;
				width: auto !important;
				height: 180rpx;
				object-fit: cover;
				// height: 100% !important;
				// width: 100% !important;
			}

			.list_b_img ::v-deep img {
				// width: 100% !important;
				// height:180rpx !important;
				aspect-ratio: 109 / 156 !important;
				object-fit: cover !important;
			}

			.list_b_img ::v-deep .u-lazy-item {
				// width: 100% !important;
				aspect-ratio: 109 / 156 !important;
				// height: 180rpx !important;
				object-fit: cover !important;
			}



			.list_b_imgVip {
				border-radius: 8rpx 0 0 0;
				position: absolute;
				top: 0;
				left: 0;
				width: 84rpx;
				height: 44rpx;
			}

			.list_b_likeBtn {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 8rpx;
				right: 8rpx;
			}

			.list_b_watchBox {
				width: calc(100% - 40rpx);
				background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%);
				padding: 8rpx 20rpx;
				position: absolute;
				bottom: 0;
				left: 0;

				.list_b_watch {
					background: #00000080;
					color: $video-time;
					padding: 0 16rpx;
					height: 42rpx;
					border-radius: 24rpx;
					font-size: 24rpx;

					.eye {
						margin-right: 4rpx;
					}

				}

				.list_b_time {
					color: $video-time;
					font-size: 24rpx;
				}
			}

		}

		.list_b_txtBox {
			.list_b_name {
				white-space: nowrap;
				/* 不换行 */
				overflow: hidden;
				/* 超出隐藏 */
				text-overflow: ellipsis;
				width: 100%;
				color: $video-fontColor;
				font-size: 24rpx;
				// line-height: 34rpx;
			}

			.list_b_txt {
				font-size: 22rpx;
				color: $video-fontColor !important;
				// line-height: 30rpx;
				display: inline-block;
				margin-right: 8rpx;
			}
		}
	}

	.list_b_txtBox {
		.list_b_name {
			white-space: nowrap;
			/* 不换行 */
			overflow: hidden;
			/* 超出隐藏 */
			text-overflow: ellipsis;
			width: 100%;
			color: $video-fontColor;
			font-size: 24rpx;
			// line-height: 34rpx;
		}

		.list_b_txt {
			font-size: 22rpx;
			color: #999999 !important;
			// line-height: 30rpx;
			display: inline-block;
			margin-right: 8rpx;
		}
	}

	.noMessage {
		text-align: center;
		color: #333;
		font-size: 24rpx;
	}
</style>