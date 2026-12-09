import React from 'react';
import { 
  Building2, 
  Compass, 
  Users, 
  MapPin, 
  FileCheck, 
  Layers, 
  Target, 
  Award, 
  CheckCircle2, 
  FileText,
  Calendar,
  Sparkles
} from 'lucide-react';

interface GeneralStatusViewProps {
  subId: string;
  subTitle: string;
}

export const GeneralStatusView: React.FC<GeneralStatusViewProps> = ({
  subId,
  subTitle,
}) => {
  return (
    <div className="space-y-6">
      {/* Title Card */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-50 text-cyan-700">
              <Compass className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-bold text-slate-900">
              {subTitle}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            หมวดสภาพทั่วไป • องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.) วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </p>
        </div>
      </div>

      {/* Content depending on subId */}
      {subId === 'org-status' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              <span>สถานภาพขององค์การนักวิชาชีพฯ</span>
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.) หน่วยวิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง จัดตั้งขึ้นตามระเบียบสำนักงานคณะกรรมการการอาชีวศึกษา ว่าด้วยองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย
              </p>
              <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-900 space-y-1">
                <span className="font-bold block text-xs uppercase text-blue-700">การรับรองสถานะ</span>
                <p className="text-xs">
                  สถานะ: <strong>องค์การมาตรฐานระดับเหรียญทอง ประจำปีการศึกษา 2567</strong><br />
                  สังกัด: สถาบันการอาชีวศึกษาภาคตะวันออก สำนักงานคณะกรรมการการอาชีวศึกษา
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-600" />
              <span>วัตถุประสงค์หลักของ อวท.</span>
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>เพื่อส่งเสริมและพัฒนาทักษะวิชาชีพและทักษะชีวิตของนักเรียนนักศึกษา</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>เพื่อปลูกฝังคุณธรรม จริยธรรม ค่านิยม และระบอบประชาธิปไตย</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>เพื่อสร้างความร่วมมืออันดีระหว่างสถานศึกษา ชุมชน และสถานประกอบการ</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {subId === 'identity' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
          <h2 className="font-bold text-base text-slate-900">
            เอกลักษณ์และอัตลักษณ์ อวท. ตากสินระยอง
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs font-semibold text-slate-500 uppercase">เอกลักษณ์สถานศึกษา</span>
              <p className="font-bold text-slate-900 text-sm mt-1">
                "ทักษะวิชาชีพเด่น เน้นคุณธรรม นำเทคโนโลยีสู่สากล"
              </p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <span className="text-xs font-semibold text-blue-700 uppercase">อัตลักษณ์ผู้เรียน</span>
              <p className="font-bold text-blue-900 text-sm mt-1">
                "ฝีมือเยี่ยม เปี่ยมวินัย ใฝ่เรียนรู้ สู้งาน"
              </p>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <span className="text-xs font-semibold text-amber-800 uppercase">คติพจน์ อวท.</span>
              <p className="font-bold text-amber-900 text-sm mt-1">
                "พัฒนาทักษะ สร้างผู้นำ ก้าวล้ำเทคโนโลยี"
              </p>
            </div>
          </div>
        </div>
      )}

      {subId === 'board-chart' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="font-bold text-base text-slate-900">
            แผนภูมิโครงสร้างการบริหารงาน อวท. ตากสินระยอง
          </h2>
          <div className="p-6 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-center space-y-4">
            <div className="inline-block p-3 rounded-lg bg-blue-900 text-white font-semibold text-xs sm:text-sm">
              ประธานคณะกรรมการบริหารสถานศึกษา / ผู้อำนวยการวิทยาลัย
            </div>
            <div className="w-0.5 h-6 bg-slate-300 mx-auto"></div>
            <div className="inline-block p-3 rounded-lg bg-indigo-700 text-white font-semibold text-xs sm:text-sm">
              ครูที่ปรึกษา อวท. / นางสาวปิยมาศ ธรรมหลวง (ผู้บริหาร / เจ้าหน้าที่)
            </div>
            <div className="w-0.5 h-6 bg-slate-300 mx-auto"></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto">
              <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 shadow-2xs">
                นายก อวท. (ฝ่ายนักศึกษา)
              </div>
              <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 shadow-2xs">
                คณะกรรมการดำเนินงานกลาง
              </div>
              <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 shadow-2xs">
                ประธานชมรมวิชาชีพ 9 ชมรม
              </div>
            </div>
          </div>
        </div>
      )}

      {subId === 'office-setup' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="font-bold text-base text-slate-900">
            การจัดสำนักงานและห้องปฏิบัติการ อวท.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <span className="font-bold text-slate-900 block">สถานที่ตั้งสำนักงาน</span>
              <p>อาคารอำนวยการ ชั้น 2 วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง</p>
              <p>เปิดทำการ: วันจันทร์ - วันศุกร์ เวลา 08.00 - 16.30 น.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <span className="font-bold text-slate-900 block">สิ่งอำนวยความสะดวก</span>
              <p>• ห้องประชุมคณะกรรมการบริหาร อวท.</p>
              <p>• จุดบริการเอกสารแบบ ผป. และงานธุรการ</p>
              <p>• เครื่องคอมพิวเตอร์และระบบอินเทอร์เน็ตประจำสำนักงาน</p>
            </div>
          </div>
        </div>
      )}

      {subId === 'committee' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="font-bold text-base text-slate-900">
            คณะกรรมการดำเนินงาน อวท. ประจำปีการศึกษา 2568
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">ลำดับ</th>
                  <th className="py-2.5 px-3">ชื่อ - สกุล</th>
                  <th className="py-2.5 px-3">ตำแหน่งใน อวท.</th>
                  <th className="py-2.5 px-3">สังกัด / ชมรม</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 px-3 text-slate-500">1</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-800">นางสาวปิยมาศ ธรรมหลวง</td>
                  <td className="py-2.5 px-3 text-blue-700 font-medium">ครูที่ปรึกษา / ผู้บริหาร / เจ้าหน้าที่</td>
                  <td className="py-2.5 px-3 text-slate-600">ฝ่ายพัฒนากิจการนักเรียนนักศึกษา</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-slate-500">2</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-800">นายกิตติศักดิ์ ชัยมงคล</td>
                  <td className="py-2.5 px-3 text-indigo-700 font-medium">นายกองค์การนักวิชาชีพฯ</td>
                  <td className="py-2.5 px-3 text-slate-600">องค์การนักวิชาชีพฯ (คณะกรรมการกลาง)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-slate-500">3</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-800">นายสมเกียรติ ยานยนต์เจริญ</td>
                  <td className="py-2.5 px-3 text-slate-700">ประธานชมรมฯ</td>
                  <td className="py-2.5 px-3 text-slate-600">ชมรมวิชาชีพช่างยนต์และยานยนต์ไฟฟ้า</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subId === 'action-plan' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="font-bold text-base text-slate-900">
            แผนปฏิบัติการประจำปีการศึกษา 2568
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            แผนปฏิบัติการได้รับการอนุมัติจากคณะกรรมการบริหารสถานศึกษาแล้ว โดยมีโครงการตามแผนทั้งสิ้น 5 โครงการหลัก ครอบคลุมทั้ง 5 ด้านกิจกรรม อวท.
          </p>
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 text-xs flex items-center justify-between">
            <span>สถานะแผนปฏิบัติการ: อนุมัติและประกาศใช้เรียบร้อยแล้ว</span>
            <span className="font-bold">ปีการศึกษา 2568</span>
          </div>
        </div>
      )}
    </div>
  );
};
