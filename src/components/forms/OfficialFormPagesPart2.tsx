import React from 'react';
import { OfficialFormId, OfficialFormsState } from '../../types/forms';
import {
  calcPercent,
  formatNumberWithCommas,
  interpretSatisfactionMean,
  numberToThaiBahtText,
  toThaiDigits,
} from '../../utils/thaiFormat';
import {
  AftEmblem,
  CheckboxMark,
  DotFill,
  MemoHeader,
  SignatureBlock,
} from './FormPrintPrimitives';

interface OfficialFormPagesPart2Props {
  formId: OfficialFormId;
  data: OfficialFormsState;
}

const CircleOpt: React.FC<{ label: string }> = ({ label }) => (
  <span className="inline-flex items-center gap-1 mr-4">
    <span className="inline-block w-[3.4mm] h-[3.4mm] rounded-full border border-black shrink-0" />
    <span>{label}</span>
  </span>
);

export const OfficialFormPagesPart2: React.FC<OfficialFormPagesPart2Props> = ({ formId, data }) => {
  const th = data.useThaiNumerals;
  const n = (val: string | number | undefined | null) => toThaiDigits(val, th);

  const directorTitles = [
    data.directorTitle1,
    data.directorTitle2,
    data.directorTitle3,
    data.directorTitle4,
  ].filter(Boolean);

  // =========================================================
  // FORM 11: แบบ อวท.๒๐ แบบขออนุมัติใช้เงิน
  // =========================================================
  if (formId === 'aft-20') {
    const approvedNum = Number(String(data.aft20ApprovedTotal || data.planAllocatedBudget || '').replace(/,/g, '').trim());
    const requestNum = Number(String(data.aft20RequestAmount || data.projectBudget || '').replace(/,/g, '').trim());
    const hasAutoRem = !isNaN(approvedNum) && approvedNum > 0 && !isNaN(requestNum) && requestNum >= 0;
    const autoRemVal = hasAutoRem ? Math.max(0, approvedNum - requestNum) : NaN;

    const approvedStr = (data.aft20ApprovedTotal || data.planAllocatedBudget).trim();
    const approvedText =
      data.aft20ApprovedTotalText.trim() ||
      (approvedStr ? numberToThaiBahtText(approvedStr).replace(/บาทถ้วน$/, '') : '');

    const requestStr = (data.aft20RequestAmount || data.projectBudget).trim();
    const requestText =
      data.aft20RequestAmountText.trim() ||
      data.projectBudgetText.trim() ||
      (requestStr ? numberToThaiBahtText(requestStr).replace(/บาทถ้วน$/, '') : '');

    const remStr = data.aft20RemainingAmount.trim() || (!isNaN(autoRemVal) ? String(autoRemVal) : '');
    const remText =
      data.aft20RemainingAmountText.trim() ||
      (remStr ? numberToThaiBahtText(remStr) : '');

    const requesterName = data.aft20RequesterName.trim() || data.clubPresidentName.trim();
    const requesterPos =
      data.aft20RequesterPos.trim() ||
      `ประธานชมรมวิชาชีพ${data.clubName.trim() || ''}`;

    return (
      <div className="gov-a4-sheet">
        <div className="text-right text-[14.5pt] mb-0.5">แบบ อวท.๒๐</div>
        <div className="text-center mb-2">
          <AftEmblem sizeMm={24} />
          <div className="font-bold text-[17pt] mt-1">แบบขออนุมัติใช้เงิน</div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-[15pt] mb-2">
          <span className="font-bold">ตามโครงการ</span>
          <span><CheckboxMark checked={data.aft20Type === 'club'} />ชมรมวิชาชีพ</span>
          <span><CheckboxMark checked={data.aft20Type === 'org'} />องค์การฯ</span>
          <span><CheckboxMark checked={data.aft20Type === 'college'} />กิจกรรมของสถานศึกษา</span>
        </div>

        <div className="flex flex-col items-end text-[15pt] leading-[1.35] mb-2">
          <div>
            เขียนที่ <DotFill value={data.aft20WrittenAt} placeholderDots="..................................................." minWidth="58mm" thaiNum={th} />
          </div>
          <div>
            วันที่ <DotFill value={data.aft20DateDay} placeholderDots=".........." minWidth="14mm" thaiNum={th} />{' '}
            เดือน <DotFill value={data.aft20DateMonth} placeholderDots="...................." minWidth="24mm" thaiNum={th} />{' '}
            พ.ศ. <DotFill value={data.aft20DateYear} placeholderDots="..........." minWidth="16mm" thaiNum={th} />
          </div>
        </div>

        <div className="text-[15pt] leading-[1.36] space-y-2 text-justify">
          <div>
            <span className="font-bold">เรียน</span>{' '}
            ประธานคณะกรรมการบริหาร อวท.{n(data.collegeName)}
          </div>

          <p className="indent-[18mm]">
            เนื่องด้วยข้าพเจ้า(นาย/นาง/นางสาว){' '}
            <DotFill value={requesterName} placeholderDots="............................................." minWidth="48mm" thaiNum={th} />{' '}
            ตำแหน่ง <DotFill value={requesterPos} placeholderDots="................................................" minWidth="48mm" thaiNum={th} />{' '}
            มีความประสงค์ขออนุมัติใช้เงิน ของ{' '}
            <CheckboxMark checked={data.aft20SourceType === 'club'} />ชมรมวิชาชีพ{' '}
            <DotFill value={data.aft20SourceType === 'club' ? data.clubName : ''} placeholderDots="..........................." minWidth="32mm" thaiNum={th} />{' '}
            <CheckboxMark checked={data.aft20SourceType === 'org'} />องค์การฯ ซึ่งได้รับอนุมัติเป็นยอดเงินรวมทั้งสิ้น{' '}
            <DotFill value={approvedStr ? formatNumberWithCommas(approvedStr) : ''} placeholderDots="........................" minWidth="24mm" thaiNum={th} />{' '}
            (<DotFill value={approvedText} placeholderDots="............................................." minWidth="44mm" thaiNum={th} />บาทถ้วน){' '}
            ในการนี้ จึงขออนุมัติใช้เงิน เพื่อเป็นค่าใช้จ่ายตามแผนหรือโครงการที่{' '}
            <DotFill value={data.aft20PlanNo} placeholderDots="..........." minWidth="14mm" thaiNum={th} />{' '}
            เรื่อง <DotFill value={data.projectName} placeholderDots="..............................................." minWidth="54mm" thaiNum={th} />{' '}
            เป็นจำนวนเงิน <DotFill value={requestStr ? formatNumberWithCommas(requestStr) : ''} placeholderDots="........................" minWidth="24mm" thaiNum={th} />{' '}
            (<DotFill value={requestText} placeholderDots="..........................................." minWidth="44mm" thaiNum={th} />บาทถ้วน){' '}
            ซึ่งได้รับการอนุมัติโครงการเป็นที่เรียบร้อยแล้ว นั้น
          </p>

          <p className="indent-[18mm]">
            อนึ่ง ในขณะนี้เงินของ{' '}
            <CheckboxMark checked={data.aft20SourceType === 'club'} />ชมรมวิชาชีพ{' '}
            <DotFill value={data.aft20SourceType === 'club' ? data.clubName : ''} placeholderDots="...................................................." minWidth="48mm" thaiNum={th} />{' '}
            <CheckboxMark checked={data.aft20SourceType === 'org'} />องค์การฯ{' '}
            หลังหักค่าใช้จ่ายในโครงการดังกล่าว คงเหลือยอดเงินสุทธิเป็นจำนวน{' '}
            <DotFill value={remStr ? formatNumberWithCommas(remStr) : ''} placeholderDots="........................" minWidth="24mm" thaiNum={th} /> บาท{' '}
            (<DotFill value={remText} placeholderDots="..................................................................." minWidth="60mm" thaiNum={th} />)
          </p>

          <p className="indent-[18mm]">จึงเรียนมาเพื่อโปรดทราบและพิจารณาอนุมัติ</p>
        </div>

        <div className="mt-3 space-y-3 text-[14.5pt] leading-[1.3]">
          <div className="grid grid-cols-2 gap-4">
            <div />
            <div className="text-center">ความเห็น........................................................</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              prefix="ลงชื่อ................................................"
              name={data.clubPresidentName}
              titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '........................'}`]}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="ลงชื่อ................................................"
              name={data.clubAdvisorName}
              titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '........................'}`]}
              thaiNum={th}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-1">
            <div className="text-center">ความเห็น........................................................</div>
            <div className="text-center">ความเห็น........................................................</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              name={data.headActivityName}
              titles={[data.headActivityTitle]}
              thaiNum={th}
            />
            <SignatureBlock
              name={data.deputyOrgName}
              titles={[data.deputyOrgTitle1, data.deputyOrgTitle2, data.deputyOrgTitle3]}
              thaiNum={th}
            />
          </div>

          <div className="pt-1 flex justify-center">
            <SignatureBlock
              name={data.directorName}
              titles={directorTitles}
              thaiNum={th}
            />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 12: แบบ อวท.๒๑ รายละเอียดการใช้จ่ายเงินโครงการ
  // =========================================================
  if (formId === 'aft-21') {
    const groups: { key: 'compensation' | 'operating' | 'material'; label: string }[] = [
      { key: 'compensation', label: 'ค่าตอบแทน' },
      { key: 'operating', label: 'ค่าใช้สอย' },
      { key: 'material', label: 'ค่าวัสดุ' },
    ];

    const calculatedSum = data.aft21Rows.reduce((acc, row) => {
      const val = Number(String(row.totalAmount || '').replace(/,/g, '').trim());
      return acc + (isNaN(val) ? 0 : val);
    }, 0);

    const displayTotal =
      data.aft21TotalOverride.trim() ||
      (calculatedSum > 0 ? formatNumberWithCommas(calculatedSum) : '');

    return (
      <div className="gov-a4-sheet">
        <div className="text-right text-[14.5pt] mb-0.5">แบบ อวท.๒๑</div>
        <div className="text-center mb-3">
          <AftEmblem sizeMm={25} />
          <div className="font-bold text-[16pt] mt-1.5">
            รายละเอียดการใช้จ่ายเงินโครงการ{' '}
            <DotFill value={data.projectName} placeholderDots="................................................" minWidth="68mm" thaiNum={th} />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-[15pt] mt-1">
            <span className="font-bold">ตามโครงการ</span>
            <span><CheckboxMark checked={data.aft21Type === 'club'} />ชมรมวิชาชีพ</span>
            <span><CheckboxMark checked={data.aft21Type === 'org'} />องค์การฯ</span>
            <span><CheckboxMark checked={data.aft21Type === 'college'} />กิจกรรมของสถานศึกษา</span>
          </div>
        </div>

        <table className="w-full border-collapse border border-black text-[13.5pt] leading-[1.25]">
          <thead>
            <tr>
              <th className="border border-black px-1 py-1 text-center w-[13mm] font-bold">ลำดับ<br />ที่</th>
              <th className="border border-black px-2 py-1 text-center font-bold">รายการ</th>
              <th colSpan={2} className="border border-black px-1 py-1 text-center w-[22mm] font-bold align-top">
                จำนวนเงิน
              </th>
              <th className="border border-black px-1 py-1 text-center w-[18mm] font-bold">
                ราคา<br />ต่อ<br />หน่วย
              </th>
              <th className="border border-black px-1 py-1 text-center w-[23mm] font-bold">
                จำนวนเงิน
              </th>
              <th className="border border-black px-1 py-1 text-center w-[23mm] font-bold">
                หมายเหตุ
              </th>
            </tr>
          </thead>
          <tbody>
            {groups.map((grp) => {
              const rows = data.aft21Rows.filter((r) => r.group === grp.key);
              return (
                <React.Fragment key={grp.key}>
                  <tr>
                    <td className="border border-black h-[7.2mm]" />
                    <td className="border border-black px-2 py-0.5 font-bold">{grp.label}</td>
                    <td className="border border-black w-[11mm]" />
                    <td className="border border-black w-[11mm]" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                  </tr>
                  {rows.map((r, idx) => (
                    <tr key={r.id}>
                      <td className="border border-black px-1 py-0.5 text-center h-[7.2mm] font-gov-it9">
                        {r.item.trim() || r.totalAmount.trim() ? n(idx + 1) : ''}
                      </td>
                      <td className="border border-black px-2 py-0.5">{n(r.item)}</td>
                      <td className="border border-black px-1 py-0.5 text-right">{n(r.qtyBaht)}</td>
                      <td className="border border-black px-1 py-0.5 text-center">{n(r.qtySatang)}</td>
                      <td className="border border-black px-1 py-0.5 text-right">
                        {r.unitPrice ? n(formatNumberWithCommas(r.unitPrice)) : ''}
                      </td>
                      <td className="border border-black px-1 py-0.5 text-right">
                        {r.totalAmount ? n(formatNumberWithCommas(r.totalAmount)) : ''}
                      </td>
                      <td className="border border-black px-1 py-0.5 text-center">{n(r.remark)}</td>
                    </tr>
                  ))}
                </React.Fragment>
              );
            })}
            <tr>
              <td colSpan={5} className="border border-black px-2 py-1 text-center font-bold h-[8mm]">
                รวม
              </td>
              <td className="border border-black px-1 py-1 text-right font-bold">
                {displayTotal ? n(displayTotal) : ''}
              </td>
              <td className="border border-black" />
            </tr>
          </tbody>
        </table>

        <div className="mt-8 grid grid-cols-2">
          <div />
          <div className="text-[15pt] leading-[1.35] text-center">
            <div>ลงชื่อ......................................................ผู้บันทึก</div>
            <div>
              ({data.clubTreasurerName.trim() ? (
                <span className="inline-block min-w-[40mm] px-1">{n(data.clubTreasurerName.trim())}</span>
              ) : (
                '................................................'
              )})
            </div>
            <div>
              ตำแหน่ง เหรัญญิกชมรมวิชาชีพ{data.clubName.trim() || '......................'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 13: 2.1 บันทึกข้อความ ขออนุญาตประชาสัมพันธ์โครงการ + ภาพ (2 หน้า)
  // =========================================================
  if (formId === 'pr-memo-photos') {
    const prSections = [
      { title: '๑. ป้ายประชาสัมพันธ์', indices: [0, 1] },
      { title: '๒. ประชาสัมพันธ์ผ่านสื่อสังคมออนไลน์ (Facebook)', indices: [2, 3] },
      { title: '๓. ประชาสัมพันธ์หน้าเสาธง', indices: [4, 5] },
    ];

    return (
      <>
        <div className="gov-a4-sheet">
          <MemoHeader
            departmentText={`ชมรมวิชาชีพ ${data.clubName.trim() || '..............................'} ${data.collegeName}`}
            docNo={data.prDocNo}
            docDate={data.prDocDate}
            subject="ขออนุญาตประชาสัมพันธ์โครงการ"
            recipient={`ผู้อำนวยการ${data.collegeName}`}
            thaiNum={th}
          />

          <div className="space-y-2.5 text-[15.5pt] leading-[1.36] text-justify">
            <p className="indent-[22mm]">
              ด้วยคณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="..........................................." minWidth="44mm" thaiNum={th} />{' '}
              {n(data.collegeName)} มีความประสงค์จะดำเนินการจัดโครงการกิจกรรม{' '}
              <DotFill value={data.projectName} placeholderDots="........................................." minWidth="48mm" thaiNum={th} />{' '}
              ในวัน<DotFill value={data.projectDayOfWeek ? `${data.projectDayOfWeek}ที่ ${data.projectDayNum} ${data.projectMonth}` : ''} placeholderDots="................................." minWidth="34mm" thaiNum={th} />{' '}
              <span className="font-gov-it9">{n(data.projectYear || '2569')}</span> ณ{' '}
              <DotFill value={data.projectLocation} placeholderDots="............................................" minWidth="44mm" thaiNum={th} />{' '}
              {n(data.collegeName)} นั้น
            </p>

            <p className="indent-[22mm]">
              คณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="..................................." minWidth="42mm" thaiNum={th} />{' '}
              {n(data.collegeName)} จึงขออนุญาตประชาสัมพันธ์การจัดกิจกรรม ในช่องทางต่าง ๆ ดังนี้
            </p>
            <div className="pl-[36mm]">
              <div>๑. ป้ายประชาสัมพันธ์</div>
              <div>๒. ประชาสัมพันธ์ผ่านสื่อสังคมออนไลน์ (Facebook)</div>
              <div>๓. ประชาสัมพันธ์หน้าเสาธง</div>
            </div>

            <div className="indent-[22mm]">จึงเรียนมาเพื่อโปรดพิจารณา</div>
            <div className="pl-[36mm]">
              <div>๑. อนุญาต</div>
              <div>๒. มอบงานประชาสัมพันธ์</div>
            </div>
          </div>

          <div className="mt-5 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.clubPresidentName}
                titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '..........................'}`]}
                thaiNum={th}
              />
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.clubAdvisorName}
                titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '......................'}`]}
                thaiNum={th}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.headActivityName}
                titles={[data.headActivityTitle]}
                thaiNum={th}
              />
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.deputyOrgName}
                titles={[data.deputyOrgTitle1, data.deputyOrgTitle2, data.deputyOrgTitle3]}
                thaiNum={th}
              />
            </div>

            <div className="pt-1 flex justify-center">
              <SignatureBlock
                name={data.directorName}
                titles={directorTitles}
                thaiNum={th}
              />
            </div>
          </div>
        </div>

        {/* Page 2: ภาพการประชาสัมพันธ์ */}
        <div className="gov-a4-sheet">
          <div className="text-center font-bold text-[16pt] mb-3">
            ภาพการประชาสัมพันธ์
          </div>
          <div className="space-y-4">
            {prSections.map((sec) => (
              <div key={sec.title}>
                <div className="text-[15pt] mb-1.5">{sec.title}</div>
                <div className="grid grid-cols-2 gap-3">
                  {sec.indices.map((idx) => {
                    const url = data.prPhotos[idx];
                    return (
                      <div
                        key={idx}
                        className="h-[68mm] border border-slate-700 bg-slate-100 flex items-center justify-center overflow-hidden"
                      >
                        {url ? (
                          <img
                            src={url}
                            alt={`ภาพประชาสัมพันธ์ ${idx + 1}`}
                            className="w-full h-full object-contain bg-white"
                          />
                        ) : (
                          <span className="text-slate-400 text-[12pt]">
                            [ ภาพประกอบ {n(idx + 1)} ]
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  // =========================================================
  // FORM 14: 2.2 กำหนดการ
  // =========================================================
  if (formId === 'schedule') {
    const dayText =
      data.projectDayNum
        ? `${data.projectDayOfWeek ? `${data.projectDayOfWeek}ที่ ` : 'ที่ '}${data.projectDayNum} ${data.projectMonth} ${data.projectYear}`
        : '';

    return (
      <div className="gov-a4-sheet">
        <div className="text-center mb-6 space-y-0.5 text-[16pt] leading-[1.38]">
          <AftEmblem sizeMm={26} />
          <div className="font-bold pt-1">กำหนดการ</div>
          <div>
            โครงการ <DotFill value={data.projectName} placeholderDots="..............................................................................." minWidth="80mm" thaiNum={th} />
          </div>
          <div>
            วัน<DotFill value={dayText} placeholderDots="........ที่......................................... ๒๕๖๙" minWidth="60mm" thaiNum={th} />
          </div>
          <div>
            ณ <DotFill value={data.projectLocation} placeholderDots="........................................................." minWidth="68mm" thaiNum={th} />
          </div>
        </div>

        <div className="space-y-2.5 text-[16pt] leading-[1.45] pl-[4mm]">
          {data.scheduleRows.map((row) => (
            <div key={row.id} className="flex items-start gap-4">
              <div className="w-[26mm] shrink-0 font-gov-it9">
                {row.time ? n(row.time) : ''}
              </div>
              <div className="flex-1 whitespace-pre-line">
                {n(row.detail)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-[16pt] pl-[4mm]">
          <span className="font-bold">หมายเหตุ :</span>{' '}
          <DotFill
            value={data.scheduleNote}
            placeholderDots="............................................................................."
            minWidth="92mm"
            thaiNum={th}
          />
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 15: 2.3 ภาพประกอบการดำเนินงาน (สูงสุด 10 ภาพ 5 หน้า)
  // =========================================================
  if (formId === 'activity-photos') {
    const totalSlots = Math.min(10, Math.max(2, data.activityPhotosCount || 10));
    const totalPages = Math.ceil(totalSlots / 2);

    return (
      <>
        {Array.from({ length: totalPages }, (_, pageIdx) => {
          const i1 = pageIdx * 2;
          const i2 = pageIdx * 2 + 1;
          const indices = i2 < totalSlots ? [i1, i2] : [i1];

          return (
            <div key={pageIdx} className="gov-a4-sheet">
              {pageIdx === 0 ? (
                <div className="text-center mb-3">
                  <AftEmblem sizeMm={25} />
                  <div className="font-bold text-[16pt] mt-1">
                    ภาพประกอบการดำเนินงาน
                  </div>
                </div>
              ) : (
                <div className="text-center text-[15pt] mb-4 font-gov-it9">
                  - {n(pageIdx + 1)} -
                </div>
              )}

              <div className="space-y-5">
                {indices.map((idx) => {
                  const photo = data.activityPhotos[idx];
                  return (
                    <div key={idx} className="space-y-1.5 text-center">
                      <div
                        className={`w-full ${
                          pageIdx === 0 ? 'h-[94mm]' : 'h-[104mm]'
                        } border border-slate-700 bg-slate-100 flex items-center justify-center overflow-hidden`}
                      >
                        {photo?.dataUrl ? (
                          <img
                            src={photo.dataUrl}
                            alt={`ภาพที่ ${idx + 1}`}
                            className="w-full h-full object-contain bg-white"
                          />
                        ) : (
                          <span className="text-slate-400 text-[13pt]">
                            [ พื้นที่ใส่ภาพประกอบการดำเนินงาน ภาพที่ {n(idx + 1)} ]
                          </span>
                        )}
                      </div>
                      <div className="text-[15pt]">
                        ภาพที่ {n(idx + 1)}{' '}
                        <DotFill
                          value={photo?.caption}
                          placeholderDots=".........................................."
                          minWidth="60mm"
                          thaiNum={th}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </>
    );
  }

  // =========================================================
  // FORM 16: 2.4 รายงานสรุปจำนวนผู้เข้าร่วม + ตารางลงเวลา (2 หน้า)
  // =========================================================
  if (formId === 'participants-report') {
    const dateLine =
      data.participantsDateText.trim() ||
      (data.projectDayNum ? `${data.projectDayNum} ${data.projectMonth} ${data.projectYear}` : '');

    const autoActualPct = calcPercent(data.participantsActualCount, data.participantsTargetCount);
    const actualPctStr = data.participantsActualPercent.trim() || autoActualPct;
    const targetPctStr =
      data.participantsTargetPercent.trim() ||
      (data.participantsTargetCount.trim() ? '100' : '');

    return (
      <>
        {/* Page 1 */}
        <div className="gov-a4-sheet">
          <div className="text-center mb-6 space-y-0.5 text-[16pt] leading-[1.38]">
            <AftEmblem sizeMm={26} />
            <div className="font-bold pt-2">
              รายงานสรุปจำนวนผู้เข้าร่วมโครงการกิจกรรม{' '}
              <DotFill value={data.projectName} placeholderDots="................................................" minWidth="48mm" thaiNum={th} />
            </div>
            <div>
              ชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="............................................." minWidth="48mm" thaiNum={th} />
            </div>
            <div>
              วันที่ <DotFill value={dateLine} placeholderDots="................................................ ๒๕๖๙" minWidth="52mm" thaiNum={th} />
            </div>
          </div>

          <div className="space-y-3 text-[16pt] leading-[1.45]">
            <div>
              <span className="font-bold">โครงการ : โครงการกิจกรรม</span>{' '}
              <DotFill value={data.projectName} placeholderDots="........................................................." minWidth="68mm" thaiNum={th} />
            </div>

            <div className="pl-[16mm] space-y-1.5 pt-2">
              <div className="flex justify-between max-w-[138mm]">
                <span>จำนวนผู้เข้าร่วมโครงการ ในเป้าหมายที่กำหนดไว้</span>
                <span>
                  จำนวน <DotFill value={data.participantsTargetCount} placeholderDots=".........." minWidth="14mm" thaiNum={th} /> คน
                </span>
              </div>
              <div className="flex justify-between max-w-[138mm]">
                <span>จำนวนผู้ที่เข้าร่วมกิจกรรม</span>
                <span>
                  จำนวน <DotFill value={data.participantsActualCount} placeholderDots=".........." minWidth="14mm" thaiNum={th} /> คน
                </span>
              </div>

              <div className="pt-3 flex justify-between max-w-[138mm]">
                <span>จำนวนผู้เข้าร่วมโครงการ ในเป้าหมายที่กำหนดไว้</span>
                <span>
                  คิดเป็นร้อยละ <DotFill value={targetPctStr} placeholderDots=".........." minWidth="16mm" thaiNum={th} />
                </span>
              </div>
              <div className="flex justify-between max-w-[138mm]">
                <span>จำนวนผู้เข้าร่วมกิจกรรม</span>
                <span>
                  คิดเป็นร้อยละ <DotFill value={actualPctStr} placeholderDots=".........." minWidth="16mm" thaiNum={th} />
                </span>
              </div>
            </div>
          </div>

          <div className="mt-16 pl-[76mm] space-y-9">
            <SignatureBlock
              prefix="......................................................."
              name={data.clubRegistrarName}
              titles={['นายทะเบียนชมรมวิชาชีพฯ']}
              showDate={false}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="......................................................."
              name={data.clubPresidentName}
              titles={['ประธานชมรมวิชาชีพฯ']}
              showDate={false}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="......................................................."
              name={data.clubAdvisorName}
              titles={['ครูที่ปรึกษาชมรมฯ']}
              showDate={false}
              thaiNum={th}
            />
          </div>
        </div>

        {/* Page 2: บัญชีลงเวลาผู้เข้าร่วม */}
        <div className="gov-a4-sheet">
          <div className="text-center mb-3 space-y-0.5 text-[15.5pt] leading-[1.3]">
            <div className="font-bold">
              โครงการ <DotFill value={data.projectName} placeholderDots="...................................." minWidth="58mm" thaiNum={th} />
            </div>
            <div>
              วันที่ <DotFill value={dateLine} placeholderDots="...................... ๒๕๖๙" minWidth="44mm" thaiNum={th} />
            </div>
          </div>

          <table className="w-full border-collapse border border-black text-[13.5pt]">
            <thead>
              <tr>
                <th className="border border-black py-1 px-1 text-center w-[13mm] font-bold">ลำดับ</th>
                <th className="border border-black py-1 px-2 text-center w-[52mm] font-bold">ชื่อ - นามสกุล</th>
                <th className="border border-black py-1 px-2 text-center w-[26mm] font-bold">ลายมือชื่อ</th>
                <th className="border border-black py-1 px-1 text-center w-[22mm] font-bold">เวลามา</th>
                <th className="border border-black py-1 px-2 text-center w-[26mm] font-bold">ลายมือชื่อ</th>
                <th className="border border-black py-1 px-1 text-center w-[22mm] font-bold">เวลากลับ</th>
              </tr>
            </thead>
            <tbody>
              {data.signInRows.map((row, idx) => (
                <tr key={idx}>
                  <td className="border border-black py-1 px-1 text-center h-[9.5mm] font-gov-it9">
                    {row.name.trim() ? n(idx + 1) : ''}
                  </td>
                  <td className="border border-black py-1 px-2">{n(row.name)}</td>
                  <td className="border border-black py-1 px-2" />
                  <td className="border border-black py-1 px-1 text-center font-gov-it9">{n(row.timeIn)}</td>
                  <td className="border border-black py-1 px-2" />
                  <td className="border border-black py-1 px-1 text-center font-gov-it9">{n(row.timeOut)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  // =========================================================
  // FORM 17: 3.1 แบบสอบถามความพึงพอใจ
  // =========================================================
  if (formId === 'satisfaction-survey') {
    const o1 = data.surveyObj1.trim() || data.obj1.trim();
    const o2 = data.surveyObj2.trim() || data.obj2.trim();
    const o3 = data.surveyObj3.trim() || data.obj3.trim();

    return (
      <div className="gov-a4-sheet flex flex-col justify-between">
        <div>
          <div className="text-center mb-2">
            <AftEmblem sizeMm={25} />
            <div className="font-bold text-[16pt] mt-1">แบบสอบถามความพึงพอใจ</div>
            <div className="text-[15.5pt] font-bold">
              โครงการ <DotFill value={data.projectName} placeholderDots="...................................................." minWidth="68mm" thaiNum={th} />
            </div>
            <div className="border-b-2 border-dashed border-black w-full mt-1.5 mb-2" />
          </div>

          <div className="space-y-1.5 text-[14.5pt] leading-[1.35]">
            <p>
              <span className="font-bold">คำชี้แจง</span> แบบสอบถามนี้มีวัตถุประสงค์ที่จัดเก็บข้อมูลและข้อเสนอแนะในการจัดโครงการเพื่อเป็นข้อมูลพื้นฐานสำหรับนำไปใช้ในการพัฒนาการจัดโครงการครั้งต่อ ๆ ไป
            </p>

            <div>
              <span className="font-bold">ตอนที่ ๑</span> โปรดทำเครื่องหมาย ✓ ลงใน O หรือเติมข้อความในช่องว่างตามความเป็นจริง
              <div className="pl-[10mm] space-y-0.5 mt-0.5">
                <div>
                  <span className="inline-block w-[32mm]">๑. เพศ</span>
                  <CircleOpt label="ชาย" />
                  <CircleOpt label="หญิง" />
                </div>
                <div>
                  <span className="inline-block w-[32mm]">๒. อายุ</span>
                  <CircleOpt label="๑๕ - ๒๐ ปี" />
                  <CircleOpt label="๒๑ - ๒๕ ปี" />
                  <CircleOpt label="๒๖ - ๓๐ ปี" />
                  <CircleOpt label="๓๑ ปีขึ้นไป" />
                </div>
                <div>
                  <span className="inline-block w-[32mm]">๓. ระดับการศึกษา</span>
                  <CircleOpt label="ปวช." />
                  <CircleOpt label="ปวส." />
                  <CircleOpt label="ปริญญาตรี" />
                  <CircleOpt label="ปริญญาโท" />
                  <CircleOpt label="อื่นๆ ..............." />
                </div>
              </div>
            </div>

            <div className="pt-1">
              <span className="font-bold">ตอนที่ ๒</span> โปรดทำเครื่องหมาย ✓ ลงในช่องว่างตามความคิดเห็นท่านมากที่สุด
            </div>

            <table className="w-full border-collapse border border-black text-[13.5pt] leading-[1.28] mt-1">
              <thead>
                <tr className="bg-slate-200">
                  <th rowSpan={2} className="border border-black px-2 py-1 text-center font-bold">
                    รายการประเมิน
                  </th>
                  <th colSpan={5} className="border border-black px-1 py-0.5 text-center font-bold">
                    ระดับความพึงพอใจ
                  </th>
                </tr>
                <tr className="bg-slate-200 text-[12.5pt]">
                  <th className="border border-black px-1 py-0.5 text-center w-[15mm]">มากที่สุด<br />(๕)</th>
                  <th className="border border-black px-1 py-0.5 text-center w-[13mm]">มาก<br />(๔)</th>
                  <th className="border border-black px-1 py-0.5 text-center w-[15mm]">ปานกลาง<br />(๓)</th>
                  <th className="border border-black px-1 py-0.5 text-center w-[13mm]">น้อย<br />(๒)</th>
                  <th className="border border-black px-1 py-0.5 text-center w-[15mm]">น้อยที่สุด<br />(๑)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={6} className="border border-black px-2 py-0.5 font-bold">
                    ด้านการบรรลุตามวัตถุประสงค์
                  </td>
                </tr>
                {[o1, o2, o3].map((txt, idx) => (
                  <tr key={idx}>
                    <td className="border border-black px-2 py-1">
                      {n(idx + 1)}. {txt ? n(txt) : '......................................................................................'}
                    </td>
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                  </tr>
                ))}

                <tr>
                  <td colSpan={6} className="border border-black px-2 py-0.5 font-bold">
                    ด้านการจัดกิจกรรม
                  </td>
                </tr>
                {[data.surveyActivity1, data.surveyActivity2, data.surveyActivity3].map((txt, idx) => (
                  <tr key={idx}>
                    <td className="border border-black px-2 py-1">
                      {n(idx + 1)}. {n(txt)}
                    </td>
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                  </tr>
                ))}

                <tr>
                  <td colSpan={6} className="border border-black px-2 py-0.5 font-bold">
                    ด้านอื่นๆ
                  </td>
                </tr>
                <tr>
                  <td className="border border-black px-2 py-1">
                    ๑. {n(data.surveyOther1)}
                  </td>
                  <td className="border border-black" />
                  <td className="border border-black" />
                  <td className="border border-black" />
                  <td className="border border-black" />
                  <td className="border border-black" />
                </tr>
              </tbody>
            </table>

            <div className="pt-2 space-y-1.5">
              <div>
                <span className="font-bold">ตอนที่ ๓</span> ข้อเสนอแนะ/ความคิดเห็น
              </div>
              <div className="border-b border-dotted border-black h-[6.5mm]" />
              <div className="border-b border-dotted border-black h-[6.5mm]" />
              <div className="border-b border-dotted border-black h-[6.5mm]" />
            </div>
          </div>
        </div>

        <div className="text-center text-[15pt] pt-4">
          *** ขอขอบคุณที่ให้ความร่วมมือในการกรอกแบบสอบถาม ***
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 18: 3.2 รายงานสรุปความพึงพอใจ (3 หน้า)
  // =========================================================
  if (formId === 'satisfaction-summary') {
    const popCount = data.evalPopulation.trim() || data.participantsTargetCount.trim();
    const distCount = data.evalDistributed.trim() || data.participantsActualCount.trim();
    const retCount = data.evalReturned.trim() || data.evalSample.trim();
    const retPct = calcPercent(retCount, distCount);

    // Gender stats
    const maleN = Number(data.evalMaleCount || 0);
    const femaleN = Number(data.evalFemaleCount || 0);
    const genderSum = maleN + femaleN;
    const malePct = genderSum > 0 ? ((maleN / genderSum) * 100).toFixed(2) : '';
    const femalePct = genderSum > 0 ? ((femaleN / genderSum) * 100).toFixed(2) : '';

    // Age stats
    const ageGroups = [
      { label: '๑๕ - ๒๐ ปี', val: Number(data.evalAge15_20 || 0), raw: data.evalAge15_20.trim() },
      { label: '๒๑ - ๒๕ ปี', val: Number(data.evalAge21_25 || 0), raw: data.evalAge21_25.trim() },
      { label: '๒๖ ปีขึ้นไป', val: Number(data.evalAge26Plus || 0), raw: data.evalAge26Plus.trim() },
    ];
    const ageSum = ageGroups.reduce((s, a) => s + a.val, 0);
    const ageWithPct = ageGroups.map((a) => ({
      ...a,
      pct: ageSum > 0 ? ((a.val / ageSum) * 100).toFixed(2) : '',
    }));
    const sortedAges = ageSum > 0 ? [...ageWithPct].sort((a, b) => b.val - a.val) : [];

    // Education stats
    const eduGroups = [
      { label: 'ปวช.', val: Number(data.evalEduVocCert || 0), raw: data.evalEduVocCert.trim() },
      { label: 'ปวส.', val: Number(data.evalEduHighVoc || 0), raw: data.evalEduHighVoc.trim() },
      { label: 'ปริญญาตรี', val: Number(data.evalEduBachelor || 0), raw: data.evalEduBachelor.trim() },
      { label: 'ปริญญาโท', val: Number(data.evalEduMaster || 0), raw: data.evalEduMaster.trim() },
      { label: 'อื่นๆ', val: Number(data.evalEduOther || 0), raw: data.evalEduOther.trim() },
    ];
    const eduSum = eduGroups.reduce((s, e) => s + e.val, 0);
    const eduWithPct = eduGroups.map((e) => ({
      ...e,
      pct: eduSum > 0 ? ((e.val / eduSum) * 100).toFixed(2) : '',
    }));
    const nonZeroEdu = eduSum > 0 ? [...eduWithPct].filter((e) => e.val > 0).sort((a, b) => b.val - a.val) : [];

    // Synced stat items (fill objective labels from proposal/survey if empty)
    const objFallbacks = [
      data.surveyObj1.trim() || data.obj1.trim(),
      data.surveyObj2.trim() || data.obj2.trim(),
      data.surveyObj3.trim() || data.obj3.trim(),
    ];
    const resolvedStatItems = data.evalStatItems.map((it, idx) => {
      const label =
        it.section === 'objective' && !it.label.trim() && objFallbacks[idx]
          ? objFallbacks[idx]
          : it.label;
      const level = it.levelOverride?.trim() || interpretSatisfactionMean(it.mean);
      return { ...it, label, level };
    });

    // Overall stats (fallback to average of items if user didn't override)
    const numericMeans = resolvedStatItems
      .map((i) => Number(i.mean))
      .filter((v) => !isNaN(v) && v > 0);
    const numericSDs = resolvedStatItems
      .map((i) => Number(i.sd))
      .filter((v) => !isNaN(v) && v > 0);
    const computedOverallMean =
      data.evalOverallMean.trim() ||
      (numericMeans.length > 0
        ? (numericMeans.reduce((a, b) => a + b, 0) / numericMeans.length).toFixed(2)
        : '');
    const computedOverallSD =
      data.evalOverallSD.trim() ||
      (numericSDs.length > 0
        ? (numericSDs.reduce((a, b) => a + b, 0) / numericSDs.length).toFixed(2)
        : '');
    const overallLevel = interpretSatisfactionMean(computedOverallMean);

    // Highest & Lowest item for Section 4 analysis
    const validItems = resolvedStatItems
      .filter((i) => !isNaN(Number(i.mean)) && Number(i.mean) > 0 && i.label.trim())
      .sort((a, b) => Number(b.mean) - Number(a.mean));
    const highestItem = validItems[0];
    const lowestItem = validItems.length > 1 ? validItems[validItems.length - 1] : undefined;

    return (
      <>
        {/* Page 1 */}
        <div className="gov-a4-sheet">
          <div className="text-center mb-3">
            <AftEmblem sizeMm={26} />
            <div className="font-bold text-[16pt] mt-1">รายงานสรุปความพึงพอใจ</div>
            <div className="text-[15.5pt] font-bold">
              โครงการ <DotFill value={data.projectName} placeholderDots="............................................................................." minWidth="75mm" thaiNum={th} />
            </div>
            <div className="border-b-2 border-dashed border-black w-full mt-2 mb-3" />
          </div>

          <div className="space-y-3 text-[15pt] leading-[1.38]">
            <div>
              <div className="font-bold">๑. ประชากรและกลุ่มตัวอย่าง</div>
              <div className="pl-[12mm] space-y-0.5">
                <div>- ประชากร</div>
                <div className="pl-[10mm]">
                  ผู้เข้าร่วมโครงการ จำนวน <DotFill value={popCount} placeholderDots="........." minWidth="16mm" thaiNum={th} /> คน
                </div>
                <div>- กลุ่มตัวอย่าง</div>
                <div className="pl-[10mm]">
                  ผู้เข้าร่วมโครงการ จำนวน <DotFill value={data.evalSample || retCount} placeholderDots="........." minWidth="16mm" thaiNum={th} /> คน
                </div>
              </div>
            </div>

            <div>
              <div className="font-bold">๒. การเก็บรวบรวมข้อมูล</div>
              <p className="pl-[10mm] text-justify">
                เป็นแบบสอบถามความพึงพอใจชนิดมาตรประมาณค่า ๕ ระดับ แบ่งเป็น ๓ ตอน ตอนที่ ๑ ข้อมูลทั่วไปของผู้ตอบแบบสอบถาม จำนวน ๓ ข้อ ตอนที่ ๒ ระดับความพึงพอใจที่มีต่อโครงการฯ จำนวน {n(resolvedStatItems.length)} ข้อ และตอนที่ ๓ ข้อเสนอแนะ/ความคิดเห็น จำนวน ๑ ข้อ โดยแจกแบบสอบถามให้ผู้เข้าร่วมโครงการ จำนวน{' '}
                <DotFill value={distCount} placeholderDots="........" minWidth="14mm" thaiNum={th} /> คน เก็บคืนมาได้จำนวน{' '}
                <DotFill value={retCount} placeholderDots="........" minWidth="14mm" thaiNum={th} /> คน คิดเป็นร้อยละ{' '}
                <DotFill value={retPct} placeholderDots=".........." minWidth="16mm" thaiNum={th} />
              </p>
            </div>

            <div>
              <div className="font-bold">๓. วิเคราะห์ผล</div>
              <div className="pl-[10mm] space-y-2">
                <div>
                  <div>๓.๑ การหาค่าเฉลี่ย (<span className="italic">x̄</span>) (บุญชม, ๒๕๔๕ : ๘๐)</div>
                  <div className="flex justify-center items-center py-1 text-[16pt] font-serif">
                    <span className="italic mr-2">X̄</span>
                    <span className="mr-2">=</span>
                    <span className="inline-flex flex-col items-center leading-[1.1]">
                      <span className="border-b border-black px-2 pb-0.5">∑ <span className="italic">X</span></span>
                      <span className="pt-0.5 italic">N</span>
                    </span>
                  </div>
                </div>

                <div>
                  <div>๓.๒ และค่าเบี่ยงเบนมาตรฐาน (S.D.) (บุญชม, ๒๕๔๕ : ๘๐)</div>
                  <div className="flex justify-center items-center py-1 text-[15.5pt] font-serif">
                    <span className="italic mr-2">S.D.</span>
                    <span className="mr-2">=</span>
                    <span className="inline-flex items-stretch">
                      <span className="text-[28pt] leading-none font-light select-none mr-0.5">√</span>
                      <span className="inline-flex flex-col items-center border-t border-black pt-1 px-1.5 leading-[1.15]">
                        <span className="border-b border-black px-1.5 pb-0.5">
                          <span className="italic">N</span> ∑ <span className="italic">X</span><sup>2</sup> − (∑ <span className="italic">X</span>)<sup>2</sup>
                        </span>
                        <span className="pt-0.5">
                          <span className="italic">N</span>(<span className="italic">N</span> − 1)
                        </span>
                      </span>
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-justify">
                    ๓.๓ การแปลความหมายของข้อมูลการประมาณค่า ๕ ระดับ ได้กำหนดเกณฑ์การพิจารณาขอบเขตของคะแนนเพื่อใช้ในการแปลความหมายของค่าเฉลี่ย ดังนี้ (บุญชม, ๒๕๔๕ : ๑๐๓)
                  </div>
                  <div className="pl-[18mm] space-y-0.5 mt-1 text-[14.5pt]">
                    <div>ค่าเฉลี่ย &nbsp; ๔.๕๑ – ๕.๐๐ &nbsp;&nbsp; หมายถึง &nbsp;&nbsp; ระดับความคิดเห็นมากที่สุด</div>
                    <div>ค่าเฉลี่ย &nbsp; ๓.๕๑ – ๔.๕๐ &nbsp;&nbsp; หมายถึง &nbsp;&nbsp; ระดับความคิดเห็นมาก</div>
                    <div>ค่าเฉลี่ย &nbsp; ๒.๕๑ – ๓.๕๐ &nbsp;&nbsp; หมายถึง &nbsp;&nbsp; ระดับความคิดเห็นปานกลาง</div>
                    <div>ค่าเฉลี่ย &nbsp; ๑.๕๑ – ๒.๕๐ &nbsp;&nbsp; หมายถึง &nbsp;&nbsp; ระดับความคิดเห็นน้อย</div>
                    <div>ค่าเฉลี่ย &nbsp; ๑.๐๐ – ๑.๕๐ &nbsp;&nbsp; หมายถึง &nbsp;&nbsp; ระดับความคิดเห็นน้อยที่สุด</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page 2: ตอนที่ ๑ ข้อมูลทั่วไป (ตารางที่ ๑ - ๔) */}
        <div className="gov-a4-sheet">
          <div className="space-y-3 text-[14pt] leading-[1.32]">
            <div className="font-bold text-[15pt]">ตอนที่ ๑ ข้อมูลทั่วไป</div>

            {/* ตารางที่ 1 */}
            <div>
              <div className="font-bold text-center mb-1">
                ตารางที่ ๑ จำนวนและร้อยละของผู้เข้าร่วมโครงการ/กิจกรรมที่ตอบแบบสอบถาม
              </div>
              <table className="w-full border-collapse border border-black text-center">
                <thead>
                  <tr className="bg-slate-200 font-bold">
                    <th className="border border-black py-1 px-2">รายการ</th>
                    <th className="border border-black py-1 px-2 w-[30mm]">จำนวนทั้งหมด</th>
                    <th className="border border-black py-1 px-2 w-[38mm]">จำนวนผู้ตอบแบบสอบถาม</th>
                    <th className="border border-black py-1 px-2 w-[24mm]">ร้อยละ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-black py-1 px-2 text-left">ผู้เข้าร่วมโครงการ/ กิจกรรม</td>
                    <td className="border border-black py-1 px-2 font-gov-it9">{n(distCount)}</td>
                    <td className="border border-black py-1 px-2 font-gov-it9">{n(retCount)}</td>
                    <td className="border border-black py-1 px-2 font-gov-it9">{n(retPct)}</td>
                  </tr>
                </tbody>
              </table>
              <p className="indent-[12mm] mt-1">
                จากตารางที่ ๑ พบว่าจำนวนผู้เข้าร่วมโครงการ/กิจกรรม ทั้งสิ้น จำนวน <DotFill value={distCount} placeholderDots="........." minWidth="14mm" thaiNum={th} /> คน ตอบแบบสอบถามความพึงพอใจ จำนวน <DotFill value={retCount} placeholderDots="........." minWidth="14mm" thaiNum={th} /> คน คิดเป็นร้อยละ <DotFill value={retPct} placeholderDots="........." minWidth="16mm" thaiNum={th} />
              </p>
            </div>

            {/* ตารางที่ 2 */}
            <div>
              <div className="font-bold text-center mb-1">
                ตารางที่ ๒ จำนวนและร้อยละของผู้ตอบแบบสอบถามแบ่งตามเพศผู้เข้าร่วมโครงการ
              </div>
              <table className="w-full border-collapse border border-black text-center">
                <thead>
                  <tr className="bg-slate-200 font-bold">
                    <th className="border border-black py-1 px-2">ประเภท</th>
                    <th className="border border-black py-1 px-2 w-[46mm]">จำนวน</th>
                    <th className="border border-black py-1 px-2 w-[46mm]">ร้อยละ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-black py-0.5 px-2">เพศชาย</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{n(data.evalMaleCount)}</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{n(malePct)}</td>
                  </tr>
                  <tr>
                    <td className="border border-black py-0.5 px-2">เพศหญิง</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{n(data.evalFemaleCount)}</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{n(femalePct)}</td>
                  </tr>
                  <tr className="font-bold">
                    <td className="border border-black py-0.5 px-2">รวม</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{genderSum > 0 ? n(genderSum) : ''}</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">๑๐๐</td>
                  </tr>
                </tbody>
              </table>
              <p className="indent-[12mm] mt-1">
                จากตารางที่ ๒ พบว่าจำนวนผู้เข้าร่วมโครงการ เพศชาย ที่ตอบแบบสอบถาม จำนวน <DotFill value={data.evalMaleCount} placeholderDots="........" minWidth="12mm" thaiNum={th} /> คน คิดเป็นร้อยละ <DotFill value={malePct} placeholderDots="........." minWidth="14mm" thaiNum={th} /> และผู้เข้าร่วมโครงการ เพศหญิง ที่ตอบแบบสอบถาม จำนวน <DotFill value={data.evalFemaleCount} placeholderDots="........." minWidth="12mm" thaiNum={th} /> คน คิดเป็นร้อยละ <DotFill value={femalePct} placeholderDots="........." minWidth="14mm" thaiNum={th} />
              </p>
            </div>

            {/* ตารางที่ 3 */}
            <div>
              <div className="font-bold text-center mb-1">
                ตารางที่ ๓ แสดงจำนวนและร้อยละของผู้ตอบแบบสอบถามแบ่งตามอายุ
              </div>
              <table className="w-full border-collapse border border-black text-center">
                <thead>
                  <tr className="bg-slate-200 font-bold">
                    <th className="border border-black py-1 px-2">อายุ</th>
                    <th className="border border-black py-1 px-2 w-[46mm]">จำนวน</th>
                    <th className="border border-black py-1 px-2 w-[46mm]">ร้อยละ</th>
                  </tr>
                </thead>
                <tbody>
                  {ageWithPct.map((a) => (
                    <tr key={a.label}>
                      <td className="border border-black py-0.5 px-2">{a.label}</td>
                      <td className="border border-black py-0.5 px-2 font-gov-it9">{n(a.raw)}</td>
                      <td className="border border-black py-0.5 px-2 font-gov-it9">{n(a.pct)}</td>
                    </tr>
                  ))}
                  <tr className="font-bold">
                    <td className="border border-black py-0.5 px-2">รวม</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{ageSum > 0 ? n(ageSum) : ''}</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">๑๐๐</td>
                  </tr>
                </tbody>
              </table>
              <p className="indent-[12mm] mt-1">
                จากตารางที่ ๓ พบว่า ผู้เข้าร่วมโครงการที่ตอบแบบสอบถามมากที่สุดมีอายุระหว่าง{' '}
                <DotFill value={sortedAges[0]?.label} placeholderDots="๒๑ – ๒๕ ปี" minWidth="24mm" thaiNum={th} />{' '}
                จำนวน <DotFill value={sortedAges[0]?.raw} placeholderDots="........." minWidth="12mm" thaiNum={th} /> คน คิดเป็นร้อยละ{' '}
                <DotFill value={sortedAges[0]?.pct} placeholderDots="........." minWidth="14mm" thaiNum={th} />{' '}
                และน้อยที่สุดมีอายุระหว่าง{' '}
                <DotFill value={sortedAges[sortedAges.length - 1]?.label} placeholderDots="๑๕ - ๒๐ ปี" minWidth="24mm" thaiNum={th} />{' '}
                จำนวน <DotFill value={sortedAges[sortedAges.length - 1]?.raw} placeholderDots="........." minWidth="12mm" thaiNum={th} /> คน คิดเป็นร้อยละ{' '}
                <DotFill value={sortedAges[sortedAges.length - 1]?.pct} placeholderDots="........." minWidth="14mm" thaiNum={th} />
              </p>
            </div>

            {/* ตารางที่ 4 */}
            <div>
              <div className="font-bold text-center mb-1">
                ตารางที่ ๔ แสดงจำนวนและร้อยละของผู้ตอบแบบสอบถามแบ่งตามระดับการศึกษา
              </div>
              <table className="w-full border-collapse border border-black text-center">
                <thead>
                  <tr className="bg-slate-200 font-bold">
                    <th className="border border-black py-1 px-2">ระดับการศึกษา</th>
                    <th className="border border-black py-1 px-2 w-[46mm]">จำนวน</th>
                    <th className="border border-black py-1 px-2 w-[46mm]">ร้อยละ</th>
                  </tr>
                </thead>
                <tbody>
                  {eduWithPct.map((e) => (
                    <tr key={e.label}>
                      <td className="border border-black py-0.5 px-2">{e.label}</td>
                      <td className="border border-black py-0.5 px-2 font-gov-it9">{n(e.raw)}</td>
                      <td className="border border-black py-0.5 px-2 font-gov-it9">{n(e.pct)}</td>
                    </tr>
                  ))}
                  <tr className="font-bold">
                    <td className="border border-black py-0.5 px-2">รวม</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{eduSum > 0 ? n(eduSum) : ''}</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">๑๐๐</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Page 3: ตารางที่ ๕ - ๖ และสรุปผล */}
        <div className="gov-a4-sheet">
          <div className="space-y-3 text-[14pt] leading-[1.32]">
            <p className="indent-[12mm]">
              จากตารางที่ ๔ พบว่า จำนวนผู้เข้าร่วมโครงการที่ตอบแบบสอบถาม มากที่สุด มีระดับการศึกษาอยู่ในระดับ{' '}
              <DotFill value={nonZeroEdu[0]?.label} placeholderDots="ปวส." minWidth="18mm" thaiNum={th} />{' '}
              จำนวน <DotFill value={nonZeroEdu[0]?.raw} placeholderDots="........." minWidth="12mm" thaiNum={th} /> คน คิดเป็นร้อยละ{' '}
              <DotFill value={nonZeroEdu[0]?.pct} placeholderDots="........." minWidth="14mm" thaiNum={th} />{' '}
              และน้อยที่สุด มีระดับการศึกษาอยู่ในระดับ{' '}
              <DotFill value={nonZeroEdu[nonZeroEdu.length - 1]?.label} placeholderDots="ปวช." minWidth="18mm" thaiNum={th} />{' '}
              จำนวน <DotFill value={nonZeroEdu[nonZeroEdu.length - 1]?.raw} placeholderDots="........." minWidth="12mm" thaiNum={th} /> คน คิดเป็นร้อยละ{' '}
              <DotFill value={nonZeroEdu[nonZeroEdu.length - 1]?.pct} placeholderDots="........." minWidth="14mm" thaiNum={th} />
            </p>

            {/* ตารางที่ 5 */}
            <div>
              <div className="font-bold text-center mb-1">
                ตารางที่ ๕ ตารางแสดงผลการวิเคราะห์ภาพรวมของแบบสอบถามที่ใช้เกณฑ์ประมาณค่า ๕ ระดับ
              </div>
              <table className="w-[82mm] mx-auto border-collapse border border-black text-center">
                <thead>
                  <tr className="bg-slate-200 font-bold">
                    <th className="border border-black py-0.5 px-2">ผลการวิเคราะห์</th>
                    <th className="border border-black py-0.5 px-2 w-[34mm]">ภาพรวม</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-black py-0.5 px-2">คะแนนรวม</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{n(data.evalOverallScoreSum)}</td>
                  </tr>
                  <tr>
                    <td className="border border-black py-0.5 px-2">ค่าเฉลี่ย</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{n(computedOverallMean)}</td>
                  </tr>
                  <tr>
                    <td className="border border-black py-0.5 px-2">ส่วนเบี่ยงเบนมาตรฐาน</td>
                    <td className="border border-black py-0.5 px-2 font-gov-it9">{n(computedOverallSD)}</td>
                  </tr>
                  <tr>
                    <td className="border border-black py-0.5 px-2">แปลผล</td>
                    <td className="border border-black py-0.5 px-2">{overallLevel}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* ตารางที่ 6 */}
            <div>
              <div className="font-bold text-center mb-1">
                ตารางที่ ๖ ตารางแสดงค่าเฉลี่ย และส่วนเบี่ยงเบนมาตรฐานเกี่ยวกับความคิดเห็นของผู้เข้าร่วมโครงการจำแนกรายข้อ
              </div>
              <table className="w-full border-collapse border border-black text-[13pt]">
                <thead>
                  <tr className="bg-slate-200 font-bold text-center">
                    <th className="border border-black py-0.5 px-1 w-[12mm]">ลำดับ</th>
                    <th className="border border-black py-0.5 px-2">รายการ</th>
                    <th className="border border-black py-0.5 px-1 w-[16mm] italic">X̄</th>
                    <th className="border border-black py-0.5 px-1 w-[16mm]">S.D.</th>
                    <th className="border border-black py-0.5 px-1 w-[24mm]">แปลผล</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={2} className="border border-black px-2 py-0.5 font-bold">ด้านการบรรลุตามวัตถุประสงค์</td>
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                  </tr>
                  {resolvedStatItems.filter((i) => i.section === 'objective').map((it) => (
                    <tr key={it.id}>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.no)}.</td>
                      <td className="border border-black px-2 py-0.5">
                        {it.label.trim() ? n(it.label) : '....................................................................................'}
                      </td>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.mean)}</td>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.sd)}</td>
                      <td className="border border-black px-1 py-0.5 text-center">{it.level}</td>
                    </tr>
                  ))}

                  <tr>
                    <td colSpan={2} className="border border-black px-2 py-0.5 font-bold">ด้านการจัดกิจกรรม</td>
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                  </tr>
                  {resolvedStatItems.filter((i) => i.section === 'activity').map((it) => (
                    <tr key={it.id}>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.no)}.</td>
                      <td className="border border-black px-2 py-0.5">{n(it.label)}</td>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.mean)}</td>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.sd)}</td>
                      <td className="border border-black px-1 py-0.5 text-center">{it.level}</td>
                    </tr>
                  ))}

                  <tr>
                    <td colSpan={2} className="border border-black px-2 py-0.5 font-bold">ด้านอื่นๆ</td>
                    <td className="border border-black" />
                    <td className="border border-black" />
                    <td className="border border-black" />
                  </tr>
                  {resolvedStatItems.filter((i) => i.section === 'other').map((it) => (
                    <tr key={it.id}>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.no)}.</td>
                      <td className="border border-black px-2 py-0.5">{n(it.label)}</td>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.mean)}</td>
                      <td className="border border-black px-1 py-0.5 text-center font-gov-it9">{n(it.sd)}</td>
                      <td className="border border-black px-1 py-0.5 text-center">{it.level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 4. ผลการวิเคราะห์ข้อมูล */}
            <div>
              <div className="font-bold">๔. ผลการวิเคราะห์ข้อมูล</div>
              {data.evalAnalysisSummaryText.trim() ? (
                <div className="pl-[10mm] whitespace-pre-line text-justify">
                  {n(data.evalAnalysisSummaryText)}
                </div>
              ) : (
                <div className="pl-[10mm] space-y-1 text-justify">
                  <p className="indent-[10mm]">
                    การดำเนินงานโครงการ <DotFill value={data.projectName} placeholderDots="..................................................." minWidth="50mm" thaiNum={th} />{' '}
                    มีผู้ที่เข้าร่วมโครงการทั้งสิ้น <DotFill value={distCount} placeholderDots="........." minWidth="12mm" thaiNum={th} /> คน กลุ่มตัวอย่างในการตอบแบบสอบถาม จำนวน{' '}
                    <DotFill value={retCount} placeholderDots="........." minWidth="12mm" thaiNum={th} /> คน คิดเป็นร้อยละ{' '}
                    <DotFill value={retPct} placeholderDots="........." minWidth="14mm" thaiNum={th} />
                  </p>
                  <p className="indent-[10mm]">
                    จากตารางแสดงผลการวิเคราะห์ภาพรวมของแบบสอบถามที่ใช้มาตรประมาณค่า ๕ ระดับ เกี่ยวกับความพึงพอใจของผู้เข้าร่วมโครงการฯ มีค่าเฉลี่ย (<span className="italic">x̄</span>) ={' '}
                    <DotFill value={computedOverallMean} placeholderDots="......." minWidth="12mm" thaiNum={th} />{' '}
                    ส่วนเบี่ยงเบนมาตรฐาน (S.D.) = <DotFill value={computedOverallSD} placeholderDots="......." minWidth="12mm" thaiNum={th} />{' '}
                    อยู่ในระดับ <DotFill value={overallLevel} placeholderDots="............" minWidth="16mm" thaiNum={th} />{' '}
                    {highestItem ? (
                      <>
                        โดยข้อที่มีค่าเฉลี่ยสูงสุดได้แก่ {n(highestItem.label)} มีค่าเฉลี่ย (<span className="italic">x̄</span>) = {n(highestItem.mean)} ส่วนเบี่ยงเบนมาตรฐาน (S.D.) = {n(highestItem.sd)} อยู่ในระดับ{highestItem.level}{' '}
                      </>
                    ) : null}
                    {lowestItem ? (
                      <>
                        ส่วนข้อที่มีค่าเฉลี่ยต่ำสุด ได้แก่ {n(lowestItem.label)} มีค่าเฉลี่ย (<span className="italic">x̄</span>) = {n(lowestItem.mean)} ส่วนเบี่ยงเบนมาตรฐาน (S.D.) = {n(lowestItem.sd)} อยู่ในระดับ{lowestItem.level}
                      </>
                    ) : null}
                  </p>
                </div>
              )}
            </div>

            {/* 5. ข้อเสนอแนะในการดำเนินงาน ครั้งต่อไป */}
            <div>
              <div className="font-bold">๕. ข้อเสนอแนะในการดำเนินงาน ครั้งต่อไป</div>
              <div className="pl-[10mm]">
                {data.evalNextSuggestion.trim() ? (
                  <span className="whitespace-pre-line">{n(data.evalNextSuggestion)}</span>
                ) : (
                  '.......................................................................'
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // =========================================================
  // FORM 19: 4.1 บันทึกข้อความ ขอรายงานผลการดำเนินงานโครงการกิจกรรม
  // =========================================================
  if (formId === 'memo-project-report') {
    const goalDisplay =
      data.projReportGoalText.trim() ||
      (data.goal1Checked
        ? 'เป้าหมายที่ ๑ พัฒนาคนดี และมีความสุข'
        : data.goal2Checked
        ? 'เป้าหมายที่ ๒ พัฒนาคนเก่ง และมีความสุข'
        : '');
    const planDisplay =
      data.projReportPlanText.trim() ||
      data.goal1Plan.trim() ||
      data.goal2Plan.trim();
    const evalSummaryDisplay =
      data.projReportEvalSummary.trim() ||
      (data.evalOverallMean.trim()
        ? `ความพึงพอใจภาพรวม ค่าเฉลี่ย ${data.evalOverallMean} อยู่ในระดับ${interpretSatisfactionMean(data.evalOverallMean)}`
        : '');

    return (
      <div className="gov-a4-sheet">
        <MemoHeader
          departmentText={`ชมรมวิชาชีพ ${data.clubName.trim() || '..............................'} ${data.collegeName}`}
          docNo={data.projReportDocNo}
          docDate={data.projReportDocDate}
          subject="ขอรายงานผลการดำเนินงานโครงการกิจกรรม"
          recipient={`ผู้อำนวยการ${data.collegeName}`}
          thaiNum={th}
        />

        <div className="space-y-1.5 text-[15pt] leading-[1.3] text-justify">
          <p className="indent-[22mm]">
            ด้วยคณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="........................................." minWidth="42mm" thaiNum={th} />{' '}
            {n(data.collegeName)} มีความประสงค์จะดำเนินการจัดโครงการ{' '}
            <DotFill value={data.projectName} placeholderDots=".............................................................." minWidth="58mm" thaiNum={th} />{' '}
            ในวัน<DotFill value={data.projectDayOfWeek} placeholderDots="......" minWidth="12mm" thaiNum={th} />ที่{' '}
            <DotFill value={data.projectDayNum ? `${data.projectDayNum} ${data.projectMonth}` : ''} placeholderDots="............................" minWidth="28mm" thaiNum={th} />{' '}
            <span className="font-gov-it9">{n(data.projectYear || '2569')}</span> ณ{' '}
            <DotFill value={data.projectLocation} placeholderDots="............................................" minWidth="46mm" thaiNum={th} />{' '}
            {n(data.collegeName)} ไปแล้วนั้น
          </p>

          <p className="indent-[22mm]">
            บัดนี้ การดำเนินงานตามโครงการดังกล่าวได้เสร็จสิ้นเรียบร้อยแล้ว ชมรมวิชาชีพ{' '}
            <DotFill value={data.clubName} placeholderDots="........................" minWidth="36mm" thaiNum={th} />{' '}
            {n(data.collegeName)} จึงขอรายงานผลการดำเนินงานโครงการดังกล่าว โดยมีรายละเอียด และเอกสารแนบท้ายนี้
          </p>

          <div className="pl-[22mm] space-y-0.5">
            <div>๑. ชื่อโครงการ <DotFill value={data.projectName} placeholderDots="........................................................................................." minWidth="88mm" thaiNum={th} /></div>
            <div>๒. โครงการตามเป้าหมาย <DotFill value={goalDisplay} placeholderDots=".........................................................................." minWidth="76mm" thaiNum={th} /></div>
            <div className="pl-[6mm]">แผนการจัดกิจกรรม <DotFill value={planDisplay} placeholderDots=".............................................................................." minWidth="76mm" thaiNum={th} /></div>
            <div>๓. ระยะเวลาดำเนินการ <DotFill value={data.durationText} placeholderDots="................................................................................" minWidth="80mm" thaiNum={th} /></div>
            <div>๔. สถานที่ดำเนินการ <DotFill value={data.projectLocation} placeholderDots="...................................................................................." minWidth="82mm" thaiNum={th} /></div>
            <div>๕. งบประมาณ <DotFill value={data.projectBudget ? `${formatNumberWithCommas(data.projectBudget)} บาท` : ''} placeholderDots="............................................................................................" minWidth="90mm" thaiNum={th} /></div>
            <div>๖. จำนวนสมาชิกที่เข้าร่วมกิจกรรม <DotFill value={data.participantsActualCount ? `${data.participantsActualCount} คน` : ''} placeholderDots="..................................................................." minWidth="68mm" thaiNum={th} /></div>
            <div>๗. ผลการประเมินโครงการ <DotFill value={evalSummaryDisplay} placeholderDots="..............................................................................." minWidth="76mm" thaiNum={th} /></div>
            <div>๘. ข้อเสนอแนะการดำเนินงาน <DotFill value={data.projReportSuggestion || data.evalNextSuggestion} placeholderDots="........................................................................." minWidth="72mm" thaiNum={th} /></div>
          </div>

          <p className="indent-[22mm] pt-0.5">จึงเรียนมาเพื่อโปรดทราบ</p>
        </div>

        <div className="mt-3 space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              prefix="ลงชื่อ"
              name={data.clubPresidentName}
              titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '..........................'}`]}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="ลงชื่อ"
              name={data.clubAdvisorName}
              titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '......................'}`]}
              thaiNum={th}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              prefix="ลงชื่อ"
              name={data.headActivityName}
              titles={[data.headActivityTitle]}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="ลงชื่อ"
              name={data.deputyOrgName}
              titles={[data.deputyOrgTitle1, data.deputyOrgTitle2, data.deputyOrgTitle3]}
              thaiNum={th}
            />
          </div>

          <div className="pt-1 flex justify-center">
            <SignatureBlock
              name={data.directorName}
              titles={directorTitles}
              thaiNum={th}
            />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 20: 4.1 แบบรายงานผลการปฏิบัติงาน (2 หน้า)
  // =========================================================
  if (formId === 'work-result-report') {
    const targetN = data.participantsTargetCount.trim();
    const actualN = data.participantsActualCount.trim();
    const actualPct = data.participantsActualPercent.trim() || calcPercent(actualN, targetN);
    const qualRes =
      data.workQualResult.trim() ||
      (data.evalOverallMean.trim()
        ? `ผู้เข้าร่วมโครงการมีความพึงพอใจอยู่ในระดับ${interpretSatisfactionMean(data.evalOverallMean)} (ค่าเฉลี่ย ${data.evalOverallMean})`
        : '');

    const b1 = data.workBenefit1.trim() || data.outcome1.trim();
    const b2 = data.workBenefit2.trim() || data.outcome2.trim();
    const b3 = data.workBenefit3.trim() || data.outcome3.trim();

    const retEvalCount = data.evalReturned.trim() || data.evalSample.trim();
    const overallMean = data.evalOverallMean.trim();
    const overallSD = data.evalOverallSD.trim();
    const overallLevel = interpretSatisfactionMean(overallMean);

    return (
      <>
        {/* Page 1 */}
        <div className="gov-a4-sheet">
          <div className="text-center mb-3">
            <AftEmblem sizeMm={26} />
            <div className="font-bold text-[16pt] mt-1">แบบรายงานผลการปฏิบัติงาน</div>
            <div className="font-bold text-[15.5pt]">
              องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย {n(data.collegeName)}
            </div>
            <div className="tracking-tight leading-none my-1">
              ...........................................................................
            </div>
          </div>

          <div className="space-y-2 text-[15pt] leading-[1.35]">
            <div>
              <span className="font-bold">๑. ชื่อโครงการ</span>{' '}
              <DotFill value={data.projectName} placeholderDots="............................................................................................" minWidth="105mm" thaiNum={th} />
            </div>

            <div>
              <span className="font-bold">๒. ผู้รับผิดชอบโครงการ</span>{' '}
              ชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="....................................." minWidth="44mm" thaiNum={th} />{' '}
              {n(data.collegeName)}
            </div>

            <div>
              <div className="font-bold">๓. หลักการและเหตุผล</div>
              {data.rationale.trim() ? (
                <div className="pl-[10mm] text-justify whitespace-pre-line min-h-[24mm]">
                  {n(data.rationale)}
                </div>
              ) : (
                <div className="pl-[10mm] space-y-1">
                  <div>.....................................................................................................................................................</div>
                  <div>.....................................................................................................................................................</div>
                  <div>.....................................................................................................................................................</div>
                </div>
              )}
            </div>

            <div>
              <div className="font-bold">๔. วัตถุประสงค์ของโครงการ</div>
              <div className="pl-[10mm] space-y-0.5">
                <div>๔.๑ <DotFill value={data.obj1} placeholderDots="........................................................................................................" minWidth="112mm" thaiNum={th} /></div>
                <div>๔.๒ <DotFill value={data.obj2} placeholderDots="........................................................................................................" minWidth="112mm" thaiNum={th} /></div>
                <div>๔.๓ <DotFill value={data.obj3} placeholderDots="........................................................................................................" minWidth="112mm" thaiNum={th} /></div>
              </div>
            </div>

            <div>
              <div className="font-bold">๕. เป้าหมาย</div>
              <div className="pl-[10mm] space-y-0.5">
                <div className="font-bold">๕.๑ เชิงปริมาณ</div>
                <div className="pl-[8mm]">- <DotFill value={data.quantTarget} placeholderDots="...................................................................................................." minWidth="105mm" thaiNum={th} /></div>
                <div className="font-bold">๕.๒ เชิงคุณภาพ</div>
                <div className="pl-[8mm]">- <DotFill value={data.qualTarget} placeholderDots="...................................................................................................." minWidth="105mm" thaiNum={th} /></div>
              </div>
            </div>

            <div>
              <div className="font-bold">๖. ระยะเวลาดำเนินการ</div>
              <div className="pl-[10mm]">
                <DotFill value={data.durationText} placeholderDots="............................................." minWidth="68mm" thaiNum={th} />
              </div>
            </div>

            <div>
              <div className="font-bold">๗. ผลการดำเนินงาน</div>
              <div className="pl-[10mm] space-y-0.5">
                <div className="font-bold">๗.๑ เชิงปริมาณ (จำนวนผู้เข้าร่วมกิจกรรม)</div>
                <div className="pl-[8mm] space-y-0.5 max-w-[110mm]">
                  <div className="flex justify-between">
                    <span>- เป้าหมาย</span>
                    <span>จำนวน <DotFill value={targetN} placeholderDots=".........." minWidth="14mm" thaiNum={th} /> คน</span>
                  </div>
                  <div className="flex justify-between">
                    <span>- เข้าร่วมกิจกรรม</span>
                    <span>จำนวน <DotFill value={actualN} placeholderDots=".........." minWidth="14mm" thaiNum={th} /> คน</span>
                  </div>
                  <div className="flex justify-between">
                    <span>- คิดเป็นร้อยละ</span>
                    <span><DotFill value={actualPct} placeholderDots=".........." minWidth="16mm" thaiNum={th} /></span>
                  </div>
                </div>
                <div className="font-bold">๗.๒ เชิงคุณภาพ (แบบสอบถามความพึงพอใจ)</div>
                <div className="pl-[8mm]">
                  - <DotFill value={qualRes} placeholderDots=".................................................................................." minWidth="98mm" thaiNum={th} />
                </div>
              </div>
            </div>

            <div>
              <span className="font-bold">๘. งบประมาณ</span>{' '}
              <DotFill
                value={data.projectBudget ? `${formatNumberWithCommas(data.projectBudget)} บาท` : ''}
                placeholderDots="............................................."
                minWidth="58mm"
                thaiNum={th}
              />
            </div>
          </div>
        </div>

        {/* Page 2 */}
        <div className="gov-a4-sheet">
          <div className="space-y-3 text-[15pt] leading-[1.35]">
            <div>
              <div className="font-bold">๙. ประโยชน์ที่ได้รับ</div>
              <div className="pl-[10mm] space-y-0.5">
                <div>๙.๑ <DotFill value={b1} placeholderDots="........................................................................................................" minWidth="112mm" thaiNum={th} /></div>
                <div>๙.๒ <DotFill value={b2} placeholderDots="........................................................................................................" minWidth="112mm" thaiNum={th} /></div>
                <div>๙.๓ <DotFill value={b3} placeholderDots="........................................................................................................" minWidth="112mm" thaiNum={th} /></div>
              </div>
            </div>

            <div>
              <div className="font-bold">๑๐. การประเมินผลโครงการ</div>
              <div className="pl-[12mm] space-y-1">
                <div><CheckboxMark checked={!data.workHasEval} />ไม่มีการติดตามและประเมินผล</div>
                <div><CheckboxMark checked={data.workHasEval} />มีการติดตามและประเมินผล</div>
                <div className="pl-[6mm]">
                  ผลการวิเคราะห์ภาพรวมของแบบสอบถามที่ใช้เกณฑ์ค่าคะแนน ๕ ระดับ
                </div>
                <div className="pl-[16mm]">
                  ผู้ตอบแบบสอบถาม จำนวน <DotFill value={retEvalCount} placeholderDots="........." minWidth="14mm" thaiNum={th} /> คน
                </div>

                <div className="pt-1">
                  <table className="w-[82mm] mx-auto border-collapse border border-black text-center text-[14pt]">
                    <thead>
                      <tr className="bg-slate-200 font-bold">
                        <th className="border border-black py-0.5 px-2">ผลการวิเคราะห์</th>
                        <th className="border border-black py-0.5 px-2 w-[34mm]">ภาพรวม</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black py-0.5 px-2">ค่าเฉลี่ย</td>
                        <td className="border border-black py-0.5 px-2 font-gov-it9">{n(overallMean)}</td>
                      </tr>
                      <tr>
                        <td className="border border-black py-0.5 px-2">ส่วนเบี่ยงเบนมาตรฐาน</td>
                        <td className="border border-black py-0.5 px-2 font-gov-it9">{n(overallSD)}</td>
                      </tr>
                      <tr>
                        <td className="border border-black py-0.5 px-2">แปลผล</td>
                        <td className="border border-black py-0.5 px-2">{overallLevel}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div>
              <div className="font-bold">๑๑. ปัญหา / อุปสรรค</div>
              <div className="pl-[10mm]">- {n(data.workProblems || 'ไม่มี')}</div>
            </div>

            <div>
              <div className="font-bold">๑๒. ข้อเสนอแนะ</div>
              <div className="pl-[10mm]">
                - {data.workSuggestions.trim() ? n(data.workSuggestions) : '...................................................................................................'}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.clubPresidentName}
                titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '..........................'}`]}
                thaiNum={th}
              />
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.clubAdvisorName}
                titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '......................'}`]}
                thaiNum={th}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.headActivityName}
                titles={[data.headActivityTitle]}
                thaiNum={th}
              />
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.deputyOrgName}
                titles={[data.deputyOrgTitle1, data.deputyOrgTitle2, data.deputyOrgTitle3]}
                thaiNum={th}
              />
            </div>

            <div className="pt-1 flex justify-center">
              <SignatureBlock
                name={data.directorName}
                titles={directorTitles}
                thaiNum={th}
              />
            </div>
          </div>
        </div>
      </>
    );
  }

  // =========================================================
  // FORM 21: ปก / ใบคั่นแบ่งหมวดเอกสารโครงการ (PDCA 15 หน้า)
  // =========================================================
  const filter = data.pdcaDividerFilter || 'all';
  const showP1 = filter === 'all' || filter === 'p1';
  const showP2 = filter === 'all' || filter === 'p2';
  const showP3 = filter === 'all' || filter === 'p3';
  const showP4 = filter === 'all' || filter === 'p4';

  const CoverSheet: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
    <div className="gov-a4-sheet flex flex-col">
      <div className="text-center mt-6 mb-6">
        <AftEmblem sizeMm={36} />
        <div className="text-[22pt] font-bold mt-4">{title}</div>
      </div>
      <div className="pl-[10mm] space-y-2 text-[20pt] leading-[1.6]">
        {items.map((it) => (
          <div key={it}>{it}</div>
        ))}
      </div>
    </div>
  );

  const SubDividerSheet: React.FC<{ label: string }> = ({ label }) => (
    <div className="gov-a4-sheet flex items-center justify-center">
      <div className="text-[24pt] font-bold text-center">{label}</div>
    </div>
  );

  return (
    <>
      {showP1 && (
        <>
          <CoverSheet
            title="๑. การวางแผนงาน"
            items={[
              '๑.๑ แผนงานโครงการ',
              '๑.๒ คำสั่งมอบหมายหน้าที่',
              '๑.๓ การประชุมคณะกรรมการดำเนินงานตามโครงการ',
            ]}
          />
          <SubDividerSheet label="๑.๑ แผนงานโครงการ" />
          <SubDividerSheet label="๑.๒ คำสั่งมอบหมายหน้าที่" />
          <SubDividerSheet label="๑.๓ การประชุมคณะกรรมการดำเนินงานตามโครงการ" />
        </>
      )}

      {showP2 && (
        <>
          <CoverSheet
            title="๒. การดำเนินงาน"
            items={[
              '๒.๑ การประชาสัมพันธ์',
              '๒.๒ กำหนดการจัดกิจกรรม',
              '๒.๓ การจัดกิจกรรม',
              '๒.๔ สมาชิกที่เข้าร่วมกิจกรรม',
              '๒.๕ งบประมาณ',
            ]}
          />
          <SubDividerSheet label="๒.๑ การประชาสัมพันธ์" />
          <SubDividerSheet label="๒.๒ กำหนดการจัดกิจกรรม" />
          <SubDividerSheet label="๒.๓ การจัดกิจกรรม" />
          <SubDividerSheet label="๒.๔ สมาชิกที่เข้าร่วมกิจกรรม" />
          <SubDividerSheet label="๒.๕ งบประมาณ" />
        </>
      )}

      {showP3 && (
        <>
          <CoverSheet
            title="๓. การประเมินผล"
            items={[
              '๓.๑ เครื่องมือประเมิน',
              '๓.๒ การเก็บรวบรวมและวิเคราะห์ข้อมูล',
            ]}
          />
          <SubDividerSheet label="๓.๑ เครื่องมือประเมิน" />
          <SubDividerSheet label="๓.๒ การเก็บรวบรวมและวิเคราะห์ข้อมูล" />
        </>
      )}

      {showP4 && (
        <>
          <CoverSheet
            title="๔. การรายงานผล"
            items={['๔.๑ การรายงานผลการจัดกิจกรรม']}
          />
          <SubDividerSheet label="๔.๑ การรายงานผลการจัดกิจกรรม" />
        </>
      )}
    </>
  );
};
