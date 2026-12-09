import React from 'react';
import { toThaiDigits } from '../../utils/thaiFormat';

export const GarudaEmblem: React.FC = () => (
  <img
    src={`${import.meta.env.BASE_URL}assets/forms/garuda.png`}
    alt="ตราครุฑ"
    className="w-[15mm] h-[16mm] object-contain select-none"
  />
);

export const AftEmblem: React.FC<{ sizeMm?: number }> = ({ sizeMm = 26 }) => (
  <img
    src={`${import.meta.env.BASE_URL}assets/forms/aft-logo.png`}
    alt="ตราสัญลักษณ์ อวท."
    style={{ width: `${sizeMm}mm`, height: `${sizeMm}mm` }}
    className="object-contain mx-auto select-none"
  />
);

interface DotFillProps {
  value?: string;
  placeholderDots?: string;
  minWidth?: string;
  thaiNum?: boolean;
  className?: string;
}

export const DotFill: React.FC<DotFillProps> = ({
  value,
  placeholderDots = '........................................',
  minWidth = '60px',
  thaiNum = true,
  className = '',
}) => {
  const trimmed = value?.trim();
  if (trimmed) {
    return (
      <span
        className={`inline-block border-b border-dotted border-black px-1 text-center leading-[1.2] ${className}`}
        style={{ minWidth }}
      >
        {toThaiDigits(trimmed, thaiNum)}
      </span>
    );
  }
  return (
    <span className={`inline-block tracking-tight text-black ${className}`}>
      {placeholderDots}
    </span>
  );
};

interface CheckboxMarkProps {
  checked: boolean;
}

export const CheckboxMark: React.FC<CheckboxMarkProps> = ({ checked }) => (
  <span className="inline-flex items-center justify-center w-[3.8mm] h-[3.8mm] border border-black mr-1.5 align-middle text-[11pt] leading-none font-bold">
    {checked ? '✓' : ''}
  </span>
);

interface MemoHeaderProps {
  departmentText: string;
  docNo: string;
  docDate: string;
  subject: string;
  recipient: string;
  thaiNum: boolean;
}

export const MemoHeader: React.FC<MemoHeaderProps> = ({
  departmentText,
  docNo,
  docDate,
  subject,
  recipient,
  thaiNum,
}) => (
  <div className="mb-3">
    <div className="flex items-end gap-4 mb-1">
      <div className="shrink-0 -mt-1">
        <GarudaEmblem />
      </div>
      <div className="flex-1 text-center pr-12">
        <h1 className="text-[24pt] font-bold tracking-wide leading-none text-black">
          บันทึกข้อความ
        </h1>
      </div>
    </div>

    <div className="space-y-0.5 text-[16pt] leading-[1.35]">
      <div className="flex items-baseline gap-2">
        <span className="font-bold shrink-0">ส่วนราชการ</span>
        <span className="flex-1 border-b border-dotted border-black pb-[1px]">
          {toThaiDigits(departmentText, thaiNum)}
        </span>
      </div>

      <div className="flex items-baseline gap-2">
        <div className="flex items-baseline gap-2 w-[48%]">
          <span className="font-bold shrink-0">ที่</span>
          <span className="flex-1 border-b border-dotted border-black pb-[1px] min-h-[20px]">
            {docNo ? toThaiDigits(docNo, thaiNum) : ''}
          </span>
        </div>
        <div className="flex items-baseline gap-2 w-[52%]">
          <span className="font-bold shrink-0">วันที่</span>
          <span className="flex-1 border-b border-dotted border-black pb-[1px] min-h-[20px]">
            {docDate ? toThaiDigits(docDate, thaiNum) : ''}
          </span>
        </div>
      </div>

      <div className="flex items-baseline gap-2">
        <span className="font-bold shrink-0">เรื่อง</span>
        <span className="flex-1 border-b border-dotted border-black pb-[1px]">
          {toThaiDigits(subject, thaiNum)}
        </span>
      </div>

      <div className="flex items-baseline gap-2 pt-1.5">
        <span className="font-bold shrink-0">เรียน</span>
        <span className="flex-1">{toThaiDigits(recipient, thaiNum)}</span>
      </div>
    </div>
  </div>
);

interface SignatureBlockProps {
  prefix?: string;
  name?: string;
  titles: string[];
  showDate?: boolean;
  thaiNum?: boolean;
  align?: 'center' | 'left';
}

export const SignatureBlock: React.FC<SignatureBlockProps> = ({
  prefix,
  name,
  titles,
  showDate = true,
  thaiNum = true,
  align = 'center',
}) => (
  <div className={`text-[15pt] leading-[1.32] ${align === 'center' ? 'text-center' : 'text-left'}`}>
    {prefix && <div className="mb-0.5">{toThaiDigits(prefix, thaiNum)}</div>}
    <div>
      ({name?.trim() ? (
        <span className="inline-block min-w-[42mm] px-1">{toThaiDigits(name.trim(), thaiNum)}</span>
      ) : (
        '....................................................'
      )})
    </div>
    {titles.map((t, idx) => (
      <div key={idx}>{toThaiDigits(t, thaiNum)}</div>
    ))}
    {showDate && (
      <div>วันที่............เดือน........................พ.ศ.............</div>
    )}
  </div>
);
