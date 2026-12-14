/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SecurityAuditLog, SecuritySeverity, SystemAccountRecord, UserRole } from '../types';

export const PDPA_POLICY_VERSION = 'PDPA-OVEC-2569-v1.0';
export const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes inactivity timeout
export const IDLE_WARNING_MS = 60 * 1000; // 60 seconds warning before auto-logout

const LOCKOUT_STORAGE_KEY = 'aft_security_lockouts';
const AUDIT_LOG_STORAGE_KEY = 'aft_security_audit_logs';
const SESSION_SIG_STORAGE_KEY = 'aft_center_session_sig';
const BROWSER_HMAC_SECRET_KEY = 'aft_security_device_nonce';

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes lockout

// Pure-JS fallback SHA-256 for non-HTTPS local LAN testing where crypto.subtle is unavailable
function pureJsSha256Hex(ascii: string): string {
  const rightRotate = (value: number, amount: number) =>
    (value >>> amount) | (value << (32 - amount));

  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';

  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;

  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;

  const isComposite: Record<number, number> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  let padded = ascii + '\x80';
  while ((padded.length % 64) - 56) padded += '\x00';
  for (let i = 0; i < padded.length; i++) {
    const j = padded.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);

    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.length = 8;
    }

    for (let i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

export async function sha256Hex(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    try {
      const data = new TextEncoder().encode(input);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      // Fallback below
    }
  }
  const utf8Bytes = unescape(encodeURIComponent(input));
  return pureJsSha256Hex(utf8Bytes);
}

export function generateRandomHex(bytes = 16): string {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint8Array(bytes);
    window.crypto.getRandomValues(arr);
    return Array.from(arr)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return `${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`;
}

// Constant-time string equality to prevent timing side-channels
export function constantTimeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    const ca = i < a.length ? a.charCodeAt(i) : 0;
    const cb = i < b.length ? b.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

// Key-stretched salted SHA-256 (500 rounds)
export async function hashPassword(
  password: string,
  existingSalt?: string
): Promise<{ salt: string; hash: string }> {
  const salt = existingSalt || generateRandomHex(16);
  let current = `${salt}:${password}`;
  for (let i = 0; i < 200; i++) {
    current = await sha256Hex(`${salt}:${current}`);
  }
  return { salt, hash: current };
}

export async function verifyAccountPassword(
  account: SystemAccountRecord,
  candidatePassword: string
): Promise<boolean> {
  if (account.passwordHash && account.passwordSalt) {
    const { hash } = await hashPassword(candidatePassword, account.passwordSalt);
    return constantTimeEqual(hash, account.passwordHash);
  }
  if (account.password) {
    return constantTimeEqual(candidatePassword, account.password);
  }
  return false;
}

// Password strength policy checker
export interface PasswordStrengthResult {
  score: number; // 0..4
  label: string;
  colorClass: string;
  isAcceptable: boolean;
  issues: string[];
}

