<template>
	<view class="zqPage flex_center">
		<view class="container page_sx" v-if="type==0 && bannerlist.length>0">
			<u-swiper :list="bannerlist" circular :autoplay="true" :height="110" :radius="10" @change="onChange"
				class="bannerBox">
				<template #default="{ item, index }">
					<view class="yhclggsj" @click="goUrl(item.androidurl,item.id)">
						<image :src="item.imgs" class="list_b_img_bgh bannerImg" mode="widthFix" />
					</view>
				</template>
			</u-swiper>
		</view>
		<!-- && wzggList.length>0 -->
		<view class="flexBox wzgg" v-if="type==1 ">
			<span class=" text_400 page_zy ggLi yhclggsj" @click="goUrl(item.androidurl,item.id)"
				v-for="(item,index) in wzggList.slice(0,3)" :key="index"
				:style="{ background: colors[index] }">{{item.name}}</span>
		</view>
		<view class="flexBox wzgg" style="margin-top: 16rpx;" v-if="type==2">
			<view class="border_1px ssgg page_pd ggLi yhclggsj" @click="goUrl(item.androidurl,item.id)"
				v-for="(item,index) in wzggList" :key="index">{{item.name}}</view>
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
		props: {
			// 大图展示
			type: {
				type: Number,
				default: 0,
			},
		},
		data() {
			return {
				bannerlist: [],
				currentSwiper: 0,
				wzggList: [],
				colors: ['#082DE7', '#F14C15', '#E705D8'] // 三种颜色
			}
		},
		mounted() {
			if (getApp().globalData.gghfList.length > 0) {
				this.bannerlist = this.shuffleArray(getApp().globalData.gghfList)
			}
			if (getApp().globalData.zqList.length > 0) {
				this.wzggList = this.shuffleArray(getApp().globalData.zqList)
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
			onChange(e) {
				this.currentSwiper = e.current;
			},
			// 跳转
			goUrl(url, id) {
				window.open(url)
				getroiClick(id)
			},
			async getproducts(val) {
				try {
					const params = {
						page: 1,
						limit: 200,
						pid: val,
					};
					const data = await products(params);
					if (val == 14) {
						// 轮播图
						data.data.list.forEach(item => {
							item.imgs = baseURL + item.img
						})
						this.bannerlist = this.shuffleArray(data.data.list);
						for (const itema of this.bannerlist) {
							try {
								const {
									url
								} = await decryptImage(itema.imgs);
								itema.imgs = url; // 更新图片 URL

							} catch (decryptError) {
								console.error("图片解密失败:", decryptError);
							}
						}
						getApp().globalData.gghfList = this.bannerlist
					} else if (val == 145) {
						getApp().globalData.zqList = data.data.list
						this.wzggList = this.shuffleArray(data.data.list)
					}

				} catch (error) {}
			},
			onChange(e) {
				this.currentSwiper = e.current;
			},
		}
	}
</script>

<style lang="scss" scoped>
	.wzgg {
		// margin-top: 16rpx;
		margin-left: 40rpx;
		gap: 8rpx;

		.ggLi {
			color: $primary-color;
			text-align: center;
			font-family: "PingFang SC";
			font-size: 24rpx;
			font-style: normal;
			font-weight: 400;
			line-height: normal;
			height: 34rpx;
			line-height: 34rpx;
			padding: 0 16rpx;
			border-radius: 20rpx;
		}

		.ssgg {
			border: 2rpx solid #2036FC;
			font-size: 26rpx;
			color: #2036FC;
			// height: 34rpx;
			// line-height: 34rpx;
			border-radius: 40rpx;
			padding: 12rpx 24rpx !important;
		}
	}

	.container {
		.bannerBox {
			background: $color-bg !important;
			width: 100% !important;
			aspect-ratio: 375 / 115;
			border-radius: 20rpx;
			object-fit: cover;
			height: 220rpx !important;

			.bannerImg {
				width: 100% !important;
				height: 220rpx !important;
				object-fit: cover;
				aspect-ratio: 375 / 115 !important;

			}

			.bannerImg ::v-deep img {
				width: 100% !important;
				height: 220rpx !important;
				aspect-ratio: 375 / 115 !important;
				object-fit: cover !important;
			}
		}
	}
</style>