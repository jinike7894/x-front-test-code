<template>
	<view class="page">
		<view class="flex_justifycenter noLogin">
			<image src="/static/login/logo_4lu.txt" class="login_logo" v-if="isWhice==4&&isZt==4"></image>
			<image src="/static/login/logo_5lu.txt" class="login_logo" v-if="isWhice==4&&isZt==5"></image>
			<image src="/static/login/logo_6lu.txt" class="login_logo" v-if="isWhice==4&&isZt==6"></image>
			<view class="login_tab flex_between">
				<view class="login_lable text_600" @click="goTab(0)"
					:class="tabIndex==0?'login_lable_color_a':'login_lable_color'">
					登录
				</view>
				<view class="login_lable text_600" @click="goTab(1)"
					:class="tabIndex==1?'login_lable_color_a':'login_lable_color'">
					注册/绑定
				</view>
				<view class="login_lable text_600" @click="goTab(2)"
					:class="tabIndex==2?'login_lable_color_a':'login_lable_color'">
					找回密码
				</view>
			</view>
			<view class="loginBox" v-if="tabIndex==0">
				<view class="login_content">
					<!-- 用户名登录 -->
					<view class="login_content_li">
						<view class="login_userName flex_between" v-if="isEmail">
							<view class="login_userName_left flexBox">
								<view class="login_userName_title text_400">用户名</view>
								<view class="login_userName_txt text_400">4-16位数字字母</view>
							</view>
							<view class="login_userName_right font_FC2067 text_600" @click="goEmail()">
								使用邮箱登录>
							</view>
						</view>
						<view class="login_userName flex_between" v-else>
							<view class="login_userName_left flexBox">
								<view class="login_userName_title text_400">邮箱</view>
								<view class="login_userName_txt text_400">4-16位数字字母</view>
							</view>
							<view class="login_userName_right font_FC2067 text_600" @click="goEmail()">
								使用用户名登录>
							</view>
						</view>
						<u--input placeholder="请输入内容" border="surround" v-model="username" v-if="isEmail" maxlength="16"
							:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>
						<u--input placeholder="请输入内容" border="surround" v-model="email" v-else
							:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>
					</view>
					<!-- 密码 -->
					<view class="login_content_li">
						<view class="login_userName flex_between">
							<view class="login_userName_left flexBox">
								<view class="login_userName_title text_400">密码</view>
								<view class="login_userName_txt text_400">8-20位数字字母</view>
							</view>
						</view>
						<u--input placeholder="请输入内容" border="surround" v-model="passWord" type="password"
							maxlength="20"
							:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>

					</view>
					<!-- 确认密码 -->
					<view class="login_content_li">
						<view class="login_userName flex_between">
							<view class="login_userName_left flexBox">
								<view class="login_userName_title text_400">确认密码</view>
								<view class="login_userName_txt text_400">8-20位数字字母</view>
							</view>
						</view>
						<u--input placeholder="请输入内容" border="surround" v-model="isPassWord" type="password"
							maxlength="20"
							:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>

					</view>

				</view>
				<view class="loginBtn bg_color font_fff flex_justifycenter text_600" @click="goLogin()">立即登录</view>
			</view>
			<view class="loginBox" v-if="tabIndex==1">
				<view class="login_content">
					<!-- 用户名登录 -->
					<view class="login_content_li">
						<view class="login_userName flex_between" v-if="isEmailZc">
							<view class="login_userName_left flexBox">
								<view class="login_userName_title text_400">用户名</view>
								<view class="login_userName_txt text_400">4-16位数字字母</view>
							</view>
							<view class="login_userName_right font_FC2067 text_600" @click="goisEmailZc()">
								使用邮箱注册>
							</view>
						</view>
						<view class="login_userName flex_between" v-else>
							<view class="login_userName_left flexBox">
								<view class="login_userName_title text_400">邮箱</view>
								<view class="login_userName_txt text_400">4-16位数字字母</view>
							</view>
							<view class="login_userName_right font_FC2067 text_600" @click="goisEmailZc()">
								使用用户名注册>
							</view>
						</view>
						<view v-if="isEmailZc">
							<u--input placeholder="请输入内容" border="surround" v-model="username" maxlength="16"
								:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>
						</view>
						<view v-else>
							<u--input placeholder="请输入内容" border="surround" v-model="email" 
								:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>
						</view>


					</view>
					<!-- 密码 -->
					<view class="login_content_li">
						<view class="login_userName flex_between">
							<view class="login_userName_left flexBox">
								<view class="login_userName_title text_400">密码</view>
								<view class="login_userName_txt text_400">8-20位数字字母</view>
							</view>
						</view>
						<u--input placeholder="请输入内容" border="surround" v-model="passWord" type="password"
							maxlength="20"
							:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>

					</view>
					<!-- 确认密码 -->
					<view class="login_content_li">
						<view class="login_userName flex_between">
							<view class="login_userName_left flexBox">
								<view class="login_userName_title text_400">确认密码</view>
								<view class="login_userName_txt text_400">8-20位数字字母</view>
							</view>
						</view>
						<u--input placeholder="请输入内容" border="surround" v-model="isPassWord" type="password"
							maxlength="20"
							:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>

					</view>

				</view>
				<view class="loginBtn bg_color font_fff flex_justifycenter text_600" @click="goRegister()">立即注册</view>
			</view>
			<view class="loginBox" v-if="tabIndex==2">
				<view >
					<view class="login_content">
						<!-- 用户名登录 -->
						<view class="login_content_li">
							<view class="login_userName flex_between">
								<view class="login_userName_left flexBox">
									<view class="login_userName_title text_400">邮箱</view>
									<view class="login_userName_txt text_400">输入您的邮箱</view>
								</view>
								<view class="login_userName_rightBox text_600">
									<span class="font_000">没有邮箱？</span>
									<span class="login_userName_xhx font_FC2067" @click="popupShow = true">联系客服></span>
								</view>
							</view>
							<view style="position:relative;">
								<u--input placeholder="请输入内容" border="surround" v-model="email"
									:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>
								<view class="sendCode bg_color font_fff text_600 flex_justifycenter" @click="goCode()"
									v-if="timer==null">
									<span v-if="djsTime==60">发送验证码</span>
									<span v-else >重新发送</span>
									
									</view>
								<view class="sendCode sendCodeBg bg_color font_fff text_600 flex_justifycenter" v-else>
									重新发送({{this.djsTime}})</view>
							</view>


						</view>
						<!-- 密码 -->
						<view class="login_content_li">
							<view class="login_userName flex_between">
								<view class="login_userName_left flexBox">
									<view class="login_userName_title text_400">邮箱验证码</view>
									<view class="login_userName_txt text_400">6位验证码数字</view>
								</view>
							</view>
							<u--input placeholder="请输入内容" border="surround" v-model="code" type="number"  maxlength="20" 
								:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>

						</view>


					</view>
					<!-- <view class="loginBtn bg_color font_fff flex_justifycenter text_600" @click="goNext()">下一步</view> -->
				</view>
				<view >
					<view class="login_content">
						<!-- <view class="login_content_szmm font_000">设置<span
								class="font_FC2067 text_600">{{email}}</span>的新密码</view> -->
						<!-- 用户名登录 -->
						<view class="login_content_li">
							<view class="login_userName flex_between">
								<view class="login_userName_left flexBox">
									<view class="login_userName_title text_400">设置密码</view>
									<view class="login_userName_txt text_400">8-20位数字字母</view>
								</view>
							</view>
							<u--input placeholder="请输入内容" border="surround" v-model="passWord" type="password"
							maxlength="20" :customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>
						</view>
						<!-- 密码 -->
						<view class="login_content_li">
							<view class="login_userName flex_between">
								<view class="login_userName_left flexBox">
									<view class="login_userName_title text_400">确定密码</view>
									<view class="login_userName_txt text_400">8-20位数字字母</view>
								</view>
							</view>
							<u--input placeholder="请输入内容" border="surround"  v-model="isPassWord" type="password"
							maxlength="20"
								:customStyle="{border:'2rpx solid #E0E0E0',borderRadius:'16rpx',padding:'24rpx'}"></u--input>

						</view>
					</view>
					<view class="loginBtn bg_color font_fff flex_justifycenter text_600" @click="goChange()">找回密码</view>
				</view>
			</view>
		</view>
	</view>
	<popup :show="popupShow" :type="5" :title="popupTitle" @closePopup="closePop()" @sendData="goSend()"></popup>
	<tabbar :pageNum="6"></tabbar>
