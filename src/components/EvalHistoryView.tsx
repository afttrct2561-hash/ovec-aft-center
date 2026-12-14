import React, { useState } from 'react';
import { 
  Award, 
  Trophy, 
  Medal, 
  Calendar, 
  UserCheck, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  ChevronRight,
  Download
} from 'lucide-react';
import { HISTORICAL_EVALUATIONS } from '../data/mockData';
import { HistoricalEvaluation } from '../types';

interface EvalHistoryViewProps {
  qualityFocus?: { id: string; title: string; seq: number } | null;
  onClearQualityFocus?: () => void;
}

const QUALITY_DETAILS: Record<string, { badge: string; summary: string; highlights: string[] }> = {
  'activity-attend': {
    badge: 'สถิติการเข้าร่วมกิจกรรม อวท.',
    summary: 'การมีส่วนร่วมของสมาชิกทั้ง 9 ชมรมวิชาชีพ ในโครงการพัฒนาทักษะวิชาชีพ จิตอาสา และกิจกรรมหน้าเสาธง ประจำปีการศึกษา 2568–2569',
    highlights: [
      'อัตราการเข้าร่วมกิจกรรมรวมเฉลี่ยร้อยละ 91.4 ของจำนวนผู้เรียนทั้งหมด (418 คน)',
      'มีบันทึกหลักฐานรายชื่อผู้เข้าร่วม (ผป.8) และภาพกิจกรรมครบทุกโครงการที่จัดดำเนินการ',
      'บูรณาการกิจกรรมร่วมกับชุมชนและสถานประกอบการในจังหวัดระยองอย่างต่อเนื่อง',
    ],
  },
  awards: {
    badge: 'รางวัลและผลงานดีเด่น',
    summary: 'ความสำเร็จขององค์การนักวิชาชีพฯ และสมาชิก อวท. วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง ทั้งระดับจังหวัด ภาค และระดับชาติ',
    highlights: [
      'องค์การมาตรฐานดีเด่น ระดับสถานศึกษาขนาดเล็ก (S) ประเภทเหรียญทอง 2 ปีการศึกษาซ้อน (2566–2567)',
      'สมาชิกดีเด่น อวท. ผ่านเกณฑ์การประเมินระดับจังหวัดและเข้าร่วมการคัดเลือกระดับภาคตะวันออกฯ',
      'รางวัลสิ่งประดิษฐ์คนรุ่นใหม่และทักษะวิชาชีพด้านยานยนต์ไฟฟ้าและเทคโนโลยีดิจิทัล',
    ],
  },
  'outstanding-club': {
    badge: 'ชมรมวิชาชีพดีเด่น',
    summary: 'ผลการคัดเลือกและส่งเสริมชมรมวิชาชีพที่มีผลการดำเนินงานโดดเด่นด้านการบริหารจัดการและกิจกรรมพัฒนาผู้เรียน',
    highlights: [
      'ชมรมวิชาชีพช่างยนต์และยานยนต์ไฟฟ้า: โดดเด่นด้านค่ายอาชีวะอาสาและโครงการ Day Camp',
      'ชมรมวิชาชีพช่างไฟฟ้าฯ: โดดเด่นด้านการอบรมทักษะวิชาชีพเฉพาะทางร่วมกับภาคอุตสาหกรรม',
      'ชมรมวิชาชีพคอมพิวเตอร์ธุรกิจและเทคโนโลยีสารสนเทศ: สนับสนุนระบบสารสนเทศ อวท. และสื่อประชาสัมพันธ์ดิจิทัล',
    ],
  },
};

