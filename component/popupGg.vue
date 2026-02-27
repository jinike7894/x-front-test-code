<template>
	<view class="popup">
		<u-popup :show="imgshows" mode="center" @close="close"
			customStyle="border-radius: 40rpx;background-color: transparent;z-index:9999999999;position: relative">
			<view v-if="types==4" class="qrCodeBox" id="qrBox">
				<image src="../static/common/qrCode.png" class="urlImg" v-if="isWhice==4"></image>
				<image src="../static/5lu/qrCode.png" class="urlImg" v-if="isWhice==5"></image>
				<view class="urlTxt text_600 font_FC2067 flex_justifycenter">
					{{this.hostUrl}}
				</view>
				<view class="qrCode flex_justifycenter" v-if="this.hostUrl" @click="saveAsImage()">
					<image :src="this.qrCodeImg" class="qrCodeImg"></image>
				</view>
				<view class="btnBox">
					<image src="../static/5lu/qrCodeDown.png" class="btnDown" @click="saveAsImage()" v-if="isWhice==5">
					</image>
					<image src="../static/common/qrCodeDown.png" class="btnDown" @click="saveAsImage()"
						v-if="isWhice==4"></image>
				</view>
				<view class="close " @click.stop="close()">
					<u-icon name="close" :color="closeBtn" size="22"></u-icon>
				</view>
			</view>
			<view v-if="types==3" class="jggTc">
				<image src="../static/common/jggtc.txt" class="jggTcImg" v-if="isWhice==4"></image>
				<image src="../static/5lu/jggtc5lu.txt" class="jggTcImg" v-if="isWhice==5"></image>
				<scroll-view class="jggList" :scroll-y="true" :scroll-top="scrollTop">
					<view class="gird4 ">
						<view class="jgg_list flex_justifycenter yhclggsj" v-for="(item,index) in jggList" :key="index"
							@click="goUrl(item.androidurl,item.id)">
							<image :src="item.imgs" class="jggImg list_b_img_bgs"></image>
							<view class="jggName text_400">{{item.name}}</view>
						</view>
					</view>
				</scroll-view>
				<view class="jggclose flex_justifycenter" @click.stop="close()" v-if="isWhice==4">
					<u-icon name="close-circle-fill" :color="closeBtn" size="28"></u-icon>
				</view>
				<view class="jggclose flex_justifycenter" @click.stop="close()" v-if="isWhice==5">
					<u-icon name="close-circle-fill" :color="closeBtn" size="26"></u-icon>
				</view>
			</view>
			<view v-if="types==5" v-for="(item,index) in  this.list" :key="index">
				<view v-if="ggindex==index">
					<image @click="goUrl(item.androidurl,item.id)" :src="item.imgs"
						class="ypgg list_b_img_bgs yhclggsj"></image>
					<view class="close imgClose flex_justifycenter" v-if="isWhice==4"
						@click.stop="goUserStrategy(item.androidurl,item.id)">
						<u-icon name="close" :color="closeBtn" size="20"></u-icon>
					</view>
					<view class="close imgClose flex_justifycenter" v-if="isWhice==5"
						@click.stop="goUserStrategy(item.androidurl,item.id)">
						<u-icon name="close" :color="closeBtn" size="20"></u-icon>
					</view>
				</view>
			</view>
		</u-popup>

	</view>

