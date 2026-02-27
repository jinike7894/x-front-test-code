import { login } from '@/utils/api.js';

const fetchPublicData = async (deviceId) => {
  try {
    const url = window.location.href;
    const matchPid = url.match(/pid=([^&]+)/);
    const channelCode = new URLSearchParams(url.split('?')[1]).get("channelCode") || 1;
    const pid = matchPid ? matchPid[1] : 0;

    const deviceInfo = uni.getSystemInfoSync();
    const model = deviceInfo.osName;

    const params = {
      unique_code: uni.getStorageSync('fingerprint'),
      model,
      channelCode,
      pid
	 
    };

    const data = await login(params);
    uni.setStorageSync('token', data.data.token);
    uni.switchTab({ url: '/pages/video/index' });

    

    return data;
  } catch (error) {
    console.error('获取公共数据失败:', error);
    throw error;
  }
};

export default fetchPublicData;
