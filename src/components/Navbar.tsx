import React from 'react';
import {
  Home,
  FileCheck2,
  Users,
  Archive,
  Award,
  BookOpen,
  Scale,
  Printer,
  FileText,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';
import { NavTab, UserRole } from '../types';
import { canAccessTab } from '../utils/rbac';

interface NavbarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  pendingReportsCount: number;
  uploadedDocsCount: number;
  currentRole: UserRole;
  onOpenPrintSAR: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  uploadedDocsCount,
  currentRole,
  onOpenPrintSAR,
}) => {
  const allNavItems = [
    {
      id: 'home' as NavTab,
      label: 'หน้าแรก',
      icon: Home,
      badge: null,
    },
    {
      id: 'generalInfo' as NavTab,
      label: 'สภาพทั่วไป',
      icon: Briefcase,
      badge: '6 หมวด',
      badgeColor: 'bg-blue-50 text-blue-800 border-blue-200',
    },
    {
      id: 'officialForms' as NavTab,
      label: 'แบบฟอร์มเอกสาร (พร้อมพิมพ์)',
      icon: FileText,
      badge: '21 แบบ',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-300 font-bold',
    },
    {
      id: 'studentCount' as NavTab,
      label: 'กำหนดจำนวนผู้เรียน',
      sublabel: '(ขนาด S: 418 คน)',
      icon: Users,
      badge: '418 คน',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-300 font-bold',
    },
    {
      id: 'requestEval' as NavTab,
      label: 'ยื่นคำขอรับการประเมิน',
      sublabel: '(requestEval)',
      icon: FileCheck2,
      badge: 'ปี 2568',
      badgeColor: 'bg-amber-500/20 text-amber-900 border-amber-300',
    },
    {
      id: 'evaluatorScoring' as NavTab,
      label: 'ระบบตรวจประเมิน',
      sublabel: '(Evaluator)',
      icon: Scale,
      badge: currentRole === 'evaluator' ? 'สิทธิ์กรรมการ' : '5 ตัวชี้วัด',
      badgeColor:
        currentRole === 'evaluator'
          ? 'bg-amber-100 text-amber-900 border-amber-400 font-bold'
          : 'bg-blue-100 text-blue-800 border-blue-200',
      highlight: currentRole === 'evaluator',
    },
    {
      id: 'membersClubs' as NavTab,
      label: 'ข้อมูลสมาชิก & ชมรม',
      icon: Users,
      badge: '9 ชมรม',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    },
    {
      id: 'evidenceArchive' as NavTab,
      label: 'คลังเอกสารหลักฐาน',
      icon: Archive,
      badge: uploadedDocsCount > 0 ? `${uploadedDocsCount} ไฟล์` : 'ผป.1-9',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    },
    {
      id: 'evalHistory' as NavTab,
      label: 'ผลการประเมินย้อนหลัง',
      icon: Award,
      badge: '3 ปี',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    },
  {
      id: 'accounts' as NavTab,
      label: 'จัดการสิทธิ์ & บัญชีผู้ใช้',
      sublabel: '(Admin)',
      icon: ShieldCheck,
      badge: 'สิทธิ์แอดมิน',
      badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-bold',
    },
    {
      id: 'legalSecurity' as NavTab,
      label: 'PDPA & ความปลอดภัย',
      icon: ShieldCheck,
      badge: 'พ.ร.บ.',
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
    },
    {
      id: 'manual' as NavTab,
      label: 'คู่มือการใช้งานระบบ',
      icon: BookOpen,
      badge: null,
    },
  ];

  const visibleNavItems = allNavItems.filter((item) =>
    canAccessTab(currentRole, item.id)
  );

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between overflow-x-auto scrollbar-none py-1.5 gap-1 sm:gap-2">
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg font-['Prompt',sans-serif] text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#0d2850] text-white shadow-xs'
                      : item.highlight
                      ? 'bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100'
                      : 'text-slate-600 hover:text-[#0d2850] hover:bg-[#e0e7ff]/40'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive
                        ? 'text-amber-400'
                        : item.highlight
                        ? 'text-[#d97706]'
                        : 'text-slate-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                  {item.sublabel && (
                    <span
                      className={`text-[10px] font-mono hidden md:inline ${
                        isActive ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    >
                      {item.sublabel}
                    </span>
                  )}
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-sans font-medium border ${
                        isActive
                          ? 'bg-amber-400 text-[#0d2850] border-amber-300 font-bold'
                          : `${item.badgeColor}`
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={onOpenPrintSAR}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold font-['Prompt',sans-serif] border border-slate-300 transition cursor-pointer shrink-0"
            title="พิมพ์แบบคำขอและรายงานผลการประเมินตนเองทางการ (SAR)"
          >
            <Printer className="w-3.5 h-3.5 text-[#d97706]" />
            <span>พิมพ์รายงาน SAR</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
