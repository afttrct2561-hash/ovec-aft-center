export type OfficialFormCategory =
  | 'approval'
  | 'committee'
  | 'meeting'
  | 'execution_budget'
  | 'evaluation_report'
  | 'pdca_covers';

export type OfficialFormId =
  | 'memo-plan'
  | 'memo-project'
  | 'project-proposal'
  | 'memo-committee'
  | 'aft-31'
  | 'memo-meeting-req'
  | 'meeting-agenda'
  | 'memo-invite'
  | 'memo-meeting-report'
  | 'meeting-minutes'
  | 'aft-20'
  | 'aft-21'
  | 'pr-memo-photos'
  | 'schedule'
  | 'activity-photos'
  | 'participants-report'
  | 'satisfaction-survey'
  | 'satisfaction-summary'
  | 'memo-project-report'
  | 'work-result-report'
  | 'pdca-dividers';

export interface OfficialFormMeta {
  id: OfficialFormId;
  order: number;
  category: OfficialFormCategory;
  categoryLabel: string;
  shortTitle: string;
  title: string;
  pagesCount: number;
  emblem: 'garuda' | 'aft';
}

export interface ProjectStepRow {
  id: string;
  label: string;
  months: boolean[]; // 12 months (ม.ค. - ธ.ค.)
}

export interface AttendanceRow {
  order: number;
  name: string;
  position: string;
}

export interface MeetingPerson {
  name: string;
  position: string;
  reason?: string;
}

export interface MeetingPhoto {
  dataUrl: string;
  caption: string;
}

export interface Aft21ExpenseRow {
  id: string;
  group: 'compensation' | 'operating' | 'material';
  order: string;
  item: string;
  qtyBaht: string;
  qtySatang: string;
  unitPrice: string;
  totalAmount: string;
  remark: string;
}

export interface ScheduleRow {
  id: string;
  time: string;
  detail: string;
}

export interface ActivitySignInRow {
  order: number;
  name: string;
  timeIn: string;
  timeOut: string;
}

export interface SatisfactionStatItem {
  id: string;
  section: 'objective' | 'activity' | 'other';
  no: string;
  label: string;
  mean: string;
  sd: string;
  levelOverride?: string;
}

export type PdcaDividerFilter = 'all' | 'p1' | 'p2' | 'p3' | 'p4';

export interface OfficialFormsState {
  // Common settings
  useThaiNumerals: boolean;
  collegeName: string;

  // Signatories (pre-filled with Taksin Rayong defaults, editable)
  headActivityName: string;
  headActivityTitle: string;
  deputyOrgName: string;
  deputyOrgTitle1: string;
  deputyOrgTitle2: string;
  deputyOrgTitle3: string;
  directorName: string;
  directorTitle1: string;
  directorTitle2: string;
  directorTitle3: string;
  directorTitle4: string;
  aftPresidentName: string;

  // Club & Officers
  clubName: string;
  departmentName: string;
  clubPresidentName: string;
  clubAdvisorName: string;
  departmentHeadName: string;
  aftAdvisorName: string;
  clubSecretaryName: string;
  clubTreasurerName: string;
  clubRegistrarName: string;

  // Form 1: ขออนุมัติแผน
  planDocNo: string;
  planDocDate: string;
  planSemester: string;
  planAcademicYear: string;
  planMemberCount: string;
  planAllocatedBudget: string;
  planProjectCount: string;
  planTotalBudget: string;
  planTotalBudgetText: string;

  // Common Project Info
  projectDocNo: string;
  projectDocDate: string;
  projectName: string;
  projectDayOfWeek: string;
  projectDayNum: string;
  projectMonth: string;
  projectYear: string;
  projectLocation: string;
  projectBudget: string;
  projectBudgetText: string;

