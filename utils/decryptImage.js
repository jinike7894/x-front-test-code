// decryptImage.js
export async function decryptImage(inputPath, outputPath) {
    try {
        const response = await fetch(inputPath);
        const arrayBuffer = await response.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);

        // 解密：异或运算 (^ 136)
        const decryptedData = uint8Array.map(byte => byte ^ 136);

        // 创建 Blob 并生成 URL
        const blob = new Blob([decryptedData], { type: "image/jpeg" });
        const url = URL.createObjectURL(blob);

        return { url, outputPath };
    } catch (error) {
        console.error("解密失败:", error);
        throw error;
    }
}

// utils/decryptImage.js
export async function decryptImagea(inputPath) {
  try {
    const response = await fetch(inputPath);
    const arrayBuffer = await response.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    // 异或解密
    const decryptedData = uint8Array.map(byte => byte ^ 136);

    // 创建 Blob URL
    const blob = new Blob([decryptedData], { type: "image/jpeg" });
    const url = URL.createObjectURL(blob);

    return url;
  } catch (error) {
    console.error("图片解密失败:", error);
    return '';
  }
}

