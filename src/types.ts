export type UserRole = 
  | 'admin1' 
  | 'admin2' 
  | 'staff' 
  | 'advisor' 
  | 'student' 
  | 'club_sec' 
  | 'college' 
  | 'evaluator';

export interface SystemAccountRecord {
  id: string;
  username: string;
  password?: string;
  fullName: string;
  role: UserRole;
  roleLabel: string;
  departmentOrClub: string;
  email: string;
  phone: string;
  status: 'ปกติ' | 'ระงับการใช้งาน';
  lastLogin: string;
}

export interface StandardItem {
  id: number;
  code: string;
  name: string;
  maxScore: number;
  description: string;
}

export interface IndicatorFileItem {
  id: string;
  name: string;
  sizeBytes: number;
  sizeFormatted: string;
  type: string;
  uploadDate: string;
}

export interface IndicatorItem {
  id: string;
  standardId: number;
  code: string;
  title: string;
  description: string;
  maxScore: number;
  selfScore: number;
  evaluatorScore: number;
  summary: string;
  driveLink: string;
  files: IndicatorFileItem[];
  status: string;
  evaluatorFeedback: string;
  specialRequirement?: string;
  sampleProjectName?: string;
  sampleProjectClub?: string;
  sampleProjectBudget?: number;
  evaluatorDate?: string;
}

export interface ClubItem {
  id: number;
  order: number;
  name: string;
  type: string;
  status: string;
  advisor: string;
  memberCount: number;
}

export interface CollegeProfile {
  code: string;
  name: string;
  affiliation: string;
  criteria: string;
  vocCount: number;
  highVocCount: number;
  usedSpaceMB: number;
}

export interface EvaluationHistoryItem {
  academicYear: string;
  award: string;
  totalScore: number;
  maxScore: number;
  passedStandards: number;
  certificateNo: string;
  evalDate: string;
}

export type NavTab = 
  | 'home' 
  | 'studentCount'
  | 'officialForms'
  | 'requestEval' 
  | 'evaluatorScoring'
  | 'membersClubs' 
  | 'evidenceArchive' 
  | 'evalHistory' 
  | 'accounts'
  | 'manual';

export type ActiveMenu =
  | { type: 'dashboard' }
  | { type: 'plan'; subId: string; subLabel: string }
  | { type: 'general'; subId: string; subLabel: string }
  | { type: 'projects' }
  | { type: 'quality'; subId: string; subLabel: string }
  | { type: 'users'; subId: 'club-users' | 'outstanding-members'; subLabel: string };

export type ProjectStatus = 'ไมู่อยู่ในช่วงเวลา' | 'รอการรายงานผล' | 'รายงานผลแล้ว' | 'กำลังดำเนินการ';

export interface ProjectItem {
  id: string;
  name: string;
  responsibleClub: string;
  category: string;
  budget: number;
  status: ProjectStatus;
  startDate?: string;
  endDate?: string;
  location?: string;
  targetAudience?: string;
  actualExpense?: number;
  participantsCount?: number;
  reportSummary?: string;
  lastUpdated?: string;
}

export interface UploadedFileRecord {
  id: string;
  subId: string;
  fileName: string;
  fileSizeFormatted: string;
  fileSizeBytes: number;
  uploadDate: string;
  uploader: string;
  status: 'อนุมัติแล้ว' | 'รอการตรวจสอบ' | 'ต้องแก้ไข';
  fileDataUrl?: string;
  driveUrl?: string;
  notes?: string;
}

export interface ClubUserRecord {
  id: string;
  order: number;
  clubName: string;
  fullName: string;
  username: string;
  phone: string;
  status: 'ปกติ (ใช้งาน)' | 'ระงับการใช้งาน';
  email?: string;
  role?: string;
}

