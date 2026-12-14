import React, { useEffect, useState } from 'react';
import {
  Building2,
  Sparkles,
  Network,
  Briefcase,
  Users,
  CalendarRange,
  CheckCircle2,
  Edit3,
  Save,
  Plus,
  Trash2,
  FileText,
  ArrowRight,
  MapPin,
  Award,
  ClipboardCheck,
} from 'lucide-react';
import { GeneralSectionId, NavTab, ProjectItem } from '../types';
import { CLUB_LIST, GENERAL_SUBMENUS } from '../data/mockData';
import { sanitizeTextInput } from '../utils/security';

interface OfficeChecklistItem {
  id: string;
  item: string;
  location: string;
  ready: boolean;
  note: string;
}

interface CommitteeMemberItem {
  id: string;
  name: string;
  position: string;
  department: string;
  category: 'ผู้บริหารและที่ปรึกษา' | 'คณะกรรมการดำเนินงาน (นักเรียน/นักศึกษา)';
}

interface GeneralInfoState {
  unitName: string;
  unitCode: string;
  affiliation: string;
  collegeAddress: string;
  sizeCategory: string;
  academicYear: string;
  totalClubs: number;
  totalMembers: number;
  philosophy: string;
  vision: string;
  mission: string;
  identityText: string;
  uniquenessText: string;
  motto: string;
  officeChecklist: OfficeChecklistItem[];
  committeeList: CommitteeMemberItem[];
}

