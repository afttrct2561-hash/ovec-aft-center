import React from 'react';
import { OfficialFormId, OfficialFormsState } from '../../types/forms';
import { formatNumberWithCommas, toThaiDigits } from '../../utils/thaiFormat';
import {
  AftEmblem,
  CheckboxMark,
  DotFill,
  MemoHeader,
  SignatureBlock,
} from './FormPrintPrimitives';
import { OfficialFormPagesPart2 } from './OfficialFormPagesPart2';

interface OfficialFormPagesProps {
  formId: OfficialFormId;
  data: OfficialFormsState;
}

const MONTHS_TH = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
];

export const OfficialFormPages: React.FC<OfficialFormPagesProps> = ({ formId, data }) => {
  const th = data.useThaiNumerals;
  const n = (val: string | number | undefined | null) => toThaiDigits(val, th);
  const clubLabel = data.clubName.trim() || '........................';
  const clubDisplay = data.clubName.trim() ? data.clubName.trim() : '........................................';

  // Common 4-line Director block
  const directorTitles = [
    data.directorTitle1,
    data.directorTitle2,
    data.directorTitle3,
    data.directorTitle4,
  ].filter(Boolean);

  // =========================================================
  // FORM 1: บันทึกข้อความ ขออนุมัติแผนการดำเนินงาน อวท.
  // =========================================================
  if (formId === 'memo-plan') {
    return (
      <div className="gov-a4-sheet">
        <MemoHeader
          departmentText={`ชมรมวิชาชีพ ${data.clubName.trim() || '..............................'} ${data.collegeName}`}
          docNo={data.planDocNo}
          docDate={data.planDocDate}
          subject="ขออนุมัติแผนการดำเนินงานองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย"
          recipient={`ผู้อำนวยการ${data.collegeName}`}
          thaiNum={th}
        />

        <div className="space-y-2.5 text-[15.5pt] leading-[1.36] text-justify">
          <p className="indent-[22mm]">
            ด้วยชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="......................." minWidth="42mm" thaiNum={th} />{' '}
            {n(data.collegeName)} ได้รับมอบหมายให้ดำเนินกิจกรรมเพื่อพัฒนาให้เป็นคนเก่ง คนดี และมีความสุข ประจำภาคเรียนที่{' '}
            <span className="font-gov-it9">{n(data.planSemester || '1')}</span> ปีการศึกษา{' '}
            <span className="font-gov-it9">{n(data.planAcademicYear || '2569')}</span> นั้น ชมรมวิชาชีพ{' '}
            <DotFill value={data.clubName} placeholderDots="......................." minWidth="38mm" thaiNum={th} />{' '}
            จึงขออนุมัติแผนการดำเนินงานกิจกรรม ประจำภาคเรียนที่{' '}
            <span className="font-gov-it9">{n(data.planSemester || '1')}</span> ปีการศึกษา{' '}
            <span className="font-gov-it9">{n(data.planAcademicYear || '2569')}</span> ดังนี้
          </p>

          <p className="indent-[22mm]">
            ชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="............................." minWidth="42mm" thaiNum={th} />{' '}
            มีสมาชิกจำนวนทั้งสิ้น <DotFill value={data.planMemberCount} placeholderDots="..............." minWidth="18mm" thaiNum={th} /> คน
            ได้รับเงินจัดสรรจากวิทยาลัยฯ รวมเป็นเงินทั้งสิ้น{' '}
            <DotFill
              value={data.planAllocatedBudget ? formatNumberWithCommas(data.planAllocatedBudget) : ''}
              placeholderDots="................"
              minWidth="22mm"
              thaiNum={th}
            />{' '}
            บาท มีโครงการตามแผนการดำเนินงาน จำนวน{' '}
            <DotFill value={data.planProjectCount} placeholderDots="........" minWidth="14mm" thaiNum={th} /> โครงการ
            จำนวนเงินที่เสนอขออนุมัติรวมทั้งสิ้น{' '}
            <DotFill
              value={data.planTotalBudget ? formatNumberWithCommas(data.planTotalBudget) : ''}
              placeholderDots="................"
              minWidth="22mm"
              thaiNum={th}
            />{' '}
            บาท (<DotFill value={data.planTotalBudgetText} placeholderDots="........................................." minWidth="45mm" thaiNum={th} />บาทถ้วน)
            รายละเอียดดังแนบ
          </p>

          <p className="indent-[22mm]">จึงเรียนมาเพื่อโปรดพิจารณาอนุมัติ</p>
        </div>

        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              name={data.clubPresidentName}
              titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '....................'}`]}
              thaiNum={th}
            />
            <SignatureBlock
              name={data.clubAdvisorName}
              titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '..........................'}`]}
              thaiNum={th}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              name={data.departmentHeadName}
              titles={[`หัวหน้าแผนกวิชา${data.departmentName.trim() || '..........................'}`]}
              thaiNum={th}
            />
            <SignatureBlock
              name={data.aftAdvisorName}
              titles={[
                'ครูที่ปรึกษาองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย',
                data.collegeName,
              ]}
              thaiNum={th}
            />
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
  // FORM 2: บันทึกข้อความ ขออนุญาตจัดโครงการ
  // =========================================================
  if (formId === 'memo-project') {
    return (
      <div className="gov-a4-sheet">
        <MemoHeader
          departmentText={`ชมรมวิชาชีพ ${data.clubName.trim() || '..............................'} ${data.collegeName}`}
          docNo={data.projectDocNo}
          docDate={data.projectDocDate}
          subject="ขออนุญาตจัดโครงการ"
          recipient={`ประธานคณะกรรมการบริหาร อวท. ${data.collegeName}`}
          thaiNum={th}
        />

        <div className="space-y-2.5 text-[15.5pt] leading-[1.38] text-justify">
          <p className="indent-[22mm]">
            ด้วยชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="......................." minWidth="40mm" thaiNum={th} />{' '}
            {n(data.collegeName)} มีความประสงค์จะดำเนินการจัดกิจกรรมในโครงการ{' '}
            <DotFill value={data.projectName} placeholderDots="..................................................." minWidth="60mm" thaiNum={th} />{' '}
            ในวัน<DotFill value={data.projectDayOfWeek} placeholderDots="......." minWidth="14mm" thaiNum={th} />ที่{' '}
            <DotFill value={data.projectDayNum} placeholderDots="........" minWidth="12mm" thaiNum={th} />{' '}
            เดือน<DotFill value={data.projectMonth} placeholderDots=".................." minWidth="24mm" thaiNum={th} />{' '}
            พ.ศ. <DotFill value={data.projectYear} placeholderDots="............" minWidth="16mm" thaiNum={th} />{' '}
            ณ <DotFill value={data.projectLocation} placeholderDots="................................................." minWidth="55mm" thaiNum={th} />
          </p>

          <p className="indent-[22mm]">
            ในการนี้ชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="......................................" minWidth="42mm" thaiNum={th} />{' '}
            จึงขออนุญาตดำเนินโครงการ{' '}
            <DotFill value={data.projectName} placeholderDots=".........................................................." minWidth="65mm" thaiNum={th} />{' '}
            โดยใช้งบประมาณในการดำเนินโครงการฯ เป็นจำนวนเงิน รวมทั้งสิ้น{' '}
            <DotFill
              value={data.projectBudget ? formatNumberWithCommas(data.projectBudget) : ''}
              placeholderDots="................"
              minWidth="22mm"
              thaiNum={th}
            />{' '}
            บาท (<DotFill value={data.projectBudgetText} placeholderDots="...................................." minWidth="44mm" thaiNum={th} />บาทถ้วน)
          </p>

          <div className="indent-[22mm]">จึงเรียนมาเพื่อโปรดพิจารณา</div>
          <div className="pl-[36mm]">
            <div>๑. อนุญาต</div>
            <div>๒. ลงนามในแบบเสนอขออนุมัติโครงการฯ</div>
          </div>
        </div>

        <div className="mt-5 space-y-5">
          <div className="grid grid-cols-2">
            <div />
            <SignatureBlock
              name={data.clubPresidentName}
              titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '....................'}`]}
              thaiNum={th}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              name={data.clubAdvisorName}
              titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '..........................'}`]}
              thaiNum={th}
            />
            <SignatureBlock
              name={data.headActivityName}
              titles={[data.headActivityTitle]}
              thaiNum={th}
            />
          </div>

          <div className="grid grid-cols-2">
            <div />
            <SignatureBlock
              name={data.deputyOrgName}
              titles={[data.deputyOrgTitle1, data.deputyOrgTitle2, data.deputyOrgTitle3]}
              thaiNum={th}
            />
          </div>

          <div className="pt-2 flex justify-center">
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
  // FORM 3: แบบเสนอโครงการ อวท. (3 หน้า)
  // =========================================================
  if (formId === 'project-proposal') {
    const respClub = data.respClubName.trim() || data.clubName.trim();
    return (
      <>
        {/* Page 1 */}
        <div className="gov-a4-sheet">
          <div className="text-center mb-2">
            <AftEmblem sizeMm={26} />
            <div className="font-bold text-[16pt] mt-1">
              องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย {n(data.collegeName)}
            </div>
          </div>

          <div className="space-y-1.5 text-[15pt] leading-[1.36]">
            <div>
              <span className="font-bold">๑. ชื่อโครงการ</span>{' '}
              <DotFill value={data.projectName} placeholderDots=".........................................................................................................." minWidth="115mm" thaiNum={th} />
              <div className="pl-[18mm] space-y-0.5 mt-0.5">
                <div>
                  <CheckboxMark checked={data.goal1Checked} />
                  เป้าหมายที่ ๑ พัฒนาคนดี และมีความสุข
                  <div className="pl-6">
                    แผนพัฒนา <DotFill value={data.goal1Plan} placeholderDots="..................................................................................." minWidth="95mm" thaiNum={th} />
                  </div>
                </div>
                <div>
                  <CheckboxMark checked={data.goal2Checked} />
                  เป้าหมายที่ ๒ พัฒนาคนเก่ง และมีความสุข
                  <div className="pl-6">
                    แผนพัฒนา <DotFill value={data.goal2Plan} placeholderDots="..................................................................................." minWidth="95mm" thaiNum={th} />
                  </div>
                </div>
                <div>
                  <CheckboxMark checked={data.goalOtherChecked} />
                  โครงการอื่น
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-2">
                <span className="font-bold shrink-0">๒. ผู้รับผิดชอบ</span>
                <div className="space-y-0.5">
                  <div>
                    <CheckboxMark checked={data.respAftChecked} />
                    องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย
                  </div>
                  <div>
                    <CheckboxMark checked={data.respClubChecked} />
                    ชมรมวิชาชีพ <DotFill value={respClub} placeholderDots="............................................................................." minWidth="80mm" thaiNum={th} />
                  </div>
                  <div>
                    <CheckboxMark checked={data.respSubClubChecked} />
                    ชมรม <DotFill value={data.respSubClubName} placeholderDots="....................................................................................." minWidth="86mm" thaiNum={th} />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="font-bold">๓. หลักการและเหตุผล</div>
              {data.rationale.trim() ? (
                <div className="indent-[14mm] text-justify whitespace-pre-line min-h-[26mm]">
                  {n(data.rationale)}
                </div>
              ) : (
                <div className="pl-[14mm] space-y-1 text-black">
                  <div>....................................................................................................................................</div>
                  <div>....................................................................................................................................................</div>
                  <div>....................................................................................................................................................</div>
                  <div>....................................................................................................................................................</div>
                </div>
              )}
            </div>

            <div>
              <div className="font-bold">๔. วัตถุประสงค์ของโครงการ</div>
              <div className="pl-[14mm] space-y-0.5">
                <div>๔.๑ <DotFill value={data.obj1} placeholderDots="................................................................................................................" minWidth="118mm" thaiNum={th} /></div>
                <div>๔.๒ <DotFill value={data.obj2} placeholderDots="................................................................................................................" minWidth="118mm" thaiNum={th} /></div>
                <div>๔.๓ <DotFill value={data.obj3} placeholderDots="................................................................................................................" minWidth="118mm" thaiNum={th} /></div>
              </div>
            </div>

            <div>
              <div className="font-bold">๕. เป้าหมาย :</div>
              <div className="pl-[14mm] space-y-0.5">
                <div>
                  ๕.๑ เชิงปริมาณ : <DotFill value={data.quantTarget} placeholderDots="....................................................................................................." minWidth="105mm" thaiNum={th} />
                  <div className="pl-6">ตัวชี้วัด : <DotFill value={data.quantIndicator} placeholderDots="........................................................................................................" minWidth="105mm" thaiNum={th} /></div>
                </div>
                <div>
                  ๕.๒ เชิงคุณภาพ : <DotFill value={data.qualTarget} placeholderDots="....................................................................................................." minWidth="105mm" thaiNum={th} />
                  <div className="pl-6">ตัวชี้วัด : <DotFill value={data.qualIndicator} placeholderDots="........................................................................................................" minWidth="105mm" thaiNum={th} /></div>
                </div>
              </div>
            </div>

            <div>
              <span className="font-bold">๖. สถานที่ดำเนินการ :</span>{' '}
              <DotFill value={data.projectLocation} placeholderDots="....................................................................................................." minWidth="110mm" thaiNum={th} />
            </div>

            <div>
              <span className="font-bold">๗. ระยะเวลาการดำเนินการ :</span>{' '}
              <DotFill value={data.durationText} placeholderDots="................................................................................................." minWidth="104mm" thaiNum={th} />
            </div>

            <div>
              <div className="font-bold">๘. ค่าใช้จ่ายในการดำเนินโครงการ :</div>
              <div className="pl-[14mm] space-y-0.5">
                <div>
                  <CheckboxMark checked={data.budgetGovChecked} />
                  เงินงบประมาณ
                </div>
                <div className="pl-8 flex justify-between max-w-[125mm]">
                  <span>- งบดำเนินงาน</span>
                  <span>จำนวน <DotFill value={data.budgetOpAmount ? formatNumberWithCommas(data.budgetOpAmount) : ''} placeholderDots="......................." minWidth="28mm" thaiNum={th} /> บาท</span>
                </div>
                <div className="pl-8 flex justify-between max-w-[125mm]">
                  <span>- เงินอุดหนุน</span>
                  <span>จำนวน <DotFill value={data.budgetSubAmount ? formatNumberWithCommas(data.budgetSubAmount) : ''} placeholderDots="......................." minWidth="28mm" thaiNum={th} /> บาท</span>
                </div>
                <div className="flex justify-between max-w-[133mm]">
                  <span><CheckboxMark checked={data.budgetIncomeChecked} />เงินรายได้สถานศึกษา</span>
                  <span>จำนวน <DotFill value={data.budgetIncomeAmount ? formatNumberWithCommas(data.budgetIncomeAmount) : ''} placeholderDots="......................." minWidth="28mm" thaiNum={th} /> บาท</span>
                </div>
                <div className="flex justify-between max-w-[133mm]">
                  <span>
                    <CheckboxMark checked={data.budgetOtherChecked} />
                    อื่น ๆ <DotFill value={data.budgetOtherLabel} placeholderDots="................................" minWidth="35mm" thaiNum={th} />
                  </span>
                  <span>จำนวน <DotFill value={data.budgetOtherAmount ? formatNumberWithCommas(data.budgetOtherAmount) : ''} placeholderDots="......................." minWidth="28mm" thaiNum={th} /> บาท</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page 2 */}
        <div className="gov-a4-sheet">
          <div className="text-center text-[15pt] mb-3">๒</div>

          <div className="space-y-3 text-[15pt] leading-[1.36]">
            <div>
              <div className="font-bold mb-1.5">๙. ขั้นตอนการดำเนินการ :</div>
              <table className="w-full border-collapse border border-black text-[13.5pt]">
                <thead>
                  <tr>
                    <th rowSpan={2} className="border border-black px-2 py-1 text-center w-[54mm] font-bold">
                      ขั้นตอน/วิธีดำเนินการ
                    </th>
                    <th colSpan={12} className="border border-black px-1 py-0.5 text-center font-bold">
                      ปี พ.ศ. <span className="font-gov-it9">{n(data.stepsYear || '2569')}</span>
                    </th>
                  </tr>
                  <tr>
                    {MONTHS_TH.map((m) => (
                      <th key={m} className="border border-black px-0.5 py-0.5 text-center font-normal text-[12.5pt] w-[9mm]">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.projectSteps.map((step) => (
                    <tr key={step.id}>
                      <td className="border border-black px-1.5 py-1 text-left">
                        {n(step.label)}
                      </td>
                      {step.months.map((checked, mIdx) => (
                        <td key={mIdx} className="border border-black text-center font-bold">
                          {checked ? '✓' : ''}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <div className="font-bold">๑๐. ผลที่คาดว่าจะได้รับ</div>
              <div className="pl-[14mm] space-y-0.5">
                <div>๑๐.๑ <DotFill value={data.outcome1} placeholderDots=".........................................................................................................." minWidth="114mm" thaiNum={th} /></div>
                <div>๑๐.๒ <DotFill value={data.outcome2} placeholderDots=".........................................................................................................." minWidth="114mm" thaiNum={th} /></div>
                <div>๑๐.๓ <DotFill value={data.outcome3} placeholderDots=".........................................................................................................." minWidth="114mm" thaiNum={th} /></div>
              </div>
            </div>

            <div>
              <div className="font-bold">๑๑. การประเมินผล</div>
              <div className="pl-[14mm] space-y-1">
                <div className="grid grid-cols-4 gap-2">
                  <span><CheckboxMark checked={data.evalObserve} />สังเกต</span>
                  <span><CheckboxMark checked={data.evalInterview} />สัมภาษณ์</span>
                  <span><CheckboxMark checked={data.evalQuestionnaire} />สอบถาม</span>
                  <span><CheckboxMark checked={data.evalTest} />ทดสอบ</span>
                </div>
                <div>
                  <CheckboxMark checked={data.evalOther} />
                  อื่น ๆ (ระบุ) <DotFill value={data.evalOtherText} placeholderDots=".............................................................................................." minWidth="98mm" thaiNum={th} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 space-y-7">
            <div className="flex justify-center">
              <SignatureBlock
                prefix="ลงชื่อ.................................................ผู้เสนอโครงการ"
                name={data.clubPresidentName}
                titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '..................'}`]}
                thaiNum={th}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SignatureBlock
                prefix="ลงชื่อ......................................ผู้เห็นชอบโครงการ"
                name={data.clubAdvisorName}
                titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '..................'}`]}
                thaiNum={th}
              />
              <SignatureBlock
                prefix="ลงชื่อ..................................................ผู้เห็นชอบโครงการ"
                name={data.headActivityName}
                titles={[data.headActivityTitle]}
                thaiNum={th}
              />
            </div>

            <div className="grid grid-cols-2">
              <div />
              <SignatureBlock
                prefix="ลงชื่อ..................................................ผู้เห็นชอบโครงการ"
                name={data.deputyOrgName}
                titles={[data.deputyOrgTitle1, data.deputyOrgTitle2, data.deputyOrgTitle3]}
                thaiNum={th}
              />
            </div>
          </div>
        </div>

        {/* Page 3 */}
        <div className="gov-a4-sheet">
          <div className="text-center text-[15pt] mb-12">๓</div>
          <div className="flex justify-center mt-8">
            <SignatureBlock
              prefix="ลงชื่อ.......................................................ผู้อนุมัติโครงการ"
              name={data.directorName}
              titles={directorTitles}
              thaiNum={th}
            />
          </div>
        </div>
      </>
    );
  }

  // =========================================================
  // FORM 4: บันทึกข้อความ ขออนุญาตส่งคำสั่งแต่งตั้งคณะกรรมการดำเนินงานโครงการ (2 หน้า)
  // =========================================================
  if (formId === 'memo-committee') {
    return (
      <>
        <div className="gov-a4-sheet">
          <MemoHeader
            departmentText={`ชมรมวิชาชีพ ${data.clubName.trim() || '..............................'} ${data.collegeName}`}
            docNo={data.commDocNo}
            docDate={data.commDocDate}
            subject="ขออนุญาตส่งคำสั่งแต่งตั้งคณะกรรมการดำเนินงานโครงการ"
            recipient={`ผู้อำนวยการ${data.collegeName}`}
            thaiNum={th}
          />

          <div className="space-y-2.5 text-[15.5pt] leading-[1.38] text-justify">
            <p className="indent-[22mm]">
              ตามที่ชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="......................." minWidth="40mm" thaiNum={th} />{' '}
              {n(data.collegeName)} ได้จัดทำโครงการ{' '}
              <DotFill value={data.projectName} placeholderDots="...................................................." minWidth="60mm" thaiNum={th} />{' '}
              โดยมีวัตถุประสงค์เพื่อ ๑) <DotFill value={data.commObj1 || data.obj1} placeholderDots="...................................................." minWidth="60mm" thaiNum={th} />{' '}
              ๒) <DotFill value={data.commObj2 || data.obj2} placeholderDots="...................................." minWidth="45mm" thaiNum={th} />{' '}
              ๓) <DotFill value={data.commObj3 || data.obj3} placeholderDots="......................................" minWidth="45mm" thaiNum={th} />
            </p>

            <p className="indent-[22mm]">
              ดังนั้นชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots=".................................................." minWidth="46mm" thaiNum={th} />{' '}
              จึงขอจัดทำอนุญาตดำเนินโครงการ{' '}
              <DotFill value={data.projectName} placeholderDots="..................................................................................." minWidth="68mm" thaiNum={th} />{' '}
              ในวัน<DotFill value={data.projectDayOfWeek} placeholderDots="....." minWidth="14mm" thaiNum={th} />ที่{' '}
              <DotFill value={data.projectDayNum} placeholderDots="..........." minWidth="14mm" thaiNum={th} />{' '}
              เดือน<DotFill value={data.projectMonth} placeholderDots="..................." minWidth="24mm" thaiNum={th} />{' '}
              พ.ศ. <DotFill value={data.projectYear} placeholderDots="........................" minWidth="20mm" thaiNum={th} />{' '}
              ณ <DotFill value={data.projectLocation} placeholderDots="..........................................................." minWidth="58mm" thaiNum={th} />{' '}
              เพื่อมอบหมายหน้าที่ให้บุคคลที่เกี่ยวข้องได้ดำเนินการโครงการให้บรรลุวัตถุประสงค์ต่อไป
            </p>

            <div className="indent-[22mm]">จึงเรียนมาเพื่อโปรดพิจารณา</div>
            <div className="pl-[36mm]">
              <div>๑. อนุญาต</div>
              <div>๒. ลงนาม</div>
              <div>๓. แจ้งผู้เกี่ยวข้องดำเนินการ</div>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <SignatureBlock
                name={data.clubPresidentName}
                titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '......................'}`]}
                thaiNum={th}
              />
              <SignatureBlock
                name={data.clubAdvisorName}
                titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '..........................'}`]}
                thaiNum={th}
              />
            </div>

            <div className="grid grid-cols-2">
              <div />
              <SignatureBlock
                name={data.headActivityName}
                titles={[data.headActivityTitle]}
                thaiNum={th}
              />
            </div>

            <div className="grid grid-cols-2">
              <div />
              <SignatureBlock
                name={data.deputyOrgName}
                titles={[data.deputyOrgTitle1, data.deputyOrgTitle2, data.deputyOrgTitle3]}
                thaiNum={th}
              />
            </div>
          </div>
        </div>

        {/* Page 2 */}
        <div className="gov-a4-sheet">
          <div className="mt-8 flex justify-center">
            <SignatureBlock
              name={data.directorName}
              titles={directorTitles}
              thaiNum={th}
            />
          </div>
        </div>
      </>
    );
  }

  // =========================================================
  // FORM 5: แบบ อวท.๓๑ ประกาศแต่งตั้งคณะกรรมการดำเนินงานโครงการ (2 หน้า)
  // =========================================================
  if (formId === 'aft-31') {
    return (
      <>
        <div className="gov-a4-sheet">
          <div className="text-right text-[14.5pt] mb-1">แบบ อวท.๓๑</div>
          <div className="text-center mb-2">
            <AftEmblem sizeMm={25} />
            <div className="font-bold text-[15.5pt] mt-1">
              ประกาศองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย {n(data.collegeName)}
            </div>
            <div className="font-bold text-[15.5pt]">
              เรื่อง แต่งตั้งคณะกรรมการดำเนินงาน โครงการ{' '}
              <DotFill value={data.projectName} placeholderDots="..................................................." minWidth="58mm" thaiNum={th} />
            </div>
            <div className="tracking-tight leading-none my-1">---------------------------------------------------</div>
          </div>

          <div className="space-y-2 text-[15pt] leading-[1.35] text-justify">
            <p className="indent-[18mm]">
              ตามที่คณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="......................." minWidth="36mm" thaiNum={th} />{' '}
              {n(data.collegeName)} ดำเนินงานการจัดโครงการ{' '}
              <DotFill value={data.projectName} placeholderDots="...................................................................." minWidth="68mm" thaiNum={th} />{' '}
              ในวันที่ <DotFill value={data.projectDayNum ? `${data.projectDayNum} ${data.projectMonth} ${data.projectYear}` : ''} placeholderDots="............................" minWidth="36mm" thaiNum={th} />{' '}
              ณ <DotFill value={data.projectLocation} placeholderDots=".............................................." minWidth="48mm" thaiNum={th} />{' '}
              {n(data.collegeName)} แล้วนั้น
            </p>

            <p className="indent-[18mm]">
              ดังนั้น เพื่อให้มีการจัดกิจกรรมตามโครงการดังกล่าว ดำเนินสำเร็จลุล่วงตามวัตถุประสงค์ ชมรมวิชาชีพ{' '}
              <DotFill value={data.clubName} placeholderDots="..........................................." minWidth="44mm" thaiNum={th} />{' '}
              {n(data.collegeName)} จึงขอประกาศแต่งตั้งคณะกรรมการดำเนินการโครงการ{' '}
              <DotFill value={data.projectName} placeholderDots="............................................................" minWidth="62mm" thaiNum={th} />{' '}
              ตามรายชื่อดังต่อไปนี้
            </p>
          </div>

          <div className="mt-2.5 space-y-2.5 text-[15pt] leading-[1.34]">
            <div>
              <div className="font-bold pl-[12mm]">๑. คณะกรรมการฝ่ายดำเนินงาน</div>
              <div className="pl-[20mm] space-y-0.5">
                {data.commOperations.map((item, idx) => (
                  <div key={idx}>๑.{n(idx + 1)} {n(item)}</div>
                ))}
              </div>
              <div className="pl-[12mm] text-justify">
                <span className="font-bold underline">หน้าที่</span> ประสานงาน แนะนำ ให้ความช่วยเหลือและดำเนินการจัดกิจกรรมให้เป็นไปด้วยความเรียบร้อย
                พร้อมสรุปรายงานผลการดำเนินงานต่อคณะกรรมการบริหารองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย {n(data.collegeName)}
              </div>
            </div>

            <div>
              <div className="font-bold pl-[12mm]">๒. คณะกรรมการฝ่ายประชาสัมพันธ์และบันทึกภาพ</div>
              <div className="pl-[20mm] space-y-0.5">
                {data.commPR.map((item, idx) => (
                  <div key={idx}>๒.{n(idx + 1)} {n(item)}</div>
                ))}
              </div>
              <div className="pl-[12mm] text-justify">
                <span className="font-bold underline">หน้าที่</span> ดำเนินการบันทึกภาพการดำเนินงาน และประชาสัมพันธ์ข่าวสารการดำเนินงานโครงการทั้งก่อน และหลังโครงการ
              </div>
            </div>

            <div>
              <div className="font-bold pl-[12mm]">๓. คณะกรรมการฝ่ายการเงิน</div>
              <div className="pl-[20mm] space-y-0.5">
                {data.commFinance.map((item, idx) => (
                  <div key={idx}>๓.{n(idx + 1)} {n(item)}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Page 2 */}
        <div className="gov-a4-sheet">
          <div className="space-y-3 text-[15pt] leading-[1.36]">
            <div className="pl-[12mm]">
              <span className="font-bold underline">หน้าที่</span> จัดทำเอกสารทางการเงิน ตามระเบียบ องค์การฯ
            </div>

            <div>
              <div className="font-bold pl-[12mm]">๔. คณะกรรมการฝ่ายประเมินผล</div>
              <div className="pl-[20mm] space-y-0.5">
                {data.commEval.map((item, idx) => (
                  <div key={idx}>๔.{n(idx + 1)} {n(item)}</div>
                ))}
              </div>
              <div className="pl-[12mm]">
                <span className="font-bold underline">หน้าที่</span> จัดทำแบบสอบถามความพึงพอใจของผู้เข้าร่วมโครงการ
              </div>
            </div>

            <p className="indent-[18mm] pt-2">
              ให้คณะกรรมการที่ได้รับการแต่งตั้งปฏิบัติหน้าที่ด้วยความเสียสละ และเกิดประโยชน์สูงสุดต่อองค์การต่อไป
            </p>

            <div className="pl-[30mm] pt-2">
              ประกาศ ณ วันที่ <span className="ml-4 font-gov-it9">{n(data.aft31DateText || 'พฤษภาคม พ.ศ. 2569')}</span>
            </div>

            <div className="pt-8 flex justify-center">
              <SignatureBlock
                name={data.aftPresidentName}
                titles={[
                  'นายกองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย',
                  data.collegeName,
                ]}
                showDate={false}
                thaiNum={th}
              />
            </div>
          </div>
        </div>
      </>
    );
  }

  // =========================================================
  // FORM 6: บันทึกข้อความ ขออนุญาตจัดประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ
  // =========================================================
  if (formId === 'memo-meeting-req') {
    return (
      <div className="gov-a4-sheet">
        <MemoHeader
          departmentText={`ชมรมวิชาชีพ ${data.clubName.trim() || '..............................'} ${data.collegeName}`}
          docNo={data.meetReqDocNo}
          docDate={data.meetReqDocDate}
          subject="ขออนุญาตจัดประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ"
          recipient={`ผู้อำนวยการ${data.collegeName}`}
          thaiNum={th}
        />

        <div className="space-y-2.5 text-[15.5pt] leading-[1.36] text-justify">
          <p className="indent-[22mm]">
            ด้วยคณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="................................................." minWidth="50mm" thaiNum={th} />{' '}
            {n(data.collegeName)} มีความประสงค์จะดำเนินการจัดโครงการ{' '}
            <DotFill value={data.projectName} placeholderDots="................................." minWidth="45mm" thaiNum={th} />{' '}
            ในวัน<DotFill value={data.projectDayOfWeek} placeholderDots="......." minWidth="14mm" thaiNum={th} />ที่{' '}
            <DotFill value={data.projectDayNum ? `${data.projectDayNum} ${data.projectMonth} ${data.projectYear}` : ''} placeholderDots="........... ๒๕๖๙" minWidth="26mm" thaiNum={th} />{' '}
            ณ <DotFill value={data.projectLocation} placeholderDots="........................................" minWidth="44mm" thaiNum={th} /> นั้น
          </p>

          <p className="indent-[22mm]">
            เพื่อให้การดำเนินงานตามโครงการฯ เป็นไปด้วยความเรียบร้อย จึงขออนุญาตจัดประชุมเพื่อเตรียมความพร้อมในการดำเนินงานโครงการดังกล่าว
            ในวัน<DotFill value={data.meetDayOfWeek} placeholderDots="................" minWidth="18mm" thaiNum={th} />ที่{' '}
            <DotFill value={data.meetDayNum ? `${data.meetDayNum} ${data.meetMonth} ${data.meetYear}` : ''} placeholderDots=".....................๒๕๖๙" minWidth="32mm" thaiNum={th} />{' '}
            เวลา <DotFill value={data.meetTime} placeholderDots="................." minWidth="20mm" thaiNum={th} /> น.{' '}
            ณ <DotFill value={data.meetLocation} placeholderDots="...................................................." minWidth="52mm" thaiNum={th} />{' '}
            {n(data.collegeName)}
          </p>

          <p className="indent-[22mm]">จึงเรียนมาเพื่อโปรดพิจารณาอนุญาต</p>
        </div>

        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              prefix="ลงชื่อ"
              name={data.clubPresidentName}
              titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '.............................'}`]}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="ลงชื่อ"
              name={data.clubAdvisorName}
              titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '........................'}`]}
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
  // FORM 7: ระเบียบวาระการประชุม
  // =========================================================
  if (formId === 'meeting-agenda') {
    const agendas = [
      { num: '๑', label: 'เรื่อง ประธานแจ้งให้ที่ประชุมทราบ', text: data.agenda1 },
      { num: '๒', label: 'เรื่องรับรองรายงานการประชุม (ถ้ามี)', text: data.agenda2 },
      { num: '๓', label: 'เรื่องสืบเนื่อง', text: data.agenda3 },
      { num: '๔', label: 'เรื่องที่เสนอให้ที่ประชุมพิจารณา', text: data.agenda4 },
      { num: '๕', label: 'เรื่องอื่น ๆ', text: data.agenda5 },
    ];

    return (
      <div className="gov-a4-sheet">
        <div className="text-center mb-5 space-y-0.5 text-[15.5pt] leading-[1.35]">
          <AftEmblem sizeMm={26} />
          <div className="font-bold pt-1">ระเบียบวาระการประชุม</div>
          <div>
            คณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="...................................." minWidth="44mm" thaiNum={th} />
          </div>
          <div>
            ครั้งที่ <DotFill value={data.agendaCountNo} placeholderDots="......................" minWidth="24mm" thaiNum={th} />/ปี พ.ศ.{' '}
            <DotFill value={data.agendaYear} placeholderDots="...................." minWidth="20mm" thaiNum={th} />
          </div>
          <div>
            วัน<DotFill value={data.meetDayOfWeek} placeholderDots="......." minWidth="14mm" thaiNum={th} />ที่{' '}
            <DotFill value={data.meetDayNum} placeholderDots=".........." minWidth="14mm" thaiNum={th} /> เดือน{' '}
            <DotFill value={data.meetMonth} placeholderDots="............................" minWidth="28mm" thaiNum={th} />{' '}
            พ.ศ. <span className="font-gov-it9">{n(data.meetYear || '2569')}</span> เวลา{' '}
            <DotFill value={data.meetTime} placeholderDots="............." minWidth="16mm" thaiNum={th} /> น.
          </div>
          <div>
            ณ <DotFill value={data.meetLocation} placeholderDots="............................................................." minWidth="58mm" thaiNum={th} />{' '}
            {n(data.collegeName)}
          </div>
        </div>

        <div className="space-y-4 text-[15.5pt] leading-[1.4]">
          {agendas.map((ag) => (
            <div key={ag.num}>
              <div className="font-bold">
                ระเบียบวาระที่ {ag.num} {ag.label}
              </div>
              {ag.text.trim() ? (
                <div className="pl-[14mm] whitespace-pre-line">{n(ag.text)}</div>
              ) : (
                <div className="pl-[14mm] space-y-1">
                  <div>......................................................................................................................................</div>
                  <div>......................................................................................................................................</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================
  // FORM 8: บันทึกข้อความ ขอเชิญประชุมฯ + บัญชีรายชื่อผู้เข้าร่วม (2 หน้า)
  // =========================================================
  if (formId === 'memo-invite') {
    return (
      <>
        <div className="gov-a4-sheet">
          <MemoHeader
            departmentText={`ชมรมวิชาชีพ ${data.clubName.trim() || '..............................'} ${data.collegeName}`}
            docNo={data.inviteDocNo}
            docDate={data.inviteDocDate}
            subject="ขอเชิญประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ"
            recipient={`ผู้อำนวยการ${data.collegeName}`}
            thaiNum={th}
          />

          <div className="space-y-2.5 text-[15.5pt] leading-[1.35] text-justify">
            <p className="indent-[22mm]">
              ด้วยคณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="................................." minWidth="42mm" thaiNum={th} />{' '}
              {n(data.collegeName)} มีความประสงค์จะดำเนินการจัดโครงการ{' '}
              <DotFill value={data.projectName} placeholderDots="................................................................." minWidth="65mm" thaiNum={th} />{' '}
              ในวัน<DotFill value={data.projectDayOfWeek} placeholderDots="........" minWidth="14mm" thaiNum={th} />ที่{' '}
              <DotFill value={data.projectDayNum ? `${data.projectDayNum} ${data.projectMonth} ${data.projectYear}` : ''} placeholderDots="........................ ๒๕๖๙" minWidth="32mm" thaiNum={th} />{' '}
              ณ <DotFill value={data.projectLocation} placeholderDots="...................................." minWidth="42mm" thaiNum={th} /> นั้น
              เพื่อให้การดำเนินงานตามโครงการฯ เป็นไปด้วยความเรียบร้อย คณะกรรมการดำเนินงานชมรมวิชาชีพ{' '}
              <DotFill value={data.clubName} placeholderDots="..................................." minWidth="42mm" thaiNum={th} />{' '}
              {n(data.collegeName)}
            </p>

            <p className="indent-[22mm]">
              จึงขอเชิญคณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="......................................" minWidth="44mm" thaiNum={th} />{' '}
              {n(data.collegeName)} เข้าร่วมประชุม วัน<DotFill value={data.meetDayOfWeek} placeholderDots="........" minWidth="14mm" thaiNum={th} />ที่{' '}
              <DotFill value={data.meetDayNum ? `${data.meetDayNum} ${data.meetMonth} ${data.meetYear}` : ''} placeholderDots="................................... ๒๕๖๙" minWidth="34mm" thaiNum={th} />{' '}
              เวลา <DotFill value={data.meetTime} placeholderDots="..............." minWidth="18mm" thaiNum={th} /> น.{' '}
              ณ <DotFill value={data.meetLocation} placeholderDots="..........................................................." minWidth="54mm" thaiNum={th} />{' '}
              {n(data.collegeName)} โดยมีรายนามดังเอกสารแนบมานี้
            </p>

            <p className="indent-[22mm]">จึงเรียนมาเพื่อโปรดทราบ</p>
          </div>

          <div className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.clubPresidentName}
                titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '.............................'}`]}
                thaiNum={th}
              />
              <SignatureBlock
                prefix="ลงชื่อ"
                name={data.clubAdvisorName}
                titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '........................'}`]}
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

        {/* Page 2: Attendance Sign-in Table */}
        <div className="gov-a4-sheet">
          <div className="text-center space-y-0.5 text-[15.5pt] leading-[1.35] mb-5">
            <div className="font-bold">
              รายชื่อผู้เข้าร่วมประชุม คณะกรรมการดำเนินงานชมรมวิชาชีพ{' '}
              <DotFill value={data.clubName} placeholderDots="........................................." minWidth="42mm" thaiNum={th} />
            </div>
            <div>
              เตรียมความพร้อมการดำเนินงาน <DotFill value={data.projectName} placeholderDots="......................................................................" minWidth="68mm" thaiNum={th} />
            </div>
            <div>
              ในวันที่ <DotFill value={data.meetDayNum ? `${data.meetDayNum} ${data.meetMonth} ${data.meetYear}` : ''} placeholderDots=".........................................." minWidth="42mm" thaiNum={th} />{' '}
              เวลา <DotFill value={data.meetTime} placeholderDots="....................." minWidth="20mm" thaiNum={th} /> น.
            </div>
            <div>
              ณ <DotFill value={data.meetLocation} placeholderDots="............................................................" minWidth="58mm" thaiNum={th} />
            </div>
            <div className="font-bold">{n(data.collegeName)}</div>
          </div>

          <table className="w-full border-collapse border border-black text-[15pt]">
            <thead>
              <tr className="bg-slate-200">
                <th className="border border-black py-1.5 px-2 text-center w-[16mm] font-bold">ลำดับ</th>
                <th className="border border-black py-1.5 px-3 text-center w-[56mm] font-bold">ชื่อ – สกุล</th>
                <th className="border border-black py-1.5 px-3 text-center w-[52mm] font-bold">ตำแหน่ง</th>
                <th className="border border-black py-1.5 px-3 text-center font-bold">ลายมือชื่อ</th>
              </tr>
            </thead>
            <tbody>
              {data.inviteRows.map((row, idx) => (
                <tr key={idx}>
                  <td className="border border-black py-2 px-2 text-center font-gov-it9">
                    {n(idx + 1)}
                  </td>
                  <td className="border border-black py-2 px-3">
                    {n(row.name)}
                  </td>
                  <td className="border border-black py-2 px-3">
                    {n(row.position)}
                  </td>
                  <td className="border border-black py-2 px-3" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  // =========================================================
  // FORM 9: บันทึกข้อความ ขอรายงานผลการประชุม
  // =========================================================
  if (formId === 'memo-meeting-report') {
    return (
      <div className="gov-a4-sheet">
        <MemoHeader
          departmentText={`ชมรมวิชาชีพ ${data.clubName.trim() || '..............................'} ${data.collegeName}`}
          docNo={data.reportDocNo}
          docDate={data.reportDocDate}
          subject="ขอรายงานผลการประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ"
          recipient={`ผู้อำนวยการ${data.collegeName}`}
          thaiNum={th}
        />

        <div className="space-y-2.5 text-[15.5pt] leading-[1.36] text-justify">
          <p className="indent-[22mm]">
            ด้วยคณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots=".........................................." minWidth="46mm" thaiNum={th} />{' '}
            {n(data.collegeName)} มีความประสงค์จะดำเนินการจัดโครงการ{' '}
            <DotFill value={data.projectName} placeholderDots=".............................................................." minWidth="62mm" thaiNum={th} />{' '}
            ในวัน<DotFill value={data.projectDayOfWeek} placeholderDots="..............." minWidth="16mm" thaiNum={th} />ที่{' '}
            <DotFill value={data.projectDayNum ? `${data.projectDayNum} ${data.projectMonth} ${data.projectYear}` : ''} placeholderDots=".................................๒๕๖๙" minWidth="34mm" thaiNum={th} />{' '}
            ณ <DotFill value={data.projectLocation} placeholderDots="..................................................." minWidth="50mm" thaiNum={th} />{' '}
            {n(data.collegeName)} นั้น
          </p>

          <p className="indent-[22mm]">
            บัดนี้ การประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ{' '}
            <DotFill value={data.clubName} placeholderDots="........................................................" minWidth="50mm" thaiNum={th} />{' '}
            {n(data.collegeName)} ได้เสร็จสิ้นเป็นที่เรียบร้อยแล้ว จึงขอรายงานผลการประชุม รายละเอียดดังแนบมานี้
          </p>

          <p className="indent-[22mm]">จึงเรียนมาเพื่อโปรดทราบ</p>
        </div>

        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <SignatureBlock
              prefix="ลงชื่อ"
              name={data.clubPresidentName}
              titles={[`ประธานชมรมวิชาชีพ${data.clubName.trim() || '.............................'}`]}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="ลงชื่อ"
              name={data.clubAdvisorName}
              titles={[`ครูที่ปรึกษาชมรมวิชาชีพ${data.clubName.trim() || '........................'}`]}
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

          <div className="pt-2 flex justify-center">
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
  // FORMS 11-21 (PDCA Step 2 Execution & Budget, Step 3 Eval, Step 4 Report, Covers)
  // =========================================================
  if (
    formId === 'aft-20' ||
    formId === 'aft-21' ||
    formId === 'pr-memo-photos' ||
    formId === 'schedule' ||
    formId === 'activity-photos' ||
    formId === 'participants-report' ||
    formId === 'satisfaction-survey' ||
    formId === 'satisfaction-summary' ||
    formId === 'memo-project-report' ||
    formId === 'work-result-report' ||
    formId === 'pdca-dividers'
  ) {
    return <OfficialFormPagesPart2 formId={formId} data={data} />;
  }

  // =========================================================
  // FORM 10: รายงานการประชุม + ภาพประกอบการประชุม 4 ภาพ (4 หน้า)
  // =========================================================
  return (
    <>
      {/* Page 1 */}
      <div className="gov-a4-sheet">
        <div className="text-center mb-3 space-y-0.5 text-[15pt] leading-[1.32]">
          <AftEmblem sizeMm={25} />
          <div className="font-bold pt-1">รายงานการประชุม</div>
          <div>
            คณะกรรมการดำเนินงานชมรมวิชาชีพ <DotFill value={data.clubName} placeholderDots="................." minWidth="38mm" thaiNum={th} />
          </div>
          <div>
            ครั้งที่ <DotFill value={data.agendaCountNo} placeholderDots="…………" minWidth="18mm" thaiNum={th} />/ปี พ.ศ.{' '}
            <DotFill value={data.agendaYear} placeholderDots="……………." minWidth="18mm" thaiNum={th} />
          </div>
          <div>
            วัน<DotFill value={data.meetDayNum ? `${data.meetDayOfWeek}ที่ ${data.meetDayNum} ${data.meetMonth} ${data.meetYear}` : ''} placeholderDots="........................................." minWidth="44mm" thaiNum={th} />{' '}
            เวลา <DotFill value={data.meetTime} placeholderDots=".............................." minWidth="24mm" thaiNum={th} />
          </div>
          <div>
            ณ <DotFill value={data.meetLocation} placeholderDots="..................................................." minWidth="48mm" thaiNum={th} />{' '}
            {n(data.collegeName)}
          </div>
        </div>

        <div className="space-y-2.5 text-[14.5pt] leading-[1.32]">
          <div>
            <div className="font-bold">ผู้มาประชุม</div>
            <div className="pl-[16mm] space-y-0.5">
              {data.minutesAttendees.map((p, idx) => (
                <div key={idx} className="flex items-baseline gap-2">
                  <span className="shrink-0 font-gov-it9">{n(idx + 1)}.</span>
                  <span className="flex-1 border-b border-dotted border-black min-h-[18px]">{n(p.name)}</span>
                  <span className="shrink-0">ตำแหน่ง</span>
                  <span className="w-[40mm] border-b border-dotted border-black min-h-[18px]">{n(p.position)}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between pr-8 font-bold">
              <span>ผู้ไม่มาประชุม</span>
              <span>สาเหตุที่ไม่มา</span>
            </div>
            <div className="pl-[16mm] space-y-0.5">
              {data.minutesAbsentees.map((p, idx) => (
                <div key={idx} className="flex items-baseline gap-3">
                  <span className="shrink-0 font-gov-it9">{n(idx + 1)}.</span>
                  <span className="flex-1 border-b border-dotted border-black min-h-[18px]">{n(p.name)}</span>
                  <span className="w-[48mm] border-b border-dotted border-black min-h-[18px]">{n(p.reason)}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="font-bold">ผู้เข้าร่วมประชุม</div>
            <div className="pl-[16mm] space-y-0.5">
              {data.minutesGuests.map((p, idx) => (
                <div key={idx} className="flex items-baseline gap-2">
                  <span className="shrink-0 font-gov-it9">{n(idx + 1)}.</span>
                  <span className="flex-1 border-b border-dotted border-black min-h-[18px]">{n(p.name)}</span>
                  <span className="shrink-0">ตำแหน่ง</span>
                  <span className="w-[40mm] border-b border-dotted border-black min-h-[18px]">{n(p.position)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-1">
            เริ่มประชุมเวลา <DotFill value={data.minutesStartTime} placeholderDots="…………………………………………….." minWidth="32mm" thaiNum={th} /> น.
          </div>

          <div className="space-y-1.5 pt-1">
            <div>
              <div className="font-bold">วาระที่ ๑ เรื่องที่ประธานแจ้งให้ที่ประชุมทราบ</div>
              <div className="pl-[14mm]">
                {data.minutesAgenda1.trim() ? n(data.minutesAgenda1) : '…………………………………………………………………………………………………………………………………………………'}
              </div>
              <div className="pl-[14mm] font-bold">มติที่ประชุม รับทราบ</div>
            </div>

            <div>
              <div className="font-bold">วาระที่ ๒ เรื่องรับรองรายงานการประชุม (ถ้ามี)</div>
              <div className="pl-[14mm]">
                {data.minutesAgenda2.trim() ? n(data.minutesAgenda2) : '…………………………………………………………………………………………………………………………………………………'}
              </div>
              <div className="pl-[14mm] font-bold">มติที่ประชุม รับรอง</div>
            </div>

            <div>
              <div className="font-bold">วาระที่ ๓ เรื่องที่เสนอให้ที่ประชุมทราบ</div>
              <div className="pl-[14mm]">
                {data.minutesAgenda3.trim() ? n(data.minutesAgenda3) : '…………………………………………………………………………………………………………………………………………………'}
              </div>
              <div className="pl-[14mm] font-bold">มติที่ประชุม รับทราบ</div>
            </div>

            <div>
              <div className="font-bold">วาระที่ ๔ เรื่องที่เสนอให้ที่ประชุมพิจารณา</div>
              <div className="pl-[14mm] whitespace-pre-line">
                {data.minutesAgenda4.trim() ? n(data.minutesAgenda4) : '…………………………………………………………………………………………………………………………………………………\n…………………………………………………………………………………………………………………………………………………'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Page 2 */}
      <div className="gov-a4-sheet">
        <div className="space-y-4 text-[15pt] leading-[1.38]">
          <div className="pl-[14mm] font-bold">
            มติที่ประชุม {data.minutesAgenda4Decision || 'เห็นชอบ/ไม่เห็นชอบ'}
          </div>

          <div>
            <div className="font-bold">วาระที่ ๕ เรื่องอื่น ๆ</div>
            <div className="pl-[14mm] whitespace-pre-line">
              {data.minutesAgenda5.trim()
                ? n(data.minutesAgenda5)
                : '…………………………………………………………………………………………………………………………………………………\n…………………………………………………………………………………………………………………………………………………'}
            </div>
            <div className="pl-[14mm] font-bold mt-1">มติที่ประชุม รับทราบ</div>
          </div>

          <div>
            เลิกประชุมเวลา <DotFill value={data.minutesEndTime} placeholderDots="……………………………" minWidth="26mm" thaiNum={th} /> น.
          </div>

          <div className="pt-10 pl-[62mm] space-y-6">
            <SignatureBlock
              prefix="ลงชื่อ.............................................เลขานุการชมรมวิชาชีพ"
              name={data.clubSecretaryName}
              titles={['ผู้บันทึกการประชุม']}
              showDate={false}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="ลงชื่อ.............................................ประธานชมรมวิชาชีพ"
              name={data.clubPresidentName}
              titles={['ผู้ตรวจรายงานการประชุม']}
              showDate={false}
              thaiNum={th}
            />
            <SignatureBlock
              prefix="ลงชื่อ.............................................ครูที่ปรึกษาชมรมวิชาชีพ"
              name={data.clubAdvisorName}
              titles={['ผู้ตรวจรายงานการประชุม']}
              showDate={false}
              thaiNum={th}
            />
          </div>
        </div>
      </div>

      {/* Page 3: ภาพประกอบการประชุม 1-2 */}
      <div className="gov-a4-sheet">
        <div className="text-center font-bold text-[16pt] mb-4">
          ภาพประกอบการประชุม
        </div>
        <div className="space-y-6">
          {[0, 1].map((idx) => {
            const photo = data.minutesPhotos[idx];
            return (
              <div key={idx} className="space-y-2 text-center">
                <div className="w-full h-[98mm] border border-slate-700 bg-slate-100 flex items-center justify-center overflow-hidden">
                  {photo?.dataUrl ? (
                    <img
                      src={photo.dataUrl}
                      alt={`ภาพที่ ${idx + 1}`}
                      className="w-full h-full object-contain bg-white"
                    />
                  ) : (
                    <span className="text-slate-400 text-[13pt]">
                      [ พื้นที่ใส่ภาพประกอบการประชุม ภาพที่ {n(idx + 1)} ]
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

      {/* Page 4: ภาพประกอบการประชุม 3-4 */}
      <div className="gov-a4-sheet">
        <div className="space-y-6 pt-4">
          {[2, 3].map((idx) => {
            const photo = data.minutesPhotos[idx];
            return (
              <div key={idx} className="space-y-2 text-center">
                <div className="w-full h-[98mm] border border-slate-700 bg-slate-100 flex items-center justify-center overflow-hidden">
                  {photo?.dataUrl ? (
                    <img
                      src={photo.dataUrl}
                      alt={`ภาพที่ ${idx + 1}`}
                      className="w-full h-full object-contain bg-white"
                    />
                  ) : (
                    <span className="text-slate-400 text-[13pt]">
                      [ พื้นที่ใส่ภาพประกอบการประชุม ภาพที่ {n(idx + 1)} ]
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
    </>
  );
};