</template>

<script>
	import {
		dlLogin,
		updateUser,
		sendEmailCode,
		updatePasswd
	} from '/utils/api.js';
	import tabbar from '../../component/tabbar.vue';
	import popup from '../../component/popup.vue';
	export default {
		components: {
			tabbar,
			popup
		},
		data() {
			return {
				// 切换栏
				tabIndex: 0,
				// 用户名
				username: '',
				email: '',
				// 密码
				passWord: this.passWord,
				// 确认密码
				isPassWord: '',
				// 是否邮箱登录
				isEmail: true,
				// 是否邮箱注册
				isEmailZc: true,
				email: '',
				code: '',
				xgmsShow: true,
				djsTime: 60,
				timer: null,
				popupShow:false,
				// 弹窗名字
				popupTitle: '客服联系',
				isZt:4,
				isWhice:4,
			}
		},
		onLoad(options) {
			this.isZt=getApp().globalData.isZt
			this.isWhice=getApp().globalData.isWhice
			this.tabIndex=options.index
		},
		methods: {
			// 关闭
			closePop() {
				this.popupShow = false
			},
			// 弹窗关闭
			goSend(data) {
				this.popupShow = false
			},
			// 倒计时
			startCountdown() {
				this.djsTime=60
				this.timer = setInterval(() => {
					if (this.djsTime > 0) {
						this.djsTime--;
					} else {
						clearInterval(this.timer); // 倒计时结束，清除定时器
						this.timer = null;
					}
				}, 1000);
			},
			goTab(val) {
				this.tabIndex = val
				this.djsTime=60
				this.username = ''
				this.email = ''
				this.passWord = ''
				this.isPassWord = ''
			},
			goEmail() {
				this.isEmail = !this.isEmail
				this.username = ''
				this.email = ''
				this.passWord = ''
				this.isPassWord = ''
			},
			goisEmailZc() {
				this.isEmailZc = !this.isEmailZc
				this.username = ''
				this.email = ''
				this.passWord = ''
				this.isPassWord = ''
			},
			//注册
			async goRegister() {
				if (this.isEmailZc) {
					if (this.username.length < 4) {
						uni.showToast({
							title: '用户名长度为4-16',
							icon: 'none',
						})
						return
					}
				} else {
					const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
					if (reg.test(this.email) == false) {
						uni.showToast({
							title: '请输入正确的邮箱',
							icon: 'none',
						})
						return
					}

				}

				if (this.passWord.length < 8) {
					uni.showToast({
						title: '密码长度为8-20',
						icon: 'none',
					})
					return
				}
				if (this.passWord != this.isPassWord) {
					uni.showToast({
						title: '两次密码不一致',
						icon: 'none',
					})
					return
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token'),
						username: this.username,
						email: this.email,
						passwd: this.passWord,
						confirm_passwd: this.isPassWord,
					};
					const data = await updateUser(params);
					if (data.code == 1) {
						uni.navigateTo({
							url: '/pages/index/index'
						});
					}
					this.username = ''
					this.email = ''
					this.passWord = ''
					this.isPassWord = ''
					uni.showToast({
						title: data.msg,
						icon: 'none',
					})


				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			//登录
			async goLogin() {
				if (this.isEmailZc) {
					if (this.username.length < 4) {
						uni.showToast({
							title: '用户名长度为4-16',
							icon: 'none',
						})
						return
					}
				} else {
					const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
					if (reg.test(this.email) == false) {
						uni.showToast({
							title: '请输入正确的邮箱',
							icon: 'none',
						})
						return
					}

				}

				if (this.passWord.length < 8) {
					uni.showToast({
						title: '密码长度为8-20',
						icon: 'none',
					})
					return
				}
				if (this.passWord != this.isPassWord) {
					uni.showToast({
						title: '两次密码不一致',
						icon: 'none',
					})
					return
				}
				try {
					const params = {
						username: this.username,
						email: this.email,
						passwd: this.passWord,
					};
					const data = await dlLogin(params);
					if (data.code == 1) {
						uni.setStorageSync('token', data.data.token);
						uni.navigateTo({
							url: '/pages/index/index'
						});
					}
					this.username = ''
					this.email = ''
					this.passWord = ''
					this.isPassWord = ''
					uni.showToast({
						title: data.msg,
						icon: 'none',
					})


				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			// 发送验证码
			async goCode() {
				const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				if (reg.test(this.email) == false) {
					uni.showToast({
						title: '请输入正确的邮箱',
						icon: 'none',
					})
					return
				}
				try {
					const params = {
						accessToken: uni.getStorageSync('token_s'),
						email: this.email,
					};
					const data = await sendEmailCode(params);
					this.startCountdown()
					uni.showToast({
						title: data.msg,
						icon: 'none',
					})


				} catch (error) {
					console.error('请求失败:', error);
				}
			},
		  
		    //修改密码
		    async goChange() {
		    		const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		    		if (reg.test(this.email) == false) {
		    			uni.showToast({
		    				title: '请输入正确的邮箱',
		    				icon: 'none',
		    			})
		    			return
		    		}
					if (this.code.length!=6) {
						uni.showToast({
							title: '请输入正确验证码',
							icon: 'none',
						})
						return
					}
		    
		    	if (this.passWord.length < 8) {
		    		uni.showToast({
		    			title: '密码长度为8-20',
		    			icon: 'none',
		    		})
		    		return
		    	}
		    	if (this.passWord != this.isPassWord) {
		    		uni.showToast({
		    			title: '两次密码不一致',
		    			icon: 'none',
		    		})
		    		return
		    	}
		    	try {
		    		const params = {
		    			accessToken: uni.getStorageSync('token_s'),
		    			email: this.email,
		    			code: this.code,
		    			passwd: this.passWord,
		    		};
		    		const data = await updatePasswd(params);
		    		this.code = ''
		    		this.email = ''
		    		this.passWord = ''
		    		uni.showToast({
		    			title: data.msg,
		    			icon: 'none',
		    		})
		    
		    
		    	} catch (error) {
		    		console.error('请求失败:', error);
		    	}
		    }, 
		}
	}
</script>

<style lang="scss" scoped>
	.page {
		.noLogin {
			flex-direction: column;
            margin-top: 100rpx;
			.login_logo {
				width: 240rpx;
				height: 240rpx;
				margin-bottom: 60rpx;
			}

			.login_tab {
				gap: 48rpx;
				margin-bottom: 56rpx;

				.login_lable {
					font-size: 40rpx;
				}

				.login_lable_color {
					color: #BBBBBB;
				}

				.login_lable_color_a {
					color: #FC2067;
				}

			}

			.loginBox {
				width: calc(100% - 90rpx);

				.login_content {
					.login_content_szmm {
						font-size: 28rpx;
					}

					.login_content_li {
						margin: 56rpx 0;

						.login_userName {
							margin-bottom: 16rpx;

							.login_userName_left {
								.login_userName_title {
									font-size: 24rpx;
								}

								.login_userName_txt {
									font-size: 24rpx;
									color: #BBBBBB;
								}
							}

							.login_userName_right {
								font-size: 24rpx;
								text-decoration: underline;
								text-decoration-style: solid;
								text-decoration-offset: 0%;
								text-decoration-thickness: 0%;

							}

							.login_userName_rightBox {
								font-size: 24rpx;

								.login_userName_right {
									font-size: 24rpx;
									text-decoration: underline;
									text-decoration-style: solid;
									text-decoration-offset: 0%;
									text-decoration-thickness: 0%;

								}

								.login_userName_xhx {
									font-size: 24rpx;
									text-decoration: underline;
									text-decoration-style: solid;
									text-decoration-offset: 0%;
									text-decoration-thickness: 0%;

								}
							}


						}

						.sendCode {
							position: absolute;
							right: 0;
							top: 0;
							width: 178rpx;
							height: 100%;
							line-height: 88rpx;
							border-radius: 0 10rpx 10rpx 0;
							text-align: center;
						}

						.sendCodeBg {
							background: #E0E0E0;
							font-family: PingFang SC;
							font-weight: 600;
							font-style: Semibold;
							font-size: 24rpx;
							leading-trim: NONE;
							line-height: 100%;
							letter-spacing: 0%;
						}
					}
				}

				.loginBtn {
					width: 100%;
					height: 100rpx;
					font-size: 32rpx;
					border-radius: 16rpx;
				}
			}
		}
	}
</style>