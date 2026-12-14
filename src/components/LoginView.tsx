import React, { useEffect, useState } from 'react';
import {
  Lock,
  User,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  KeyRound,
  Building2,
  ShieldAlert,
  Scale,
} from 'lucide-react';
import { SecuritySeverity, SystemAccountRecord } from '../types';
import { ROLE_META } from '../utils/rbac';
import { SecurityBar } from './SecurityBar';
import {
  checkLoginLockout,
  clearFailedLoginAttempts,
  recordFailedLoginAttempt,
  verifyAccountPassword,
} from '../utils/security';
import { PDPAConsentModal } from './PDPAConsentModal';

interface LoginViewProps {
  accounts: SystemAccountRecord[];
  onLoginSuccess: (account: SystemAccountRecord, rememberSession: boolean) => void;
  onLogSecurityEvent?: (
    actor: string,
    action: string,
    category: 'auth' | 'rbac' | 'data' | 'pdpa' | 'oia' | 'defense',
    severity: SecuritySeverity,
    detail: string
  ) => void;
}

const DEMO_DEFAULT_PASSWORDS: Record<string, string> = {
  'acc-01': 'admin2569',
  'acc-02': 'admin2569',
  'acc-03': '123456',
  'acc-04': '123456',
  'acc-05': '123456',
  'acc-06': '123456',
  'acc-07': '123456',
  'acc-08': '123456',
};

