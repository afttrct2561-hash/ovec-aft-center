import { 
  StandardItem, 
  IndicatorItem, 
  ClubItem, 
  CollegeProfile, 
  EvaluationHistoryItem 
} from '../types';

export const STANDARDS: StandardItem[] = [
  {
    id: 1,
    code: 'มาตรฐานที่ 1',
    name: 'การพัฒนาสมาชิกให้เป็นคนดีและมีความสุข',
    maxScore: 250,
    description: 'ประเมินการพัฒนาคุณธรรม จริยธรรม วินัย จิตอาสา และความสุขในการเรียนรู้ของสมาชิก อวท.',
  },
  {
    id: 2,
    code: 'มาตรฐานที่ 2',
    name: 'การพัฒนาสมาชิกให้เป็นคนเก่งและมีความสุข',
    maxScore: 250,
    description: 'ประเมินทักษะวิชาชีพ วิชาการ กิจกรรมเสริมหลักสูตร และภาวะผู้นำ',
  },
  {
    id: 3,
    code: 'มาตรฐานที่ 3',
    name: 'การพัฒนาสถาบัน สังคม และชุมชน',
    maxScore: 200,
    description: 'ประเมินการทำนุบำรุงศิลปวัฒนธรรม ศาสนา จิตอาสาบริการวิชาชีพ และเครือข่ายชุมชน',
  },
  {
    id: 4,
    code: 'มาตรฐานที่ 4',
    name: 'การพัฒนานวัตกรรมและเทคโนโลยี',
    maxScore: 150,
    description: 'ประเมินการส่งเสริมสิ่งประดิษฐ์คนรุ่นใหม่ นวัตกรรมอาชีวศึกษา และการประยุกต์ใช้เทคโนโลยี',
  },
  {
    id: 5,
    code: 'มาตรฐานที่ 5',
    name: 'การบริหารจัดการองค์การและสารสนเทศ',
    maxScore: 150,
    description: 'ประเมินโครงสร้างองค์การ ระบบสารสนเทศ การเงินงบประมาณ และการประกันคุณภาพภายใน',
  },
];

export const INITIAL_COLLEGE_PROFILE: CollegeProfile = {
  code: 'C53948062',
  name: 'วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
  affiliation: 'อาชีวศึกษาจังหวัดระยอง (สอจ.ระยอง) / ภาคตะวันออกและกรุงเทพมหานคร',
  criteria: 'องค์การมาตรฐานดีเด่น (5 มาตรฐาน) คะแนนเต็ม 1,000 คะแนน เกณฑ์ อวท. 2567',
  vocCount: 272, // ปวช.
  highVocCount: 146, // ปวส.
  usedSpaceMB: 8.68,
};

