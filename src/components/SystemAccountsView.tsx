/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  Search, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  X, 
  Key, 
  GraduationCap, 
  Building2, 
  UserCheck, 
  Briefcase,
  User
} from 'lucide-react';
import { SystemAccountRecord, UserRole } from '../types';

interface SystemAccountsViewProps {
  accounts: SystemAccountRecord[];
  setAccounts: React.Dispatch<React.SetStateAction<SystemAccountRecord[]>>;
  currentRole: UserRole;
  onSwitchRole: (role: UserRole) => void;
}

export const SystemAccountsView: React.FC<SystemAccountsViewProps> = ({
  accounts,
  setAccounts,
  currentRole,
  onSwitchRole,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [formUsername, setFormUsername] = useState<string>('');
  const [formFullName, setFormFullName] = useState<string>('');
  const [formRole, setFormRole] = useState<UserRole>('staff');
  const [formRoleLabel, setFormRoleLabel] = useState<string>('เจ้าหน้าที่งานแผนงาน');
  const [formDept, setFormDept] = useState<string>('งานแผนงานและงบประมาณ');
  const [formEmail, setFormEmail] = useState<string>('');
  const [formPhone, setFormPhone] = useState<string>('');
  const [formStatus, setFormStatus] = useState<'ปกติ' | 'ระงับการใช้งาน'>('ปกติ');

  const filteredAccounts = accounts.filter((acc) => {
    const matchSearch = 
      acc.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.departmentOrClub.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = filterRole === 'all' || acc.role === filterRole;
    return matchSearch && matchRole;
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormUsername('');
    setFormFullName('');
    setFormRole('staff');
    setFormRoleLabel('เจ้าหน้าที่งานแผนงาน');
    setFormDept('งานแผนงานและงบประมาณ');
    setFormEmail('');
    setFormPhone('');
    setFormStatus('ปกติ');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (acc: SystemAccountRecord) => {
    setEditingId(acc.id);
    setFormUsername(acc.username);
    setFormFullName(acc.fullName);
    setFormRole(acc.role);
    setFormRoleLabel(acc.roleLabel);
    setFormDept(acc.departmentOrClub);
    setFormEmail(acc.email);
    setFormPhone(acc.phone);
    setFormStatus(acc.status);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('คุณต้องการลบบัญชีผู้ใช้นี้ออกจากระบบใช่หรือไม่?')) {
      setAccounts((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formUsername || !formFullName) {
      alert('กรุณากรอกชื่อผู้ใช้และชื่อ-นามสกุลให้ครบถ้วน');
      return;
    }

    if (editingId) {
      // Edit
      setAccounts((prev) =>
        prev.map((acc) =>
          acc.id === editingId
            ? {
                ...acc,
                username: formUsername,
                fullName: formFullName,
                role: formRole,
                roleLabel: formRoleLabel,
                departmentOrClub: formDept,
                email: formEmail,
                phone: formPhone,
                status: formStatus,
              }
            : acc
        )
      );
    } else {
      // Add new
      const newAcc: SystemAccountRecord = {
        id: `acc-${Date.now()}`,
        username: formUsername,
        fullName: formFullName,
        role: formRole,
        roleLabel: formRoleLabel,
        departmentOrClub: formDept,
        email: formEmail || `${formUsername}@taksin.ac.th`,
        phone: formPhone || '080-000-0000',
        status: formStatus,
        lastLogin: new Date().toISOString().replace('T', ' ').substring(0, 16),
      };
      setAccounts((prev) => [newAcc, ...prev]);
    }

    setIsModalOpen(false);
  };

  const getRoleBadgeStyle = (role: UserRole) => {
    switch (role) {
      case 'admin1':
        return 'bg-purple-100 text-purple-900 border-purple-300';
      case 'admin2':
        return 'bg-indigo-100 text-indigo-900 border-indigo-300';
      case 'staff':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'advisor':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'club_sec':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'student':
        return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'college':
        return 'bg-cyan-100 text-cyan-900 border-cyan-300';
      case 'evaluator':
        return 'bg-orange-100 text-orange-900 border-orange-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="space-y-6 font-['Prompt',sans-serif]">
      
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-semibold mb-2 border border-blue-200">
            <ShieldCheck className="w-4 h-4 text-blue-700" />
            <span>ระบบจัดการสิทธิ์และบัญชีผู้ใช้งาน (RBAC Management)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            ทำเนียบผู้ใช้งานและสิทธิ์การเข้าถึงระบบ (Account & Role Control)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            รองรับการกำหนดสิทธิ์ แอดมิน 1, แอดมิน 2, เจ้าหน้าที่งาน, ครูที่ปรึกษา, นักเรียน/นักศึกษา, เลขานุการชมรม, สถานศึกษา และคณะกรรมการประเมิน
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0d2850] hover:bg-blue-900 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition cursor-pointer shrink-0"
        >
          <UserPlus className="w-4 h-4 text-amber-300" />
          <span>+ เพิ่มบัญชีผู้ใช้งานใหม่</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาชื่อ, อีเมล หรือสังกัด..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-semibold text-slate-600">กรองตามสิทธิ์:</span>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium focus:outline-none cursor-pointer"
          >
            <option value="all">สิทธิ์ทั้งหมด ({accounts.length})</option>
            <option value="admin1">แอดมิน 1 (สูงสุด)</option>
            <option value="admin2">แอดมิน 2 (รอง)</option>
            <option value="staff">เจ้าหน้าที่งาน</option>
            <option value="advisor">ครูที่ปรึกษา</option>
            <option value="club_sec">เลขาธิการชมรม</option>
            <option value="student">นักเรียน/นักศึกษา</option>
            <option value="college">สถานศึกษา</option>
            <option value="evaluator">คณะกรรมการประเมิน</option>
          </select>
        </div>
      </div>

      {/* Accounts Table Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0d2850] text-white">
                <th className="p-3.5 pl-5 font-bold">ชื่อ-นามสกุล / Username</th>
                <th className="p-3.5 font-bold">สิทธิ์ใช้งาน (Role)</th>
                <th className="p-3.5 font-bold">สังกัด / ชมรม</th>
                <th className="p-3.5 font-bold">ติดต่อ</th>
                <th className="p-3.5 font-bold">สถานะ</th>
                <th className="p-3.5 pr-5 text-right font-bold">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAccounts.map((acc) => (
                <tr key={acc.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3.5 pl-5">
                    <div className="font-bold text-slate-900">{acc.fullName}</div>
                    <div className="font-mono text-[11px] text-blue-800">{acc.username}</div>
                  </td>
                  <td className="p-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeStyle(acc.role)}`}>
                      <Shield className="w-3.5 h-3.5" />
                      <span>{acc.roleLabel}</span>
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-700 max-w-xs truncate">
                    {acc.departmentOrClub}
                  </td>
                  <td className="p-3.5 text-slate-600 font-mono text-xs">
                    <div>{acc.phone}</div>
                    <div className="text-[11px] text-slate-400">{acc.email}</div>
                  </td>
                  <td className="p-3.5">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      acc.status === 'ปกติ' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${acc.status === 'ปกติ' ? 'bg-emerald-600' : 'bg-rose-600'}`}></span>
                      <span>{acc.status}</span>
                    </span>
                  </td>
                  <td className="p-3.5 pr-5 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(acc)}
                      className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-lg text-xs font-semibold border border-amber-300 transition cursor-pointer"
                      title="แก้ไขข้อมูล"
                    >
                      แก้ไข
                    </button>
                    <button
                      onClick={() => handleDelete(acc.id)}
                      className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded-lg text-xs font-semibold border border-rose-300 transition cursor-pointer"
                      title="ลบบัญชี"
                    >
                      ลบ
                    </button>
                  </td>
                </tr>
              ))}
              {filteredAccounts.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    ไม่พบบัญชีผู้ใช้งานที่ตรงกับเงื่อนไขการค้นหา
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0d2850] text-white p-4 px-6 flex items-center justify-between border-b-2 border-[#d97706]">
              <h3 className="font-bold text-base">
                {editingId ? 'แก้ไขข้อมูลบัญชีผู้ใช้งาน' : 'เพิ่มบัญชีผู้ใช้งานใหม่'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAccount} className="p-6 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">ชื่อ-นามสกุล *</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น ดร.สมชาย ใจดี"
                  value={formFullName}
                  onChange={(e) => setFormFullName(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ชื่อผู้ใช้ (Username) *</label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น admin1@ovec.go.th"
                    value={formUsername}
                    onChange={(e) => setFormUsername(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ระดับสิทธิ์ (Role) *</label>
                  <select
                    value={formRole}
                    onChange={(e) => {
                      const r = e.target.value as UserRole;
                      setFormRole(r);
                      if (r === 'admin1') setFormRoleLabel('แอดมิน 1 (ผู้ดูแลระบบสูงสุด)');
                      else if (r === 'admin2') setFormRoleLabel('แอดมิน 2 (ผู้ดูแลระบบรอง)');
                      else if (r === 'staff') setFormRoleLabel('เจ้าหน้าที่งานแผนงาน');
                      else if (r === 'advisor') setFormRoleLabel('ครูที่ปรึกษาชมรม');
                      else if (r === 'club_sec') setFormRoleLabel('เลขาธิการชมรม');
                      else if (r === 'student') setFormRoleLabel('นักเรียน/นักศึกษา');
                      else if (r === 'college') setFormRoleLabel('ผู้รับผิดชอบสถานศึกษา');
                      else if (r === 'evaluator') setFormRoleLabel('คณะกรรมการประเมิน');
                    }}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-semibold text-blue-900 cursor-pointer"
                  >
                    <option value="admin1">แอดมิน 1 (ผู้ดูแลระบบสูงสุด)</option>
                    <option value="admin2">แอดมิน 2 (ผู้ดูแลระบบรอง)</option>
                    <option value="staff">เจ้าหน้าที่งาน</option>
                    <option value="advisor">ครูที่ปรึกษาชมรม</option>
                    <option value="club_sec">เลขาธิการชมรม</option>
                    <option value="student">นักเรียน/นักศึกษา</option>
                    <option value="college">สถานศึกษา (วทอ.ตากสิน)</option>
                    <option value="evaluator">คณะกรรมการประเมิน</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">สังกัด / แผนก / ชมรม</label>
                <input
                  type="text"
                  placeholder="เช่น ชมรมวิชาชีพช่างยนต์ หรือ งานแผนงานและงบประมาณ"
                  value={formDept}
                  onChange={(e) => setFormDept(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">อีเมลติดต่อ</label>
                  <input
                    type="email"
                    placeholder="email@taksin.ac.th"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">เบอร์โทรศัพท์</label>
                  <input
                    type="text"
                    placeholder="08X-XXX-XXXX"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">สถานะบัญชี</label>
                <select
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value as any)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 cursor-pointer"
                >
                  <option value="ปกติ">ปกติ (ใช้งานได้)</option>
                  <option value="ระงับการใช้งาน">ระงับการใช้งาน</option>
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-xl font-bold shadow-md transition cursor-pointer"
                >
                  {editingId ? 'บันทึกการแก้ไข' : 'บันทึกบัญชีผู้ใช้'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