export interface OutstandingMemberRecord {
  id: string;
  order: number;
  educationLevel: string; // ระดับ/ชั้น/สาขา e.g. ปวช.3 สาขาวิชายานยนต์ไฟฟ้า
  fullName: string;
  username: string;
  phone: string;
  status: 'ผ่านเกณฑ์ประเมิน' | 'รอพิจารณา' | 'รางวัลระดับเหรียญทอง' | 'รางวัลระดับเหรียญเงิน';
  club?: string;
  gpa?: string;
  achievement?: string;
}

export type EvaluationItemStatus = 'รอการประเมิน' | 'ผ่านการประเมิน' | 'ตีกลับให้แก้ไข';

export interface StandardCriteriaItem {
  id: 'c1' | 'c2' | 'c3' | 'c4' | 'c5';
  standardNumber: number;
  code: string;
  title: string;
  description: string;
  maxScore: number;
  selfScore: number;
  evaluatorScore?: number;
  status: EvaluationItemStatus;
  feedback?: string;
  submittedSummary: string;
  driveLink: string;
  attachedFiles: string[];
  lastEvaluatedAt?: string;
  evaluatorName?: string;
}

export interface EvaluationRequest {
  id: string;
  trackingCode: string;
  academicYear: string;
  evaluationLevel: 'ระดับจังหวัด' | 'ระดับภาค' | 'ระดับชาติ';
  category: 'สถานศึกษาขนาดใหญ่' | 'สถานศึกษาขนาดกลาง' | 'สถานศึกษาขนาดเล็ก';
  collegeName: string;
  submittedBy: string;
  submissionDate: string;
  status: 'ร่างคำขอ' | 'ยื่นคำขอแล้ว' | 'กรรมการกำลังพิจารณา' | 'ผ่านการประเมินมาตรฐาน' | 'ตีกลับให้แก้ไข';
  criteriaScores: {
    c1: number; // ด้านการจัดสำนักงานและสภาพทั่วไป (เต็ม 20)
    c2: number; // ด้านการจัดทำแผนและงบประมาณ (เต็ม 25)
    c3: number; // ด้านการดำเนินกิจกรรมตามแผน (เต็ม 25)
    c4: number; // ด้านการติดตามและรายงานผลโครงการ (เต็ม 15)
    c5: number; // ด้านผลสัมฤทธิ์และรางวัลดีเด่น (เต็ม 15)
  };
  totalSelfScore: number;
  evaluatorScores?: {
    c1: number;
    c2: number;
    c3: number;
    c4: number;
    c5: number;
  };
  evaluatorDecisions?: {
    c1: EvaluationItemStatus;
    c2: EvaluationItemStatus;
    c3: EvaluationItemStatus;
    c4: EvaluationItemStatus;
    c5: EvaluationItemStatus;
  };
  evaluatorFeedbacks?: {
    c1: string;
    c2: string;
    c3: string;
    c4: string;
    c5: string;
  };
  driveLinks?: {
    c1: string;
    c2: string;
    c3: string;
    c4: string;
    c5: string;
  };
  totalEvaluatorScore?: number;
  overallDecision?: 'ผ่านการประเมิน' | 'ตีกลับให้แก้ไข' | 'รอการประเมิน';
  decisionDate?: string;
  evaluatorName?: string;
  attachedDocsCount: number;
  remarks?: string;
}

export interface HistoricalEvaluation {
  id: string;
  year: string;
  level: string;
  award: string;
  score: number;
  maxScore: number;
  result: 'เหรียญทอง' | 'เหรียญเงิน' | 'เหรียญทองแดง';
  evalDate: string;
  headEvaluator: string;
  summary: string;
  strengths: string[];
  recommendations: string[];
}

export interface SandboxBackupData {
  version: string;
  exportedAt: string;
  userAccount: {
    username: string;
    accountName: string;
    role: string;
  };
  projects: ProjectItem[];
  uploadedFiles: UploadedFileRecord[];
  clubUsers: ClubUserRecord[];
  outstandingMembers: OutstandingMemberRecord[];
  evaluationRequests: EvaluationRequest[];
}