export const CLUBS_DATA: ClubItem[] = [
  {
    id: 1,
    order: 1,
    name: 'องค์การนักวิชาชีพในอนาคตแห่งประเทศไทย วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง',
    type: 'องค์การฯ',
    status: 'ไม่อนุญาตให้แก้ไข',
    advisor: 'นางสาวปิยมาศ ธรรมหลวง',
    memberCount: 418,
  },
  {
    id: 2,
    order: 2,
    name: 'ชมรมวิชาชีพการท่องเที่ยวและการโรงแรม',
    type: 'ชมรมวิชาชีพ',
    status: 'ไม่อนุญาตให้แก้ไข',
    advisor: 'อ.พรทิพย์ เจริญศิลป์',
    memberCount: 65,
  },
  {
    id: 3,
    order: 3,
    name: 'ชมรมวิชาชีพการจัดการธุรกิจค้าปลีก',
    type: 'ชมรมวิชาชีพ',
    status: 'ไม่อนุญาตให้แก้ไข',
    advisor: 'อ.ศุภชัย วัฒนากุล',
    memberCount: 48,
  },
  {
    id: 4,
    order: 4,
    name: 'ชมรมวิชาชีพช่างไฟฟ้าและไฟฟ้า',
    type: 'ชมรมวิชาชีพ',
    status: 'ไม่อนุญาตให้แก้ไข',
    advisor: 'อ.กิตติพงษ์ สว่างศรี',
    memberCount: 92,
  },
  {
    id: 5,
    order: 5,
    name: 'ชมรมวิชาชีพช่างกลโรงงานและเทคนิคการผลิต',
    type: 'ชมรมวิชาชีพ',
    status: 'ไม่อนุญาตให้แก้ไข',
    advisor: 'อ.สมหมาย มุ่งมั่น',
    memberCount: 84,
  },
  {
    id: 6,
    order: 6,
    name: 'ชมรมวิชาชีพช่างยนต์และยานยนต์ไฟฟ้า',
    type: 'ชมรมวิชาชีพ',
    status: 'ไม่อนุญาตให้แก้ไข',
    advisor: 'อ.ประสิทธิ์ ช่างดี',
    memberCount: 95,
  },
  {
    id: 7,
    order: 7,
    name: 'ชมรมวิชาชีพเมคคาทรอนิกส์และหุ่นยนต์',
    type: 'ชมรมวิชาชีพ',
    status: 'ไม่อนุญาตให้แก้ไข',
    advisor: 'อ.ธีรภัทร หุ่นยนต์ยนต์',
    memberCount: 34,
  },
];

