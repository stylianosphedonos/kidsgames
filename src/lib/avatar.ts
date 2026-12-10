const KINDS = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_BYTES = 8 * 1024 * 1024;
const EDGE = 256;

export function isImageAvatar(value: string): boolean {
  return value.startsWith("data:image/");
}

export function imageAvatar(file: File): Promise<string> {
  if (!KINDS.has(file.type)) return Promise.reject(new Error("avatar.type"));
  if (file.size > MAX_BYTES) return Promise.reject(new Error("avatar.size"));
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, EDGE / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(url);
        reject(new Error("avatar.read"));
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("avatar.read"));
    };
    image.src = url;
  });
}