export const LoginView: React.FC<LoginViewProps> = ({
  accounts,
  onLoginSuccess,
  onLogSecurityEvent,
}) => {
  const [username, setUsername] = useState<string>(() => {
    return localStorage.getItem('aft_remembered_username') || '';
  });
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showQuickAccounts, setShowQuickAccounts] = useState<boolean>(true);
  const [showLegalPreview, setShowLegalPreview] = useState<boolean>(false);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(0);

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setLockoutSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockoutSeconds]);

  const attemptLogin = async (inputUsername: string, inputPassword: string) => {
    setErrorMsg(null);
    const trimmedUser = inputUsername.trim().toLowerCase();
    const trimmedPass = inputPassword.trim();

    if (!trimmedUser || !trimmedPass) {
      setErrorMsg('กรุณากรอกชื่อผู้ใช้ (Username) และรหัสผ่านให้ครบถ้วน');
      return;
    }

    const lockStatus = checkLoginLockout(trimmedUser);
    if (lockStatus.locked) {
      setLockoutSeconds(lockStatus.remainingSeconds);
      setErrorMsg(
        `บัญชีหรืออุปกรณ์นี้ถูกระงับชั่วคราวเนื่องจากใส่รหัสผ่านผิดหลายครั้ง กรุณารอ ${lockStatus.remainingSeconds} วินาที`
      );
      onLogSecurityEvent?.(
        trimmedUser,
        'ปฏิเสธการเข้าสู่ระบบระหว่างล็อกชั่วคราว (Brute-Force Guard)',
        'defense',
        'warning',
        `เหลือเวลาระงับ ${lockStatus.remainingSeconds} วินาที`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const matched = accounts.find(
        (acc) =>
          acc.username.toLowerCase() === trimmedUser ||
          acc.email.toLowerCase() === trimmedUser
      );

      if (!matched) {
        const failInfo = recordFailedLoginAttempt(trimmedUser);
        if (failInfo.locked) setLockoutSeconds(failInfo.remainingSeconds);
        onLogSecurityEvent?.(
          trimmedUser,
          'เข้าสู่ระบบไม่สำเร็จ (ไม่พบบัญชี)',
          'auth',
          failInfo.locked ? 'critical' : 'warning',
          `พยายามครั้งที่ ${failInfo.attempts}${failInfo.locked ? ' — ระบบล็อกชั่วคราว 5 นาที' : ''}`
        );
        setErrorMsg(
          failInfo.locked
            ? `ตรวจพบความพยายามเข้าสู่ระบบผิดพลาดหลายครั้ง ระบบระงับการเข้าใช้งานชั่วคราว ${failInfo.remainingSeconds} วินาที`
            : 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง'
        );
        return;
      }

      const isValid = await verifyAccountPassword(matched, trimmedPass);
      if (!isValid) {
        const failInfo = recordFailedLoginAttempt(trimmedUser);
        if (failInfo.locked) setLockoutSeconds(failInfo.remainingSeconds);
        onLogSecurityEvent?.(
          matched.username,
          'รหัสผ่านไม่ถูกต้อง',
          'auth',
          failInfo.locked ? 'critical' : 'warning',
          `พยายามผิดครั้งที่ ${failInfo.attempts}/5${failInfo.locked ? ' — ล็อกบัญชีชั่วคราว 5 นาที' : ''}`
        );
        setErrorMsg(
          failInfo.locked
            ? `ใส่รหัสผ่านผิดเกินกำหนด ระบบล็อกการเข้าสู่ระบบชั่วคราว ${failInfo.remainingSeconds} วินาที`
            : `ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง (เหลือโอกาสอีก ${Math.max(0, 5 - failInfo.attempts)} ครั้ง)`
        );
        return;
      }

      if (matched.status === 'ระงับการใช้งาน') {
        onLogSecurityEvent?.(
          matched.username,
          'พยายามเข้าสู่ระบบด้วยบัญชีที่ถูกระงับ',
          'auth',
          'warning',
          `บัญชี ${matched.fullName} มีสถานะระงับการใช้งาน`
        );
        setErrorMsg(
          `บัญชี "${matched.fullName}" ถูกระงับการใช้งานชั่วคราว กรุณาติดต่อผู้ดูแลระบบ (แอดมิน)`
        );
        return;
      }

      clearFailedLoginAttempts(trimmedUser);

      if (rememberMe) {
        localStorage.setItem('aft_remembered_username', matched.username);
      } else {
        localStorage.removeItem('aft_remembered_username');
      }

      onLoginSuccess(matched, rememberMe);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void attemptLogin(username, password);
  };

  const handleQuickFillAndLogin = async (acc: SystemAccountRecord) => {
    setUsername(acc.username);
    const defaultDemoPass = DEMO_DEFAULT_PASSWORDS[acc.id];
    if (defaultDemoPass) {
      const canDemoLogin = await verifyAccountPassword(acc, defaultDemoPass);
      if (canDemoLogin) {
        await attemptLogin(acc.username, defaultDemoPass);
        return;
      }
    }
    setPassword('');
    setErrorMsg(
      `บัญชี "${acc.fullName}" มีการเปลี่ยนรหัสผ่านส่วนตัวแล้ว กรุณากรอกรหัสผ่านในช่องด้านบนเพื่อเข้าสู่ระบบ`
    );
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col font-['Sarabun',sans-serif]">
      <SecurityBar />

      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
          {/* Left Panel: Institutional Identity & Role Information */}
          <div className="lg:col-span-5 bg-[#0d2850] text-white p-6 sm:p-8 flex flex-col justify-between border-b-4 lg:border-b-0 lg:border-r-4 border-[#d97706] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-amber-500/10 pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full bg-white p-1 border-2 border-amber-400 shrink-0 shadow-md">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
                    alt="ตราสัญลักษณ์ วทอ.ตากสินระยอง"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-[#800020] text-amber-200 text-[11px] font-bold font-['Prompt',sans-serif] mb-1">
                    OVEC AFT CENTER • 2569
                  </span>
                  <h1 className="font-bold text-lg leading-snug font-['Prompt',sans-serif]">
                    ระบบบริหารจัดการ อวท.
                  </h1>
                  <p className="text-xs text-blue-200">
                    วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/15">
                <p className="text-sm font-semibold text-amber-300 font-['Prompt',sans-serif]">
                  ระบบยืนยันตัวตนและแยกสิทธิ์การใช้งาน
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  รองรับการเข้าสู่ระบบแยกตามบทบาทจริง ทั้งแอดมิน เจ้าหน้าที่ ครูที่ปรึกษา
                  เลขาธิการชมรม นักเรียน/นักศึกษา สถานศึกษา และคณะกรรมการประเมิน สอศ.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2.5 bg-white/5 border border-white/10 rounded-xl p-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white font-['Prompt',sans-serif]">
                      แสดงชื่อและสิทธิ์ตามบัญชีผู้ใช้งานจริง
                    </p>
                    <p className="text-slate-300 text-[11px] mt-0.5">
                      ชื่อผู้ยื่นคำขอ ผู้อัปโหลดเอกสาร และเมนูที่เข้าถึงได้จะปรับตามบัญชีที่เข้าสู่ระบบโดยอัตโนมัติ
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 bg-white/5 border border-white/10 rounded-xl p-3">
                  <Building2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white font-['Prompt',sans-serif]">
                      พร้อมใช้งานแบบฟอร์ม อวท. ครบ 21 แบบ
                    </p>
                    <p className="text-slate-300 text-[11px] mt-0.5">
                      กรอกข้อมูล สั่งพิมพ์ A4 ฟอนต์ราชการ TH Sarabun PSK และเชื่อมคลัง Google Drive
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-white/15 text-[11px] text-slate-300">
              <p className="font-medium text-amber-200">
                งานเทคโนโลยีสารสนเทศ • กลุ่มงานแผนงานและงบประมาณ
              </p>
              <p className="text-slate-400 mt-0.5">
                รหัสหน่วยสถานศึกษา: C53948062 • สำนักงานคณะกรรมการการอาชีวศึกษา
              </p>
            </div>
          </div>

          {/* Right Panel: Sign-in Form & Quick Demo Access */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-[#0d2850] font-['Prompt',sans-serif]">
                  เข้าสู่ระบบ (Sign In)
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  กรุณาลงชื่อเข้าใช้งานด้วยชื่อผู้ใช้ (Username / Email) และรหัสผ่านของท่าน
                </p>
              </div>

              {errorMsg && (
                <div className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 font-['Prompt',sans-serif]">
                    ชื่อผู้ใช้งาน หรือ อีเมล (Username / Email)
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="เช่น admin1@ovec.go.th หรือ student.aft@taksin.ac.th"
                      autoComplete="username"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#0d2850]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 font-['Prompt',sans-serif]">
                    รหัสผ่าน (Password)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="กรอกรหัสผ่านของบัญชี"
                      autoComplete="current-password"
                      className="w-full pl-10 pr-11 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#0d2850]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-2.5 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                      title={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 text-[#0d2850] focus:ring-[#0d2850]"
                    />
                    <span>จดจำการเข้าสู่ระบบในเครื่องนี้</span>
                  </label>

                  <span className="text-slate-400">
                    ลืมรหัสผ่าน? ติดต่อแอดมิน 1 / แอดมิน 2
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || lockoutSeconds > 0}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#0d2850] hover:bg-blue-950 text-white font-bold font-['Prompt',sans-serif] rounded-xl text-sm shadow-sm transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {lockoutSeconds > 0 ? (
                    <>
                      <ShieldAlert className="w-4 h-4 text-amber-400" />
                      <span>ระงับชั่วคราว ({lockoutSeconds} วินาที)</span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4 text-amber-400" />
                      <span>{isSubmitting ? 'กำลังตรวจสอบรหัสเข้ารหัส SHA-256...' : 'เข้าสู่ระบบ'}</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Quick Login / Demo Accounts Selector */}
            <div className="border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setShowQuickAccounts((prev) => !prev)}
                className="w-full flex items-center justify-between text-xs font-bold text-slate-700 hover:text-[#0d2850] font-['Prompt',sans-serif] cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#d97706]" />
                  <span>บัญชีผู้ใช้งานในระบบ (คลิกเพื่อเข้าสู่ระบบตามบทบาท)</span>
                </span>
                {showQuickAccounts ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {showQuickAccounts && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                  {accounts.map((acc) => {
                    const meta = ROLE_META[acc.role];
                    const isSuspended = acc.status === 'ระงับการใช้งาน';
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        disabled={isSubmitting || lockoutSeconds > 0}
                        onClick={() => {
                          void handleQuickFillAndLogin(acc);
                        }}
                        className={`text-left p-2.5 rounded-xl border transition cursor-pointer flex flex-col justify-between gap-1 disabled:opacity-60 ${
                          isSuspended
                            ? 'bg-slate-50 border-rose-200 opacity-70 hover:bg-rose-50/40'
                            : 'bg-slate-50/80 border-slate-200 hover:border-[#0d2850] hover:bg-blue-50/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                              meta?.badgeStyle || 'bg-slate-100 text-slate-800 border-slate-300'
                            }`}
                          >
                            {meta?.shortLabel || acc.role}
                          </span>
                          {isSuspended ? (
                            <span className="text-[10px] font-semibold text-rose-700">
                              ระงับใช้งาน
                            </span>
                          ) : (
                            <span className="text-[10px] text-emerald-700 font-semibold">
                              คลิกเข้าสู่ระบบทดสอบ
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {acc.fullName}
                        </p>
                        <p className="text-[11px] font-mono text-blue-800 truncate">
                          {acc.username}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>SHA-256 Salted • Brute-Force Guard</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowLegalPreview(true)}
                  className="inline-flex items-center gap-1 text-blue-800 hover:text-blue-950 font-semibold underline cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>นโยบาย PDPA &amp; พ.ร.บ. ข้อมูลข่าวสารฯ</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PDPAConsentModal
        isOpen={showLegalPreview}
        readOnly
        onAccept={() => setShowLegalPreview(false)}
        onClose={() => setShowLegalPreview(false)}
      />
    </div>
  );
};
