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
  SystemAccountRecord 
} from './types';

import { 
  INITIAL_PROJECTS, 
  SAMPLE_UPLOADED_FILES, 
  SAMPLE_CLUB_USERS, 
  SAMPLE_OUTSTANDING_MEMBERS, 
  INITIAL_EVAL_REQUESTS,
  DEFAULT_STANDARD_CRITERIA 
} from './data/mockData';
import { INITIAL_SYSTEM_ACCOUNTS } from './data/mockAccounts';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [selectedYear, setSelectedYear] = useState<string>('2569');
  const [currentRole, setCurrentRole] = useState<UserRole>('college');
  const [isPrintSAROpen, setIsPrintSAROpen] = useState<boolean>(false);
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState<boolean>(false);
  const [isGASConfigOpen, setIsGASConfigOpen] = useState<boolean>(false);
  const [selectedFormId, setSelectedFormId] = useState<OfficialFormId>('memo-plan');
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

  // 1. Projects state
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

  // 2. Uploaded documents state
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

  // 3. Club users state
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

  // 4. Outstanding members state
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

  // 5. Evaluation requests state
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

  // 6. Evaluator Standard Criteria list (5 standards)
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

  // 7. System Accounts state (RBAC Management)
  const [accounts, setAccounts] = useState<SystemAccountRecord[]>(() => {
    const saved = localStorage.getItem('aft_center_accounts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_SYSTEM_ACCOUNTS;
      }
    }
    return INITIAL_SYSTEM_ACCOUNTS;
  });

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
    localStorage.setItem('aft_center_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    try {
      localStorage.setItem('aft_official_forms_data', JSON.stringify(officialFormsData));
    } catch {
      // Ignore quota exceeded if large photos are uploaded
    }
  }, [officialFormsData]);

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
    setCriteriaList((prev) =>
      prev.map((c) =>
        c.id === criteriaId
          ? {
              ...c,
              evaluatorScore: score,
              status: decision,
              feedback: feedback,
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

    // Sync with evaluation requests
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
          evaluatorName: 'ดร.สมพร ศรีอาชีวะ (ประธานคณะกรรมการประเมิน)',
        };
      })
    );
  };

  // Role switch handler
  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'evaluator') {
      setCurrentTab('evaluatorScoring');
    } else {
      if (currentTab === 'evaluatorScoring') {
        setCurrentTab('requestEval');
      }
    }
  };

  // Sandbox Tools Handlers:
  // 1. Load Sample Data
  const handleLoadSampleData = () => {
    setProjects(INITIAL_PROJECTS);
    setUploadedFiles(SAMPLE_UPLOADED_FILES);
    setClubUsers(SAMPLE_CLUB_USERS);
    setOutstandingMembers(SAMPLE_OUTSTANDING_MEMBERS);
    setEvaluationRequests(INITIAL_EVAL_REQUESTS);
    setCriteriaList(DEFAULT_STANDARD_CRITERIA);
  };

  // 2. Export JSON
  const handleExportJSON = () => {
    const backup: SandboxBackupData = {
      version: '1.1.0',
      exportedAt: new Date().toISOString(),
      userAccount: {
        username: currentRole === 'evaluator' ? 'evaluator@ovec.go.th' : 'aft@C53948062',
        accountName: currentRole === 'evaluator' ? 'ดร.สมพร ศรีอาชีวะ' : 'วทอ.ตากสินระยอง',
        role: currentRole === 'evaluator' ? 'คณะกรรมการประเมิน อวท. สอศ.' : 'ผู้รับผิดชอบหน่วย อวท. ระดับสถานศึกษา',
      },
      projects,
      uploadedFiles,
      clubUsers,
      outstandingMembers,
      evaluationRequests,
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backup, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `aft_sandbox_backup_${selectedYear}_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // 3. Import JSON
  const handleImportJSON = (data: SandboxBackupData) => {
    if (Array.isArray(data.projects)) setProjects(data.projects);
    if (Array.isArray(data.uploadedFiles)) setUploadedFiles(data.uploadedFiles);
    if (Array.isArray(data.clubUsers)) setClubUsers(data.clubUsers);
    if (Array.isArray(data.outstandingMembers)) setOutstandingMembers(data.outstandingMembers);
    if (Array.isArray(data.evaluationRequests)) setEvaluationRequests(data.evaluationRequests);
  };

  // 4. Reset Sandbox
  const handleResetSandbox = () => {
    setProjects([]);
    setUploadedFiles([]);
    setClubUsers([]);
    setOutstandingMembers([]);
    setEvaluationRequests([]);
  };

  const pendingReportsCount = projects.filter((p) => p.status === 'รอการรายงานผล').length;
  const currentEvalRequest = evaluationRequests[0];

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col font-['Sarabun',sans-serif]">
      {/* 1. Government Security Simulation Bar (https://ovec.go.th) - Hidden when printing */}
      <div className="no-print">
        <SecurityBar />
      </div>

      {/* 2. Official Header (Theme: #0d2850, #e0e7ff, #d97706, account: aft@C53948062 / วทอ.ตากสินระยอง) */}
      {/* 2. Official Header */}
      <Header
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        onOpenPrintSAR={() => setIsPrintSAROpen(true)}
        onToggleSidebarMobile={() => setIsSidebarOpenMobile((prev) => !prev)}
      />

      {/* 3. Top Navbar with the Main Menus */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        pendingReportsCount={pendingReportsCount}
        uploadedDocsCount={uploadedFiles.length}
        currentRole={currentRole}
        onOpenPrintSAR={() => setIsPrintSAROpen(true)}
      />

      {/* 4. Sandbox Tool Bar - Hidden when printing */}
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

      {/* GAS Config Modal */}
      <GASConfigModal
        isOpen={isGASConfigOpen}
        onClose={() => setIsGASConfigOpen(false)}
      />

      {/* 5. Main Layout with Sidebar on Left and Content on Right */}
      <div className="flex-1 flex max-w-7xl mx-auto w-full no-print">
        {/* Left Sidebar (Matching exact original system screenshot) */}
        <Sidebar
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          isOpenMobile={isSidebarOpenMobile}
          onCloseMobile={() => setIsSidebarOpenMobile(false)}
        />

        {/* Right Main Content Container */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {/* Breadcrumbs matching original system */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-2 border-b border-slate-200">
            <div className="flex items-center gap-1.5 font-['Prompt',sans-serif]">
              <button
                type="button"
                onClick={() => setCurrentTab('home')}
                className="hover:text-blue-900 font-medium cursor-pointer"
              >
                หน้าแรก
              </button>
              {currentTab !== 'home' && (
                <>
                  <span className="text-slate-400">&gt;</span>
                  <span className="text-[#e11d48] font-bold">
                    {currentTab === 'studentCount' && 'ตั้งค่าจำนวนผู้เรียนประจำปีงบประมาณ'}
                    {currentTab === 'officialForms' && 'แบบฟอร์มเอกสาร อวท. พร้อมพิมพ์ (21 แบบ)'}
                    {currentTab === 'requestEval' && 'ยื่นคำขอรับการประเมิน (requestEval)'}
                    {currentTab === 'evaluatorScoring' && 'ระบบตรวจประเมินของคณะกรรมการ (Evaluator)'}
                    {currentTab === 'membersClubs' && 'ข้อมูลสมาชิก & ชมรมวิชาชีพ'}
                    {currentTab === 'evidenceArchive' && 'คลังเอกสารหลักฐาน (ผป.1-1 ถึง ผป.9)'}
                    {currentTab === 'evalHistory' && 'ผลการประเมินย้อนหลัง'}
                    {currentTab === 'accounts' && 'จัดการสิทธิ์ & บัญชีผู้ใช้งานระบบ (RBAC)'}
                    {currentTab === 'manual' && 'คู่มือการใช้งานระบบ'}
                  </span>
                </>
              )}
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-400 font-mono">
              <span>วทอ.ตากสินระยอง</span>
              <span>•</span>
              <span>รหัสหน่วย: C53948062</span>
            </div>
          </div>

          {currentTab === 'home' && (
            <DashboardView
              projects={projects}
              uploadedDocsCount={uploadedFiles.length}
              onNavigateTab={setCurrentTab}
            />
          )}

          {currentTab === 'studentCount' && (
            <StudentCountView onGoHome={() => setCurrentTab('home')} />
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
              onNavigateEvaluator={() => setCurrentTab('evaluatorScoring')}
            />
          )}

          {currentTab === 'evaluatorScoring' && (
            <EvaluatorScoringView
              criteriaList={criteriaList}
              onUpdateCriterion={handleUpdateCriterion}
              evaluationRequest={currentEvalRequest}
              onOpenPrintSAR={() => setIsPrintSAROpen(true)}
            />
          )}

          {currentTab === 'membersClubs' && (
            <UsersView
              clubUsers={clubUsers}
              setClubUsers={setClubUsers}
              outstandingMembers={outstandingMembers}
              setOutstandingMembers={setOutstandingMembers}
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
            />
          )}

          {currentTab === 'evalHistory' && (
            <EvalHistoryView />
          )}

          {currentTab === 'accounts' && (
            <SystemAccountsView
              accounts={accounts}
              setAccounts={setAccounts}
              currentRole={currentRole}
              onSwitchRole={setCurrentRole}
            />
          )}

          {currentTab === 'manual' && (
            <ManualView />
          )}
        </main>
      </div>

      {/* 6. AI Assistant Widget - Fixed Strictly at Bottom-Left Corner ("มุมล่างซ้าย") */}
      <AIAssistantWidget
        projects={projects}
        uploadedFiles={uploadedFiles}
        onNavigateTab={setCurrentTab}
      />

      {/* 7. Print SAR Report View (Modal on screen, Full Document when window.print() is called) */}
      {isPrintSAROpen && (
        <PrintSARReportView
          isOpen={isPrintSAROpen}
          onClose={() => setIsPrintSAROpen(false)}
          criteriaList={criteriaList}
          evaluationRequest={currentEvalRequest}
          projects={projects}
        />
      )}

      {/* 7.5 Print-only Official A4 Forms Root (Rendered outside .no-print when printing forms) */}
      {currentTab === 'officialForms' && !isPrintSAROpen && (
        <div className="print-only gov-a4-print-root">
          <OfficialFormPages formId={selectedFormId} data={officialFormsData} />
        </div>
      )}

      {/* 8. Official Government Footer - Matching Exact Required Attribution */}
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
            <div className="flex items-center justify-center md:justify-end gap-2 text-[11px] text-slate-300 font-mono mt-1">
              <span>{currentRole === 'evaluator' ? 'สิทธิ์: กรรมการประเมิน (evaluator@ovec.go.th)' : 'หน่วย: วทอ.ตากสินระยอง (aft@C53948062)'}</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">SSL 256-bit Secure</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