// 17 Indicators template according to instructions
export const DEFAULT_INDICATORS: IndicatorItem[] = [
  // มาตรฐานที่ 1 (250 คะแนน)
  {
    id: '1.1',
    standardId: 1,
    code: '1.1',
    title: 'แผนงานและโครงการตามวัตถุประสงค์ อวท. และคำสั่งแต่งตั้ง (ผป.0-1, ผป.0-2, ผป.1-1, ผป.2, ผป.3)',
    description: 'มีแผนปฏิบัติการประจำปี คำสั่งแต่งตั้งคณะกรรมการ และการจัดสรรงบประมาณที่ถูกต้องตามระเบียบ สอศ.',
    maxScore: 50,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
    specialRequirement: 'ข้อกำหนดเอกสาร ผป. ที่ระบุในระบบ: ผป.0-1 (คำสั่ง/ประกาศแต่งตั้ง ไม่เกิน 5MB), ผป.0-2 (เอกสารการประชุม ไม่เกิน 5MB), ผป.1-1 (แผนปฏิบัติการ ไม่เกิน 5MB), ผป.2 (งบประมาณ ไม่เกิน 2MB), ผป.3 (การจัดสรรงบ ไม่เกิน 2MB) ไฟล์ PDF เท่านั้น',
  },
  {
    id: '1.2',
    standardId: 1,
    code: '1.2',
    title: 'การดำเนินงานกิจกรรมตามแผนปฏิบัติการพัฒนาสมาชิกด้านคุณธรรม จริยธรรม',
    description: 'จัดกิจกรรมพัฒนาสมาชิกตามแผนปฏิบัติการที่ได้รับอนุมัติอย่างครบถ้วนและต่อเนื่อง',
    maxScore: 50,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
  {
    id: '1.3',
    standardId: 1,
    code: '1.3',
    title: 'การส่งเสริมคุณธรรม จริยธรรม ค่านิยม และคุณลักษณะอันพึงประสงค์',
    description: 'โครงการและกิจกรรมส่งเสริมความซื่อสัตย์ กตัญญู ระเบียบวินัย และประชาธิปไตย',
    maxScore: 50,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
  {
    id: '1.4',
    standardId: 1,
    code: '1.4',
    title: 'การส่งเสริมการมีจิตสาธารณะ การอนุรักษ์สิ่งแวดล้อม และพลังงาน',
    description: 'กิจกรรมบำเพ็ญประโยชน์ รณรงค์อนุรักษ์สิ่งแวดล้อม ธนาคารขยะ และลดภาวะโลกร้อน',
    maxScore: 50,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
  {
    id: '1.5',
    standardId: 1,
    code: '1.5',
    title: 'การประเมินผลและการรายงานผลการพัฒนาสมาชิกด้านความดีและความสุข',
    description: 'มีเครื่องมือและสรุปรายงานผลการประเมินสมาชิกด้านคุณธรรม จริยธรรม และความพึงพอใจ',
    maxScore: 50,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },

  // มาตรฐานที่ 2 (250 คะแนน)
  {
    id: '2.1',
    standardId: 2,
    code: '2.1',
    title: 'การพัฒนาทักษะวิชาชีพและการแข่งขันทักษะวิชาชีพและทักษะพื้นฐาน',
    description: 'ส่งเสริมการแข่งขันทักษะวิชาชีพและทักษะพื้นฐานในระดับสถานศึกษา จังหวัด ภาค และชาติ',
    maxScore: 70,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
  {
    id: '2.2',
    standardId: 2,
    code: '2.2',
    title: 'การจัดกิจกรรมส่งเสริมวิชาการ วิชาชีพ และกิจกรรมลูกเสือวิสามัญ/นันทนาการ',
    description: 'อบรมพัฒนาสมรรถนะวิชาชีพ การเข้าค่ายลูกเสือวิสามัญ กีฬา และการพัฒนาบุคลิกภาพ',
    maxScore: 60,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
    sampleProjectName: 'โครงการ Day camp และเข้าค่ายลูกเสือ',
    sampleProjectClub: 'ชมรมช่างยนต์และยานยนต์ไฟฟ้า',
    sampleProjectBudget: 49760,
  },
  {
    id: '2.3',
    standardId: 2,
    code: '2.3',
    title: 'กิจกรรมเสริมสร้างภาวะผู้นำ ประชาธิปไตย และงานพระราชพิธี รัฐพิธี',
    description: 'การฝึกอบรมผู้นำ การประชุมวิชาการ และการเข้าร่วมงานรัฐพิธีสำคัญของชาติ',
    maxScore: 60,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
    sampleProjectName: 'โครงการค่าใช้จ่ายในงานพระราชพิธี รัฐพิธี',
    sampleProjectClub: 'ชมรมการท่องเที่ยวและการโรงแรม',
    sampleProjectBudget: 5000,
  },
  {
    id: '2.4',
    standardId: 2,
    code: '2.4',
    title: 'การประเมินผลและการรายงานผลสัมฤทธิ์ด้านคนเก่งและความสุข',
    description: 'รายงานผลสัมฤทธิ์ทางวิชาชีพ การได้รับวุฒิบัตร รางวัล และการมีงานทำของสมาชิก',
    maxScore: 60,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },

  // มาตรฐานที่ 3 (200 คะแนน)
  {
    id: '3.1',
    standardId: 3,
    code: '3.1',
    title: 'การจัดกิจกรรมส่งเสริมและทำนุบำรุงศาสนา ศิลปวัฒนธรรม และประเพณีท้องถิ่น',
    description: 'จัดกิจกรรมทางศาสนา งานวันสำคัญของสถาบัน และประเพณีวัฒนธรรมของจังหวัดระยอง',
    maxScore: 70,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
    sampleProjectName: 'โครงการไหว้และถวายตัวเป็นลูกสมเด็จพระเจ้าตากสินมหาราช',
    sampleProjectClub: 'ชมรมช่างกลโรงงานและเทคนิคการผลิต',
    sampleProjectBudget: 11735,
  },
  {
    id: '3.2',
    standardId: 3,
    code: '3.2',
    title: 'การบริการวิชาชีพ จิตอาสาพัฒนาชุมชน และการช่วยเหลือสังคม',
    description: 'ศูนย์ Fix it Center จิตอาสาพัฒนาชุมชน และบริการตรวจซ่อมเพื่อประชาชน',
    maxScore: 60,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
  {
    id: '3.3',
    standardId: 3,
    code: '3.3',
    title: 'การสร้างเครือข่ายความร่วมมือกับชุมชน สถาบัน และสถานประกอบการ',
    description: 'การลงนามความร่วมมือ (MOU) การทำงานร่วมกับภาคีเครือข่ายอุตสาหกรรมในพื้นที่ EEC',
    maxScore: 70,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },

  // มาตรฐานที่ 4 (150 คะแนน)
  {
    id: '4.1',
    standardId: 4,
    code: '4.1',
    title: 'การส่งเสริมการสร้างสรรค์สิ่งประดิษฐ์คนรุ่นใหม่ ผลงานวิจัย และนวัตกรรม',
    description: 'จัดประกวดสิ่งประดิษฐ์คนรุ่นใหม่ระดับสถานศึกษา และสนับสนุนงบประมาณพัฒนาต้นแบบ',
    maxScore: 75,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
  {
    id: '4.2',
    standardId: 4,
    code: '4.2',
    title: 'การนำนวัตกรรมและเทคโนโลยีไปใช้ประโยชน์ ถ่ายทอด และจดทะเบียนทรัพย์สินทางปัญญา',
    description: 'นำผลงานไปใช้งานจริงในชุมชน สถานประกอบการ หรือยื่นจดสิทธิบัตร/อนุสิทธิบัตร',
    maxScore: 75,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },

  // มาตรฐานที่ 5 (150 คะแนน)
  {
    id: '5.1',
    standardId: 5,
    code: '5.1',
    title: 'โครงสร้างการบริหารงาน คณะกรรมการ อวท. และระบบสารสนเทศข้อมูลองค์การ',
    description: 'มีแผนภูมิการบริหาร ทำเนียบคณะกรรมการ สำนักงาน อวท. และฐานข้อมูลสมาชิกที่เป็นปัจจุบัน',
    maxScore: 50,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
  {
    id: '5.2',
    standardId: 5,
    code: '5.2',
    title: 'การบริหารจัดการงบประมาณ การเงิน พัสดุ และบัญชี อวท.',
    description: 'มีระบบบัญชีรายรับ-รายจ่าย รายงานทางการเงิน และการตรวจสอบที่ถูกต้องโปร่งใส',
    maxScore: 50,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
  {
    id: '5.3',
    standardId: 5,
    code: '5.3',
    title: 'การติดตาม ตรวจสอบ และการประกันคุณภาพภายในของ อวท.',
    description: 'จัดทำรายงานการประเมินตนเอง (SAR) และมีคณะกรรมการประเมินระดับสถานศึกษา',
    maxScore: 50,
    selfScore: 0,
    evaluatorScore: 0,
    summary: '',
    driveLink: '',
    files: [],
    status: 'draft',
    evaluatorFeedback: '',
  },
];

// Rich sample dataset for training / demonstration (Ready for Gold Medal score 925/1000)
export const SAMPLE_POPULATED_INDICATORS: IndicatorItem[] = DEFAULT_INDICATORS.map((item) => {
  if (item.id === '1.1') {
    return {
      ...item,
      selfScore: 50,
      evaluatorScore: 48,
      status: 'approved',
      summary: 'สถานศึกษาได้จัดทำแผนปฏิบัติการประจำปี 2567-2568 ครบถ้วนตามแบบ ผป.0-1 ถึง ผป.3 โดยผ่านความเห็นชอบจากคณะกรรมการสถานศึกษาและประกาศใช้ตามระเบียบ สอศ.',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-TaksinRayong-Plan-1-1',
      evaluatorFeedback: 'เอกสาร ผป.0-1 ถึง ผป.3 มีความสมบูรณ์ ครบถ้วน ลายเซ็นอนุมัติถูกต้องตามระเบียบ',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-1', name: 'ผป.0-1_คำสั่งแต่งตั้งคณะกรรมการแผน.pdf', sizeBytes: 2450000, sizeFormatted: '2.34 MB', type: 'PDF', uploadDate: '2567-10-15' },
        { id: 'f-2', name: 'ผป.0-2_รายงานการประชุมจัดทำแผน.pdf', sizeBytes: 1820000, sizeFormatted: '1.74 MB', type: 'PDF', uploadDate: '2567-10-16' },
        { id: 'f-3', name: 'ผป.1-1_แผนปฏิบัติการประจำปี_2567.pdf', sizeBytes: 3120000, sizeFormatted: '2.98 MB', type: 'PDF', uploadDate: '2567-10-18' },
        { id: 'f-4', name: 'ผป.2_งบประมาณอนุมัติ.pdf', sizeBytes: 980000, sizeFormatted: '957 KB', type: 'PDF', uploadDate: '2567-10-20' },
        { id: 'f-5', name: 'ผป.3_การจัดสรรงบประมาณชมรม.pdf', sizeBytes: 850000, sizeFormatted: '830 KB', type: 'PDF', uploadDate: '2567-10-20' },
      ],
    };
  }

  if (item.id === '1.2') {
    return {
      ...item,
      selfScore: 50,
      evaluatorScore: 46,
      status: 'approved',
      summary: 'ดำเนินโครงการตามแผนปฏิบัติการครบทั้ง 5 ด้าน โดยมีสถิติการเข้าร่วมกิจกรรมของนักเรียนนักศึกษาเกินกว่าร้อยละ 90',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-TaksinRayong-Standard1-2',
      evaluatorFeedback: 'มีตารางบันทึกกิจกรรมและภาพถ่ายเชิงประจักษ์ชัดเจน',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-6', name: 'สรุปการดำเนินงานตามแผน_1-2.pdf', sizeBytes: 1540000, sizeFormatted: '1.47 MB', type: 'PDF', uploadDate: '2567-10-22' },
      ],
    };
  }

  if (item.id === '1.3') {
    return {
      ...item,
      selfScore: 50,
      evaluatorScore: 47,
      status: 'approved',
      summary: 'จัดกิจกรรมเสริมสร้างวินัย คุณธรรม และค่านิยม อวท. มีการคัดเลือกคนดีศรีตากสิน และพิธีมอบเข็มเกียรติยศ',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-TaksinRayong-Moral-1-3',
      evaluatorFeedback: 'กิจกรรมส่งเสริมวินัยมีความต่อเนื่องและเป็นรูปธรรม',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-7', name: 'รายงานกิจกรรมคนดีศรีตากสิน.pdf', sizeBytes: 2100000, sizeFormatted: '2.00 MB', type: 'PDF', uploadDate: '2567-10-25' },
      ],
    };
  }

  if (item.id === '1.4') {
    return {
      ...item,
      selfScore: 50,
      evaluatorScore: 45,
      status: 'approved',
      summary: 'ดำเนินโครงการส่งเสริมสนับสนุนการบริหารจัดการขยะ ธนาคารขยะรีไซเคิล และจิตอาสาพัฒนาชายหาดแม่รำพึง ระยอง',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-TaksinRayong-Green-1-4',
      evaluatorFeedback: 'โครงการขยะรีไซเคิลมีข้อมูลสถิติตัวเลขชัดเจน',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-8', name: 'รายงานโครงการบริหารจัดการขยะ.pdf', sizeBytes: 1800000, sizeFormatted: '1.72 MB', type: 'PDF', uploadDate: '2567-10-26' },
      ],
    };
  }

  if (item.id === '1.5') {
    return {
      ...item,
      selfScore: 50,
      evaluatorScore: 46,
      status: 'approved',
      summary: 'แบบประเมินผลสัมฤทธิ์และแบบสำรวจความพึงพอใจของสมาชิกต่อกิจกรรม อวท. ค่าเฉลี่ยความพึงพอใจอยู่ที่ 4.72 จาก 5.00',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-TaksinRayong-Report-1-5',
      evaluatorFeedback: 'การประเมินผลมีความน่าเชื่อถือทางสถิติ',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-9', name: 'สรุปผลการประเมินความสุขและความดี.xlsx', sizeBytes: 450000, sizeFormatted: '439 KB', type: 'XLSX', uploadDate: '2567-10-28' },
      ],
    };
  }

  if (item.id === '2.1') {
    return {
      ...item,
      selfScore: 70,
      evaluatorScore: 68,
      status: 'approved',
      summary: 'ส่งตัวแทนนักศึกษาเข้าร่วมการแข่งขันทักษะวิชาชีพยานยนต์ไฟฟ้าและแมคคาทรอนิกส์ ระดับภาคตะวันออก ได้รับรางวัลชนะเลิศเหรียญทอง',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-TaksinRayong-Skills-2-1',
      evaluatorFeedback: 'ผลงานการแข่งขันโดดเด่นมาก ได้เหรียญทองระดับภาค',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-10', name: 'เกียรติบัตรเหรียญทองทักษะวิชาชีพ.pdf', sizeBytes: 1200000, sizeFormatted: '1.14 MB', type: 'PDF', uploadDate: '2567-10-30' },
      ],
    };
  }

  if (item.id === '2.2') {
    return {
      ...item,
      selfScore: 60,
      evaluatorScore: 57,
      status: 'approved',
      summary: 'จัด "โครงการ Day camp และเข้าค่ายลูกเสือ" โดยชมรมวิชาชีพช่างยนต์และยานยนต์ไฟฟ้า งบอุดหนุน 49,760 บาท มีผู้เข้าร่วม 180 คน บรรลุวัตถุประสงค์ 100%',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-DayCamp-AutoClub-2-2',
      evaluatorFeedback: 'โครงการ Day camp มีเอกสารใบเสร็จ ค่าใช้จ่าย และภาพถ่ายครบถ้วน',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-11', name: 'รายงานผล_โครงการDayCamp_ลูกเสือ.pdf', sizeBytes: 2800000, sizeFormatted: '2.67 MB', type: 'PDF', uploadDate: '2567-11-01' },
      ],
    };
  }

  if (item.id === '2.3') {
    return {
      ...item,
      selfScore: 60,
      evaluatorScore: 56,
      status: 'approved',
      summary: 'จัด "โครงการค่าใช้จ่ายในงานพระราชพิธี รัฐพิธี" โดยชมรมวิชาชีพการท่องเที่ยวและการโรงแรม งบอุดหนุน 5,000 บาท เข้าร่วมพิธีวางพวงมาลาและพิธีสำคัญของจังหวัดระยอง',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-StateCeremony-2-3',
      evaluatorFeedback: 'การมีส่วนร่วมในงานพระราชพิธีและรัฐพิธีทำได้เรียบร้อย สมพระเกียรติ',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-12', name: 'สรุปงานพระราชพิธี_รัฐพิธี.pdf', sizeBytes: 1950000, sizeFormatted: '1.86 MB', type: 'PDF', uploadDate: '2567-11-02' },
      ],
    };
  }

  if (item.id === '2.4') {
    return {
      ...item,
      selfScore: 60,
      evaluatorScore: 55,
      status: 'approved',
      summary: 'สรุปผลสัมฤทธิ์ทางการเรียนและการผ่านเกณฑ์มาตรฐานฝีมือแรงงานแห่งชาติ สมาชิก อวท. มีอัตราการได้งานทำและศึกษาต่อร้อยละ 96.5',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-TaksinRayong-Success-2-4',
      evaluatorFeedback: 'อัตราการมีงานทำสูงมาก สอดคล้องกับความต้องการของ EEC',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-13', name: 'รายงานผลสัมฤทธิ์ด้านคนเก่ง.docx', sizeBytes: 890000, sizeFormatted: '869 KB', type: 'DOCX', uploadDate: '2567-11-03' },
      ],
    };
  }

  if (item.id === '3.1') {
    return {
      ...item,
      selfScore: 70,
      evaluatorScore: 66,
      status: 'approved',
      summary: 'จัด "โครงการไหว้และถวายตัวเป็นลูกสมเด็จพระเจ้าตากสินมหาราช" โดยชมรมวิชาชีพช่างกลโรงงานและเทคนิคการผลิต งบอุดหนุน 11,735 บาท ผู้ร่วมงาน 350 คน',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-KingTaksin-Ceremony-3-1',
      evaluatorFeedback: 'เป็นโครงการอัตลักษณ์ที่สำคัญมากของวิทยาลัย สืบสานพระเกียรติคุณสมเด็จพระเจ้าตากสิน',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-14', name: 'รายงานพิธีถวายตัวลูกพระเจ้าตากสิน.pdf', sizeBytes: 3100000, sizeFormatted: '2.96 MB', type: 'PDF', uploadDate: '2567-11-04' },
      ],
    };
  }

  if (item.id === '3.2') {
    return {
      ...item,
      selfScore: 60,
      evaluatorScore: 55,
      status: 'approved',
      summary: 'ออกหน่วยบริการศูนย์ Fix it Center จิตอาสาซ่อมบำรุงเครื่องใช้ไฟฟ้าและเปลี่ยนถ่ายน้ำมันเครื่องรถจักรยานยนต์ ณ เทศบาลตำบลมาบข่า',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-FixItCenter-3-2',
      evaluatorFeedback: 'บริการชุมชนได้รับคำชมเชยจากประชาชนเป็นอย่างมาก',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-15', name: 'สรุปผลศูนย์FixitCenterจิตอาสา.pdf', sizeBytes: 2400000, sizeFormatted: '2.29 MB', type: 'PDF', uploadDate: '2567-11-05' },
      ],
    };
  }

  if (item.id === '3.3') {
    return {
      ...item,
      selfScore: 70,
      evaluatorScore: 65,
      status: 'approved',
      summary: 'ลงนามความร่วมมือ MOU กับสถานประกอบการในนิคมอุตสาหกรรมมาบตาพุดและอีสเทิร์นซีบอร์ด จำนวน 18 แห่ง สนับสนุนการฝึกทักษะวิชาชีพ',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-MOU-Network-3-3',
      evaluatorFeedback: 'เครือข่ายภาคอุตสาหกรรมเข้มแข็ง เหมาะสมกับเขตเศรษฐกิจพิเศษ EEC',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-16', name: 'รวมสัญญาMOUความร่วมมือสถานประกอบการ.pdf', sizeBytes: 4200000, sizeFormatted: '4.01 MB', type: 'PDF', uploadDate: '2567-11-06' },
      ],
    };
  }

  if (item.id === '4.1') {
    return {
      ...item,
      selfScore: 75,
      evaluatorScore: 69,
      status: 'approved',
      summary: 'ผลงานสิ่งประดิษฐ์ "ระบบตรวจจับและแจ้งเตือนความร้อนแบตเตอรี่รถจักรยานยนต์ไฟฟ้าอัจฉริยะ" ได้รับรางวัลระดับจังหวัดและเข้าประกวดระดับภาค',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-Innovation-EV-4-1',
      evaluatorFeedback: 'นวัตกรรมมีความทันสมัย เข้ากับกระแสยานยนต์ไฟฟ้า (EV)',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-17', name: 'รายงานสิ่งประดิษฐ์EV_SafetySensor.pdf', sizeBytes: 3500000, sizeFormatted: '3.34 MB', type: 'PDF', uploadDate: '2567-11-07' },
      ],
    };
  }

  if (item.id === '4.2') {
    return {
      ...item,
      selfScore: 75,
      evaluatorScore: 68,
      status: 'approved',
      summary: 'ยื่นจดแจ้งลิขสิทธิ์และอนุสิทธิบัตรระบบควบคุมอัตโนมัติ พร้อมนำไปติดตั้งทดลองใช้งานจริงในห้องปฏิบัติการและวิสาหกิจชุมชน',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-Patent-Transfer-4-2',
      evaluatorFeedback: 'มีการนำผลงานไปประยุกต์ใช้ประโยชน์จริงในชุมชน',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-18', name: 'หลักฐานการยื่นจดทรัพย์สินทางปัญญา.pdf', sizeBytes: 1600000, sizeFormatted: '1.53 MB', type: 'PDF', uploadDate: '2567-11-08' },
      ],
    };
  }

  if (item.id === '5.1') {
    return {
      ...item,
      selfScore: 50,
      evaluatorScore: 47,
      status: 'approved',
      summary: 'จัดตั้งสำนักงาน อวท. มีโครงสร้างนายกและคณะกรรมการดำเนินงานอย่างเป็นรูปธรรม พร้อมระบบฐานข้อมูลสมาชิกออนไลน์ aft.taksin.ac.th',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-Office-Structure-5-1',
      evaluatorFeedback: 'สำนักงานมีความพร้อม มีป้ายนิเทศและฐานข้อมูลสารสนเทศครบถ้วน',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-19', name: 'ผังโครงสร้างและทะเบียนคณะกรรมการ.pdf', sizeBytes: 1100000, sizeFormatted: '1.05 MB', type: 'PDF', uploadDate: '2567-11-08' },
      ],
    };
  }

  if (item.id === '5.2') {
    return {
      ...item,
      selfScore: 50,
      evaluatorScore: 46,
      status: 'approved',
      summary: 'ระบบบัญชีรับ-จ่ายเงินอุดหนุน อวท. มีการตรวจเช็คใบเสร็จ เอกสารการเงิน และผ่านการตรวจสอบจากผู้ตรวจสอบภายในของสถานศึกษา',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-Financial-Audit-5-2',
      evaluatorFeedback: 'หลักฐานการเงินโปร่งใส ตรวจสอบย้อนกลับได้ทุกรายการ',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-20', name: 'รายงานการตรวจสอบบัญชีการเงิน_อวท.pdf', sizeBytes: 1750000, sizeFormatted: '1.67 MB', type: 'PDF', uploadDate: '2567-11-09' },
      ],
    };
  }

  if (item.id === '5.3') {
    return {
      ...item,
      selfScore: 50,
      evaluatorScore: 48,
      status: 'approved',
      summary: 'จัดทำเล่มรายงานการประเมินตนเอง (SAR) ประจำปีการศึกษา 2567 ครบ 5 มาตรฐาน 17 ตัวชี้วัด และเตรียมพร้อมรับการประเมินระดับจังหวัด',
      driveLink: 'https://drive.google.com/drive/folders/1AFT-TaksinRayong-SAR2567-5-3',
      evaluatorFeedback: 'เล่ม SAR จัดทำได้อย่างเป็นระบบ หลักฐานเชิงประจักษ์แน่นหนามาก',
      evaluatorDate: '10 พ.ย. 2567',
      files: [
        { id: 'f-21', name: 'เล่มSAR_ประเมินตนเอง_ฉบับสมบูรณ์.pdf', sizeBytes: 4800000, sizeFormatted: '4.58 MB', type: 'PDF', uploadDate: '2567-11-09' },
      ],
    };
  }

  return item;
});

export const EVALUATION_HISTORIES: EvaluationHistoryItem[] = [
  {
    academicYear: '2567',
    award: 'องค์การมาตรฐานดีเด่น ระดับเหรียญทอง (🥇 Gold Medal)',
    totalScore: 925,
    maxScore: 1000,
    passedStandards: 5,
    certificateNo: 'สอศ.อวท. รย. 048/2567',
    evalDate: '15 ธ.ค. 2567',
  },
  {
    academicYear: '2566',
    award: 'องค์การมาตรฐานดีเด่น ระดับเหรียญทอง (🥇 Gold Medal)',
    totalScore: 890,
    maxScore: 1000,
    passedStandards: 5,
    certificateNo: 'สอศ.อวท. รย. 035/2566',
    evalDate: '20 ธ.ค. 2566',
  },
  {
    academicYear: '2565',
    award: 'องค์การมาตรฐาน ระดับเหรียญเงิน (🥈 Silver Medal)',
    totalScore: 785,
    maxScore: 1000,
    passedStandards: 5,
    certificateNo: 'สอศ.อวท. รย. 019/2565',
    evalDate: '18 ธ.ค. 2565',
  },
];