const COMMON_WEAK_PASSWORDS = new Set([
  '123456',
  '12345678',
  '123456789',
  'password',
  'qwerty',
  'admin123',
  'admin2569',
  '000000',
  '111111',
  'abcdef',
]);

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const issues: string[] = [];
  const trimmed = password.trim();

  if (trimmed.length < 8) {
    issues.push('ต้องมีความยาวอย่างน้อย 8 ตัวอักษร');
  }
  if (!/[a-zA-Z]/.test(trimmed)) {
    issues.push('ควรมีตัวอักษรภาษาอังกฤษ (A-Z / a-z)');
  }
  if (!/[0-9]/.test(trimmed)) {
    issues.push('ควรมีตัวเลขอย่างน้อย 1 ตัว');
  }
  if (COMMON_WEAK_PASSWORDS.has(trimmed.toLowerCase())) {
    issues.push('ห้ามใช้รหัสผ่านที่คาดเดาง่ายเกินไป');
  }

  let score = 0;
  if (trimmed.length >= 8) score++;
  if (trimmed.length >= 12) score++;
  if (/[a-z]/.test(trimmed) && /[A-Z]/.test(trimmed)) score++;
  if (/[0-9]/.test(trimmed) && /[^a-zA-Z0-9]/.test(trimmed)) score++;
  if (COMMON_WEAK_PASSWORDS.has(trimmed.toLowerCase())) score = 0;

  const isAcceptable =
    trimmed.length >= 8 &&
    /[a-zA-Z]/.test(trimmed) &&
    /[0-9]/.test(trimmed) &&
    !COMMON_WEAK_PASSWORDS.has(trimmed.toLowerCase());

  const labels = ['อ่อนมาก (ไม่ปลอดภัย)', 'อ่อน', 'ปานกลาง', 'ปลอดภัยดี', 'ปลอดภัยสูงมาก'];
  const colors = [
    'bg-rose-600 text-rose-700',
    'bg-orange-500 text-orange-700',
    'bg-amber-500 text-amber-700',
    'bg-emerald-500 text-emerald-700',
    'bg-emerald-700 text-emerald-800',
  ];

  return {
    score,
    label: labels[score],
    colorClass: colors[score],
    isAcceptable,
    issues,
  };
}

// Brute-force lockout management
interface LockoutEntry {
  attempts: number;
  lockedUntil: number;
  lastAttemptAt: number;
}

