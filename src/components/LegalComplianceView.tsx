import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Scale,
  FileText,
  Download,
  CheckCircle2,
  AlertTriangle,
  Send,
  Eye,
  ShieldAlert,
  KeyRound,
  UserCheck,
  Search,
  Activity,
} from 'lucide-react';
import {
  DSARRequest,
  DSARRequestType,
  NavTab,
  OIAInfoRequest,
  PDPAConsentRecord,
  ProjectItem,
  SecurityAuditLog,
  SystemAccountRecord,
  UserRole,
} from '../types';
import { PDPA_POLICY_VERSION, maskEmailAddress, maskPhoneNumber, sanitizeTextInput } from '../utils/security';
import { getRolePermissions } from '../utils/rbac';

interface LegalComplianceViewProps {
  currentUser: SystemAccountRecord;
  effectiveRole: UserRole;
  consentRecord: PDPAConsentRecord | null;
  onUpdateConsent: (activityMediaAccepted: boolean) => void;
  dsarRequests: DSARRequest[];
  onSubmitDSAR: (type: DSARRequestType, details: string) => void;
  onUpdateDSARStatus: (
    id: string,
    status: DSARRequest['status'],
    adminNote: string
  ) => void;
  oiaRequests: OIAInfoRequest[];
  onSubmitOIA: (
    sectionRef: OIAInfoRequest['sectionRef'],
    topic: string,
    purpose: string
  ) => void;
  onUpdateOIAStatus: (
    id: string,
    status: OIAInfoRequest['status'],
    officerRemark: string
  ) => void;
  auditLogs: SecurityAuditLog[];
  projects: ProjectItem[];
  onNavigateTab: (tab: NavTab) => void;
}

type ComplianceSubTab = 'pdpa' | 'oia' | 'dsar' | 'cyber';

