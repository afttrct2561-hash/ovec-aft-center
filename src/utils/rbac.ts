/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavTab, UserRole } from '../types';

export interface RoleMeta {
  role: UserRole;
  label: string;
  shortLabel: string;
  badgeStyle: string;
  defaultTab: NavTab;
  description: string;
}

export const ROLE_META: Record<UserRole, RoleMeta> = {
  admin1: {
    role: 'admin1',
    label: 'แอดมิน 1 (ผู้ดูแลระบบสูงสุด)',
    shortLabel: 'แอดมิน 1',
    badgeStyle: 'bg-purple-100 text-purple-900 border-purple-300',
    defaultTab: 'home',
    description: 'จัดการได้ทุกเมนู บัญชีผู้ใช้ สิทธิ์ระบบ และการประเมินทั้งหมด',
  },
  admin2: {
    role: 'admin2',
    label: 'แอดมิน 2 (ผู้ดูแลระบบรอง)',
    shortLabel: 'แอดมิน 2',
    badgeStyle: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    defaultTab: 'home',
    description: 'ดูแลบัญชีผู้ใช้ ตรวจสอบข้อมูลเอกสาร และบริหารจัดการระบบ',
  },
  staff: {
    role: 'staff',
    label: 'เจ้าหน้าที่งานแผนงาน',
    shortLabel: 'เจ้าหน้าที่งาน',
    badgeStyle: 'bg-blue-100 text-blue-900 border-blue-300',
    defaultTab: 'home',
    description: 'จัดการแบบฟอร์ม PDCA คลังเอกสาร โครงการ และคำขอประเมิน',
  },
  college: {
    role: 'college',
    label: 'ผู้รับผิดชอบหน่วย อวท. ระดับสถานศึกษา',
    shortLabel: 'สถานศึกษา',
    badgeStyle: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    defaultTab: 'home',
    description: 'กำกับดูแลภาพรวมหน่วย อวท. ตั้งค่าผู้เรียน และยื่นคำขอรับการประเมิน',
  },
  advisor: {
    role: 'advisor',
    label: 'ครูที่ปรึกษาชมรม',
    shortLabel: 'ครูที่ปรึกษา',
    badgeStyle: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    defaultTab: 'officialForms',
    description: 'ตรวจแบบฟอร์ม PDCA ของชมรม อัปโหลดหลักฐาน และติดตามสมาชิก',
  },
  club_sec: {
    role: 'club_sec',
    label: 'เลขาธิการชมรมวิชาชีพ',
    shortLabel: 'เลขาธิการชมรม',
    badgeStyle: 'bg-amber-100 text-amber-900 border-amber-300',
    defaultTab: 'officialForms',
    description: 'จัดทำแบบฟอร์มขออนุญาต รายงานผล และอัปโหลดเอกสารชมรม',
  },
  student: {
    role: 'student',
    label: 'นักเรียน/นักศึกษา สมาชิก อวท.',
    shortLabel: 'นักเรียน/นักศึกษา',
    badgeStyle: 'bg-rose-100 text-rose-900 border-rose-300',
    defaultTab: 'officialForms',
    description: 'กรอกและพิมพ์แบบฟอร์มเอกสาร อวท. และดูข้อมูลชมรม/คู่มือ',
  },
  evaluator: {
    role: 'evaluator',
    label: 'คณะกรรมการประเมิน สอศ.',
    shortLabel: 'กรรมการประเมิน',
    badgeStyle: 'bg-orange-100 text-orange-900 border-orange-300',
    defaultTab: 'evaluatorScoring',
    description: 'ตรวจประเมินให้คะแนน 5 องค์ประกอบ ตรวจสอบหลักฐาน และออกรายงาน SAR',
  },
};

export interface RolePermissions {
  isAdmin: boolean;
  canManageAccounts: boolean;
  canSwitchRolePreview: boolean;
  canScoreEvaluation: boolean;
  canSubmitEvaluation: boolean;
  canEditStudentCount: boolean;
  canManageEvidence: boolean;
  canDeleteEvidence: boolean;
  canUseSandboxTools: boolean;
  allowedTabs: NavTab[];
}

export function getRolePermissions(role: UserRole): RolePermissions {
  switch (role) {
    case 'admin1':
    case 'admin2':
      return {
        isAdmin: true,
        canManageAccounts: true,
        canSwitchRolePreview: true,
        canScoreEvaluation: true,
        canSubmitEvaluation: true,
        canEditStudentCount: true,
        canManageEvidence: true,
        canDeleteEvidence: true,
        canUseSandboxTools: true,
        allowedTabs: [
          'home',
          'generalInfo',
          'officialForms',
          'studentCount',
          'requestEval',
          'evaluatorScoring',
          'membersClubs',
          'evidenceArchive',
          'evalHistory',
          'accounts',
          'legalSecurity',
          'manual',
        ],
      };

    case 'college':
    case 'staff':
      return {
        isAdmin: false,
        canManageAccounts: false,
        canSwitchRolePreview: false,
        canScoreEvaluation: false,
        canSubmitEvaluation: true,
        canEditStudentCount: true,
        canManageEvidence: true,
        canDeleteEvidence: true,
        canUseSandboxTools: true,
        allowedTabs: [
          'home',
          'generalInfo',
          'officialForms',
          'studentCount',
          'requestEval',
          'membersClubs',
          'evidenceArchive',
          'evalHistory',
          'legalSecurity',
          'manual',
        ],
      };

    case 'advisor':
    case 'club_sec':
      return {
        isAdmin: false,
        canManageAccounts: false,
        canSwitchRolePreview: false,
        canScoreEvaluation: false,
        canSubmitEvaluation: false,
        canEditStudentCount: false,
        canManageEvidence: true,
        canDeleteEvidence: false,
        canUseSandboxTools: false,
        allowedTabs: [
          'home',
          'generalInfo',
          'officialForms',
          'membersClubs',
          'evidenceArchive',
          'evalHistory',
          'legalSecurity',
          'manual',
        ],
      };

    case 'student':
      return {
        isAdmin: false,
        canManageAccounts: false,
        canSwitchRolePreview: false,
        canScoreEvaluation: false,
        canSubmitEvaluation: false,
        canEditStudentCount: false,
        canManageEvidence: false,
        canDeleteEvidence: false,
        canUseSandboxTools: false,
        allowedTabs: [
          'home',
          'generalInfo',
          'officialForms',
          'membersClubs',
          'evalHistory',
          'legalSecurity',
          'manual',
        ],
      };

    case 'evaluator':
      return {
        isAdmin: false,
        canManageAccounts: false,
        canSwitchRolePreview: false,
        canScoreEvaluation: true,
        canSubmitEvaluation: false,
        canEditStudentCount: false,
        canManageEvidence: false,
        canDeleteEvidence: false,
        canUseSandboxTools: false,
        allowedTabs: [
          'home',
          'generalInfo',
          'evaluatorScoring',
          'evidenceArchive',
          'evalHistory',
          'legalSecurity',
          'manual',
        ],
      };

    default:
      return {
        isAdmin: false,
        canManageAccounts: false,
        canSwitchRolePreview: false,
        canScoreEvaluation: false,
        canSubmitEvaluation: false,
        canEditStudentCount: false,
        canManageEvidence: false,
        canDeleteEvidence: false,
        canUseSandboxTools: false,
        allowedTabs: ['home', 'generalInfo', 'officialForms', 'legalSecurity', 'manual'],
      };
  }
}

export function canAccessTab(role: UserRole, tab: NavTab): boolean {
  return getRolePermissions(role).allowedTabs.includes(tab);
}
