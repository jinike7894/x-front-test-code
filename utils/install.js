import CryptoJS from 'crypto-js'
import { install } from './api.js'

const INSTALL_FLAG_KEY = 'install_flag'
const CACHE_DURATION = 0.2*60* 1000 // 3分钟有效期

/**
 * 检查是否已安装（缓存未过期）
 */
function hasRecentInstall() {
  const raw = sessionStorage.getItem(INSTALL_FLAG_KEY)
  if (!raw) return false

  try {
    const data = JSON.parse(raw)
    if (Date.now() > data.expireAt) {
      sessionStorage.removeItem(INSTALL_FLAG_KEY)
      return false
    }
    return true
  } catch (e) {
    sessionStorage.removeItem(INSTALL_FLAG_KEY)
    return false
  }
}

/**
 * 设置安装标记，3分钟后失效
 */
function markInstalled() {
  const data = {
    installed: true,
    expireAt: Date.now() + CACHE_DURATION
  }
  sessionStorage.setItem(INSTALL_FLAG_KEY, JSON.stringify(data))
}

/**
 * 安全调用 install 接口，仅在未安装时触发
 * @param {number} retryCount - 最大重试次数
 */
export async function getInstall() {
	return
	// retryCount = 1
  if (hasRecentInstall()) {
    return
  }

  const urlParams = new URLSearchParams(window.location.search)
  const raw = urlParams.get('channelCode') || '1'
  const channelCode = raw.replace(/\.html$/, '')
  const subid = raw.split('.')[0]

  const inner = CryptoJS.SHA1('rinimei' + channelCode + subid).toString()
  const outer = CryptoJS.SHA1('rinimei' + inner).toString()
  const sign = outer

  const params = {
    ua: navigator.userAgent,
    channel: channelCode,
    width: window.innerWidth,
    height: window.innerHeight,
    linkId: channelCode,
    sign
  }

  try {
    const data = await install(params)
    // markInstalled() // 设置3分钟标记
    return data
  } catch (error) {
    console.error('❌ install 请求失败:', error)

    if (retryCount > 0) {
      console.warn(`🔁 重试中... 剩余次数：${retryCount}`)
      return await getInstall(retryCount - 1)
    } else {
      console.error('🚫 所有重试失败，放弃请求')
      return null
    }
  }
}
