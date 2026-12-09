import React from 'react';
import { 
  Printer, 
  X, 
  ArrowLeft, 
  FileCheck2, 
  Building2,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { StandardCriteriaItem, EvaluationRequest, ProjectItem } from '../types';

interface PrintSARReportViewProps {
  isOpen: boolean;
  onClose: () => void;
  criteriaList: StandardCriteriaItem[];
  evaluationRequest?: EvaluationRequest;
  projects?: ProjectItem[];
}

export const PrintSARReportView: React.FC<PrintSARReportViewProps> = ({
  isOpen,
  onClose,
  criteriaList,
  evaluationRequest,
  projects = [],
}) => {
  if (!isOpen) return null;

  const totalSelfScore = criteriaList.reduce((sum, c) => sum + c.selfScore, 0);
  const totalEvaluatorScore = criteriaList.reduce((sum, c) => sum + (c.evaluatorScore ?? c.selfScore), 0);
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);

  const handlePrint = () => {
    window.print();
  };

  const getAwardThai = (score: number) => {
    if (score >= 90) return 'ระดับเหรียญทอง (ดีเด่น)';
    if (score >= 80) return 'ระดับเหรียญเงิน';
    if (score >= 70) return 'ระดับเหรียญทองแดง';
    return 'ผ่านเกณฑ์มาตรฐานพื้นฐาน';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex flex-col items-center p-0 sm:p-6 print:p-0 print:bg-white print:static print:z-auto print:overflow-visible">
      
      {/* Top Floating Control Bar (Hidden on Print: no-print) */}
      <div className="no-print w-full max-w-4xl bg-slate-900 text-white px-5 py-3 rounded-t-xl sm:rounded-xl mb-4 flex items-center justify-between shadow-xl border border-slate-700">
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="font-bold text-sm font-['Prompt',sans-serif]">
            ตัวอย่างก่อนพิมพ์แบบรายงานผลการประเมินตนเองทางการ (SAR Report Preview)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d97706] hover:bg-amber-600 text-white rounded-lg text-xs font-bold font-['Prompt',sans-serif] transition shadow-md cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>สั่งพิมพ์รายงาน (Print SAR)</span>
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Official Government Formal Document Paper (A4 Black & White format) */}
      <div className="w-full max-w-4xl bg-white text-black p-8 sm:p-12 shadow-2xl rounded-none sm:rounded-xl border border-slate-300 print:border-none print:shadow-none print:p-0 print:max-w-none print:w-full font-serif leading-relaxed text-slate-900">
        
        {/* Document Header with Royal / OVEC Emblem */}
        <div className="text-center space-y-2 border-b-2 border-black pb-6">
          {/* Emblem representation */}
          <div className="w-24 h-24 mx-auto mb-2 flex flex-col items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
              alt="ตราสัญลักษณ์ วทอ.ตากสินระยอง"
              className="w-20 h-20 object-contain rounded-full border border-black/40 p-0.5"
            />
            <span className="text-[9px] font-bold tracking-tighter mt-1 font-['Prompt',sans-serif]">
              วทอ.ตากสินระยอง • สอศ.
            </span>
          </div>

          <p className="font-bold text-base sm:text-lg font-['Prompt',sans-serif] tracking-wide">
            สำนักงานคณะกรรมการการอาชีวศึกษา กระทรวงศึกษาธิการ
          </p>
          <h1 className="font-bold text-xl sm:text-2xl font-['Prompt',sans-serif] text-black">
            แบบรายงานผลการประเมินตนเอง (Self-Assessment Report : SAR)
          </h1>
          <p className="font-bold text-base font-['Prompt',sans-serif]">
            การประเมินองค์การมาตรฐานและสมาชิกดีเด่น องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.)
          </p>
          <p className="font-semibold text-sm">
            ประจำปีการศึกษา ๒๕๖๘
          </p>
        </div>

        {/* Institution Data Section */}
        <div className="my-6 space-y-2 text-sm sm:text-base border-b border-black/30 pb-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
            <div>
              <strong>ชื่อสถานศึกษา:</strong> วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
            </div>
            <div>
              <strong>รหัสหน่วย อวท.:</strong> C53948062
            </div>
            <div>
              <strong>สังกัด:</strong> สถาบันการอาชีวศึกษาภาคตะวันออก สำนักงานคณะกรรมการการอาชีวศึกษา
            </div>
            <div>
              <strong>ประเภทขนาดสถานศึกษา:</strong> สถานศึกษาขนาดใหญ่
            </div>
            <div>
              <strong>ระดับที่ขอรับการประเมิน:</strong> {evaluationRequest?.evaluationLevel || 'ระดับจังหวัดระยอง / ระดับภาค'}
            </div>
            <div>
              <strong>รหัสติดตามคำขอ (Tracking Code):</strong> {evaluationRequest?.trackingCode || 'AFT-RAYONG-2568-0042'}
            </div>
          </div>
        </div>

        {/* Official 5 Standards Score Table */}
        <div className="my-6 space-y-3">
          <h3 className="font-bold text-base font-['Prompt',sans-serif]">
            ตารางสรุปคะแนนการประเมินแยกมาตรฐานทั้ง ๕ มาตรฐาน
          </h3>

          <table className="w-full text-left text-xs sm:text-sm border-collapse border border-black">
            <thead>
              <tr className="border-b-2 border-black bg-slate-100 print:bg-white text-center font-bold">
                <th className="border border-black p-2.5 w-12">ลำดับ</th>
                <th className="border border-black p-2.5">มาตรฐานการประเมิน อวท.</th>
                <th className="border border-black p-2.5 w-24 text-center">คะแนนเต็ม</th>
                <th className="border border-black p-2.5 w-28 text-center">ประเมินตนเอง</th>
                <th className="border border-black p-2.5 w-28 text-center">กรรมการประเมิน</th>
                <th className="border border-black p-2.5 w-28 text-center">ผลการพิจารณา</th>
              </tr>
            </thead>
            <tbody>
              {criteriaList.map((crit, idx) => (
                <tr key={crit.id} className="border-b border-black">
                  <td className="border border-black p-2.5 text-center font-bold">
                    {idx + 1}
                  </td>
                  <td className="border border-black p-2.5">
                    <span className="font-bold block">{crit.title}</span>
                    <span className="text-[11px] text-slate-700 block">{crit.description}</span>
                  </td>
                  <td className="border border-black p-2.5 text-center font-mono font-bold">
                    {crit.maxScore}
                  </td>
                  <td className="border border-black p-2.5 text-center font-mono">
                    {crit.selfScore}
                  </td>
                  <td className="border border-black p-2.5 text-center font-mono font-bold">
                    {crit.evaluatorScore ?? crit.selfScore}
                  </td>
                  <td className="border border-black p-2.5 text-center font-bold">
                    {crit.status}
                  </td>
                </tr>
              ))}

              {/* Total Row */}
              <tr className="border-t-2 border-black font-bold bg-slate-50 print:bg-white">
                <td colSpan={2} className="border border-black p-3 text-right">
                  ผลรวมคะแนนสุทธิ (Total Score)
                </td>
                <td className="border border-black p-3 text-center font-mono">
                  100
                </td>
                <td className="border border-black p-3 text-center font-mono">
                  {totalSelfScore}
                </td>
                <td className="border border-black p-3 text-center font-mono text-base">
                  {totalEvaluatorScore}
                </td>
                <td className="border border-black p-3 text-center text-xs">
                  {totalEvaluatorScore >= 70 ? 'ผ่านเกณฑ์มาตรฐาน' : 'ต้องปรับปรุง'}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Award Tier Statement */}
          <div className="p-3 border border-black rounded my-4 text-center text-sm font-semibold">
            สรุปผลการประเมินในภาพรวม: ได้รับการรับรองเป็น <strong>"{getAwardThai(totalEvaluatorScore)}"</strong> ด้วยคะแนนรวม {totalEvaluatorScore} คะแนน
          </div>
        </div>

        {/* Project Summary Evidence List */}
        {projects.length > 0 && (
          <div className="my-6 space-y-2 border-t border-black/30 pt-4 text-xs sm:text-sm">
            <h4 className="font-bold font-['Prompt',sans-serif]">
              สรุปโครงการและงบประมาณอุดหนุนตามแผนปฏิบัติการ (งบประมาณรวมทั้งสิ้น {totalBudget.toLocaleString('th-TH')} บาท)
            </h4>
            <ol className="list-decimal list-inside space-y-1 text-slate-800">
              {projects.map((p, i) => (
                <li key={p.id}>
                  <strong>{p.name}</strong> ({p.responsibleClub}) — งบอุดหนุน {p.budget.toLocaleString('th-TH')} บาท [สถานะ: {p.status}]
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Official Certification Statement */}
        <div className="my-6 text-xs sm:text-sm leading-relaxed border-t border-black/30 pt-4">
          <p>
            ขอรับรองว่าข้อมูลผลงาน เอกสารหลักฐานแผนปฏิบัติกิจกรรม (ผป.๑-๑ ถึง ผป.๙) รายงานผลโครงการ ตลอดจนหลักฐานทางอิเล็กทรอนิกส์ทั้งหมดที่ยื่นผ่านระบบ AFT Center เป็นความจริงและถูกต้องตามระเบียบสำนักงานคณะกรรมการการอาชีวศึกษา ว่าด้วยองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย พ.ศ. ๒๕๖๒ ทุกประการ
          </p>
        </div>

        {/* Official Signatures Section (Left: President of AFT, Right: College Director) */}
        <div className="mt-12 pt-6 border-t-2 border-black page-break-inside-avoid">
          <div className="grid grid-cols-2 gap-8 text-center text-xs sm:text-sm">
            
            {/* Signature 1: นายกองค์การ อวท. สถานศึกษา */}
            <div className="space-y-4">
              <p>ลงชื่อ ................................................................</p>
              <div className="leading-snug">
                <p className="font-bold">(นายกิตติศักดิ์ ชัยมงคล)</p>
                <p>นายกองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย</p>
                <p>วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง</p>
                <p className="text-xs text-slate-600 mt-2">
                  วันที่ ...... เดือน ..................... พ.ศ. ๒๕๖๘
                </p>
              </div>
            </div>

            {/* Signature 2: ผู้อำนวยการวิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง */}
            <div className="space-y-4">
              <p>ลงชื่อ ................................................................</p>
              <div className="leading-snug">
                <p className="font-bold">(................................................................)</p>
                <p>ผู้อำนวยการวิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง</p>
                <p>ประธานคณะกรรมการบริหารสถานศึกษา</p>
                <p className="text-xs text-slate-600 mt-2">
                  วันที่ ...... เดือน ..................... พ.ศ. ๒๕๖๘
                </p>
              </div>
            </div>

          </div>

          {/* College Seal Stamp Box representation */}
          <div className="mt-8 text-center">
            <div className="inline-block border border-dashed border-black/40 rounded-full w-24 h-24 p-2 text-center text-[10px] text-slate-500 flex flex-col items-center justify-center">
              <span>[ ประทับตรา ]</span>
              <span>สถานศึกษา</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
