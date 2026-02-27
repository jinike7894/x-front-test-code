import decryptAES from "./cryptoJS.js"; // AES 解密函数

// 图片 js css 域名
let baseURL = '';
let baseURLs='';
let baseURLPromise = null;
let lastTimestamp = null;

// 获取带时间戳的 config.json URL（每15分钟变化一次）
function getTimestampedConfigURL() {
  const now = new Date();
  const timestamp = Math.floor(now.getTime() / 1000);
  const interval = 900; // 15分钟 = 900秒
  const rounded = Math.floor(timestamp / interval) * interval;

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateStr = `${year}${month}${day}`;

  return {
    url: `/static/config.json?v=${dateStr}_${rounded}`,
    timestamp: rounded
  };
}

// 加载 baseURL，每个时间戳只请求一次
const loadBaseURL = async () => {
  const { url, timestamp } = getTimestampedConfigURL();

  // 如果时间戳没变，且已有结果，直接返回
  if (timestamp === lastTimestamp && baseURL) {
    return baseURL;
  }

  // 如果已有请求在进行中，等待它完成
  if (baseURLPromise) return baseURLPromise;

  // 发起新请求
  baseURLPromise = fetch(url)
    .then(res => {
      if (!res.ok) throw new Error('配置文件加载失败');
      return res.json();
    })
    .then(config => {
      baseURL = config.hjgjhb;
	  baseURLs=config.issmssgUrl
      lastTimestamp = timestamp;
      baseURLPromise = null;
	 localStorage.setItem('tjNum', config.tjNum);
      return baseURL;
    })
    .catch(err => {
      console.error('配置加载失败:', err);
      baseURLPromise = null;
      throw new Error('无法加载 baseURL');
    });

  return baseURLPromise;
};

// 页面打开时立即调用一次
loadBaseURL();

// 每15分钟自动调用一次（只在时间戳变化时请求）
// setInterval(() => {
//   loadBaseURL().then(url => {
//     console.log('当前 baseURL:', url);
//   });
// }, 900000); // 15分钟 = 900000 毫秒




// 请求封装
const request = async (options) => {
	 await loadBaseURL(); // 等待配置加载完成
  const imgUrl = baseURLs;

  // 模拟取消机制（uni.request 不支持 signal，但我们可以提前 reject）
  if (options.signal && options.signal.aborted) {
    return Promise.reject(new Error('请求已取消'));
  }

  return new Promise((resolve, reject) => {
    const headers = options.headers || {};
    headers['Content-Type'] = 'application/x-www-form-urlencoded';

    // token 校验
    if (options.needToken !== false) {
      const token = uni.getStorageSync('token');
      if (!token) {
        uni.showToast({
          title: '请先登录',
          icon: 'none'
        });
        reject('未登录');
        return;
      }
    }

    const requestTask = uni.request({
      url: imgUrl + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: headers,
      success: (res) => {
        if (res.statusCode === 200) {
          try {
            const secretKey = "=^%7@84%0^!8892-"; // 与后端保持一致
            const responseData = decryptAES(res.data, secretKey);
            resolve(JSON.parse(responseData));
          } catch (e) {
            console.error('解密失败:', e);
            uni.showToast({
              title: '数据解析错误',
              icon: 'none'
            });
            reject('解密失败');
          }
        } else {
          
          reject(res.data);
        }
      },
      fail: (err) => {
        if (options.signal && options.signal.aborted) {
          console.warn('请求被主动取消');
          reject(new Error('请求已取消'));
        } else {
          uni.showToast({
            title: '网络错误',
            icon: 'none'
          });
          reject(err);
        }
      }
    });

    // 如果 signal 存在，监听取消
    if (options.signal) {
      options.signal.addEventListener('abort', () => {
        try {
          requestTask.abort(); // 虽然不一定生效，但可以尝试
        } catch (e) {
          console.warn('无法中断 uni.request:', e);
        }
      });
    }
  });
};

export {
  loadBaseURL,
  baseURL
};
export default request;
