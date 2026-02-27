import request from './http.js';

// 不需要 Token 的接口
// login接口
export const login = (params) => {
	return request({
		url: '/api/ai/register',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// ----------------------长片开始----------------------------
// 获取长片
export const videoList = (params) => {
	return request({
		url: '/api/video/index',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 查看更多
export const moreVideo = (params) => {
	const {
		signal,
		...restParams
	} = params;
	return request({
		url: '/api/video/videoByCid',
		method: 'GET',
		data: restParams,
		needToken: false, // 不需要 Token
		signal
	});
};
// 获取视频详情
export const avDetail = (params) => {
	return request({
		url: '/api/video/detail',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 换一批
export const loadNewBatch = (params) => {
	return request({
		url: '/api/video/loadNewBatch',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 收藏
export const addCollect = (params) => {
	return request({
		url: '/api/video/addCollect',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};

// ----------------------长片结束 搜索开始----------------------------
// 获取搜索页面标签
export const tagList = (params) => {
	return request({
		url: '/api/video/tagList',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 搜索长视频
export const longVideoSearch = (params) => {
	return request({
		url: '/api/video/longVideoSearch',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 搜索小说
export const novelSearch = (params) => {
	return request({
		url: '/api/video/novelSearch',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 搜索漫画
export const comicSearch = (params) => {
	return request({
		url: '/api/video/comicSearch',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};

// 搜索女友
export const actressSearch = (params) => {
	return request({
		url: '/api/video/actressSearch',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};

// ----------------------搜索结束 短片开始----------------------------
export const shortVideo = (params) => {
	return request({
		url: '/api/video/index_short',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// ---------------------- 短片结束 漫画开始----------------------------
// 漫画首页
export const comicIndex = (params) => {
	return request({
		url: '/api/video/comicIndex',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 漫画详情
export const comicDetail = (params) => {
	return request({
		url: '/api/video/comicDetail',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 漫画收藏
export const addComicCollect = (params) => {
	return request({
		url: '/api/video/addComicCollect',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 查看更多漫画
export const comicByCid = (params) => {
	return request({
		url: '/api/video/comicByCid',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 按章节获取漫画内容
export const comicChapterContent = (params) => {
	return request({
		url: '/api/video/comicChapterContent',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 获取章节目录
export const comicChapter = (params) => {
	return request({
		url: '/api/video/comicChapter',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 换一批
export const comicLoadNewBatch = (params) => {
	return request({
		url: '/api/video/comicLoadNewBatch',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};

// ---------------------- 漫画结束 小说开始----------------------------
// 小说首页
export const novelIndex = (params) => {
	return request({
		url: '/api/video/novelIndex',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 小说查看更多
export const novelByCid = (params) => {
	return request({
		url: '/api/video/novelByCid',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 小说换一批
export const novelLoadNewBatch = (params) => {
	return request({
		url: '/api/video/novelLoadNewBatch',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 获取小说详情
export const novelDetail = (params) => {
	return request({
		url: '/api/video/novelDetail',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 获取小说章节内容
export const novelContent = (params) => {
	return request({
		url: '/api/video/novelContent',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 获取所有小说章节
export const novelChapter = (params) => {
	return request({
		url: '/api/video/novelChapter',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 收藏小说
export const addNovelCollect = (params) => {
	return request({
		url: '/api/video/addNovelCollect',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};


// ---------------------- 小说结束 发现开始----------------------------
// 发现专题
export const zoneList = (params) => {
	return request({
		url: '/api/video/zoneList',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 发现获取女友列表
export const actressList = (params) => {
	return request({
		url: '/api/video/actressList',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 收藏女优
export const addActressCollect = (params) => {
	return request({
		url: '/api/video/addActressCollect',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 取消收藏女优
export const delActressCollect = (params) => {
	return request({
		url: '/api/video/delActressCollect',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 发现长片列表 
export const longCateList = (params) => {
	return request({
		url: '/api/video/longCateList',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 发现短片列表
export const shortCateList = (params) => {
	return request({
		url: '/api/video/shortCateList',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 发现专题二级页
export const zoneVideoList = (params) => {
	return request({
		url: '/api/video/zoneVideoList',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 发现视频二级页
export const videoFilter = (params) => {
	return request({
		url: '/api/video/filter',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 发现自制列表
export const video_media = (params) => {
	return request({
		url: '/api/video_media',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 发现自制二级页列表
export const mediaList = (params) => {
	return request({
		url: '/api/video_media/videos',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};



// ---------------------- 发现结束 我的开始----------------------------
// 个人信息
export const userInfo = (params) => {
	return request({
		url: '/api/ai/userInfo',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 收藏
export const favoriteRecord = (params) => {
	return request({
		url: '/api/Userdata/favoriteRecord',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 浏览记录
export const watchRecord = (params) => {
	return request({
		url: '/api/Userdata/watchRecord',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 删除浏览记录 
export const deleteWatchRecord = (params) => {
	return request({
		url: '/api/Userdata/deleteWatchRecord',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// ---------------------- 我的结束 女友开始----------------------------
// 女友
export const actressVideoList = (params) => {
	return request({
		url: '/api/video/actressVideoList',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// ---------------------- 女友结束 登录开始----------------------------
// 登录
export const dlLogin = (params) => {
	return request({
		url: '/api/ai/login',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};

//报错
export const reports = (params) => {
	return request({
		url: '/api/video/reports',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
//反馈
export const feedback = (params) => {
	return request({
		url: '/api/video/feedback',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
//永久域名
export const address = (params) => {
	return request({
		url: '/api/site/address',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};
//联系客服
export const customerService = (params) => {
	return request({
		url: '/api/ai/customerService',
		method: 'GET',
		data: params,
		needToken: false, // 不需要 Token
	});
};

//注册
export const updateUser = (params) => {
	return request({
		url: '/api/ai/updateUser',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 验证码
export const sendEmailCode = (params) => {
	return request({
		url: '/api/Userdata/sendEmailCode',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
// 修改密码
export const updatePasswd = (params) => {
	return request({
		url: '/api/Userdata/resetPassword',
		method: 'POST',
		data: params,
		needToken: false, // 不需要 Token
	});
};
//九宫格
export const products = (params) => {
	return request({
		url: '/api/getdata/gettypeproducts',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//记录点击
export const clickRecord = (params) => {
	return request({
		url: '/api/data/tongji',
		method: 'POST',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//渠道号
export const channelCodes = (params) => {
	return request({
		url: '/api/data/channelCodes',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//安装
export const install = (params) => {
	return request({
		url: `/api/data/install?channelCode=${params.channel}`,
		method: 'POST',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//站点信息
export const info = (params) => {
	return request({
		url: '/api/data/info',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//标签视频
export const tagVideoList = (params) => {
	return request({
		url: '/api/video/tagVideoList',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};

//吃瓜
export const chiguaList = (params) => {
	return request({
		url: '/api/chigua/list',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//吃瓜详情
export const cgdetail = (params) => {
	return request({
		url: '/api/chigua/detail',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
// 获取热门搜索
export const keywords = (params) => {
	return request({
		url: '/api/search/hot-keywords',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};

//吃瓜详情
export const tagChiguaList = (params) => {
	return request({
		url: '/api/chigua/tagChiguaList',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
// 归因表
export const newH5UserLog = (params) => {
	return request({
		url: `/api/roi/newH5UserLog?channelCode=${params.channelCode}`,
		method: 'POST',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
// 留存
export const saveUserLog = (params) => {
	return request({
		url: '/api/roi/saveUserLog',
		method: 'POST',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
export const clickLog = (params) => {
	return request({
		url: '/api/roi/clickLog',
		method: 'POST',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
// 获取时间戳
export const getAddtime = (params) => {
	return request({
		url: '/api/roi/getAddtime',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
// 用户策略
export const userRule = (params) => {
	return request({
		url: '/api/roi/userRule ',
		method: 'POST',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
// 搜索女友
export const actorList = (params) => {
	return request({
		url: '/api/search/actorList ',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
// 热门标签
export const tagHot = (params) => {
	return request({
		url: '/api/search/tag ',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};

//换一批
export const tagBatch = (params) => {
	return request({
		url: '/api/search/tagBatch ',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//搜索 视频列表
export const searchVideo = (params) => {
	return request({
		url: '/api/search/videoList ',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//搜索 漫画列表
export const searchComic = (params) => {
	return request({
		url: '/api/search/comicList',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};

//搜索 小说列表
export const searchNovel = (params) => {
	return request({
		url: '/api/search/novelList ',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//收藏女优
export const actorListCollect = (params) => {
	return request({
		url: '/api/collect/actorList',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//收藏视频
export const videoListCollect = (params) => {
	return request({
		url: '/api/collect/videoList',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//收藏小说
export const novelListCollect = (params) => {
	return request({
		url: '/api/collect/novelList',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
//收藏小说
export const commicListCollect = (params) => {
	return request({
		url: '/api/collect/comicList',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};

export const adVideoData = (params) => {
	return request({
		url: '/api/video/adVideoData',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
export const novelComicData = (params) => {
	return request({
		url: '/api/video/novelComicData ',
		method: 'GET',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
export const comicBatch = (params) => {
	return request({
		url: '/api/video/comicBatch ',
		method: 'POST',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};
export const novelBatch = (params) => {
	return request({
		url: '/api/video/novelBatch  ',
		method: 'POST',
		data: params,
		needToken: false, // true需要 Token false 为不需要
	});
};




