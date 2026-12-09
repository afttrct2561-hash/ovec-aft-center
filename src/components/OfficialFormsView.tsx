import React, { useState } from 'react';
import {
  Printer,
  FileText,
  Sparkles,
  RotateCcw,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  CheckSquare,
} from 'lucide-react';
import {
  DEFAULT_OFFICIAL_FORMS_STATE,
  OFFICIAL_FORMS_LIST,
  OfficialFormId,
  OfficialFormsState,
} from '../types/forms';
import { OfficialFormEditor } from './forms/OfficialFormEditor';
import { OfficialFormPages } from './forms/OfficialFormPages';

interface OfficialFormsViewProps {
  selectedFormId: OfficialFormId;
  onSelectFormId: (id: OfficialFormId) => void;
  formsData: OfficialFormsState;
  onUpdateFormsData: (updater: (prev: OfficialFormsState) => OfficialFormsState) => void;
}

export const OfficialFormsView: React.FC<OfficialFormsViewProps> = ({
  selectedFormId,
  onSelectFormId,
  formsData,
  onUpdateFormsData,
}) => {
  const [zoom, setZoom] = useState<number>(0.72);
  const [isFullscreenPreview, setIsFullscreenPreview] = useState<boolean>(false);

  const activeMeta =
    OFFICIAL_FORMS_LIST.find((f) => f.id === selectedFormId) || OFFICIAL_FORMS_LIST[0];

  const categories: { id: 'approval' | 'committee' | 'meeting'; label: string }[] = [
    { id: 'approval', label: '1. ขออนุมัติแผนและโครงการ' },
    { id: 'committee', label: '2. แต่งตั้งคณะกรรมการ' },
    { id: 'meeting', label: '3. เอกสารการประชุมชมรม' },
  ];

  const handleLoadSample = () => {
    onUpdateFormsData((prev) => ({
      ...prev,
      clubName: 'เทคโนโลยีสารสนเทศ',
      departmentName: 'เทคโนโลยีสารสนเทศ',
      clubPresidentName: 'นายธนกฤต วงศ์สวัสดิ์',
      clubAdvisorName: 'นางสาวณัฐธิดา ศรีสุข',
      departmentHeadName: 'นายพิชัย รัตนากร',
      aftAdvisorName: 'นายอนันต์ วัฒนชัย',
      clubSecretaryName: 'นางสาวปวันรัตน์ แก้วมณี',
      aftPresidentName: 'นายธนกฤต วงศ์สวัสดิ์',

      planDocNo: 'อวท. ๐๑/๒๕๖๙',
      planDocDate: '๑๕ พฤษภาคม ๒๕๖๙',
      planMemberCount: '48',
      planAllocatedBudget: '15000',
      planProjectCount: '3',
      planTotalBudget: '15000',
      planTotalBudgetText: 'หนึ่งหมื่นห้าพัน',

      projectDocNo: 'อวท. ๐๒/๒๕๖๙',
      projectDocDate: '๑๘ พฤษภาคม ๒๕๖๙',
      projectName: 'โครงการอบรมเชิงปฏิบัติการทักษะวิชาชีพดิจิทัลสู่สถานประกอบการ',
      projectDayOfWeek: 'ศุกร์',
      projectDayNum: '29',
      projectMonth: 'พฤษภาคม',
      projectYear: '2569',
      projectLocation: 'ห้องปฏิบัติการคอมพิวเตอร์ อาคาร 2 วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
      projectBudget: '8500',
      projectBudgetText: 'แปดพันห้าร้อย',

      goal1Checked: false,
      goal2Checked: true,
      goal2Plan: 'พัฒนาทักษะวิชาชีพและสมรรถนะผู้เรียนสายอาชีพ',
      respClubChecked: true,
      rationale:
        'ปัจจุบันเทคโนโลยีดิจิทัลเข้ามามีบทบาทสำคัญในสถานประกอบการ ชมรมวิชาชีพเทคโนโลยีสารสนเทศจึงจัดโครงการนี้ขึ้นเพื่อเสริมสร้างทักษะการปฏิบัติงานจริงให้กับสมาชิก อวท.',
      obj1: 'เพื่อพัฒนาทักษะด้านเทคโนโลยีสารสนเทศแก่นักเรียน นักศึกษา',
      obj2: 'เพื่อฝึกการทำงานเป็นทีมและภาวะผู้นำตามแนวทาง อวท.',
      obj3: 'เพื่อเตรียมความพร้อมผู้เรียนก่อนออกฝึกประสบการณ์วิชาชีพ',
      quantTarget: 'สมาชิกชมรมวิชาชีพเข้าร่วมไม่น้อยกว่า 45 คน',
      quantIndicator: 'ร้อยละ 90 ของผู้เข้าร่วมผ่านการอบรมตามเกณฑ์',
      qualTarget: 'ผู้เรียนมีความรู้และทักษะตรงตามความต้องการของสถานประกอบการ',
      qualIndicator: 'ความพึงพอใจของผู้เข้าร่วมโครงการอยู่ในระดับดีมาก',
      durationText: 'ภาคเรียนที่ 1 ปีการศึกษา 2569',
      budgetGovChecked: true,
      budgetSubAmount: '8500',
      outcome1: 'สมาชิกมีความรู้และทักษะวิชาชีพเพิ่มมากขึ้น',
      outcome2: 'เกิดการทำงานร่วมกันอย่างเป็นระบบภายในชมรมวิชาชีพ',
      outcome3: 'สามารถนำผลงานไปต่อยอดในการแข่งขันทักษะวิชาชีพได้',
      evalObserve: true,
      evalQuestionnaire: true,

      commDocNo: 'อวท. ๐๓/๒๕๖๙',
      commDocDate: '๒๐ พฤษภาคม ๒๕๖๙',
      commOperations: [
        'นายธนกฤต วงศ์สวัสดิ์ (ประธานคณะกรรมการ)',
        'นายภูริช ใจมั่น (รองประธาน)',
        'นางสาวปวันรัตน์ แก้วมณี (กรรมการ)',
        'นายณัฐพงศ์ สุขสันต์ (กรรมการ)',
        'นางสาวอริสา พรมมา (กรรมการและเลขานุการ)',
      ],
      commPR: [
        'นางสาวกมลชนก ทองแท้ (หัวหน้าฝ่าย)',
        'นายวรัญญู ชูศรี (กรรมการ)',
        'นางสาวพิมลพรรณ ใจดี (กรรมการ)',
      ],
      commFinance: [
        'นางสาวศศิวิมล บุญมี (หัวหน้าฝ่าย)',
        'นางสาวณัชชา มั่งคั่ง (กรรมการ)',
        'นายธนดล สวัสดิ์ (กรรมการ)',
        'นางสาวชนิกานต์ เพ็ชรดี (กรรมการ)',
      ],
      commEval: [
        'นายสิรวิชญ์ แสงทอง (หัวหน้าฝ่าย)',
        'นางสาวรุ่งทิพย์ วงศ์คำ (กรรมการ)',
        'นายชนาธิป แก้วใส (กรรมการ)',
      ],

      meetReqDocNo: 'อวท. ๐๔/๒๕๖๙',
      meetReqDocDate: '๑๒ พฤษภาคม ๒๕๖๙',
      meetDayOfWeek: 'พุธ',
      meetDayNum: '14',
      meetMonth: 'พฤษภาคม',
      meetYear: '2569',
      meetTime: '13.30',
      meetLocation: 'ห้องประชุมแผนกวิชาเทคโนโลยีสารสนเทศ',

      agendaCountNo: '1',
      agendaYear: '2569',
      agenda1: 'นโยบายการดำเนินกิจกรรม อวท. ประจำปีการศึกษา 2569',
      agenda2: 'ไม่มี (เป็นการประชุมครั้งแรกของภาคเรียน)',
      agenda3: 'ติดตามการสำรวจรายชื่อสมาชิกชมรมวิชาชีพ',
      agenda4: 'พิจารณาแผนงาน งบประมาณ และกำหนดการดำเนินโครงการ',
      agenda5: 'กำหนดวันลงพื้นที่จัดเตรียมสถานที่และอุปกรณ์',

      inviteDocNo: 'อวท. ๐๕/๒๕๖๙',
      inviteDocDate: '๑๓ พฤษภาคม ๒๕๖๙',
      reportDocNo: 'อวท. ๐๖/๒๕๖๙',
      reportDocDate: '๑๕ พฤษภาคม ๒๕๖๙',

      minutesStartTime: '13.30',
      minutesEndTime: '15.00',
      minutesAgenda1: 'ประธานแจ้งแนวทางการจัดกิจกรรม อวท. และเน้นย้ำการจัดทำเอกสารให้ครบถ้วน',
      minutesAgenda2: 'ที่ประชุมรับรองรายงานการประชุมครั้งที่ผ่านมาเรียบร้อย',
      minutesAgenda3: 'ยอดสมาชิกชมรมวิชาชีพเทคโนโลยีสารสนเทศครบทั้ง 48 คน',
      minutesAgenda4: 'ที่ประชุมพิจารณากำหนดวันจัดโครงการเป็นวันที่ 29 พฤษภาคม 2569 และแบ่งฝ่ายรับผิดชอบตามคำสั่งแต่งตั้ง',
      minutesAgenda4Decision: 'เห็นชอบ',
      minutesAgenda5: 'นัดหมายคณะกรรมการฝ่ายสถานที่เตรียมห้องประชุมล่วงหน้า 1 วัน',
    }));
  };

  const handleReset = () => {
    if (confirm('ต้องการล้างข้อมูลที่กรอกทั้งหมดกลับเป็นแบบฟอร์มเปล่าใช่หรือไม่?')) {
      onUpdateFormsData(() => DEFAULT_OFFICIAL_FORMS_STATE);
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Banner & Form Selector */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4 font-['Prompt',sans-serif]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#0d2850] text-amber-400 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0d2850]">
                ระบบกรอกและพิมพ์แบบฟอร์มเอกสาร อวท. ราชการ (A4 พร้อมพิมพ์)
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                รองรับฟอนต์ <span className="font-semibold text-slate-700">TH Sarabun PSK</span> และ{' '}
                <span className="font-semibold text-slate-700">TH Sarabun IT๙</span> ครบทั้ง 10 แบบฟอร์ม กรอกข้อมูลแล้วสั่งพิมพ์หรือบันทึกเป็น PDF ได้ทันที
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateFormsData((prev) => ({ ...prev, useThaiNumerals: !prev.useThaiNumerals }))
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                formsData.useThaiNumerals
                  ? 'bg-amber-50 text-amber-900 border-amber-300'
                  : 'bg-slate-50 text-slate-600 border-slate-300'
              }`}
              title="เปิด/ปิด การแปลงตัวเลขเป็นเลขไทย (๐-๙) อัตโนมัติ"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>เลขไทย (๐-๙): {formsData.useThaiNumerals ? 'เปิด' : 'ปิด'}</span>
            </button>

            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>ใส่ข้อมูลตัวอย่าง</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ล้างค่า</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-[#800020] hover:bg-[#660019] text-white shadow-sm transition cursor-pointer"
            >
              <Printer className="w-4 h-4 text-amber-300" />
              <span>สั่งพิมพ์ / บันทึก PDF</span>
            </button>
          </div>
        </div>

        {/* 10 Form Tabs grouped by category */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-1.5">
              <div className="text-[11px] font-bold text-[#800020] px-1">{cat.label}</div>
              <div className="space-y-1">
                {OFFICIAL_FORMS_LIST.filter((f) => f.category === cat.id).map((form) => {
                  const active = form.id === selectedFormId;
                  return (
                    <button
                      key={form.id}
                      type="button"
                      onClick={() => onSelectFormId(form.id)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#0d2850] text-white font-semibold shadow-2xs'
                          : 'bg-white text-slate-700 hover:bg-blue-50 border border-slate-200'
                      }`}
                    >
                      <span className="truncate">{form.shortTitle}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                          active ? 'bg-amber-400 text-[#0d2850] font-bold' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {form.pagesCount} หน้า
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Split Screen: Left Form Editor | Right Live A4 Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Input Form */}
        <div className="xl:col-span-5">
          <OfficialFormEditor
            formId={selectedFormId}
            data={formsData}
            onChange={onUpdateFormsData}
          />
        </div>

        {/* Right: Live A4 Preview */}
        <div className="xl:col-span-7 bg-slate-700 rounded-2xl border border-slate-600 shadow-lg overflow-hidden flex flex-col">
          {/* Preview Header Bar */}
          <div className="px-4 py-2.5 bg-slate-800 border-b border-slate-600 flex items-center justify-between gap-2 text-white font-['Prompt',sans-serif]">
            <div className="min-w-0">
              <span className="text-xs font-bold text-amber-300 block truncate">
                ตัวอย่างก่อนพิมพ์ (ขนาด A4 จริง): {activeMeta.title}
              </span>
              <span className="text-[11px] text-slate-300">
                จำนวน {activeMeta.pagesCount} หน้า • พิมพ์แล้วข้อมูลจะตรงกับต้นฉบับ PDF
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.45, Number((z - 0.1).toFixed(2))))}
                className="p-1.5 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 cursor-pointer"
                title="ย่อ"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-mono w-10 text-center">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.0, Number((z + 0.1).toFixed(2))))}
                className="p-1.5 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 cursor-pointer"
                title="ขยาย"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreenPreview(true)}
                className="p-1.5 rounded bg-slate-700 hover:bg-slate-600 text-amber-300 cursor-pointer ml-1"
                title="ดูตัวอย่างเต็มจอ"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Scrollable A4 Canvas */}
          <div className="p-4 sm:p-6 overflow-auto max-h-[820px] flex flex-col items-center">
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'top center',
                marginBottom: `calc((${zoom} - 1) * ${activeMeta.pagesCount * 297}mm)`,
              }}
              className="space-y-6"
            >
              <div className="space-y-6 [&_.gov-a4-sheet]:shadow-2xl">
                <OfficialFormPages formId={selectedFormId} data={formsData} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Fullscreen Preview Modal */}
      {isFullscreenPreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-xs flex flex-col">
          <div className="px-5 py-3 bg-slate-950 text-white flex items-center justify-between border-b border-slate-700 font-['Prompt',sans-serif]">
            <span className="text-sm font-bold text-amber-300 truncate">
              {activeMeta.title} ({activeMeta.pagesCount} หน้า A4)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#800020] hover:bg-[#660019] text-white rounded-lg text-xs font-bold cursor-pointer"
              >
                <Printer className="w-4 h-4 text-amber-300" />
                <span>สั่งพิมพ์ / บันทึก PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreenPreview(false)}
                className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-6 flex flex-col items-center">
            <div className="space-y-6 [&_.gov-a4-sheet]:shadow-2xl">
              <OfficialFormPages formId={selectedFormId} data={formsData} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
