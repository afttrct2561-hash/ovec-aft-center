import React, { useState, useMemo } from 'react';
import { 
  Search, 
  RotateCcw, 
  Plus, 
  FolderKanban, 
  CheckCircle2, 
  Clock, 
  FileEdit, 
  Eye, 
  Download, 
  Coins, 
  Calendar,
  Building,
  Tag,
  X,
  FileCheck,
  AlertCircle
} from 'lucide-react';
import { ProjectItem, ProjectStatus } from '../types';
import { CLUB_LIST, PROJECT_CATEGORIES } from '../data/mockData';

interface ProjectReportViewProps {
  projects: ProjectItem[];
  onUpdateProject: (updated: ProjectItem) => void;
  onAddProject: (newProj: ProjectItem) => void;
}

export const ProjectReportView: React.FC<ProjectReportViewProps> = ({
  projects,
  onUpdateProject,
  onAddProject,
}) => {
  // Filter States
  const [selectedClub, setSelectedClub] = useState<string>('ทั้งหมด');
  const [selectedCategory, setSelectedCategory] = useState<string>('ทั้งหมด');
  const [searchKeyword, setSearchKeyword] = useState<string>('');

  // Selected project for Reporting / Details Modal
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const [modalMode, setModalMode] = useState<'view' | 'report' | 'edit'>('view');

  // Form state for reporting
  const [reportExpense, setReportExpense] = useState<number>(0);
  const [reportParticipants, setReportParticipants] = useState<number>(0);
  const [reportSummary, setReportSummary] = useState<string>('');
  const [newStatus, setNewStatus] = useState<ProjectStatus>('รายงานผลแล้ว');

  // New project modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [newProjectName, setNewProjectName] = useState<string>('');
  const [newProjectClub, setNewProjectClub] = useState<string>(CLUB_LIST[0]);
  const [newProjectCategory, setNewProjectCategory] = useState<string>(PROJECT_CATEGORIES[0]);
  const [newProjectBudget, setNewProjectBudget] = useState<number>(0);
  const [newProjectStatus, setNewProjectStatus] = useState<ProjectStatus>('รอการรายงานผล');

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((item) => {
      const matchClub = selectedClub === 'ทั้งหมด' || item.responsibleClub.includes(selectedClub) || selectedClub.includes(item.responsibleClub);
      const matchCategory = selectedCategory === 'ทั้งหมด' || item.category === selectedCategory;
      const matchKeyword =
        searchKeyword.trim() === '' ||
        item.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        item.responsibleClub.toLowerCase().includes(searchKeyword.toLowerCase());

      return matchClub && matchCategory && matchKeyword;
    });
  }, [projects, selectedClub, selectedCategory, searchKeyword]);

  const handleResetFilters = () => {
    setSelectedClub('ทั้งหมด');
    setSelectedCategory('ทั้งหมด');
    setSearchKeyword('');
  };

  const handleOpenReportModal = (project: ProjectItem, mode: 'view' | 'report' | 'edit') => {
    setActiveModalProject(project);
    setModalMode(mode);
    setReportExpense(project.actualExpense ?? project.budget);
    setReportParticipants(project.participantsCount ?? 0);
    setReportSummary(project.reportSummary ?? '');
    setNewStatus(mode === 'report' ? 'รายงานผลแล้ว' : project.status);
  };

  const handleSaveReport = () => {
    if (!activeModalProject) return;

    const updated: ProjectItem = {
      ...activeModalProject,
      actualExpense: Number(reportExpense),
      participantsCount: Number(reportParticipants),
      reportSummary: reportSummary,
      status: newStatus,
      lastUpdated: new Date().toISOString().split('T')[0],
    };

    onUpdateProject(updated);
    setActiveModalProject(null);
  };

  const handleCreateNewProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      name: newProjectName.trim(),
      responsibleClub: newProjectClub,
      category: newProjectCategory,
      budget: Number(newProjectBudget) || 0,
      status: newProjectStatus,
      lastUpdated: new Date().toISOString().split('T')[0],
      actualExpense: 0,
      participantsCount: 0,
      reportSummary: '',
    };

    onAddProject(newProj);
    setIsAddModalOpen(false);
    // Reset form
    setNewProjectName('');
    setNewProjectBudget(0);
  };

  return (
    <div className="space-y-6">
      {/* Top Title & Info Bar */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-blue-50 text-blue-700">
              <FolderKanban className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-bold text-slate-900">
              รายงานผลโครงการ
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            ระบบติดตาม ตรวจสอบ และรายงานผลการดำเนินโครงการขององค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.)
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg transition shadow-xs cursor-pointer self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>เพิ่มโครงการใหม่</span>
        </button>
      </div>

      {/* 1. Search & Filter Form (As requested in Step 2) */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
        <h2 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-blue-600" />
          <span>ค้นหาและกรองข้อมูลโครงการ</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* ช่องเลือก 1: ผู้รับผิดชอบชมรม */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              ผู้รับผิดชอบชมรม
            </label>
            <select
              value={selectedClub}
              onChange={(e) => setSelectedClub(e.target.value)}
              className="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            >
              <option value="ทั้งหมด">-- ทั้งหมดทุกชมรม --</option>
              {CLUB_LIST.map((club) => (
                <option key={club} value={club}>
                  {club}
                </option>
              ))}
            </select>
          </div>

          {/* ช่องเลือก 2: ประเภทโครงการ */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              ประเภทโครงการ
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            >
              <option value="ทั้งหมด">-- ทั้งหมดทุกประเภท --</option>
              {PROJECT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* ค้นหาด้วยคำค้น */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              คำค้นหา (ชื่อโครงการ)
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="พิมพ์ชื่อโครงการ..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full text-xs sm:text-sm border border-slate-300 rounded-lg pl-8 pr-3 py-2 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-end gap-2">
            <button
              onClick={handleResetFilters}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-lg font-medium transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ล้างตัวกรอง</span>
            </button>
          </div>
        </div>

        {/* Active filter tags */}
        {(selectedClub !== 'ทั้งหมด' || selectedCategory !== 'ทั้งหมด' || searchKeyword) && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400">ตัวกรองปัจจุบัน:</span>
            {selectedClub !== 'ทั้งหมด' && (
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                ชมรม: {selectedClub}
              </span>
            )}
            {selectedCategory !== 'ทั้งหมด' && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                ประเภท: {selectedCategory}
              </span>
            )}
            {searchKeyword && (
              <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                คำค้น: "{searchKeyword}"
              </span>
            )}
            <span className="text-slate-500 ml-auto">
              พบ {filteredProjects.length} จาก {projects.length} โครงการ
            </span>
          </div>
        )}
      </div>

      {/* 2. Datatable แสดงรายการโครงการ (Step 2) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-sm sm:text-base text-slate-900">
              ตารางแสดงรายการโครงการ (Datatable)
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold">
              {filteredProjects.length} รายการ
            </span>
          </div>
          <span className="text-xs text-slate-500 hidden sm:inline">
            วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">ลำดับ</th>
                <th className="py-3.5 px-4 min-w-[220px]">ชื่อโครงการ</th>
                <th className="py-3.5 px-4 min-w-[200px]">ผู้รับผิดชอบ (ชมรม)</th>
                <th className="py-3.5 px-4 min-w-[180px]">ประเภทโครงการ</th>
                <th className="py-3.5 px-4 text-right min-w-[120px]">งบอุดหนุน (บาท)</th>
                <th className="py-3.5 px-4 text-center min-w-[130px]">สถานะ</th>
                <th className="py-3.5 px-4 text-center min-w-[140px]">จัดการ / รายงานผล</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-sm text-slate-700">ไม่พบโครงการที่ค้นหา</p>
                    <p className="text-xs text-slate-400 mt-1">ลองปรับเปลี่ยนตัวกรอง หรือค้นหาใหม่อีกครั้ง</p>
                  </td>
                </tr>
              ) : (
                filteredProjects.map((item, index) => {
                  return (
                    <tr 
                      key={item.id} 
                      className="hover:bg-blue-50/40 transition group"
                    >
                      <td className="py-3.5 px-4 text-center font-medium text-slate-500">
                        {index + 1}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900 group-hover:text-blue-700 transition">
                          {item.name}
                        </div>
                        {item.reportSummary && (
                          <div className="text-[11px] text-slate-500 truncate max-w-xs mt-0.5">
                            {item.reportSummary}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 font-medium">
                        {item.responsibleClub}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 text-xs">
                        <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 inline-block">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-semibold text-slate-900">
                        {item.budget > 0 ? item.budget.toLocaleString('th-TH') : '-'}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {item.status === 'รอการรายงานผล' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-300">
                            <Clock className="w-3 h-3 text-amber-600" />
                            <span>รอการรายงานผล</span>
                          </span>
                        ) : item.status === 'รายงานผลแล้ว' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>รายงานผลแล้ว</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                            <span>{item.status}</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {item.status === 'รอการรายงานผล' ? (
                            <button
                              onClick={() => handleOpenReportModal(item, 'report')}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white rounded-md transition shadow-2xs cursor-pointer"
                              title="คลิกเพื่อรายงานผลโครงการ"
                            >
                              <FileCheck className="w-3.5 h-3.5" />
                              <span>รายงานผล</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleOpenReportModal(item, 'view')}
                              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition cursor-pointer"
                              title="ดูรายละเอียดโครงการ"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-500" />
                              <span>ดูข้อมูล</span>
                            </button>
                          )}

                          <button
                            onClick={() => handleOpenReportModal(item, 'edit')}
                            className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition cursor-pointer"
                            title="แก้ไขข้อมูลโครงการ"
                          >
                            <FileEdit className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: View Details / Submit Report / Edit */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-blue-600 text-white">
                  {modalMode === 'report' ? <FileCheck className="w-4 h-4" /> : <FolderKanban className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">
                    {modalMode === 'report' ? 'บันทึกรายงานผลโครงการ' : modalMode === 'edit' ? 'แก้ไขข้อมูลโครงการ' : 'รายละเอียดโครงการ'}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {activeModalProject.responsibleClub}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-semibold text-slate-500 uppercase">ชื่อโครงการ</span>
                <p className="text-base font-bold text-slate-900 mt-0.5">
                  {activeModalProject.name}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3 text-xs">
                  <div>
                    <span className="text-slate-500 block">งบอุดหนุนที่จัดสรร:</span>
                    <span className="font-semibold text-slate-800">
                      {activeModalProject.budget.toLocaleString('th-TH')} บาท
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">ประเภท:</span>
                    <span className="font-semibold text-slate-800 truncate block">
                      {activeModalProject.category}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">สถานะปัจจุบัน:</span>
                    <span className="font-semibold text-blue-700">
                      {activeModalProject.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Report Input Fields */}
              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 text-sm border-b pb-1 border-slate-200">
                  ข้อมูลการรายงานผลการปฏิบัติงาน
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      งบประมาณที่ใช้จ่ายจริง (บาท)
                    </label>
                    <input
                      type="number"
                      value={reportExpense}
                      onChange={(e) => setReportExpense(Number(e.target.value))}
                      className="w-full text-xs sm:text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="0"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      จำนวนผู้เข้าร่วมโครงการ (คน)
                    </label>
                    <input
                      type="number"
                      value={reportParticipants}
                      onChange={(e) => setReportParticipants(Number(e.target.value))}
                      className="w-full text-xs sm:text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    สถานะหลังการรายงาน
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as ProjectStatus)}
                    className="w-full text-xs sm:text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50"
                  >
                    <option value="รายงานผลแล้ว">รายงานผลแล้ว (เสร็จสิ้น)</option>
                    <option value="รอการรายงานผล">รอการรายงานผล</option>
                    <option value="ไมู่อยู่ในช่วงเวลา">ไมู่อยู่ในช่วงเวลา</option>
                    <option value="กำลังดำเนินการ">กำลังดำเนินการ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    สรุปผลการดำเนินงาน / ข้อเสนอแนะ
                  </label>
                  <textarea
                    rows={3}
                    value={reportSummary}
                    onChange={(e) => setReportSummary(e.target.value)}
                    className="w-full text-xs sm:text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="ระบุผลสัมฤทธิ์ วัตถุประสงค์ที่บรรลุ และปัญหาอุปสรรคในการดำเนินงาน..."
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="px-4 py-2 text-xs sm:text-sm text-slate-600 hover:bg-slate-200 rounded-lg font-medium transition cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
              <button
                type="button"
                onClick={handleSaveReport}
                className="px-5 py-2 text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition shadow-xs cursor-pointer"
              >
                บันทึกข้อมูล
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add New Project */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-blue-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-base">เพิ่มโครงการ อวท. ใหม่</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-blue-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewProject} className="p-6 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ชื่อโครงการ <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="เช่น โครงการแข่งขันทักษะวิชาชีพและทักษะพื้นฐาน..."
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ผู้รับผิดชอบ (ชมรม)
                  </label>
                  <select
                    value={newProjectClub}
                    onChange={(e) => setNewProjectClub(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50 focus:bg-white"
                  >
                    {CLUB_LIST.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ประเภทโครงการ
                  </label>
                  <select
                    value={newProjectCategory}
                    onChange={(e) => setNewProjectCategory(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50 focus:bg-white"
                  >
                    {PROJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    งบประมาณอุดหนุน (บาท)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={newProjectBudget}
                    onChange={(e) => setNewProjectBudget(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    สถานะโครงการ
                  </label>
                  <select
                    value={newProjectStatus}
                    onChange={(e) => setNewProjectStatus(e.target.value as ProjectStatus)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50 focus:bg-white"
                  >
                    <option value="รอการรายงานผล">รอการรายงานผล</option>
                    <option value="ไมู่อยู่ในช่วงเวลา">ไมู่อยู่ในช่วงเวลา</option>
                    <option value="รายงานผลแล้ว">รายงานผลแล้ว</option>
                    <option value="กำลังดำเนินการ">กำลังดำเนินการ</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition cursor-pointer shadow-xs"
                >
                  บันทึกโครงการ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
