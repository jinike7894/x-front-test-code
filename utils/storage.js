// utils/storage.js

// 设置带过期时间的存储（固定 1 小时）
export function setWithExpiry(key, value) {
	const now = Date.now();
	const ttl = 60 * 60 * 1000; // 1小时 = 3600000 毫秒
	const item = {
		value,
		expiry: now + ttl
	};
	localStorage.setItem(key, JSON.stringify(item));
}

export function getWithExpiry(key) {
  const itemStr = localStorage.getItem(key);
  if (!itemStr) {
    return null;
  }
  try {
    const item = JSON.parse(itemStr);
    const now = Date.now();
    if (now > item.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return item.value;
  } catch (e) {
    console.warn("存储内容不是合法 JSON:", itemStr);
    return null; // 不要返回原始字符串，避免类型混乱
  }
}
