import React, { useState } from 'react';
import { 
  Scale, 
  FileCheck2, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  RotateCcw, 
  AlertTriangle, 
  Sparkles, 
  Award, 
  Printer, 
  UserCheck, 
  Building2, 
  Clock, 
  ShieldCheck,
  FolderOpen
} from 'lucide-react';
import { StandardCriteriaItem, EvaluationItemStatus, EvaluationRequest, SystemAccountRecord } from '../types';
import { EvaluatorScoringModal } from './EvaluatorScoringModal';
import { sanitizeSafeUrl } from '../utils/security';

interface EvaluatorScoringViewProps {
  criteriaList: StandardCriteriaItem[];
  onUpdateCriterion: (
    criteriaId: 'c1' | 'c2' | 'c3' | 'c4' | 'c5',
    score: number,
    decision: EvaluationItemStatus,
    feedback: string
  ) => void;
  evaluationRequest?: EvaluationRequest;
  onOpenPrintSAR: () => void;
  currentUser: SystemAccountRecord;
}

export const EvaluatorScoringView: React.FC<EvaluatorScoringViewProps> = ({
  criteriaList,
  onUpdateCriterion,
  evaluationRequest,
  onOpenPrintSAR,
  currentUser,
}) => {
  const [activeCriterionForModal, setActiveCriterionForModal] = useState<StandardCriteriaItem | null>(null);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState<string | null>(null);

  // Compute total evaluator score
  const totalEvaluatorScore = criteriaList.reduce((sum, c) => sum + (c.evaluatorScore ?? c.selfScore), 0);
  const totalSelfScore = criteriaList.reduce((sum, c) => sum + c.selfScore, 0);

  const approvedCount = criteriaList.filter((c) => c.status === 'ผ่านการประเมิน').length;
  const returnedCount = criteriaList.filter((c) => c.status === 'ตีกลับให้แก้ไข').length;

  const handleScoreSaved = (
    criteriaId: 'c1' | 'c2' | 'c3' | 'c4' | 'c5',
    score: number,
    decision: EvaluationItemStatus,
    feedback: string
  ) => {
    onUpdateCriterion(criteriaId, score, decision, feedback);
    setSaveSuccessNotice(`บันทึกคะแนนและผลการพิจารณา (${decision}) เรียบร้อยแล้ว`);
    setTimeout(() => setSaveSuccessNotice(null), 3500);
  };

  const getAwardLevel = (score: number) => {
    if (score >= 90) return { title: 'มาตรฐานดีเด่น ระดับเหรียญทอง', color: 'bg-amber-100 text-amber-900 border-amber-300' };
    if (score >= 80) return { title: 'มาตรฐานดีเด่น ระดับเหรียญเงิน', color: 'bg-slate-200 text-slate-800 border-slate-300' };
    if (score >= 70) return { title: 'มาตรฐาน ระดับเหรียญทองแดง', color: 'bg-amber-200/50 text-amber-950 border-amber-400' };
    return { title: 'ผ่านเกณฑ์มาตรฐานพื้นฐาน', color: 'bg-blue-100 text-blue-900 border-blue-200' };
  };

  const awardTier = getAwardLevel(totalEvaluatorScore);

  return (
    <div className="space-y-6">
      {/* Evaluator Header Bar */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-[#0d2850] text-amber-400">
              <Scale className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-[#0d2850] font-['Prompt',sans-serif]">
              ระบบตรวจประเมินของคณะกรรมการ (Evaluator Scoring)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            ผู้ตรวจประเมินปัจจุบัน: <span className="font-semibold text-slate-700">{currentUser.fullName}</span> • สำนักงานคณะกรรมการการอาชีวศึกษา
          </p>
        </div>

        {/* Action button: Print SAR Report */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPrintSAR}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-lg text-xs font-bold font-['Prompt',sans-serif] transition shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>พิมพ์รายงานแบบคำขอทางการ (SAR Report)</span>
          </button>
        </div>
      </div>

      {saveSuccessNotice && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{saveSuccessNotice}</span>
        </div>
      )}

      {/* Target College Info & Score Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Left 2 Cols: College Inspected Info */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <span className="font-bold text-sm text-slate-900 font-['Prompt',sans-serif] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-700" />
              <span>ข้อมูลสถานศึกษาที่รับการตรวจประเมิน</span>
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 text-[11px] font-mono font-semibold border border-blue-200">
              รหัสสถานศึกษา: C53948062
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div>
              <span className="text-slate-400 block text-xs">สถานศึกษา:</span>
              <span className="font-bold text-slate-900">วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง</span>
            </div>
            <div>
              <span className="text-slate-400 block text-xs">ระดับที่ขอรับการประเมิน:</span>
              <span className="font-bold text-blue-800">ระดับจังหวัด (จังหวัดระยอง) / ระดับภาค</span>
            </div>
            <div>
              <span className="text-slate-400 block text-xs">ผู้ยื่นคำขอรับการประเมิน:</span>
              <span className="text-slate-700">
                {evaluationRequest?.submittedBy || 'ผู้รับผิดชอบหน่วย อวท. วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง'}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-xs">รหัสคำขอติดตาม:</span>
              <span className="font-mono font-semibold text-slate-800">
                {evaluationRequest?.trackingCode || 'AFT-RAYONG-2568-0042'}
              </span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
            <span>สถานะตัวชี้วัด:</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-emerald-800 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>ผ่านแล้ว {approvedCount} มาตรฐาน</span>
              </span>
              {returnedCount > 0 && (
                <span className="flex items-center gap-1 text-rose-700 font-semibold">
                  <RotateCcw className="w-3.5 h-3.5 text-rose-600" />
                  <span>ตีกลับ {returnedCount} มาตรฐาน</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Total Evaluator Score Card */}
        <div className="bg-[#0d2850] text-white p-5 rounded-xl shadow-md border-t-4 border-[#d97706] flex flex-col justify-between space-y-3">
          <div>
            <span className="text-xs uppercase text-blue-200 tracking-wider font-semibold block">
              ผลคะแนนประเมินโดยคณะกรรมการ
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-bold font-mono text-amber-400">
                {totalEvaluatorScore}
              </span>
              <span className="text-slate-300 text-sm">/ 100 คะแนน</span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              (คะแนนประเมินตนเองของสถานศึกษา: {totalSelfScore} คะแนน)
            </p>
          </div>

          <div className={`p-2.5 rounded-lg text-xs font-bold border text-center ${awardTier.color}`}>
            {awardTier.title}
          </div>
        </div>

      </div>

      {/* Main Scoring Table: 5 Standard Criteria */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-slate-900 font-['Prompt',sans-serif]">
              รายการมาตรฐานและตัวชี้วัดที่ต้องตรวจประเมิน (5 มาตรฐาน)
            </h3>
            <p className="text-xs text-slate-500">
              คลิกปุ่ม "ตรวจตัวชี้วัด" เพื่อตรวจสอบข้อมูลผลงาน ลิงก์ไดรฟ์ และกรอกคะแนน
            </p>
          </div>
          <span className="text-xs text-slate-400">
            ระบบล็อกคะแนนอัตโนมัติเมื่อกดอนุมัติ (Approved)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">ลำดับ</th>
                <th className="py-3.5 px-4 min-w-[240px]">มาตรฐานและตัวชี้วัด</th>
                <th className="py-3.5 px-4 text-center min-w-[100px]">คะแนนเต็ม</th>
                <th className="py-3.5 px-4 text-center min-w-[120px]">คะแนนที่ประเมินได้</th>
                <th className="py-3.5 px-4 min-w-[140px]">หลักฐานไดรฟ์/ไฟล์</th>
                <th className="py-3.5 px-4 text-center min-w-[130px]">สถานะพิจารณา</th>
                <th className="py-3.5 px-4 text-center min-w-[140px]">ตรวจประเมิน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {criteriaList.map((crit, idx) => (
                <tr key={crit.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-4 px-4 text-center font-bold text-slate-500">
                    {idx + 1}
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-bold text-slate-900 block font-['Prompt',sans-serif]">
                      {crit.title}
                    </span>
                    <span className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {crit.description}
                    </span>
                    {crit.feedback && (
                      <span className="inline-block mt-1 text-[11px] text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        💬 ข้อเสนอแนะ: {crit.feedback}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center font-mono font-bold text-slate-700">
                    {crit.maxScore}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-block px-3 py-1 rounded-lg font-mono font-bold text-base bg-amber-50 text-[#0d2850] border border-amber-300">
                      {crit.evaluatorScore ?? crit.selfScore}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <a
                        href={sanitizeSafeUrl(crit.driveLink)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:text-blue-900 text-xs font-semibold flex items-center gap-1"
                      >
                        <FolderOpen className="w-3.5 h-3.5 text-blue-600" />
                        <span>Google Drive</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                      <span className="text-[11px] text-slate-400 block">
                        แนบ {crit.attachedFiles.length} ไฟล์เอกสาร
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    {crit.status === 'ผ่านการประเมิน' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>ผ่านการประเมิน</span>
                      </span>
                    ) : crit.status === 'ตีกลับให้แก้ไข' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-300">
                        <RotateCcw className="w-3 h-3 text-rose-600" />
                        <span>ตีกลับให้แก้ไข</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                        <Clock className="w-3 h-3" />
                        <span>รอตรวจประเมิน</span>
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => setActiveCriterionForModal(crit)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0d2850] hover:bg-blue-900 text-white rounded-lg text-xs font-bold font-['Prompt',sans-serif] transition shadow-xs cursor-pointer"
                    >
                      <Scale className="w-3.5 h-3.5 text-amber-400" />
                      <span>ตรวจตัวชี้วัด</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Evaluator Scoring Modal */}
      {activeCriterionForModal && (
        <EvaluatorScoringModal
          criterion={activeCriterionForModal}
          isOpen={Boolean(activeCriterionForModal)}
          onClose={() => setActiveCriterionForModal(null)}
          onSaveScore={handleScoreSaved}
        />
      )}
    </div>
  );
};
