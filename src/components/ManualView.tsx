import React, { useState } from 'react';
import { 
  BookOpen, 
  FileText, 
  CheckCircle2, 
  HelpCircle, 
  Boxes, 
  Download, 
  Upload, 
  RotateCcw,
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export const ManualView: React.FC = () => {
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const handleDownloadManual = () => {
    const content = [
      'คู่มือการใช้งานระบบบริหารจัดการ อวท. (OVEC AFT Center)',
      'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
      '====================================================',
      '1. เกณฑ์ 5 องค์ประกอบมาตรฐาน อวท. (100 คะแนน)',
      '- ด้านที่ 1: สภาพทั่วไป สำนักงาน และคณะกรรมการดำเนินงาน (20 คะแนน)',
      '- ด้านที่ 2: การจัดทำแผนปฏิบัติการและงบประมาณ ผป.1-1 ถึง ผป.9 (25 คะแนน)',
      '- ด้านที่ 3: การดำเนินกิจกรรมตามแผนครบ 5 ด้าน (25 คะแนน)',
      '- ด้านที่ 4: การติดตาม ตรวจสอบ และรายงานผลโครงการ (15 คะแนน)',
      '- ด้านที่ 5: ผลสัมฤทธิ์ สมาชิกดีเด่น และรางวัลระดับภาค/ชาติ (15 คะแนน)',
      '',
      '2. นโยบาย PDPA พ.ศ. 2562 และ พ.ร.บ. ข้อมูลข่าวสารของราชการ พ.ศ. 2540',
      '- ข้อมูลส่วนบุคคลถูกเก็บรักษาตามความจำเป็นและมีระบบคุ้มครองรหัสผ่าน SHA-256 Salted',
      '- ผู้ใช้งานสามารถยื่นคำร้องใช้สิทธิ (DSAR) และคำขอข้อมูลข่าวสารฯ ม.11 ได้ที่เมนู PDPA & ความปลอดภัย',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'OVEC_AFT_Manual_2569.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    setDownloadNotice('ดาวน์โหลดคู่มือเกณฑ์การประเมิน อวท. เรียบร้อยแล้ว');
    setTimeout(() => setDownloadNotice(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Title Card */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-blue-50 text-blue-700">
              <BookOpen className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-[#0d2850] font-['Prompt',sans-serif]">
              คู่มือการใช้งานระบบ (User Manual & Guidelines)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            ระเบียบ สอศ. ว่าด้วย อวท. พ.ศ. 2562 และคู่มือการจัดเตรียมหลักฐานการประเมินองค์การมาตรฐาน
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadManual}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-lg text-xs font-semibold transition cursor-pointer self-start md:self-auto shadow-xs"
        >
          <Download className="w-4 h-4 text-amber-400" />
          <span>ดาวน์โหลดคู่มือฉบับเต็ม</span>
        </button>
      </div>

      {downloadNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{downloadNotice}</span>
        </div>
      )}

      {/* Grid: 3 Main Topics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: 5 Criteria */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-[#d97706] flex items-center justify-center font-bold">
            1
          </div>
          <h3 className="font-bold text-base text-slate-900 font-['Prompt',sans-serif]">
            เกณฑ์ 5 องค์ประกอบมาตรฐาน อวท.
          </h3>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li className="flex items-start gap-1.5">
              <span className="font-bold text-slate-800">ด้านที่ 1:</span>
              <span>สภาพทั่วไป สำนักงาน และคณะกรรมการดำเนินงาน (20 คะแนน)</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="font-bold text-slate-800">ด้านที่ 2:</span>
              <span>การจัดทำแผนปฏิบัติการและงบประมาณ ผป.1-1 ถึง ผป.9 (25 คะแนน)</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="font-bold text-slate-800">ด้านที่ 3:</span>
              <span>การดำเนินกิจกรรมตามแผนครบ 5 ด้าน (25 คะแนน)</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="font-bold text-slate-800">ด้านที่ 4:</span>
              <span>การติดตาม ตรวจสอบ และรายงานผลโครงการ (15 คะแนน)</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="font-bold text-slate-800">ด้านที่ 5:</span>
              <span>ผลสัมฤทธิ์ สมาชิกดีเด่น และรางวัลระดับภาค/ชาติ (15 คะแนน)</span>
            </li>
          </ul>
        </div>

        {/* Card 2: ผป. Documents Guide */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            2
          </div>
          <h3 className="font-bold text-base text-slate-900 font-['Prompt',sans-serif]">
            คำอธิบายเอกสารแบบ ผป.
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
            <li><strong>ผป.1-1:</strong> แบบเสนอโครงการตามแผนปฏิบัติการ</li>
            <li><strong>ผป.1-2:</strong> รายละเอียดงบประมาณโครงการ</li>
            <li><strong>ผป.2:</strong> ตารางกิจกรรมและแผนปฏิบัติงาน</li>
            <li><strong>ผป.3:</strong> บันทึกข้อความขออนุมัติจัดทำโครงการ</li>
            <li><strong>ผป.4:</strong> แบบรายงานผลการปฏิบัติงานโครงการ</li>
            <li><strong>ผป.5:</strong> แบบประเมินผลโครงการ</li>
            <li><strong>ผป.6:</strong> สรุปค่าใช้จ่ายจริงและใบสำคัญรับเงิน</li>
            <li><strong>ผป.7:</strong> ภาพถ่ายประกอบการดำเนินกิจกรรม</li>
            <li><strong>ผป.8:</strong> บัญชีรายชื่อผู้เข้าร่วมโครงการ</li>
            <li><strong>ผป.9:</strong> สรุปผลสัมฤทธิ์และข้อเสนอแนะ</li>
          </ul>
        </div>

        {/* Card 3: Sandbox Tool Usage */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0d2850] flex items-center justify-center font-bold">
            3
          </div>
          <h3 className="font-bold text-base text-slate-900 font-['Prompt',sans-serif]">
            การใช้ระบบจำลอง (Sandbox Tool)
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="p-1 rounded bg-emerald-100 text-emerald-800 shrink-0 font-bold text-[10px]">โหลด</span>
              <span><strong>โหลดข้อมูลตัวอย่าง:</strong> ดึงชุดข้อมูลโครงการ 5 โครงการของวทอ.ตากสินระยอง สมาชิก และเอกสารพร้อมทดสอบทันที</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="p-1 rounded bg-blue-100 text-blue-800 shrink-0 font-bold text-[10px]">ส่งออก</span>
              <span><strong>ส่งออก JSON:</strong> สำรองข้อมูลการฝึกซ้อมทั้งหมดลงคอมพิวเตอร์</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="p-1 rounded bg-slate-200 text-slate-800 shrink-0 font-bold text-[10px]">นำเข้า</span>
              <span><strong>นำเข้า JSON:</strong> กู้คืนข้อมูลการฝึกซ้อมจากไฟล์ JSON</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="p-1 rounded bg-rose-100 text-rose-800 shrink-0 font-bold text-[10px]">ล้าง</span>
              <span><strong>ล้างข้อมูลซ้อมใหม่:</strong> รีเซ็ตข้อมูลกลับสู่ค่าว่างเริ่มต้น</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Regulation Summary */}
      <div className="bg-slate-100 rounded-xl p-6 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2">
        <h4 className="font-bold text-slate-900 font-['Prompt',sans-serif] text-sm">
          ระเบียบสำนักงานคณะกรรมการการอาชีวศึกษา ว่าด้วยองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย พ.ศ. 2562
        </h4>
        <p className="leading-relaxed">
          กำหนดให้นักเรียนนักศึกษาในสังกัดสำนักงานคณะกรรมการการอาชีวศึกษาทุกคนเป็นสมาชิกองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย โดยมีเป้าหมายเพื่อพัฒนาภาวะผู้นำ ความสามารถทางวิชาชีพ คุณธรรมจริยธรรม และการมีส่วนร่วมในระบอบประชาธิปไตย
        </p>
      </div>
    </div>
  );
};
