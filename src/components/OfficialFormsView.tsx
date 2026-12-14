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
  OfficialFormCategory,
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

const CATEGORIES: { id: OfficialFormCategory; shortLabel: string; label: string }[] = [
  { id: 'approval', shortLabel: 'P1. ขออนุมัติแผน/โครงการ', label: '1. ขออนุมัติแผนและโครงการ (๑.๑)' },
  { id: 'committee', shortLabel: 'P2. แต่งตั้งคณะกรรมการ', label: '2. คำสั่งแต่งตั้งคณะกรรมการ (๑.๒)' },
  { id: 'meeting', shortLabel: 'P3. ประชุมชมรม (5 แบบ)', label: '3. เอกสารการประชุมชมรม (๑.๓)' },
  { id: 'execution_budget', shortLabel: 'D. ดำเนินงาน & การเงิน (6 แบบ)', label: '4. การดำเนินงานและงบประมาณ (๒.๑–๒.๕)' },
  { id: 'evaluation_report', shortLabel: 'C-A. ประเมินผล & รายงาน (4 แบบ)', label: '5. ประเมินผลและรายงานผล (๓–๔)' },
  { id: 'pdca_covers', shortLabel: 'ปก / ใบคั่น PDCA', label: '6. ปกและใบคั่นแบ่งหมวดเอกสาร PDCA' },
];