</template>
<script>
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import QRCode from 'qrcode';
	import html2canvas from 'html2canvas';
	import {
		reports,
		feedback,
		address,
		customerService,
		info,
		products,
		clickRecord
	} from '/utils/api.js';
	import CryptoJS from 'crypto-js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	export default {
		props: {
			imgshow: {
				type: Boolean,
				default: false,
			},
			type: {
				type: Number,
				default: 100,
			},
		},
		data() {
			return {
				closeBtn: '#fff',
				isWhice: 4,
				// 片名
				movieTitle: '',
				// 描述
				description: '',
				// 特点
				feature: '',
				// 弹窗展示
				isShow: false,
				// 报错
				feedbackTxt: '',
				// 域名
				hostUrl: '',
				// 客服
				kfContact: '',
				qrCodeImg: '',
				list: [],
				ggindex: 0,
				types: 0,
				imgshows: false,
				yhclgg: [],
				jggList: [],
				ggcs: [],

			}
		},
		// watch: {
		// 	imgshow: {
		// 		handler(newVal) {
		// 			if (newVal) {
		// 				if (this.type == 4) {
		// 					this.getHostUrl()
		// 				} else if (this.type == 5) {
		// 					this.getHostUrl()
		// 				}
		// 			}

		// 		},
		// 	},
		// },

		mounted() {
			if (getApp().globalData.isWhice == 5) {
				this.isWhice = 5
				this.closeBtn = '#eee'
			}
			// if (getApp().globalData.jggbc.length > 0) {
			// 	this.imgshows = this.imgshow
			// 	this.jggList = getApp().globalData.jggbc
			// 	if (getApp().globalData.cyTcgg.length > 0) {
			// 		this.list = getApp().globalData.cyTcgg
			// 	}
			// 	this.types = 5
			// } else {
			// 	this.getproducts(126)
			// 	this.getproducts(147)

			// }

			if (getApp().globalData.cyTcgg.length > 0) {
				this.imgshows = this.imgshow
				this.list = getApp().globalData.cyTcgg
				this.types = 5
			} else if (getApp().globalData.jggbc.length > 0) {
				this.imgshows = this.imgshow
				this.jggList = getApp().globalData.jggbc
				this.types = 3

			} else {
				this.getproducts(126)
				// Promise.all([this.getproducts(126), this.getproducts(147)]).then(([res1, res2]) => {
				// 	if(this.list.length>0){
				// 		this.imgshows = this.imgshow
				// 		this.types = 5
				// 	}else if(this.jggList.length>0){
				// 		this.types = 3
				// 		this.imgshows = this.imgshow
				// 	}else if(this.list.length==0&&this.jggList.length==0){
				// 		this.types = 4
				// 	}
				// }).catch(err => {
				// 	console.error("出错了:", err);
				// });

			}

			if (getApp().globalData.qrCodeImg && getApp().globalData.hostUrl) {
				this.hostUrl = getApp().globalData.hostUrl
				QRCode.toDataURL(this.hostUrl, (err, url) => {
					if (!err) {
						this.qrCodeImg = url; // base64 图片地址
					}
				});
			} else {
				this.getHostUrl()
			}
		},
		methods: {
			goUserStrategy(url, id) {
				if (localStorage.getItem('userCode') == 1) {
					const url = window.location.href;
					const channelCode = new URLSearchParams(url.split('?')[1]).get("channelCode") || 1;
					if (channelCode > 999 || channelCode == 99 || channelCode == 100 || channelCode == 1) {
						this.close();
					} else {
						if (getApp().globalData.isec == false) {
							console.log('第一次不走策略')
							this.close();
						} else {
							console.log('走了策略')
							if (getApp().globalData.wdclList.length > 0) {
								// 三分之一概率跳转广告
								if (Math.random() < 1 / 3) {
									const randomIndex = Math.floor(Math.random() * getApp().globalData.wdclList
										.length);
									window.open(getApp().globalData.wdclList[randomIndex].androidurl)
									getroiClick(getApp().globalData.wdclList[randomIndex].id)
								} else {
									this.close();
								}
							} else {
								this.close();
							}
						}

					}
				} else {
					this.close();
				}
			},
			close() {
				if (sessionStorage.getItem('qrCodeShow') == 1) {
					if (this.imgshows == true) {
						if (this.types == 3) {
							getApp().globalData.isec = true
							this.types = 4
							this.imgshows = true

						} else if (this.types == 5) {
							if (this.list.length > 0) {
								if (this.ggindex + 1 < this.list.length) {
									this.ggindex++
									this.types = 5
									this.imgshows = true
								} else {
									getApp().globalData.isec = true
									this.types = 3
									this.imgshows = true
								}
							}
						} else {
							this.imgshows = false
							this.$emit('closePopupgg', '1');
						}
					}
				} else {
					if (this.imgshows == true) {
						if (this.types == 3) {
							this.imgshows = true
							this.types == 5
						} else if (this.types == 5) {
							if (this.list.length > 0) {
								if (this.ggindex + 1 < this.list.length) {
									this.ggindex++
									this.types = 5
									this.imgshows = true
								} else {
									this.imgshows = false
									this.$emit('closePopupgg', '1');
								}
							}
						}
					}
				}

			},
			async getHostUrl() {
				try {
					const params = {};
					const data = await info(params);
					this.xzUrl = data.data.app_down
					this.hostUrl = data.data.address
					getApp().globalData.hostUrl = data.data.address
					this.kfContact = data.data.kf
					QRCode.toDataURL(this.hostUrl, (err, url) => {
						if (!err) {
							this.qrCodeImg = url; // base64 图片地址
						}
					});
				} catch (error) {}
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					// 保存定时器 ID
					// const timerId = setTimeout(() => {
					// 	console.log(val, "val");
					// 	this.ggcs.push(val);
					// 	console.log(this.ggcs, 'this.ggcs')
					// 	// 超时只做提示，不 return
					// 	if (this.ggcs.includes(147) && this.ggcs.includes(126)) {
					// 		this.imgshows = this.imgshow;
					// 		this.types = 4;
					// 	}
					// 	else if (val == 147) {
					// 		if (this.ggcs.includes(147)) {
					// 			this.types = 5;
					// 		}
					// 	} else if (val == 126) {
					// 		if (this.ggcs.includes(126)) {
					// 			this.types = 4;
					// 		}
					// 	}
					// }, 5000);

					const start = Date.now(); // 请求开始时间

					// 等待接口返回
					const data = await products(params);

					const end = Date.now(); // 请求结束时间
					const duration = end - start; // 响应时长，单位毫秒

					// 接口返回后清除定时器，避免误触发
					// clearTimeout(timerId);

					// ✅ 正常返回的逻辑
					if (val == 126) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img;
						});
						this.list = data.data.list;
						console.log(this.list, 'this.list')
						getApp().globalData.cyTcgg = data.data.list
						if (this.list.length > 0) {
							this.imgshows = this.imgshow;
							this.types = 5
							this.getproducts(147)
						}else{
							this.getproducts(147)
							this.imgshows = this.imgshow;
							this.types = 3
						}
						for (const itema of this.list) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url;
							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					} else if (val == 139) {
						this.yhclgg = data.data.list;
					} else if (val == 147) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img;
						});
						// this.types = data.data.list.length > 0 ? 3 : 5;
						getApp().globalData.jggbc = data.data.list;
						this.jggList = data.data.list;
						if (this.jggList.length > 0) {
							if (!this.ggcs.includes(147) && this.ggcs.includes(126)) {
								this.imgshows = this.imgshow;
								this.types = 3

							}
						}
						for (const itema of this.jggList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url;
							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}

					}

				} catch (error) {}
			},
			saveAsImage() {
				const target = document.querySelector('#qrBox');
				if (!target) {
					uni.showToast({
						title: '元素未找到',
						icon: 'none'
					});
					return;
				}

				html2canvas(target, {
					useCORS: true,
					scale: 2 // 提高清晰度
				}).then(canvas => {
					const link = document.createElement('a');
					link.href = canvas.toDataURL('image/png');
					link.download = 'qr-code.png';
					link.click();
				}).catch(err => {
					console.error('截图失败:', err);
					uni.showToast({
						title: '保存失败',
						icon: 'none'
					});
				});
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
		}
	}