const DEFAULT_GENERAL_INFO: GeneralInfoState = {
  unitName: 'องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.) หน่วยวิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
  unitCode: 'C53948062',
  affiliation: 'สำนักงานคณะกรรมการการอาชีวศึกษา (สอศ.) จังหวัดระยอง ภาคตะวันออกและกรุงเทพมหานคร',
  collegeAddress: 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง ต.เชิงเนิน อ.เมือง จ.ระยอง 21000',
  sizeCategory: 'สถานศึกษาขนาดเล็ก (S) • ผู้เรียน 418 คน',
  academicYear: '2569',
  totalClubs: CLUB_LIST.length,
  totalMembers: 418,
  philosophy: 'ทักษะเด่น เน้นคุณธรรม นำวิชาชีพ พัฒนาสังคมอย่างยั่งยืน',
  vision: 'มุ่งพัฒนาสมาชิก อวท. ให้เป็นคนเก่ง คนดี และมีความสุข ก้าวทันเทคโนโลยีและมาตรฐานวิชาชีพสากล',
  mission:
    '1. ส่งเสริมภาวะผู้นำและทักษะวิชาชีพตามแนวทางประชาธิปไตย\n2. บูรณาการกิจกรรมชมรมวิชาชีพ 9 สาขาร่วมกับสถานประกอบการ\n3. ปลูกฝังจิตอาสา คุณธรรม จริยธรรม และอนุรักษ์สิ่งแวดล้อม',
  identityText: 'คนเก่ง คนดี มีความสุข มีจิตสาธารณะและทักษะอาชีพ',
  uniquenessText: 'สถานศึกษาอาชีวศึกษาต้นแบบด้านยานยนต์ไฟฟ้า เทคโนโลยีดิจิทัล และกิจกรรมจิตอาสาชุมชน',
  motto: 'เกียรติ วินัย ใจอาสา พัฒนาวิชาชีพ (อวท. ตากสินระยอง)',
  officeChecklist: [
    {
      id: 'oc-1',
      item: 'ป้ายชื่อสำนักงาน อวท. และตราสัญลักษณ์มาตรฐาน สอศ.',
      location: 'ห้องสำนักงาน อวท. อาคารอำนวยการ ชั้น 1',
      ready: true,
      note: 'ติดตั้งชัดเจนเป็นระเบียบตามเกณฑ์มาตรฐาน',
    },
    {
      id: 'oc-2',
      item: 'แฟ้มเอกสารแผนปฏิบัติการและหลักฐาน (ผป.1-1 ถึง ผป.9)',
      location: 'ตู้เอกสารมาตรฐาน อวท. ช่อง A1-A9',
      ready: true,
      note: 'จัดหมวดหมู่ครบทั้งรูปแบบเล่มและไฟล์ PDF ออนไลน์',
    },
    {
      id: 'oc-3',
      item: 'บอร์ดแผนภูมิโครงสร้างการบริหารและป้ายนิเทศประชาสัมพันธ์',
      location: 'โถงหน้าห้องสำนักงาน อวท.',
      ready: true,
      note: 'ปรับปรุงข้อมูลคณะกรรมการปีการศึกษา 2569 แล้ว',
    },
    {
      id: 'oc-4',
      item: 'เครื่องคอมพิวเตอร์และระบบสารสนเทศบริหารงาน อวท.',
      location: 'โต๊ะทำงานเลขาธิการและงานแผนงาน',
      ready: true,
      note: 'เชื่อมต่อระบบ OVEC AFT Center และ Google Drive',
    },
    {
      id: 'oc-5',
      item: 'สมุดลงเวลาปฏิบัติงานและแฟ้มรายงานการประชุมชมรม',
      location: 'โต๊ะประชาสัมพันธ์ อวท.',
      ready: true,
      note: 'บันทึกการประชุมประจำเดือนครบถ้วน',
    },
  ],
  committeeList: [
    {
      id: 'cm-1',
      name: 'นางสาวสุปราณี เสาวคนธ์',
      position: 'ประธานกรรมการบริหาร อวท. (รักษาการ ผอ.สถานศึกษา)',
      department: 'ผู้บริหารสถานศึกษา',
      category: 'ผู้บริหารและที่ปรึกษา',
    },
    {
      id: 'cm-2',
      name: 'นางสาวกัญญลักษณ์ ขอบอรัญเลิศสิน',
      position: 'รองประธานกรรมการบริหาร (หัวหน้ากลุ่มงานพัฒนากิจการฯ)',
      department: 'กลุ่มงานพัฒนากิจการนักเรียน นักศึกษา',
      category: 'ผู้บริหารและที่ปรึกษา',
    },
    {
      id: 'cm-3',
      name: 'ว่าที่ร้อยตรีสุริยา สิทธิเสรีวงษ์',
      position: 'หัวหน้างานกิจกรรมนักเรียน นักศึกษา',
      department: 'งานกิจกรรมนักเรียน นักศึกษา',
      category: 'ผู้บริหารและที่ปรึกษา',
    },
    {
      id: 'cm-4',
      name: 'นางสาวปิยมาศ ธรรมหลวง',
      position: 'เจ้าหน้าที่งานแผนงานและงบประมาณ อวท.',
      department: 'งานแผนงานและงบประมาณ',
      category: 'ผู้บริหารและที่ปรึกษา',
    },
    {
      id: 'cm-5',
      name: 'นายประดิษฐ์ ช่างกล',
      position: 'ครูที่ปรึกษา อวท. และชมรมวิชาชีพช่างยนต์ฯ',
      department: 'ชมรมวิชาชีพช่างยนต์และยานยนต์ไฟฟ้า',
      category: 'ผู้บริหารและที่ปรึกษา',
    },
    {
      id: 'cm-6',
      name: 'นายกิตติศักดิ์ เรืองเดช',
      position: 'นายก / เลขาธิการองค์การนักวิชาชีพฯ (ระดับสถานศึกษา)',
      department: 'ชมรมวิชาชีพคอมพิวเตอร์ธุรกิจและเทคโนโลยีสารสนเทศ',
      category: 'คณะกรรมการดำเนินงาน (นักเรียน/นักศึกษา)',
    },
    {
      id: 'cm-7',
      name: 'นางสาวณัฐชา ศรีสุวรรณ',
      position: 'เหรัญญิกและฝ่ายทะเบียนสมาชิก อวท.',
      department: 'ชมรมวิชาชีพบัญชี',
      category: 'คณะกรรมการดำเนินงาน (นักเรียน/นักศึกษา)',
    },
  ],
};

interface GeneralInfoViewProps {
  activeSection: GeneralSectionId;
  onSelectSection: (section: GeneralSectionId) => void;
  projects: ProjectItem[];
  canEdit: boolean;
  onNavigateTab: (tab: NavTab) => void;
}

const STORAGE_KEY = 'aft_general_info_data';

