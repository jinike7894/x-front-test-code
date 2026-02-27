<template>
	<view>
		<view class="pagination">
			<!-- 上一页 -->
			<view class="nav flex_justifycenter text_600" :class="{ disabled: currentPage === 1 }" @click="goPrev">
				<image src="/static/common/pleft.png" class="navImg"></image>
				上一页
			</view>

			<!-- 首页 -->
			<!-- <text class="pages flex_justifycenter"  :class="{ active: currentPage === 1 }" @click="goPage(1)">
		  1
		</text> -->

			<!-- 左侧省略号 -->
			<!-- <text v-if="startPage > 2" class="ellipsis">...</text> -->

			<!-- 中间页码（已过滤掉首页和尾页） -->
			<text v-for="page in pages" :key="page" class="pages flex_justifycenter text_600"
				:class="{ active: page === currentPage }" @click="goPage(page)">
				{{ page }}
			</text>

			<!-- 右侧省略号 -->
			<!-- <text v-if="endPage < totalPage - 1" class="ellipsis">...</text> -->

			<!-- 尾页 -->
			<!-- <text v-if="totalPage !== 1" class="pages flex_justifycenter text_600" :class="{ active: currentPage === totalPage }"
		  @click="goPage(totalPage)">
		  {{ totalPage }}
		</text> -->

			<!-- 下一页 -->
			<view class="nav flex_justifycenter text_600" :class="{ disabled: currentPage === totalPage }"
				@click="goNext">
				下一页
				<image src="/static/common/pright.png" class="navImg"></image>
			</view>
		</view>
		<view class="goPage flex_justifycenter text_600">
			当前<span class="dqy">{{currentPage}}</span>/{{ totalPage }}页 
			<input class="input text_400" v-model="goPa" maxlength="4" type="number"/> 
			<view class="go text_600 flex_justifycenter" @click="goPages()">go</view>
		</view>
	</view>

</template>

<script>
	export default {
		name: 'Pagination',
		props: {
			currentPage: {
				type: Number,
				default: 1
			},
			totalPage: {
				type: Number,
				default: 1
			}
		},
		data(){
			return{
				goPa:'',
			}
		},
		computed: {
			startPage() {
				return Math.max(2, this.currentPage - 1);
			},
			endPage() {
				return Math.min(this.totalPage - 1, this.currentPage + 1);
			},
			 pages() {
			    const pages = [];
			
			    // 确定起始页
			    let start = this.currentPage - 1;
			    let end   = this.currentPage + 1;
			
			    // 边界处理：保证始终是 3 个页码
			    if (this.currentPage <= 2) {
			      start = 1;
			      end = 3;
			    } else if (this.currentPage >= this.totalPage - 1) {
			      start = this.totalPage - 2;
			      end = this.totalPage;
			    }
			
			    // 生成页码数组
			    for (let i = start; i <= end; i++) {
			      if (i >= 1 && i <= this.totalPage) {
			        pages.push(i);
			      }
			    }
			
			    return pages;
			  }
		},
		methods: {
			goPages(){
				if(this.goPa>0 && this.goPa<this.totalPage+1){
					this.$emit('change', this.goPa);
				}else{
					uni.showToast({
					  title: '页码超出范围',
					  icon: 'none',
					  })
				}
			},
			goPage(page) {
				if (page !== this.currentPage) {
					this.$emit('change', page);
				}
			},
			goPrev() {
				if (this.currentPage > 1) {
					this.$emit('change', this.currentPage - 1);
				}
			},
			goNext() {
				if (this.currentPage < this.totalPage) {
					this.$emit('change', this.currentPage + 1);
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.pagination {
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		font-size: 28rpx;
		padding: 20rpx 0;
	}
	.goPage{
		font-size: 24rpx;
		color: $font-black;
		.dqy{
			color: $font-black;
		}
		.go{
			margin-left: 20rpx;
			width: 68rpx !important;
			height: 68rpx !important;
			background: $zqyx-border;
			border-radius: 10rpx;
		}
		.input{
			font-size: 24rpx;
			text-align: center;
			border-radius: 10rpx;
			margin-left: 20rpx;
			width: 100rpx;
			height: 68rpx;
			border: 1px solid $zqyx-border;
		}
	}

	.pages {
		width: 68rpx !important;
		height: 68rpx !important;
		margin: 0 5rpx;
		border-radius: 10rpx;
		border: 1px solid $zqyx-border;
		color: $font-black;
	}

	.nav {
		height: 68rpx !important;
		padding: 0 12rpx;
		margin: 0 5rpx;
		border-radius: 10rpx;
		border: 1px solid $zqyx-border;
		color: $font-black;

		.navImg {
			width: 36rpx;
			height: 36rpx;
		}

		;
	}

	.pages.active {
		width: 68rpx !important;
		height: 68rpx !important;
		background: $zqyx-border;
		font-weight: bold;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.nav.disabled {
		color: $font-black;
	}

	.nav span {
		display: inline-block;
		text-align: center;
		line-height: 40px;
		/* 高度和行高一致即可垂直居中 */
	}


	.ellipsis {
		padding: 0 10rpx;
		color: $font-black;
	}
</style>