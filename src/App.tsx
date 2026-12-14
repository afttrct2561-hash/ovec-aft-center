import React, { useState, useEffect } from 'react';
import { SecurityBar } from './components/SecurityBar';
import { Header } from './components/Header';
import { Navbar } from './components/Navbar';
import { SandboxToolBar } from './components/SandboxToolBar';
import { DashboardView } from './components/DashboardView';
import { RequestEvalView } from './components/RequestEvalView';
import { EvaluatorScoringView } from './components/EvaluatorScoringView';
import { EvidenceArchiveView } from './components/EvidenceArchiveView';
import { UsersView } from './components/UsersView';
import { EvalHistoryView } from './components/EvalHistoryView';
import { ManualView } from './components/ManualView';
import { PrintSARReportView } from './components/PrintSARReportView';
import { Sidebar } from './components/Sidebar';
import { StudentCountView } from './components/StudentCountView';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { SystemAccountsView } from './components/SystemAccountsView';
import { GASConfigModal } from './components/GASConfigModal';
import { OfficialFormsView } from './components/OfficialFormsView';
import { OfficialFormPages } from './components/forms/OfficialFormPages';
import { LoginView } from './components/LoginView';
import { ChangePasswordModal } from './components/ChangePasswordModal';
import { PDPAConsentModal } from './components/PDPAConsentModal';
import { LegalComplianceView } from './components/LegalComplianceView';
import { GeneralInfoView } from './components/GeneralInfoView';
import {
  DEFAULT_OFFICIAL_FORMS_STATE,
  OfficialFormId,
  OfficialFormsState,
} from './types/forms';

import {
  NavTab,
  UserRole,
  ProjectItem,
  UploadedFileRecord,
  ClubUserRecord,
  OutstandingMemberRecord,
  EvaluationRequest,
  StandardCriteriaItem,
  EvaluationItemStatus,
  SandboxBackupData,
  SystemAccountRecord,
  PDPAConsentRecord,
  DSARRequest,
  DSARRequestType,
  OIAInfoRequest,
  SecurityAuditLog,
  SecuritySeverity,
  GeneralSectionId,
} from './types';

import {
  INITIAL_PROJECTS,
  SAMPLE_UPLOADED_FILES,
  SAMPLE_CLUB_USERS,
  SAMPLE_OUTSTANDING_MEMBERS,
  INITIAL_EVAL_REQUESTS,
  DEFAULT_STANDARD_CRITERIA,
  GENERAL_SUBMENUS,
} from './data/mockData';
import { INITIAL_SYSTEM_ACCOUNTS } from './data/mockAccounts';
import { canAccessTab, getRolePermissions, ROLE_META } from './utils/rbac';
import {
  IDLE_TIMEOUT_MS,
  IDLE_WARNING_MS,
  PDPA_POLICY_VERSION,
  appendSecurityAuditLog,
  clearSessionSignature,
  createSessionSignature,
  getSecurityAuditLogs,
  hashPassword,
  sanitizeTextInput,
  saveSessionSignature,
  verifySessionSignature,
} from './utils/security';

const SESSION_STORAGE_KEY = 'aft_center_session_user_id';
const PDPA_CONSENTS_STORAGE_KEY = 'aft_pdpa_consents';
const DSAR_STORAGE_KEY = 'aft_pdpa_dsar_requests';
const OIA_STORAGE_KEY = 'aft_oia_requests';

