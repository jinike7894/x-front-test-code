import { channelCodes } from '@/utils/api.js'
// import { config } from '/static/config.json'

/**
 * 获取 URL hash 中的参数值
 */
function getHashParam(name) {
  const hash = window.location.hash;
  const query = hash.includes('?') ? hash.split('?')[1] : '';
  const params = new URLSearchParams(query);
  return params.get(name);
}

/**
 * 注入渠道统计脚本（通过接口获取）
 */
export async function injectChannelCode() {
  const MAX_RETRIES = 5;
  let attempt = 0;
  let success = false;
  let res = null;

  const channelCode = getApp()?.globalData?.channelCode || '1';
  const params = { code: channelCode };

  while (attempt < MAX_RETRIES && !success) {
    try {
      res = await channelCodes(params);
      success = true;
    } catch (error) {
      attempt++;
      console.warn(`获取渠道码失败，重试中（${attempt}/${MAX_RETRIES}）...`);
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  if (!success) {
    console.error('获取渠道码失败，已重试 5 次');
    return;
  }

  const html = res?.data?.statistics_code;
  if (!html) return;

  const regex = /hm\.src\s*=\s*["']([^"']+)["']/g;
  const srcList = [...html.matchAll(regex)].map(m => m[1]);

  srcList.forEach(src => {
    const script = document.createElement('script');
    script.src = src;
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript.parentNode.insertBefore(script, firstScript);
  });
}


export function hasBaiduStatCookie() {
  if (typeof document === "undefined" || !document.cookie) {
    return false; // 非浏览器环境 或 没有任何 cookie
  }
  const name = "baiduStat=";
  const cookies = document.cookie.split(";");
  for (let i = 0; i < cookies.length; i++) {
    const c = cookies[i].trim();
    if (c.indexOf(name) === 0) {
      return true;
    }
  }
  return false;
}

/**
 * 执行百度统计打点（固定 + 渠道）
 */
export async function baiduTongji(channelCode = '1') {
  const timestamp = Date.now();
  const currentUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent(document.title);
  
  const fixedSi = localStorage.getItem('tjNum');
  if (fixedSi) {
    const fixedGif = `https://hm.baidu.com/hm.gif?si=${fixedSi}&ts=${timestamp}&u=${currentUrl}&tt=${pageTitle}`;
    const img = document.createElement('img');
    img.src = fixedGif;
    img.style.display = 'none';
    document.body.appendChild(img);
  } else {
    console.warn('未配置固定统计 ID（tjNum）');
  }

  // ✅ 渠道脚本逻辑
  const jsUrl = `/scripts/${channelCode}.js`;
  try {
    const res = await fetch(jsUrl);
    const jsText = await res.text();

    const regex = /hm\.src\s*=\s*["']([^"']+)["']/g;
    const hmSrcList = [...jsText.matchAll(regex)].map(m => m[1]);

    hmSrcList.forEach(jsSrc => {
      const match = jsSrc.match(/\?([a-zA-Z0-9]+)/);
      if (match && match[1]) {
        const si = match[1];
        const gifSrc = `https://hm.baidu.com/hm.gif?si=${si}&ts=${timestamp}&u=${currentUrl}&tt=${pageTitle}`;
        const img = document.createElement('img');
        img.src = gifSrc;
        img.style.display = 'none';
        document.body.appendChild(img);
      }
    });
  } catch (err) {
    console.error(`渠道脚本加载失败：${jsUrl}`, err);
  }
}
