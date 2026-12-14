/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  UserPlus,
  Shield,
  ShieldCheck,
  Search,
  X,
  KeyRound,
  AlertCircle,
  CheckCircle2,
  LogIn,
  Eye,
  EyeOff,
} from 'lucide-react';
import { SecuritySeverity, SystemAccountRecord, UserRole } from '../types';
import { ROLE_META } from '../utils/rbac';
import {
  evaluatePasswordStrength,
  hashPassword,
  maskPhoneNumber,
  sanitizeTextInput,
} from '../utils/security';

interface SystemAccountsViewProps {
  accounts: SystemAccountRecord[];
  setAccounts: React.Dispatch<React.SetStateAction<SystemAccountRecord[]>>;
  currentUser: SystemAccountRecord;
  onSwitchAccount: (account: SystemAccountRecord) => void;
  onAuditLog?: (
    action: string,
    category: 'auth' | 'rbac' | 'data' | 'pdpa' | 'oia' | 'defense',
    severity: SecuritySeverity,
    detail: string
  ) => void;
}

export const SystemAccountsView: React.FC<SystemAccountsViewProps> = ({
  accounts,
  setAccounts,
  currentUser,
  onSwitchAccount,
  onAuditLog,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Form state
  const [formUsername, setFormUsername] = useState<string>('');
  const [formPassword, setFormPassword] = useState<string>('');
  const [showFormPassword, setShowFormPassword] = useState<boolean>(false);
  const [formFullName, setFormFullName] = useState<string>('');
  const [formRole, setFormRole] = useState<UserRole>('staff');
  const [formRoleLabel, setFormRoleLabel] = useState<string>(ROLE_META.staff.label);
  const [formDept, setFormDept] = useState<string>('งานแผนงานและงบประมาณ');
  const [formEmail, setFormEmail] = useState<string>('');
  const [formPhone, setFormPhone] = useState<string>('');
  const [formStatus, setFormStatus] = useState<'ปกติ' | 'ระงับการใช้งาน'>('ปกติ');
  const [formError, setFormError] = useState<string | null>(null);

  const filteredAccounts = accounts.filter((acc) => {
    const q = searchTerm.toLowerCase();
    const matchSearch =
      acc.fullName.toLowerCase().includes(q) ||
      acc.username.toLowerCase().includes(q) ||
      acc.departmentOrClub.toLowerCase().includes(q) ||
      acc.email.toLowerCase().includes(q);
    const matchRole = filterRole === 'all' || acc.role === filterRole;
    return matchSearch && matchRole;
  });

  const notifyStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 4000);
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormError(null);
    setFormUsername('');
    setFormPassword('');
    setShowFormPassword(false);
    setFormFullName('');
    setFormRole('staff');
    setFormRoleLabel(ROLE_META.staff.label);
    setFormDept('งานแผนงานและงบประมาณ วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง');
    setFormEmail('');
    setFormPhone('');
    setFormStatus('ปกติ');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (acc: SystemAccountRecord) => {
    setEditingId(acc.id);
    setFormError(null);
    setFormUsername(acc.username);
    setFormPassword('');
    setShowFormPassword(false);
    setFormFullName(acc.fullName);
    setFormRole(acc.role);
    setFormRoleLabel(acc.roleLabel);
    setFormDept(acc.departmentOrClub);
    setFormEmail(acc.email);
    setFormPhone(acc.phone);
    setFormStatus(acc.status);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = (id: string) => {
    if (id === currentUser.id) return;
    const target = accounts.find((a) => a.id === id);
    setAccounts((prev) => prev.filter((a) => a.id !== id));
    setConfirmDeleteId(null);
    onAuditLog?.(
      'ลบบัญชีผู้ใช้งานระบบ',
      'rbac',
      'warning',
      `ลบบัญชี ${target?.username || id} (${target?.fullName || '-'})`
    );
    notifyStatus('ลบบัญชีผู้ใช้งานออกจากระบบเรียบร้อยแล้ว');
  };

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedUsername = sanitizeTextInput(formUsername, 100);
    const trimmedFullName = sanitizeTextInput(formFullName, 120);
    const trimmedPassword = formPassword.trim();

    if (!trimmedUsername || !trimmedFullName) {
      setFormError('กรุณากรอกชื่อผู้ใช้ (Username) และชื่อ-นามสกุลให้ครบถ้วน');
      return;
    }

    const duplicate = accounts.find(
      (a) => a.username.toLowerCase() === trimmedUsername.toLowerCase() && a.id !== editingId
    );
    if (duplicate) {
      setFormError(`ชื่อผู้ใช้ "${trimmedUsername}" มีอยู่ในระบบแล้ว กรุณาใช้ชื่ออื่น`);
      return;
    }

    if (!editingId) {
      const strength = evaluatePasswordStrength(trimmedPassword);
      if (!strength.isAcceptable) {
        setFormError(`รหัสผ่านไม่ผ่านเกณฑ์ความปลอดภัย: ${strength.issues.join(', ')}`);
        return;
      }
    }

    if (editingId && trimmedPassword) {
      const strength = evaluatePasswordStrength(trimmedPassword);
      if (!strength.isAcceptable) {
        setFormError(`รหัสผ่านใหม่ไม่ผ่านเกณฑ์ความปลอดภัย: ${strength.issues.join(', ')}`);
        return;
      }
    }

    if (editingId) {
      const hashed = trimmedPassword ? await hashPassword(trimmedPassword) : null;
      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id !== editingId) return acc;
          const nextAcc: SystemAccountRecord = {
            ...acc,
            username: trimmedUsername,
            fullName: trimmedFullName,
            role: formRole,
            roleLabel: formRoleLabel,
            departmentOrClub: sanitizeTextInput(formDept, 160) || '-',
            email: sanitizeTextInput(formEmail, 120) || trimmedUsername,
            phone: sanitizeTextInput(formPhone, 40) || '-',
            status: formStatus,
            ...(hashed
              ? {
                  passwordHash: hashed.hash,
                  passwordSalt: hashed.salt,
                  mustChangePassword: false,
                }
              : {}),
          };
          delete nextAcc.password;
          return nextAcc;
        })
      );
      onAuditLog?.(
        hashed ? 'แก้ไขข้อมูลและรีเซ็ตรหัสผ่านบัญชี' : 'แก้ไขข้อมูลสิทธิ์บัญชีผู้ใช้งาน',
        'rbac',
        formStatus === 'ระงับการใช้งาน' ? 'warning' : 'info',
        `บัญชี ${trimmedUsername} • สิทธิ์ ${formRoleLabel} • สถานะ ${formStatus}`
      );
      notifyStatus(`บันทึกข้อมูลบัญชี "${trimmedFullName}" เรียบร้อยแล้ว`);
    } else {
      const hashed = await hashPassword(trimmedPassword);
      const newAcc: SystemAccountRecord = {
        id: `acc-${Date.now()}`,
        username: trimmedUsername,
        passwordHash: hashed.hash,
        passwordSalt: hashed.salt,
        mustChangePassword: false,
        fullName: trimmedFullName,
        role: formRole,
        roleLabel: formRoleLabel,
        departmentOrClub: sanitizeTextInput(formDept, 160) || 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
        email: sanitizeTextInput(formEmail, 120) || trimmedUsername,
        phone: sanitizeTextInput(formPhone, 40) || '-',
        status: formStatus,
        lastLogin: 'ยังไม่เคยเข้าสู่ระบบ',
      };
      setAccounts((prev) => [newAcc, ...prev]);
      onAuditLog?.(
        'สร้างบัญชีผู้ใช้งานใหม่',
        'rbac',
        'info',
        `เพิ่มบัญชี ${trimmedUsername} (${formRoleLabel})`
      );
      notifyStatus(`เพิ่มบัญชี "${trimmedFullName}" (เข้ารหัส SHA-256 Salted) เรียบร้อยแล้ว`);
    }

    setIsModalOpen(false);
  };

  const activeCount = accounts.filter((a) => a.status === 'ปกติ').length;
  const suspendedCount = accounts.filter((a) => a.status === 'ระงับการใช้งาน').length;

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
            สร้างบัญชี รีเซ็ตรหัสผ่าน ระงับการใช้งาน หรือสลับเข้าใช้งานในนามผู้ใช้อื่นได้ทันที (ผู้ใช้งานทั้งหมด {accounts.length} บัญชี • ปกติ {activeCount} • ระงับ {suspendedCount})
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

      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาชื่อ, Username, อีเมล หรือสังกัด..."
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
                <th className="p-3.5 font-bold">เข้าสู่ระบบล่าสุด</th>
                <th className="p-3.5 font-bold">สถานะ</th>
                <th className="p-3.5 pr-5 text-right font-bold">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAccounts.map((acc) => {
                const isSelf = acc.id === currentUser.id;
                const meta = ROLE_META[acc.role];

                return (
                  <tr
                    key={acc.id}
                    className={`transition ${isSelf ? 'bg-blue-50/40' : 'hover:bg-slate-50/80'}`}
                  >
                    <td className="p-3.5 pl-5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{acc.fullName}</span>
                        {isSelf && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 font-bold border border-blue-300">
                            กำลังใช้งานอยู่
                          </span>
                        )}
                      </div>
                      <div className="font-mono text-[11px] text-blue-800">{acc.username}</div>
                      <div className="font-mono text-[10px] text-emerald-700 flex items-center gap-1 mt-0.5">
                        <ShieldCheck className="w-3 h-3" />
                        <span>SHA-256 Salted (เข้ารหัสแล้ว)</span>
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                          meta?.badgeStyle || 'bg-slate-100 text-slate-800 border-slate-300'
                        }`}
                      >
                        <Shield className="w-3.5 h-3.5" />
                        <span>{acc.roleLabel}</span>
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-700 max-w-xs truncate" title={acc.departmentOrClub}>
                      {acc.departmentOrClub}
                    </td>
                    <td className="p-3.5 text-slate-600 font-mono text-xs whitespace-nowrap">
                      <div>{acc.lastLogin}</div>
                      <div className="text-[11px] text-slate-400">{maskPhoneNumber(acc.phone)}</div>
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          acc.status === 'ปกติ'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            acc.status === 'ปกติ' ? 'bg-emerald-600' : 'bg-rose-600'
                          }`}
                        />
                        <span>{acc.status}</span>
                      </span>
                    </td>
                    <td className="p-3.5 pr-5 text-right whitespace-nowrap space-x-1.5">
                      {!isSelf && acc.status === 'ปกติ' && (
                        <button
                          type="button"
                          onClick={() => onSwitchAccount(acc)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-900 rounded-lg text-xs font-semibold border border-blue-300 transition cursor-pointer"
                          title="เข้าใช้งานระบบด้วยบัญชีนี้"
                        >
                          <LogIn className="w-3 h-3" />
                          <span>สลับใช้งาน</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleOpenEdit(acc)}
                        className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-lg text-xs font-semibold border border-amber-300 transition cursor-pointer"
                        title="แก้ไขข้อมูล / รีเซ็ตรหัสผ่าน"
                      >
                        แก้ไข / รหัสผ่าน
                      </button>

                      {!isSelf && (
                        confirmDeleteId === acc.id ? (
                          <span className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleConfirmDelete(acc.id)}
                              className="px-2 py-1 bg-rose-600 text-white rounded-lg text-xs font-bold hover:bg-rose-700 cursor-pointer"
                            >
                              ยืนยันลบ
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-200 cursor-pointer"
                            >
                              ยกเลิก
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(acc.id)}
                            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded-lg text-xs font-semibold border border-rose-300 transition cursor-pointer"
                            title="ลบบัญชี"
                          >
                            ลบ
                          </button>
                        )
                      )}
                    </td>
                  </tr>
                );
              })}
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

      {/* Role Permissions Summary Grid */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-[#d97706]" />
          <span>สรุปขอบเขตสิทธิ์การใช้งานแยกตามบทบาท</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {Object.values(ROLE_META).map((item) => (
            <div key={item.role} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border ${item.badgeStyle}`}>
                {item.shortLabel}
              </span>
              <p className="text-slate-600 text-[11px] leading-relaxed pt-1">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200">
            <div className="bg-[#0d2850] text-white p-4 px-6 flex items-center justify-between border-b-2 border-[#d97706]">
              <h3 className="font-bold text-base">
                {editingId ? 'แก้ไขข้อมูล & รีเซ็ตรหัสผ่านบัญชี' : 'เพิ่มบัญชีผู้ใช้งานใหม่'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAccount} className="p-6 space-y-4 text-xs sm:text-sm">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ชื่อ-นามสกุล *</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น นางสาวปิยมาศ ธรรมหลวง หรือ ดร.สมชาย ใจดี"
                  value={formFullName}
                  onChange={(e) => setFormFullName(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ชื่อผู้ใช้ (Username) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น teacher01@taksin.ac.th"
                    value={formUsername}
                    onChange={(e) => setFormUsername(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {editingId ? 'รหัสผ่านใหม่ (เว้นว่างถ้าไม่เปลี่ยน)' : 'รหัสผ่านเริ่มต้น *'}
                  </label>
                  <div className="relative">
                    <input
                      type={showFormPassword ? 'text' : 'password'}
                      required={!editingId}
                      placeholder={editingId ? 'กรอกเพื่อรีเซ็ตรหัสผ่าน (8+ ตัว)' : 'อย่างน้อย 8 ตัว (ตัวอักษร+เลข)'}
                      value={formPassword}
                      onChange={(e) => setFormPassword(e.target.value)}
                      className="w-full p-2.5 pr-9 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setShowFormPassword((prev) => !prev)}
                      className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showFormPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ระดับสิทธิ์ (Role) *</label>
                  <select
                    value={formRole}
                    onChange={(e) => {
                      const r = e.target.value as UserRole;
                      setFormRole(r);
                      setFormRoleLabel(ROLE_META[r].label);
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

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">สถานะบัญชี</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'ปกติ' | 'ระงับการใช้งาน')}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 cursor-pointer"
                  >
                    <option value="ปกติ">ปกติ (ใช้งานได้)</option>
                    <option value="ระงับการใช้งาน">ระงับการใช้งาน</option>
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
