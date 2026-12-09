import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  FileText, 
  Briefcase, 
  FolderKanban, 
  Star, 
  CheckSquare, 
  Settings, 
  ChevronDown, 
  ChevronRight, 
  X,
  Building,
  UserCheck,
  ShieldCheck,
  Compass,
  FileCheck2,
  Grid
} from 'lucide-react';
import { ActiveMenu, NavTab } from '../types';
import { 
  PLAN_SUBMENUS, 
  GENERAL_SUBMENUS, 
  QUALITY_SUBMENUS 
} from '../data/mockData';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: any) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  uploadedDocsCountMap?: Record<string, number>;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  isOpenMobile,
  onCloseMobile,
  uploadedDocsCountMap = {},
}) => {
  // Collapsible dropdown states
  const [openPlan, setOpenPlan] = useState<boolean>(false);
  const [openGeneral, setOpenGeneral] = useState<boolean>(false);
  const [openQuality, setOpenQuality] = useState<boolean>(false);
  const [openUsers, setOpenUsers] = useState<boolean>(false);

  const handleNav = (tab: any) => {
    onSelectTab(tab);
    if (window.innerWidth < 1024) {
      onCloseMobile();
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar container matching exact screenshot */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-[69px] left-0 h-screen lg:h-[calc(100vh-69px)] w-64 bg-white text-slate-800 z-50 flex flex-col border-r border-slate-200 transition-transform duration-200 ease-in-out font-['Prompt',sans-serif] shadow-xs select-none ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top User Profile Card (Matching exact screenshot with Taksin Rayong Logo) */}
        <div className="p-3.5 border-b border-slate-200 bg-slate-50/50">
          <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 shadow-2xs hover:border-slate-300 transition cursor-pointer">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white p-0.5 border border-slate-200 shrink-0 shadow-xs">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
                  alt="วทอ.ตากสินระยอง"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="font-bold text-xs text-slate-900 truncate">
                  นางสาวปิยมาศ ธรรมหลวง
                </p>
                <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-500">
                  <UserCheck className="w-3 h-3 text-slate-400" />
                  <span className="truncate">ผู้บริหาร / เจ้าหน้าที่</span>
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1 scrollbar-thin text-xs sm:text-sm">
          
          {/* 1. หน้าแรก */}
          <button
            onClick={() => handleNav('home')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium transition cursor-pointer ${
              currentTab === 'home'
                ? 'bg-slate-100 text-[#0d2850] font-semibold'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Home className="w-4 h-4 text-slate-500" />
            <span>หน้าแรก</span>
          </button>

          {/* Section: ระบบบริหารจัดการ อวท. (Red Header in screenshot) */}
          <div className="pt-3 pb-1 px-3 text-[11px] font-bold text-[#b91c1c] tracking-wide">
            ระบบบริหารจัดการ อวท.
          </div>

          {/* 1.5 แบบฟอร์มเอกสารพร้อมพิมพ์ (21 แบบ) */}
          <button
            onClick={() => handleNav('officialForms')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium transition cursor-pointer ${
              currentTab === 'officialForms'
                ? 'bg-[#fef2f2] text-[#e11d48] font-bold border-l-4 border-[#e11d48]'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <FileText className={`w-4 h-4 shrink-0 ${currentTab === 'officialForms' ? 'text-[#e11d48]' : 'text-slate-500'}`} />
              <span className="truncate">กรอกแบบฟอร์มพร้อมพิมพ์</span>
            </div>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-rose-100 text-rose-800 font-bold shrink-0">
              21
            </span>
          </button>

          {/* 2. กำหนดจำนวนผู้เรียน (Active in screenshot) */}
          <button
            onClick={() => handleNav('studentCount')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium transition cursor-pointer ${
              currentTab === 'studentCount'
                ? 'bg-[#fef2f2] text-[#e11d48] font-bold border-l-4 border-[#e11d48]'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Users className={`w-4 h-4 ${currentTab === 'studentCount' ? 'text-[#e11d48]' : 'text-slate-500'}`} />
            <span>กำหนดจำนวนผู้เรียน</span>
          </button>

          {/* 3. ชมรมวิชาชีพและอื่นๆ */}
          <button
            onClick={() => handleNav('membersClubs')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium transition cursor-pointer ${
              currentTab === 'membersClubs'
                ? 'bg-slate-100 text-[#0d2850] font-bold'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Grid className="w-4 h-4 text-slate-500" />
            <span>ชมรมวิชาชีพและอื่นๆ</span>
          </button>

          {/* 4. แผนปฏิบัติกิจกรรม > */}
          <div>
            <button
              onClick={() => setOpenPlan(!openPlan)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-slate-500" />
                <span>แผนปฏิบัติกิจกรรม</span>
              </div>
              {openPlan ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
            </button>

            {openPlan && (
              <div className="ml-5 pl-2.5 border-l border-slate-200 space-y-0.5 py-1 text-xs">
                <button
                  onClick={() => handleNav('evidenceArchive')}
                  className="w-full text-left px-2 py-1.5 rounded text-blue-700 font-semibold hover:bg-blue-50 block truncate"
                >
                  ผป.1-1 ถึง ผป.9 ทั้งหมด
                </button>
                {PLAN_SUBMENUS.slice(0, 5).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleNav('evidenceArchive')}
                    className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate"
                  >
                    {p.code}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 5. สภาพทั่วไป > */}
          <div>
            <button
              onClick={() => setOpenGeneral(!openGeneral)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-slate-500" />
                <span>สภาพทั่วไป</span>
              </div>
              {openGeneral ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
            </button>

            {openGeneral && (
              <div className="ml-5 pl-2.5 border-l border-slate-200 space-y-0.5 py-1 text-xs">
                {GENERAL_SUBMENUS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleNav('home')}
                    className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate"
                  >
                    {g.code}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 6. รายงานผลโครงการ > */}
          <button
            onClick={() => handleNav('evidenceArchive')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium transition cursor-pointer ${
              currentTab === 'evidenceArchive'
                ? 'bg-slate-100 text-[#0d2850] font-bold'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <FolderKanban className="w-4 h-4 text-slate-500" />
              <span>รายงานผลโครงการ</span>
            </div>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600">
              5
            </span>
          </button>

          {/* 7. คุณภาพกิจกรรม > */}
          <div>
            <button
              onClick={() => setOpenQuality(!openQuality)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Star className="w-4 h-4 text-slate-500" />
                <span>คุณภาพกิจกรรม</span>
              </div>
              {openQuality ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
            </button>

            {openQuality && (
              <div className="ml-5 pl-2.5 border-l border-slate-200 space-y-0.5 py-1 text-xs">
                {QUALITY_SUBMENUS.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => handleNav('evalHistory')}
                    className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate"
                  >
                    {q.code}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 8. ยื่นขอรับการประเมิน (requestEval & Evaluator Scoring) */}
          <button
            onClick={() => handleNav('requestEval')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium transition cursor-pointer ${
              currentTab === 'requestEval' || currentTab === 'evaluatorScoring'
                ? 'bg-slate-100 text-[#0d2850] font-bold'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <CheckSquare className="w-4 h-4 text-slate-500" />
            <span>ยื่นขอรับการประเมิน</span>
          </button>

          {/* Section: การตั้งค่าระบบ (Red Header in screenshot) */}
          <div className="pt-4 pb-1 px-3 text-[11px] font-bold text-[#b91c1c] tracking-wide">
            การตั้งค่าระบบ
          </div>

          {/* 9. ข้อมูลผู้ใช้งาน > */}
          <div>
            <button
              onClick={() => setOpenUsers(!openUsers)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-slate-500" />
                <span>ข้อมูลผู้ใช้งาน</span>
              </div>
              {openUsers ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
            </button>

            {openUsers && (
              <div className="ml-5 pl-2.5 border-l border-slate-200 space-y-0.5 py-1 text-xs">
                <button
                  onClick={() => handleNav('membersClubs')}
                  className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate"
                >
                  ผู้ใช้งานชมรม
                </button>
                <button
                  onClick={() => handleNav('membersClubs')}
                  className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate"
                >
                  สมาชิกดีเด่นฯ
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Sidebar Footer with Logo and Institution badge */}
        <div className="p-3 border-t border-slate-200 bg-slate-50/80 flex items-center gap-2 text-xs">
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
            alt="โลโก้ วทอ.ตากสินระยอง"
            className="w-7 h-7 object-contain rounded-full border border-slate-200"
          />
          <div className="min-w-0 leading-tight">
            <p className="font-bold text-[11px] text-slate-800 truncate">
              วทอ.ตากสินระยอง
            </p>
            <p className="text-[10px] text-slate-500 truncate">
              อวท. ระดับสถานศึกษา
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
