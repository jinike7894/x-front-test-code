<template>
	<!-- 九宫格 -->
	<view class="jgg page_zy" v-if="jggList.length>0">
		<view class="ggTitle page_sx flex_center text_600" v-if="title">
			<view class="ggHr"></view>
			推荐APP
		</view>
		<view class="gird6">
			<view class="jgg_list flex_justifycenter yhclggsj" v-for="(item,index) in jggList" :key="index"
				@click="goUrl(item.androidurl,item.id)">
				<image :src="item.imgs" class="jggImg list_b_img_bgs"></image>
				<view class="jggName text_400">{{item.name}}</view>
			</view>
		</view>
		
	</view>
</template>

<script>
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	import {
		baseURL,
	} from "@/utils/http.js";
	import {
		products,
		clickRecord
	} from '/utils/api.js';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	import CryptoJS from "crypto-js";
	export default {
		props: {
			// 父组件传过来的id
			id: {
				type: Number,
				default: 0,
			},
			title:{
				type: Boolean,
				default: false,
			}
		},
		data() {
			return {
				jggList: []
			}
		},
		mounted() {
			this.getproducts(this.id)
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
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.jggList = data.data.list
						for (const itema of this.jggList) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}

				} catch (error) {}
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
				} catch (error) {
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.jgg{
		display: flex;
		flex-direction: column;
	}
	.ggTitle{
		font-size: 28rpx;
		.ggHr{
			width: 6rpx;
			height: 30rpx;
			border-radius: 4rpx;
			background: #FC2067;
			margin-right: 16rpx;
		}
	}
	.jgg_list {
		flex-direction: column;

		.jggImg {
			width: 108rpx;
			height: 108rpx;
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
</style>