import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Upload,
  Sparkles,
  UserCheck,
  Image as ImageIcon,
} from 'lucide-react';
import { OfficialFormId, OfficialFormsState } from '../../types/forms';
import { compressImageToDataUrl, numberToThaiBahtText } from '../../utils/thaiFormat';
import { OfficialFormEditorPart2 } from './OfficialFormEditorPart2';

interface OfficialFormEditorProps {
  formId: OfficialFormId;
  data: OfficialFormsState;
  onChange: (updater: (prev: OfficialFormsState) => OfficialFormsState) => void;
}

const MONTHS_TH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

export const OfficialFormEditor: React.FC<OfficialFormEditorProps> = ({
  formId,
  data,
  onChange,
}) => {
  const [openCommon, setOpenCommon] = useState<boolean>(true);
  const [openSignatories, setOpenSignatories] = useState<boolean>(false);

  const setField = <K extends keyof OfficialFormsState>(key: K, value: OfficialFormsState[K]) => {
    onChange((prev) => ({ ...prev, [key]: value }));
  };

  const inputCls =
    'w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0d2850]/20 focus:border-[#0d2850] transition';
  const labelCls = 'block text-xs font-semibold text-slate-700 mb-1';

  const handlePhotoUpload = async (index: number, file: File | undefined) => {
    if (!file) return;
    const result = await compressImageToDataUrl(file);
    if (!result) return;
    onChange((prev) => {
      const nextPhotos = [...prev.minutesPhotos];
      nextPhotos[index] = { ...nextPhotos[index], dataUrl: result };
      return { ...prev, minutesPhotos: nextPhotos };
    });
  };

  const renderDocMetaFields = (
    docNoKey: keyof OfficialFormsState,
    docDateKey: keyof OfficialFormsState
  ) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
      <div>
        <label className={labelCls}>เลขที่หนังสือ (ที่)</label>
        <input
          type="text"
          placeholder="เช่น อวท. ๐๑/๒๕๖๙"
          value={String(data[docNoKey] || '')}
          onChange={(e) => setField(docNoKey, e.target.value as any)}
          className={inputCls}
        />
      </div>
      <div>
        <label className={labelCls}>วันที่ออกหนังสือ</label>
        <input
          type="text"
          placeholder="เช่น ๑๕ พฤษภาคม ๒๕๖๙"
          value={String(data[docDateKey] || '')}
          onChange={(e) => setField(docDateKey, e.target.value as any)}
          className={inputCls}
        />
      </div>
    </div>
  );

  const renderArrayListEditor = (
    title: string,
    key: 'commOperations' | 'commPR' | 'commFinance' | 'commEval',
    prefixNum: string
  ) => (
    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-800">{title}</span>
        <button
          type="button"
          onClick={() => setField(key, [...data[key], ''])}
          className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-white border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer"
        >
          <Plus className="w-3 h-3" />
          <span>เพิ่มรายชื่อ</span>
        </button>
      </div>
      {data[key].map((val, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500 w-8 shrink-0">
            {prefixNum}.{idx + 1}
          </span>
          <input
            type="text"
            placeholder="ชื่อ-สกุล / ตำแหน่ง"
            value={val}
            onChange={(e) => {
              const next = [...data[key]];
              next[idx] = e.target.value;
              setField(key, next);
            }}
            className={inputCls}
          />
          {data[key].length > 1 && (
            <button
              type="button"
              onClick={() =>
                setField(
                  key,
                  data[key].filter((_, i) => i !== idx)
                )
              }
              className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
              title="ลบแถว"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-4 font-['Prompt',sans-serif]">
      {/* 1. Shared Basic Info (Auto-sync across all 10 forms) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setOpenCommon(!openCommon)}
          className="w-full px-4 py-3 bg-[#0d2850]/5 flex items-center justify-between text-left cursor-pointer"
        >
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[#0d2850]">
              ข้อมูลหลักชมรม & โครงการ (ซิงค์อัตโนมัติทั้ง 21 แบบ)
            </h3>
            <p className="text-[11px] text-slate-500">
              กรอกครั้งเดียว ระบบนำไปใส่ให้ทุกแบบฟอร์มโดยไม่ต้องพิมพ์ซ้ำ
            </p>
          </div>
          {openCommon ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>

        {openCommon && (
          <div className="p-4 space-y-3 border-t border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>ชื่อชมรมวิชาชีพ</label>
                <input
                  type="text"
                  placeholder="เช่น เทคโนโลยีสารสนเทศ"
                  value={data.clubName}
                  onChange={(e) => setField('clubName', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>ชื่อแผนกวิชา</label>
                <input
                  type="text"
                  placeholder="เช่น เทคโนโลยีสารสนเทศ"
                  value={data.departmentName}
                  onChange={(e) => setField('departmentName', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>ชื่อโครงการ</label>
              <input
                type="text"
                placeholder="เช่น โครงการพัฒนาทักษะวิชาชีพสู่อาชีพ..."
                value={data.projectName}
                onChange={(e) => setField('projectName', e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>ชื่อประธานชมรมวิชาชีพ</label>
                <input
                  type="text"
                  placeholder="เช่น นายสมชาย ใจดี"
                  value={data.clubPresidentName}
                  onChange={(e) => setField('clubPresidentName', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>ชื่อครูที่ปรึกษาชมรมวิชาชีพ</label>
                <input
                  type="text"
                  placeholder="เช่น นางสาวสมหญิง รักเรียน"
                  value={data.clubAdvisorName}
                  onChange={(e) => setField('clubAdvisorName', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            {(formId === 'memo-plan' ||
              formId === 'meeting-minutes' ||
              formId === 'aft-21' ||
              formId === 'participants-report') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {formId === 'memo-plan' && (
                  <>
                    <div>
                      <label className={labelCls}>หัวหน้าแผนกวิชา</label>
                      <input
                        type="text"
                        placeholder="ชื่อ-สกุล หัวหน้าแผนกวิชา"
                        value={data.departmentHeadName}
                        onChange={(e) => setField('departmentHeadName', e.target.value)}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>ครูที่ปรึกษา อวท. วิทยาลัยฯ</label>
                      <input
                        type="text"
                        placeholder="ชื่อ-สกุล ครูที่ปรึกษา อวท."
                        value={data.aftAdvisorName}
                        onChange={(e) => setField('aftAdvisorName', e.target.value)}
                        className={inputCls}
                      />
                    </div>
                  </>
                )}
                {formId === 'meeting-minutes' && (
                  <div>
                    <label className={labelCls}>เลขานุการชมรมวิชาชีพ (ผู้บันทึก)</label>
                    <input
                      type="text"
                      placeholder="ชื่อ-สกุล เลขานุการชมรม"
                      value={data.clubSecretaryName}
                      onChange={(e) => setField('clubSecretaryName', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                )}
                {formId === 'aft-21' && (
                  <div>
                    <label className={labelCls}>เหรัญญิกชมรมวิชาชีพ (ผู้บันทึก)</label>
                    <input
                      type="text"
                      placeholder="ชื่อ-สกุล เหรัญญิกชมรม"
                      value={data.clubTreasurerName}
                      onChange={(e) => setField('clubTreasurerName', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                )}
                {formId === 'participants-report' && (
                  <div>
                    <label className={labelCls}>นายทะเบียนชมรมวิชาชีพฯ</label>
                    <input
                      type="text"
                      placeholder="ชื่อ-สกุล นายทะเบียนชมรม"
                      value={data.clubRegistrarName}
                      onChange={(e) => setField('clubRegistrarName', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. Form-Specific Fields */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-4">
        <h3 className="text-xs sm:text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
          รายละเอียดเฉพาะแบบฟอร์มนี้
        </h3>

        {/* FORM 1: memo-plan */}
        {formId === 'memo-plan' && (
          <div className="space-y-3">
            {renderDocMetaFields('planDocNo', 'planDocDate')}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>ภาคเรียนที่</label>
                <input
                  type="text"
                  value={data.planSemester}
                  onChange={(e) => setField('planSemester', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>ปีการศึกษา</label>
                <input
                  type="text"
                  value={data.planAcademicYear}
                  onChange={(e) => setField('planAcademicYear', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className={labelCls}>จำนวนสมาชิก (คน)</label>
                <input
                  type="text"
                  placeholder="เช่น 45"
                  value={data.planMemberCount}
                  onChange={(e) => setField('planMemberCount', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>เงินจัดสรร (บาท)</label>
                <input
                  type="text"
                  placeholder="เช่น 15000"
                  value={data.planAllocatedBudget}
                  onChange={(e) => setField('planAllocatedBudget', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>จำนวนโครงการ</label>
                <input
                  type="text"
                  placeholder="เช่น 3"
                  value={data.planProjectCount}
                  onChange={(e) => setField('planProjectCount', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>งบเสนอขออนุมัติรวม (บาท)</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="เช่น 15000"
                    value={data.planTotalBudget}
                    onChange={(e) => setField('planTotalBudget', e.target.value)}
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const txt = numberToThaiBahtText(data.planTotalBudget).replace(/บาทถ้วน$/, '');
                      if (txt) setField('planTotalBudgetText', txt);
                    }}
                    className="px-2.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-[11px] font-semibold shrink-0 cursor-pointer"
                    title="แปลงตัวเลขเป็นตัวอักษรภาษาไทย"
                  >
                    <Sparkles className="w-3.5 h-3.5 inline mr-0.5" />
                    คำอ่าน
                  </button>
                </div>
              </div>
              <div>
                <label className={labelCls}>ตัวอักษร (ก่อนคำว่า บาทถ้วน)</label>
                <input
                  type="text"
                  placeholder="เช่น หนึ่งหมื่นห้าพัน"
                  value={data.planTotalBudgetText}
                  onChange={(e) => setField('planTotalBudgetText', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}

        {/* FORM 2: memo-project */}
        {formId === 'memo-project' && (
          <div className="space-y-3">
            {renderDocMetaFields('projectDocNo', 'projectDocDate')}
            <div className="grid grid-cols-4 gap-2">
              <div>
                <label className={labelCls}>วัน (จ.-อา.)</label>
                <input
                  type="text"
                  placeholder="ศุกร์"
                  value={data.projectDayOfWeek}
                  onChange={(e) => setField('projectDayOfWeek', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>วันที่</label>
                <input
                  type="text"
                  placeholder="22"
                  value={data.projectDayNum}
                  onChange={(e) => setField('projectDayNum', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>เดือน</label>
                <input
                  type="text"
                  placeholder="พฤษภาคม"
                  value={data.projectMonth}
                  onChange={(e) => setField('projectMonth', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>พ.ศ.</label>
                <input
                  type="text"
                  placeholder="2569"
                  value={data.projectYear}
                  onChange={(e) => setField('projectYear', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>สถานที่จัดโครงการ (ณ)</label>
              <input
                type="text"
                value={data.projectLocation}
                onChange={(e) => setField('projectLocation', e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>งบประมาณโครงการ (บาท)</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="เช่น 8500"
                    value={data.projectBudget}
                    onChange={(e) => setField('projectBudget', e.target.value)}
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const txt = numberToThaiBahtText(data.projectBudget).replace(/บาทถ้วน$/, '');
                      if (txt) setField('projectBudgetText', txt);
                    }}
                    className="px-2.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-[11px] font-semibold shrink-0 cursor-pointer"
                  >
                    คำอ่าน
                  </button>
                </div>
              </div>
              <div>
                <label className={labelCls}>ตัวอักษร (ก่อนคำว่า บาทถ้วน)</label>
                <input
                  type="text"
                  placeholder="เช่น แปดพันห้าร้อย"
                  value={data.projectBudgetText}
                  onChange={(e) => setField('projectBudgetText', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}

        {/* FORM 3: project-proposal */}
        {formId === 'project-proposal' && (
          <div className="space-y-4">
            {/* 1. เป้าหมาย */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-800 block">๑. ประเภทเป้าหมายโครงการ</span>
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={data.goal1Checked}
                  onChange={(e) => setField('goal1Checked', e.target.checked)}
                />
                <span>เป้าหมายที่ ๑ พัฒนาคนดี และมีความสุข</span>
              </label>
              {data.goal1Checked && (
                <input
                  type="text"
                  placeholder="ระบุแผนพัฒนา..."
                  value={data.goal1Plan}
                  onChange={(e) => setField('goal1Plan', e.target.value)}
                  className={inputCls}
                />
              )}
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={data.goal2Checked}
                  onChange={(e) => setField('goal2Checked', e.target.checked)}
                />
                <span>เป้าหมายที่ ๒ พัฒนาคนเก่ง และมีความสุข</span>
              </label>
              {data.goal2Checked && (
                <input
                  type="text"
                  placeholder="ระบุแผนพัฒนา..."
                  value={data.goal2Plan}
                  onChange={(e) => setField('goal2Plan', e.target.value)}
                  className={inputCls}
                />
              )}
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={data.goalOtherChecked}
                  onChange={(e) => setField('goalOtherChecked', e.target.checked)}
                />
                <span>โครงการอื่น</span>
              </label>
            </div>

            {/* 2. ผู้รับผิดชอบ */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-800 block">๒. ผู้รับผิดชอบ</span>
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={data.respAftChecked}
                  onChange={(e) => setField('respAftChecked', e.target.checked)}
                />
                <span>องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย</span>
              </label>
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={data.respClubChecked}
                  onChange={(e) => setField('respClubChecked', e.target.checked)}
                />
                <span>ชมรมวิชาชีพ (ปล่อยว่างจะใช้ชื่อชมรมด้านบน)</span>
              </label>
              {data.respClubChecked && (
                <input
                  type="text"
                  placeholder="ชื่อชมรมวิชาชีพ..."
                  value={data.respClubName}
                  onChange={(e) => setField('respClubName', e.target.value)}
                  className={inputCls}
                />
              )}
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={data.respSubClubChecked}
                  onChange={(e) => setField('respSubClubChecked', e.target.checked)}
                />
                <span>ชมรมอื่น ๆ</span>
              </label>
              {data.respSubClubChecked && (
                <input
                  type="text"
                  placeholder="ระบุชื่อชมรม..."
                  value={data.respSubClubName}
                  onChange={(e) => setField('respSubClubName', e.target.value)}
                  className={inputCls}
                />
              )}
            </div>

            {/* 3. หลักการและเหตุผล */}
            <div>
              <label className={labelCls}>๓. หลักการและเหตุผล</label>
              <textarea
                rows={4}
                placeholder="พิมพ์หลักการและเหตุผลของโครงการ..."
                value={data.rationale}
                onChange={(e) => setField('rationale', e.target.value)}
                className={inputCls}
              />
            </div>

            {/* 4. วัตถุประสงค์ */}
            <div className="space-y-2">
              <label className={labelCls}>๔. วัตถุประสงค์ของโครงการ</label>
              <input type="text" placeholder="๔.๑ ..." value={data.obj1} onChange={(e) => setField('obj1', e.target.value)} className={inputCls} />
              <input type="text" placeholder="๔.๒ ..." value={data.obj2} onChange={(e) => setField('obj2', e.target.value)} className={inputCls} />
              <input type="text" placeholder="๔.๓ ..." value={data.obj3} onChange={(e) => setField('obj3', e.target.value)} className={inputCls} />
            </div>

            {/* 5-7 */}
            <div className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-800 block">๕. เป้าหมายและตัวชี้วัด</span>
              <input type="text" placeholder="๕.๑ เชิงปริมาณ..." value={data.quantTarget} onChange={(e) => setField('quantTarget', e.target.value)} className={inputCls} />
              <input type="text" placeholder="ตัวชี้วัดเชิงปริมาณ..." value={data.quantIndicator} onChange={(e) => setField('quantIndicator', e.target.value)} className={inputCls} />
              <input type="text" placeholder="๕.๒ เชิงคุณภาพ..." value={data.qualTarget} onChange={(e) => setField('qualTarget', e.target.value)} className={inputCls} />
              <input type="text" placeholder="ตัวชี้วัดเชิงคุณภาพ..." value={data.qualIndicator} onChange={(e) => setField('qualIndicator', e.target.value)} className={inputCls} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>๖. สถานที่ดำเนินการ</label>
                <input type="text" value={data.projectLocation} onChange={(e) => setField('projectLocation', e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>๗. ระยะเวลาการดำเนินการ</label>
                <input type="text" placeholder="เช่น ภาคเรียนที่ 1 ปีการศึกษา 2569" value={data.durationText} onChange={(e) => setField('durationText', e.target.value)} className={inputCls} />
              </div>
            </div>

            {/* 8. ค่าใช้จ่าย */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-800 block">๘. ค่าใช้จ่ายในการดำเนินโครงการ</span>
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={data.budgetGovChecked} onChange={(e) => setField('budgetGovChecked', e.target.checked)} />
                <span>เงินงบประมาณ</span>
              </label>
              <div className="grid grid-cols-2 gap-2 pl-5">
                <input type="text" placeholder="งบดำเนินงาน (บาท)" value={data.budgetOpAmount} onChange={(e) => setField('budgetOpAmount', e.target.value)} className={inputCls} />
                <input type="text" placeholder="เงินอุดหนุน (บาท)" value={data.budgetSubAmount} onChange={(e) => setField('budgetSubAmount', e.target.value)} className={inputCls} />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={data.budgetIncomeChecked} onChange={(e) => setField('budgetIncomeChecked', e.target.checked)} />
                <span className="text-xs shrink-0">เงินรายได้สถานศึกษา</span>
                <input type="text" placeholder="จำนวนเงิน (บาท)" value={data.budgetIncomeAmount} onChange={(e) => setField('budgetIncomeAmount', e.target.value)} className={inputCls} />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={data.budgetOtherChecked} onChange={(e) => setField('budgetOtherChecked', e.target.checked)} />
                <input type="text" placeholder="อื่น ๆ ระบุ..." value={data.budgetOtherLabel} onChange={(e) => setField('budgetOtherLabel', e.target.value)} className={inputCls} />
                <input type="text" placeholder="จำนวนเงิน (บาท)" value={data.budgetOtherAmount} onChange={(e) => setField('budgetOtherAmount', e.target.value)} className={inputCls} />
              </div>
            </div>

            {/* 9. ตารางขั้นตอน 12 เดือน */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800">๙. ขั้นตอนการดำเนินการ (ติ๊กเดือน)</span>
                <input
                  type="text"
                  value={data.stepsYear}
                  onChange={(e) => setField('stepsYear', e.target.value)}
                  className="w-20 px-2 py-1 text-xs border border-slate-300 rounded bg-white text-center"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[11px] border-collapse">
                  <thead>
                    <tr className="bg-slate-200/70">
                      <th className="text-left p-1 border border-slate-300 min-w-[120px]">ขั้นตอน</th>
                      {MONTHS_TH.map((m) => (
                        <th key={m} className="p-0.5 border border-slate-300 text-center">{m}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.projectSteps.map((step, sIdx) => (
                      <tr key={step.id} className="bg-white">
                        <td className="p-1 border border-slate-300 truncate max-w-[130px]">{step.label}</td>
                        {step.months.map((chk, mIdx) => (
                          <td key={mIdx} className="p-0.5 border border-slate-300 text-center">
                            <input
                              type="checkbox"
                              checked={chk}
                              onChange={() => {
                                const nextSteps = data.projectSteps.map((st, idx) =>
                                  idx === sIdx
                                    ? {
                                        ...st,
                                        months: st.months.map((v, mi) => (mi === mIdx ? !v : v)),
                                      }
                                    : st
                                );
                                setField('projectSteps', nextSteps);
                              }}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 10. ผลที่คาดว่าจะได้รับ */}
            <div className="space-y-2">
              <label className={labelCls}>๑๐. ผลที่คาดว่าจะได้รับ</label>
              <input type="text" placeholder="๑๐.๑ ..." value={data.outcome1} onChange={(e) => setField('outcome1', e.target.value)} className={inputCls} />
              <input type="text" placeholder="๑๐.๒ ..." value={data.outcome2} onChange={(e) => setField('outcome2', e.target.value)} className={inputCls} />
              <input type="text" placeholder="๑๐.๓ ..." value={data.outcome3} onChange={(e) => setField('outcome3', e.target.value)} className={inputCls} />
            </div>

            {/* 11. การประเมินผล */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-800 block">๑๑. การประเมินผล</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={data.evalObserve} onChange={(e) => setField('evalObserve', e.target.checked)} />
                  <span>สังเกต</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={data.evalInterview} onChange={(e) => setField('evalInterview', e.target.checked)} />
                  <span>สัมภาษณ์</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={data.evalQuestionnaire} onChange={(e) => setField('evalQuestionnaire', e.target.checked)} />
                  <span>สอบถาม</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={data.evalTest} onChange={(e) => setField('evalTest', e.target.checked)} />
                  <span>ทดสอบ</span>
                </label>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={data.evalOther} onChange={(e) => setField('evalOther', e.target.checked)} />
                <span className="shrink-0">อื่น ๆ:</span>
                <input type="text" placeholder="ระบุ..." value={data.evalOtherText} onChange={(e) => setField('evalOtherText', e.target.value)} className={inputCls} />
              </div>
            </div>
          </div>
        )}

        {/* FORM 4: memo-committee */}
        {formId === 'memo-committee' && (
          <div className="space-y-3">
            {renderDocMetaFields('commDocNo', 'commDocDate')}
            <div className="space-y-2">
              <label className={labelCls}>วัตถุประสงค์โดยย่อ (๑ - ๓)</label>
              <input type="text" placeholder="1) ..." value={data.commObj1} onChange={(e) => setField('commObj1', e.target.value)} className={inputCls} />
              <input type="text" placeholder="2) ..." value={data.commObj2} onChange={(e) => setField('commObj2', e.target.value)} className={inputCls} />
              <input type="text" placeholder="3) ..." value={data.commObj3} onChange={(e) => setField('commObj3', e.target.value)} className={inputCls} />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div>
                <label className={labelCls}>วัน</label>
                <input type="text" placeholder="ศุกร์" value={data.projectDayOfWeek} onChange={(e) => setField('projectDayOfWeek', e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>วันที่</label>
                <input type="text" placeholder="22" value={data.projectDayNum} onChange={(e) => setField('projectDayNum', e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>เดือน</label>
                <input type="text" placeholder="พฤษภาคม" value={data.projectMonth} onChange={(e) => setField('projectMonth', e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>พ.ศ.</label>
                <input type="text" placeholder="2569" value={data.projectYear} onChange={(e) => setField('projectYear', e.target.value)} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>สถานที่ดำเนินโครงการ (ณ)</label>
              <input type="text" value={data.projectLocation} onChange={(e) => setField('projectLocation', e.target.value)} className={inputCls} />
            </div>
          </div>
        )}

        {/* FORM 5: aft-31 */}
        {formId === 'aft-31' && (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>ประกาศ ณ วันที่</label>
                <input type="text" value={data.aft31DateText} onChange={(e) => setField('aft31DateText', e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>ชื่อนายกองค์การนักวิชาชีพฯ</label>
                <input type="text" placeholder="ชื่อ-สกุล นายก อวท." value={data.aftPresidentName} onChange={(e) => setField('aftPresidentName', e.target.value)} className={inputCls} />
              </div>
            </div>
            {renderArrayListEditor('๑. คณะกรรมการฝ่ายดำเนินงาน', 'commOperations', '๑')}
            {renderArrayListEditor('๒. คณะกรรมการฝ่ายประชาสัมพันธ์และบันทึกภาพ', 'commPR', '๒')}
            {renderArrayListEditor('๓. คณะกรรมการฝ่ายการเงิน', 'commFinance', '๓')}
            {renderArrayListEditor('๔. คณะกรรมการฝ่ายประเมินผล', 'commEval', '๔')}
          </div>
        )}

        {/* FORMS 6, 7, 8, 9, 10: Meeting Series */}
        {(formId === 'memo-meeting-req' ||
          formId === 'meeting-agenda' ||
          formId === 'memo-invite' ||
          formId === 'memo-meeting-report' ||
          formId === 'meeting-minutes') && (
          <div className="space-y-3">
            {formId === 'memo-meeting-req' && renderDocMetaFields('meetReqDocNo', 'meetReqDocDate')}
            {formId === 'memo-invite' && renderDocMetaFields('inviteDocNo', 'inviteDocDate')}
            {formId === 'memo-meeting-report' && renderDocMetaFields('reportDocNo', 'reportDocDate')}

            {/* Meeting schedule (common for meeting forms) */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <span className="text-xs font-bold text-slate-800 block">วัน เวลา และสถานที่ประชุม</span>
              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className={labelCls}>วัน</label>
                  <input type="text" placeholder="พุธ" value={data.meetDayOfWeek} onChange={(e) => setField('meetDayOfWeek', e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>วันที่</label>
                  <input type="text" placeholder="14" value={data.meetDayNum} onChange={(e) => setField('meetDayNum', e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>เดือน</label>
                  <input type="text" placeholder="พฤษภาคม" value={data.meetMonth} onChange={(e) => setField('meetMonth', e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>พ.ศ.</label>
                  <input type="text" placeholder="2569" value={data.meetYear} onChange={(e) => setField('meetYear', e.target.value)} className={inputCls} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className={labelCls}>เวลาประชุม</label>
                  <input type="text" placeholder="เช่น 13.30" value={data.meetTime} onChange={(e) => setField('meetTime', e.target.value)} className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>สถานที่ประชุม (ณ)</label>
                  <input type="text" placeholder="เช่น ห้องประชุมแผนกวิชา..." value={data.meetLocation} onChange={(e) => setField('meetLocation', e.target.value)} className={inputCls} />
                </div>
              </div>
            </div>

            {/* Form 7: Agenda */}
            {formId === 'meeting-agenda' && (
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>ประชุมครั้งที่</label>
                    <input type="text" placeholder="1" value={data.agendaCountNo} onChange={(e) => setField('agendaCountNo', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>ปี พ.ศ.</label>
                    <input type="text" placeholder="2569" value={data.agendaYear} onChange={(e) => setField('agendaYear', e.target.value)} className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>ระเบียบวาระที่ ๑ ประธานแจ้งให้ที่ประชุมทราบ</label>
                  <textarea rows={2} value={data.agenda1} onChange={(e) => setField('agenda1', e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>ระเบียบวาระที่ ๒ รับรองรายงานการประชุม (ถ้ามี)</label>
                  <textarea rows={2} value={data.agenda2} onChange={(e) => setField('agenda2', e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>ระเบียบวาระที่ ๓ เรื่องสืบเนื่อง</label>
                  <textarea rows={2} value={data.agenda3} onChange={(e) => setField('agenda3', e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>ระเบียบวาระที่ ๔ เรื่องที่เสนอให้ที่ประชุมพิจารณา</label>
                  <textarea rows={2} value={data.agenda4} onChange={(e) => setField('agenda4', e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>ระเบียบวาระที่ ๕ เรื่องอื่น ๆ</label>
                  <textarea rows={2} value={data.agenda5} onChange={(e) => setField('agenda5', e.target.value)} className={inputCls} />
                </div>
              </div>
            )}

            {/* Form 8: Invite attendance table */}
            {formId === 'memo-invite' && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    รายชื่อผู้เข้าร่วมประชุม (หน้าที่ 2)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setField('inviteRows', [
                        ...data.inviteRows,
                        { order: data.inviteRows.length + 1, name: '', position: '' },
                      ])
                    }
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-white border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>เพิ่มแถว</span>
                  </button>
                </div>
                <div className="space-y-1.5">
                  {data.inviteRows.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-1.5 items-center">
                      <span className="col-span-1 text-xs text-center font-mono text-slate-500">
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        placeholder="ชื่อ - สกุล"
                        value={row.name}
                        onChange={(e) => {
                          const next = [...data.inviteRows];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setField('inviteRows', next);
                        }}
                        className={`col-span-5 ${inputCls}`}
                      />
                      <input
                        type="text"
                        placeholder="ตำแหน่ง"
                        value={row.position}
                        onChange={(e) => {
                          const next = [...data.inviteRows];
                          next[idx] = { ...next[idx], position: e.target.value };
                          setField('inviteRows', next);
                        }}
                        className={`col-span-5 ${inputCls}`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setField(
                            'inviteRows',
                            data.inviteRows.filter((_, i) => i !== idx)
                          )
                        }
                        className="col-span-1 p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Form 10: Meeting Minutes & 4 Photos */}
            {formId === 'meeting-minutes' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>ประชุมครั้งที่</label>
                    <input type="text" placeholder="1" value={data.agendaCountNo} onChange={(e) => setField('agendaCountNo', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>ปี พ.ศ.</label>
                    <input type="text" placeholder="2569" value={data.agendaYear} onChange={(e) => setField('agendaYear', e.target.value)} className={inputCls} />
                  </div>
                </div>

                {/* Attendees */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">ผู้มาประชุม</span>
                    <button
                      type="button"
                      onClick={() => setField('minutesAttendees', [...data.minutesAttendees, { name: '', position: '' }])}
                      className="text-[11px] px-2 py-0.5 bg-white border border-slate-300 rounded hover:bg-slate-100 cursor-pointer"
                    >
                      + เพิ่ม
                    </button>
                  </div>
                  {data.minutesAttendees.map((p, idx) => (
                    <div key={idx} className="grid grid-cols-11 gap-1.5 items-center">
                      <input
                        type="text"
                        placeholder={`${idx + 1}. ชื่อ-สกุล`}
                        value={p.name}
                        onChange={(e) => {
                          const next = [...data.minutesAttendees];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setField('minutesAttendees', next);
                        }}
                        className={`col-span-5 ${inputCls}`}
                      />
                      <input
                        type="text"
                        placeholder="ตำแหน่ง"
                        value={p.position}
                        onChange={(e) => {
                          const next = [...data.minutesAttendees];
                          next[idx] = { ...next[idx], position: e.target.value };
                          setField('minutesAttendees', next);
                        }}
                        className={`col-span-5 ${inputCls}`}
                      />
                      <button
                        type="button"
                        onClick={() => setField('minutesAttendees', data.minutesAttendees.filter((_, i) => i !== idx))}
                        className="col-span-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Absentees & Guests */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-xs font-bold text-slate-800 block">ผู้ไม่มาประชุม & สาเหตุ</span>
                  {data.minutesAbsentees.map((p, idx) => (
                    <div key={idx} className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        placeholder={`${idx + 1}. ชื่อผู้ไม่มา`}
                        value={p.name}
                        onChange={(e) => {
                          const next = [...data.minutesAbsentees];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setField('minutesAbsentees', next);
                        }}
                        className={inputCls}
                      />
                      <input
                        type="text"
                        placeholder="สาเหตุที่ไม่มา"
                        value={p.reason || ''}
                        onChange={(e) => {
                          const next = [...data.minutesAbsentees];
                          next[idx] = { ...next[idx], reason: e.target.value };
                          setField('minutesAbsentees', next);
                        }}
                        className={inputCls}
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>เริ่มประชุมเวลา</label>
                    <input type="text" placeholder="13.30" value={data.minutesStartTime} onChange={(e) => setField('minutesStartTime', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>เลิกประชุมเวลา</label>
                    <input type="text" placeholder="15.00" value={data.minutesEndTime} onChange={(e) => setField('minutesEndTime', e.target.value)} className={inputCls} />
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <label className={labelCls}>วาระที่ ๑ เรื่องที่ประธานแจ้งให้ที่ประชุมทราบ</label>
                    <textarea rows={2} value={data.minutesAgenda1} onChange={(e) => setField('minutesAgenda1', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>วาระที่ ๒ เรื่องรับรองรายงานการประชุม</label>
                    <textarea rows={2} value={data.minutesAgenda2} onChange={(e) => setField('minutesAgenda2', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>วาระที่ ๓ เรื่องที่เสนอให้ที่ประชุมทราบ</label>
                    <textarea rows={2} value={data.minutesAgenda3} onChange={(e) => setField('minutesAgenda3', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>วาระที่ ๔ เรื่องที่เสนอให้ที่ประชุมพิจารณา</label>
                    <textarea rows={2} value={data.minutesAgenda4} onChange={(e) => setField('minutesAgenda4', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>มติที่ประชุมวาระที่ ๔</label>
                    <select
                      value={data.minutesAgenda4Decision}
                      onChange={(e) => setField('minutesAgenda4Decision', e.target.value)}
                      className={inputCls}
                    >
                      <option value="เห็นชอบ">เห็นชอบ</option>
                      <option value="ไม่เห็นชอบ">ไม่เห็นชอบ</option>
                      <option value="เห็นชอบ/ไม่เห็นชอบ">เห็นชอบ/ไม่เห็นชอบ (เว้นเลือก)</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>วาระที่ ๕ เรื่องอื่น ๆ</label>
                    <textarea rows={2} value={data.minutesAgenda5} onChange={(e) => setField('minutesAgenda5', e.target.value)} className={inputCls} />
                  </div>
                </div>

                {/* 4 Photos */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-[#0d2850]" />
                    <span className="text-xs font-bold text-slate-800">
                      ภาพประกอบการประชุม (หน้าที่ 3–4 จำนวน 4 ภาพ)
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {data.minutesPhotos.map((photo, idx) => (
                      <div key={idx} className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-700">ภาพที่ {idx + 1}</span>
                          {photo.dataUrl && (
                            <button
                              type="button"
                              onClick={() => {
                                const next = [...data.minutesPhotos];
                                next[idx] = { ...next[idx], dataUrl: '' };
                                setField('minutesPhotos', next);
                              }}
                              className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                            >
                              ลบรูป
                            </button>
                          )}
                        </div>
                        <label className="flex items-center justify-center gap-1.5 px-3 py-2 border border-dashed border-slate-300 rounded-lg text-xs text-slate-600 hover:bg-slate-50 cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{photo.dataUrl ? 'เปลี่ยนรูปภาพ' : 'อัปโหลดรูปภาพ'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePhotoUpload(idx, e.target.files?.[0])}
                            className="hidden"
                          />
                        </label>
                        <input
                          type="text"
                          placeholder={`คำอธิบายภาพที่ ${idx + 1}`}
                          value={photo.caption}
                          onChange={(e) => {
                            const next = [...data.minutesPhotos];
                            next[idx] = { ...next[idx], caption: e.target.value };
                            setField('minutesPhotos', next);
                          }}
                          className={inputCls}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* FORMS 11-21 */}
        {(formId === 'aft-20' ||
          formId === 'aft-21' ||
          formId === 'pr-memo-photos' ||
          formId === 'schedule' ||
          formId === 'activity-photos' ||
          formId === 'participants-report' ||
          formId === 'satisfaction-survey' ||
          formId === 'satisfaction-summary' ||
          formId === 'memo-project-report' ||
          formId === 'work-result-report' ||
          formId === 'pdca-dividers') && (
          <OfficialFormEditorPart2
            formId={formId}
            data={data}
            onChange={onChange}
            inputCls={inputCls}
            labelCls={labelCls}
          />
        )}
      </div>

      {/* 3. Signatories Accordion (Default college officers, editable if needed) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setOpenSignatories(!openSignatories)}
          className="w-full px-4 py-3 bg-slate-50 flex items-center justify-between text-left cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[#0d2850]" />
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">
                แก้ไขรายชื่อผู้บริหาร / ผู้ลงนาม (ค่าเริ่มต้นตรงตามแบบฟอร์ม)
              </h3>
            </div>
          </div>
          {openSignatories ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>

        {openSignatories && (
          <div className="p-4 space-y-3 border-t border-slate-100">
            <div>
              <label className={labelCls}>ชื่อสถานศึกษา</label>
              <input type="text" value={data.collegeName} onChange={(e) => setField('collegeName', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>หัวหน้างานกิจกรรมนักเรียน นักศึกษา</label>
              <input type="text" value={data.headActivityName} onChange={(e) => setField('headActivityName', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>หัวหน้ากลุ่มงานพัฒนากิจการฯ / รองประธาน อวท.</label>
              <input type="text" value={data.deputyOrgName} onChange={(e) => setField('deputyOrgName', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>ผู้อำนวยการ / ประธานกรรมการบริหาร อวท.</label>
              <input type="text" value={data.directorName} onChange={(e) => setField('directorName', e.target.value)} className={inputCls} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