  // Form 3: แบบเสนอโครงการ อวท.
  goal1Checked: boolean;
  goal1Plan: string;
  goal2Checked: boolean;
  goal2Plan: string;
  goalOtherChecked: boolean;
  respAftChecked: boolean;
  respClubChecked: boolean;
  respClubName: string;
  respSubClubChecked: boolean;
  respSubClubName: string;
  rationale: string;
  obj1: string;
  obj2: string;
  obj3: string;
  quantTarget: string;
  quantIndicator: string;
  qualTarget: string;
  qualIndicator: string;
  durationText: string;
  budgetGovChecked: boolean;
  budgetOpAmount: string;
  budgetSubAmount: string;
  budgetIncomeChecked: boolean;
  budgetIncomeAmount: string;
  budgetOtherChecked: boolean;
  budgetOtherLabel: string;
  budgetOtherAmount: string;
  stepsYear: string;
  projectSteps: ProjectStepRow[];
  outcome1: string;
  outcome2: string;
  outcome3: string;
  evalObserve: boolean;
  evalInterview: boolean;
  evalQuestionnaire: boolean;
  evalTest: boolean;
  evalOther: boolean;
  evalOtherText: string;

  // Form 4 & 5: แต่งตั้งคณะกรรมการ & แบบ อวท.31
  commDocNo: string;
  commDocDate: string;
  commObj1: string;
  commObj2: string;
  commObj3: string;
  aft31DateText: string;
  commOperations: string[];
  commPR: string[];
  commFinance: string[];
  commEval: string[];

  // Forms 6-10: ประชุมคณะกรรมการชมรม
  meetReqDocNo: string;
  meetReqDocDate: string;
  meetDayOfWeek: string;
  meetDayNum: string;
  meetMonth: string;
  meetYear: string;
  meetTime: string;
  meetLocation: string;

  agendaCountNo: string;
  agendaYear: string;
  agenda1: string;
  agenda2: string;
  agenda3: string;
  agenda4: string;
  agenda5: string;

  inviteDocNo: string;
  inviteDocDate: string;
  inviteRows: AttendanceRow[];

  reportDocNo: string;
  reportDocDate: string;

  minutesAttendees: MeetingPerson[];
  minutesAbsentees: MeetingPerson[];
  minutesGuests: MeetingPerson[];
  minutesStartTime: string;
  minutesEndTime: string;
  minutesAgenda1: string;
  minutesAgenda2: string;
  minutesAgenda3: string;
  minutesAgenda4: string;
  minutesAgenda4Decision: string;
  minutesAgenda5: string;
  minutesPhotos: MeetingPhoto[];

  // Form 11: แบบ อวท.๒๐ ขออนุมัติใช้เงิน
  aft20Type: 'club' | 'org' | 'college';
  aft20WrittenAt: string;
  aft20DateDay: string;
  aft20DateMonth: string;
  aft20DateYear: string;
  aft20RequesterName: string;
  aft20RequesterPos: string;
  aft20SourceType: 'club' | 'org';
  aft20ApprovedTotal: string;
  aft20ApprovedTotalText: string;
  aft20PlanNo: string;
  aft20RequestAmount: string;
  aft20RequestAmountText: string;
  aft20RemainingAmount: string;
  aft20RemainingAmountText: string;

  // Form 12: แบบ อวท.๒๑ รายละเอียดการใช้จ่ายเงินโครงการ
  aft21Type: 'club' | 'org' | 'college';
  aft21Rows: Aft21ExpenseRow[];
  aft21TotalOverride: string;

  // Form 13: 2.1 บันทึกข้อความ ขออนุญาตประชาสัมพันธ์ + ภาพ 6 ภาพ
  prDocNo: string;
  prDocDate: string;
  prPhotos: string[]; // 6 slots: 0-1 ป้าย, 2-3 Facebook, 4-5 หน้าเสาธง

  // Form 14: 2.2 กำหนดการ
  scheduleRows: ScheduleRow[];
  scheduleNote: string;

  // Form 15: 2.3 ภาพประกอบการดำเนินงาน (10 ภาพ 5 หน้า)
  activityPhotosCount: number; // 2, 4, 6, 8, 10
  activityPhotos: MeetingPhoto[];

