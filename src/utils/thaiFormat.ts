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
