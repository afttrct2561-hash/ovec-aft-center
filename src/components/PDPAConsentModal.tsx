import React, { useState } from 'react';
import {
  ShieldCheck,
  FileText,
  Lock,
  CheckCircle2,
  X,
  Scale,
  AlertCircle,
} from 'lucide-react';
import { PDPA_POLICY_VERSION } from '../utils/security';

interface PDPAConsentModalProps {
  isOpen: boolean;
  readOnly?: boolean;
  userName?: string;
  initialMediaConsent?: boolean;
  onAccept?: (activityMediaAccepted: boolean) => void;
  onDeclineAndLogout?: () => void;
  onClose?: () => void;
}

export const PDPAConsentModal: React.FC<PDPAConsentModalProps> = ({
  isOpen,
  readOnly = false,
  userName,
  initialMediaConsent = true,
  onAccept,
  onDeclineAndLogout,
  onClose,
}) => {
  const [essentialChecked, setEssentialChecked] = useState<boolean>(true);
  const [mediaChecked, setMediaChecked] = useState<boolean>(initialMediaConsent);
  const [showError, setShowError] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (!essentialChecked) {
      setShowError(true);
      return;
    }
    setShowError(false);
    onAccept?.(mediaChecked);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 font-['Prompt',sans-serif]">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#0d2850] text-white p-5 flex items-center justify-between border-b-2 border-[#d97706]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">
                ประกาศนโยบาย PDPA และ พ.ร.บ. ข้อมูลข่าวสารของราชการ พ.ศ. 2540
              </h3>
              <p className="text-xs text-blue-200 font-mono">
                เวอร์ชันนโยบาย: {PDPA_POLICY_VERSION} • วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
              </p>
            </div>
          </div>

          {readOnly && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Scrollable Legal Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-700 font-['Sarabun',sans-serif]">
          {userName && (
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-950 text-xs">
              ผู้ใช้งาน: <strong>{userName}</strong> — กรุณาทบทวนและยืนยันความยินยอมตามกฎหมายคุ้มครองข้อมูลส่วนบุคคลก่อนเข้าใช้งานระบบ
            </div>
          )}

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#0d2850] font-['Prompt',sans-serif]">
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>1. พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed">
              <li>
                <strong>ข้อมูลที่เก็บรวบรวม:</strong> ชื่อ-นามสกุล, ชื่อผู้ใช้งาน, บทบาทหน้าที่, สังกัด/ชมรมวิชาชีพ, ข้อมูลติดต่อ, แบบฟอร์มเอกสาร อวท. และหลักฐานกิจกรรม
              </li>
              <li>
                <strong>วัตถุประสงค์และฐานกฎหมาย:</strong> เพื่อบริหารงานกิจกรรม อวท. การจัดทำเอกสารราชการ PDCA และการประเมินมาตรฐานองค์การวิชาชีพ ตามภารกิจสถานศึกษาของรัฐ (มาตรา 24)
              </li>
              <li>
                <strong>การรักษาความมั่นคงปลอดภัย:</strong> เข้ารหัสรหัสผ่านด้วย SHA-256 แบบใส่ Salt, ปิดบังข้อมูลติดต่อส่วนบุคคล, ตรวจจับการอัปโหลดไฟล์ปลอมแปลง และบันทึก Audit Log
              </li>
              <li>
                <strong>สิทธิของเจ้าของข้อมูล (ม.19, ม.30–35):</strong> ท่านสามารถขอเข้าถึง ดาวน์โหลดสำเนา ขอแก้ไข ระงับ หรือถอนความยินยอมได้ตลอดเวลาที่เมนู "ศูนย์ PDPA & ความปลอดภัย"
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-950 font-['Prompt',sans-serif]">
              <Scale className="w-4 h-4 text-[#d97706]" />
              <span>2. พ.ร.บ. ข้อมูลข่าวสารของราชการ พ.ศ. 2540</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed text-amber-950">
              <li>
                <strong>มาตรา 7 และ มาตรา 9:</strong> ระบบจัดเตรียมข้อมูลโครงสร้างหน่วยงาน แผนปฏิบัติการ งบประมาณ และผลการประเมินย้อนหลังให้ตรวจดูได้ตามหลักความโปร่งใส
              </li>
              <li>
                <strong>มาตรา 11 และ มาตรา 23–24:</strong> ผู้มีส่วนได้เสียสามารถยื่นคำขอข้อมูลข่าวสารราชการผ่านระบบได้ โดยข้อมูลส่วนบุคคลของนักเรียน/ครูจะได้รับความคุ้มครองและปิดบังตามมาตรา 24
              </li>
            </ul>
          </div>

          {!readOnly && (
            <div className="space-y-3 pt-2 border-t border-slate-200 font-['Prompt',sans-serif]">
              <label className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-white hover:border-[#0d2850] cursor-pointer">
                <input
                  type="checkbox"
                  checked={essentialChecked}
                  onChange={(e) => {
                    setEssentialChecked(e.target.checked);
                    if (e.target.checked) setShowError(false);
                  }}
                  className="mt-0.5 rounded border-slate-300 text-[#0d2850]"
                />
                <div className="text-xs">
                  <span className="font-bold text-slate-900">
                    [จำเป็น] รับทราบและยินยอมให้ประมวลผลข้อมูลที่จำเป็นต่อการเข้าสู่ระบบและจัดทำเอกสาร อวท. *
                  </span>
                  <p className="text-slate-500 mt-0.5">
                    ใช้สำหรับการยืนยันตัวตน (RBAC) การบันทึกแบบฟอร์ม PDCA และการส่งเอกสารไปยังคลัง Google Drive ของวิทยาลัยฯ
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-white hover:border-[#0d2850] cursor-pointer">
                <input
                  type="checkbox"
                  checked={mediaChecked}
                  onChange={(e) => setMediaChecked(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-[#0d2850]"
                />
                <div className="text-xs">
                  <span className="font-bold text-slate-900">
                    [ทางเลือก] ยินยอมให้เผยแพร่ภาพถ่ายกิจกรรมและรายชื่อสมาชิกดีเด่นเพื่อประชาสัมพันธ์ผลงาน อวท.
                  </span>
                  <p className="text-slate-500 mt-0.5">
                    ท่านสามารถถอนความยินยอมข้อนี้ภายหลังได้ตลอดเวลาโดยไม่กระทบต่อการใช้งานระบบ
                  </p>
                </div>
              </label>

              {showError && (
                <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>กรุณาทำเครื่องหมายยอมรับเงื่อนไขข้อมูลที่จำเป็นก่อนเข้าใช้งานระบบ</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            <span>ติดต่อ DPO: aft.trct2561@gmail.com</span>
          </div>

          {readOnly ? (
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              ปิดหน้าต่าง
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              {onDeclineAndLogout && (
                <button
                  type="button"
                  onClick={onDeclineAndLogout}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  ไม่ยินยอม (ออกจากระบบ)
                </button>
              )}
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex items-center gap-1.5 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>ยอมรับนโยบายและเข้าใช้งานระบบ</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