function formatNowTimestamp(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

function loadNormalizedAccounts(): SystemAccountRecord[] {
  const saved = localStorage.getItem('aft_center_accounts');
  if (!saved) return INITIAL_SYSTEM_ACCOUNTS;
  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_SYSTEM_ACCOUNTS;
    }
    return parsed.map((acc: SystemAccountRecord) => {
      if (acc.passwordHash && acc.passwordSalt) {
        const cleaned = { ...acc };
        delete cleaned.password;
        return cleaned;
      }
      if (acc.password) return acc;
      const seed = INITIAL_SYSTEM_ACCOUNTS.find((s) => s.id === acc.id || s.username === acc.username);
      return {
        ...acc,
        password: seed?.password || '123456',
      };
    });
  } catch {
    return INITIAL_SYSTEM_ACCOUNTS;
  }
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [selectedYear, setSelectedYear] = useState<string>('2569');
  const [previewRole, setPreviewRole] = useState<UserRole | null>(null);
  const [isPrintSAROpen, setIsPrintSAROpen] = useState<boolean>(false);
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState<boolean>(false);
  const [isGASConfigOpen, setIsGASConfigOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [selectedFormId, setSelectedFormId] = useState<OfficialFormId>('memo-plan');
  const [generalSection, setGeneralSection] = useState<GeneralSectionId>('org-status');
  const [archivePlanTrigger, setArchivePlanTrigger] = useState<{ subId: string; seq: number } | null>(null);
  const [usersSubTabTrigger, setUsersSubTabTrigger] = useState<{
    tab: 'club-users' | 'outstanding-members';
    seq: number;
  } | null>(null);
  const [qualityFocus, setQualityFocus] = useState<{ id: string; title: string; seq: number } | null>(null);
  const [idleCountdownSeconds, setIdleCountdownSeconds] = useState<number | null>(null);
  const lastActivityRef = React.useRef<number>(Date.now());

  // Authenticated session user ID (null = show LoginView)
  const [sessionUserId, setSessionUserId] = useState<string | null>(() => {
    return (
      localStorage.getItem(SESSION_STORAGE_KEY) ||
      sessionStorage.getItem(SESSION_STORAGE_KEY) ||
      null
    );
  });

  const [auditLogs, setAuditLogs] = useState<SecurityAuditLog[]>(() => getSecurityAuditLogs());

  const [pdpaConsents, setPdpaConsents] = useState<Record<string, PDPAConsentRecord>>(() => {
    try {
      const raw = localStorage.getItem(PDPA_CONSENTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [dsarRequests, setDsarRequests] = useState<DSARRequest[]>(() => {
    try {
      const raw = localStorage.getItem(DSAR_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [oiaRequests, setOiaRequests] = useState<OIAInfoRequest[]>(() => {
    try {
      const raw = localStorage.getItem(OIA_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [officialFormsData, setOfficialFormsData] = useState<OfficialFormsState>(() => {
    const saved = localStorage.getItem('aft_official_forms_data');
    if (saved) {
      try {
        return { ...DEFAULT_OFFICIAL_FORMS_STATE, ...JSON.parse(saved) };
      } catch {
        return DEFAULT_OFFICIAL_FORMS_STATE;
      }
    }
    return DEFAULT_OFFICIAL_FORMS_STATE;
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem('aft_center_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_PROJECTS;
      }
    }
    return INITIAL_PROJECTS;
  });

  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileRecord[]>(() => {
    const saved = localStorage.getItem('aft_center_files');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return SAMPLE_UPLOADED_FILES;
      }
    }
    return SAMPLE_UPLOADED_FILES;
  });

  const [clubUsers, setClubUsers] = useState<ClubUserRecord[]>(() => {
    const saved = localStorage.getItem('aft_center_club_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [outstandingMembers, setOutstandingMembers] = useState<OutstandingMemberRecord[]>(() => {
    const saved = localStorage.getItem('aft_center_members');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [evaluationRequests, setEvaluationRequests] = useState<EvaluationRequest[]>(() => {
    const saved = localStorage.getItem('aft_center_eval_reqs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_EVAL_REQUESTS;
      }
    }
    return INITIAL_EVAL_REQUESTS;
  });

  const [criteriaList, setCriteriaList] = useState<StandardCriteriaItem[]>(() => {
    const saved = localStorage.getItem('aft_center_criteria');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_STANDARD_CRITERIA;
      }
    }
    return DEFAULT_STANDARD_CRITERIA;
  });

  const [accounts, setAccounts] = useState<SystemAccountRecord[]>(loadNormalizedAccounts);

  // Derive authenticated user from accounts list
  const currentUser =
    accounts.find((acc) => acc.id === sessionUserId && acc.status === 'ปกติ') || null;

  const actualPermissions = currentUser
    ? getRolePermissions(currentUser.role)
    : null;

  const effectiveRole: UserRole =
    currentUser && previewRole && actualPermissions?.canSwitchRolePreview
      ? previewRole
      : currentUser?.role || 'student';

  const effectivePermissions = getRolePermissions(effectiveRole);

  const recordSecurityEvent = (
    actor: string,
    action: string,
    category: SecurityAuditLog['category'],
    severity: SecuritySeverity,
    detail: string
  ) => {
    const updated = appendSecurityAuditLog(actor, action, category, severity, detail);
    setAuditLogs(updated);
  };

  // Auto-migrate any plaintext passwords to salted SHA-256 hashes (zero plaintext in localStorage)
  useEffect(() => {
    const needsMigration = accounts.some((a) => !a.passwordHash || !a.passwordSalt || Boolean(a.password));
    if (!needsMigration) return;

    let cancelled = false;
    const migrate = async () => {
      const migrated = await Promise.all(
        accounts.map(async (acc) => {
          if (acc.passwordHash && acc.passwordSalt) {
            const copy = { ...acc };
            delete copy.password;
            return copy;
          }
          const rawPass = acc.password || '123456';
          const hashed = await hashPassword(rawPass);
          const copy: SystemAccountRecord = {
            ...acc,
            passwordHash: hashed.hash,
            passwordSalt: hashed.salt,
            mustChangePassword: false,
          };
          delete copy.password;
          return copy;
        })
      );
      if (!cancelled) {
        setAccounts(migrated);
      }
    };
    void migrate();
    return () => {
      cancelled = true;
    };
  }, [accounts]);

  // Verify tamper-evident Session Integrity Signature on load / user change
  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;
    const verify = async () => {
      const useLocal = Boolean(localStorage.getItem(SESSION_STORAGE_KEY));
      const valid = await verifySessionSignature(currentUser.id, currentUser.role, useLocal);
      if (!valid && !cancelled) {
        recordSecurityEvent(
          currentUser.username,
          'ตรวจพบการแก้ไข Session โดยไม่ผ่านการยืนยันตัวตน',
          'defense',
          'critical',
          'ลายเซ็น Session ไม่ตรงกับบัญชีในเครื่อง ระบบยุติเซสชันอัตโนมัติเพื่อความปลอดภัย'
        );
        clearSessionSignature();
        localStorage.removeItem(SESSION_STORAGE_KEY);
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        setSessionUserId(null);
        setPreviewRole(null);
      }
    };
    void verify();
    return () => {
      cancelled = true;
    };
  }, [currentUser?.id, currentUser?.role]);

  // 30-Minute Idle Auto-Logout + 60s Warning Guard
  useEffect(() => {
    if (!currentUser) {
      setIdleCountdownSeconds(null);
      return;
    }

    lastActivityRef.current = Date.now();

    const bumpActivity = () => {
      lastActivityRef.current = Date.now();
      setIdleCountdownSeconds((prev) => (prev !== null ? null : prev));
    };

    const events = ['mousemove', 'keydown', 'mousedown', 'touchstart', 'scroll'];
    events.forEach((ev) => window.addEventListener(ev, bumpActivity, { passive: true }));

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - lastActivityRef.current;
      if (elapsed >= IDLE_TIMEOUT_MS) {
        recordSecurityEvent(
          currentUser.username,
          'ออกจากระบบอัตโนมัติ (Idle Session Timeout 30 นาที)',
          'auth',
          'info',
          'ไม่มีการใช้งานระบบเกินระยะเวลาที่กำหนด ระบบตัดการเชื่อมต่อเพื่อคุ้มครองข้อมูล PDPA'
        );
        clearSessionSignature();
        localStorage.removeItem(SESSION_STORAGE_KEY);
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        setSessionUserId(null);
        setPreviewRole(null);
        setIsProfileModalOpen(false);
        setIsSidebarOpenMobile(false);
        setIdleCountdownSeconds(null);
      } else if (elapsed >= IDLE_TIMEOUT_MS - IDLE_WARNING_MS) {
        setIdleCountdownSeconds(Math.max(1, Math.ceil((IDLE_TIMEOUT_MS - elapsed) / 1000)));
      }
    }, 1000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, bumpActivity));
      window.clearInterval(interval);
    };
  }, [currentUser?.id]);

  // Persist states to localStorage
  useEffect(() => {
    localStorage.setItem('aft_center_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('aft_center_files', JSON.stringify(uploadedFiles));
  }, [uploadedFiles]);

  useEffect(() => {
    localStorage.setItem('aft_center_club_users', JSON.stringify(clubUsers));
  }, [clubUsers]);

  useEffect(() => {
    localStorage.setItem('aft_center_members', JSON.stringify(outstandingMembers));
  }, [outstandingMembers]);

  useEffect(() => {
    localStorage.setItem('aft_center_eval_reqs', JSON.stringify(evaluationRequests));
  }, [evaluationRequests]);

  useEffect(() => {
    localStorage.setItem('aft_center_criteria', JSON.stringify(criteriaList));
  }, [criteriaList]);

  useEffect(() => {
    const sanitized = accounts.map((acc) => {
      if (!acc.passwordHash || !acc.passwordSalt) return acc;
      const copy = { ...acc };
      delete copy.password;
      return copy;
    });
    localStorage.setItem('aft_center_accounts', JSON.stringify(sanitized));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem(PDPA_CONSENTS_STORAGE_KEY, JSON.stringify(pdpaConsents));
  }, [pdpaConsents]);

  useEffect(() => {
    localStorage.setItem(DSAR_STORAGE_KEY, JSON.stringify(dsarRequests));
  }, [dsarRequests]);

  useEffect(() => {
    localStorage.setItem(OIA_STORAGE_KEY, JSON.stringify(oiaRequests));
  }, [oiaRequests]);

  useEffect(() => {
    try {
      localStorage.setItem('aft_official_forms_data', JSON.stringify(officialFormsData));
    } catch {
      // Ignore quota exceeded if large photos are uploaded
    }
  }, [officialFormsData]);

  // Enforce RBAC route guard whenever user or effective role changes
  useEffect(() => {
    if (!currentUser) return;
    if (!canAccessTab(effectiveRole, currentTab)) {
      setCurrentTab(ROLE_META[effectiveRole]?.defaultTab || 'home');
    }
  }, [currentUser, effectiveRole, currentTab]);

  // Auth Handlers
  const handleLoginSuccess = async (account: SystemAccountRecord, rememberSession: boolean) => {
    const timestamp = formatNowTimestamp();
    const sig = await createSessionSignature(account.id, account.role);
    saveSessionSignature(sig, rememberSession);

    setAccounts((prev) =>
      prev.map((a) => (a.id === account.id ? { ...a, lastLogin: timestamp } : a))
    );

    if (rememberSession) {
      localStorage.setItem(SESSION_STORAGE_KEY, account.id);
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
      sessionStorage.setItem(SESSION_STORAGE_KEY, account.id);
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }

    lastActivityRef.current = Date.now();
    setSessionUserId(account.id);
    setPreviewRole(null);
    setCurrentTab(ROLE_META[account.role]?.defaultTab || 'home');

    recordSecurityEvent(
      account.username,
      'เข้าสู่ระบบสำเร็จ',
      'auth',
      'info',
      `เข้าสู่ระบบด้วยสิทธิ์ ${ROLE_META[account.role]?.shortLabel || account.role} (${account.fullName})`
    );
  };

  const handleLogout = () => {
    if (currentUser) {
      recordSecurityEvent(
        currentUser.username,
        'ออกจากระบบด้วยตนเอง',
        'auth',
        'info',
        `ผู้ใช้งาน ${currentUser.fullName} ออกจากระบบเรียบร้อยแล้ว`
      );
    }
    clearSessionSignature();
    localStorage.removeItem(SESSION_STORAGE_KEY);
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    setSessionUserId(null);
    setPreviewRole(null);
    setIsProfileModalOpen(false);
    setIsSidebarOpenMobile(false);
    setIdleCountdownSeconds(null);
  };

  const handleSwitchAccount = (account: SystemAccountRecord) => {
    const useLocal = Boolean(localStorage.getItem(SESSION_STORAGE_KEY));
    if (currentUser) {
      recordSecurityEvent(
        currentUser.username,
        'สลับบัญชีเข้าใช้งานในนามผู้ใช้อื่น',
        'rbac',
        'warning',
        `เปลี่ยนจาก ${currentUser.username} ไปยัง ${account.username} (${account.roleLabel})`
      );
    }
    void handleLoginSuccess(account, useLocal);
  };

  const handleUpdateUserPassword = async (accountId: string, newPassword: string) => {
    const hashed = await hashPassword(newPassword);
    const target = accounts.find((a) => a.id === accountId);
    setAccounts((prev) =>
      prev.map((a) => {
        if (a.id !== accountId) return a;
        const copy: SystemAccountRecord = {
          ...a,
          passwordHash: hashed.hash,
          passwordSalt: hashed.salt,
          mustChangePassword: false,
        };
        delete copy.password;
        return copy;
      })
    );
    recordSecurityEvent(
      target?.username || accountId,
      'เปลี่ยนรหัสผ่านส่วนตัวสำเร็จ',
      'auth',
      'info',
      'อัปเดตรหัสผ่านใหม่พร้อมเข้ารหัส SHA-256 Salted เรียบร้อยแล้ว'
    );
  };

  // PDPA & OIA Handlers
  const handleAcceptPDPA = (activityMediaAccepted: boolean) => {
    if (!currentUser) return;
    const rec: PDPAConsentRecord = {
      userId: currentUser.id,
      username: currentUser.username,
      policyVersion: PDPA_POLICY_VERSION,
      acceptedAt: formatNowTimestamp(),
      essentialAccepted: true,
      activityMediaAccepted,
    };
    setPdpaConsents((prev) => ({ ...prev, [currentUser.id]: rec }));
    recordSecurityEvent(
      currentUser.username,
      'บันทึกความยินยอมตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)',
      'pdpa',
      'info',
      `เวอร์ชัน ${PDPA_POLICY_VERSION} • เผยแพร่ภาพ/ผลงานกิจกรรม: ${activityMediaAccepted ? 'ยินยอม' : 'ไม่ยินยอม'}`
    );
  };

  const handleSubmitDSAR = (type: DSARRequestType, details: string) => {
    if (!currentUser) return;
    const trackingNo = `DSAR-${new Date().getFullYear() + 543}-${String(dsarRequests.length + 1).padStart(4, '0')}`;
    const req: DSARRequest = {
      id: `dsar-${Date.now()}`,
      trackingNo,
      requesterUserId: currentUser.id,
      requesterName: currentUser.fullName,
      requesterUsername: currentUser.username,
      requestType: type,
      details: sanitizeTextInput(details, 1000),
      status: 'รอดำเนินการ',
      submittedAt: formatNowTimestamp(),
    };
    setDsarRequests((prev) => [req, ...prev]);
    recordSecurityEvent(
      currentUser.username,
      `ยื่นคำร้องใช้สิทธิเจ้าของข้อมูล (${type})`,
      'pdpa',
      'info',
      `เลขคำร้อง ${trackingNo}`
    );
  };

  const handleUpdateDSARStatus = (
    id: string,
    status: DSARRequest['status'],
    adminNote: string
  ) => {
    if (!currentUser) return;
    setDsarRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              adminNote: sanitizeTextInput(adminNote, 500),
            }
          : r
      )
    );
    recordSecurityEvent(
      currentUser.username,
      `พิจารณาคำร้อง DSAR (${status})`,
      'pdpa',
      'info',
      `คำร้อง ${id} • หมายเหตุ: ${sanitizeTextInput(adminNote, 150) || '-'}`
    );
  };

  const handleSubmitOIA = (
    sectionRef: OIAInfoRequest['sectionRef'],
    topic: string,
    purpose: string
  ) => {
    if (!currentUser) return;
    const trackingNo = `OIA-${new Date().getFullYear() + 543}-${String(oiaRequests.length + 1).padStart(4, '0')}`;
    const req: OIAInfoRequest = {
      id: `oia-${Date.now()}`,
      trackingNo,
      requesterName: currentUser.fullName,
      requesterContact: `${currentUser.email || currentUser.username} (${ROLE_META[currentUser.role]?.shortLabel || currentUser.roleLabel})`,
      sectionRef,
      topic: sanitizeTextInput(topic, 200),
      purpose: sanitizeTextInput(purpose, 800),
      status: 'รับคำขอแล้ว',
      submittedAt: formatNowTimestamp(),
    };
    setOiaRequests((prev) => [req, ...prev]);
    recordSecurityEvent(
      currentUser.username,
      `ยื่นคำขอข้อมูลข่าวสารของราชการ (${sectionRef})`,
      'oia',
      'info',
      `หัวข้อ: ${req.topic} (${trackingNo})`
    );
  };

  const handleUpdateOIAStatus = (
    id: string,
    status: OIAInfoRequest['status'],
    officerRemark: string
  ) => {
    if (!currentUser) return;
    setOiaRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              officerRemark: sanitizeTextInput(officerRemark, 500),
            }
          : r
      )
    );
    recordSecurityEvent(
      currentUser.username,
      `อัปเดตสถานะคำขอข้อมูลข่าวสารฯ (${status})`,
      'oia',
      'info',
      `คำขอ ${id}`
    );
  };

  // Safe tab navigation enforcing RBAC
  const handleSelectTab = (tab: NavTab) => {
    if (!canAccessTab(effectiveRole, tab)) return;
    setCurrentTab(tab);
  };

  const handleSelectGeneralSection = (section: GeneralSectionId) => {
    if (!canAccessTab(effectiveRole, 'generalInfo')) return;
    setGeneralSection(section);
    setCurrentTab('generalInfo');
  };

  const handleSelectPlanSubmenu = (subId: string) => {
    if (!canAccessTab(effectiveRole, 'evidenceArchive')) return;
    setArchivePlanTrigger({ subId, seq: Date.now() });
    setCurrentTab('evidenceArchive');
  };

  const handleSelectQualitySection = (id: string, title: string) => {
    if (!canAccessTab(effectiveRole, 'evalHistory')) return;
    setQualityFocus({ id, title, seq: Date.now() });
    setCurrentTab('evalHistory');
  };

  const handleSelectUsersSubTab = (tab: 'club-users' | 'outstanding-members') => {
    if (!canAccessTab(effectiveRole, 'membersClubs')) return;
    setUsersSubTabTrigger({ tab, seq: Date.now() });
    setCurrentTab('membersClubs');
  };

  // Project handlers
  const handleUpdateProject = (updated: ProjectItem) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleAddProject = (newProj: ProjectItem) => {
    setProjects((prev) => [newProj, ...prev]);
  };

  // Upload handlers
  const handleUploadFile = (newFile: UploadedFileRecord) => {
    setUploadedFiles((prev) => [newFile, ...prev]);
  };

  const handleDeleteFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  // Evaluation request handler
  const handleSubmitEvaluationRequest = (newReq: EvaluationRequest) => {
    setEvaluationRequests((prev) => [newReq, ...prev]);
  };

  // Evaluator scoring handler
  const handleUpdateCriterion = (
    criteriaId: 'c1' | 'c2' | 'c3' | 'c4' | 'c5',
    score: number,
    decision: EvaluationItemStatus,
    feedback: string
  ) => {
    const evaluatorDisplay = currentUser
      ? `${currentUser.fullName} (${ROLE_META[currentUser.role]?.shortLabel || currentUser.roleLabel})`
      : 'คณะกรรมการประเมิน';

    setCriteriaList((prev) =>
      prev.map((c) =>
        c.id === criteriaId
          ? {
              ...c,
              evaluatorScore: score,
              status: decision,
              feedback: feedback,
              evaluatorName: evaluatorDisplay,
              lastEvaluatedAt: new Date().toLocaleDateString('th-TH', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }),
            }
          : c
      )
    );

    setEvaluationRequests((prev) =>
      prev.map((req) => {
        const updatedScores = {
          ...(req.evaluatorScores || req.criteriaScores),
          [criteriaId]: score,
        };
        const updatedDecisions = {
          ...(req.evaluatorDecisions || {
            c1: 'ผ่านการประเมิน',
            c2: 'ผ่านการประเมิน',
            c3: 'ผ่านการประเมิน',
            c4: 'ผ่านการประเมิน',
            c5: 'ผ่านการประเมิน',
          }),
          [criteriaId]: decision,
        };
        const updatedFeedbacks = {
          ...(req.evaluatorFeedbacks || {
            c1: '',
            c2: '',
            c3: '',
            c4: '',
            c5: '',
          }),
          [criteriaId]: feedback,
        };

        const totalEvaluator = Object.values(updatedScores).reduce((a, b) => a + b, 0);
        const hasReturn = Object.values(updatedDecisions).some((d) => d === 'ตีกลับให้แก้ไข');

        return {
          ...req,
          evaluatorScores: updatedScores as any,
          evaluatorDecisions: updatedDecisions as any,
          evaluatorFeedbacks: updatedFeedbacks as any,
          totalEvaluatorScore: totalEvaluator,
          status: hasReturn ? 'ตีกลับให้แก้ไข' : 'ผ่านการประเมินมาตรฐาน',
          overallDecision: hasReturn ? 'ตีกลับให้แก้ไข' : 'ผ่านการประเมิน',
          decisionDate: new Date().toISOString().split('T')[0],
          evaluatorName: evaluatorDisplay,
        };
      })
    );
  };

  // Sandbox Tools Handlers:
  const handleLoadSampleData = () => {
    setProjects(INITIAL_PROJECTS);
    setUploadedFiles(SAMPLE_UPLOADED_FILES);
    setClubUsers(SAMPLE_CLUB_USERS);
    setOutstandingMembers(SAMPLE_OUTSTANDING_MEMBERS);
    setEvaluationRequests(INITIAL_EVAL_REQUESTS);
    setCriteriaList(DEFAULT_STANDARD_CRITERIA);
  };

  const handleExportJSON = () => {
    const backup: SandboxBackupData = {
      version: '1.1.0',
      exportedAt: new Date().toISOString(),
      userAccount: {
        username: currentUser?.username || 'aft@C53948062',
        accountName: currentUser?.fullName || 'วทอ.ตากสินระยอง',
        role: currentUser?.roleLabel || 'ผู้ใช้งานระบบ',
      },
      projects,
      uploadedFiles,
      clubUsers,
      outstandingMembers,
      evaluationRequests,
    };

    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backup, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `aft_sandbox_backup_${selectedYear}_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (data: SandboxBackupData) => {
    if (Array.isArray(data.projects)) setProjects(data.projects);
    if (Array.isArray(data.uploadedFiles)) setUploadedFiles(data.uploadedFiles);
    if (Array.isArray(data.clubUsers)) setClubUsers(data.clubUsers);
    if (Array.isArray(data.outstandingMembers)) setOutstandingMembers(data.outstandingMembers);
    if (Array.isArray(data.evaluationRequests)) setEvaluationRequests(data.evaluationRequests);
  };

  const handleResetSandbox = () => {
    setProjects([]);
    setUploadedFiles([]);
    setClubUsers([]);
    setOutstandingMembers([]);
    setEvaluationRequests([]);
  };

  // Auth Gate: Show Login screen when not signed in
  if (!currentUser) {
    return (
      <LoginView
        accounts={accounts}
        onLoginSuccess={(acc, remember) => {
          void handleLoginSuccess(acc, remember);
        }}
        onLogSecurityEvent={recordSecurityEvent}
      />
    );
  }

  const userConsent = pdpaConsents[currentUser.id] || null;
  const requiresConsent = !userConsent || userConsent.policyVersion !== PDPA_POLICY_VERSION;

  const pendingReportsCount = projects.filter((p) => p.status === 'รอการรายงานผล').length;
  const currentEvalRequest = evaluationRequests[0];

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col font-['Sarabun',sans-serif]">
      <div className="no-print">
        <SecurityBar />
      </div>

      <Header
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        currentUser={currentUser}
        effectiveRole={effectiveRole}
        previewRole={previewRole}
        onPreviewRoleChange={(r) => {
          setPreviewRole(r);
          recordSecurityEvent(
            currentUser.username,
            r ? `สลับมุมมองทดสอบสิทธิ์เป็น ${ROLE_META[r].shortLabel}` : 'กลับสู่มุมมองสิทธิ์แอดมินปกติ',
            'rbac',
            'info',
            `บัญชี ${currentUser.fullName}`
          );
        }}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onLogout={handleLogout}
        onOpenPrintSAR={() => setIsPrintSAROpen(true)}
        onOpenLegalSecurity={() => handleSelectTab('legalSecurity')}
        onToggleSidebarMobile={() => setIsSidebarOpenMobile((prev) => !prev)}
      />

      <Navbar
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        pendingReportsCount={pendingReportsCount}
        uploadedDocsCount={uploadedFiles.length}
        currentRole={effectiveRole}
        onOpenPrintSAR={() => setIsPrintSAROpen(true)}
      />

      {effectivePermissions.canUseSandboxTools && (
        <div className="no-print">
          <SandboxToolBar
            onLoadSampleData={handleLoadSampleData}
            onExportJSON={handleExportJSON}
            onImportJSON={handleImportJSON}
            onResetSandbox={handleResetSandbox}
            onOpenGASConfig={() => setIsGASConfigOpen(true)}
            projectsCount={projects.length}
            filesCount={uploadedFiles.length}
            usersCount={clubUsers.length}
            membersCount={outstandingMembers.length}
          />
        </div>
      )}

      <GASConfigModal
        isOpen={isGASConfigOpen}
        onClose={() => setIsGASConfigOpen(false)}
      />

      <ChangePasswordModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentUser={currentUser}
        onUpdatePassword={handleUpdateUserPassword}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex max-w-7xl mx-auto w-full no-print">
        <Sidebar
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          activeGeneralSection={generalSection}
          onSelectGeneralSection={handleSelectGeneralSection}
          onSelectPlanSubmenu={handleSelectPlanSubmenu}
          onSelectQualitySection={handleSelectQualitySection}
          onSelectUsersSubTab={handleSelectUsersSubTab}
          isOpenMobile={isSidebarOpenMobile}
          onCloseMobile={() => setIsSidebarOpenMobile(false)}
          currentUser={currentUser}
          effectiveRole={effectiveRole}
          projectsCount={projects.length}
          onOpenProfileModal={() => setIsProfileModalOpen(true)}
          onLogout={handleLogout}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {previewRole && (
            <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex flex-wrap items-center justify-between gap-2 font-['Prompt',sans-serif]">
              <span>
                กำลังทดสอบมุมมองสิทธิ์: <strong>{ROLE_META[previewRole].label}</strong> (เข้าสู่ระบบด้วยบัญชีแอดมิน: {currentUser.fullName})
              </span>
              <button
                type="button"
                onClick={() => setPreviewRole(null)}
                className="px-3 py-1 rounded-lg bg-[#0d2850] text-white font-bold hover:bg-blue-900 cursor-pointer"
              >
                กลับสู่สิทธิ์แอดมินปกติ
              </button>
            </div>
          )}

          {/* Breadcrumbs */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-2 border-b border-slate-200">
            <div className="flex items-center gap-1.5 font-['Prompt',sans-serif]">
              <button
                type="button"
                onClick={() => handleSelectTab('home')}
                className="hover:text-blue-900 font-medium cursor-pointer"
              >
                หน้าแรก
              </button>
              {currentTab !== 'home' && (
                <>
                  <span className="text-slate-400">&gt;</span>
                  <span className="text-[#e11d48] font-bold">
                    {currentTab === 'generalInfo' &&
                      `สภาพทั่วไป อวท. — ${
                        GENERAL_SUBMENUS.find((g) => g.id === generalSection)?.code || 'ข้อมูลทั่วไป'
                      }`}
                    {currentTab === 'studentCount' && 'ตั้งค่าจำนวนผู้เรียนประจำปีงบประมาณ'}
                    {currentTab === 'officialForms' && 'แบบฟอร์มเอกสาร อวท. พร้อมพิมพ์ (21 แบบ)'}
                    {currentTab === 'requestEval' && 'ยื่นคำขอรับการประเมิน (requestEval)'}
                    {currentTab === 'evaluatorScoring' && 'ระบบตรวจประเมินของคณะกรรมการ (Evaluator)'}
                    {currentTab === 'membersClubs' && 'ข้อมูลสมาชิก & ชมรมวิชาชีพ'}
                    {currentTab === 'evidenceArchive' && 'คลังเอกสารหลักฐาน (ผป.1-1 ถึง ผป.9)'}
                    {currentTab === 'evalHistory' && 'ผลการประเมินย้อนหลัง'}
                    {currentTab === 'accounts' && 'จัดการสิทธิ์ & บัญชีผู้ใช้งานระบบ (RBAC)'}
                    {currentTab === 'legalSecurity' && 'นโยบาย PDPA พ.ร.บ. ข้อมูลข่าวสารฯ และความปลอดภัยไซเบอร์'}
                    {currentTab === 'manual' && 'คู่มือการใช้งานระบบ'}
                  </span>
                </>
              )}
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-400 font-mono">
              <span>{currentUser.fullName}</span>
              <span>•</span>
              <span>{ROLE_META[effectiveRole]?.shortLabel}</span>
            </div>
          </div>

          {currentTab === 'home' && (
            <DashboardView
              projects={projects}
              uploadedDocsCount={uploadedFiles.length}
              onNavigateTab={handleSelectTab}
              currentUser={currentUser}
              effectiveRole={effectiveRole}
            />
          )}

          {currentTab === 'generalInfo' && (
            <GeneralInfoView
              activeSection={generalSection}
              onSelectSection={setGeneralSection}
              projects={projects}
              canEdit={
                effectivePermissions.isAdmin ||
                effectiveRole === 'staff' ||
                effectiveRole === 'college' ||
                effectiveRole === 'advisor'
              }
              onNavigateTab={handleSelectTab}
            />
          )}

          {currentTab === 'studentCount' && (
            <StudentCountView onGoHome={() => handleSelectTab('home')} />
          )}

          {currentTab === 'officialForms' && (
            <OfficialFormsView
              selectedFormId={selectedFormId}
              onSelectFormId={setSelectedFormId}
              formsData={officialFormsData}
              onUpdateFormsData={setOfficialFormsData}
            />
          )}

          {currentTab === 'requestEval' && (
            <RequestEvalView
              evaluationRequests={evaluationRequests}
              onSubmitRequest={handleSubmitEvaluationRequest}
              uploadedFilesCount={uploadedFiles.length}
              projectsCount={projects.length}
              onOpenPrintSAR={() => setIsPrintSAROpen(true)}
              onNavigateEvaluator={() => handleSelectTab('evaluatorScoring')}
              currentUser={currentUser}
            />
          )}

          {currentTab === 'evaluatorScoring' && (
            <EvaluatorScoringView
              criteriaList={criteriaList}
              onUpdateCriterion={handleUpdateCriterion}
              evaluationRequest={currentEvalRequest}
              onOpenPrintSAR={() => setIsPrintSAROpen(true)}
              currentUser={currentUser}
            />
          )}

          {currentTab === 'membersClubs' && (
            <UsersView
              clubUsers={clubUsers}
              setClubUsers={setClubUsers}
              outstandingMembers={outstandingMembers}
              setOutstandingMembers={setOutstandingMembers}
              canManageUsers={effectivePermissions.canManageAccounts}
              requestedSubTabTrigger={usersSubTabTrigger}
            />
          )}

          {currentTab === 'evidenceArchive' && (
            <EvidenceArchiveView
              projects={projects}
              uploadedFiles={uploadedFiles}
              onUpdateProject={handleUpdateProject}
              onAddProject={handleAddProject}
              onUploadFile={handleUploadFile}
              onDeleteFile={handleDeleteFile}
              currentUser={currentUser}
              canManageEvidence={effectivePermissions.canManageEvidence}
              canDeleteEvidence={effectivePermissions.canDeleteEvidence}
              requestedPlanSubTrigger={archivePlanTrigger}
              onSecurityEvent={(action, category, severity, detail) =>
                recordSecurityEvent(currentUser.username, action, category, severity, detail)
              }
            />
          )}

          {currentTab === 'evalHistory' && (
            <EvalHistoryView
              qualityFocus={qualityFocus}
              onClearQualityFocus={() => setQualityFocus(null)}
            />
          )}

          {currentTab === 'accounts' && effectivePermissions.canManageAccounts && (
            <SystemAccountsView
              accounts={accounts}
              setAccounts={setAccounts}
              currentUser={currentUser}
              onSwitchAccount={handleSwitchAccount}
              onAuditLog={(action, category, severity, detail) =>
                recordSecurityEvent(currentUser.username, action, category, severity, detail)
              }
            />
          )}

          {currentTab === 'legalSecurity' && (
            <LegalComplianceView
              currentUser={currentUser}
              effectiveRole={effectiveRole}
              consentRecord={userConsent}
              onUpdateConsent={handleAcceptPDPA}
              dsarRequests={dsarRequests}
              onSubmitDSAR={handleSubmitDSAR}
              onUpdateDSARStatus={handleUpdateDSARStatus}
              oiaRequests={oiaRequests}
              onSubmitOIA={handleSubmitOIA}
              onUpdateOIAStatus={handleUpdateOIAStatus}
              auditLogs={auditLogs}
              projects={projects}
              onNavigateTab={handleSelectTab}
            />
          )}

          {currentTab === 'manual' && <ManualView />}
        </main>
      </div>

      {/* Blocking PDPA Consent Modal on First Login / New Policy Version */}
      <PDPAConsentModal
        isOpen={requiresConsent}
        userName={currentUser.fullName}
        initialMediaConsent={userConsent?.activityMediaAccepted ?? true}
        onAccept={handleAcceptPDPA}
        onDeclineAndLogout={handleLogout}
      />

      {/* 30-Minute Idle Auto-Logout Warning Modal */}
      {idleCountdownSeconds !== null && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 font-['Prompt',sans-serif]">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-amber-300 overflow-hidden">
            <div className="bg-[#0d2850] text-white px-5 py-4 border-b-2 border-[#d97706]">
              <h3 className="font-bold text-base">แจ้งเตือนความปลอดภัยเซสชัน (Idle Timeout)</h3>
            </div>
            <div className="p-5 space-y-3 text-xs sm:text-sm text-slate-700">
              <p>
                ไม่มีการใช้งานระบบใกล้ครบ 30 นาที เพื่อความปลอดภัยตามมาตรฐาน PDPA ระบบจะออกจากระบบอัตโนมัติใน{' '}
                <strong className="text-rose-700 font-mono text-base">{idleCountdownSeconds}</strong> วินาที
              </p>
              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold text-xs cursor-pointer"
                >
                  ออกจากระบบทันที
                </button>
                <button
                  type="button"
                  onClick={() => {
                    lastActivityRef.current = Date.now();
                    setIdleCountdownSeconds(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#0d2850] hover:bg-blue-900 text-white font-bold text-xs cursor-pointer"
                >
                  ใช้งานต่อ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <AIAssistantWidget
        projects={projects}
        uploadedFiles={uploadedFiles}
        onNavigateTab={handleSelectTab}
      />

      {isPrintSAROpen && (
        <PrintSARReportView
          isOpen={isPrintSAROpen}
          onClose={() => setIsPrintSAROpen(false)}
          criteriaList={criteriaList}
          evaluationRequest={currentEvalRequest}
          projects={projects}
        />
      )}

      {currentTab === 'officialForms' && !isPrintSAROpen && (
        <div className="print-only gov-a4-print-root">
          <OfficialFormPages formId={selectedFormId} data={officialFormsData} />
        </div>
      )}

      <footer className="bg-[#0d2850] text-[#e0e7ff] text-xs py-5 border-t-4 border-[#d97706] mt-auto no-print font-['Prompt',sans-serif]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
              alt="ตราสัญลักษณ์ วทอ.ตากสินระยอง"
              className="w-9 h-9 object-contain rounded-full bg-white p-0.5 border-2 border-amber-400 shrink-0 hidden sm:block"
            />
            <div>
              <p className="font-bold text-sm text-white">
                ระบบบริหารจัดการองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.) (OVEC AFT)
              </p>
              <p className="text-slate-400 text-[11px] mt-0.5">
                ศูนย์พัฒนาและประเมินมาตรฐานองค์การวิชาชีพ • สำนักงานคณะกรรมการการอาชีวศึกษา (สอศ.) กระทรวงศึกษาธิการ
              </p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-amber-300 font-semibold text-xs sm:text-sm">
              พัฒนาระบบโดย งานเทคโนโลยีสารสนเทศ กลุ่มงานแผนงานและงบประมาณ วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 text-[11px] text-slate-300 font-mono mt-1">
              <span>
                ผู้ใช้งาน: {currentUser.fullName} ({currentUser.username})
              </span>
              <span>•</span>
              <span className="text-amber-200">{ROLE_META[effectiveRole]?.shortLabel}</span>
              <span>•</span>
              <button
                type="button"
                onClick={() => handleSelectTab('legalSecurity')}
                className="text-emerald-300 hover:text-emerald-200 underline cursor-pointer font-['Prompt',sans-serif]"
              >
                นโยบาย PDPA &amp; พ.ร.บ. ข้อมูลข่าวสารฯ
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
