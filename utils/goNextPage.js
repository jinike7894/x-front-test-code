// 去视频页
export function govideoDetial(id) {
	const urlParams = new URLSearchParams(window.location.search);
	const channelCode = urlParams.get('channelCode');
	if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
		uni.navigateTo({
			url: '/pages/index/video?id=' + id + '&t=1'
		});
	} else {
		window.open('/pages/index/video?channelCode='+ channelCode+'&id=' + id + '&t=1', '_blank');
	}
}
// 去小说详情页
export function gocgDetial(id) {
	const urlParams = new URLSearchParams(window.location.search);
	const channelCode = urlParams.get('channelCode');
	if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
		uni.navigateTo({
			url: '/pages/index/cgRead?id=' + id + '&t=1'
		});
	} else {
		window.open('/pages/index/cgRead?channelCode='+ channelCode+'&id=' + id + '&t=1', '_blank');
	}

}
// 去漫画详情页
export function goxsmhDetial(id) {
	const urlParams = new URLSearchParams(window.location.search);
	const channelCode = urlParams.get('channelCode');
	if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
		uni.navigateTo({
			url: '/pages/comic/comicRead?isLable' + "=1" + '&id=' + id + '&t=1'
		});
	} else {
		window.open('/pages/comic/comicRead?channelCode='+ channelCode+'&isLable' + "=1" + '&id=' + id + '&t=1', '_blank');
	}
}
// 去小说详情页
export function goxsDetial(id) {
	const urlParams = new URLSearchParams(window.location.search);
	const channelCode = urlParams.get('channelCode');
	if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
		uni.navigateTo({
			url: '/pages/comic/comicRead?isLable' + "=2" + '&id=' + id + '&t=1'
		});
	} else {
		window.open('/pages/comic/comicRead?channelCode='+ channelCode+'&isLable' + "=2" + '&id=' + id + '&t=1', '_blank');
	}
}

// 去小说漫画read
export function goread(id, isLable) {
	const urlParams = new URLSearchParams(window.location.search);
	const channelCode = urlParams.get('channelCode');
	if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
		uni.navigateTo({
			url: '/pages/common/read?id=' + id + '&isLable=' + isLable + '&t=1'
		});
	} else {
		window.open('/pages/common/read?channelCode='+ channelCode+'&id=' + id + '&isLable=' + isLable + '&t=1', '_blank');
	}


}
// 小说read的返回
export function goreadBack(id, isLable) {
	const urlParams = new URLSearchParams(window.location.search);
	const channelCode = urlParams.get('channelCode');
	if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
		uni.navigateTo({
			url: '/pages/comic/comicRead?id=' + id + '&isLable=' + isLable + '&t=1'
		});
	} else {
		window.open('/pages/comic/comicRead?channelCode='+ channelCode+'&id=' + id + '&isLable=' + isLable + '&t=1', '_blank');
	}


}