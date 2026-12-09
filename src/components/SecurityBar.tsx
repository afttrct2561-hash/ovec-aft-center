import React, { useState } from 'react';
import { 
  Lock, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  Globe, 
  Server, 
  Wifi, 
  ChevronRight,
  Info,
  X
} from 'lucide-react';

export const SecurityBar: React.FC = () => {
  const [showCertModal, setShowCertModal] = useState<boolean>(false);
  const simulatedUrl = "https://ovec.go.th/aft-center/evaluation-portal";

  return (
    <>
      {/* Official Government SSL & Security Top Bar */}
      <div className="bg-[#081a35] text-slate-200 text-[11px] sm:text-xs border-b border-blue-950/80 px-3 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 shadow-inner">
        {/* Left: Security badge & Simulated URL */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-700/60 font-medium">
            <Lock className="w-3 h-3 text-emerald-400" />
            <span className="font-mono text-[10px] tracking-wide">SSL SECURED</span>
          </div>

          <div 
            onClick={() => setShowCertModal(true)}
            className="flex items-center gap-1.5 bg-slate-900/90 hover:bg-slate-900 text-slate-300 hover:text-white px-2.5 py-0.5 rounded border border-slate-700/80 cursor-pointer transition group"
            title="คลิกเพื่อดูรายละเอียดใบรับรองความปลอดภัย"
          >
            <Globe className="w-3 h-3 text-blue-400" />
            <span className="font-mono text-[11px] text-slate-200 select-all group-hover:text-blue-200">
              {simulatedUrl}
            </span>
            <Info className="w-3 h-3 text-slate-400 group-hover:text-blue-300 ml-0.5" />
          </div>

          <span className="hidden md:inline-flex text-slate-400 text-[11px]">
            ระบบเครือข่ายความปลอดภัยภาครัฐ (GIN - Government Information Network)
          </span>
        </div>

        {/* Right: Ministry & Security Status */}
        <div className="flex items-center gap-3 text-slate-300">
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-400">
            <Server className="w-3 h-3 text-emerald-400" />
            <span>Gov Cloud Node: BKK-01</span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-blue-200 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>สำนักงานคณะกรรมการการอาชีวศึกษา (สอศ.)</span>
          </div>
        </div>
      </div>

      {/* SSL Certificate Verification Modal */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden text-xs sm:text-sm">
            <div className="bg-[#0d2850] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <h3 className="font-bold text-sm font-['Prompt',sans-serif]">
                  การตรวจสอบความปลอดภัยเว็บไซต์ราชการ
                </h3>
              </div>
              <button
                onClick={() => setShowCertModal(false)}
                className="p-1 text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3.5 text-slate-700">
              <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs">การเชื่อมต่อมีความปลอดภัยขั้นสูง</p>
                  <p className="text-[11px] text-emerald-700">ข้อมูลของคุณจะถูกเข้ารหัสก่อนส่งไปยังเซิร์ฟเวอร์ สอศ.</p>
                </div>
              </div>

              <div className="space-y-1.5 bg-slate-50 p-3 rounded-lg border border-slate-200 font-mono text-xs">
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">โดเมนจำลอง:</span>
                  <span className="font-semibold text-slate-900">ovec.go.th</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">ผู้ออกใบรับรอง:</span>
                  <span className="font-semibold text-slate-900">Thai Government CA Root</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">การเข้ารหัส:</span>
                  <span className="font-semibold text-slate-900">TLS 1.3 / AES-256-GCM</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">สถานะเซสชัน:</span>
                  <span className="font-semibold text-emerald-700">Active & Verified</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed">
                ระบบบริหารจัดการและประเมินองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (AFT Center) เชื่อมต่อภายใต้มาตรฐานความปลอดภัยของศูนย์เทคโนโลยีสารสนเทศและกำลังคนอาชีวศึกษา
              </p>
            </div>

            <div className="p-3 bg-slate-100 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setShowCertModal(false)}
                className="px-4 py-1.5 bg-[#0d2850] hover:bg-blue-900 text-white rounded-md text-xs font-semibold cursor-pointer"
              >
                เข้าใจแล้ว
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