  // Form 16: 2.4 รายงานสรุปจำนวนผู้เข้าร่วม + ตารางลงเวลา
  participantsDateText: string;
  participantsTargetCount: string;
  participantsActualCount: string;
  participantsTargetPercent: string;
  participantsActualPercent: string;
  signInRows: ActivitySignInRow[];

  // Form 17: 3.1 แบบสอบถามความพึงพอใจ
  surveyObj1: string;
  surveyObj2: string;
  surveyObj3: string;
  surveyActivity1: string;
  surveyActivity2: string;
  surveyActivity3: string;
  surveyOther1: string;

  // Form 18: 3.2 รายงานสรุปความพึงพอใจ (3 หน้า)
  evalPopulation: string;
  evalSample: string;
  evalDistributed: string;
  evalReturned: string;
  evalMaleCount: string;
  evalFemaleCount: string;
  evalAge15_20: string;
  evalAge21_25: string;
  evalAge26Plus: string;
  evalEduVocCert: string;
  evalEduHighVoc: string;
  evalEduBachelor: string;
  evalEduMaster: string;
  evalEduOther: string;
  evalOverallScoreSum: string;
  evalOverallMean: string;
  evalOverallSD: string;
  evalStatItems: SatisfactionStatItem[];
  evalAnalysisSummaryText: string;
  evalNextSuggestion: string;

  // Form 19: 4.1 บันทึกข้อความ ขอรายงานผลการดำเนินงานโครงการกิจกรรม
  projReportDocNo: string;
  projReportDocDate: string;
  projReportGoalText: string;
  projReportPlanText: string;
  projReportEvalSummary: string;
  projReportSuggestion: string;

  // Form 20: 4.1 แบบรายงานผลการปฏิบัติงาน (2 หน้า)
  workBenefit1: string;
  workBenefit2: string;
  workBenefit3: string;
  workQualResult: string;
  workHasEval: boolean;
  workProblems: string;
  workSuggestions: string;

  // Form 21: ปก / ใบคั่น PDCA (15 หน้า)
  pdcaDividerFilter: PdcaDividerFilter;
}