export const EvalHistoryView: React.FC<EvalHistoryViewProps> = ({
  qualityFocus,
  onClearQualityFocus,
}) => {
  const [selectedEval, setSelectedEval] = useState<HistoricalEvaluation>(HISTORICAL_EVALUATIONS[0]);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const activeQuality = qualityFocus ? QUALITY_DETAILS[qualityFocus.id] : null;

  const handleDownloadEvalSummary = () => {
    const content = [
      `รายงานสรุปผลการประเมินองค์การมาตรฐาน อวท. ประจำปีการศึกษา ${selectedEval.year}`,
      `สถานศึกษา: วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง`,
      `ระดับ: ${selectedEval.level}`,
      `ผลรางวัล: ${selectedEval.award} (${selectedEval.score}/${selectedEval.maxScore} คะแนน)`,
      `วันที่ประเมิน: ${selectedEval.evalDate}`,
      `ผู้ตรวจประเมิน: ${selectedEval.headEvaluator}`,
      '',
      'จุดเด่น (Strengths):',
      ...selectedEval.strengths.map((s, i) => `${i + 1}. ${s}`),
      '',
      'ข้อเสนอแนะเพื่อการพัฒนา (Recommendations):',
      ...selectedEval.recommendations.map((r, i) => `${i + 1}. ${r}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `OVEC_AFT_Eval_Report_${selectedEval.year}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    setDownloadNotice(`ส่งออกรายงานสรุปผลการประเมินปีการศึกษา ${selectedEval.year} เรียบร้อยแล้ว`);
    setTimeout(() => setDownloadNotice(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-amber-50 text-[#d97706]">
              <Trophy className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-[#0d2850] font-['Prompt',sans-serif]">
              ผลการประเมินย้อนหลังและคุณภาพกิจกรรม
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            ทำเนียบประวัติผลการประเมินองค์การมาตรฐาน รางวัล ชมรมวิชาชีพดีเด่น และสมาชิกดีเด่น อวท. วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-300 font-bold text-xs flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>องค์การมาตรฐานระดับเหรียญทอง 2 ปีซ้อน</span>
          </span>
        </div>
      </div>

      {/* Quality Submenu Focus Card */}
      {activeQuality && qualityFocus && (
        <div className="bg-gradient-to-r from-blue-50 via-white to-amber-50/50 rounded-xl border border-blue-200 p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-[#0d2850] text-amber-300 text-xs font-bold font-['Prompt',sans-serif]">
                {activeQuality.badge}
              </span>
              <h3 className="font-bold text-sm sm:text-base text-[#0d2850] font-['Prompt',sans-serif]">
                {qualityFocus.title}
              </h3>
            </div>
            {onClearQualityFocus && (
              <button
                type="button"
                onClick={onClearQualityFocus}
                className="text-xs text-slate-500 hover:text-slate-800 px-2.5 py-1 rounded-lg bg-white border border-slate-200 cursor-pointer"
              >
                ซ่อนกรอบสรุปนี้
              </button>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-600">{activeQuality.summary}</p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-slate-800">
            {activeQuality.highlights.map((h, i) => (
              <li key={i} className="p-3 rounded-lg bg-white border border-slate-200 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Evaluation Years Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {HISTORICAL_EVALUATIONS.map((item) => {
          const isSelected = selectedEval.id === item.id;
          return (
            <div
              key={item.id}
              onClick={() => setSelectedEval(item)}
              className={`p-5 rounded-xl border transition-all duration-200 cursor-pointer shadow-xs ${
                isSelected
                  ? 'bg-gradient-to-br from-[#0d2850] to-[#1e3a6a] text-white border-[#0d2850] ring-2 ring-amber-400/50 shadow-md'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                  isSelected ? 'bg-white/20 text-amber-300' : 'bg-slate-100 text-slate-600'
                }`}>
                  ปีการศึกษา {item.year}
                </span>

                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  item.result === 'เหรียญทอง'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-200 text-slate-700'
                }`}>
                  <Medal className="w-4 h-4 text-amber-600" />
                </div>
              </div>

              <h3 className={`font-bold text-base mt-3 font-['Prompt',sans-serif] ${
                isSelected ? 'text-white' : 'text-slate-900'
              }`}>
                {item.award}
              </h3>
              <p className={`text-xs mt-1 ${isSelected ? 'text-blue-200' : 'text-slate-500'}`}>
                {item.level}
              </p>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                  คะแนนที่ได้รับ:
                </span>
                <span className={`font-bold font-mono text-sm ${
                  isSelected ? 'text-amber-400' : 'text-blue-800'
                }`}>
                  {item.score} / {item.maxScore}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Evaluation Details & Certificate Simulation */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              รายงานผลการประเมินอย่างเป็นทางการ
            </span>
            <h3 className="text-xl font-bold text-slate-900 font-['Prompt',sans-serif] mt-0.5">
              {selectedEval.award} ประจำปีการศึกษา {selectedEval.year}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              ประเมินเมื่อ: {selectedEval.evalDate} | {selectedEval.headEvaluator}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadEvalSummary}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-lg text-xs font-semibold transition cursor-pointer self-start sm:self-auto shadow-xs"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>ดาวน์โหลดรายงานผล</span>
          </button>
        </div>

        {downloadNotice && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{downloadNotice}</span>
          </div>
        )}

        {/* Certificate Simulation Card */}
        <div className="bg-gradient-to-b from-amber-50/50 via-white to-amber-50/30 border-2 border-amber-300 rounded-xl p-8 text-center relative overflow-hidden shadow-inner max-w-3xl mx-auto">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-white p-0.5 shadow-md border-2 border-amber-400 mx-auto mb-3 flex items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
              alt="ตราสัญลักษณ์ วทอ.ตากสินระยอง"
              className="w-full h-full object-contain rounded-full"
            />
          </div>

          <p className="font-['Prompt',sans-serif] text-xs font-bold text-amber-900 uppercase tracking-widest">
            สำนักงานคณะกรรมการการอาชีวศึกษา
          </p>
          <h4 className="font-bold text-lg sm:text-2xl text-[#0d2850] font-['Prompt',sans-serif] mt-1">
            เกียรติบัตรรับรองมาตรฐาน อวท.
          </h4>
          <p className="text-xs text-slate-600 mt-1">
            ขอมอบเกียรติบัตรฉบับนี้เพื่อแสดงว่า
          </p>
          <p className="font-bold text-base sm:text-lg text-slate-900 my-2 font-['Prompt',sans-serif]">
            วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </p>
          <p className="text-xs sm:text-sm text-slate-700 max-w-lg mx-auto leading-relaxed">
            ได้รับการประเมินและรับรองเป็น <strong className="text-amber-800">{selectedEval.award}</strong>
            <br />
            {selectedEval.level} ประจำปีการศึกษา {selectedEval.year} ด้วยคะแนนรวม {selectedEval.score} คะแนน
          </p>

          <div className="pt-6 mt-6 border-t border-amber-200 flex justify-between items-center text-xs text-slate-500 max-w-md mx-auto">
            <span>ให้ไว้ ณ วันที่ {selectedEval.evalDate}</span>
            <span>(ลงชื่อ) {selectedEval.headEvaluator.split('(')[0]}</span>
          </div>
        </div>

        {/* Strengths and Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
          <div className="p-5 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-3">
            <h4 className="font-bold text-sm text-emerald-950 font-['Prompt',sans-serif] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>จุดเด่นที่คณะกรรมการชื่นชม (Strengths)</span>
            </h4>
            <ul className="space-y-2 text-xs text-emerald-900">
              {selectedEval.strengths.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 bg-blue-50/60 rounded-xl border border-blue-200 space-y-3">
            <h4 className="font-bold text-sm text-blue-950 font-['Prompt',sans-serif] flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>ข้อเสนอแนะเพื่อการพัฒนา (Recommendations)</span>
            </h4>
            <ul className="space-y-2 text-xs text-blue-900">
              {selectedEval.recommendations.map((r, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
