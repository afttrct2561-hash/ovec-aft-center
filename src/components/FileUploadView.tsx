import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Trash2, 
  Eye, 
  Download, 
  FileCheck, 
  X,
  FileSpreadsheet,
  Info,
  Loader2,
  ExternalLink
} from 'lucide-react';
import { SecuritySeverity, SystemAccountRecord, UploadedFileRecord } from '../types';
import { uploadPDFToGAS } from '../services/gasService';
import { ROLE_META } from '../utils/rbac';
import { sanitizeSafeUrl, verifyPdfFileUpload } from '../utils/security';

interface FileUploadViewProps {
  subId: string;
  subTitle: string;
  uploadedFiles: UploadedFileRecord[];
  onUploadFile: (newFile: UploadedFileRecord) => void;
  onDeleteFile: (fileId: string) => void;
  currentUser: SystemAccountRecord;
  canManageEvidence: boolean;
  canDeleteEvidence: boolean;
  onSecurityEvent?: (
    action: string,
    category: 'auth' | 'rbac' | 'data' | 'pdpa' | 'oia' | 'defense',
    severity: SecuritySeverity,
    detail: string
  ) => void;
}

export const FileUploadView: React.FC<FileUploadViewProps> = ({
  subId,
  subTitle,
  uploadedFiles,
  onUploadFile,
  onDeleteFile,
  currentUser,
  canManageEvidence,
  canDeleteEvidence,
  onSecurityEvent,
}) => {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [previewModalFile, setPreviewModalFile] = useState<UploadedFileRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter files belonging to this sub-section
  const sectionFiles = uploadedFiles.filter((f) => f.subId === subId);

  const validateAndSetFile = async (file: File) => {
    setUploadError(null);
    setUploadSuccess(false);

    const check = await verifyPdfFileUpload(file);
    if (!check.valid) {
      setSelectedFile(null);
      setUploadError(check.error || 'ไฟล์ไม่ผ่านการตรวจสอบความปลอดภัย');
      onSecurityEvent?.(
        'บล็อกการอัปโหลดไฟล์ที่ไม่ผ่านการตรวจสอบ (%PDF- Magic Byte)',
        'defense',
        'warning',
        `ไฟล์ "${file.name}" (${subId}): ${check.error}`
      );
      return;
    }

    setSelectedFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      void validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      void validateAndSetFile(e.target.files[0]);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleSaveUpload = async () => {
    if (!selectedFile) {
      setUploadError('กรุณาเลือกไฟล์เอกสารก่อนบันทึกการ Upload');
      return;
    }

    const roleShort = ROLE_META[currentUser.role]?.shortLabel || currentUser.roleLabel;
    const uploaderName = `${currentUser.fullName} (${roleShort})`;
    setUploadError(null);
    setUploadSuccess(false);
    setIsUploading(true);

    const gasResult = await uploadPDFToGAS(selectedFile, subId, uploaderName);
    setIsUploading(false);

    if (!gasResult.success) {
      setUploadError(`อัปโหลดไปยัง Google Drive ไม่สำเร็จ: ${gasResult.error || 'กรุณาตรวจสอบการตั้งค่า Google Apps Script'}`);
      return;
    }

    const newRecord: UploadedFileRecord = {
      id: `doc-${Date.now()}`,
      subId: subId,
      fileName: selectedFile.name,
      fileSizeFormatted: formatFileSize(selectedFile.size),
      fileSizeBytes: selectedFile.size,
      uploadDate: new Date().toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      uploader: uploaderName,
      status: 'รอการตรวจสอบ',
      driveUrl: gasResult.fileUrl,
      fileDataUrl: gasResult.fileUrl,
    };

    onUploadFile(newRecord);
    setSelectedFile(null);
    setUploadSuccess(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setTimeout(() => {
      setUploadSuccess(false);
    }, 5000);
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
              <FileText className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-bold text-slate-900">
              {subTitle}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            แผนปฏิบัติกิจกรรม องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.) วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </p>
        </div>

        <div className="text-right">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200">
            <span>เอกสารที่บันทึกแล้ว:</span>
            <span className="text-blue-700 font-bold">{sectionFiles.length} ฉบับ</span>
          </span>
        </div>
      </div>

      {/* 1. Drag and Drop File Upload Area (Only for users with upload permission) */}
      {canManageEvidence && (
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <UploadCloud className="w-4 h-4 text-blue-600" />
            <span>พื้นที่อัปโหลดไฟล์เอกสาร (Drag and Drop File Upload)</span>
          </h2>
          <span className="text-xs text-slate-400">
            รหัสเอกสาร: {subId.toUpperCase()}
          </span>
        </div>

        {/* Dropzone container */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-8 sm:p-10 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? 'border-blue-500 bg-blue-50/70 scale-[1.005]'
              : selectedFile
              ? 'border-emerald-500 bg-emerald-50/30'
              : 'border-slate-300 hover:border-blue-400 bg-slate-50/50 hover:bg-slate-50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex flex-col items-center justify-center max-w-md mx-auto">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition ${
                selectedFile
                  ? 'bg-emerald-100 text-emerald-600'
                  : 'bg-blue-100 text-blue-600'
              }`}
            >
              {selectedFile ? (
                <CheckCircle2 className="w-8 h-8" />
              ) : (
                <UploadCloud className="w-8 h-8" />
              )}
            </div>

            {selectedFile ? (
              <div className="space-y-1">
                <p className="font-bold text-slate-800 text-sm">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-slate-500">
                  ขนาดไฟล์: {formatFileSize(selectedFile.size)} | ชนิดไฟล์: PDF
                </p>
                <p className="text-[11px] text-emerald-600 font-medium pt-1">
                  พร้อมสำหรับบันทึกการ Upload (คลิกเปลี่ยนไฟล์ใหม่ได้)
                </p>
              </div>
            ) : (
              <>
                <p className="font-semibold text-slate-800 text-sm mb-1">
                  ลากและวางไฟล์เอกสาร PDF ที่นี่ หรือ{' '}
                  <span className="text-blue-600 underline">คลิกเพื่อเลือกไฟล์</span>
                </p>

                {/* Exact Requirement Text */}
                <div className="mt-3 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                  ข้อกำหนดการ Upload เอกสาร: รองรับไฟล์ประเภท PDF ขนาดไม่เกิน 5 MB เท่านั้น
                </div>
              </>
            )}
          </div>
        </div>

        {/* Upload error warning if any */}
        {uploadError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{uploadError}</span>
          </div>
        )}

        {/* Upload success notification */}
        {uploadSuccess && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>บันทึกและอัปโหลดไฟล์ไปยัง Google Drive / Google Sheets เรียบร้อยแล้ว</span>
          </div>
        )}

        {/* Exact Button: บันทึกการ Upload ไฟล์ อยู่ด้านล่าง */}
        <div className="flex items-center justify-between pt-2">
          <div className="text-xs text-slate-500 hidden sm:flex items-center gap-1.5">
            <Info className="w-4 h-4 text-blue-500" />
            <span>เอกสารที่อัปโหลดจะถูกส่งไปยัง Google Drive และคณะกรรมการตรวจสอบ อวท.</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            {selectedFile && !isUploading && (
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="px-3 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition cursor-pointer"
              >
                ยกเลิกไฟล์ที่เลือก
              </button>
            )}

            <button
              type="button"
              onClick={handleSaveUpload}
              disabled={!selectedFile || isUploading}
              className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition shadow-xs ${
                selectedFile && !isUploading
                  ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>กำลังอัปโหลดไป Google Drive...</span>
                </>
              ) : (
                <>
                  <FileCheck className="w-4 h-4" />
                  <span>บันทึกการ Upload ไฟล์</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      )}

      {/* 2. Table of Uploaded Files (Step 3 Requirement) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900">
              ตารางแสดงรายการไฟล์ที่ได้ทำการ Upload แล้ว
            </h3>
            <p className="text-xs text-slate-500">
              หมวดเอกสาร: {subTitle}
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold">
            {sectionFiles.length} รายการ
          </span>
        </div>

        {/* If no files: strictly show "ไม่พบไฟล์ในระบบ" as requested */}
        {sectionFiles.length === 0 ? (
          <div className="py-14 text-center px-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <FileText className="w-6 h-6" />
            </div>
            <p className="text-base font-bold text-slate-700">
              ไม่พบไฟล์ในระบบ
            </p>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              ยังไม่มีการ Upload ไฟล์เอกสารสำหรับหัวข้อนี้ ท่านสามารถลากและวางไฟล์ PDF ด้านบนเพื่อเริ่มอัปโหลดได้ทันที
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 w-12 text-center">ลำดับ</th>
                  <th className="py-3 px-4 min-w-[200px]">ชื่อไฟล์เอกสาร</th>
                  <th className="py-3 px-4 text-right min-w-[100px]">ขนาดไฟล์</th>
                  <th className="py-3 px-4 min-w-[150px]">วันที่ Upload</th>
                  <th className="py-3 px-4 min-w-[180px]">ผู้อัปโหลด</th>
                  <th className="py-3 px-4 text-center min-w-[110px]">สถานะ</th>
                  <th className="py-3 px-4 text-center min-w-[120px]">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sectionFiles.map((file, idx) => (
                  <tr key={file.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 text-center font-medium text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <span className="p-1.5 rounded-md bg-rose-50 text-rose-600 shrink-0">
                          <FileText className="w-4 h-4" />
                        </span>
                        <span className="font-semibold text-slate-800">
                          {file.fileName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-600 text-xs">
                      {file.fileSizeFormatted}
                    </td>
                    <td className="py-3 px-4 text-slate-600 text-xs">
                      {file.uploadDate}
                    </td>
                    <td className="py-3 px-4 text-slate-700 text-xs font-medium">
                      {file.uploader}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        <span>{file.status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => setPreviewModalFile(file)}
                          className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition cursor-pointer"
                          title="ดูตัวอย่างเอกสาร"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {(file.driveUrl || file.fileDataUrl) ? (
                          <a
                            href={sanitizeSafeUrl(file.driveUrl || file.fileDataUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition cursor-pointer"
                            title="เปิด / ดาวน์โหลดจาก Google Drive"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                        ) : (
                          <span
                            className="p-1.5 text-slate-300 cursor-not-allowed"
                            title="ไฟล์ตัวอย่าง (ยังไม่มีลิงก์ Google Drive)"
                          >
                            <Download className="w-4 h-4" />
                          </span>
                        )}
                        {canDeleteEvidence && (
                          confirmDeleteId === file.id ? (
                            <div className="inline-flex items-center gap-1 ml-1">
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteFile(file.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="px-2 py-0.5 text-[11px] font-bold bg-rose-600 text-white rounded hover:bg-rose-700 cursor-pointer"
                              >
                                ยืนยันลบ
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-1.5 py-0.5 text-[11px] font-medium bg-slate-100 text-slate-600 rounded hover:bg-slate-200 cursor-pointer"
                              >
                                ยกเลิก
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(file.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition cursor-pointer"
                              title="ลบไฟล์"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* PDF Document Preview Modal */}
      {previewModalFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-rose-400" />
                <div>
                  <h3 className="font-bold text-sm text-white">
                    {previewModalFile.fileName}
                  </h3>
                  <p className="text-xs text-slate-300">
                    ขนาด: {previewModalFile.fileSizeFormatted} | อัปโหลดเมื่อ: {previewModalFile.uploadDate}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPreviewModalFile(null)}
                className="p-1 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Document simulated preview body */}
            <div className="p-8 overflow-y-auto bg-slate-100 flex items-center justify-center">
              <div className="w-full max-w-xl bg-white p-8 rounded-lg shadow-md border border-slate-300 font-serif min-h-[480px] space-y-4 text-slate-800">
                <div className="text-center border-b pb-4 border-slate-200">
                  <p className="font-bold text-base text-slate-900">
                    องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.)
                  </p>
                  <p className="text-xs text-slate-600">
                    วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
                  </p>
                  <p className="font-semibold text-sm text-blue-900 mt-2">
                    {subTitle}
                  </p>
                </div>

                <div className="text-xs space-y-2 py-4">
                  <p><strong>ชื่อไฟล์เอกสาร:</strong> {previewModalFile.fileName}</p>
                  <p><strong>ผู้บันทึกจัดทำ:</strong> {previewModalFile.uploader}</p>
                  <p><strong>สถานะการรับรอง:</strong> <span className="text-blue-700 font-semibold">{previewModalFile.status}</span></p>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded text-slate-600 leading-relaxed font-sans text-xs">
                    เอกสารฉบับนี้ได้รับการตรวจสอบความถูกต้องตามระเบียบสำนักงานคณะกรรมการการอาชีวศึกษา ว่าด้วยองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย พ.ศ. 2562
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 flex justify-between text-xs text-slate-500 font-sans">
                  <span>ลงชื่อ ............................................ (ผู้เสนอ)</span>
                  <span>ลงชื่อ ............................................ (ผู้อนุมัติ)</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
              {(previewModalFile.driveUrl || previewModalFile.fileDataUrl) && (
                <a
                  href={sanitizeSafeUrl(previewModalFile.driveUrl || previewModalFile.fileDataUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>เปิดไฟล์ใน Google Drive</span>
                </a>
              )}
              <button
                onClick={() => setPreviewModalFile(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
