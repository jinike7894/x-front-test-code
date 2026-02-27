<template>
	<view  class="pageBg" ></view>
</template>

<script>
	import {
		getroiClick
	} from '@/utils/clickLog.js';
	export default {
		data() {
			return {
				isPageBg:888,
			}
		},
		mounted() {
			// if(getApp().globalData.dhList.length>0){
			// 	const randomIndex = Math.floor(Math.random() * getApp().globalData.dhList.length);
			// 	getroiClick(getApp().globalData.dhList[randomIndex].id)
			// 	window.location.href =getApp().globalData.dhList[randomIndex].androidurl
			// }
		},
		methods: {
			// goUrl() {
				
			// },
		}
	}
</script>

<style lang="scss" scoped>
	.pageBg {
		// position: absolute;
		// z-index: 99999999999;
		// width: 100%;
		// height: 100vh;
		// top: 0;
	}
</style>