</script>


<style lang="scss" scoped>
	.popup {
		position: relative;
		z-index: 999999999999999999;
	}

	.popupName {
		background-image: url(/static/common/pupopbg.png);
		background-size: 100%;
		background-position: top left;
		background-repeat: no-repeat;
		padding: 0 40rpx;
		height: 100rpx;
		line-height: 100rpx;
		border-radius: 40rpx 40rpx 0px 0px;

		.close {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 50rpx;
			height: 100rpx;
		}
	}

	.feedback {
		.feedback_title {
			font-size: 24rpx;
		}

		.color_333 {
			color: #ccc;
		}

		.feedback_sx {
			padding: 20rpx 0;
		}
	}

	.feedback_btnBox {
		.cannel {
			color: #000000B2;
			background: #00000012;
			height: 84rpx;
			border-radius: 16rpx;
		}

		.getVideobtn {
			border-radius: 16rpx;
			background: #FC2067;
			height: 84rpx;
		}
	}

	.ypgg {
		width: 700rpx;
		height: 990rpx;
	}

	.xzapp {
		width: 584rpx;
		height: 754rpx;
	}

	.imgClose {
		// width: 62rpx;
		// height: 62rpx;
		position: absolute;
		top: 10rpx;
		right: 10rpx;
	}

	.closeBox {
		margin-top: 50rpx;
	}

	.qrCodeBox {
		width: 480rpx;
		height: 814rpx;
		position: relative;

		.urlImg {
			width: 100%;
			height: 100%;
		}


		.urlTxt {
			font-size: 36rpx;
			position: absolute;
			bottom: 206rpx;
			text-align: center;
			width: 100%;
		}

		.qrCode {
			position: absolute;
			top: 200rpx;
			width: 100%;
			text-align: center;
			margin: 0 auto;

			.qrCodeImg {
				width: 220rpx;
				height: 220rpx;
			}
		}

		.btnBox {
			position: absolute;
			bottom: 14rpx;
			width: 100%;
			text-align: center;
			margin: 0 auto;

			.btnDown {
				width: 400rpx;
				height: 80rpx;
			}
		}

		.close {
			position: absolute;
			top: 30rpx;
			right: 30rpx;
		}
	}

	.jggTc {
		position: relative;

		.jggTcImg {
			width: 700rpx;
			height: 1000rpx;
			position: relative;
		}

		.jggList {
			-webkit-overflow-scrolling: touch;
			position: absolute;
			top: 320rpx;
			height: 600rpx;
			overflow-y: scroll;
			width: calc(340px - 30rpx);
			text-align: center;
			margin: 0 auto;
			padding: 20rpx;
			gap: 8rpx !important;
			transform: translateX(-50%);
			place-items: center;
			left: 50%;
			z-index: 999999999;

			.jgg_list {
				flex-direction: column;

				.jggImg {
					width: 140rpx;
					height: 140rpx;
					border-radius: 20rpx;
				}

				.jggName {
					color: $font-black;
					font-size: 22rpx;
					width: 150rpx !important;
					white-space: nowrap;
					overflow: hidden;
					text-overflow: ellipsis;
					text-align: center;

				}
			}

			.jggclose {
				width: 100%;
				height: 100rpx;
				display: flex;
				justify-content: center;
				align-items: center;
			}

		}

	}
</style>