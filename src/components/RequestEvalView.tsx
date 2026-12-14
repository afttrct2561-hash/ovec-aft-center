import React, { useState } from 'react';
import { 
  FileCheck2, 
  Send, 
  Award, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Building2, 
  Scale, 
  FileText, 
  ShieldCheck,
  Sparkles,
  Printer,
  Eye,
  X
} from 'lucide-react';
import { EvaluationRequest, SystemAccountRecord } from '../types';

interface RequestEvalViewProps {
  evaluationRequests: EvaluationRequest[];
  onSubmitRequest: (newReq: EvaluationRequest) => void;
  uploadedFilesCount: number;
  projectsCount: number;
  onOpenPrintSAR?: () => void;
  onNavigateEvaluator?: () => void;
  currentUser: SystemAccountRecord;
}

export const RequestEvalView: React.FC<RequestEvalViewProps> = ({
  evaluationRequests,
  onSubmitRequest,
  uploadedFilesCount,
  projectsCount,
  onOpenPrintSAR,
  currentUser,
}) => {
  // Evaluation level selector
  const [level, setLevel] = useState<'ระดับจังหวัด' | 'ระดับภาค' | 'ระดับชาติ'>('ระดับจังหวัด');
  const [collegeSize, setCollegeSize] = useState<'สถานศึกษาขนาดใหญ่' | 'สถานศึกษาขนาดกลาง' | 'สถานศึกษาขนาดเล็ก'>('สถานศึกษาขนาดใหญ่');
  
  // Self assessment scores for the 5 official components
  const [c1, setC1] = useState<number>(19); // เต็ม 20
  const [c2, setC2] = useState<number>(24); // เต็ม 25
  const [c3, setC3] = useState<number>(23); // เต็ม 25
  const [c4, setC4] = useState<number>(14); // เต็ม 15
  const [c5, setC5] = useState<number>(14); // เต็ม 15
  const [remarks, setRemarks] = useState<string>('เอกสารหลักฐาน ผป.1-1 ถึง ผป.9 และรายงานโครงการครบถ้วน');

  const [activeRequestDetails, setActiveRequestDetails] = useState<EvaluationRequest | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  const totalScore = c1 + c2 + c3 + c4 + c5;

  const getAwardTier = (score: number) => {
    if (score >= 90) return { title: 'ระดับเหรียญทอง (ดีเด่น)', color: 'text-amber-800 bg-amber-100 border-amber-300' };
    if (score >= 80) return { title: 'ระดับเหรียญเงิน', color: 'text-slate-800 bg-slate-200 border-slate-300' };
    if (score >= 70) return { title: 'ระดับเหรียญทองแดง', color: 'text-amber-900 bg-amber-200/60 border-amber-400' };
    return { title: 'ผ่านเกณฑ์มาตรฐานพื้นฐาน', color: 'text-blue-800 bg-blue-100 border-blue-200' };
  };

  const currentTier = getAwardTier(totalScore);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newReq: EvaluationRequest = {
      id: `req-${Date.now()}`,
      trackingCode: `AFT-RAYONG-2568-${randomNum}`,
      academicYear: '2568',
      evaluationLevel: level,
      category: collegeSize,
      collegeName: 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
      submittedBy: `${currentUser.fullName} (${currentUser.username})`,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'ยื่นคำขอแล้ว',
      criteriaScores: { c1, c2, c3, c4, c5 },
      totalSelfScore: totalScore,
      attachedDocsCount: uploadedFilesCount,
      remarks: remarks.trim(),
    };

    onSubmitRequest(newReq);
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-[#e0e7ff] text-[#0d2850]">
              <FileCheck2 className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-[#0d2850] font-['Prompt',sans-serif]">
              ยื่นคำขอรับการประเมินมาตรฐาน อวท. (requestEval)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            แบบยื่นคำขอรับการประเมินองค์การมาตรฐานและสมาชิกดีเด่น องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย ประจำปีการศึกษา 2568
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {onOpenPrintSAR && (
            <button
              type="button"
              onClick={onOpenPrintSAR}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-lg font-bold font-['Prompt',sans-serif] shadow-xs cursor-pointer"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              <span>พิมพ์แบบคำขอ (รายงาน SAR)</span>
            </button>
          )}

          <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>ระบบเปิดรับคำขอ: 1 พ.ย. 2568 - 15 ม.ค. 2569</span>
          </span>
        </div>
      </div>

      {submitSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center gap-3 text-emerald-900 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <p className="font-bold">ยื่นคำขอรับการประเมินเรียบร้อยแล้ว!</p>
            <p className="text-xs text-emerald-700">
              ระบบได้ออกรหัสติดตามคำขอและส่งข้อมูลเข้าสู่ระบบตรวจสอบของคณะกรรมการประเมิน สอศ. เรียบร้อย
            </p>
          </div>
        </div>
      )}

      {/* Main Grid: Form on left, Summary / Checklist on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Form: Left 2 Cols */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-base font-bold text-slate-900 font-['Prompt',sans-serif] flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#d97706]" />
              <span>1. ข้อมูลทั่วไปของสถานศึกษาและระดับการประเมิน</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                สถานศึกษา
              </label>
              <input
                type="text"
                disabled
                value="วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง"
                className="w-full bg-slate-100 border border-slate-300 rounded-lg p-2.5 text-slate-700 font-semibold cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                รหัสบัญชี อวท. ผู้ยื่น
              </label>
              <input
                type="text"
                disabled
                value={`${currentUser.username} (${currentUser.fullName})`}
                className="w-full bg-slate-100 border border-slate-300 rounded-lg p-2.5 text-slate-700 font-mono text-xs cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                ระดับที่ขอรับการประเมิน <span className="text-rose-500">*</span>
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as any)}
                className="w-full border border-slate-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="ระดับจังหวัด">ระดับจังหวัด (จังหวัดระยอง)</option>
                <option value="ระดับภาค">ระดับภาค (ภาคตะวันออกและกรุงเทพฯ)</option>
                <option value="ระดับชาติ">ระดับชาติ</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                ประเภทขนาดสถานศึกษา
              </label>
              <select
                value={collegeSize}
                onChange={(e) => setCollegeSize(e.target.value as any)}
                className="w-full border border-slate-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="สถานศึกษาขนาดใหญ่">สถานศึกษาขนาดใหญ่ (นักศึกษาเกิน 1,000 คน)</option>
                <option value="สถานศึกษาขนาดกลาง">สถานศึกษาขนาดกลาง</option>
                <option value="สถานศึกษาขนาดเล็ก">สถานศึกษาขนาดเล็ก</option>
              </select>
            </div>
          </div>

          {/* Component 5 Standard Scores */}
          <div className="border-t border-slate-200 pt-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 font-['Prompt',sans-serif] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#d97706]" />
                <span>2. คะแนนประเมินตนเองตาม 5 องค์ประกอบมาตรฐาน อวท.</span>
              </h3>
              <span className="text-xs text-slate-500">
                คะแนนรวมเต็ม 100 คะแนน
              </span>
            </div>

            <div className="space-y-3.5 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm">
              {/* C1 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <div>
                  <p className="font-semibold text-slate-800">
                    องค์ประกอบที่ 1: การจัดสำนักงาน สภาพทั่วไป และคณะกรรมการ
                  </p>
                  <p className="text-[11px] text-slate-500">
                    สถานที่ตั้ง แผนภูมิบริหาร ป้ายนิเทศ และคำสั่งแต่งตั้ง (เต็ม 20 คะแนน)
                  </p>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={c1}
                    onChange={(e) => setC1(Number(e.target.value))}
                    className="w-16 border border-slate-300 rounded-lg p-1.5 text-center font-bold font-mono text-blue-900 bg-white"
                  />
                  <span className="text-slate-400 text-xs">/ 20</span>
                </div>
              </div>

              {/* C2 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <div>
                  <p className="font-semibold text-slate-800">
                    องค์ประกอบที่ 2: การจัดทำแผนปฏิบัติการและงบประมาณ (ผป.1-1 ถึง ผป.9)
                  </p>
                  <p className="text-[11px] text-slate-500">
                    การมีส่วนร่วม เอกสารการประชุม และการอนุมัติแผน (เต็ม 25 คะแนน)
                  </p>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <input
                    type="number"
                    min="0"
                    max="25"
                    value={c2}
                    onChange={(e) => setC2(Number(e.target.value))}
                    className="w-16 border border-slate-300 rounded-lg p-1.5 text-center font-bold font-mono text-blue-900 bg-white"
                  />
                  <span className="text-slate-400 text-xs">/ 25</span>
                </div>
              </div>

              {/* C3 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <div>
                  <p className="font-semibold text-slate-800">
                    องค์ประกอบที่ 3: การดำเนินกิจกรรมตามแผนปฏิบัติการ 5 ด้าน
                  </p>
                  <p className="text-[11px] text-slate-500">
                    วิชาการ, คุณธรรม, ศิลปวัฒนธรรม/รัฐพิธี, สิ่งแวดล้อม, กีฬา/ลูกเสือ (เต็ม 25 คะแนน)
                  </p>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <input
                    type="number"
                    min="0"
                    max="25"
                    value={c3}
                    onChange={(e) => setC3(Number(e.target.value))}
                    className="w-16 border border-slate-300 rounded-lg p-1.5 text-center font-bold font-mono text-blue-900 bg-white"
                  />
                  <span className="text-slate-400 text-xs">/ 25</span>
                </div>
              </div>

              {/* C4 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <div>
                  <p className="font-semibold text-slate-800">
                    องค์ประกอบที่ 4: การติดตาม ตรวจสอบ และรายงานผลโครงการ
                  </p>
                  <p className="text-[11px] text-slate-500">
                    รายงานผลโครงการ เอกสารค่าใช้จ่ายจริง และการประเมินผล (เต็ม 15 คะแนน)
                  </p>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <input
                    type="number"
                    min="0"
                    max="15"
                    value={c4}
                    onChange={(e) => setC4(Number(e.target.value))}
                    className="w-16 border border-slate-300 rounded-lg p-1.5 text-center font-bold font-mono text-blue-900 bg-white"
                  />
                  <span className="text-slate-400 text-xs">/ 15</span>
                </div>
              </div>

              {/* C5 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-800">
                    องค์ประกอบที่ 5: ผลสัมฤทธิ์ สมาชิกดีเด่น และรางวัลที่ได้รับ
                  </p>
                  <p className="text-[11px] text-slate-500">
                    สมาชิกดีเด่นระดับเหรียญทอง ชมรมวิชาชีพดีเด่น (เต็ม 15 คะแนน)
                  </p>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <input
                    type="number"
                    min="0"
                    max="15"
                    value={c5}
                    onChange={(e) => setC5(Number(e.target.value))}
                    className="w-16 border border-slate-300 rounded-lg p-1.5 text-center font-bold font-mono text-blue-900 bg-white"
                  />
                  <span className="text-slate-400 text-xs">/ 15</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1 text-xs sm:text-sm">
              หมายเหตุ / ข้อมูลเพิ่มเติมประกอบการพิจารณา
            </label>
            <textarea
              rows={2}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500/20"
              placeholder="ระบุจุดเด่นหรือเอกสารสำคัญเพิ่มเติม..."
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0d2850] hover:bg-blue-900 text-white font-bold font-['Prompt',sans-serif] text-sm shadow-md transition cursor-pointer"
            >
              <Send className="w-4 h-4 text-amber-400" />
              <span>ส่งแบบคำขอรับการประเมิน (Submit requestEval)</span>
            </button>
          </div>
        </form>

        {/* Right 1 Col: Score Summary & Evidence Readiness */}
        <div className="space-y-5">
          {/* Total Self-Assessment Card */}
          <div className="bg-[#0d2850] text-white p-5 rounded-xl shadow-md border-t-4 border-[#d97706] space-y-3">
            <span className="text-xs uppercase text-blue-200 tracking-wider font-semibold block">
              สรุปคะแนนประเมินตนเอง
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold font-mono text-amber-400">
                {totalScore}
              </span>
              <span className="text-slate-300 text-sm">/ 100 คะแนน</span>
            </div>

            <div className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${currentTier.color}`}>
              {currentTier.title}
            </div>

            <p className="text-[11px] text-blue-200 leading-relaxed pt-1">
              * เกณฑ์การตัดสิน อวท. สอศ.: คะแนน 90 ขึ้นไปได้รับรางวัลเหรียญทอง, 80-89 เหรียญเงิน, 70-79 เหรียญทองแดง
            </p>
          </div>

          {/* Evidence Readiness Checklist */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3.5">
            <h4 className="font-bold text-sm text-slate-900 font-['Prompt',sans-serif] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>ความพร้อมของหลักฐานในระบบ</span>
            </h4>

            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                <span>โครงการที่บันทึกในระบบ:</span>
                <span className="font-bold text-blue-800">{projectsCount} โครงการ</span>
              </li>
              <li className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                <span>เอกสาร ผป. ที่อัปโหลดแล้ว:</span>
                <span className="font-bold text-emerald-700">{uploadedFilesCount} ไฟล์</span>
              </li>
              <li className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                <span>ความสมบูรณ์ของหลักฐาน:</span>
                <span className="font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>พร้อมรับการประเมิน</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* Submitted Requests List Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-base text-slate-900 font-['Prompt',sans-serif] flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-700" />
            <span>ประวัติคำขอรับการประเมินของสถานศึกษา ({evaluationRequests.length} รายการ)</span>
          </h3>
          <span className="text-xs text-slate-500">
            วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">รหัสติดตาม (Tracking Code)</th>
                <th className="py-3 px-4">ปีการศึกษา</th>
                <th className="py-3 px-4">ระดับประเมิน</th>
                <th className="py-3 px-4 text-center">คะแนนประเมินตนเอง</th>
                <th className="py-3 px-4">วันที่ยื่น</th>
                <th className="py-3 px-4 text-center">สถานะคำขอ</th>
                <th className="py-3 px-4 text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {evaluationRequests.map((req) => (
                <tr key={req.id} className="hover:bg-blue-50/30 transition">
                  <td className="py-3.5 px-4 font-mono font-bold text-blue-800">
                    {req.trackingCode}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    {req.academicYear}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">
                    {req.evaluationLevel}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className="font-bold font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {req.totalSelfScore} / 100
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 text-xs">
                    {req.submissionDate}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                      <Clock className="w-3 h-3 text-blue-600" />
                      <span>{req.status}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => setActiveRequestDetails(req)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition cursor-pointer"
                        title="ดูรายละเอียดคำขอ"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-500" />
                        <span>ดูข้อมูล</span>
                      </button>

                      {onOpenPrintSAR && (
                        <button
                          onClick={onOpenPrintSAR}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-md transition cursor-pointer"
                          title="พิมพ์แบบคำขอทางการ (SAR)"
                        >
                          <Printer className="w-3.5 h-3.5 text-amber-700" />
                          <span>พิมพ์ SAR</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {activeRequestDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden text-xs sm:text-sm">
            <div className="bg-[#0d2850] text-white p-4 flex items-center justify-between">
              <h4 className="font-bold text-base font-['Prompt',sans-serif]">
                รายละเอียดคำขอรับการประเมิน
              </h4>
              <button
                onClick={() => setActiveRequestDetails(null)}
                className="p-1 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3.5">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg space-y-1">
                <span className="text-[11px] text-blue-700 font-semibold">รหัสติดตามคำขอ</span>
                <p className="font-mono font-bold text-base text-blue-950">
                  {activeRequestDetails.trackingCode}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-slate-600">
                <div>
                  <span className="text-slate-400 block">ระดับที่ขอรับการประเมิน:</span>
                  <span className="font-semibold text-slate-900">{activeRequestDetails.evaluationLevel}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">ปีการศึกษา:</span>
                  <span className="font-semibold text-slate-900">{activeRequestDetails.academicYear}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">คะแนนประเมินตนเอง:</span>
                  <span className="font-semibold text-emerald-700">{activeRequestDetails.totalSelfScore} คะแนน</span>
                </div>
                <div>
                  <span className="text-slate-400 block">สถานะปัจจุบัน:</span>
                  <span className="font-semibold text-blue-700">{activeRequestDetails.status}</span>
                </div>
              </div>

              {activeRequestDetails.remarks && (
                <div className="text-slate-600 pt-2 border-t border-slate-100">
                  <span className="text-slate-400 block">หมายเหตุ:</span>
                  <p>{activeRequestDetails.remarks}</p>
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-100 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveRequestDetails(null)}
                className="px-4 py-1.5 bg-[#0d2850] text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
