export const decryptImageH5 = (url, callback) => {
  fetch(url)
    .then((response) => response.arrayBuffer())
    .then((buffer) => {
      const encryptedData = new Uint8Array(buffer); // 将数据转换为字节数组
      const decryptedData = encryptedData.map(byte => byte ^ 0x13); // 执行 XOR 解密
      const blob = new Blob([decryptedData], { type: 'image/jpeg' });
      const objectURL = URL.createObjectURL(blob); // 生成图片 URL
      callback(objectURL); // 返回解密后的图片 URL
    })
    .catch((err) => {
      console.error('图片解密失败:', err);
    });
};
