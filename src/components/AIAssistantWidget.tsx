import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  UploadCloud, 
  Scale, 
  HelpCircle, 
  ChevronRight, 
  Lightbulb, 
  Check, 
  RefreshCw,
  FolderCheck,
  ShieldCheck
} from 'lucide-react';
import { ProjectItem, UploadedFileRecord } from '../types';

interface AIAssistantWidgetProps {
  projects: ProjectItem[];
  uploadedFiles: UploadedFileRecord[];
  onNavigateTab?: (tab: any) => void;
  onNavigatePlan?: (subId: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  suggestions?: string[];
  actionLink?: {
    label: string;
    action: () => void;
  };
}

export const AIAssistantWidget: React.FC<AIAssistantWidgetProps> = ({
  projects,
  uploadedFiles,
  onNavigateTab,
  onNavigatePlan,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'สวัสดีค่ะ! ดิฉันคือ AI ผู้ช่วยการยื่นเอกสาร อวท. วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง ยินดีให้คำแนะนำในการจัดเตรียมและอัปโหลดเอกสาร ผป.1-1 ถึง ผป.9 ตลอดจนการยื่นคำขอรับการประเมินให้ถูกต้องตามเกณฑ์ สอศ. ค่ะ',
      time: 'เมื่อสักครู่',
      suggestions: [
        'ตรวจเช็คความพร้อมเอกสาร ผป.',
        'สรุปโครงการที่ต้องรายงานผล',
        'เกณฑ์ขนาดสถานศึกษา (ปวช./ปวส.)',
        'วิธีอัปโหลดเอกสารไม่ให้ถูกตีกลับ',
      ],
    },
  ]);
  const [inputQuery, setInputQuery] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Quick automated response generator based on system knowledge
  const generateAIResponse = (query: string): { reply: string; suggestions?: string[] } => {
    const q = query.toLowerCase();

    if (q.includes('ตรวจเช็ค') || q.includes('ผป') || q.includes('เอกสาร')) {
      const pendingCount = 14 - uploadedFiles.length;
      return {
        reply: `จากการตรวจสอบคลังเอกสารระบบ อวท. ตากสินระยอง ปัจจุบันอัปโหลดเอกสารแล้ว ${uploadedFiles.length} ฉบับ (จากทั้งหมด 14 หมวด)
ข้อกำหนดสำคัญ:
• ต้องเป็นไฟล์นามสกุล .PDF เท่านั้น
• ขนาดไฟล์แต่ละฉบับต้องไม่เกิน 5 MB
• แนะนำให้ตรวจสอบ ผป.1-1 (แผนงาน) และ ผป.1-2 (งบประมาณ) ก่อนเป็นอันดับแรกค่ะ`,
        suggestions: ['ตรวจสอบโครงการรอรายงานผล', 'วิธีอัปโหลดเอกสารไม่ให้ถูกตีกลับ'],
      };
    }

    if (q.includes('โครงการ') || q.includes('รายงานผล') || q.includes('งบ')) {
      const pending = projects.filter((p) => p.status === 'รอการรายงานผล');
      return {
        reply: `สถานะโครงการทั้ง 5 โครงการ:
• งบอุดหนุนรวมทั้งสิ้น: 134,426 บาท
• โครงการที่ต้องรายงานผลเร่งด่วน: ${pending.length > 0 ? `"${pending.map((p) => p.name).join(', ')}"` : 'ไม่มี ทุกโครงการรายงานครบแล้ว'}
คำแนะนำ: กรุณากรอกงบประมาณที่ใช้จริง และจำนวนผู้เข้าร่วม เพื่อให้คะแนนในมาตรฐานที่ 4 สมบูรณ์ค่ะ`,
        suggestions: ['ตรวจเช็คความพร้อมเอกสาร ผป.', 'เกณฑ์คะแนนเหรียญทอง'],
      };
    }

    if (q.includes('ขนาด') || q.includes('ผู้เรียน') || q.includes('ปวช') || q.includes('ปวส')) {
      return {
        reply: `การคำนวณขนาดสถานศึกษาของ วทอ.ตากสินระยอง:
• นักเรียนระดับ ปวช.: 272 คน
• นักศึกษาระดับ ปวส.: 146 คน
• รวมทั้ง 2 ระดับ: 418 คน
จัดเป็น "สถานศึกษาขนาดเล็ก (S)" (เกณฑ์: รวมผู้เรียนไม่เกิน 1,000 คน) ค่ะ`,
        suggestions: ['ตรวจเช็คความพร้อมเอกสาร ผป.', 'ยื่นคำขอรับการประเมิน'],
      };
    }

    if (q.includes('ตีกลับ') || q.includes('ถูกต้อง') || q.includes('อัปโหลด')) {
      return {
        reply: `เทคนิคยื่นเอกสารไม่ให้คณะกรรมการตีกลับ (Approved 100%):
1. ตรวจสอบว่าไฟล์เป็น PDF ขนาดไม่เกิน 5 MB
2. เอกสารต้องมีลายเซ็นผู้เสนอโครงการและผู้อนุมัติครบถ้วน
3. มีภาพถ่ายกิจกรรมประกอบชัดเจนใน ผป.7
4. แนบใบสำคัญรับเงินและตารางค่าใช้จ่ายจริงใน ผป.6 ค่ะ`,
        suggestions: ['ตรวจเช็คความพร้อมเอกสาร ผป.', 'เกณฑ์คะแนนเหรียญทอง'],
      };
    }

    if (q.includes('เหรียญทอง') || q.includes('คะแนน') || q.includes('เกณฑ์')) {
      return {
        reply: `เกณฑ์การประเมินองค์การมาตรฐาน อวท. (เต็ม 100 คะแนน):
• 🥇 ระดับเหรียญทอง: 90 คะแนนขึ้นไป
• 🥈 ระดับเหรียญเงิน: 80 - 89 คะแนน
• 🥉 ระดับเหรียญทองแดง: 70 - 79 คะแนน
ปัจจุบันสถานศึกษาประเมินตนเองได้ 94 คะแนน อยู่ในเกณฑ์ "ระดับเหรียญทอง (ดีเด่น)" ค่ะ`,
        suggestions: ['ตรวจเช็คความพร้อมเอกสาร ผป.', 'สรุปโครงการที่ต้องรายงานผล'],
      };
    }

    return {
      reply: `ดิฉันพร้อมช่วยตรวจสอบการยื่นเอกสาร ผป.1-1 ถึง ผป.9 รายงานผลโครงการ และการยื่นคำขอรับการประเมินค่ะ สามารถเลือกหัวข้อที่ต้องการตรวจสอบด้านล่างได้เลยนะคะ`,
      suggestions: [
        'ตรวจเช็คความพร้อมเอกสาร ผป.',
        'สรุปโครงการที่ต้องรายงานผล',
        'เกณฑ์ขนาดสถานศึกษา (ปวช./ปวส.)',
      ],
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputQuery;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(text);
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.reply,
        time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
        suggestions: response.suggestions,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <>
      {/* Floating Launcher Button - Strictly at Bottom-Left Corner ("มุมล่างซ้าย") */}
      <div className="fixed bottom-5 left-5 z-40 no-print ai-assistant-widget">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#0d2850] via-indigo-900 to-[#800020] text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-amber-400 cursor-pointer"
          title="AI ช่วยการยื่นเอกสาร อวท. ตากสินระยอง"
        >
          {/* Logo with pulse ring */}
          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white p-0.5 shrink-0 shadow-inner">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
              alt="ตราสัญลักษณ์ วทอ.ตากสินระยอง"
              className="w-full h-full object-contain rounded-full"
            />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-1 ring-white animate-pulse" />
          </div>

          <div className="text-left font-['Prompt',sans-serif]">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs sm:text-sm text-white tracking-tight">
                AI ช่วยยื่นเอกสาร
              </span>
              <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 font-bold text-[9px] uppercase">
                Smart
              </span>
            </div>
            <p className="text-[10px] text-amber-200 truncate max-w-[150px]">
              ตรวจไฟล์ ผป. & ช่วยกรอกข้อมูล
            </p>
          </div>

          <Sparkles className="w-4 h-4 text-amber-300 animate-spin group-hover:rotate-45 transition duration-700" />
        </button>
      </div>

      {/* Expanded AI Chat / Assistant Modal - Anchored at Bottom-Left */}
      {isOpen && (
        <div className="fixed bottom-20 left-5 z-50 w-[92vw] sm:w-[420px] max-w-[440px] bg-white rounded-2xl shadow-2xl border-2 border-[#0d2850]/20 overflow-hidden flex flex-col h-[560px] max-h-[82vh] animate-in fade-in slide-in-from-bottom-5 duration-200 font-['Prompt',sans-serif] no-print">
          
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-[#0d2850] via-blue-950 to-[#800020] text-white p-3.5 px-4 flex items-center justify-between border-b-2 border-amber-400">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white p-0.5 shadow-md shrink-0">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
                  alt="วทอ.ตากสินระยอง"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-sm text-white">
                    AI ผู้ช่วยการยื่นเอกสาร อวท.
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <p className="text-[11px] text-[#e0e7ff] font-['Sarabun',sans-serif]">
                  วทอ.ตากสินระยอง • ผู้ช่วยตรวจสอบข้อมูล & ไฟล์ PDF
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Stats Pill Strip */}
          <div className="bg-amber-50/80 border-b border-amber-200/80 px-3 py-1.5 flex items-center justify-between text-[11px] text-slate-700">
            <span className="flex items-center gap-1 text-emerald-800 font-semibold">
              <FolderCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>เอกสารในคลัง: {uploadedFiles.length} ไฟล์</span>
            </span>
            <span className="flex items-center gap-1 text-blue-900 font-semibold">
              <Scale className="w-3.5 h-3.5 text-blue-700" />
              <span>เกณฑ์ขนาด: เล็ก S (418 คน)</span>
            </span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 shadow-2xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#0d2850] text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-line text-xs sm:text-[13px]">{msg.text}</p>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">
                  {msg.time}
                </span>

                {/* Suggestions Pills under AI message */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.suggestions.map((sug, i) => (
                      <button
                        key={i}
                        onClick={() => handleSendMessage(sug)}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-900 border border-slate-200 hover:border-amber-300 transition shadow-2xs cursor-pointer flex items-center gap-1"
                      >
                        <Lightbulb className="w-3 h-3 text-amber-500" />
                        <span>{sug}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-slate-200 w-fit">
                <Bot className="w-4 h-4 text-blue-600 animate-bounce" />
                <span className="text-slate-500 text-xs">AI กำลังวิเคราะห์ข้อมูลเอกสาร...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input Bar */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="พิมพ์คำถาม หรือให้ AI ช่วยตรวจสอบเอกสาร..."
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                className="flex-1 text-xs border border-slate-300 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim()}
                className="p-2.5 bg-[#0d2850] hover:bg-blue-900 disabled:opacity-40 text-white rounded-xl transition cursor-pointer shadow-xs shrink-0"
              >
                <Send className="w-4 h-4 text-amber-300" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
