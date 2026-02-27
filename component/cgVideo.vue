<template>
	<view class="video-wrapper">
		<div id='player'></div>
	</view>
</template>

<script>
	import Hls from 'hls.js';
	import Player from 'xgplayer';
	import HlsPlugin from 'xgplayer-hls';
	import 'xgplayer/dist/index.min.css';
	import {
		decryptImage
	} from "@/utils/decryptImage.js";
	export default {
		name: 'cgVideo',
		props: {
			url: { 
				type: String,
				required: ''
			},
			width: {
				type: String,
				default: '100%'
			},
			height: {
				type: String,
				default: '300px'
			},
			index: {
				type: Number,
				default: 0,
			},
		},
		data() {
			return {
				player: null,
				urlShare: '',
				videoId:'',
				
			};
		},
		computed: {
			
		},
		mounted() {
			
			
			
		},
		mounted() {
			const element = document.getElementById('player'); // 或其他选择器
			element.setAttribute('id', 'player' + this.index);
		    this.videoId='player' + this.index
			this.urlShare = window.location.hostname
			this.initPlayer(this.url)
		},
		watch: {
			url(newVal, oldVal) {
				this.initPlayer(newVal)
			}
		},
		methods: {
			// 视频
			initPlayer(url) {
				if (url) {
					const isAndroid = /Android/.test(navigator.userAgent) && /Linux/.test(navigator.platform);
					if (isAndroid) {
			
						this.player = new Player({
							id: "player"+this.index,
							url: url, // 替换为你的 m3u8 地址
							playsinline: true,
							// forceEnableHls: true, // 强制启用 HLS
							// plugins: [HlsPlugin], // 使用 HLS 插件
							autoplay: false,
							fluid: false,
							isLive: false, // 是否为直播流
							width: '100%',
							height: 260,
							keyboard: {
								seekStep: 10, // 每次快进/后退的秒数，单位：秒
								keyCodeMap: {
									left: {
										code: 37,
										action: 'seekBack'
									}, // ← 后退
									right: {
										code: 39,
										action: 'seek'
									} // → 快进
								}
							},
						});
					} else {
						this.player = new Player({
							id: "player"+this.index,
							url: url, // 替换为你的 m3u8 地址
							playsinline: true,
							forceEnableHls: true, // 强制启用 HLS
							plugins: [HlsPlugin], // 使用 HLS 插件
							autoplay: false,
							fluid: false,
							isLive: false, // 是否为直播流
							width: '100%',
							height: 260,
							keyboard: {
								seekStep: 10, // 每次快进/后退的秒数，单位：秒
								keyCodeMap: {
									left: {
										code: 37,
										action: 'seekBack'
									}, // ← 后退
									right: {
										code: 39,
										action: 'seek'
									} // → 快进
								}
							},
						});
					}
			
					this.player.resize(); // 重新计算播放器大小
			
					this.player.on('play', () => {
						this.$emit('triggerEvent', true)
						this.stopShow=false
					});
					this.player.on('pause', () =>{
						this.$emit('triggerEvent', false)
						this.stopShow=true
					} );
					this.player.on("ready", () => {
						const videoEl = document.querySelector("video");
						if (videoEl) {
							videoEl.style.width = "100%";
							videoEl.style.height = "100%";
							videoEl.style.objectFit = "contain";
						}
					});
				}
			
			
			},
		}
	};
</script>

<style lang="scss" scoped>
	#player {
		width: 100% !important;
		height: calc(100vh - 0rpx);
		object-fit: contain !important; // 或者 `cover`，具体看需求

	}

	#player .xgplayer-container video {
		width: 100% !important;
		height: 100vh !important;
		object-fit: contain !important;
	}

	.video-wrapper {
		display: flex;
		justify-content: center;
		align-items: center;
		width: 100%;
		padding: 20rpx 0;

		.jb_t {
			z-index: 999999999;
			width: 100%;
			height: 296rpx;
			opacity: 0.8;
			background: linear-gradient(180deg, #111 0%, rgba(17, 17, 17, 0.00) 100%);
			position: absolute;
			top: 0;
		}

		.jb_b {
			// z-index: 999999999;
			width: 100%;
			height: 296rpx;
			opacity: 0.8;
			background: linear-gradient(0deg, #111 0%, rgba(17, 17, 17, 0.00) 100%);
			position: absolute;
			bottom: 0;
		}

		.vlog_txt {
			z-index: 999999999;
			width: calc(100% - 40rpx);
			position: absolute;
			bottom: 150rpx;
			font-size: 24rpx;
			color: #fff;
			padding: 20rpx;
		}

		.likeBox {
			position: absolute;
			right: 20rpx;
			top:45%;

			.like {
				display: flex;
				flex-direction: column;
				align-items: center;
				.icon{
					margin-top:32rpx;
				}
				.share{
					width: 64rpx;
					height:64rpx;
				}

				.likeTxt {
					font-size: 24rpx;
					color: #fff;
					padding: 10rpx 0;
				}
			}
		}
	}

	video {
		object-fit: contain;
	}
</style>