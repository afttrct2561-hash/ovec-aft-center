const THAI_DIGITS = ['๐', '๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'];

export function toThaiDigits(input: string | number | undefined | null, enabled = true): string {
  if (input === undefined || input === null) return '';
  const str = String(input);
  if (!enabled) return str;
  return str.replace(/[0-9]/g, (d) => THAI_DIGITS[Number(d)]);
}

export function formatNumberWithCommas(val: string | number): string {
  const numStr = String(val).replace(/,/g, '').trim();
  if (!numStr || isNaN(Number(numStr))) return String(val);
  return Number(numStr).toLocaleString('en-US');
}

export function numberToThaiBahtText(amountInput: string | number): string {
  const cleaned = String(amountInput).replace(/,/g, '').trim();
  const num = Number(cleaned);
  if (!cleaned || isNaN(num) || num < 0) return '';
  if (num === 0) return 'ศูนย์บาทถ้วน';

  const txtNum = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'];
  const txtUnit = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน', 'ล้าน'];

  const convertInt = (nStr: string): string => {
    let result = '';
    const len = nStr.length;
    for (let i = 0; i < len; i++) {
      const digit = Number(nStr[i]);
      const pos = len - i - 1;
      const modPos = pos % 6;

      if (digit !== 0) {
        if (modPos === 1 && digit === 1) {
          result += '';
        } else if (modPos === 1 && digit === 2) {
          result += 'ยี่';
        } else if (modPos === 0 && digit === 1 && len > 1 && nStr[i - 1] !== '0') {
          result += 'เอ็ด';
        } else {
          result += txtNum[digit];
        }
        result += txtUnit[modPos];
      }

      if (pos > 0 && modPos === 0) {
        result += 'ล้าน';
      }
    }
    return result;
  };

  const [intPart, decPart] = num.toFixed(2).split('.');
  let out = '';
  if (Number(intPart) > 0) {
    out += convertInt(intPart) + 'บาท';
  }
  if (!decPart || Number(decPart) === 0) {
    out += 'ถ้วน';
  } else {
    out += convertInt(decPart) + 'สตางค์';
  }
  return out;
}

export function calcPercent(partInput: string | number, totalInput: string | number, decimals = 2): string {
  const part = Number(String(partInput).replace(/,/g, '').trim());
  const total = Number(String(totalInput).replace(/,/g, '').trim());
  if (!total || isNaN(part) || isNaN(total) || total <= 0) return '';
  return ((part / total) * 100).toFixed(decimals);
}

export function interpretSatisfactionMean(meanInput: string | number): string {
  const val = Number(String(meanInput).trim());
  if (String(meanInput).trim() === '' || isNaN(val)) return '';
  if (val >= 4.51) return 'มากที่สุด';
  if (val >= 3.51) return 'มาก';
  if (val >= 2.51) return 'ปานกลาง';
  if (val >= 1.51) return 'น้อย';
  if (val >= 1.0) return 'น้อยที่สุด';
  return '';
}

export function compressImageToDataUrl(file: File, maxDim = 1000, quality = 0.78): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      if (!raw) {
        resolve('');
        return;
      }
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(raw);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(raw);
      img.src = raw;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

