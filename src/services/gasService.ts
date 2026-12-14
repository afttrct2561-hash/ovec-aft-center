/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { validateGoogleAppsScriptUrl } from '../utils/security';

const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbw6v1-L7Upt1JMvXtjONTur-bYeYQwHs1_I19fSSq5FHxKnQRY1BEKkNvyB9phDpjWb/exec';

// Google Apps Script (GAS) Service Integration
export const getGASUrl = (): string => {
  const saved = localStorage.getItem('aft_gas_webapp_url');
  if (saved && validateGoogleAppsScriptUrl(saved).valid) {
    return saved;
  }
  return DEFAULT_GAS_URL;
};

export const setGASUrl = (url: string): { valid: boolean; error?: string } => {
  const check = validateGoogleAppsScriptUrl(url);
  if (!check.valid || !check.normalized) {
    return { valid: false, error: check.error };
  }
  localStorage.setItem('aft_gas_webapp_url', check.normalized);
  return { valid: true };
};

export async function uploadPDFToGAS(file: File, subId: string, uploader: string): Promise<{ success: boolean; fileUrl?: string; error?: string }> {
  const gasUrl = getGASUrl();
  const check = validateGoogleAppsScriptUrl(gasUrl);
  if (!check.valid || !check.normalized) {
    return { success: false, error: check.error || 'URL ของ Google Apps Script ไม่ปลอดภัยหรือไม่ได้รับอนุญาต' };
  }

  try {
    const base64 = await fileToBase64(file);
    const payload = {
      action: 'uploadPDF',
      fileName: file.name,
      fileSizeFormatted: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      fileSizeBytes: file.size,
      mimeType: file.type || 'application/pdf',
      base64: base64.split(',')[1] || base64,
      subId: subId,
      uploader: uploader
    };

    const response = await fetch(gasUrl, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
    });

    const text = await response.text();
    let result: any = {};
    try {
      result = JSON.parse(text);
    } catch {
      return {
        success: false,
        error: response.ok
          ? 'รูปแบบการตอบกลับจาก Google Apps Script ไม่ถูกต้อง'
          : `เชื่อมต่อ Google Apps Script ไม่สำเร็จ (HTTP ${response.status})`,
      };
    }

    if (result.status === 'success') {
      return { success: true, fileUrl: result.fileUrl };
    } else {
      return { success: false, error: result.message || 'Unknown error' };
    }
  } catch (err: any) {
    return { success: false, error: err?.message || err.toString() };
  }
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}
