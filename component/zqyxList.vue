<template>
	<view class="marquee" v-if="ggList.length>0">
		<!-- ggList.length>0 -->
		<view class="close" @click="gofloat()">
			<u-icon name="close-circle-fill" color="#FF0000" size="28"></u-icon>
		</view>
		<view class="marquee-content flex_center">
			<!-- 第一份列表 -->
			<view v-for="(item,index) in ggList" :key="'a'+index" class="jggList yhclggsj"
				@click="goUrl(item.androidurl,item.id)">
				<image :src="item.imgs" class="ggImg list_b_img_bgs "></image>
				<view class="ggTxt font_600 font_allfff">{{ item.name }}</view>
			</view>

			<!-- 第二份列表（复制一份，保证无缝衔接） -->
			<view v-for="(item,index) in ggList" :key="'b'+index" class="jggList yhclggsj"
				@click="goUrl(item.androidurl,item.id)">
				<image :src="item.imgs" class="ggImg list_b_img_bgs"></image>
				<view class="ggTxt font_600 font_allfff">{{ item.name }}</view>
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
		decryptImage
	} from "@/utils/decryptImage.js";
	import {
		products
	} from '/utils/api.js';
	export default {
		data() {
			return {
				ggList: [],
			}
		},
		mounted() {
			if (getApp().globalData.floatList.length > 0) {
				this.ggList=[]
				this.ggList =this.shuffleArray(getApp().globalData.floatList) 
			} else {
				this.getproducts(140)
			}
		},
		methods: {
			shuffleArray(arr) {
				for (let i = arr.length - 1; i > 0; i--) {
					const j = Math.floor(Math.random() * (i + 1)); // 随机索引
					[arr[i], arr[j]] = [arr[j], arr[i]]; // 交换
				}
				return arr;
			},
			// 跳转
			goUrl(url, vid) {
				window.open(url)
				getroiClick(vid)
			},
			gofloat() {
				sessionStorage.setItem('floatShow', false)
				this.$emit('closeFloat', 'false');
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 140) {
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.ggList = data.data.list
						getApp().globalData.floatList = this.ggList
						for (const itema of this.ggList) {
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
		}
	}
</script>
<style lang="scss" scoped>
	.marquee {
		width: 100%;
		overflow: hidden;
		background: rgba(0, 0, 0, 0.80);
		color: #fff;
		height: 206rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		position: fixed;
		bottom: 90rpx;
		z-index: 99;

		.close {
			width: 60rpx;
			height: 60rpx;
			position: absolute;
			top: 0rpx;
			right: 0rpx;
			z-index: 99;
		}

		.marquee-content {
			white-space: nowrap;
			animation: scrollRight 30s linear infinite;
			gap: 16rpx;

			.jggList {
				display: flex;
				justify-content: center;
				align-items: center;
				flex-direction: column;

				.ggImg {
					width: 108rpx;
					height: 108rpx;
					border-radius: 20rpx;
				}

				.ggTxt {
					font-size: 22rpx;
					text-align: center;
				}
			}
		}
	}



	@keyframes scrollRight {
		from {
			transform: translateX(0);
		}

		to {
			transform: translateX(-40%);
		}
	}
</style>