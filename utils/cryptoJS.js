import CryptoJS from "crypto-js";

// AES-128-ECB 解密函数
const decryptAES = (encryptedText, key) => {
  try {
    // 检查密钥长度（AES-128 需要 16 字节）
    if (key.length !== 16) {
      throw new Error("密钥长度错误！AES-128 需要 16 字节的密钥");
    }

    const keyUtf8 = CryptoJS.enc.Utf8.parse(key);

    // 先 Base64 解码（避免数据格式错误）
    const encryptedBase64 = CryptoJS.enc.Base64.parse(encryptedText.trim());

    // 解密
    const decryptedBytes = CryptoJS.AES.decrypt(
      { ciphertext: encryptedBase64 },
      keyUtf8,
      {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
      }
    );

    // 解决 UTF-8 编码问题
    const decryptedText = decryptedBytes.toString(CryptoJS.enc.Utf8);
    return decodeURIComponent(escape(decryptedText));
  } catch (error) {
    console.error("解密失败:", error);
    return null; // 避免程序崩溃
  }
};

// 导出函数
export default decryptAES;
