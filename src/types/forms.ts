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
  | 'meeting-minutes';

export interface OfficialFormMeta {
  id: OfficialFormId;
  order: number;
  category: 'approval' | 'committee' | 'meeting';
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

  // Common Project Info (Forms 2, 3, 4, 5, 6, 8, 9)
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
}

export const OFFICIAL_FORMS_LIST: OfficialFormMeta[] = [
  {
    id: 'memo-plan',
    order: 1,
    category: 'approval',
    categoryLabel: 'ขออนุมัติแผนและโครงการ',
    shortTitle: '1. บันทึกข้อความ ขออนุมัติแผนฯ',
    title: 'บันทึกข้อความ ขออนุมัติแผนการดำเนินงานองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'memo-project',
    order: 2,
    category: 'approval',
    categoryLabel: 'ขออนุมัติแผนและโครงการ',
    shortTitle: '2. บันทึกข้อความ ขออนุญาตจัดโครงการ',
    title: 'บันทึกข้อความ ขออนุญาตจัดโครงการ',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'project-proposal',
    order: 3,
    category: 'approval',
    categoryLabel: 'ขออนุมัติแผนและโครงการ',
    shortTitle: '3. แบบเสนอโครงการ อวท. (3 หน้า)',
    title: 'แบบเสนอโครงการ องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย',
    pagesCount: 3,
    emblem: 'aft',
  },
  {
    id: 'memo-committee',
    order: 4,
    category: 'committee',
    categoryLabel: 'แต่งตั้งคณะกรรมการ',
    shortTitle: '4. บันทึกข้อความ ส่งคำสั่งแต่งตั้งฯ',
    title: 'บันทึกข้อความ ขออนุญาตส่งคำสั่งแต่งตั้งคณะกรรมการดำเนินงานโครงการ',
    pagesCount: 2,
    emblem: 'garuda',
  },
  {
    id: 'aft-31',
    order: 5,
    category: 'committee',
    categoryLabel: 'แต่งตั้งคณะกรรมการ',
    shortTitle: '5. แบบ อวท.๓๑ ประกาศแต่งตั้งฯ',
    title: 'แบบ อวท.๓๑ ประกาศแต่งตั้งคณะกรรมการดำเนินงานโครงการ',
    pagesCount: 2,
    emblem: 'aft',
  },
  {
    id: 'memo-meeting-req',
    order: 6,
    category: 'meeting',
    categoryLabel: 'เอกสารการประชุมชมรม',
    shortTitle: '6. บันทึกข้อความ ขออนุญาตจัดประชุม',
    title: 'บันทึกข้อความ ขออนุญาตจัดประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'meeting-agenda',
    order: 7,
    category: 'meeting',
    categoryLabel: 'เอกสารการประชุมชมรม',
    shortTitle: '7. ระเบียบวาระการประชุม',
    title: 'ระเบียบวาระการประชุม คณะกรรมการดำเนินงานชมรมวิชาชีพ',
    pagesCount: 1,
    emblem: 'aft',
  },
  {
    id: 'memo-invite',
    order: 8,
    category: 'meeting',
    categoryLabel: 'เอกสารการประชุมชมรม',
    shortTitle: '8. ขอเชิญประชุม + รายชื่อ (2 หน้า)',
    title: 'บันทึกข้อความ ขอเชิญประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ และรายชื่อผู้เข้าร่วม',
    pagesCount: 2,
    emblem: 'garuda',
  },
  {
    id: 'memo-meeting-report',
    order: 9,
    category: 'meeting',
    categoryLabel: 'เอกสารการประชุมชมรม',
    shortTitle: '9. บันทึกข้อความ รายงานผลประชุม',
    title: 'บันทึกข้อความ ขอรายงานผลการประชุมคณะกรรมการดำเนินงานชมรมวิชาชีพ',
    pagesCount: 1,
    emblem: 'garuda',
  },
  {
    id: 'meeting-minutes',
    order: 10,
    category: 'meeting',
    categoryLabel: 'เอกสารการประชุมชมรม',
    shortTitle: '10. รายงานการประชุม + ภาพ (4 หน้า)',
    title: 'รายงานการประชุม คณะกรรมการดำเนินงานชมรมวิชาชีพ พร้อมภาพประกอบ 4 ภาพ',
    pagesCount: 4,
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
};
