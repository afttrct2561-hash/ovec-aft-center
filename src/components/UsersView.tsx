import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, 
  Award, 
  Search, 
  Plus, 
  UserCheck, 
  Trash2, 
  Database, 
  Sparkles,
  Phone,
  GraduationCap,
  Building,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react';
import { ClubUserRecord, OutstandingMemberRecord } from '../types';
import { SAMPLE_CLUB_USERS, SAMPLE_OUTSTANDING_MEMBERS, CLUB_LIST } from '../data/mockData';
import { maskPhoneNumber, sanitizeTextInput } from '../utils/security';

interface UsersViewProps {
  clubUsers: ClubUserRecord[];
  setClubUsers: React.Dispatch<React.SetStateAction<ClubUserRecord[]>>;
  outstandingMembers: OutstandingMemberRecord[];
  setOutstandingMembers: React.Dispatch<React.SetStateAction<OutstandingMemberRecord[]>>;
  canManageUsers?: boolean;
  requestedSubTabTrigger?: { tab: 'club-users' | 'outstanding-members'; seq: number } | null;
}

export const UsersView: React.FC<UsersViewProps> = ({
  clubUsers,
  setClubUsers,
  outstandingMembers,
  setOutstandingMembers,
  canManageUsers = true,
  requestedSubTabTrigger,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'club-users' | 'outstanding-members'>('club-users');

  useEffect(() => {
    if (requestedSubTabTrigger) {
      setActiveSubTab(requestedSubTabTrigger.tab);
    }
  }, [requestedSubTabTrigger]);

  // Search input state: "ค้นหา:"
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modal states for adding / detail preview
  const [isAddClubUserOpen, setIsAddClubUserOpen] = useState<boolean>(false);
  const [isAddMemberOpen, setIsAddMemberOpen] = useState<boolean>(false);
  const [selectedDetailMember, setSelectedDetailMember] = useState<OutstandingMemberRecord | null>(null);

  // Form states for Club User
  const [newClubName, setNewClubName] = useState<string>(CLUB_LIST[0]);
  const [newFullName, setNewFullName] = useState<string>('');
  const [newUsername, setNewUsername] = useState<string>('');
  const [newPhone, setNewPhone] = useState<string>('');
  const [newStatus, setNewStatus] = useState<'ปกติ (ใช้งาน)' | 'ระงับการใช้งาน'>('ปกติ (ใช้งาน)');

  // Form states for Outstanding Member
  const [newMemberLevel, setNewMemberLevel] = useState<string>('ปวช.3 สาขาวิชายานยนต์ไฟฟ้า');
  const [newMemberName, setNewMemberName] = useState<string>('');
  const [newMemberUsername, setNewMemberUsername] = useState<string>('');
  const [newMemberPhone, setNewMemberPhone] = useState<string>('');
  const [newMemberStatus, setNewMemberStatus] = useState<OutstandingMemberRecord['status']>('ผ่านเกณฑ์ประเมิน');

  // Filtered Club Users
  const filteredClubUsers = useMemo(() => {
    if (!searchQuery.trim()) return clubUsers;
    const q = searchQuery.toLowerCase();
    return clubUsers.filter(
      (u) =>
        u.clubName.toLowerCase().includes(q) ||
        u.fullName.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.phone.includes(q)
    );
  }, [clubUsers, searchQuery]);

  // Filtered Outstanding Members
  const filteredOutstandingMembers = useMemo(() => {
    if (!searchQuery.trim()) return outstandingMembers;
    const q = searchQuery.toLowerCase();
    return outstandingMembers.filter(
      (m) =>
        m.educationLevel.toLowerCase().includes(q) ||
        m.fullName.toLowerCase().includes(q) ||
        m.username.toLowerCase().includes(q) ||
        m.phone.includes(q)
    );
  }, [outstandingMembers, searchQuery]);

  // Load sample data for this tab
  const handleLoadSample = () => {
    if (activeSubTab === 'club-users') {
      setClubUsers(SAMPLE_CLUB_USERS);
    } else {
      setOutstandingMembers(SAMPLE_OUTSTANDING_MEMBERS);
    }
  };

  const handleClearCurrent = () => {
    if (activeSubTab === 'club-users') {
      setClubUsers([]);
    } else {
      setOutstandingMembers([]);
    }
  };

  const handleAddClubUser = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeTextInput(newFullName, 120);
    const cleanUser = sanitizeTextInput(newUsername, 80);
    if (!cleanName || !cleanUser) return;

    const user: ClubUserRecord = {
      id: `cu-${Date.now()}`,
      order: clubUsers.length + 1,
      clubName: newClubName,
      fullName: cleanName,
      username: cleanUser,
      phone: sanitizeTextInput(newPhone, 30) || '-',
      status: newStatus,
    };

    setClubUsers((prev) => [...prev, user]);
    setIsAddClubUserOpen(false);
    setNewFullName('');
    setNewUsername('');
    setNewPhone('');
  };

  const handleAddOutstandingMember = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeTextInput(newMemberName, 120);
    const cleanUser = sanitizeTextInput(newMemberUsername, 80);
    if (!cleanName || !cleanUser) return;

    const member: OutstandingMemberRecord = {
      id: `om-${Date.now()}`,
      order: outstandingMembers.length + 1,
      educationLevel: sanitizeTextInput(newMemberLevel, 120),
      fullName: cleanName,
      username: cleanUser,
      phone: sanitizeTextInput(newMemberPhone, 30) || '-',
      status: newMemberStatus,
    };

    setOutstandingMembers((prev) => [...prev, member]);
    setIsAddMemberOpen(false);
    setNewMemberName('');
    setNewMemberUsername('');
    setNewMemberPhone('');
  };

  const handleDeleteClubUser = (id: string) => {
    setClubUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleDeleteOutstandingMember = (id: string) => {
    setOutstandingMembers((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card with Tabs */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-[#e0e7ff] text-[#0d2850]">
              <Users className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-[#0d2850] font-['Prompt',sans-serif]">
              ข้อมูลสมาชิก & ชมรม (Members & Clubs)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            ฐานข้อมูลผู้ใช้งานชมรมวิชาชีพ 9 ชมรม และทำเนียบสมาชิกดีเด่น อวท. วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto text-xs font-semibold">
          <button
            onClick={() => {
              setActiveSubTab('club-users');
              setSearchQuery('');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md transition cursor-pointer ${
              activeSubTab === 'club-users'
                ? 'bg-[#0d2850] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-blue-300" />
            <span>ผู้ใช้งานชมรม ({clubUsers.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveSubTab('outstanding-members');
              setSearchQuery('');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md transition cursor-pointer ${
              activeSubTab === 'outstanding-members'
                ? 'bg-[#0d2850] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>สมาชิกดีเด่นฯ ({outstandingMembers.length})</span>
          </button>
        </div>
      </div>

      {/* Action Bar with Search: "ค้นหา:" */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 w-full sm:max-w-md">
          {/* Label as specified in Step 4 */}
          <span className="font-bold text-xs sm:text-sm text-slate-700 shrink-0 font-['Prompt',sans-serif]">
            ค้นหา:
          </span>
          <div className="relative w-full">
            <input
              type="text"
              placeholder={
                activeSubTab === 'club-users'
                  ? 'พิมพ์ชื่อ-สกุล, ชมรม หรือ Username...'
                  : 'พิมพ์ชื่อ-นามสกุล, ระดับชั้น หรือ Username...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs sm:text-sm border border-slate-300 rounded-lg pl-8 pr-3 py-2 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50 focus:bg-white transition"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100"
              title="ล้างคำค้นหา"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeSubTab === 'club-users' ? (
            <button
              onClick={() => setIsAddClubUserOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0d2850] hover:bg-blue-900 text-white font-medium text-xs sm:text-sm rounded-lg transition shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4 text-amber-400" />
              <span>เพิ่มผู้ใช้งานชมรม</span>
            </button>
          ) : (
            <button
              onClick={() => setIsAddMemberOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0d2850] hover:bg-blue-900 text-white font-medium text-xs sm:text-sm rounded-lg transition shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4 text-amber-400" />
              <span>เพิ่มสมาชิกดีเด่นฯ</span>
            </button>
          )}
        </div>
      </div>

      {/* 1. Page "ผู้ใช้งานชมรม": ลำดับ, ชมรม, ชื่อ-สกุล, Username, โทรศัพท์, สถานะ, จัดการ */}
      {activeSubTab === 'club-users' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 font-['Prompt',sans-serif]">
              ตารางรายชื่อผู้ใช้งานชมรม (Club Users)
            </h3>
            <span className="text-xs text-slate-500">
              วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4 w-14 text-center">ลำดับ</th>
                  <th className="py-3.5 px-4 min-w-[220px]">ชมรม</th>
                  <th className="py-3.5 px-4 min-w-[180px]">ชื่อ-สกุล</th>
                  <th className="py-3.5 px-4 min-w-[140px]">Username</th>
                  <th className="py-3.5 px-4 min-w-[130px]">โทรศัพท์</th>
                  <th className="py-3.5 px-4 text-center min-w-[120px]">สถานะ</th>
                  <th className="py-3.5 px-4 text-center min-w-[100px]">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredClubUsers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-14 text-center">
                      <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-2">
                        <Users className="w-6 h-6" />
                      </div>
                      {/* Exact text: "ไม่มีข้อมูล" or "ไม่พบข้อมูลที่ค้นหา" */}
                      <p className="font-bold text-base text-slate-700 font-['Prompt',sans-serif]">
                        {searchQuery ? 'ไม่พบข้อมูลที่ค้นหา' : 'ไม่มีข้อมูล'}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        {searchQuery
                          ? `ไม่พบข้อมูลที่ตรงกับคำค้นหา "${searchQuery}"`
                          : 'ขณะนี้ยังไม่มีข้อมูลผู้ใช้งานในระบบ ท่านสามารถกดปุ่ม "เพิ่มผู้ใช้งานชมรม" หรือกดปุ่ม "โหลดข้อมูลตัวอย่าง" ในแถบ Sandbox ด้านบน'}
                      </p>
                      {!searchQuery && (
                        <div className="mt-4">
                          <button
                            onClick={handleLoadSample}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition cursor-pointer"
                          >
                            <Database className="w-3.5 h-3.5" />
                            <span>คลิกเพื่อโหลดข้อมูลตัวอย่าง</span>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ) : (
                  filteredClubUsers.map((user, idx) => (
                    <tr key={user.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3.5 px-4 text-center font-medium text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800">
                        {user.clubName}
                      </td>
                      <td className="py-3.5 px-4 text-slate-800 font-medium">
                        {user.fullName}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-blue-800">
                        @{user.username}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 font-mono text-xs">
                        {canManageUsers ? user.phone : maskPhoneNumber(user.phone)}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                            user.status === 'ปกติ (ใช้งาน)'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              user.status === 'ปกติ (ใช้งาน)' ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                          <span>{user.status}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => {
                              const newSt = user.status === 'ปกติ (ใช้งาน)' ? 'ระงับการใช้งาน' : 'ปกติ (ใช้งาน)';
                              setClubUsers((prev) =>
                                prev.map((u) => (u.id === user.id ? { ...u, status: newSt } : u))
                              );
                            }}
                            className="p-1.5 text-slate-500 hover:text-blue-800 hover:bg-blue-50 rounded-md transition cursor-pointer"
                            title="สลับสถานะการใช้งาน"
                          >
                            <UserCheck className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClubUser(user.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition cursor-pointer"
                            title="ลบผู้ใช้งาน"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. Page "สมาชิกดีเด่นฯ": ลำดับ, ระดับ/ชั้น/สาขา, ชื่อ-นามสกุล, Username, เบอร์โทรศัพท์, สถานะ, จัดการ */}
      {activeSubTab === 'outstanding-members' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 font-['Prompt',sans-serif]">
              ตารางรายชื่อสมาชิกดีเด่นฯ โครงการ อวท.
            </h3>
            <span className="text-xs text-slate-500">
              วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4 w-14 text-center">ลำดับ</th>
                  <th className="py-3.5 px-4 min-w-[220px]">ระดับ/ชั้น/สาขา</th>
                  <th className="py-3.5 px-4 min-w-[180px]">ชื่อ-นามสกุล</th>
                  <th className="py-3.5 px-4 min-w-[140px]">Username</th>
                  <th className="py-3.5 px-4 min-w-[130px]">เบอร์โทรศัพท์</th>
                  <th className="py-3.5 px-4 text-center min-w-[140px]">สถานะ</th>
                  <th className="py-3.5 px-4 text-center min-w-[100px]">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOutstandingMembers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-14 text-center">
                      <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-2">
                        <Award className="w-6 h-6" />
                      </div>
                      {/* Exact text: "ไม่มีข้อมูล" or "ไม่พบข้อมูลที่ค้นหา" */}
                      <p className="font-bold text-base text-slate-700 font-['Prompt',sans-serif]">
                        {searchQuery ? 'ไม่พบข้อมูลที่ค้นหา' : 'ไม่มีข้อมูล'}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        {searchQuery
                          ? `ไม่พบข้อมูลสมาชิกที่ตรงกับคำค้นหา "${searchQuery}"`
                          : 'ขณะนี้ยังไม่มีข้อมูลสมาชิกดีเด่นในระบบ ท่านสามารถกดปุ่ม "เพิ่มสมาชิกดีเด่นฯ" หรือกดปุ่ม "โหลดข้อมูลตัวอย่าง" ในแถบ Sandbox ด้านบน'}
                      </p>
                      {!searchQuery && (
                        <div className="mt-4">
                          <button
                            onClick={handleLoadSample}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition cursor-pointer"
                          >
                            <Database className="w-3.5 h-3.5" />
                            <span>คลิกเพื่อโหลดข้อมูลตัวอย่าง</span>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ) : (
                  filteredOutstandingMembers.map((member, idx) => (
                    <tr key={member.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3.5 px-4 text-center font-medium text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-900 block">
                          {member.educationLevel}
                        </span>
                        {member.club && (
                          <span className="text-[11px] text-slate-500">
                            {member.club}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800">
                        {member.fullName}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-blue-800">
                        @{member.username}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 font-mono text-xs">
                        {canManageUsers ? member.phone : maskPhoneNumber(member.phone)}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            member.status.includes('เหรียญทอง')
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : member.status.includes('ผ่านเกณฑ์')
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-blue-50 text-blue-800 border border-blue-200'
                          }`}
                        >
                          <span>{member.status}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => setSelectedDetailMember(member)}
                            className="p-1.5 text-slate-500 hover:text-blue-800 hover:bg-blue-50 rounded-md transition cursor-pointer"
                            title="ดูข้อมูล"
                          >
                            <Award className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteOutstandingMember(member.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition cursor-pointer"
                            title="ลบรายการ"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal: Add Club User */}
      {isAddClubUserOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-[#0d2850] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base font-['Prompt',sans-serif]">เพิ่มข้อมูลผู้ใช้งานชมรม</h3>
              </div>
              <button
                onClick={() => setIsAddClubUserOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddClubUser} className="p-6 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ชมรมวิชาชีพ <span className="text-rose-500">*</span>
                </label>
                <select
                  value={newClubName}
                  onChange={(e) => setNewClubName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50"
                >
                  {CLUB_LIST.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ชื่อ-สกุล <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="เช่น นายกิตติศักดิ์ ชัยมงคล"
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Username <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น user_auto24"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    เบอร์โทรศัพท์
                  </label>
                  <input
                    type="text"
                    placeholder="08X-XXX-XXXX"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  สถานะการใช้งาน
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as 'ปกติ (ใช้งาน)' | 'ระงับการใช้งาน')}
                  className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50"
                >
                  <option value="ปกติ (ใช้งาน)">ปกติ (ใช้งาน)</option>
                  <option value="ระงับการใช้งาน">ระงับการใช้งาน</option>
                </select>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddClubUserOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-lg font-semibold transition cursor-pointer shadow-xs"
                >
                  บันทึกผู้ใช้งาน
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Outstanding Member */}
      {isAddMemberOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-[#0d2850] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base font-['Prompt',sans-serif]">เพิ่มข้อมูลสมาชิกดีเด่นฯ</h3>
              </div>
              <button
                onClick={() => setIsAddMemberOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddOutstandingMember} className="p-6 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ระดับ/ชั้น/สาขา <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="เช่น ปวช.3 สาขาวิชายานยนต์ไฟฟ้า หรือ ปวส.2 บัญชี"
                  value={newMemberLevel}
                  onChange={(e) => setNewMemberLevel(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ชื่อ-นามสกุล <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="เช่น นายอนุรักษ์ เก่งกาจ"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Username <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น student.rayong24"
                    value={newMemberUsername}
                    onChange={(e) => setNewMemberUsername(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    เบอร์โทรศัพท์
                  </label>
                  <input
                    type="text"
                    placeholder="08X-XXX-XXXX"
                    value={newMemberPhone}
                    onChange={(e) => setNewMemberPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  สถานะ
                </label>
                <select
                  value={newMemberStatus}
                  onChange={(e) => setNewMemberStatus(e.target.value as OutstandingMemberRecord['status'])}
                  className="w-full border border-slate-300 rounded-lg p-2.5 bg-slate-50"
                >
                  <option value="ผ่านเกณฑ์ประเมิน">ผ่านเกณฑ์ประเมิน</option>
                  <option value="รางวัลระดับเหรียญทอง">รางวัลระดับเหรียญทอง</option>
                  <option value="รางวัลระดับเหรียญเงิน">รางวัลระดับเหรียญเงิน</option>
                  <option value="รอพิจารณา">รอพิจารณา</option>
                </select>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddMemberOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-lg font-semibold transition cursor-pointer shadow-xs"
                >
                  บันทึกสมาชิกดีเด่น
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Outstanding Member Detail (replaces native alert) */}
      {selectedDetailMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 bg-[#0d2850] text-white flex items-center justify-between border-b-2 border-[#d97706]">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base font-['Prompt',sans-serif]">ข้อมูลสมาชิกดีเด่น อวท.</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetailMember(null)}
                className="p-1 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-2.5 text-xs sm:text-sm text-slate-700">
              <p><strong className="text-slate-900">ชื่อ-นามสกุล:</strong> {selectedDetailMember.fullName}</p>
              <p><strong className="text-slate-900">ระดับ/สาขา:</strong> {selectedDetailMember.educationLevel}</p>
              <p><strong className="text-slate-900">สถานะรับรอง:</strong> {selectedDetailMember.status}</p>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs">
                <strong>ผลงานเด่น:</strong> {selectedDetailMember.achievement || 'ผ่านเกณฑ์มาตรฐานองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย'}
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedDetailMember(null)}
                  className="px-4 py-2 bg-[#0d2850] text-white rounded-lg text-xs font-semibold cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
