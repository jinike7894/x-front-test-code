<template>
	<view class="page">
		<scroll-view :scroll-y="true" :scroll-top="scrollTop" :scroll-into-view="toView" style="height: 100vh;"
			@scrolltolower="onReachBottom">
			<headerPage :type="2"></headerPage>
			<topgg :margin='1'></topgg>
			<view class="flex_justifycenter navBox">
				<view
					:class="xsmhIndex==0?'navName_active gird5_name text_600 font_FC2067 text_center ':'navName text_center gird5_name text_400'"
					@click="chooseXsmh(0)">
					<view class="flex_column">
						<span>小说</span>
						<view class="name_hr bg_color" v-if="xsmhIndex==0"></view>
					</view>
			
				</view>
				<view
					:class="xsmhIndex==1?'navName_active gird5_name text_600 font_FC2067 text_center ':'navName text_center gird5_name text_400'"
					@click="chooseXsmh(1)">
					<view class="flex_column">
						<span>漫画</span>
						<view class="name_hr bg_color" v-if="xsmhIndex==1"></view>
					</view>
			
				</view>
			</view>
			<view class="gird5 page_zy" style="margin-top: 20rpx;">
				<view class="btn"
					:class="ggIndex==indexb?'choooseBtn  gird5_name text_600 font_allfff flex_justifycenter ':' flex_justifycenter  fontColor   gird5_name text_400'"
					@click="chooseNav(indexb,item.id)" v-for="(item,indexb) in lableList" :key="indexb">
					{{item.title}}
				</view>
			</view>
			<view v-if="isShow==0">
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
				<view v-if="pageShow==0 && this.tabId < 1000">
					<view v-for="(item,index) in videoList" :key="index">
						<!-- index==1 为1行3个-->
						<novelList v-if="index==1" :gird3Show="true" :moreShow="true" :titleShow="true"
							:title="item.title" :hfList='item.hfList' :list="item" @sendId="getMore" :indexVal="index"
							:isLable='1'>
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
			<view v-else>
				<view v-if="this.tabId==1000">
					<ggList :type="1" :title="tcjyTitle"></ggList>
				</view>

				<view v-if="this.tabId==1001">
					<ggList :type="0" :title="\u5728\u7ebf\u76f4\u64ad"></ggList>
				</view>
				<view v-if="this.tabId==1002">
					<ggList :type="2" :title="cyscTitle"></ggList>
				</view>
				<!-- 首页 -->
				<view v-if="pageShow==0">
					<view v-for="(item,index) in videoList" :key="index">
						<!-- index==1 为1行3个-->
						<comicList v-if="index==1" :gird3Show="true" :moreShow="true" :titleShow="true"
							:title="item.title" :list="item" :hfList='item.hfList' @sendId="getMore" :indexVal="index"
							:isLable='1'>
						</comicList>
						<comicList v-else :bigShow="true" :moreShow="true" :titleShow="true" :title="item.title"
							:list="item" :indexVal="index" @sendId="getMore" :isLable='1'>
						</comicList>
					</view>
				</view>
				<view v-else>
					<comicList v-if="pageShow !== 0" :key="tabId" :isMore="true" :isLable='1' :bigShow="true"
						:list="moreList" :indexVal="pageShow">
					</comicList>
				</view>
			</view>
			<bottomVue></bottomVue>
		</scroll-view>
		<popupGg :imgshow="popupShowgg" :key="popupShowgg" :type="5" @closePopupgg="closegg()"></popupGg>
		<easyHover :circle="true" v-if="ehShow" />
		<!-- <qdyPage></qdyPage> -->
		<popup :imgshow="wlShow" :key="wlShow" :type="val" @closePopup="closePops()"></popup>
		<!-- <zqyxList v-if="floatShow" @closeFloat="closeFloat"></zqyxList> -->
		<xzZj :close="isClose" v-if="isClose" @openPopup="openPopup"></xzZj>
		<popup :imgshow="zpmTcShow" :key="zpmTcShow" :type="10" @closePopup="closePops()"></popup>
	</view>
</template>

