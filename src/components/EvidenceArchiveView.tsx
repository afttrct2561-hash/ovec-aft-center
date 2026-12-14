import React, { useEffect, useState } from 'react';
import { 
  Archive, 
  FileText, 
  FolderKanban, 
  ChevronRight, 
  CheckCircle2, 
  UploadCloud, 
  DollarSign
} from 'lucide-react';
import { FileUploadView } from './FileUploadView';
import { ProjectReportView } from './ProjectReportView';
import { PLAN_SUBMENUS } from '../data/mockData';
import { ProjectItem, SecuritySeverity, SystemAccountRecord, UploadedFileRecord } from '../types';

interface EvidenceArchiveViewProps {
  projects: ProjectItem[];
  uploadedFiles: UploadedFileRecord[];
  onUpdateProject: (updated: ProjectItem) => void;
  onAddProject: (newProj: ProjectItem) => void;
  onUploadFile: (newFile: UploadedFileRecord) => void;
  onDeleteFile: (fileId: string) => void;
  currentUser: SystemAccountRecord;
  canManageEvidence: boolean;
  canDeleteEvidence: boolean;
  requestedPlanSubTrigger?: { subId: string; seq: number } | null;
  onSecurityEvent?: (
    action: string,
    category: 'auth' | 'rbac' | 'data' | 'pdpa' | 'oia' | 'defense',
    severity: SecuritySeverity,
    detail: string
  ) => void;
}

export const EvidenceArchiveView: React.FC<EvidenceArchiveViewProps> = ({
  projects,
  uploadedFiles,
  onUpdateProject,
  onAddProject,
  onUploadFile,
  onDeleteFile,
  currentUser,
  canManageEvidence,
  canDeleteEvidence,
  requestedPlanSubTrigger,
  onSecurityEvent,
}) => {
  const [activeTab, setActiveTab] = useState<'planDocs' | 'projectReports'>('planDocs');
  const [selectedPlanSubId, setSelectedPlanSubId] = useState<string>('p1-1');

  useEffect(() => {
    if (!requestedPlanSubTrigger) return;
    if (requestedPlanSubTrigger.subId === 'projectReports') {
      setActiveTab('projectReports');
      return;
    }
    setActiveTab('planDocs');
    if (requestedPlanSubTrigger.subId === 'all') {
      setSelectedPlanSubId('p1-1');
    } else if (PLAN_SUBMENUS.some((s) => s.id === requestedPlanSubTrigger.subId)) {
      setSelectedPlanSubId(requestedPlanSubTrigger.subId);
    }
  }, [requestedPlanSubTrigger]);

  const selectedSub = PLAN_SUBMENUS.find((s) => s.id === selectedPlanSubId) || PLAN_SUBMENUS[0];

  return (
    <div className="space-y-6">
      {/* Top Banner with Main Subtabs */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
              <Archive className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-[#0d2850] font-['Prompt',sans-serif]">
              คลังเอกสารหลักฐาน (Evidence Archive)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            ศูนย์รวมเอกสารแผนปฏิบัติกิจกรรม (ผป.1-1 ถึง ผป.9) รายงานผลโครงการ และหลักฐานประกอบการประเมิน อวท.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('planDocs')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition cursor-pointer ${
              activeTab === 'planDocs'
                ? 'bg-white text-[#0d2850] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            <span>เอกสารแผน (ผป.1-1 ถึง ผป.9)</span>
          </button>

          <button
            onClick={() => setActiveTab('projectReports')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition cursor-pointer ${
              activeTab === 'projectReports'
                ? 'bg-white text-[#0d2850] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FolderKanban className="w-3.5 h-3.5 text-[#d97706]" />
            <span>รายงานผลโครงการ ({projects.length})</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Plan Documents (ผป.1-1 ถึง ผป.9) */}
      {activeTab === 'planDocs' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Submenu Sidebar on left */}
          <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-xs h-fit space-y-1">
            <span className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              เลือกหัวข้อเอกสาร ผป.
            </span>
            <div className="space-y-0.5 text-xs">
              {PLAN_SUBMENUS.map((sub) => {
                const isCurrent = sub.id === selectedPlanSubId;
                const count = uploadedFiles.filter((f) => f.subId === sub.id).length;

                return (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedPlanSubId(sub.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left transition cursor-pointer ${
                      isCurrent
                        ? 'bg-[#0d2850] text-white font-semibold shadow-xs'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">{sub.code}</span>
                    {count > 0 && (
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                        isCurrent ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 3 Cols: The complete FileUploadView */}
          <div className="lg:col-span-3">
            <FileUploadView
              subId={selectedSub.id}
              subTitle={selectedSub.title}
              uploadedFiles={uploadedFiles}
              onUploadFile={onUploadFile}
              onDeleteFile={onDeleteFile}
              currentUser={currentUser}
              canManageEvidence={canManageEvidence}
              canDeleteEvidence={canDeleteEvidence}
              onSecurityEvent={onSecurityEvent}
            />
          </div>
        </div>
      )}

      {/* Tab 2: Project Reports (Datatable) */}
      {activeTab === 'projectReports' && (
        <ProjectReportView
          projects={projects}
          onUpdateProject={onUpdateProject}
          onAddProject={onAddProject}
        />
      )}
    </div>
  );
};