export const OfficialFormsView: React.FC<OfficialFormsViewProps> = ({
  selectedFormId,
  onSelectFormId,
  formsData,
  onUpdateFormsData,
}) => {
  const [zoom, setZoom] = useState<number>(0.72);
  const [isFullscreenPreview, setIsFullscreenPreview] = useState<boolean>(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState<boolean>(false);

  const activeMeta =
    OFFICIAL_FORMS_LIST.find((f) => f.id === selectedFormId) || OFFICIAL_FORMS_LIST[0];

  const activeCategory: OfficialFormCategory = activeMeta.category;
  const activeCategoryForms = OFFICIAL_FORMS_LIST.filter((f) => f.category === activeCategory);

  const getDynamicPagesCount = (): number => {
    if (selectedFormId === 'activity-photos') {
      const slots = Math.min(10, Math.max(2, formsData.activityPhotosCount || 10));
      return Math.ceil(slots / 2);
    }
    if (selectedFormId === 'pdca-dividers') {
      const f = formsData.pdcaDividerFilter || 'all';
      if (f === 'p1') return 4;
      if (f === 'p2') return 6;
      if (f === 'p3') return 3;
      if (f === 'p4') return 2;
      return 15;
    }
    return activeMeta.pagesCount;
  };

  const displayPagesCount = getDynamicPagesCount();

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
      clubTreasurerName: 'นางสาวศศิวิมล บุญมี',
      clubRegistrarName: 'นายสิรวิชญ์ แสงทอง',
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

      // Batch 2 sample values
      aft20DateDay: '20',
      aft20DateMonth: 'พฤษภาคม',
      aft20DateYear: '2569',
      aft20ApprovedTotal: '15000',
      aft20ApprovedTotalText: 'หนึ่งหมื่นห้าพัน',
      aft20PlanNo: '1',
      aft20RequestAmount: '8500',
      aft20RequestAmountText: 'แปดพันห้าร้อย',

      aft21Rows: [
        { id: 'c1', group: 'compensation', order: '1', item: 'ค่าตอบแทนวิทยากรบรรยายเชิงปฏิบัติการ (6 ชม.)', qtyBaht: '3600', qtySatang: '00', unitPrice: '600', totalAmount: '3600', remark: '1 ท่าน' },
        { id: 'c2', group: 'compensation', order: '2', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
        { id: 'o1', group: 'operating', order: '1', item: 'ค่าอาหารกลางวันผู้เข้าร่วมอบรมและคณะทำงาน', qtyBaht: '3000', qtySatang: '00', unitPrice: '60', totalAmount: '3000', remark: '50 ชุด' },
        { id: 'o2', group: 'operating', order: '2', item: 'ค่าอาหารว่างและเครื่องดื่ม (เช้า-บ่าย)', qtyBaht: '1250', qtySatang: '00', unitPrice: '25', totalAmount: '1250', remark: '50 ชุด' },
        { id: 'm1', group: 'material', order: '1', item: 'ค่าวัสดุอุปกรณ์ประกอบการอบรมและเอกสารคู่มือ', qtyBaht: '650', qtySatang: '00', unitPrice: '650', totalAmount: '650', remark: 'เหมาจ่าย' },
        { id: 'm2', group: 'material', order: '2', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
      ],

      prDocNo: 'อวท. ๐๗/๒๕๖๙',
      prDocDate: '๒๑ พฤษภาคม ๒๕๖๙',

      scheduleRows: [
        { id: 'sch1', time: '08.30 น.', detail: '- ลงทะเบียน คณะกรรมการดำเนินงานและผู้เข้าร่วมอบรม' },
        { id: 'sch2', time: '09.00 น.', detail: '- พิธีเปิดโครงการ โดยผู้อำนวยการวิทยาลัยฯ' },
        { id: 'sch3', time: '09.30 น.', detail: '- บรรยายหัวข้อ ทักษะดิจิทัลและการประยุกต์ใช้ในสถานประกอบการ' },
        { id: 'sch4', time: '11.30 น.', detail: '- รับประทานอาหารกลางวัน' },
        { id: 'sch5', time: '12.30 น.', detail: '- กิจกรรมฝึกปฏิบัติเชิงปฏิบัติการ (Workshop) แบ่งกลุ่มย่อย' },
        { id: 'sch6', time: '16.00 น.', detail: '- นำเสนอผลงานและสรุปผลการเรียนรู้' },
        { id: 'sch7', time: '17.00 น.', detail: '- ทำแบบสอบถามความพึงพอใจ' },
        { id: 'sch8', time: '17.30 น.', detail: '- พิธีปิดโครงการ' },
      ],
      scheduleNote: 'กำหนดการอาจมีการเปลี่ยนแปลงได้ตามความเหมาะสม',

      participantsDateText: '29 พฤษภาคม 2569',
      participantsTargetCount: '50',
      participantsActualCount: '48',
      participantsTargetPercent: '100',

      evalPopulation: '50',
      evalSample: '48',
      evalDistributed: '48',
      evalReturned: '45',
      evalMaleCount: '28',
      evalFemaleCount: '17',
      evalAge15_20: '32',
      evalAge21_25: '11',
      evalAge26Plus: '2',
      evalEduVocCert: '26',
      evalEduHighVoc: '17',
      evalEduBachelor: '2',
      evalEduMaster: '0',
      evalEduOther: '0',
      evalOverallScoreSum: '1602',
      evalOverallMean: '4.45',
      evalOverallSD: '0.52',
      evalStatItems: [
        { id: 'st1', section: 'objective', no: '1', label: 'เพื่อพัฒนาทักษะด้านเทคโนโลยีสารสนเทศแก่นักเรียน นักศึกษา', mean: '4.56', sd: '0.50' },
        { id: 'st2', section: 'objective', no: '2', label: 'เพื่อฝึกการทำงานเป็นทีมและภาวะผู้นำตามแนวทาง อวท.', mean: '4.48', sd: '0.54' },
        { id: 'st3', section: 'objective', no: '3', label: 'เพื่อเตรียมความพร้อมผู้เรียนก่อนออกฝึกประสบการณ์วิชาชีพ', mean: '4.42', sd: '0.51' },
        { id: 'st4', section: 'activity', no: '1', label: 'สถานที่จัดกิจกรรม', mean: '4.62', sd: '0.49' },
        { id: 'st5', section: 'activity', no: '2', label: 'ระยะเวลาในการจัดกิจกรรม', mean: '4.31', sd: '0.58' },
        { id: 'st6', section: 'activity', no: '3', label: 'รูปแบบวิธีการในการจัดกิจกรรมมีความเหมาะสม', mean: '4.44', sd: '0.53' },
        { id: 'st7', section: 'activity', no: '4', label: 'การประชาสัมพันธ์โครงการ', mean: '4.24', sd: '0.61' },
        { id: 'st8', section: 'other', no: '1', label: 'โครงการนี้มีประโยชน์ควรดำเนินการต่อไป', mean: '4.53', sd: '0.50' },
      ],
      evalNextSuggestion: 'ควรเพิ่มระยะเวลาในการฝึกปฏิบัติและจัดอบรมหัวข้อเฉพาะทางเพิ่มเติมในภาคเรียนถัดไป',

      projReportDocNo: 'อวท. ๐๘/๒๕๖๙',
      projReportDocDate: '๕ มิถุนายน ๒๕๖๙',
      workSuggestions: 'ควรจัดโครงการอย่างต่อเนื่องในปีการศึกษาถัดไป และเพิ่มชั่วโมงฝึกปฏิบัติ',
    }));
  };

  const handleReset = () => {
    setConfirmResetOpen(true);
  };

  const confirmResetAll = () => {
    onUpdateFormsData(() => DEFAULT_OFFICIAL_FORMS_STATE);
    setConfirmResetOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Top Banner & Clean PDCA Stage Selector */}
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
                <span className="font-semibold text-slate-700">TH Sarabun IT๙</span> ครบชุด PDCA ทั้ง 21 แบบฟอร์ม กรอกข้อมูลแล้วสั่งพิมพ์เป็นเล่มได้ทันที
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

        {confirmResetOpen && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-rose-900">
              ยืนยันการล้างข้อมูลที่กรอกทั้งหมดกลับเป็นแบบฟอร์มเปล่าหรือไม่?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-medium cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={confirmResetAll}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
              >
                ยืนยันล้างข้อมูล
              </button>
            </div>
          </div>
        )}

        {/* Clean Step 1: PDCA Category Pills (6 tidy stage tabs) */}
        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const isCatActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    const first = OFFICIAL_FORMS_LIST.find((f) => f.category === cat.id);
                    if (first) onSelectFormId(first.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer border ${
                    isCatActive
                      ? 'bg-[#800020] text-white border-[#800020] shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Step 2: Only the forms inside the selected PDCA stage */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-[#0d2850] mb-2">
              {CATEGORIES.find((c) => c.id === activeCategory)?.label}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {activeCategoryForms.map((form) => {
                const active = form.id === selectedFormId;
                return (
                  <button
                    key={form.id}
                    type="button"
                    onClick={() => onSelectFormId(form.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center justify-between gap-2 cursor-pointer ${
                      active
                        ? 'bg-[#0d2850] text-white font-semibold shadow-xs'
                        : 'bg-white text-slate-700 hover:bg-blue-50 border border-slate-200'
                    }`}
                  >
                    <span className="truncate">{form.shortTitle}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                        active ? 'bg-amber-400 text-[#0d2850] font-bold' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {active ? displayPagesCount : form.pagesCount} หน้า
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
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
                จำนวน {displayPagesCount} หน้า • พิมพ์แล้วข้อมูลจะตรงกับต้นฉบับ PDF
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
                marginBottom: `calc((${zoom} - 1) * ${displayPagesCount * 297}mm)`,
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
              {activeMeta.title} ({displayPagesCount} หน้า A4)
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