<script>
	import xzZj from '@/component/xzZj.vue'
	import topgg from '../../component/topgg.vue';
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
			bottomVue,
			topgg,
			xzZj
		},
		data() {
			return {
				tjzmColor: '#FC2067',
				sqBtn: '#FC2067',
				floatShow: false,
				ggIndex: 0,
				toView: '', // 控制滚动到哪个元素
				tcjyTitle: '\u540c\u57ce\u4ea4\u53cb',
				cyscTitle: '\u6625\u836f\u5546\u57ce',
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
				// 小说漫画
				xsmhIndex: 0,
				zpmTcShow: false,
				isClose:true,
			}
		},
		onLoad() {
			this.getproducts(131)
			// this.getproducts(14)
			this.getKeywords()
			this.lableList = [{
				title: '首页',
			}]
		},
		onShow() {
			this.isClose=getApp().globalData.istjzpmShow
			const tabId=getApp().globalData.xsmhTab
			this.lableList = [{
				title: '首页',
			}]
			this.chooseXsmh(tabId)
			
			if (getApp().globalData.isWhice == 5) {
				this.sqBtn = '#00FFFC'
				this.tjzmColor = '#39EF7F'
				this.isWhice = 5
			}
			getApp().$countPageSwitch();
			if (getWithExpiry('pageSwitchCount') > 4) {
				setWithExpiry('pageSwitchCount', 0)
				this.popupShowgg = true
			}
			this.floatShow = JSON.parse(sessionStorage.getItem('floatShow'))
			this.wlShow = JSON.parse(sessionStorage.getItem('wlShow'));
			this.ehShow = true
			if (sessionStorage.getItem('pageSwitchCount') > 4) {
				sessionStorage.setItem('pageSwitchCount', 0);
				this.popupShowgg = true
			}
			getInstall()
		},
		onHide() {
			this.ehShow = false
		},
		methods: {
			openPopup() {
				this.zpmTcShow = true
			},
			chooseNav(index, cid) {
				this.ggIndex = index
				this.receiveMessage(index,cid)
			},
			chooseXsmh(index) {
				this.xsmhIndex = index
				this.receiveSxmh(index)
			},
			closeFloat() {
				this.floatShow = false
			},
			// 关闭
			closePops() {
				this.wlShow = false
				this.zpmTcShow = false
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
			receiveMessage(index,cid) {
				this.page = 1
				this.pageShow = index
				this.tabId = cid
				this.scrollToTop()
				if (cid > 999) {
					if (cid == 1002) {
						this.goCyList()
					}
					return
				}
				if (index == 0) {
					return
				}
				if (this.isShow == 0) {
					if (this.moreListMap[this.tabId]) {
						this.pageShow = 1
						return
					}
					this.getNovelVideo(cid)
				} else {
					if (this.morecomic[this.tabId]) {
						this.pageShow = 1
						return
					}
					this.getmoreVideo(cid)
				}
			},
			receiveSxmh(data) {
				this.lableList = [{
					title: '首页',
				}]
				this.tabId = 0
				// this.tabIndex = 0
				this.isShow = data
				this.pageShow = 0
				if (this.isShow == 0) {
					this.getnovelList()

				} else {
					this.getcomicIndex()
				}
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
						if(getApp().globalData.xsmhId==0){
							this.ggIndex = 0
						}else{
							const index = this.lableList.findIndex(item => item.id === getApp().globalData.xsmhId);
							this.ggIndex = index
							this.chooseNav(index,getApp().globalData.xsmhId)
							getApp().globalData.xsmhId=0
						}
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
						this.lableList.push(...data.data.cate)
						if(getApp().globalData.xsmhId==0){
							this.ggIndex = 0
						}else{
							const index = this.lableList.findIndex(item => item.id === getApp().globalData.xsmhId);
							this.ggIndex = index
							this.chooseNav(index,getApp().globalData.xsmhId)
							getApp().globalData.xsmhId=0
							
						}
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
	.navBox {
		width: 100% !important;
		overflow: scroll;
		gap: 32rpx;
		font-family: PingFang SC;
		font-weight: 400;
		white-space: nowrap;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;

		.btn {
			line-height: 64rpx;
		}

		.navName {
			display: inline-block;
			font-size: 26rpx;
			color: #AAAAAA;
			margin-right: 24rpx;
		}

		.navName_active {
			display: inline-block;
			font-size: 26rpx;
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

	.gird5_name {
		height: 64rpx;
		border-radius: 10rpx;
		font-size: 24rpx;
	}

	.btn {
		height: 64rpx;
		border-radius: 10rpx;
		font-size: 24rpx;
	}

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