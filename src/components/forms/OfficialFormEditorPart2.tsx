import React from 'react';
import { Plus, Trash2, Upload, Sparkles, Image as ImageIcon } from 'lucide-react';
import {
  Aft21ExpenseRow,
  OfficialFormId,
  OfficialFormsState,
  PdcaDividerFilter,
} from '../../types/forms';
import {
  compressImageToDataUrl,
  interpretSatisfactionMean,
  numberToThaiBahtText,
} from '../../utils/thaiFormat';

interface OfficialFormEditorPart2Props {
  formId: OfficialFormId;
  data: OfficialFormsState;
  onChange: (updater: (prev: OfficialFormsState) => OfficialFormsState) => void;
  inputCls: string;
  labelCls: string;
}

export const OfficialFormEditorPart2: React.FC<OfficialFormEditorPart2Props> = ({
  formId,
  data,
  onChange,
  inputCls,
  labelCls,
}) => {
  const setField = <K extends keyof OfficialFormsState>(key: K, value: OfficialFormsState[K]) => {
    onChange((prev) => ({ ...prev, [key]: value }));
  };

  const handlePrPhotoUpload = async (index: number, file: File | undefined) => {
    if (!file) return;
    const dataUrl = await compressImageToDataUrl(file);
    if (!dataUrl) return;
    onChange((prev) => {
      const next = [...prev.prPhotos];
      next[index] = dataUrl;
      return { ...prev, prPhotos: next };
    });
  };

  const handleActivityPhotoUpload = async (index: number, file: File | undefined) => {
    if (!file) return;
    const dataUrl = await compressImageToDataUrl(file);
    if (!dataUrl) return;
    onChange((prev) => {
      const next = [...prev.activityPhotos];
      next[index] = { ...next[index], dataUrl };
      return { ...prev, activityPhotos: next };
    });
  };

  // =========================================================
  // FORM 11: แบบ อวท.๒๐ ขออนุมัติใช้เงิน
  // =========================================================
  if (formId === 'aft-20') {
    return (
      <div className="space-y-3">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <span className="text-xs font-bold text-slate-800 block">ประเภทโครงการ</span>
          <div className="flex flex-wrap gap-3 text-xs">
            {[
              { id: 'club' as const, label: 'ชมรมวิชาชีพ' },
              { id: 'org' as const, label: 'องค์การฯ' },
              { id: 'college' as const, label: 'กิจกรรมของสถานศึกษา' },
            ].map((opt) => (
              <label key={opt.id} className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="aft20Type"
                  checked={data.aft20Type === opt.id}
                  onChange={() => setField('aft20Type', opt.id)}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>เขียนที่</label>
            <input
              type="text"
              value={data.aft20WrittenAt}
              onChange={(e) => setField('aft20WrittenAt', e.target.value)}
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div>
              <label className={labelCls}>วันที่</label>
              <input
                type="text"
                placeholder="20"
                value={data.aft20DateDay}
                onChange={(e) => setField('aft20DateDay', e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>เดือน</label>
              <input
                type="text"
                placeholder="พฤษภาคม"
                value={data.aft20DateMonth}
                onChange={(e) => setField('aft20DateMonth', e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>พ.ศ.</label>
              <input
                type="text"
                placeholder="2569"
                value={data.aft20DateYear}
                onChange={(e) => setField('aft20DateYear', e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>ผู้ขออนุมัติใช้เงิน (ปล่อยว่างใช้ชื่อประธานชมรม)</label>
            <input
              type="text"
              placeholder="นาย/นาง/นางสาว..."
              value={data.aft20RequesterName}
              onChange={(e) => setField('aft20RequesterName', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>ตำแหน่งผู้ขอ</label>
            <input
              type="text"
              value={data.aft20RequesterPos}
              onChange={(e) => setField('aft20RequesterPos', e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">รายละเอียดงบประมาณ</span>
            <div className="flex gap-3 text-xs">
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="aft20SourceType"
                  checked={data.aft20SourceType === 'club'}
                  onChange={() => setField('aft20SourceType', 'club')}
                />
                <span>เงินชมรมวิชาชีพ</span>
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="aft20SourceType"
                  checked={data.aft20SourceType === 'org'}
                  onChange={() => setField('aft20SourceType', 'org')}
                />
                <span>เงินองค์การฯ</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className={labelCls}>ยอดเงินที่ได้รับอนุมัติรวม (บาท)</label>
              <div className="flex gap-1">
                <input
                  type="text"
                  placeholder={data.planAllocatedBudget || '15000'}
                  value={data.aft20ApprovedTotal}
                  onChange={(e) => setField('aft20ApprovedTotal', e.target.value)}
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => {
                    const v = data.aft20ApprovedTotal || data.planAllocatedBudget;
                    const txt = numberToThaiBahtText(v).replace(/บาทถ้วน$/, '');
                    if (txt) setField('aft20ApprovedTotalText', txt);
                  }}
                  className="px-2 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-[11px] font-semibold shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 inline" />
                </button>
              </div>
            </div>
            <div>
              <label className={labelCls}>ตามแผนหรือโครงการที่</label>
              <input
                type="text"
                placeholder="เช่น 1"
                value={data.aft20PlanNo}
                onChange={(e) => setField('aft20PlanNo', e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className={labelCls}>ขออนุมัติใช้เงินโครงการนี้ (บาท)</label>
              <div className="flex gap-1">
                <input
                  type="text"
                  placeholder={data.projectBudget || '8500'}
                  value={data.aft20RequestAmount}
                  onChange={(e) => setField('aft20RequestAmount', e.target.value)}
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => {
                    const v = data.aft20RequestAmount || data.projectBudget;
                    const txt = numberToThaiBahtText(v).replace(/บาทถ้วน$/, '');
                    if (txt) setField('aft20RequestAmountText', txt);
                  }}
                  className="px-2 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-[11px] font-semibold shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 inline" />
                </button>
              </div>
            </div>
            <div>
              <label className={labelCls}>ยอดคงเหลือสุทธิ (เว้นว่างจะคำนวณให้)</label>
              <input
                type="text"
                placeholder="คำนวณอัตโนมัติ (รับอนุมัติ - ขอใช้)"
                value={data.aft20RemainingAmount}
                onChange={(e) => setField('aft20RemainingAmount', e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 12: แบบ อวท.๒๑ รายละเอียดการใช้จ่ายเงินโครงการ
  // =========================================================
  if (formId === 'aft-21') {
    const groups: { key: Aft21ExpenseRow['group']; label: string }[] = [
      { key: 'compensation', label: 'ค่าตอบแทน' },
      { key: 'operating', label: 'ค่าใช้สอย' },
      { key: 'material', label: 'ค่าวัสดุ' },
    ];

    return (
      <div className="space-y-3">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <span className="text-xs font-bold text-slate-800 block">ตามโครงการ</span>
          <div className="flex flex-wrap gap-3 text-xs">
            {[
              { id: 'club' as const, label: 'ชมรมวิชาชีพ' },
              { id: 'org' as const, label: 'องค์การฯ' },
              { id: 'college' as const, label: 'กิจกรรมของสถานศึกษา' },
            ].map((opt) => (
              <label key={opt.id} className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="aft21Type"
                  checked={data.aft21Type === opt.id}
                  onChange={() => setField('aft21Type', opt.id)}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {groups.map((grp) => {
          const groupRows = data.aft21Rows
            .map((row, idx) => ({ row, idx }))
            .filter((x) => x.row.group === grp.key);

          return (
            <div key={grp.key} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">{grp.label}</span>
                <button
                  type="button"
                  onClick={() =>
                    setField('aft21Rows', [
                      ...data.aft21Rows,
                      {
                        id: `${grp.key}-${Date.now()}`,
                        group: grp.key,
                        order: String(groupRows.length + 1),
                        item: '',
                        qtyBaht: '',
                        qtySatang: '',
                        unitPrice: '',
                        totalAmount: '',
                        remark: '',
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-white border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>เพิ่มรายการ</span>
                </button>
              </div>

              <div className="space-y-1.5">
                {groupRows.map(({ row, idx }, localIdx) => (
                  <div key={row.id} className="grid grid-cols-12 gap-1.5 items-center bg-white p-1.5 rounded-lg border border-slate-200">
                    <span className="col-span-1 text-[11px] text-center text-slate-500 font-mono">
                      {localIdx + 1}
                    </span>
                    <input
                      type="text"
                      placeholder="รายการค่าใช้จ่าย..."
                      value={row.item}
                      onChange={(e) => {
                        const next = [...data.aft21Rows];
                        next[idx] = { ...next[idx], item: e.target.value };
                        setField('aft21Rows', next);
                      }}
                      className={`col-span-5 ${inputCls}`}
                    />
                    <input
                      type="text"
                      placeholder="ราคา/หน่วย"
                      value={row.unitPrice}
                      onChange={(e) => {
                        const next = [...data.aft21Rows];
                        next[idx] = { ...next[idx], unitPrice: e.target.value };
                        setField('aft21Rows', next);
                      }}
                      className={`col-span-2 ${inputCls}`}
                    />
                    <input
                      type="text"
                      placeholder="รวมเงิน"
                      value={row.totalAmount}
                      onChange={(e) => {
                        const next = [...data.aft21Rows];
                        next[idx] = { ...next[idx], totalAmount: e.target.value };
                        setField('aft21Rows', next);
                      }}
                      className={`col-span-2 ${inputCls}`}
                    />
                    <input
                      type="text"
                      placeholder="หมายเหตุ"
                      value={row.remark}
                      onChange={(e) => {
                        const next = [...data.aft21Rows];
                        next[idx] = { ...next[idx], remark: e.target.value };
                        setField('aft21Rows', next);
                      }}
                      className={`col-span-1 ${inputCls}`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setField(
                          'aft21Rows',
                          data.aft21Rows.filter((_, i) => i !== idx)
                        )
                      }
                      className="col-span-1 p-1 text-slate-400 hover:text-rose-600 cursor-pointer flex justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div>
          <label className={labelCls}>ยอดรวมสุทธิ (เว้นว่างจะคำนวณจากรายการด้านบนอัตโนมัติ)</label>
          <input
            type="text"
            placeholder="เช่น 8,500"
            value={data.aft21TotalOverride}
            onChange={(e) => setField('aft21TotalOverride', e.target.value)}
            className={inputCls}
          />
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 13: 2.1 ขออนุญาตประชาสัมพันธ์ + ภาพ 6 ภาพ
  // =========================================================
  if (formId === 'pr-memo-photos') {
    const slots = [
      { idx: 0, label: '๑. ป้ายประชาสัมพันธ์ (ภาพซ้าย)' },
      { idx: 1, label: '๑. ป้ายประชาสัมพันธ์ (ภาพขวา)' },
      { idx: 2, label: '๒. Facebook / สื่อออนไลน์ (ภาพซ้าย)' },
      { idx: 3, label: '๒. Facebook / สื่อออนไลน์ (ภาพขวา)' },
      { idx: 4, label: '๓. ประชาสัมพันธ์หน้าเสาธง (ภาพซ้าย)' },
      { idx: 5, label: '๓. ประชาสัมพันธ์หน้าเสาธง (ภาพขวา)' },
    ];

    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <label className={labelCls}>เลขที่หนังสือ (ที่)</label>
            <input
              type="text"
              placeholder="เช่น อวท. ๐๗/๒๕๖๙"
              value={data.prDocNo}
              onChange={(e) => setField('prDocNo', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>วันที่ออกหนังสือ</label>
            <input
              type="text"
              placeholder="เช่น ๒๑ พฤษภาคม ๒๕๖๙"
              value={data.prDocDate}
              onChange={(e) => setField('prDocDate', e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className={labelCls}>วันจัดงาน</label>
            <input type="text" placeholder="ศุกร์" value={data.projectDayOfWeek} onChange={(e) => setField('projectDayOfWeek', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>วันที่</label>
            <input type="text" placeholder="29" value={data.projectDayNum} onChange={(e) => setField('projectDayNum', e.target.value)} className={inputCls} />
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
          <label className={labelCls}>สถานที่จัดโครงการ (ณ)</label>
          <input type="text" value={data.projectLocation} onChange={(e) => setField('projectLocation', e.target.value)} className={inputCls} />
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-[#0d2850]" />
            <span className="text-xs font-bold text-slate-800">
              ภาพการประชาสัมพันธ์ (หน้าที่ 2 จำนวน 6 ภาพ)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {slots.map((s) => {
              const url = data.prPhotos[s.idx];
              return (
                <div key={s.idx} className="bg-white p-2 rounded-lg border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold text-slate-700 truncate">{s.label}</span>
                    {url && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...data.prPhotos];
                          next[s.idx] = '';
                          setField('prPhotos', next);
                        }}
                        className="text-[11px] text-rose-600 hover:underline shrink-0 cursor-pointer"
                      >
                        ลบ
                      </button>
                    )}
                  </div>
                  <label className="flex items-center justify-center gap-1.5 px-2 py-2 border border-dashed border-slate-300 rounded-lg text-xs text-slate-600 hover:bg-slate-50 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{url ? 'เปลี่ยนรูปภาพ' : 'อัปโหลดรูป'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePrPhotoUpload(s.idx, e.target.files?.[0])}
                      className="hidden"
                    />
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 14: 2.2 กำหนดการ
  // =========================================================
  if (formId === 'schedule') {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className={labelCls}>วัน</label>
            <input type="text" placeholder="ศุกร์" value={data.projectDayOfWeek} onChange={(e) => setField('projectDayOfWeek', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>วันที่</label>
            <input type="text" placeholder="29" value={data.projectDayNum} onChange={(e) => setField('projectDayNum', e.target.value)} className={inputCls} />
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
          <label className={labelCls}>สถานที่จัดงาน (ณ)</label>
          <input type="text" value={data.projectLocation} onChange={(e) => setField('projectLocation', e.target.value)} className={inputCls} />
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">ช่วงเวลาและกิจกรรมในกำหนดการ</span>
            <button
              type="button"
              onClick={() =>
                setField('scheduleRows', [
                  ...data.scheduleRows,
                  { id: `sch-${Date.now()}`, time: '', detail: '- ' },
                ])
              }
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-white border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>เพิ่มช่วงเวลา</span>
            </button>
          </div>
          <div className="space-y-1.5">
            {data.scheduleRows.map((row, idx) => (
              <div key={row.id} className="grid grid-cols-12 gap-1.5 items-center">
                <input
                  type="text"
                  placeholder="09.00 น."
                  value={row.time}
                  onChange={(e) => {
                    const next = [...data.scheduleRows];
                    next[idx] = { ...next[idx], time: e.target.value };
                    setField('scheduleRows', next);
                  }}
                  className={`col-span-3 ${inputCls}`}
                />
                <input
                  type="text"
                  placeholder="รายละเอียดกิจกรรม"
                  value={row.detail}
                  onChange={(e) => {
                    const next = [...data.scheduleRows];
                    next[idx] = { ...next[idx], detail: e.target.value };
                    setField('scheduleRows', next);
                  }}
                  className={`col-span-8 ${inputCls}`}
                />
                <button
                  type="button"
                  onClick={() =>
                    setField(
                      'scheduleRows',
                      data.scheduleRows.filter((_, i) => i !== idx)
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

        <div>
          <label className={labelCls}>หมายเหตุ</label>
          <input
            type="text"
            placeholder="เช่น กำหนดการอาจเปลี่ยนแปลงได้ตามความเหมาะสม"
            value={data.scheduleNote}
            onChange={(e) => setField('scheduleNote', e.target.value)}
            className={inputCls}
          />
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 15: 2.3 ภาพประกอบการดำเนินงาน (10 ภาพ)
  // =========================================================
  if (formId === 'activity-photos') {
    const count = Math.min(10, Math.max(2, data.activityPhotosCount || 10));

    return (
      <div className="space-y-3">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <label className={labelCls}>จำนวนภาพและหน้าที่ต้องการพิมพ์</label>
          <select
            value={count}
            onChange={(e) => setField('activityPhotosCount', Number(e.target.value))}
            className={inputCls}
          >
            <option value={10}>10 ภาพ (5 หน้า — ครบตามต้นฉบับ)</option>
            <option value={8}>8 ภาพ (4 หน้า)</option>
            <option value={6}>6 ภาพ (3 หน้า)</option>
            <option value={4}>4 ภาพ (2 หน้า)</option>
            <option value={2}>2 ภาพ (1 หน้า)</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {data.activityPhotos.slice(0, count).map((photo, idx) => (
            <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">ภาพที่ {idx + 1}</span>
                {photo.dataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...data.activityPhotos];
                      next[idx] = { ...next[idx], dataUrl: '' };
                      setField('activityPhotos', next);
                    }}
                    className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                  >
                    ลบรูป
                  </button>
                )}
              </div>
              <label className="flex items-center justify-center gap-1.5 px-2.5 py-2 bg-white border border-dashed border-slate-300 rounded-lg text-xs text-slate-600 hover:bg-slate-50 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{photo.dataUrl ? 'เปลี่ยนรูปภาพ' : 'อัปโหลดรูปภาพ'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleActivityPhotoUpload(idx, e.target.files?.[0])}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                placeholder={`คำอธิบายภาพที่ ${idx + 1}`}
                value={photo.caption}
                onChange={(e) => {
                  const next = [...data.activityPhotos];
                  next[idx] = { ...next[idx], caption: e.target.value };
                  setField('activityPhotos', next);
                }}
                className={inputCls}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 16: 2.4 รายงานสรุปจำนวนผู้เข้าร่วม + บัญชีลงเวลา
  // =========================================================
  if (formId === 'participants-report') {
    return (
      <div className="space-y-3">
        <div>
          <label className={labelCls}>วันที่จัดกิจกรรม (ปล่อยว่างจะดึงจากวันที่โครงการ)</label>
          <input
            type="text"
            placeholder="เช่น 29 พฤษภาคม 2569"
            value={data.participantsDateText}
            onChange={(e) => setField('participantsDateText', e.target.value)}
            className={inputCls}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <label className={labelCls}>เป้าหมายที่กำหนดไว้ (คน)</label>
            <input
              type="text"
              placeholder="เช่น 50"
              value={data.participantsTargetCount}
              onChange={(e) => setField('participantsTargetCount', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>จำนวนผู้เข้าร่วมจริง (คน)</label>
            <input
              type="text"
              placeholder="เช่น 48"
              value={data.participantsActualCount}
              onChange={(e) => setField('participantsActualCount', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>ร้อยละเป้าหมาย (ค่าเริ่มต้น 100)</label>
            <input
              type="text"
              value={data.participantsTargetPercent}
              onChange={(e) => setField('participantsTargetPercent', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>ร้อยละผู้เข้าร่วมจริง (เว้นว่างคำนวณให้)</label>
            <input
              type="text"
              placeholder="คำนวณอัตโนมัติ"
              value={data.participantsActualPercent}
              onChange={(e) => setField('participantsActualPercent', e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">บัญชีลงเวลา (หน้าที่ 2 — พิมพ์เปล่าหรือกรอกชื่อได้)</span>
            <button
              type="button"
              onClick={() =>
                setField('signInRows', [
                  ...data.signInRows,
                  { order: data.signInRows.length + 1, name: '', timeIn: '', timeOut: '' },
                ])
              }
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-white border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>เพิ่มแถว</span>
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
            {data.signInRows.map((row, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-1.5 items-center">
                <span className="col-span-1 text-[11px] text-center font-mono text-slate-500">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  placeholder="ชื่อ - นามสกุล"
                  value={row.name}
                  onChange={(e) => {
                    const next = [...data.signInRows];
                    next[idx] = { ...next[idx], name: e.target.value };
                    setField('signInRows', next);
                  }}
                  className={`col-span-6 ${inputCls}`}
                />
                <input
                  type="text"
                  placeholder="เวลามา"
                  value={row.timeIn}
                  onChange={(e) => {
                    const next = [...data.signInRows];
                    next[idx] = { ...next[idx], timeIn: e.target.value };
                    setField('signInRows', next);
                  }}
                  className={`col-span-2 ${inputCls}`}
                />
                <input
                  type="text"
                  placeholder="เวลากลับ"
                  value={row.timeOut}
                  onChange={(e) => {
                    const next = [...data.signInRows];
                    next[idx] = { ...next[idx], timeOut: e.target.value };
                    setField('signInRows', next);
                  }}
                  className={`col-span-2 ${inputCls}`}
                />
                <button
                  type="button"
                  onClick={() =>
                    setField(
                      'signInRows',
                      data.signInRows.filter((_, i) => i !== idx)
                    )
                  }
                  className="col-span-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 17: 3.1 แบบสอบถามความพึงพอใจ
  // =========================================================
  if (formId === 'satisfaction-survey') {
    return (
      <div className="space-y-3">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <span className="text-xs font-bold text-slate-800 block">
            ด้านการบรรลุตามวัตถุประสงค์ (เว้นว่างจะดึงจากข้อ 4 ของแบบเสนอโครงการ)
          </span>
          <input type="text" placeholder={data.obj1 || '1. ...'} value={data.surveyObj1} onChange={(e) => setField('surveyObj1', e.target.value)} className={inputCls} />
          <input type="text" placeholder={data.obj2 || '2. ...'} value={data.surveyObj2} onChange={(e) => setField('surveyObj2', e.target.value)} className={inputCls} />
          <input type="text" placeholder={data.obj3 || '3. ...'} value={data.surveyObj3} onChange={(e) => setField('surveyObj3', e.target.value)} className={inputCls} />
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <span className="text-xs font-bold text-slate-800 block">ด้านการจัดกิจกรรม & ด้านอื่นๆ</span>
          <input type="text" value={data.surveyActivity1} onChange={(e) => setField('surveyActivity1', e.target.value)} className={inputCls} />
          <input type="text" value={data.surveyActivity2} onChange={(e) => setField('surveyActivity2', e.target.value)} className={inputCls} />
          <input type="text" value={data.surveyActivity3} onChange={(e) => setField('surveyActivity3', e.target.value)} className={inputCls} />
          <input type="text" value={data.surveyOther1} onChange={(e) => setField('surveyOther1', e.target.value)} className={inputCls} />
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 18: 3.2 รายงานสรุปความพึงพอใจ (3 หน้า)
  // =========================================================
  if (formId === 'satisfaction-summary') {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <label className={labelCls}>ประชากร (คน)</label>
            <input type="text" placeholder="เช่น 50" value={data.evalPopulation} onChange={(e) => setField('evalPopulation', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>กลุ่มตัวอย่าง (คน)</label>
            <input type="text" placeholder="เช่น 45" value={data.evalSample} onChange={(e) => setField('evalSample', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>แจกแบบสอบถาม (ฉบับ)</label>
            <input type="text" placeholder="เช่น 48" value={data.evalDistributed} onChange={(e) => setField('evalDistributed', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>เก็บคืนมาได้ (ฉบับ)</label>
            <input type="text" placeholder="เช่น 45" value={data.evalReturned} onChange={(e) => setField('evalReturned', e.target.value)} className={inputCls} />
          </div>
        </div>

        {/* ตารางที่ 2-4 ข้อมูลทั่วไป */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
          <span className="text-xs font-bold text-slate-800 block">
            ตอนที่ 1 ข้อมูลทั่วไป (ระบบคำนวณร้อยละให้อัตโนมัติ)
          </span>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelCls}>เพศชาย (คน)</label>
              <input type="text" value={data.evalMaleCount} onChange={(e) => setField('evalMaleCount', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>เพศหญิง (คน)</label>
              <input type="text" value={data.evalFemaleCount} onChange={(e) => setField('evalFemaleCount', e.target.value)} className={inputCls} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={labelCls}>อายุ 15-20 ปี</label>
              <input type="text" value={data.evalAge15_20} onChange={(e) => setField('evalAge15_20', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>อายุ 21-25 ปี</label>
              <input type="text" value={data.evalAge21_25} onChange={(e) => setField('evalAge21_25', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>26 ปีขึ้นไป</label>
              <input type="text" value={data.evalAge26Plus} onChange={(e) => setField('evalAge26Plus', e.target.value)} className={inputCls} />
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            <div>
              <label className={labelCls}>ปวช.</label>
              <input type="text" value={data.evalEduVocCert} onChange={(e) => setField('evalEduVocCert', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>ปวส.</label>
              <input type="text" value={data.evalEduHighVoc} onChange={(e) => setField('evalEduHighVoc', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>ป.ตรี</label>
              <input type="text" value={data.evalEduBachelor} onChange={(e) => setField('evalEduBachelor', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>ป.โท</label>
              <input type="text" value={data.evalEduMaster} onChange={(e) => setField('evalEduMaster', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>อื่นๆ</label>
              <input type="text" value={data.evalEduOther} onChange={(e) => setField('evalEduOther', e.target.value)} className={inputCls} />
            </div>
          </div>
        </div>

        {/* ตารางที่ 5-6 ค่าเฉลี่ย & S.D. */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <span className="text-xs font-bold text-slate-800 block">
            ตารางที่ 5 ภาพรวม (คะแนนรวม / ค่าเฉลี่ย / S.D.)
          </span>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={labelCls}>คะแนนรวม</label>
              <input type="text" placeholder="เช่น 1950" value={data.evalOverallScoreSum} onChange={(e) => setField('evalOverallScoreSum', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>ค่าเฉลี่ยรวม (X̄)</label>
              <input type="text" placeholder="เช่น 4.45" value={data.evalOverallMean} onChange={(e) => setField('evalOverallMean', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>S.D. รวม</label>
              <input type="text" placeholder="เช่น 0.52" value={data.evalOverallSD} onChange={(e) => setField('evalOverallSD', e.target.value)} className={inputCls} />
            </div>
          </div>

          <span className="text-xs font-bold text-slate-800 block pt-2">
            ตารางที่ 6 รายข้อ (ระบบแปลผลค่าเฉลี่ยให้อัตโนมัติ)
          </span>
          <div className="space-y-1.5">
            {data.evalStatItems.map((it, idx) => (
              <div key={it.id} className="grid grid-cols-12 gap-1 items-center bg-white p-1.5 rounded-lg border border-slate-200">
                <input
                  type="text"
                  placeholder={idx < 3 ? `วัตถุประสงค์ข้อ ${idx + 1}` : 'หัวข้อประเมิน'}
                  value={it.label}
                  onChange={(e) => {
                    const next = [...data.evalStatItems];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setField('evalStatItems', next);
                  }}
                  className={`col-span-6 ${inputCls}`}
                />
                <input
                  type="text"
                  placeholder="X̄"
                  value={it.mean}
                  onChange={(e) => {
                    const next = [...data.evalStatItems];
                    next[idx] = { ...next[idx], mean: e.target.value };
                    setField('evalStatItems', next);
                  }}
                  className={`col-span-2 ${inputCls}`}
                />
                <input
                  type="text"
                  placeholder="S.D."
                  value={it.sd}
                  onChange={(e) => {
                    const next = [...data.evalStatItems];
                    next[idx] = { ...next[idx], sd: e.target.value };
                    setField('evalStatItems', next);
                  }}
                  className={`col-span-2 ${inputCls}`}
                />
                <span className="col-span-2 text-[11px] text-center font-semibold text-emerald-700 truncate">
                  {interpretSatisfactionMean(it.mean) || '-'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className={labelCls}>4. ผลการวิเคราะห์ข้อมูล (เว้นว่างจะสร้างบทสรุปอัตโนมัติ)</label>
          <textarea rows={2} placeholder="ปล่อยว่างระบบจะสรุปจากตารางที่ 1, 5, 6 ให้อัตโนมัติ" value={data.evalAnalysisSummaryText} onChange={(e) => setField('evalAnalysisSummaryText', e.target.value)} className={inputCls} />
        </div>

        <div>
          <label className={labelCls}>5. ข้อเสนอแนะในการดำเนินงาน ครั้งต่อไป</label>
          <textarea rows={2} placeholder="เช่น ควรเพิ่มเวลาในการฝึกปฏิบัติมากขึ้น" value={data.evalNextSuggestion} onChange={(e) => setField('evalNextSuggestion', e.target.value)} className={inputCls} />
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 19: 4.1 บันทึกข้อความ ขอรายงานผลการดำเนินงานโครงการกิจกรรม
  // =========================================================
  if (formId === 'memo-project-report') {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <label className={labelCls}>เลขที่หนังสือ (ที่)</label>
            <input type="text" placeholder="เช่น อวท. ๐๘/๒๕๖๙" value={data.projReportDocNo} onChange={(e) => setField('projReportDocNo', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>วันที่ออกหนังสือ</label>
            <input type="text" placeholder="เช่น ๕ มิถุนายน ๒๕๖๙" value={data.projReportDocDate} onChange={(e) => setField('projReportDocDate', e.target.value)} className={inputCls} />
          </div>
        </div>

        <div>
          <label className={labelCls}>๒. โครงการตามเป้าหมาย (เว้นว่างจะดึงจากข้อ 1 แบบเสนอฯ)</label>
          <input type="text" value={data.projReportGoalText} onChange={(e) => setField('projReportGoalText', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>แผนการจัดกิจกรรม</label>
          <input type="text" value={data.projReportPlanText} onChange={(e) => setField('projReportPlanText', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>๗. ผลการประเมินโครงการ (เว้นว่างจะดึงจากค่าเฉลี่ย 3.2)</label>
          <input type="text" value={data.projReportEvalSummary} onChange={(e) => setField('projReportEvalSummary', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>๘. ข้อเสนอแนะการดำเนินงาน</label>
          <input type="text" value={data.projReportSuggestion} onChange={(e) => setField('projReportSuggestion', e.target.value)} className={inputCls} />
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 20: 4.1 แบบรายงานผลการปฏิบัติงาน
  // =========================================================
  if (formId === 'work-result-report') {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <label className={labelCls}>๗.๑ เป้าหมาย (คน)</label>
            <input type="text" value={data.participantsTargetCount} onChange={(e) => setField('participantsTargetCount', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>เข้าร่วมจริง (คน)</label>
            <input type="text" value={data.participantsActualCount} onChange={(e) => setField('participantsActualCount', e.target.value)} className={inputCls} />
          </div>
        </div>

        <div>
          <label className={labelCls}>๗.๒ เชิงคุณภาพ (แบบสอบถามความพึงพอใจ)</label>
          <input type="text" placeholder="เว้นว่างจะดึงจากสรุปค่าเฉลี่ย 3.2" value={data.workQualResult} onChange={(e) => setField('workQualResult', e.target.value)} className={inputCls} />
        </div>

        <div className="space-y-1.5">
          <label className={labelCls}>๙. ประโยชน์ที่ได้รับ (เว้นว่างจะดึงจากผลที่คาดว่าจะได้รับข้อ 10)</label>
          <input type="text" placeholder={data.outcome1 || '9.1 ...'} value={data.workBenefit1} onChange={(e) => setField('workBenefit1', e.target.value)} className={inputCls} />
          <input type="text" placeholder={data.outcome2 || '9.2 ...'} value={data.workBenefit2} onChange={(e) => setField('workBenefit2', e.target.value)} className={inputCls} />
          <input type="text" placeholder={data.outcome3 || '9.3 ...'} value={data.workBenefit3} onChange={(e) => setField('workBenefit3', e.target.value)} className={inputCls} />
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <label className="flex items-center gap-2 text-xs font-semibold">
            <input type="checkbox" checked={data.workHasEval} onChange={(e) => setField('workHasEval', e.target.checked)} />
            <span>๑๐. มีการติดตามและประเมินผล</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={labelCls}>ผู้ตอบ (คน)</label>
              <input type="text" value={data.evalReturned} onChange={(e) => setField('evalReturned', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>ค่าเฉลี่ย (X̄)</label>
              <input type="text" value={data.evalOverallMean} onChange={(e) => setField('evalOverallMean', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>S.D.</label>
              <input type="text" value={data.evalOverallSD} onChange={(e) => setField('evalOverallSD', e.target.value)} className={inputCls} />
            </div>
          </div>
        </div>

        <div>
          <label className={labelCls}>๑๑. ปัญหา / อุปสรรค</label>
          <input type="text" value={data.workProblems} onChange={(e) => setField('workProblems', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>๑๒. ข้อเสนอแนะ</label>
          <textarea rows={2} placeholder="เช่น ควรจัดโครงการอย่างต่อเนื่องในปีการศึกษาถัดไป" value={data.workSuggestions} onChange={(e) => setField('workSuggestions', e.target.value)} className={inputCls} />
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 21: ปก / ใบคั่น PDCA (15 หน้า)
  // =========================================================
  const options: { id: PdcaDividerFilter; label: string; pages: number }[] = [
    { id: 'all', label: 'พิมพ์ทั้งชุดครบ ๔ หมวด (15 หน้า)', pages: 15 },
    { id: 'p1', label: 'เฉพาะหมวด ๑. การวางแผนงาน (1.1–1.3)', pages: 4 },
    { id: 'p2', label: 'เฉพาะหมวด ๒. การดำเนินงาน (2.1–2.5)', pages: 6 },
    { id: 'p3', label: 'เฉพาะหมวด ๓. การประเมินผล (3.1–3.2)', pages: 3 },
    { id: 'p4', label: 'เฉพาะหมวด ๔. การรายงานผล (4.1)', pages: 2 },
  ];

  return (
    <div className="space-y-3">
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
        <span className="text-xs font-bold text-slate-800 block">
          เลือกชุดหน้าปก / ใบคั่นแฟ้มเอกสาร PDCA ที่ต้องการพิมพ์
        </span>
        <div className="space-y-1.5">
          {options.map((opt) => (
            <label
              key={opt.id}
              className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-xs cursor-pointer hover:bg-blue-50"
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="pdcaDividerFilter"
                  checked={(data.pdcaDividerFilter || 'all') === opt.id}
                  onChange={() => setField('pdcaDividerFilter', opt.id)}
                />
                <span className="font-medium text-slate-800">{opt.label}</span>
              </span>
              <span className="text-[11px] font-mono text-slate-500">{opt.pages} หน้า</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
