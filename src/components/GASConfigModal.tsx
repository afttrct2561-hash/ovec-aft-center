/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Database, Link, CheckCircle2, X, ShieldCheck, AlertCircle } from 'lucide-react';
import { getGASUrl, setGASUrl } from '../services/gasService';

interface GASConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GASConfigModal: React.FC<GASConfigModalProps> = ({ isOpen, onClose }) => {
  const [url, setUrl] = useState<string>(getGASUrl());
  const [saved, setSaved] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const result = setGASUrl(url);
    if (!result.valid) {
      setErrorMsg(result.error || 'URL ไม่ถูกต้อง');
      return;
    }
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 font-['Prompt',sans-serif]">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#0d2850] text-white p-4 px-6 flex items-center justify-between border-b-2 border-[#d97706]">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base">เชื่อมต่อ Google Sheets & Google Drive</h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-300 hover:text-white rounded-lg transition cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSave} className="p-6 space-y-4 text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 space-y-1.5">
            <div className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              <span>วิธีรับ Web App URL จาก Google Apps Script</span>
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              1. ในโปรเจกต์ Google Apps Script กดปุ่ม <strong>Deploy &gt; New deployment</strong><br />
              2. เลือกประเภทเป็น <strong>Web app</strong><br />
              3. ตั้งค่า Execute as: <strong>Me</strong> และ Who has access: <strong>Anyone</strong><br />
              4. คัดลอกลิงก์ Web App URL (เฉพาะ HTTPS ของ <code className="bg-white px-1 py-0.5 rounded font-mono text-blue-800">script.google.com/macros/s/.../exec</code>)
            </p>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Google Apps Script Web App URL (/exec) *
            </label>
            <input
              type="url"
              required
              placeholder="https://script.google.com/macros/s/.../exec"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setErrorMsg(null);
              }}
              className="w-full p-3 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-2 font-medium text-xs">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {saved && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>บันทึกการเชื่อมต่อสำเร็จ! ระบบพร้อมใช้งานร่วมกับ Google Drive แล้ว</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-150 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition cursor-pointer"
            >
              ปิด
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#0d2850] hover:bg-blue-900 text-white rounded-xl font-bold shadow-md transition cursor-pointer flex items-center gap-2"
            >
              <Link className="w-4 h-4 text-amber-300" />
              <span>บันทึกการเชื่อมต่อ</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