export const OFFICIAL_FORMS_LIST: OfficialFormMeta[] = [
  {
    id: 'memo-plan',
    order: 1,
    category: 'approval',
    categoryLabel: '1. ขออนุมัติแผนและโครงการ',
    shortTitle: '1. บันทึกข้อความ ขออนุมัติแผนฯ',
    title: 'บันทึกข้อความ ขออนุมัติแผนการดำเนินงานองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'memo-project',
    order: 2,
    category: 'approval',
    categoryLabel: '1. ขออนุมัติแผนและโครงการ',
    shortTitle: '2. บันทึกข้อความ ขออนุญาตจัดโครงการ',
    title: 'บันทึกข้อความ ขออนุญาตจัดโครงการ',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'project-proposal',
    order: 3,
    category: 'approval',
    categoryLabel: '1. ขออนุมัติแผนและโครงการ',
    shortTitle: '3. แบบเสนอโครงการ อวท. (3 หน้า)',
    title: 'แบบเสนอโครงการ องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย',
    pagesCount: 3,
    emblem: 'aft',
  },
  {
    id: 'memo-committee',
    order: 4,
    category: 'committee',
    categoryLabel: '2. แต่งตั้งคณะกรรมการ',
    shortTitle: '4. บันทึกข้อความ ส่งคำสั่งแต่งตั้งฯ',
    title: 'บันทึกข้อความ ขออนุญาตส่งคำสั่งแต่งตั้งคณะกรรมการดำเนินงานโครงการ',
    pagesCount: 2,
    emblem: 'garuda',
  },
  {
    id: 'aft-31',
    order: 5,
    category: 'committee',
    categoryLabel: '2. แต่งตั้งคณะกรรมการ',
    shortTitle: '5. แบบ อวท.๓๑ ประกาศแต่งตั้งฯ',
    title: 'แบบ อวท.๓๑ ประกาศแต่งตั้งคณะกรรมการดำเนินงานโครงการ',
    pagesCount: 2,
    emblem: 'aft',
  },
  {
    id: 'memo-meeting-req',
    order: 6,
    category: 'meeting',
    categoryLabel: '3. การประชุมชมรม (๑.๓)',
    shortTitle: '6. บันทึกข้อความ ขออนุญาตจัดประชุม',
    title: 'บันทึกข้อความ ขออนุญาตจัดประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'meeting-agenda',
    order: 7,
    category: 'meeting',
    categoryLabel: '3. การประชุมชมรม (๑.๓)',
    shortTitle: '7. ระเบียบวาระการประชุม',
    title: 'ระเบียบวาระการประชุม คณะกรรมการดำเนินงานชมรมวิชาชีพ',
    pagesCount: 1,
    emblem: 'aft',
  },
  {
    id: 'memo-invite',
    order: 8,
    category: 'meeting',
    categoryLabel: '3. การประชุมชมรม (๑.๓)',
    shortTitle: '8. ขอเชิญประชุม + รายชื่อ (2 หน้า)',
    title: 'บันทึกข้อความ ขอเชิญประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ และรายชื่อผู้เข้าร่วม',
    pagesCount: 2,
    emblem: 'garuda',
  },
  {
    id: 'memo-meeting-report',
    order: 9,
    category: 'meeting',
    categoryLabel: '3. การประชุมชมรม (๑.๓)',
    shortTitle: '9. บันทึกข้อความ รายงานผลประชุม',
    title: 'บันทึกข้อความ ขอรายงานผลการประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'meeting-minutes',
    order: 10,
    category: 'meeting',
    categoryLabel: '3. การประชุมชมรม (๑.๓)',
    shortTitle: '10. รายงานการประชุม + ภาพ (4 หน้า)',
    title: 'รายงานการประชุม คณะกรรมการดำเนินงานชมรมวิชาชีพ พร้อมภาพประกอบ 4 ภาพ',
    pagesCount: 4,
    emblem: 'aft',
  },
  {
    id: 'pr-memo-photos',
    order: 11,
    category: 'execution_budget',
    categoryLabel: '4. ดำเนินงาน & การเงิน (๒.๑–๒.๕)',
    shortTitle: '11. 2.1 ขออนุญาตประชาสัมพันธ์ + ภาพ',
    title: 'บันทึกข้อความ ขออนุญาตประชาสัมพันธ์โครงการ และภาพการประชาสัมพันธ์ (6 ภาพ)',
    pagesCount: 2,
    emblem: 'garuda',
  },
  {
    id: 'schedule',
    order: 12,
    category: 'execution_budget',
    categoryLabel: '4. ดำเนินงาน & การเงิน (๒.๑–๒.๕)',
    shortTitle: '12. 2.2 กำหนดการโครงการ',
    title: 'กำหนดการจัดกิจกรรมโครงการ อวท.',
    pagesCount: 1,
    emblem: 'aft',
  },
  {
    id: 'activity-photos',
    order: 13,
    category: 'execution_budget',
    categoryLabel: '4. ดำเนินงาน & การเงิน (๒.๑–๒.๕)',
    shortTitle: '13. 2.3 ภาพประกอบการดำเนินงาน (10 ภาพ)',
    title: 'ภาพประกอบการดำเนินงานกิจกรรม (สูงสุด 10 ภาพ 5 หน้า)',
    pagesCount: 5,
    emblem: 'aft',
  },
  {
    id: 'participants-report',
    order: 14,
    category: 'execution_budget',
    categoryLabel: '4. ดำเนินงาน & การเงิน (๒.๑–๒.๕)',
    shortTitle: '14. 2.4 สรุปผู้เข้าร่วม + ลงชื่อ (2 หน้า)',
    title: 'รายงานสรุปจำนวนผู้เข้าร่วมโครงการกิจกรรม และบัญชีลงเวลา',
    pagesCount: 2,
    emblem: 'aft',
  },
  {
    id: 'aft-20',
    order: 15,
    category: 'execution_budget',
    categoryLabel: '4. ดำเนินงาน & การเงิน (๒.๑–๒.๕)',
    shortTitle: '15. แบบ อวท.๒๐ ขออนุมัติใช้เงิน',
    title: 'แบบ อวท.๒๐ แบบขออนุมัติใช้เงินโครงการ',
    pagesCount: 1,
    emblem: 'aft',
  },
  {
    id: 'aft-21',
    order: 16,
    category: 'execution_budget',
    categoryLabel: '4. ดำเนินงาน & การเงิน (๒.๑–๒.๕)',
    shortTitle: '16. แบบ อวท.๒๑ รายละเอียดการใช้จ่าย',
    title: 'แบบ อวท.๒๑ รายละเอียดการใช้จ่ายเงินโครงการ',
    pagesCount: 1,
    emblem: 'aft',
  },
  {
    id: 'satisfaction-survey',
    order: 17,
    category: 'evaluation_report',
    categoryLabel: '5. ประเมินผล & รายงานผล (๓–๔)',
    shortTitle: '17. 3.1 แบบสอบถามความพึงพอใจ',
    title: 'แบบสอบถามความพึงพอใจการจัดโครงการ อวท.',
    pagesCount: 1,
    emblem: 'aft',
  },
  {
    id: 'satisfaction-summary',
    order: 18,
    category: 'evaluation_report',
    categoryLabel: '5. ประเมินผล & รายงานผล (๓–๔)',
    shortTitle: '18. 3.2 รายงานสรุปความพึงพอใจ (3 หน้า)',
    title: 'รายงานสรุปความพึงพอใจ และผลวิเคราะห์ค่าเฉลี่ย / S.D.',
    pagesCount: 3,
    emblem: 'aft',
  },
  {
    id: 'memo-project-report',
    order: 19,
    category: 'evaluation_report',
    categoryLabel: '5. ประเมินผล & รายงานผล (๓–๔)',
    shortTitle: '19. 4.1 บันทึกขอรายงานผลการดำเนินงาน',
    title: 'บันทึกข้อความ ขอรายงานผลการดำเนินงานโครงการกิจกรรม',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'work-result-report',
    order: 20,
    category: 'evaluation_report',
    categoryLabel: '5. ประเมินผล & รายงานผล (๓–๔)',
    shortTitle: '20. 4.1 แบบรายงานผลการปฏิบัติงาน (2 หน้า)',
    title: 'แบบรายงานผลการปฏิบัติงาน องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย',
    pagesCount: 2,
    emblem: 'aft',
  },
  {
    id: 'pdca-dividers',
    order: 21,
    category: 'pdca_covers',
    categoryLabel: '6. ปก / ใบคั่นเอกสาร PDCA',
    shortTitle: '21. ใบคั่นแบ่งหมวดเอกสาร PDCA (15 หน้า)',
    title: 'หน้าปกและใบคั่นแบ่งหมวดเอกสารโครงการ (๑. การวางแผน – ๔. การรายงานผล)',
    pagesCount: 15,
    emblem: 'aft',
  },
];

