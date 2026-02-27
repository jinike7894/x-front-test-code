<template>
	<view class="popup">
		<u-popup :show="show" mode="center" @click="close()"
			customStyle="width: 600rpx;border-radius: 40rpx;background:#FFFFFF">
			<view v-if="type==0">
				<view class="popupName flex_between ">
					<view class="close font_000 text_600"></view>
					{{title}}
					<view class="close" @click="close()">
						<u-icon name="close" color="#00000033" size="24"></u-icon>
					</view>
				</view>
				<view class="feedback page_zy">
					<view class="feedback_title text_400">我们会在找到片源后第一时间上架</view>
					<view class="feedback_sx">
						<u--textarea v-model="movieTitle" maxlength="200" placeholder="输入片名..." border="surround"
							:custom-style="{
						    border: '1px solid #E0E0E0',borderRadius: '8px',padding: '10px'}"></u--textarea>
					</view>
					<view class="feedback_sx">
						<u--textarea v-model="description" maxlength="200" placeholder="描述一段剧情或者特点以及场景..."
							border="surround" :custom-style="{
							    border: '1px solid #E0E0E0',borderRadius: '8px',padding: '10px'}"></u--textarea>
					</view>
					<view class="feedback_sx">
						<u--textarea v-model="feature" maxlength="200" placeholder="描述一段剧情或者特点以及场景..." border="surround"
							:custom-style="{
									    border: '1px solid #E0E0E0',borderRadius: '8px',padding: '10px'}"></u--textarea>
					</view>
				</view>
				<view class="feedback_btnBox gird2 page_pd">
					<view class="cannel flex_justifycenter text_600" @click="close()">取消</view>
					<view class="getVideobtn flex_justifycenter text_600 font_fff" @click="gofankui()">立即求片</view>
				</view>
			</view>
			<view v-if="type==1">
				<view class="popupName flex_between ">
					<view class="close font_000 text_600"></view>
					{{title}}
					<view class="close" @click="close()">
						<u-icon name="close" color="#00000033" size="24"></u-icon>
					</view>
				</view>
				<view class="font_000 text_400 page_pd flex_justifycenter">是否退出当前账户</view>
				<view class="feedback_btnBox gird2 page_pd">
					<view class="cannel flex_justifycenter text_600" @click="close()">取消</view>
					<view class="getVideobtn flex_justifycenter text_600 font_fff" @click="goOut(0)">退出</view>
				</view>
			</view>
			<view v-if="type==2">
				<view class="popupName flex_between ">
					<view class="close font_000 text_600"></view>
					{{title}}
					<view class="close" @click="close()">
						<u-icon name="close" color="#00000033" size="24"></u-icon>
					</view>
				</view>
				<view class="font_000 text_400 page_pd flex_justifycenter">是否删除浏览记录</view>
				<view class="feedback_btnBox gird2 page_pd">
					<view class="cannel flex_justifycenter text_600" @click="close()">取消</view>
					<view class="getVideobtn flex_justifycenter text_600 font_fff" @click="goOut(1)">删除</view>
				</view>
			</view>
			<view v-if="type==3">
				<view class="popupName flex_between ">
					<view class="close font_000 text_600"></view>
					{{title}}
					<view class="close" @click="close()">
						<u-icon name="close" color="#00000033" size="24"></u-icon>
					</view>
				</view>
				<view class="feedback page_zy">
					<view class="feedback_title text_400">请说明报错原因</view>
					<view class="feedback_sx">
						<u--textarea v-model="feedbackTxt" placeholder="输入报错原因..." border="surround" maxlength="200"
							:custom-style="{
						    border: '1px solid #E0E0E0',borderRadius: '8px',padding: '10px'}"></u--textarea>
					</view>
				</view>
				<view class="feedback_btnBox gird2 page_pd">
					<view class="cannel flex_justifycenter text_600" @click="close()">取消</view>
					<view class="getVideobtn flex_justifycenter text_600 font_fff" @click="gofeedback()">提交</view>
				</view>
			</view>
			
			<view v-if="type==5">
				<view class="popupName flex_between ">
					<view class="close font_000 text_600"></view>
					{{title}}
					<view class="close" @click="close()">
						<u-icon name="close" color="#00000033" size="24"></u-icon>
					</view>
				</view>
				<view class="feedback page_zy">
					<!-- <view class="feedback_title color_333 text_400">email：</view>
					<view class="feedback_sx">
						{{this.kfContact.email}}
					</view> -->
					<view class="feedback_title color_333 text_400">telegram：</view>
					<view class="feedback_sx">
						{{this.kfContact.telegram}}
					</view>
					<!-- <view class="feedback_title color_333 text_400">whatsapp：</view>
					<view class="feedback_sx">
						{{this.kfContact.whatsapp}}
					</view> -->
				</view>
				<view class="feedback_btnBox page_pd">
					<view class="cannel flex_justifycenter text_600" @click="close()">关闭</view>
				</view>
			</view>

		</u-popup>
		<u-popup :show="imgshow" mode="center" @click="close()"
			customStyle="border-radius: 40rpx;background-color: transparent;z-index:9999999999999;position: relative">
			<view v-if="type==4" class="qrCodeBox"  id="qrBox">
				<image src="../static/common/qrCode.png" class="urlImg" @click.stop="saveAsImage()" v-if="isWhice==4"></image>
				<image src="../static/5lu/qrCode.png" class="urlImg" @click.stop="saveAsImage()" v-if="isWhice==5"></image>
				<view class="urlTxt text_600 font_FC2067 flex_justifycenter" @click.stop="saveAsImage()">
					{{this.hostUrl}} 
				</view>
				<view class="qrCode flex_justifycenter" v-if="this.hostUrl">
					<image :src="this.qrCodeImg" class="qrCodeImg"></image>
				</view>
				<view class="btnBox">
					<image src="../static/5lu/qrCodeDown.png" class="btnDown" @click.stop="saveAsImage()" v-if="isWhice==5">
					</image>
					<image src="../static/common/qrCodeDown.png" class="btnDown" @click.stop="saveAsImage()"
						v-if="isWhice==4"></image>
				</view>
				<view class="close " @click.stop="close()">
					<u-icon name="close" color="#EA8383" size="20"></u-icon>
				</view>
			</view>
			<view v-if="type==5" v-for="(item,index) in  this.list" :key="index">
				<view v-if="val==index">
					<image @click="goUrl(item.androidurl,item.id)" :src="item.imgs" class="ypgg"></image>
					<view class="close imgClose flex_justifycenter" @click.stop="close()">
						<u-icon name="close" color="#FFF" size="20"></u-icon>
					</view>
				</view>
			</view>
			<view v-if="type==6">
				<!-- <image src="../static/common/xzapp.png" class="xzapp" @click="goDown()"></image> -->
				<view class="close flex_justifycenter closeBox" @click.stop="close()">
					<u-icon name="close" color="#FFF" size="24"></u-icon>
				</view>
			</view>
			<view v-if="type==7">
				<image src="../static/common/ggxz.txt" class="ggxz" @click="goGgDown()"></image>
				<view class="close imgClose flex_justifycenter" @click.stop="close()">
					<u-icon name="close" color="#FFF" size="20"></u-icon>
				</view>
			</view>
			<view v-if="type==8" class="wlbgBox">
				<!-- <image src="/static/common/wlBg.png" class="wlbg"></image>
				<view class="wlBtnBox flex_justifycenter">
					<image src="/static/common/leave.png" class="leave btn" @click="leave()"></image>
					<image src="/static/common/jixu.png" class="jixu btn" @click="close()"></image>
				</view> -->
			</view>
			<view v-if="type==9" >
			   <image src="/static/topgg/fuzhi.png" class="fuzhi" @click.stop="close()"></image>
			</view>
			<view v-if="type==10" >
				<image src="../static/topgg/tjdzpm.png" class="tjdzpm" ></image>
			  <view class="close imgClose flex_justifycenter" @click.stop="close()">
			  	<u-icon name="close" color="#333" size="20"></u-icon>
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
			show: {
				type: Boolean,
				default: false,
			},
			imgshow: {
				type: Boolean,
				default: false,
			},
			title: {
				type: String,
				default: '提示',
			},
			type: {
				type: Number,
				default: 100,
			},
			isType: {
				type: Number,
				default: 1,
			},
			// 1 视频 2
			contentId: {
				type: Number,
				default: 1,
			},
			val: {
				type: Number,
				default: 0,
			},
			url: {
				type: String,
				default: [],
			},
			ggid: {
				type: Number,
				default: [],
			},
		},
		data() {
			return {
				isWhice:4,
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


			}
		},
		watch: {
			show: {
				handler(newVal) {
					this.isShow = this.show
					if (newVal) {
						if (this.type == 4) {
							this.getHostUrl()
						} else if (this.type == 5) {
							this.getHostUrl()
						}
					}

				},
			},
			imgshow: {
				handler(newVal) {
					if (newVal) {
						console.log(newVal, 'imgshow')
						if (this.type == 4) {
							this.getHostUrl()
						} else if (this.type == 5) {
							this.getHostUrl()
						}
					}

				},
			},
		},

		mounted() {
			if(getApp().globalData.isWhice==5){
				this.isWhice=5
			}
			if (this.imgshow) {
				if (this.type == 4) {
					this.getHostUrl()
				} else if (this.type == 5) {
					this.getHostUrl()
				}
			}
			// this.getproducts(126)
		},
		methods: {
			leave() {
				sessionStorage.setItem('wlShow', false)
				history.back()
			},
			close() {
				this.$emit('closePopup', '1');
				this.movieTitle = ''
				this.description = ''
				this.feature = ''
				this.feedbackTxt = ''
				sessionStorage.setItem('wlShow', false)
			},
			async gofeedback() {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						sid: this.contentId,
						type: this.isType,
						content: this.feedbackTxt,
					};
					const data = await reports(params);
					this.feedbackTxt = ''
					// uni.hideLoading();
					this.close()
					uni.showToast({
						title: data.msg,
						icon: 'none',
					})



				} catch (error) {}
			},
			// 退出登录
			goOut(val) {
				if (val == 0) {
					uni.removeStorageSync('token');
					uni.showToast({
						title: '退出登录',
						icon: 'none',
					})
				}
				this.$emit('sendData', '这是子组件的数据');
				this.isShow = false
			},
			// 反馈
			async gofankui() {
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						title: this.movieTitle,
						content: this.description,
						features: this.feature,
					};
					const data = await feedback(params);
					this.close()
					uni.showToast({
						title: data.msg,
						icon: 'none',
					})
				} catch (error) {}
			},
			async getHostUrl() {
				try {
					const params = {};
					const data = await info(params);
					this.xzUrl = data.data.app_down
					this.hostUrl = data.data.address
					this.kfContact = data.data.kf
					QRCode.toDataURL(this.hostUrl, (err, url) => {
						if (!err) {
							this.qrCodeImg = url; // base64 图片地址
						}
					});
				} catch (error) {}
			},
			goDown() {
				window.open(this.xzUrl)
			},
			goGgDown() {
				window.open(this.url)
				getroiClick(this.ggid)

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
						this.list = data.data.list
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
	.fuzhi{
		width: 560rpx;
		// height: 324rpx;
	}
	.tjdzpm{
		height: 620rpx;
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

	.ggxz {
		width: 540rpx;
		height: 960rpx;
	}

	.imgClose {
		position: absolute;
		top: 20rpx;
		right: 20rpx;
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

	.wlbgBox {
		position: relative;

		.wlBtnBox {
			position: absolute;
			bottom: 40rpx;
			right: 30rpx;

			.leave {
				margin-right: 20rpx;
			}

			.btn {
				width: 160rpx;
				height: 68rpx;
			}
		}
	}
</style>