export const LegalComplianceView: React.FC<LegalComplianceViewProps> = ({
  currentUser,
  effectiveRole,
  consentRecord,
  onUpdateConsent,
  dsarRequests,
  onSubmitDSAR,
  onUpdateDSARStatus,
  oiaRequests,
  onSubmitOIA,
  onUpdateOIAStatus,
  auditLogs,
  projects,
  onNavigateTab,
}) => {
  const permissions = getRolePermissions(effectiveRole);
  const [activeTab, setActiveTab] = useState<ComplianceSubTab>('pdpa');

  // DSAR form state
  const [dsarType, setDsarType] = useState<DSARRequestType>('ขอเข้าถึงและรับสำเนาข้อมูล (ม.30)');
  const [dsarDetails, setDsarDetails] = useState<string>('');
  const [dsarFeedback, setDsarFeedback] = useState<string | null>(null);

  // OIA form state (มาตรา 11)
  const [oiaSection, setOiaSection] = useState<OIAInfoRequest['sectionRef']>('มาตรา 11 (คำขอเฉพาะราย)');
  const [oiaTopic, setOiaTopic] = useState<string>('');
  const [oiaPurpose, setOiaPurpose] = useState<string>('');
  const [oiaFeedback, setOiaFeedback] = useState<string | null>(null);

  // Audit log filter
  const [logSearch, setLogSearch] = useState<string>('');
  const [logSeverity, setLogSeverity] = useState<'all' | 'info' | 'warning' | 'critical'>('all');

  const handleDownloadMyData = () => {
    const personalDataExport = {
      exportedAt: new Date().toISOString(),
      legalBasis: 'มาตรา 31 พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA Data Portability)',
      profile: {
        id: currentUser.id,
        username: currentUser.username,
        fullName: currentUser.fullName,
        roleLabel: currentUser.roleLabel,
        departmentOrClub: currentUser.departmentOrClub,
        email: currentUser.email,
        phone: currentUser.phone,
        status: currentUser.status,
        lastLogin: currentUser.lastLogin,
      },
      pdpaConsent: consentRecord,
      myDsarRequests: dsarRequests.filter((r) => r.requesterUserId === currentUser.id),
    };

    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(personalDataExport, null, 2));
    const a = document.createElement('a');
    a.setAttribute('href', dataStr);
    a.setAttribute(
      'download',
      `pdpa_my_data_${currentUser.username.replace(/[^a-zA-Z0-9_-]/g, '_')}.json`
    );
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleExportAuditLogs = () => {
    if (!permissions.canManageAccounts) return;
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(auditLogs, null, 2));
    const a = document.createElement('a');
    a.setAttribute('href', dataStr);
    a.setAttribute(
      'download',
      `aft_security_audit_logs_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleDSARSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = sanitizeTextInput(dsarDetails, 600);
    if (!clean) return;
    onSubmitDSAR(dsarType, clean);
    setDsarDetails('');
    setDsarFeedback('ส่งคำขอใช้สิทธิเจ้าของข้อมูล (DSAR) เรียบร้อยแล้ว เจ้าหน้าที่คุ้มครองข้อมูลจะดำเนินการภายใน 30 วัน');
    setTimeout(() => setDsarFeedback(null), 5000);
  };

  const handleOIASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTopic = sanitizeTextInput(oiaTopic, 200);
    const cleanPurpose = sanitizeTextInput(oiaPurpose, 500);
    if (!cleanTopic || !cleanPurpose) return;
    onSubmitOIA(oiaSection, cleanTopic, cleanPurpose);
    setOiaTopic('');
    setOiaPurpose('');
    setOiaFeedback('บันทึกคำขอข้อมูลข่าวสารของราชการ (มาตรา 11) เรียบร้อยแล้ว');
    setTimeout(() => setOiaFeedback(null), 5000);
  };

  const visibleDsar = permissions.canManageAccounts
    ? dsarRequests
    : dsarRequests.filter((d) => d.requesterUserId === currentUser.id);

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSeverity = logSeverity === 'all' || log.severity === logSeverity;
    const q = logSearch.toLowerCase();
    const matchesQuery =
      !q ||
      log.actor.toLowerCase().includes(q) ||
      log.action.toLowerCase().includes(q) ||
      log.detail.toLowerCase().includes(q);
    return matchesSeverity && matchesQuery;
  });

  const warningOrCriticalCount = auditLogs.filter((l) => l.severity !== 'info').length;

  return (
    <div className="space-y-6 font-['Prompt',sans-serif]">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 text-xs font-semibold mb-2 border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>PDPA • พ.ร.บ. ข้อมูลข่าวสาร พ.ศ. 2540 • ระบบป้องกันภัยคุกคามไซเบอร์</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0d2850]">
            ศูนย์ธรรมาภิบาลข้อมูล กฎหมาย และความมั่นคงปลอดภัยไซเบอร์
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            กำกับดูแลข้อมูลส่วนบุคคลตาม พ.ร.บ. PDPA พ.ศ. 2562, การเปิดเผยข้อมูลราชการ พ.ร.บ. ข้อมูลข่าวสารฯ พ.ศ. 2540 และกลไกป้องกันการโจมตีระบบ
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('pdpa')}
            className={`px-3.5 py-2 rounded-xl font-bold transition cursor-pointer border ${
              activeTab === 'pdpa'
                ? 'bg-[#0d2850] text-white border-[#0d2850]'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            1. นโยบาย PDPA
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('oia')}
            className={`px-3.5 py-2 rounded-xl font-bold transition cursor-pointer border ${
              activeTab === 'oia'
                ? 'bg-[#0d2850] text-white border-[#0d2850]'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            2. พ.ร.บ. ข้อมูลข่าวสารฯ
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dsar')}
            className={`px-3.5 py-2 rounded-xl font-bold transition cursor-pointer border ${
              activeTab === 'dsar'
                ? 'bg-[#0d2850] text-white border-[#0d2850]'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            3. ยื่นใช้สิทธิข้อมูล ({visibleDsar.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cyber')}
            className={`px-3.5 py-2 rounded-xl font-bold transition cursor-pointer border inline-flex items-center gap-1.5 ${
              activeTab === 'cyber'
                ? 'bg-[#800020] text-white border-[#800020]'
                : 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>4. ป้องกันแฮกเกอร์ & Audit Log</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PDPA Policy & Consent Controls */}
      {activeTab === 'pdpa' && (
        <div className="space-y-6">
          {/* Consent Status & My Data Export */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-bold text-base text-slate-900">
                    สถานะความยินยอมของท่าน ({currentUser.fullName})
                  </h3>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                  {consentRecord ? `ยินยอมแล้ว (${consentRecord.policyVersion})` : PDPA_POLICY_VERSION}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-['Sarabun',sans-serif]">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block">ข้อมูลยืนยันตัวตน (ปิดบังอัตโนมัติ):</span>
                  <p className="font-mono font-bold text-slate-900 mt-1">{maskEmailAddress(currentUser.email)}</p>
                  <p className="font-mono text-slate-600">{maskPhoneNumber(currentUser.phone)}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block">วันเวลาที่ยืนยันความยินยอม:</span>
                  <p className="font-mono font-bold text-blue-900 mt-1">
                    {consentRecord?.acceptedAt || 'เพิ่งเข้าใช้งาน'}
                  </p>
                  <p className="text-[11px] text-emerald-700 mt-0.5">
                    ข้อมูลจำเป็นต่อระบบ: อนุญาตตามฐานภารกิจรัฐ (ม.24)
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs">
                  <p className="font-bold text-slate-900">
                    ความยินยอมเผยแพร่ภาพถ่ายกิจกรรมและผลงานดีเด่น (ม.19)
                  </p>
                  <p className="text-slate-600 mt-0.5">
                    สถานะปัจจุบัน:{' '}
                    <strong className={consentRecord?.activityMediaAccepted ? 'text-emerald-700' : 'text-rose-700'}>
                      {consentRecord?.activityMediaAccepted ? 'ยินยอมให้เผยแพร่' : 'งดเผยแพร่ (ถอนความยินยอมแล้ว)'}
                    </strong>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onUpdateConsent(!(consentRecord?.activityMediaAccepted ?? true))}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0d2850] hover:bg-blue-900 text-white transition cursor-pointer shrink-0"
                >
                  {consentRecord?.activityMediaAccepted ? 'ถอนความยินยอมภาพกิจกรรม' : 'เปิดยินยอมภาพกิจกรรม'}
                </button>
              </div>
            </div>

            <div className="bg-[#0d2850] text-white p-6 rounded-2xl border-t-4 border-[#d97706] flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider text-amber-300 font-bold">
                  สิทธิของเจ้าของข้อมูล (PDPA ม.30-31)
                </span>
                <h3 className="text-lg font-bold">ดาวน์โหลดข้อมูลส่วนบุคคลของฉัน</h3>
                <p className="text-xs text-slate-200 font-['Sarabun',sans-serif] leading-relaxed">
                  ท่านสามารถส่งออกสำเนาข้อมูลบัญชีผู้ใช้ ประวัติความยินยอม และคำขอใช้สิทธิทั้งหมดในรูปแบบไฟล์ JSON ที่อ่านได้ทันที
                </p>
              </div>

              <button
                type="button"
                onClick={handleDownloadMyData}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#d97706] hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-md transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>ส่งออกข้อมูลของฉัน (JSON)</span>
              </button>
            </div>
          </div>

          {/* Full PDPA Policy Notice */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 font-['Sarabun',sans-serif]">
            <h3 className="font-bold text-base text-[#0d2850] font-['Prompt',sans-serif]">
              นโยบายการคุ้มครองข้อมูลส่วนบุคคล (Privacy Policy) — พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <p className="font-bold text-slate-900 font-['Prompt',sans-serif]">1. ผู้ควบคุมข้อมูลส่วนบุคคลและ DPO</p>
                <p>วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง (งานเทคโนโลยีสารสนเทศ กลุ่มงานแผนงานและงบประมาณ)</p>
                <p>ติดต่อเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (DPO): <span className="font-mono text-blue-800">aft.trct2561@gmail.com</span></p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <p className="font-bold text-slate-900 font-['Prompt',sans-serif]">2. ฐานกฎหมายและวัตถุประสงค์ (ม.24 / ม.26)</p>
                <p>ประมวลผลข้อมูลเพื่อการดำเนินงานองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.) การจัดทำเอกสาร PDCA และรายงานผลการประเมินต่อ สอศ. ตามระเบียบ พ.ศ. 2562</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <p className="font-bold text-slate-900 font-['Prompt',sans-serif]">3. ระยะเวลาการจัดเก็บและการส่งต่อข้อมูล</p>
                <p>จัดเก็บตลอดปีการศึกษาและตามรอบการประเมินมาตรฐานสถานศึกษา (3–5 ปี) โดยส่งไฟล์ PDF เฉพาะที่ผู้ใช้สั่งอัปโหลดไปยัง Google Drive ทางการของวิทยาลัยผ่าน HTTPS เท่านั้น</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <p className="font-bold text-slate-900 font-['Prompt',sans-serif]">4. มาตรการคุ้มครองข้อมูล (ม.37)</p>
                <p>ใช้การเข้ารหัส SHA-256 + Salt สำหรับรหัสผ่าน, ระบบจำกัดสิทธิ์ตามบทบาท (RBAC), ป้องกัน XSS/CSRF/Path Traversal และบันทึกประวัติการเข้าถึงข้อมูลอย่างเป็นระบบ</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Official Information Act B.E. 2540 */}
      {activeTab === 'oia' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 text-[11px] font-bold">
                มาตรา 7 (เผยแพร่ในราชกิจจาฯ / เว็บไซต์)
              </span>
              <h3 className="font-bold text-sm text-slate-900">โครงสร้างองค์กรและอำนาจหน้าที่</h3>
              <p className="text-xs text-slate-600 font-['Sarabun',sans-serif] leading-relaxed">
                อวท. วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง (รหัส C53948062) ดำเนินงานตามระเบียบ สอศ. ว่าด้วย อวท. พ.ศ. 2562
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('manual')}
                className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
              >
                ดูระเบียบและคู่มือ &rarr;
              </button>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-bold">
                มาตรา 9 (จัดไว้ให้ประชาชนเข้าตรวจดูได้)
              </span>
              <h3 className="font-bold text-sm text-slate-900">แผนงาน งบประมาณ และผลประเมิน</h3>
              <p className="text-xs text-slate-600 font-['Sarabun',sans-serif] leading-relaxed">
                เปิดเผยแผนปฏิบัติการและโครงการ อวท. จำนวน {projects.length} โครงการ รวมถึงผลการประเมินมาตรฐานย้อนหลัง 3 ปี
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('evalHistory')}
                className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                ตรวจดูผลประเมินย้อนหลัง &rarr;
              </button>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                มาตรา 23–24 (ข้อมูลส่วนบุคคลในครอบครองรัฐ)
              </span>
              <h3 className="font-bold text-sm text-slate-900">การคุ้มครองและปิดบังข้อมูลส่วนบุคคล</h3>
              <p className="text-xs text-slate-600 font-['Sarabun',sans-serif] leading-relaxed">
                ห้ามเปิดเผยข้อมูลส่วนบุคคลที่อาจกระทบสิทธิของนักเรียน/ครู โดยระบบจะทำการ Mask ข้อมูลติดต่อเมื่อแสดงผลสาธารณะ
              </p>
            </div>
          </div>

          {/* Section 11 Request Form + Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleOIASubmit}
              className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4"
            >
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Scale className="w-5 h-5 text-[#d97706]" />
                <h3 className="font-bold text-base text-slate-900">
                  ยื่นคำขอข้อมูลข่าวสารราชการ (มาตรา 11)
                </h3>
              </div>

              {oiaFeedback && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{oiaFeedback}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  หมวดอ้างอิงตาม พ.ร.บ. ข้อมูลข่าวสารฯ
                </label>
                <select
                  value={oiaSection}
                  onChange={(e) => setOiaSection(e.target.value as OIAInfoRequest['sectionRef'])}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 text-xs"
                >
                  <option value="มาตรา 11 (คำขอเฉพาะราย)">มาตรา 11 (คำขอข้อมูลข่าวสารเฉพาะราย)</option>
                  <option value="มาตรา 9 (จัดไว้ให้ตรวจดู)">มาตรา 9 (ขอตรวจดูข้อมูลแผนงาน/งบประมาณ)</option>
                  <option value="มาตรา 7 (เผยแพร่ทั่วไป)">มาตรา 7 (ขอข้อมูลโครงสร้างและอำนาจหน้าที่)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  ชื่อเรื่อง / เอกสารที่ขอตรวจดู *
                </label>
                <input
                  type="text"
                  required
                  value={oiaTopic}
                  onChange={(e) => setOiaTopic(e.target.value)}
                  placeholder="เช่น สรุปงบประมาณโครงการ อวท. ภาคเรียนที่ 1/2569"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  วัตถุประสงค์ในการนำไปใช้ *
                </label>
                <textarea
                  rows={3}
                  required
                  value={oiaPurpose}
                  onChange={(e) => setOiaPurpose(e.target.value)}
                  placeholder="ระบุเหตุผลหรือวัตถุประสงค์ในการขอเข้าถึงข้อมูล..."
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#0d2850] hover:bg-blue-900 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                <Send className="w-4 h-4 text-amber-300" />
                <span>ส่งคำขอข้อมูลข่าวสาร (ม.11)</span>
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900">
                  รายการคำขอข้อมูลข่าวสารของราชการ ({oiaRequests.length})
                </h3>
                <span className="text-[11px] text-slate-400">พ.ร.บ. ข้อมูลข่าวสาร พ.ศ. 2540</span>
              </div>

              <div className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
                {oiaRequests.length === 0 ? (
                  <div className="p-10 text-center text-xs text-slate-400">
                    ยังไม่มีคำขอข้อมูลข่าวสารราชการในระบบ
                  </div>
                ) : (
                  oiaRequests.map((req) => (
                    <div key={req.id} className="p-4 space-y-2 text-xs hover:bg-slate-50">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono font-bold text-blue-900">{req.trackingNo}</span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 font-semibold text-[11px]">
                          {req.status}
                        </span>
                      </div>
                      <p className="font-bold text-slate-900 text-sm">{req.topic}</p>
                      <p className="text-slate-600">
                        ผู้ขอ: {req.requesterName} • {req.sectionRef} • วันที่: {req.submittedAt}
                      </p>
                      <p className="text-slate-500">วัตถุประสงค์: {req.purpose}</p>

                      {permissions.canManageAccounts && (
                        <div className="pt-2 flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateOIAStatus(
                                req.id,
                                'อนุญาตเปิดเผยข้อมูล',
                                `อนุมัติโดย ${currentUser.fullName}`
                              )
                            }
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg font-semibold cursor-pointer"
                          >
                            อนุญาตเปิดเผย
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateOIAStatus(
                                req.id,
                                'เปิดเผยบางส่วน (ปิดบังข้อมูลส่วนบุคคล ม.24)',
                                'ปิดบังข้อมูลส่วนบุคคลตาม ม.24 แล้ว'
                              )
                            }
                            className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg font-semibold cursor-pointer"
                          >
                            เปิดเผยบางส่วน (ม.24)
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateOIAStatus(
                                req.id,
                                'ปฏิเสธตาม ม.14-15',
                                'เข้าข้อยกเว้นตามมาตรา 14-15'
                              )
                            }
                            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 rounded-lg font-semibold cursor-pointer"
                          >
                            ปฏิเสธ (ม.14-15)
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PDPA Data Subject Rights (DSAR) */}
      {activeTab === 'dsar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleDSARSubmit}
            className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <UserCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-base text-slate-900">
                แบบฟอร์มใช้สิทธิเจ้าของข้อมูลส่วนบุคคล (DSAR)
              </h3>
            </div>

            {dsarFeedback && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{dsarFeedback}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ประเภทสิทธิที่ต้องการยื่นคำขอ (พ.ร.บ. PDPA)
              </label>
              <select
                value={dsarType}
                onChange={(e) => setDsarType(e.target.value as DSARRequestType)}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 text-xs"
              >
                <option value="ขอเข้าถึงและรับสำเนาข้อมูล (ม.30)">ขอเข้าถึงและรับสำเนาข้อมูล (มาตรา 30)</option>
                <option value="ขอแก้ไขข้อมูลให้ถูกต้อง (ม.35)">ขอแก้ไขข้อมูลให้ถูกต้อง (มาตรา 35)</option>
                <option value="ขอระงับการใช้ข้อมูล (ม.34)">ขอระงับการใช้ข้อมูล (มาตรา 34)</option>
                <option value="ขอลบหรือทำลายข้อมูล (ม.33)">ขอลบหรือทำลายข้อมูล (มาตรา 33)</option>
                <option value="ขอถอนความยินยอม (ม.19)">ขอถอนความยินยอม (มาตรา 19)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                รายละเอียดคำขอ *
              </label>
              <textarea
                rows={4}
                required
                value={dsarDetails}
                onChange={(e) => setDsarDetails(e.target.value)}
                placeholder="ระบุรายการข้อมูลที่ต้องการให้ตรวจสอบ แก้ไข หรือลบ..."
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>ยื่นคำขอใช้สิทธิ PDPA</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">
                ติดตามคำขอใช้สิทธิข้อมูลส่วนบุคคล ({visibleDsar.length})
              </h3>
              <span className="text-[11px] text-slate-400">กรอบเวลาดำเนินการไม่เกิน 30 วัน</span>
            </div>

            <div className="divide-y divide-slate-100 max-h-[440px] overflow-y-auto">
              {visibleDsar.length === 0 ? (
                <div className="p-10 text-center text-xs text-slate-400">
                  ยังไม่มีประวัติการยื่นคำขอใช้สิทธิ PDPA
                </div>
              ) : (
                visibleDsar.map((req) => (
                  <div key={req.id} className="p-4 space-y-2 text-xs hover:bg-slate-50">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono font-bold text-blue-900">{req.trackingNo}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-semibold text-[11px]">
                        {req.status}
                      </span>
                    </div>
                    <p className="font-bold text-slate-900">{req.requestType}</p>
                    <p className="text-slate-600">
                      ผู้ยื่น: {req.requesterName} ({req.requesterUsername}) • {req.submittedAt}
                    </p>
                    <p className="text-slate-500">{req.details}</p>

                    {permissions.canManageAccounts && (
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateDSARStatus(req.id, 'กำลังตรวจสอบ', `รับเรื่องโดย ${currentUser.fullName}`)
                          }
                          className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg font-semibold cursor-pointer"
                        >
                          รับตรวจสอบ
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateDSARStatus(req.id, 'ดำเนินการแล้วเสร็จ', `เสร็จสิ้นโดย ${currentUser.fullName}`)
                          }
                          className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg font-semibold cursor-pointer"
                        >
                          ดำเนินการเสร็จสิ้น
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateDSARStatus(
                              req.id,
                              'ปฏิเสธตามข้อยกเว้นกฎหมาย',
                              'ต้องเก็บรักษาตามกฎหมายการศึกษา/ราชการ'
                            )
                          }
                          className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 rounded-lg font-semibold cursor-pointer"
                        >
                          ปฏิเสธตามข้อยกเว้น
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Cyber Defense & Audit Log */}
      {activeTab === 'cyber' && (
        <div className="space-y-6">
          {/* Active Defense Controls Matrix */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-base text-slate-900">
                  มาตรการป้องกันการโจมตีทางไซเบอร์ที่ทำงานอยู่จริงในระบบ (8 Layers)
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                ป้องกันครบทุกชั้น (Active)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                {
                  title: '1. เข้ารหัสรหัสผ่าน SHA-256 + Salt',
                  desc: 'ไม่เก็บรหัสผ่านดิบ (Plaintext) ลงหน่วยความจำถาวร ใช้การแฮช 200 รอบพร้อมเปรียบเทียบแบบ Constant-Time',
                },
                {
                  title: '2. ป้องกัน Brute-Force & เดาพาสเวิร์ด',
                  desc: 'ล็อกบัญชีอัตโนมัติ 5 นาทีเมื่อกรอกรหัสผิดครบ 5 ครั้ง และตรวจจับการสุ่มรหัสผ่านข้ามบัญชี',
                },
                {
                  title: '3. ลายเซ็น Session & Idle Auto-Logout',
                  desc: 'ตรวจสอบลายเซ็นป้องกันการปลอมแปลงสิทธิ์ในเบราว์เซอร์ และล็อกเอาต์อัตโนมัติเมื่อไม่ใช้งาน 30 นาที',
                },
                {
                  title: '4. Content Security Policy (CSP)',
                  desc: 'จำกัดโดเมนสคริปต์และการเชื่อมต่อเฉพาะที่อนุญาต ป้องกันการฝังสคริปต์อันตรายและ Mime-Sniffing',
                },
                {
                  title: '5. ป้องกัน XSS & Prototype Pollution',
                  desc: 'คัดกรองแท็กอันตรายและอักขระควบคุมในทุกฟอร์ม พร้อมตัดคีย์ __proto__ เมื่อนำเข้า JSON',
                },
                {
                  title: '6. ตรวจ Magic-Byte ไฟล์ PDF (%PDF-)',
                  desc: 'ตรวจลายเซ็นไบต์หัวไฟล์จริงและป้องกัน Path Traversal ก่อนอนุญาตอัปโหลดขึ้น Google Drive',
                },
                {
                  title: '7. Strict HTTPS & Allowlist URL',
                  desc: 'บล็อกลิงก์ javascript:/data: และบังคับ URL ของ Google Apps Script ให้ใช้เฉพาะ script.google.com',
                },
                {
                  title: '8. RBAC & PII Masking (PDPA)',
                  desc: 'แยกสิทธิ์ 8 ระดับอย่างเข้มงวด ปิดบังอีเมล/เบอร์โทร และบันทึก Security Audit Log ทุกเหตุการณ์สำคัญ',
                },
              ].map((ctrl) => (
                <div key={ctrl.title} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <p className="font-bold text-[#0d2850]">{ctrl.title}</p>
                  <p className="text-[11px] text-slate-600 font-['Sarabun',sans-serif] leading-relaxed">
                    {ctrl.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Log Viewer */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#800020]" />
                  <span>
                    บันทึกเหตุการณ์ความปลอดภัย (Security Audit Log — {auditLogs.length} รายการ • แจ้งเตือน {warningOrCriticalCount})
                  </span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {permissions.canManageAccounts
                    ? 'แสดงประวัติการเข้าสู่ระบบ การสกัดกั้นภัยคุกคาม และการเปลี่ยนแปลงสิทธิ์ทั้งหมด'
                    : 'สำหรับผู้ใช้งานทั่วไป จะแสดงเฉพาะเหตุการณ์ความปลอดภัยทั่วไป (รายละเอียดเชิงลึกสงวนสิทธิ์เฉพาะแอดมิน)'}
                </p>
              </div>

              {permissions.canManageAccounts && (
                <button
                  type="button"
                  onClick={handleExportAuditLogs}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-xl text-xs font-bold cursor-pointer shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300" />
                  <span>ส่งออก Audit Log (JSON)</span>
                </button>
              )}
            </div>

            {permissions.canManageAccounts ? (
              <>
                <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={logSearch}
                      onChange={(e) => setLogSearch(e.target.value)}
                      placeholder="ค้นหาเหตุการณ์, ผู้ใช้ หรือรายละเอียด..."
                      className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs"
                    />
                  </div>
                  <select
                    value={logSeverity}
                    onChange={(e) => setLogSeverity(e.target.value as any)}
                    className="w-full sm:w-auto px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    <option value="all">ระดับความสำคัญทั้งหมด</option>
                    <option value="info">ปกติ (Info)</option>
                    <option value="warning">เฝ้าระวัง (Warning)</option>
                    <option value="critical">อันตราย / สกัดกั้น (Critical)</option>
                  </select>
                </div>

                <div className="overflow-x-auto max-h-[420px]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 sticky top-0">
                      <tr>
                        <th className="py-3 px-4 whitespace-nowrap">วัน-เวลา</th>
                        <th className="py-3 px-4">ระดับ</th>
                        <th className="py-3 px-4">ผู้ดำเนินการ</th>
                        <th className="py-3 px-4">เหตุการณ์</th>
                        <th className="py-3 px-4">รายละเอียด</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                            {log.timestamp}
                          </td>
                          <td className="py-2.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                log.severity === 'critical'
                                  ? 'bg-rose-100 text-rose-800 border border-rose-300'
                                  : log.severity === 'warning'
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                  : 'bg-blue-50 text-blue-800 border border-blue-200'
                              }`}
                            >
                              {log.severity}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 font-mono text-slate-800">{log.actor}</td>
                          <td className="py-2.5 px-4 font-semibold text-slate-900">{log.action}</td>
                          <td className="py-2.5 px-4 text-slate-600">{log.detail}</td>
                        </tr>
                      ))}
                      {filteredLogs.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-slate-400">
                            ยังไม่มีบันทึกเหตุการณ์ที่ตรงกับเงื่อนไข
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 space-y-2">
                <KeyRound className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="font-bold text-slate-700">
                  บันทึก Audit Log เชิงลึกสงวนสิทธิ์การเข้าถึงเฉพาะผู้ดูแลระบบ (แอดมิน 1 / แอดมิน 2)
                </p>
                <p>ตามหลักการจำกัดสิทธิ์เข้าถึงข้อมูลเท่าที่จำเป็น (Least Privilege)</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