export const GeneralInfoView: React.FC<GeneralInfoViewProps> = ({
  activeSection,
  onSelectSection,
  projects,
  canEdit,
  onNavigateTab,
}) => {
  const [info, setInfo] = useState<GeneralInfoState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_GENERAL_INFO, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    return DEFAULT_GENERAL_INFO;
  });

  const [isEditingStatus, setIsEditingStatus] = useState<boolean>(false);
  const [isEditingIdentity, setIsEditingIdentity] = useState<boolean>(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Add committee modal/inline form
  const [newMemberName, setNewMemberName] = useState<string>('');
  const [newMemberPos, setNewMemberPos] = useState<string>('');
  const [newMemberDept, setNewMemberDept] = useState<string>(CLUB_LIST[0]);
  const [newMemberCat, setNewMemberCat] = useState<CommitteeMemberItem['category']>(
    'คณะกรรมการดำเนินงาน (นักเรียน/นักศึกษา)'
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
    } catch {
      // ignore
    }
  }, [info]);

  const notifySaved = (msg: string) => {
    setSaveNotice(msg);
    setTimeout(() => setSaveNotice(null), 3500);
  };

  const sectionIcons: Record<GeneralSectionId, React.ElementType> = {
    'org-status': Building2,
    identity: Sparkles,
    'board-chart': Network,
    'office-setup': Briefcase,
    committee: Users,
    'action-plan': CalendarRange,
  };

  const readyChecklistCount = info.officeChecklist.filter((i) => i.ready).length;
  const readyPercent = Math.round((readyChecklistCount / Math.max(1, info.officeChecklist.length)) * 100);
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);

  const handleToggleChecklist = (id: string) => {
    if (!canEdit) return;
    setInfo((prev) => ({
      ...prev,
      officeChecklist: prev.officeChecklist.map((item) =>
        item.id === id ? { ...item, ready: !item.ready } : item
      ),
    }));
  };

  const handleAddCommittee = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeTextInput(newMemberName, 120);
    const cleanPos = sanitizeTextInput(newMemberPos, 150);
    if (!cleanName || !cleanPos) return;

    const item: CommitteeMemberItem = {
      id: `cm-${Date.now()}`,
      name: cleanName,
      position: cleanPos,
      department: sanitizeTextInput(newMemberDept, 150),
      category: newMemberCat,
    };

    setInfo((prev) => ({ ...prev, committeeList: [...prev.committeeList, item] }));
    setNewMemberName('');
    setNewMemberPos('');
    notifySaved('เพิ่มรายชื่อคณะกรรมการ อวท. เรียบร้อยแล้ว');
  };

  const handleRemoveCommittee = (id: string) => {
    setInfo((prev) => ({
      ...prev,
      committeeList: prev.committeeList.filter((c) => c.id !== id),
    }));
  };

  return (
    <div className="space-y-6 font-['Prompt',sans-serif]">
      {/* Header Banner */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#0d2850] text-amber-400 shrink-0">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0d2850]">
                สภาพทั่วไปขององค์การ (องค์ประกอบมาตรฐานด้านที่ 1)
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-['Sarabun',sans-serif]">
                ข้อมูลพื้นฐาน สถานภาพ เอกลักษณ์ แผนภูมิโครงสร้าง การจัดสำนักงาน คณะกรรมการ และแผนปฏิบัติการ อวท. วทอ.ตากสินระยอง
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('officialForms')}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#800020] hover:bg-[#660019] text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer self-start md:self-auto"
          >
            <FileText className="w-4 h-4 text-amber-300" />
            <span>เปิดแบบฟอร์มพร้อมพิมพ์</span>
          </button>
        </div>

        {/* Sub-section Selector Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
          {GENERAL_SUBMENUS.map((sub) => {
            const subId = sub.id as GeneralSectionId;
            const Icon = sectionIcons[subId] || Briefcase;
            const isActive = activeSection === subId;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onSelectSection(subId)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  isActive
                    ? 'bg-[#0d2850] text-white border-[#0d2850] shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                <span>{sub.code}</span>
              </button>
            );
          })}
        </div>
      </div>

      {saveNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{saveNotice}</span>
        </div>
      )}

      {/* 1. สถานภาพขององค์การ */}
      {activeSection === 'org-status' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#0d2850]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                1. สถานภาพขององค์การนักวิชาชีพในอนาคตแห่งประเทศไทย
              </h3>
            </div>
            {canEdit && (
              <button
                type="button"
                onClick={() => {
                  if (isEditingStatus) {
                    notifySaved('บันทึกข้อมูลสถานภาพขององค์การเรียบร้อยแล้ว');
                  }
                  setIsEditingStatus((p) => !p);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold cursor-pointer"
              >
                {isEditingStatus ? <Save className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
                <span>{isEditingStatus ? 'บันทึกข้อมูล' : 'แก้ไขข้อมูล'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm font-['Sarabun',sans-serif]">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="text-xs font-bold text-slate-500">ชื่อหน่วยองค์การ</span>
              {isEditingStatus ? (
                <input
                  type="text"
                  value={info.unitName}
                  onChange={(e) => setInfo((p) => ({ ...p, unitName: e.target.value }))}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                />
              ) : (
                <p className="font-bold text-slate-900">{info.unitName}</p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="text-xs font-bold text-slate-500">รหัสหน่วยสถานศึกษา / ขนาดองค์การ</span>
              {isEditingStatus ? (
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={info.unitCode}
                    onChange={(e) => setInfo((p) => ({ ...p, unitCode: e.target.value }))}
                    className="p-2 border border-slate-300 rounded-lg bg-white font-mono"
                  />
                  <input
                    type="text"
                    value={info.sizeCategory}
                    onChange={(e) => setInfo((p) => ({ ...p, sizeCategory: e.target.value }))}
                    className="p-2 border border-slate-300 rounded-lg bg-white"
                  />
                </div>
              ) : (
                <p className="font-bold text-blue-900 font-mono">
                  {info.unitCode} • <span className="font-sans">{info.sizeCategory}</span>
                </p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="text-xs font-bold text-slate-500">สังกัดหน่วยงาน</span>
              {isEditingStatus ? (
                <input
                  type="text"
                  value={info.affiliation}
                  onChange={(e) => setInfo((p) => ({ ...p, affiliation: e.target.value }))}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                />
              ) : (
                <p className="text-slate-800 font-medium">{info.affiliation}</p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-600" />
                ที่ตั้งสถานศึกษา
              </span>
              {isEditingStatus ? (
                <input
                  type="text"
                  value={info.collegeAddress}
                  onChange={(e) => setInfo((p) => ({ ...p, collegeAddress: e.target.value }))}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                />
              ) : (
                <p className="text-slate-800">{info.collegeAddress}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
              <span className="text-xs text-blue-800 font-semibold">จำนวนชมรมวิชาชีพในสังกัด</span>
              <p className="text-2xl font-bold font-mono text-[#0d2850] mt-1">{info.totalClubs} ชมรม</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <span className="text-xs text-emerald-800 font-semibold">จำนวนสมาชิก อวท. ปี {info.academicYear}</span>
              <p className="text-2xl font-bold font-mono text-emerald-900 mt-1">{info.totalMembers} คน</p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
              <span className="text-xs text-amber-900 font-semibold">สถานะการรับรองมาตรฐาน</span>
              <p className="text-sm font-bold text-amber-950 mt-2">องค์การมาตรฐานระดับเหรียญทอง</p>
            </div>
          </div>
        </div>
      )}

      {/* 2. เอกลักษณ์ */}
      {activeSection === 'identity' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#d97706]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                2. เอกลักษณ์ อัตลักษณ์ ปรัชญา และวิสัยทัศน์ อวท.
              </h3>
            </div>
            {canEdit && (
              <button
                type="button"
                onClick={() => {
                  if (isEditingIdentity) {
                    notifySaved('บันทึกข้อมูลเอกลักษณ์และวิสัยทัศน์เรียบร้อยแล้ว');
                  }
                  setIsEditingIdentity((p) => !p);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold cursor-pointer"
              >
                {isEditingIdentity ? <Save className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
                <span>{isEditingIdentity ? 'บันทึกข้อมูล' : 'แก้ไขข้อมูล'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm font-['Sarabun',sans-serif]">
            <div className="p-4 rounded-xl bg-[#0d2850] text-white space-y-1.5">
              <span className="text-xs font-bold text-amber-300 font-['Prompt',sans-serif]">
                อัตลักษณ์สมาชิก (Identity)
              </span>
              {isEditingIdentity ? (
                <input
                  type="text"
                  value={info.identityText}
                  onChange={(e) => setInfo((p) => ({ ...p, identityText: e.target.value }))}
                  className="w-full p-2 rounded-lg text-slate-900 bg-white"
                />
              ) : (
                <p className="text-base font-bold">{info.identityText}</p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#800020] text-white space-y-1.5">
              <span className="text-xs font-bold text-amber-300 font-['Prompt',sans-serif]">
                เอกลักษณ์สถานศึกษา (Uniqueness)
              </span>
              {isEditingIdentity ? (
                <input
                  type="text"
                  value={info.uniquenessText}
                  onChange={(e) => setInfo((p) => ({ ...p, uniquenessText: e.target.value }))}
                  className="w-full p-2 rounded-lg text-slate-900 bg-white"
                />
              ) : (
                <p className="text-base font-bold">{info.uniquenessText}</p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="text-xs font-bold text-slate-500">ปรัชญาองค์การ</span>
              {isEditingIdentity ? (
                <input
                  type="text"
                  value={info.philosophy}
                  onChange={(e) => setInfo((p) => ({ ...p, philosophy: e.target.value }))}
                  className="w-full p-2 rounded-lg border border-slate-300 bg-white"
                />
              ) : (
                <p className="font-semibold text-slate-900">{info.philosophy}</p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="text-xs font-bold text-slate-500">คำขวัญ / คติพจน์</span>
              {isEditingIdentity ? (
                <input
                  type="text"
                  value={info.motto}
                  onChange={(e) => setInfo((p) => ({ ...p, motto: e.target.value }))}
                  className="w-full p-2 rounded-lg border border-slate-300 bg-white"
                />
              ) : (
                <p className="font-semibold text-blue-900">{info.motto}</p>
              )}
            </div>

            <div className="md:col-span-2 p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1.5">
              <span className="text-xs font-bold text-amber-900">วิสัยทัศน์ (Vision)</span>
              {isEditingIdentity ? (
                <textarea
                  rows={2}
                  value={info.vision}
                  onChange={(e) => setInfo((p) => ({ ...p, vision: e.target.value }))}
                  className="w-full p-2 rounded-lg border border-amber-300 bg-white"
                />
              ) : (
                <p className="text-slate-800">{info.vision}</p>
              )}
            </div>

            <div className="md:col-span-2 p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-1.5">
              <span className="text-xs font-bold text-blue-900">พันธกิจ (Mission)</span>
              {isEditingIdentity ? (
                <textarea
                  rows={3}
                  value={info.mission}
                  onChange={(e) => setInfo((p) => ({ ...p, mission: e.target.value }))}
                  className="w-full p-2 rounded-lg border border-blue-300 bg-white"
                />
              ) : (
                <p className="text-slate-800 whitespace-pre-line leading-relaxed">{info.mission}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. แผนภูมิ/ป้ายนิเทศ */}
      {activeSection === 'board-chart' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5 text-[#0d2850]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                3. แผนภูมิโครงสร้างการบริหารงาน อวท. และป้ายนิเทศประชาสัมพันธ์
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectSection('committee')}
              className="text-xs font-semibold text-blue-800 hover:text-blue-950 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>ดูรายชื่อคณะกรรมการทั้งหมด</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Interactive Org Chart */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center space-y-4">
            <div className="px-5 py-3 rounded-xl bg-[#0d2850] text-white text-center shadow-sm border-b-2 border-[#d97706] max-w-md w-full">
              <p className="text-[11px] text-amber-300 font-semibold">ประธานกรรมการบริหาร อวท. ระดับสถานศึกษา</p>
              <p className="text-sm font-bold mt-0.5">นางสาวสุปราณี เสาวคนธ์</p>
              <p className="text-[11px] text-blue-200">รักษาการในตำแหน่งผู้อำนวยการ วทอ.ตากสินระยอง</p>
            </div>

            <div className="w-0.5 h-4 bg-slate-300" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
              <div className="p-3.5 rounded-xl bg-white border border-blue-200 text-center shadow-2xs">
                <p className="text-[11px] text-blue-700 font-bold">รองประธานกรรมการบริหาร</p>
                <p className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                  นางสาวกัญญลักษณ์ ขอบอรัญเลิศสิน
                </p>
                <p className="text-[11px] text-slate-500">หัวหน้ากลุ่มงานพัฒนากิจการนักเรียน นักศึกษา</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-blue-200 text-center shadow-2xs">
                <p className="text-[11px] text-blue-700 font-bold">หัวหน้างานกิจกรรมนักเรียน นักศึกษา</p>
                <p className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                  ว่าที่ร้อยตรีสุริยา สิทธิเสรีวงษ์
                </p>
                <p className="text-[11px] text-slate-500">กำกับดูแลกิจกรรม อวท. และชมรมวิชาชีพ</p>
              </div>
            </div>

            <div className="w-0.5 h-4 bg-slate-300" />

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-center max-w-xl w-full">
              <p className="text-xs font-bold text-amber-950">
                คณะกรรมการดำเนินงาน อวท. (นักเรียน/นักศึกษา) &amp; ครูที่ปรึกษาชมรมวิชาชีพ
              </p>
              <p className="text-[11px] text-amber-800 mt-0.5">
                ประสานงานการจัดทำแผนปฏิบัติการ ผป.1-1 ถึง ผป.9 และดำเนินกิจกรรม 5 ด้าน
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full pt-2">
              {CLUB_LIST.map((club, idx) => (
                <div
                  key={club}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs flex items-center gap-2"
                >
                  <span className="w-5 h-5 rounded-full bg-[#0d2850] text-amber-300 text-[10px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-medium text-slate-800 truncate" title={club}>
                    {club}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Notice Board Preview */}
          <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <p className="font-bold text-blue-950">ป้ายนิเทศประชาสัมพันธ์ข่าวสารและแผนผังองค์การ</p>
              <p className="text-slate-600 mt-0.5 font-['Sarabun',sans-serif]">
                จัดแสดงข้อมูลประกาศแต่งตั้งคณะกรรมการ ปฏิทินกิจกรรมรายภาคเรียน และผลงานรางวัลดีเด่น ณ บอร์ดหน้าห้อง อวท.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('officialForms')}
              className="px-3.5 py-2 rounded-lg bg-[#0d2850] text-white font-semibold shrink-0 cursor-pointer"
            >
              พิมพ์ประกาศคำสั่งแต่งตั้ง (อวท.31)
            </button>
          </div>
        </div>
      )}

      {/* 4. การจัดสำนักงาน */}
      {activeSection === 'office-setup' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-emerald-700" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                4. การจัดสำนักงานและห้องปฏิบัติการ อวท.
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
              <span>ความพร้อมสำนักงาน: {readyChecklistCount}/{info.officeChecklist.length} รายการ ({readyPercent}%)</span>
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all"
              style={{ width: `${readyPercent}%` }}
            />
          </div>

          <div className="space-y-2.5">
            {info.officeChecklist.map((item) => (
              <div
                key={item.id}
                className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition ${
                  item.ready ? 'bg-emerald-50/40 border-emerald-200' : 'bg-amber-50/40 border-amber-200'
                }`}
              >
                <div className="space-y-0.5 text-xs sm:text-sm">
                  <p className="font-bold text-slate-900">{item.item}</p>
                  <p className="text-xs text-slate-600 font-['Sarabun',sans-serif]">
                    จุดติดตั้ง/จัดเก็บ: {item.location} • หมายเหตุ: {item.note}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!canEdit}
                  onClick={() => handleToggleChecklist(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border shrink-0 transition ${
                    item.ready
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : 'bg-amber-100 text-amber-900 border-amber-300'
                  } ${canEdit ? 'cursor-pointer hover:opacity-90' : 'cursor-default'}`}
                >
                  {item.ready ? '✓ พร้อมสมบูรณ์' : 'กำลังปรับปรุง'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. คณะกรรมการ */}
      {activeSection === 'committee' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#0d2850]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                5. ทำเนียบคณะกรรมการดำเนินงานและครูที่ปรึกษา อวท.
              </h3>
            </div>
            <span className="text-xs text-slate-500">ทั้งหมด {info.committeeList.length} ตำแหน่ง</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#0d2850] text-white">
                  <th className="p-3 rounded-tl-lg">ลำดับ</th>
                  <th className="p-3">ชื่อ-นามสกุล</th>
                  <th className="p-3">ตำแหน่งใน อวท.</th>
                  <th className="p-3">สังกัด / ชมรม</th>
                  <th className="p-3">ประเภท</th>
                  {canEdit && <th className="p-3 text-center rounded-tr-lg">จัดการ</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-['Sarabun',sans-serif]">
                {info.committeeList.map((member, idx) => (
                  <tr key={member.id} className="hover:bg-slate-50">
                    <td className="p-3 text-slate-500 font-mono">{idx + 1}</td>
                    <td className="p-3 font-bold text-slate-900">{member.name}</td>
                    <td className="p-3 text-blue-900 font-medium">{member.position}</td>
                    <td className="p-3 text-slate-600">{member.department}</td>
                    <td className="p-3">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                          member.category.includes('ผู้บริหาร')
                            ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                            : 'bg-amber-50 text-amber-900 border-amber-200'
                        }`}
                      >
                        {member.category.includes('ผู้บริหาร') ? 'ผู้บริหาร/ครูที่ปรึกษา' : 'กรรมการนักเรียน/นักศึกษา'}
                      </span>
                    </td>
                    {canEdit && (
                      <td className="p-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveCommittee(member.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md cursor-pointer"
                          title="ลบรายชื่อ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {canEdit && (
            <form
              onSubmit={handleAddCommittee}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs"
            >
              <p className="font-bold text-slate-800 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-[#0d2850]" />
                <span>เพิ่มรายชื่อคณะกรรมการเพิ่มเติม</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                <input
                  type="text"
                  required
                  placeholder="ชื่อ-นามสกุล"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="p-2 border border-slate-300 rounded-lg bg-white"
                />
                <input
                  type="text"
                  required
                  placeholder="ตำแหน่งใน อวท."
                  value={newMemberPos}
                  onChange={(e) => setNewMemberPos(e.target.value)}
                  className="p-2 border border-slate-300 rounded-lg bg-white"
                />
                <input
                  type="text"
                  placeholder="สังกัด/ชมรม"
                  value={newMemberDept}
                  onChange={(e) => setNewMemberDept(e.target.value)}
                  className="p-2 border border-slate-300 rounded-lg bg-white"
                />
                <select
                  value={newMemberCat}
                  onChange={(e) => setNewMemberCat(e.target.value as CommitteeMemberItem['category'])}
                  className="p-2 border border-slate-300 rounded-lg bg-white cursor-pointer"
                >
                  <option value="คณะกรรมการดำเนินงาน (นักเรียน/นักศึกษา)">กรรมการนักเรียน/นักศึกษา</option>
                  <option value="ผู้บริหารและที่ปรึกษา">ผู้บริหารและครูที่ปรึกษา</option>
                </select>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#0d2850] hover:bg-blue-900 text-white font-bold cursor-pointer"
                >
                  + เพิ่มเข้าทำเนียบคณะกรรมการ
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* 6. แผนปฏิบัติการ */}
      {activeSection === 'action-plan' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <CalendarRange className="w-5 h-5 text-[#0d2850]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                6. แผนปฏิบัติการประจำปีการศึกษา อวท. วทอ.ตากสินระยอง
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab('officialForms')}
                className="px-3 py-1.5 rounded-lg bg-[#800020] text-white text-xs font-bold cursor-pointer"
              >
                จัดทำบันทึกขออนุมัติแผน
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('evidenceArchive')}
                className="px-3 py-1.5 rounded-lg bg-[#0d2850] text-white text-xs font-bold cursor-pointer"
              >
                ไปคลังเอกสาร ผป.
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
              <span className="text-blue-800 font-semibold">จำนวนโครงการตามแผนปฏิบัติการ</span>
              <p className="text-2xl font-bold font-mono text-[#0d2850] mt-1">{projects.length} โครงการ</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <span className="text-emerald-800 font-semibold">งบประมาณจัดสรรรวมทั้งสิ้น</span>
              <p className="text-2xl font-bold font-mono text-emerald-900 mt-1">
                {totalBudget.toLocaleString('th-TH')} บาท
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
              <span className="text-amber-900 font-semibold">สถานะรายงานผลโครงการ</span>
              <p className="text-sm font-bold text-amber-950 mt-2">
                รอรายงานผล {projects.filter((p) => p.status === 'รอการรายงานผล').length} โครงการ
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {projects.map((proj, idx) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <div>
                  <p className="font-bold text-slate-900">
                    {idx + 1}. {proj.name}
                  </p>
                  <p className="text-xs text-slate-600 font-['Sarabun',sans-serif] mt-0.5">
                    {proj.responsibleClub} • {proj.category}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono font-bold text-[#0d2850]">
                    {proj.budget.toLocaleString('th-TH')} บาท
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white border border-slate-300 text-slate-700">
                    {proj.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
