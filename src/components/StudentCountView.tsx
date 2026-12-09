import React, { useState } from 'react';
import { 
  Users, 
  AlertCircle, 
  Lock, 
  ArrowRight, 
  Info, 
  X, 
  CheckCircle2, 
  Edit3,
  Building2,
  Calendar
} from 'lucide-react';

interface StudentCountViewProps {
  onGoHome: () => void;
}

export const StudentCountView: React.FC<StudentCountViewProps> = ({ onGoHome }) => {
  const [vocCount, setVocCount] = useState<number>(272); // ปวช.
  const [highVocCount, setHighVocCount] = useState<number>(146); // ปวส.
  const [isLocked, setIsLocked] = useState<boolean>(true);

  const totalCount = vocCount + highVocCount;

  const getCollegeSize = (count: number) => {
    if (count <= 1000) return 'สถานศึกษาขนาดเล็ก (S)';
    if (count <= 2000) return 'สถานศึกษาขนาดกลาง (M)';
    return 'สถานศึกษาขนาดใหญ่ (L)';
  };

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      
      {/* 1. Pink Alert Notification (Matching exact screenshot) */}
      <div className="p-3.5 px-4 rounded-md bg-[#fef2f2] border border-[#fecaca] text-[#991b1b] flex items-center justify-between text-xs sm:text-sm font-['Prompt',sans-serif]">
        <div className="flex items-center gap-2.5 font-medium">
          <X className="w-4 h-4 text-[#991b1b] shrink-0 stroke-[2.5]" />
          <span>ปิดระบบการกำหนดจำนวนผู้เรียน (เพื่อรับการประเมิน)</span>
        </div>
      </div>

      {/* 2. Main Card Container with Dark Navy Header (Matching exact screenshot) */}
      <div className="bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden font-['Prompt',sans-serif]">
        
        {/* Dark Slate / Navy Card Header */}
        <div className="bg-[#2c3e50] text-white px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-white" />
            <h2 className="font-semibold text-sm sm:text-base tracking-wide">
              ระบุจำนวนผู้เรียน ประจำปีงบประมาณ 2569
            </h2>
          </div>
          <span className="text-xs text-slate-300">
            วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </span>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8 space-y-5">
          
          {/* Yellow Criteria Box (Exact wording from screenshot) */}
          <div className="p-4 rounded-md bg-[#fefce8] border-l-4 border-amber-400 text-slate-800 text-xs sm:text-sm space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-900">
              <Info className="w-4 h-4 text-amber-600 shrink-0" />
              <span>เกณฑ์การจัดขนาดสถานศึกษา</span>
            </div>
            <ul className="space-y-1 text-slate-700 pl-6 list-disc text-xs sm:text-sm">
              <li>สถานศึกษาขนาดเล็ก (S): รวมผู้เรียนไม่เกิน 1,000 คน</li>
              <li>สถานศึกษาขนาดกลาง (M): รวมผู้เรียนตั้งแต่ 1,001 ถึง 2,000 คน</li>
              <li>สถานศึกษาขนาดใหญ่ (L): รวมผู้เรียนตั้งแต่ 2,001 คนขึ้นไป</li>
            </ul>
          </div>

          {/* Red Lock Note Box (Exact wording from screenshot) */}
          <div className="p-3 px-4 rounded-md bg-[#fef2f2] border border-[#fecaca] text-[#991b1b] text-xs sm:text-sm flex items-center gap-2">
            <Lock className="w-4 h-4 shrink-0 text-[#991b1b]" />
            <span>หมายเหตุ: ระบบบล็อกการแก้ไขเนื่องจากมีการอัปโหลดเอกสารเข้าสู่ระบบแล้ว</span>
          </div>

          {/* Input Fields Row 1: ปวช. & ปวส. */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                ผู้เรียน ระดับ ปวช. (คน) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                disabled={isLocked}
                value={vocCount}
                onChange={(e) => setVocCount(Number(e.target.value))}
                className="w-full text-base font-semibold text-slate-800 bg-[#f1f5f9] border border-slate-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                ผู้เรียน ระดับ ปวส. (คน) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                disabled={isLocked}
                value={highVocCount}
                onChange={(e) => setHighVocCount(Number(e.target.value))}
                className="w-full text-base font-semibold text-slate-800 bg-[#f1f5f9] border border-slate-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Input Fields Row 2: รวมผู้เรียน & ขนาดสถานศึกษา */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                รวมผู้เรียนทั้ง 2 ระดับ:
              </label>
              <div className="w-full text-base font-bold text-slate-900 bg-white border border-slate-300 rounded-md p-3 shadow-2xs">
                {totalCount} คน
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                ขนาดสถานศึกษาที่ประมวลผลได้:
              </label>
              <div className="w-full text-base font-bold text-[#e11d48] bg-white border border-slate-300 rounded-md p-3 shadow-2xs">
                {getCollegeSize(totalCount)}
              </div>
            </div>
          </div>

          {/* Centered Button: ไปยังหน้าหลัก (Exact from screenshot) */}
          <div className="pt-8 pb-3 flex justify-center">
            <button
              onClick={onGoHome}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-300 shadow-2xs transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 text-slate-600" />
              <span>ไปยังหน้าหลัก</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