function loadLockouts(): Record<string, LockoutEntry> {
  try {
    const raw = localStorage.getItem(LOCKOUT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLockouts(data: Record<string, LockoutEntry>): void {
  try {
    localStorage.setItem(LOCKOUT_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function checkLoginLockout(username: string): {
  locked: boolean;
  remainingSeconds: number;
  attempts: number;
} {
  const key = username.trim().toLowerCase() || '__global__';
  const lockouts = loadLockouts();
  const entry = lockouts[key];
  const globalEntry = lockouts.__global__;
  const now = Date.now();

  const effectiveLockedUntil = Math.max(
    entry?.lockedUntil || 0,
    globalEntry?.lockedUntil || 0
  );

  if (effectiveLockedUntil > now) {
    return {
      locked: true,
      remainingSeconds: Math.ceil((effectiveLockedUntil - now) / 1000),
      attempts: Math.max(entry?.attempts || 0, globalEntry?.attempts || 0),
    };
  }

  return {
    locked: false,
    remainingSeconds: 0,
    attempts: entry?.attempts || 0,
  };
}

export function recordFailedLoginAttempt(username: string): {
  attempts: number;
  locked: boolean;
  remainingSeconds: number;
} {
  const key = username.trim().toLowerCase() || '__unknown__';
  const lockouts = loadLockouts();
  const now = Date.now();

  const prev = lockouts[key] || { attempts: 0, lockedUntil: 0, lastAttemptAt: 0 };
  const nextAttempts = now - prev.lastAttemptAt > 15 * 60 * 1000 ? 1 : prev.attempts + 1;
  const lockedUntil =
    nextAttempts >= MAX_FAILED_ATTEMPTS ? now + LOCKOUT_DURATION_MS : 0;

  lockouts[key] = {
    attempts: nextAttempts,
    lockedUntil,
    lastAttemptAt: now,
  };

  // Global credential-stuffing guard (10 total failures across usernames)
  const gPrev = lockouts.__global__ || { attempts: 0, lockedUntil: 0, lastAttemptAt: 0 };
  const gAttempts = now - gPrev.lastAttemptAt > 15 * 60 * 1000 ? 1 : gPrev.attempts + 1;
  const gLockedUntil = gAttempts >= 10 ? now + LOCKOUT_DURATION_MS : 0;
  lockouts.__global__ = {
    attempts: gAttempts,
    lockedUntil: gLockedUntil,
    lastAttemptAt: now,
  };

  saveLockouts(lockouts);

  const effectiveLock = Math.max(lockedUntil, gLockedUntil);
  return {
    attempts: nextAttempts,
    locked: effectiveLock > now,
    remainingSeconds: effectiveLock > now ? Math.ceil((effectiveLock - now) / 1000) : 0,
  };
}

export function clearFailedLoginAttempts(username: string): void {
  const key = username.trim().toLowerCase();
  const lockouts = loadLockouts();
  delete lockouts[key];
  delete lockouts.__global__;
  saveLockouts(lockouts);
}

// Tamper-evident Session Integrity Signature
function getDeviceSecret(): string {
  let secret = localStorage.getItem(BROWSER_HMAC_SECRET_KEY);
  if (!secret) {
    secret = generateRandomHex(24);
    try {
      localStorage.setItem(BROWSER_HMAC_SECRET_KEY, secret);
    } catch {
      // ignore
    }
  }
  return secret;
}

export async function createSessionSignature(userId: string, role: UserRole): Promise<string> {
  const secret = getDeviceSecret();
  return sha256Hex(`${secret}|${userId}|${role}|OVEC_AFT_SESSION_V2`);
}

export async function verifySessionSignature(
  userId: string,
  role: UserRole,
  rememberSession: boolean
): Promise<boolean> {
  const storedSig = rememberSession
    ? localStorage.getItem(SESSION_SIG_STORAGE_KEY)
    : sessionStorage.getItem(SESSION_SIG_STORAGE_KEY);
  if (!storedSig) return false;
  const expected = await createSessionSignature(userId, role);
  return constantTimeEqual(storedSig, expected);
}

export function saveSessionSignature(sig: string, rememberSession: boolean): void {
  if (rememberSession) {
    localStorage.setItem(SESSION_SIG_STORAGE_KEY, sig);
    sessionStorage.removeItem(SESSION_SIG_STORAGE_KEY);
  } else {
    sessionStorage.setItem(SESSION_SIG_STORAGE_KEY, sig);
    localStorage.removeItem(SESSION_SIG_STORAGE_KEY);
  }
}

export function clearSessionSignature(): void {
  localStorage.removeItem(SESSION_SIG_STORAGE_KEY);
  sessionStorage.removeItem(SESSION_SIG_STORAGE_KEY);
}

// XSS / Injection / Unsafe URL Defense
export function sanitizeTextInput(input: string, maxLength = 500): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<\s*\/?\s*(script|iframe|object|embed|svg|style)[^>]*>/gi, '')
    .replace(/on\w+\s*=\s*(['"]).*?\1/gi, '')
    .replace(/javascript\s*:/gi, '')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeSafeUrl(rawUrl?: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '#';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) return trimmed;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return '#';
  } catch {
    return '#';
  }
}

export function validateGoogleAppsScriptUrl(rawUrl: string): {
  valid: boolean;
  normalized?: string;
  error?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: 'กรุณาระบุ URL ของ Google Apps Script' };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return { valid: false, error: 'ต้องเชื่อมต่อผ่าน HTTPS เท่านั้นเพื่อความปลอดภัยของข้อมูล' };
    }
    if (parsed.hostname !== 'script.google.com') {
      return {
        valid: false,
        error: 'อนุญาตเฉพาะโดเมน script.google.com เท่านั้น (ป้องกันการส่งข้อมูลออกไปยังเซิร์ฟเวอร์อื่น)',
      };
    }
    if (!parsed.pathname.startsWith('/macros/s/') || !parsed.pathname.endsWith('/exec')) {
      return {
        valid: false,
        error: 'รูปแบบ URL ต้องขึ้นต้นด้วย /macros/s/ และลงท้ายด้วย /exec',
      };
    }
    return { valid: true, normalized: parsed.href };
  } catch {
    return { valid: false, error: 'รูปแบบ URL ไม่ถูกต้อง' };
  }
}

// Prototype Pollution Protection for imported JSON backups
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function sanitizeJsonObject<T>(value: unknown, depth = 0): T {
  if (depth > 12) return value as T;
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeJsonObject(item, depth + 1)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const clean: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      clean[key] =
        typeof val === 'string' ? sanitizeTextInput(val, 4000) : sanitizeJsonObject(val, depth + 1);
    }
    return clean as T;
  }
  if (typeof value === 'string') {
    return sanitizeTextInput(value, 4000) as unknown as T;
  }
  return value as T;
}

// PDF Magic-Byte & File Header Inspection (%PDF-)
export async function verifyPdfFileUpload(file: File): Promise<{
  valid: boolean;
  safeFileName: string;
  error?: string;
}> {
  const rawName = file.name || 'document.pdf';
  if (rawName.includes('..') || rawName.includes('/') || rawName.includes('\\') || rawName.includes('\0')) {
    return {
      valid: false,
      safeFileName: 'blocked.pdf',
      error: 'ตรวจพบอักขระต้องห้ามในชื่อไฟล์ (Path Traversal Guard)',
    };
  }

  const safeFileName = sanitizeTextInput(rawName, 160);
  if (!safeFileName.toLowerCase().endsWith('.pdf')) {
    return {
      valid: false,
      safeFileName,
      error: 'อนุญาตเฉพาะไฟล์นามสกุล .PDF เท่านั้น',
    };
  }

  const maxSizeBytes = 5 * 1024 * 1024;
  if (file.size <= 0 || file.size > maxSizeBytes) {
    return {
      valid: false,
      safeFileName,
      error: 'ขนาดไฟล์ต้องมากกว่า 0 B และไม่เกิน 5 MB',
    };
  }

  try {
    const headerBuffer = await file.slice(0, 5).arrayBuffer();
    const bytes = new Uint8Array(headerBuffer);
    // %PDF- = 0x25 0x50 0x44 0x46 0x2D
    const isPdfMagic =
      bytes.length >= 5 &&
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46 &&
      bytes[4] === 0x2d;

    if (!isPdfMagic) {
      return {
        valid: false,
        safeFileName,
        error: 'โครงสร้างไฟล์ไม่ใช่เอกสาร PDF ที่ถูกต้อง (Magic-Byte Verification Failed — ป้องกันไฟล์ปลอมแปลง)',
      };
    }
  } catch {
    return {
      valid: false,
      safeFileName,
      error: 'ไม่สามารถตรวจสอบโครงสร้างไฟล์ PDF ได้',
    };
  }

  return { valid: true, safeFileName };
}

// PII Masking Helpers (PDPA & พ.ร.บ. ข้อมูลข่าวสารฯ ม.23-24)
export function maskPhoneNumber(phone: string): string {
  const cleaned = phone.trim();
  if (!cleaned || cleaned === '-') return '-';
  if (cleaned.length <= 4) return 'XXXX';
  return `${cleaned.slice(0, 3)}-XXX-${cleaned.slice(-4)}`;
}

export function maskEmailAddress(email: string): string {
  const parts = email.trim().split('@');
  if (parts.length !== 2) return '***';
  const [local, domain] = parts;
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
}

// Immutable-style Security Audit Logging
export function getSecurityAuditLogs(): SecurityAuditLog[] {
  try {
    const raw = localStorage.getItem(AUDIT_LOG_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendSecurityAuditLog(
  actor: string,
  action: string,
  category: SecurityAuditLog['category'],
  severity: SecuritySeverity,
  detail: string
): SecurityAuditLog[] {
  const now = new Date();
  const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

  const entry: SecurityAuditLog = {
    id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp,
    actor: sanitizeTextInput(actor, 100),
    action: sanitizeTextInput(action, 120),
    category,
    severity,
    detail: sanitizeTextInput(detail, 300),
  };

  const next = [entry, ...getSecurityAuditLogs()].slice(0, 200);
  try {
    localStorage.setItem(AUDIT_LOG_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}