export const DEFAULT_OFFICIAL_FORMS_STATE: OfficialFormsState = {
  useThaiNumerals: true,
  collegeName: 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',

  headActivityName: 'ว่าที่ร้อยตรีสุริยา สิทธิเสรีวงษ์',
  headActivityTitle: 'หัวหน้างานกิจกรรมนักเรียน นักศึกษา',
  deputyOrgName: 'นางสาวกัญญลักษณ์ ขอบอรัญเลิศสิน',
  deputyOrgTitle1: 'หัวหน้ากลุ่มงานพัฒนากิจการนักเรียน นักศึกษา',
  deputyOrgTitle2: 'รองประธานกรรมการบริหารองค์การ',
  deputyOrgTitle3: 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
  directorName: 'นางสาวสุปราณี เสาวคนธ์',
  directorTitle1: 'ครู วิทยฐานะครูชำนาญการพิเศษ โรงเรียนมัธยมตากสินระยอง รักษาการในตำแหน่ง',
  directorTitle2: 'ผู้อำนวยการสถานศึกษา วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
  directorTitle3: 'ประธานกรรมการบริหารองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย',
  directorTitle4: 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
  aftPresidentName: '',

  clubName: '',
  departmentName: '',
  clubPresidentName: '',
  clubAdvisorName: '',
  departmentHeadName: '',
  aftAdvisorName: '',
  clubSecretaryName: '',
  clubTreasurerName: '',
  clubRegistrarName: '',

  planDocNo: '',
  planDocDate: '',
  planSemester: '1',
  planAcademicYear: '2569',
  planMemberCount: '',
  planAllocatedBudget: '',
  planProjectCount: '',
  planTotalBudget: '',
  planTotalBudgetText: '',

  projectDocNo: '',
  projectDocDate: '',
  projectName: '',
  projectDayOfWeek: '',
  projectDayNum: '',
  projectMonth: '',
  projectYear: '2569',
  projectLocation: 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
  projectBudget: '',
  projectBudgetText: '',

  goal1Checked: false,
  goal1Plan: '',
  goal2Checked: false,
  goal2Plan: '',
  goalOtherChecked: false,
  respAftChecked: false,
  respClubChecked: true,
  respClubName: '',
  respSubClubChecked: false,
  respSubClubName: '',
  rationale: '',
  obj1: '',
  obj2: '',
  obj3: '',
  quantTarget: '',
  quantIndicator: '',
  qualTarget: '',
  qualIndicator: '',
  durationText: '',
  budgetGovChecked: false,
  budgetOpAmount: '',
  budgetSubAmount: '',
  budgetIncomeChecked: false,
  budgetIncomeAmount: '',
  budgetOtherChecked: false,
  budgetOtherLabel: '',
  budgetOtherAmount: '',
  stepsYear: '2569',
  projectSteps: [
    { id: 's1', label: '๑. เสนอโครงการ/ขออนุมัติฯ', months: [true, false, false, false, false, false, false, false, false, false, false, false] },
    { id: 's2', label: '๒. แต่งตั้งคณะกรรมการดำเนินงาน', months: [true, false, false, false, false, false, false, false, false, false, false, false] },
    { id: 's3', label: '๓. การประชุมวางแผนงาน', months: [true, false, false, false, false, false, false, false, false, false, false, false] },
    { id: 's4', label: '๔. การดำเนินการตามแผนงาน', months: [true, false, false, false, false, false, false, false, false, false, false, false] },
    { id: 's5', label: '๕. สรุปและรายงานผล', months: [true, false, false, false, false, false, false, false, false, false, false, false] },
  ],
  outcome1: '',
  outcome2: '',
  outcome3: '',
  evalObserve: false,
  evalInterview: false,
  evalQuestionnaire: false,
  evalTest: false,
  evalOther: false,
  evalOtherText: '',

  commDocNo: '',
  commDocDate: '',
  commObj1: '',
  commObj2: '',
  commObj3: '',
  aft31DateText: 'พฤษภาคม พ.ศ. 2569',
  commOperations: ['', '', '', '', ''],
  commPR: ['', '', ''],
  commFinance: ['', '', '', ''],
  commEval: ['', '', ''],

  meetReqDocNo: '',
  meetReqDocDate: '',
  meetDayOfWeek: '',
  meetDayNum: '',
  meetMonth: '',
  meetYear: '2569',
  meetTime: '',
  meetLocation: '',

  agendaCountNo: '',
  agendaYear: '2569',
  agenda1: '',
  agenda2: '',
  agenda3: '',
  agenda4: '',
  agenda5: '',

  inviteDocNo: '',
  inviteDocDate: '',
  inviteRows: [
    { order: 1, name: '', position: 'หัวหน้าแผนกวิชา..............' },
    { order: 2, name: '', position: 'ครูที่ปรึกษาชมรม ฯ' },
    { order: 3, name: '', position: 'ประธานชมรมวิชาชีพ' },
    { order: 4, name: '', position: 'รองประธานชมรมวิชาชีพ' },
    { order: 5, name: '', position: 'เหรัญญิก' },
    { order: 6, name: '', position: 'ปฏิคม' },
    { order: 7, name: '', position: 'นายทะเบียน' },
    { order: 8, name: '', position: 'ประชาสัมพันธ์' },
    { order: 9, name: '', position: 'เลขานุการ' },
  ],

  reportDocNo: '',
  reportDocDate: '',

  minutesAttendees: [
    { name: '', position: '' },
    { name: '', position: '' },
    { name: '', position: '' },
    { name: '', position: '' },
    { name: '', position: '' },
    { name: '', position: '' },
  ],
  minutesAbsentees: [
    { name: '', position: '', reason: '' },
    { name: '', position: '', reason: '' },
  ],
  minutesGuests: [
    { name: '', position: '' },
    { name: '', position: '' },
  ],
  minutesStartTime: '',
  minutesEndTime: '',
  minutesAgenda1: '',
  minutesAgenda2: '',
  minutesAgenda3: '',
  minutesAgenda4: '',
  minutesAgenda4Decision: 'เห็นชอบ',
  minutesAgenda5: '',
  minutesPhotos: [
    { dataUrl: '', caption: '' },
    { dataUrl: '', caption: '' },
    { dataUrl: '', caption: '' },
    { dataUrl: '', caption: '' },
  ],

  // Form 11: แบบ อวท.๒๐
  aft20Type: 'club',
  aft20WrittenAt: 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
  aft20DateDay: '',
  aft20DateMonth: '',
  aft20DateYear: '2569',
  aft20RequesterName: '',
  aft20RequesterPos: 'ประธานชมรมวิชาชีพ',
  aft20SourceType: 'club',
  aft20ApprovedTotal: '',
  aft20ApprovedTotalText: '',
  aft20PlanNo: '',
  aft20RequestAmount: '',
  aft20RequestAmountText: '',
  aft20RemainingAmount: '',
  aft20RemainingAmountText: '',

  // Form 12: แบบ อวท.๒๑
  aft21Type: 'club',
  aft21Rows: [
    { id: 'c1', group: 'compensation', order: '1', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'c2', group: 'compensation', order: '2', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'c3', group: 'compensation', order: '3', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'o1', group: 'operating', order: '1', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'o2', group: 'operating', order: '2', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'o3', group: 'operating', order: '3', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'o4', group: 'operating', order: '4', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'm1', group: 'material', order: '1', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'm2', group: 'material', order: '2', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'm3', group: 'material', order: '3', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
    { id: 'm4', group: 'material', order: '4', item: '', qtyBaht: '', qtySatang: '', unitPrice: '', totalAmount: '', remark: '' },
  ],
  aft21TotalOverride: '',

  // Form 13: 2.1 ประชาสัมพันธ์
  prDocNo: '',
  prDocDate: '',
  prPhotos: ['', '', '', '', '', ''],

  // Form 14: 2.2 กำหนดการ
  scheduleRows: [
    { id: 'sch1', time: '08.30 น.', detail: '- ลงทะเบียน คณะกรรมการดำเนินงาน................................' },
    { id: 'sch2', time: '09.00 น.', detail: '- พิธีเปิด........................................................' },
    { id: 'sch3', time: '', detail: '- ....................................................................' },
    { id: 'sch4', time: '', detail: '- ....................................................................' },
    { id: 'sch5', time: '11.30 น.', detail: '- รับประทานอาหารกลางวัน' },
    { id: 'sch6', time: '12.30 น.', detail: '- ....................................................................' },
    { id: 'sch7', time: '17.00 น.', detail: '- ....................................................................' },
    { id: 'sch8', time: '17.30 น.', detail: '- พิธีปิด' },
  ],
  scheduleNote: '',

  // Form 15: 2.3 ภาพประกอบ 10 ภาพ
  activityPhotosCount: 10,
  activityPhotos: Array.from({ length: 10 }, () => ({ dataUrl: '', caption: '' })),

  // Form 16: 2.4 สรุปผู้เข้าร่วม + ลงชื่อ
  participantsDateText: '',
  participantsTargetCount: '',
  participantsActualCount: '',
  participantsTargetPercent: '100',
  participantsActualPercent: '',
  signInRows: Array.from({ length: 20 }, (_, i) => ({
    order: i + 1,
    name: '',
    timeIn: '',
    timeOut: '',
  })),

  // Form 17: 3.1 แบบสอบถาม
  surveyObj1: '',
  surveyObj2: '',
  surveyObj3: '',
  surveyActivity1: 'สถานที่จัดกิจกรรม',
  surveyActivity2: 'ระยะเวลาในการฝึกอบรมมีความเหมาะสม',
  surveyActivity3: 'รูปแบบวิธีการฝึกอบรมมีความเหมาะสม',
  surveyOther1: 'โครงการนี้มีประโยชน์ควรดำเนินการต่อไป',

  // Form 18: 3.2 สรุปความพึงพอใจ
  evalPopulation: '',
  evalSample: '',
  evalDistributed: '',
  evalReturned: '',
  evalMaleCount: '',
  evalFemaleCount: '',
  evalAge15_20: '',
  evalAge21_25: '',
  evalAge26Plus: '',
  evalEduVocCert: '',
  evalEduHighVoc: '',
  evalEduBachelor: '',
  evalEduMaster: '',
  evalEduOther: '',
  evalOverallScoreSum: '',
  evalOverallMean: '',
  evalOverallSD: '',
  evalStatItems: [
    { id: 'st1', section: 'objective', no: '1', label: '', mean: '', sd: '' },
    { id: 'st2', section: 'objective', no: '2', label: '', mean: '', sd: '' },
    { id: 'st3', section: 'objective', no: '3', label: '', mean: '', sd: '' },
    { id: 'st4', section: 'activity', no: '1', label: 'สถานที่จัดกิจกรรม', mean: '', sd: '' },
    { id: 'st5', section: 'activity', no: '2', label: 'ระยะเวลาในการจัดกิจกรรม', mean: '', sd: '' },
    { id: 'st6', section: 'activity', no: '3', label: 'รูปแบบวิธีการในการจัดกิจกรรมมีความเหมาะสม', mean: '', sd: '' },
    { id: 'st7', section: 'activity', no: '4', label: 'การประชาสัมพันธ์โครงการ', mean: '', sd: '' },
    { id: 'st8', section: 'other', no: '1', label: 'โครงการนี้มีประโยชน์ควรดำเนินการต่อไป', mean: '', sd: '' },
  ],
  evalAnalysisSummaryText: '',
  evalNextSuggestion: '',

  // Form 19: 4.1 บันทึกข้อความ ขอรายงานผล
  projReportDocNo: '',
  projReportDocDate: '',
  projReportGoalText: '',
  projReportPlanText: '',
  projReportEvalSummary: '',
  projReportSuggestion: '',

  // Form 20: 4.1 แบบรายงานผลการปฏิบัติงาน
  workBenefit1: '',
  workBenefit2: '',
  workBenefit3: '',
  workQualResult: '',
  workHasEval: true,
  workProblems: 'ไม่มี',
  workSuggestions: '',

  // Form 21: ใบคั่น PDCA
  pdcaDividerFilter: 'all',
};
