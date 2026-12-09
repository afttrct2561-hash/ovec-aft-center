import React from 'react';
import { 
  Award, 
  Trophy, 
  Medal, 
  Star, 
  Users, 
  CheckCircle, 
  TrendingUp,
  FileBadge
} from 'lucide-react';

interface ActivityQualityViewProps {
  subId: string;
  subTitle: string;
}

export const ActivityQualityView: React.FC<ActivityQualityViewProps> = ({
  subId,
  subTitle,
}) => {
  return (
    <div className="space-y-6">
      {/* Title Card */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-amber-50 text-amber-700">
              <Award className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-bold text-slate-900">
              {subTitle}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            หมวดคุณภาพกิจกรรม • องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.) วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </p>
        </div>
      </div>

      {subId === 'activity-attend' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
          <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span>สถิติการเข้าร่วมกิจกรรมของนักเรียนนักศึกษา (สมาชิก อวท.)</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <span className="text-xs text-blue-700 font-semibold uppercase">จำนวนสมาชิกรวม</span>
              <p className="text-2xl font-bold text-blue-950 mt-1">1,240 คน</p>
              <p className="text-xs text-slate-500 mt-0.5">ระดับ ปวช. และ ปวส.</p>
            </div>
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <span className="text-xs text-emerald-700 font-semibold uppercase">อัตราการเข้าร่วมเฉลี่ย</span>
              <p className="text-2xl font-bold text-emerald-950 mt-1">94.8%</p>
              <p className="text-xs text-slate-500 mt-0.5">ผ่านเกณฑ์ประเมิน อวท.</p>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <span className="text-xs text-purple-700 font-semibold uppercase">ชมรมวิชาชีพที่มีส่วนร่วม</span>
              <p className="text-2xl font-bold text-purple-950 mt-1">9 ชมรม</p>
              <p className="text-xs text-slate-500 mt-0.5">ครอบคลุมทุกสาขาวิชา</p>
            </div>
          </div>
        </div>
      )}

      {subId === 'awards' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
          <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>รางวัลและผลงานดีเด่น อวท.</span>
          </h2>
          <div className="divide-y divide-slate-100">
            <div className="py-3 flex items-start gap-3">
              <span className="p-2 bg-amber-100 text-amber-800 rounded-lg shrink-0">
                <Medal className="w-5 h-5" />
              </span>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">
                  รางวัลเหรียญทอง การแข่งขันทักษะวิชาชีพยานยนต์ไฟฟ้า ระดับภาคตะวันออก
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  ชมรมวิชาชีพช่างยนต์และยานยนต์ไฟฟ้า • งานประชุมวิชาการ อวท. ระดับภาค
                </p>
              </div>
            </div>

            <div className="py-3 flex items-start gap-3">
              <span className="p-2 bg-amber-100 text-amber-800 rounded-lg shrink-0">
                <Trophy className="w-5 h-5" />
              </span>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">
                  รางวัลองค์การมาตรฐานดีเด่น ระดับเหรียญทอง
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย หน่วยวิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {subId === 'outstanding-club' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
          <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <span>การประเมินชมรมวิชาชีพดีเด่น</span>
          </h2>
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2">
            <p className="font-bold text-slate-900">
              อันดับ 1: ชมรมวิชาชีพช่างยนต์และยานยนต์ไฟฟ้า (คะแนนประเมิน 98.4%)
            </p>
            <p>
              อันดับ 2: ชมรมวิชาชีพช่างกลโรงงานฯ (คะแนนประเมิน 96.2%)
            </p>
            <p>
              อันดับ 3: ชมรมวิชาชีพการท่องเที่ยวและการโรงแรม (คะแนนประเมิน 95.0%)
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
