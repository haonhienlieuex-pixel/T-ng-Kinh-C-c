import { Subject } from '../types/curriculum';

export const SUBJECTS: Subject[] = [
  {
    id: 'toan-10',
    gradeId: 'grade-10',
    slug: 'toan',
    name: 'Toán học',
    englishName: 'Mathematics',
    description:
      'Mệnh đề, tập hợp, hệ thức lượng trong tam giác, vectơ, hàm số bậc hai, tọa độ phẳng và đại số tổ hợp.',
    textbookTitle: 'SGK Toán 10 – Kết nối tri thức với cuộc sống',
    volumeNote: 'Tập 1 (Chương I–V) & Tập 2 (Chương VI–IX)',
    iconName: 'sigma',
    featuredTopics: ['Mệnh đề & Tập hợp', 'Hệ thức lượng', 'Vectơ', 'Tam thức bậc hai'],
  },
  {
    id: 'vat-li-10',
    gradeId: 'grade-10',
    slug: 'vat-li',
    name: 'Vật lí',
    englishName: 'Physics',
    description:
      'Sai số phép đo, động học chuyển động, ba định luật Newton, công và cơ năng, động lượng, chuyển động tròn và biến dạng vật rắn.',
    textbookTitle: 'SGK Vật lí 10 – Kết nối tri thức với cuộc sống',
    volumeNote: '7 Chương (34 bài học)',
    iconName: 'atom',
    featuredTopics: ['Động học', 'Định luật Newton', 'Bảo toàn cơ năng', 'Động lượng'],
  },
  {
    id: 'hoa-hoc-10',
    gradeId: 'grade-10',
    slug: 'hoa-hoc',
    name: 'Hóa học',
    englishName: 'Chemistry',
    description:
      'Cấu tạo nguyên tử, bảng tuần hoàn, liên kết hóa học, phản ứng oxi hóa – khử, enthalpy, tốc độ phản ứng và nhóm halogen.',
    textbookTitle: 'SGK Hóa học 10 – Kết nối tri thức với cuộc sống',
    volumeNote: '7 Chương (23 bài học)',
    iconName: 'flask',
    featuredTopics: ['Cấu tạo nguyên tử', 'Bảng tuần hoàn', 'Liên kết hóa học', 'Enthalpy'],
  },
  {
    id: 'ngu-van-10',
    gradeId: 'grade-10',
    slug: 'ngu-van',
    name: 'Ngữ văn',
    englishName: 'Literature',
    description:
      'Truyện kể, thơ ca, văn nghị luận, sử thi, sân khấu dân gian, tác gia Nguyễn Trãi và kỹ năng viết văn bản nghị luận.',
    textbookTitle: 'SGK Ngữ văn 10 – Kết nối tri thức với cuộc sống',
    volumeNote: 'Tập 1 (Bài 1–5) & Tập 2 (Bài 6–9)',
    iconName: 'feather',
    featuredTopics: ['Truyện kể', 'Thơ Đường & Thơ mới', 'Sử thi', 'Tác gia Nguyễn Trãi'],
  },
  {
    id: 'tieng-anh-10',
    gradeId: 'grade-10',
    slug: 'tieng-anh',
    name: 'Tiếng Anh',
    englishName: 'English – Global Success',
    description:
      'Ngữ pháp trọng tâm và từ vựng theo 10 chủ đề đời sống, môi trường, âm nhạc, phát minh, bình đẳng và du lịch sinh thái.',
    textbookTitle: 'SGK Tiếng Anh 10 Global Success – Kết nối tri thức',
    volumeNote: 'Unit 1 – Unit 10 & Review 1–4',
    iconName: 'languages',
    featuredTopics: [
      'Present Simple vs Continuous',
      'Passive Voice',
      'Relative Clauses',
      'Reported Speech',
    ],
  },
];
