import React, { useState, useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  RotateCcw, 
  AlertTriangle, 
  Sparkles, 
  FolderOpen, 
  Lock, 
  Scale, 
  ThumbsUp, 
  Send,
  Eye,
  Info
} from 'lucide-react';
import { StandardCriteriaItem, EvaluationItemStatus } from '../types';
import { sanitizeSafeUrl, sanitizeTextInput } from '../utils/security';

interface EvaluatorScoringModalProps {
  criterion: StandardCriteriaItem;
  isOpen: boolean;
  onClose: () => void;
  onSaveScore: (
    criteriaId: 'c1' | 'c2' | 'c3' | 'c4' | 'c5',
    score: number,
    decision: EvaluationItemStatus,
    feedback: string
  ) => void;
  collegeName?: string;
}

export const EvaluatorScoringModal: React.FC<EvaluatorScoringModalProps> = ({
  criterion,
  isOpen,
  onClose,
  onSaveScore,
  collegeName = 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
}) => {
  const [score, setScore] = useState<number>(criterion.evaluatorScore ?? criterion.selfScore);
  const [feedback, setFeedback] = useState<string>(criterion.feedback ?? '');
  const [decision, setDecision] = useState<EvaluationItemStatus>(criterion.status ?? 'ผ่านการประเมิน');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<string | null>(null);

  useEffect(() => {
    setScore(criterion.evaluatorScore ?? criterion.selfScore);
    setFeedback(criterion.feedback ?? '');
    setDecision(criterion.status ?? 'ผ่านการประเมิน');
    setErrorMsg(null);
  }, [criterion]);

  if (!isOpen) return null;

  // Percentage quick score presets
  const handlePresetPercentage = (percentage: number) => {
    const calculated = Math.round((criterion.maxScore * percentage) / 100);
    setScore(calculated);
    setErrorMsg(null);
  };

  const handleScoreChange = (valStr: string) => {
    if (valStr === '') {
      setScore(0);
      setErrorMsg(null);
      return;
    }
    const val = Number(valStr);
    if (isNaN(val)) return;

    if (val < 0) {
      setErrorMsg('คะแนนต้องไม่ติดลบ (ไม่น้อยกว่า 0)');
    } else if (val > criterion.maxScore) {
      setErrorMsg(`คะแนนต้องไม่เกินคะแนนเต็มของข้อนี้ (สูงสุดไม่เกิน ${criterion.maxScore} คะแนน)`);
    } else {
      setErrorMsg(null);
    }
    setScore(val);
  };

  const handleSave = (chosenDecision: EvaluationItemStatus) => {
    if (score < 0 || score > criterion.maxScore) {
      setErrorMsg(`กรุณากรอกคะแนนระหว่าง 0 ถึง ${criterion.maxScore} คะแนน`);
      return;
    }

    onSaveScore(criterion.id, score, chosenDecision, sanitizeTextInput(feedback, 1000));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in duration-150">
        
        {/* Modal Header (Navy Theme) */}
        <div className="bg-[#0d2850] text-white p-4 sm:p-5 flex items-center justify-between border-b-2 border-[#d97706]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-400/40 flex items-center justify-center font-bold">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs uppercase px-2 py-0.5 rounded bg-amber-400 text-[#0d2850] font-['Prompt',sans-serif]">
                  {criterion.code}
                </span>
                <span className="text-xs text-blue-200 font-mono">
                  (คะแนนเต็ม {criterion.maxScore} คะแนน)
                </span>
              </div>
              <h3 className="font-bold text-base sm:text-lg text-white font-['Prompt',sans-serif] mt-0.5">
                {criterion.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-slate-700">
          
          {/* Section 1: ข้อมูลผลงานที่สถานศึกษาส่งมา */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 font-['Prompt',sans-serif] text-xs flex items-center gap-1.5">
                <Info className="w-4 h-4 text-blue-600" />
                <span>ข้อมูลผลงานที่สถานศึกษาส่งมา ({collegeName})</span>
              </span>
              <span className="text-xs text-blue-800 bg-blue-100 font-semibold px-2 py-0.5 rounded">
                คะแนนประเมินตนเอง: {criterion.selfScore} / {criterion.maxScore}
              </span>
            </div>
            <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
              {criterion.submittedSummary}
            </p>
          </div>

          {/* Section 2: ลิงก์ไดรฟ์และไฟล์ที่สถานศึกษาส่งมา */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* 2.1 ลิงก์ไดรฟ์ (Google Drive) */}
            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 space-y-2">
              <span className="font-bold text-blue-950 font-['Prompt',sans-serif] text-xs flex items-center gap-1.5">
                <FolderOpen className="w-4 h-4 text-blue-700" />
                <span>ลิงก์ไดรฟ์รวบรวมหลักฐาน (Google Drive)</span>
              </span>
              <p className="text-[11px] text-slate-600">
                โฟลเดอร์หลักฐานภาพถ่าย คลิปวิดีโอ และเอกสารประกอบการประเมิน
              </p>
              <a
                href={sanitizeSafeUrl(criterion.driveLink)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition shadow-xs cursor-pointer"
              >
                <span>เปิดดูโฟลเดอร์ไดรฟ์หลักฐาน</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 2.2 ไฟล์ที่สถานศึกษาส่งมา */}
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
              <span className="font-bold text-slate-900 font-['Prompt',sans-serif] text-xs flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>ไฟล์เอกสารที่แนบมา ({criterion.attachedFiles.length} ฉบับ)</span>
              </span>
              <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                {criterion.attachedFiles.map((file, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between p-1.5 rounded bg-slate-50 border border-slate-200 text-xs"
                  >
                    <span className="truncate max-w-[210px] text-slate-700 font-medium">
                      {file}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewFile(file)}
                      className="text-blue-700 hover:text-blue-900 font-semibold text-[11px] flex items-center gap-1 cursor-pointer shrink-0 ml-1"
                    >
                      <Eye className="w-3 h-3" />
                      <span>ดูไฟล์</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Section 3: ช่องกรอกคะแนนที่ประเมินได้ & ปุ่มลัดคะแนนด่วน */}
          <div className="bg-amber-50/40 p-4 sm:p-5 rounded-xl border-2 border-amber-300 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <label className="font-bold text-slate-900 font-['Prompt',sans-serif] text-sm block">
                  คะแนนที่ประเมินได้ (Evaluator Score)
                </label>
                <span className="text-[11px] text-slate-500">
                  ต้องไม่เกินคะแนนเต็ม {criterion.maxScore} คะแนน และไม่ติดลบ
                </span>
              </div>

              {/* Number Input with error handling */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <input
                  type="number"
                  min="0"
                  max={criterion.maxScore}
                  value={score}
                  onChange={(e) => handleScoreChange(e.target.value)}
                  className={`w-24 text-center font-bold text-lg font-mono p-2 rounded-lg border bg-white focus:outline-none focus:ring-2 ${
                    errorMsg 
                      ? 'border-rose-500 text-rose-700 focus:ring-rose-200' 
                      : 'border-slate-300 text-[#0d2850] focus:ring-blue-200'
                  }`}
                />
                <span className="font-bold text-slate-500 text-sm">
                  / {criterion.maxScore} คะแนน
                </span>
              </div>
            </div>

            {errorMsg && (
              <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                <span className="font-semibold">{errorMsg}</span>
              </div>
            )}

            {/* Quick Scoring Preset Buttons (Requirement: 100% ดีเยี่ยม, 80% ดี, 60% พอใช้, 40% ปรับปรุง) */}
            <div>
              <span className="font-semibold text-xs text-slate-700 block mb-1.5 font-['Prompt',sans-serif]">
                ปุ่มลัดให้คะแนนด่วนตามอัตราร้อยละเกณฑ์ประเมิน:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => handlePresetPercentage(100)}
                  className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex flex-col items-center justify-center transition shadow-2xs cursor-pointer"
                >
                  <span>100% ดีเยี่ยม</span>
                  <span className="text-[10px] font-mono opacity-90">
                    ({Math.round((criterion.maxScore * 100) / 100)} คะแนน)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handlePresetPercentage(80)}
                  className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex flex-col items-center justify-center transition shadow-2xs cursor-pointer"
                >
                  <span>80% ดี</span>
                  <span className="text-[10px] font-mono opacity-90">
                    ({Math.round((criterion.maxScore * 80) / 100)} คะแนน)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handlePresetPercentage(60)}
                  className="px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex flex-col items-center justify-center transition shadow-2xs cursor-pointer"
                >
                  <span>60% พอใช้</span>
                  <span className="text-[10px] font-mono opacity-90">
                    ({Math.round((criterion.maxScore * 60) / 100)} คะแนน)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handlePresetPercentage(40)}
                  className="px-3 py-2 rounded-lg bg-slate-600 hover:bg-slate-700 text-white font-bold text-xs flex flex-col items-center justify-center transition shadow-2xs cursor-pointer"
                >
                  <span>40% ปรับปรุง</span>
                  <span className="text-[10px] font-mono opacity-90">
                    ({Math.round((criterion.maxScore * 40) / 100)} คะแนน)
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Section 4: ข้อเสนอแนะและจุดเด่นของผลงานเพื่อการพัฒนา */}
          <div>
            <label className="font-bold text-slate-800 font-['Prompt',sans-serif] text-xs sm:text-sm block mb-1">
              ข้อเสนอแนะและจุดเด่นของผลงานเพื่อการพัฒนา
            </label>
            <textarea
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="ระบุจุดเด่นที่น่าชื่นชม ปัญหาอุปสรรค หรือข้อแนะนำที่สถานศึกษาควรนำไปพัฒนาเพิ่มเติม..."
              className="w-full border border-slate-300 rounded-lg p-3 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

        </div>

        {/* Modal Footer: Action Buttons (Approved / Returned) */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition cursor-pointer w-full sm:w-auto"
          >
            ยกเลิก / ปิดหน้าต่าง
          </button>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            {/* ปุ่ม ตีกลับให้แก้ไข (Returned) */}
            <button
              type="button"
              onClick={() => handleSave('ตีกลับให้แก้ไข')}
              disabled={Boolean(errorMsg)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold font-['Prompt',sans-serif] transition shadow-xs cursor-pointer disabled:opacity-50"
              title="ส่งกลับไปให้สถานศึกษาอัปโหลดหลักฐานใหม่"
            >
              <RotateCcw className="w-4 h-4" />
              <span>ตีกลับให้แก้ไข (Returned)</span>
            </button>

            {/* ปุ่ม ผ่านการประเมิน (Approved) */}
            <button
              type="button"
              onClick={() => handleSave('ผ่านการประเมิน')}
              disabled={Boolean(errorMsg)}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0d2850] hover:bg-blue-900 text-white text-xs font-bold font-['Prompt',sans-serif] transition shadow-md cursor-pointer disabled:opacity-50"
              title="อนุมัติและล็อกคะแนนของตัวชี้วัดข้อนี้"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>ผ่านการประเมิน (Approved)</span>
            </button>
          </div>
        </div>

      </div>

      {/* Simulated Document Viewer Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-xs sm:text-sm">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="font-bold text-slate-900 truncate">
                {previewFile}
              </span>
              <button 
                onClick={() => setPreviewFile(null)}
                className="p-1 text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 bg-slate-50 border border-dashed rounded-lg text-center space-y-2 text-slate-600">
              <FileText className="w-10 h-10 text-emerald-600 mx-auto" />
              <p className="font-bold text-slate-800">{previewFile}</p>
              <p className="text-xs text-slate-500">เอกสารหลักฐานทางการของวิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง</p>
              <p className="text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full inline-block border border-emerald-200">
                สถานะ: เอกสารสมบูรณ์ มีการลงนามถูกต้อง
              </p>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setPreviewFile(null)}
                className="px-4 py-1.5 bg-[#0d2850] text-white rounded-lg text-xs font-semibold"
              >
                ปิดตัวอย่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
