import React, { useRef, useState } from 'react';
import { 
  Boxes, 
  Download, 
  Upload, 
  RotateCcw, 
  Database, 
  Sparkles, 
  Check, 
  AlertTriangle,
  FileCode,
  ShieldAlert,
  Info
} from 'lucide-react';
import { SandboxBackupData } from '../types';
import { sanitizeJsonObject } from '../utils/security';

interface SandboxToolBarProps {
  onLoadSampleData: () => void;
  onExportJSON: () => void;
  onImportJSON: (data: SandboxBackupData) => void;
  onResetSandbox: () => void;
  onOpenGASConfig: () => void;
  projectsCount: number;
  filesCount: number;
  usersCount: number;
  membersCount: number;
}

export const SandboxToolBar: React.FC<SandboxToolBarProps> = ({
  onLoadSampleData,
  onExportJSON,
  onImportJSON,
  onResetSandbox,
  onOpenGASConfig,
  projectsCount,
  filesCount,
  usersCount,
  membersCount,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  const [actionNotice, setActionNotice] = useState<{ text: string; isError?: boolean } | null>(null);

  const triggerNotice = (text: string, isError = false) => {
    setActionNotice({ text, isError });
    setTimeout(() => {
      setActionNotice(null);
    }, 4000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const rawParsed = JSON.parse(event.target?.result as string);
        const parsed = sanitizeJsonObject<SandboxBackupData>(rawParsed);
        if (parsed && (parsed.projects || parsed.uploadedFiles || parsed.clubUsers)) {
          onImportJSON(parsed);
          triggerNotice('นำเข้าข้อมูล JSON ปลอดภัยและตรวจสอบโครงสร้างเรียบร้อยแล้ว');
        } else {
          triggerNotice('รูปแบบไฟล์ JSON ไม่ถูกต้องสำหรับระบบ AFT Center Sandbox', true);
        }
      } catch {
        triggerNotice('เกิดข้อผิดพลาดในการอ่านไฟล์ JSON: ไฟล์เสียหายหรือไม่ถูกต้อง', true);
      }
    };
    reader.readAsText(file);

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleReset = () => {
    onResetSandbox();
    setShowResetConfirm(false);
    triggerNotice('ล้างข้อมูลซ้อมใหม่เรียบร้อยแล้ว ระบบกลับสู่สถานะตั้งต้น');
  };

  return (
    <div className="bg-gradient-to-r from-amber-50 via-slate-50 to-blue-50 border-b border-amber-200/80 px-4 sm:px-6 py-2.5 shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        
        {/* Left: Sandbox Label & Current Data Counters */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#d97706] text-white text-xs font-bold font-['Prompt',sans-serif] shadow-xs">
            <Boxes className="w-3.5 h-3.5" />
            <span>ระบบจำลองสำหรับฝึกซ้อม (Sandbox Tool)</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-600 bg-white/90 border border-slate-200 px-2.5 py-1 rounded-md font-mono">
            <span>ข้อมูลในระบบ:</span>
            <span className="font-semibold text-blue-800">{projectsCount} โครงการ</span>
            <span>•</span>
            <span className="font-semibold text-emerald-800">{filesCount} เอกสาร ผป.</span>
            <span>•</span>
            <span className="font-semibold text-purple-800">{usersCount + membersCount} สมาชิก</span>
          </div>

          {actionNotice && (
            <div
              className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium border animate-fade-in ${
                actionNotice.isError
                  ? 'bg-rose-100 text-rose-800 border-rose-300'
                  : 'bg-emerald-100 text-emerald-800 border-emerald-300'
              }`}
            >
              {actionNotice.isError ? (
                <ShieldAlert className="w-3 h-3 text-rose-600" />
              ) : (
                <Check className="w-3 h-3 text-emerald-600" />
              )}
              <span>{actionNotice.text}</span>
            </div>
          )}
        </div>

        {/* Right: The 4 Required Sandbox Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* 1. ปุ่มโหลดข้อมูลตัวอย่าง */}
          <button
            onClick={() => {
              onLoadSampleData();
              triggerNotice('โหลดข้อมูลตัวอย่าง วทอ.ตากสินระยอง เรียบร้อยแล้ว');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-xs cursor-pointer"
            title="คลิกเพื่อโหลดข้อมูลตัวอย่างโครงการ สมาชิก และเอกสาร ผป. ครบชุด"
          >
            <Database className="w-3.5 h-3.5" />
            <span>โหลดข้อมูลตัวอย่าง</span>
          </button>

          {/* 2. ปุ่มส่งออก JSON */}
          <button
            onClick={() => {
              onExportJSON();
              triggerNotice('ส่งออกไฟล์ aft_sandbox_backup.json สำเร็จ');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0d2850] hover:bg-blue-900 text-white transition shadow-xs cursor-pointer"
            title="ส่งออกข้อมูลทั้งหมดในระบบจำลองเป็นไฟล์ JSON"
          >
            <Download className="w-3.5 h-3.5 text-amber-300" />
            <span>ส่งออก JSON</span>
          </button>

          {/* 3. ปุ่มนำเข้า JSON */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 transition shadow-2xs cursor-pointer"
            title="นำเข้าไฟล์ข้อมูล JSON เพื่อฝึกซ้อมต่อ"
          >
            <Upload className="w-3.5 h-3.5 text-blue-600" />
            <span>นำเข้า JSON</span>
          </button>

          {/* 4. ปุ่มตั้งค่าเชื่อมต่อ GAS */}
          <button
            onClick={onOpenGASConfig}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 transition cursor-pointer"
            title="ตั้งค่าเชื่อมต่อ Google Apps Script Web App URL"
          >
            <Database className="w-3.5 h-3.5 text-indigo-600" />
            <span>🔗 เชื่อมต่อ Google Sheets</span>
          </button>

          {/* 5. ปุ่มล้างข้อมูลซ้อมใหม่ */}
          <button
            onClick={() => setShowResetConfirm(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition cursor-pointer"
            title="ล้างข้อมูลการฝึกซ้อมทั้งหมดเพื่อเริ่มต้นใหม่"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>ล้างข้อมูลซ้อมใหม่</span>
          </button>
        </div>

      </div>

      {/* Confirmation Modal for Resetting Sandbox */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-rose-600">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h4 className="font-bold text-sm font-['Prompt',sans-serif]">
                ยืนยันการล้างข้อมูลซ้อมใหม่?
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              การดำเนินการนี้จะล้างข้อมูลโครงการ เอกสาร ผป. และรายชื่อสมาชิกที่ฝึกซ้อมไว้ในเบราว์เซอร์ทั้งหมด คุณสามารถกด "โหลดข้อมูลตัวอย่าง" หรือ "นำเข้า JSON" เพื่อเริ่มต้นใหม่ได้ตลอดเวลา
            </p>
            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md font-medium cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-1.5 text-xs bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-md transition shadow-xs cursor-pointer"
              >
                ยืนยันล้างข้อมูล
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
