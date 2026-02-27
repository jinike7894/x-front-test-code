<template>
	<view class="zqyx" v-if="jptjList.length>0">
		<image src="/static/topgg/jptjTitle.png" class="titleImg"></image>
		<view class="zqyx_c gird2">
			<view class="zqyx_li flexBox" @click="goUrl(item.androidurl,item.id)" v-for="(item,index) in jptjList"
				:key="index">
				<image :src="item.imgs" class="zqyx_li_tx"></image>
				<view class="zqyx_right">
					<view class="zqyx_r_name text_600">{{item.name}}</view>
					<view class="zqyx_r_txt text_400">{{item.txt}}</view>
					<view class="zqyx_r_btn text_center">立即游戏</view>
				</view>
			</view>
		</view>
	</view>
	<view class="dzyx " v-if="dzyxList.length>0">
		<image src="/static/topgg/dzyxTitle.png" class="titleImg"></image>
		<view class="zqyx_c gird5">
			<view class="dzyx_li flex_column" @click="goUrl(item.androidurl,item.id)" v-for="(item,index) in dzyxList"
				:key="index">
				<image :src="item.imgs" class="dzyx_li_img list_b_img_bgh"></image>
				<view class="dzyx_li_name text_400">{{item.name}}</view>
				<view class="dzyx_li_btn flex_justifycenter text_400">进入</view>
			</view>
		</view>
	</view>
	<view class="dzyx " v-if="qpyxList.length>0">
		<image src="/static/topgg/qpyxTitle.png" class="titleImg"></image>
		<view class="zqyx_c gird5">
			<view class="dzyx_li flex_column" @click="goUrl(item.androidurl,item.id)" v-for="(item,index) in qpyxList"
				:key="index">
				<image :src="item.imgs" class="dzyx_li_img list_b_img_bgh"></image>
				<view class="dzyx_li_name text_400">{{item.name}}</view>
				<view class="qpyx_li_btn flex_justifycenter text_400">进入</view>
			</view>
		</view>
	</view>
	<view class="dzyx " v-if="cpyxList.length>0">
		<image src="/static/topgg/cpyxTitle.png" class="titleImg"></image>
		<view class="zqyx_c gird5">
			<view class="dzyx_li flex_column" @click="goUrl(item.androidurl,item.id)" v-for="(item,index) in cpyxList"
				:key="index">
				<image :src="item.imgs" class="dzyx_li_img list_b_img_bgh"></image>
				<view class="dzyx_li_name text_400">{{item.name}}</view>
				<view class="cpyx_li_btn flex_justifycenter text_400">进入</view>
			</view>

		</view>
	</view>

</template>

<script>
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		products
	} from '/utils/api.js';
	export default {
		data() {
			return {
				jptjList: [],
				dzyxList: [],
				qpyxList: [],
				cpyxList: [],
			}
		},
		mounted() {
			this.getproducts(158)
			this.getproducts(159)
			this.getproducts(160)
			this.getproducts(161)
		},
		methods: {
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 158) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.jptjList = data.data.list
						for (const itema of this.jptjList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					} else if (val == 159) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.dzyxList = data.data.list
						for (const itema of this.dzyxList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					} else if (val == 160) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.qpyxList = data.data.list
						for (const itema of this.qpyxList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
					} else if (val == 161) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.cpyxList = data.data.list
						for (const itema of this.cpyxList) {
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
				} catch (error) {
					console.error('请求失败:', error);
				}
			},
			goUrl(url, vid) {
				window.open(url)
				getroiClick(vid)
			},
		}
	}
</script>

<style lang="scss" scoped>
	.zqyx {
		padding: 22rpx 24rpx 0 24rpx;

		.titleImg {
			width: 100%;
			height: 140rpx;
		}

		.zqyx_c {
			border-radius: 20rpx;
			background: #FFF;
			padding: 16rpx 8rpx;
			z-index: 99;
			position: relative;
			margin-top: -20px;

			.zqyx_li {
				padding: 20rpx 12rpx;
				border-radius: 10rpx;
				background: #FFF2F7;

				.zqyx_li_tx {
					border-radius: 20rpx;
					width: 120rpx;
					height: 120rpx;
					margin-right: 16rpx;
				}

				.zqyx_right {
					.zqyx_r_txt {
						margin: 4rpx 0 8rpx 0;
						color: #666;
						font-size: 24rpx;
					}

					.zqyx_r_btn {
						width: 140rpx;
						height: 48rpx;
						line-height: 48rpx;
						font-size: 24rpx;
						color: #FFFFFF;
						border-radius: 44rpx;
						background: linear-gradient(90deg, #2F56FF 0%, #24B7DD 100%), linear-gradient(90deg, #FF512F 0%, #DD2476 100%), #D9D9D9;
					}
				}

			}
		}
	}

	.dzyx {
		padding: 0rpx 24rpx;

		.titleImg {
			width: 100%;
			height: 140rpx;
		}

		.zqyx_c {
			border-radius: 20rpx;
			background: #FFF;
			padding: 16rpx 8rpx;
			z-index: 99;
			position: relative;
			margin-top: -20px;

			.dzyx_li {
				.dzyx_li_img {
					width: 124rpx;
					height: 124rpx;
					border-radius: 20rpx;
				}

				.dzyx_li_name {
					line-height: 24rpx;
					margin: 4rpx 0 12rpx 0;
					font-size: 24rpx;
					color: #333333;
				}

				.dzyx_li_btn {
					width: 108rpx;
					height: 44rpx;
					background: #EA8C6E;
					font-size: 24rpx;
					color: #FFFFFF;
					border-radius: 20rpx;
				}

				.qpyx_li_btn {
					width: 108rpx;
					height: 44rpx;
					background: #65BF71;
					font-size: 24rpx;
					color: #FFFFFF;
					border-radius: 20rpx;
				}

				.cpyx_li_btn {
					width: 108rpx;
					height: 44rpx;
					background: #9A6CEB;
					font-size: 24rpx;
					color: #FFFFFF;
					border-radius: 20rpx;
				}
			}
		}
	}
</style>