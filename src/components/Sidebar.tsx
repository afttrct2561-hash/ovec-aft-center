import React, { useState } from 'react';
import {
  Home,
  Users,
  FileText,
  Briefcase,
  FolderKanban,
  Star,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  UserCheck,
  Grid,
  ShieldCheck,
  LogOut,
  Scale,
} from 'lucide-react';
import { GeneralSectionId, NavTab, SystemAccountRecord, UserRole } from '../types';
import {
  PLAN_SUBMENUS,
  GENERAL_SUBMENUS,
  QUALITY_SUBMENUS,
} from '../data/mockData';
import { canAccessTab, ROLE_META } from '../utils/rbac';

interface SidebarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  activeGeneralSection: GeneralSectionId;
  onSelectGeneralSection: (section: GeneralSectionId) => void;
  onSelectPlanSubmenu: (subId: string) => void;
  onSelectQualitySection: (id: string, title: string) => void;
  onSelectUsersSubTab: (subTab: 'club-users' | 'outstanding-members') => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  currentUser: SystemAccountRecord;
  effectiveRole: UserRole;
  projectsCount: number;
  onOpenProfileModal: () => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  activeGeneralSection,
  onSelectGeneralSection,
  onSelectPlanSubmenu,
  onSelectQualitySection,
  onSelectUsersSubTab,
  isOpenMobile,
  onCloseMobile,
  currentUser,
  effectiveRole,
  projectsCount,
  onOpenProfileModal,
  onLogout,
}) => {
  const [openPlan, setOpenPlan] = useState<boolean>(false);
  const [openGeneral, setOpenGeneral] = useState<boolean>(true);
  const [openQuality, setOpenQuality] = useState<boolean>(false);
  const [openUsers, setOpenUsers] = useState<boolean>(false);

  const roleMeta = ROLE_META[effectiveRole];

  const closeMobileIfNeeded = () => {
    if (window.innerWidth < 1024) {
      onCloseMobile();
    }
  };

  const handleNav = (tab: NavTab) => {
    onSelectTab(tab);
    closeMobileIfNeeded();
  };

  return (
    <>
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 lg:top-[69px] left-0 h-screen lg:h-[calc(100vh-69px)] w-64 bg-white text-slate-800 z-50 flex flex-col border-r border-slate-200 transition-transform duration-200 ease-in-out font-['Prompt',sans-serif] shadow-xs select-none ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top User Profile Card (Dynamic from currentUser) */}
        <div className="p-3.5 border-b border-slate-200 bg-slate-50/50">
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="w-full text-left flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 shadow-2xs hover:border-[#0d2850] transition cursor-pointer"
            title="คลิกเพื่อดูข้อมูลส่วนตัวหรือเปลี่ยนรหัสผ่าน"
          >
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
                  {currentUser.fullName}
                </p>
                <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-500">
                  <UserCheck className="w-3 h-3 text-blue-600 shrink-0" />
                  <span className="truncate">{roleMeta?.shortLabel || currentUser.roleLabel}</span>
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1 scrollbar-thin text-xs sm:text-sm">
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

          <div className="pt-3 pb-1 px-3 text-[11px] font-bold text-[#b91c1c] tracking-wide">
            ระบบบริหารจัดการ อวท.
          </div>

          {canAccessTab(effectiveRole, 'officialForms') && (
            <button
              onClick={() => handleNav('officialForms')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium transition cursor-pointer ${
                currentTab === 'officialForms'
                  ? 'bg-[#fef2f2] text-[#e11d48] font-bold border-l-4 border-[#e11d48]'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText
                  className={`w-4 h-4 shrink-0 ${
                    currentTab === 'officialForms' ? 'text-[#e11d48]' : 'text-slate-500'
                  }`}
                />
                <span className="truncate">กรอกแบบฟอร์มพร้อมพิมพ์</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-rose-100 text-rose-800 font-bold shrink-0">
                21
              </span>
            </button>
          )}

          {canAccessTab(effectiveRole, 'studentCount') && (
            <button
              onClick={() => handleNav('studentCount')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium transition cursor-pointer ${
                currentTab === 'studentCount'
                  ? 'bg-[#fef2f2] text-[#e11d48] font-bold border-l-4 border-[#e11d48]'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Users
                className={`w-4 h-4 ${
                  currentTab === 'studentCount' ? 'text-[#e11d48]' : 'text-slate-500'
                }`}
              />
              <span>กำหนดจำนวนผู้เรียน</span>
            </button>
          )}

          {canAccessTab(effectiveRole, 'membersClubs') && (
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
          )}

          {canAccessTab(effectiveRole, 'evidenceArchive') && (
            <>
              <div>
                <button
                  onClick={() => setOpenPlan(!openPlan)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-slate-500" />
                    <span>แผนปฏิบัติกิจกรรม</span>
                  </div>
                  {openPlan ? (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {openPlan && (
                  <div className="ml-5 pl-2.5 border-l border-slate-200 space-y-0.5 py-1 text-xs">
                    <button
                      onClick={() => {
                        onSelectPlanSubmenu('all');
                        closeMobileIfNeeded();
                      }}
                      className="w-full text-left px-2 py-1.5 rounded text-blue-700 font-semibold hover:bg-blue-50 block truncate cursor-pointer"
                    >
                      ผป.1-1 ถึง ผป.9 ทั้งหมด
                    </button>
                    {PLAN_SUBMENUS.slice(0, 5).map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          onSelectPlanSubmenu(p.id);
                          closeMobileIfNeeded();
                        }}
                        className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate cursor-pointer"
                      >
                        {p.code}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  onSelectPlanSubmenu('projectReports');
                  closeMobileIfNeeded();
                }}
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
                  {projectsCount}
                </span>
              </button>
            </>
          )}

          {canAccessTab(effectiveRole, 'generalInfo') && (
            <div>
              <button
                onClick={() => setOpenGeneral(!openGeneral)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium transition cursor-pointer ${
                  currentTab === 'generalInfo'
                    ? 'bg-slate-100 text-[#0d2850] font-bold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Briefcase
                    className={`w-4 h-4 ${
                      currentTab === 'generalInfo' ? 'text-[#0d2850]' : 'text-slate-500'
                    }`}
                  />
                  <span>สภาพทั่วไป</span>
                </div>
                {openGeneral ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {openGeneral && (
                <div className="ml-5 pl-2.5 border-l border-slate-200 space-y-0.5 py-1 text-xs">
                  {GENERAL_SUBMENUS.map((g) => {
                    const isSubActive =
                      currentTab === 'generalInfo' && activeGeneralSection === g.id;
                    return (
                      <button
                        key={g.id}
                        onClick={() => {
                          onSelectGeneralSection(g.id as GeneralSectionId);
                          closeMobileIfNeeded();
                        }}
                        className={`w-full text-left px-2 py-1.5 rounded block truncate transition cursor-pointer ${
                          isSubActive
                            ? 'bg-[#0d2850] text-white font-semibold'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {g.code}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {canAccessTab(effectiveRole, 'evalHistory') && (
            <div>
              <button
                onClick={() => setOpenQuality(!openQuality)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Star className="w-4 h-4 text-slate-500" />
                  <span>คุณภาพกิจกรรม</span>
                </div>
                {openQuality ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {openQuality && (
                <div className="ml-5 pl-2.5 border-l border-slate-200 space-y-0.5 py-1 text-xs">
                  {QUALITY_SUBMENUS.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => {
                        onSelectQualitySection(q.id, q.title);
                        closeMobileIfNeeded();
                      }}
                      className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate cursor-pointer"
                    >
                      {q.code}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {canAccessTab(effectiveRole, 'requestEval') && (
            <button
              onClick={() => handleNav('requestEval')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium transition cursor-pointer ${
                currentTab === 'requestEval'
                  ? 'bg-slate-100 text-[#0d2850] font-bold'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <CheckSquare className="w-4 h-4 text-slate-500" />
              <span>ยื่นขอรับการประเมิน</span>
            </button>
          )}

          {canAccessTab(effectiveRole, 'evaluatorScoring') && (
            <button
              onClick={() => handleNav('evaluatorScoring')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium transition cursor-pointer ${
                currentTab === 'evaluatorScoring'
                  ? 'bg-amber-50 text-amber-900 font-bold border-l-4 border-[#d97706]'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Scale className="w-4 h-4 text-[#d97706]" />
              <span>ระบบตรวจประเมิน (กรรมการ)</span>
            </button>
          )}

          <div className="pt-4 pb-1 px-3 text-[11px] font-bold text-[#b91c1c] tracking-wide">
            การตั้งค่าระบบ
          </div>

          {canAccessTab(effectiveRole, 'accounts') && (
            <button
              onClick={() => handleNav('accounts')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium transition cursor-pointer ${
                currentTab === 'accounts'
                  ? 'bg-indigo-50 text-indigo-900 font-bold border-l-4 border-indigo-600'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>จัดการสิทธิ์ & บัญชีผู้ใช้</span>
            </button>
          )}

          {canAccessTab(effectiveRole, 'legalSecurity') && (
            <button
              onClick={() => handleNav('legalSecurity')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium transition cursor-pointer ${
                currentTab === 'legalSecurity'
                  ? 'bg-emerald-50 text-emerald-900 font-bold border-l-4 border-emerald-600'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">PDPA &amp; ความปลอดภัย</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 font-bold shrink-0">
                พ.ร.บ.
              </span>
            </button>
          )}

          {canAccessTab(effectiveRole, 'membersClubs') && (
            <div>
              <button
                onClick={() => setOpenUsers(!openUsers)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-slate-500" />
                  <span>ข้อมูลผู้ใช้งานชมรม</span>
                </div>
                {openUsers ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {openUsers && (
                <div className="ml-5 pl-2.5 border-l border-slate-200 space-y-0.5 py-1 text-xs">
                  <button
                    onClick={() => {
                      onSelectUsersSubTab('club-users');
                      closeMobileIfNeeded();
                    }}
                    className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate cursor-pointer"
                  >
                    ผู้ใช้งานชมรม
                  </button>
                  <button
                    onClick={() => {
                      onSelectUsersSubTab('outstanding-members');
                      closeMobileIfNeeded();
                    }}
                    className="w-full text-left px-2 py-1 rounded text-slate-600 hover:bg-slate-100 block truncate cursor-pointer"
                  >
                    สมาชิกดีเด่นฯ
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar Footer with Logout */}
        <div className="p-3 border-t border-slate-200 bg-slate-50/80 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
              alt="โลโก้ วทอ.ตากสินระยอง"
              className="w-7 h-7 object-contain rounded-full border border-slate-200 shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <p className="font-bold text-[11px] text-slate-800 truncate">
                {currentUser.username}
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                {currentUser.departmentOrClub}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-100 transition cursor-pointer shrink-0"
            title="ออกจากระบบ"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </>
  );
};
