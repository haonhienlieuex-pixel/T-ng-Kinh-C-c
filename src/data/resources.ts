import { Resource } from '../types/curriculum';

export const RESOURCES: Resource[] = [
  {
    id: 'res-hanhtrangso',
    title: 'Hành trang số – NXB Giáo dục Việt Nam',
    description:
      'Kho sách giáo khoa điện tử chính thức bộ Kết nối tri thức với cuộc sống (đọc trực tuyến đầy đủ Toán, Vật lí, Hóa học, Ngữ văn, Tiếng Anh 10).',
    category: 'tai-lieu-tham-khao',
    subjects: ['all'],
    url: 'https://hanhtrangso.nxbgd.vn/',
    provider: 'NXB Giáo dục Việt Nam',
    isFree: true,
  },
  {
    id: 'res-hoclieu',
    title: 'Học liệu số Global Success (Hoclieu.vn)',
    description:
      'Kho tàng học liệu tương tác, audio luyện nghe chuẩn bản ngữ và đề kiểm tra trắc nghiệm bám sát SGK Kết nối tri thức.',
    category: 'de-luyen-tap',
    subjects: ['tieng-anh', 'toan', 'ngu-van'],
    url: 'https://hoclieu.vn/',
    provider: 'HEID / NXBGDVN',
    isFree: true,
  },
  {
    id: 'res-khan-academy',
    title: 'Khan Academy (Bản Tiếng Việt)',
    description:
      'Kho bài giảng video và bài tập tương tác miễn phí về lượng giác, đại số tổ hợp, xác suất, động học và nhiệt động lực học.',
    category: 'website-mien-phi',
    subjects: ['toan', 'vat-li', 'hoa-hoc'],
    url: 'https://vi.khanacademy.org/',
    provider: 'Khan Academy',
    isFree: true,
  },
  {
    id: 'res-geogebra',
    title: 'GeoGebra Graphing & Geometry',
    description:
      'Công cụ vẽ đồ thị hàm số bậc hai, biểu diễn vectơ, miền nghiệm bất phương trình và đường conic trực quan trong mặt phẳng Oxy.',
    category: 'cong-cu-hoc-tap',
    subjects: ['toan'],
    url: 'https://www.geogebra.org/',
    provider: 'GeoGebra',
    isFree: true,
  },
  {
    id: 'res-desmos',
    title: 'Desmos Graphing Calculator',
    description:
      'Máy tính đồ thị trực tuyến mượt mà giúp kiểm tra nghiệm phương trình, parabol y = ax² + bx + c và hệ bất phương trình bậc nhất hai ẩn.',
    category: 'cong-cu-hoc-tap',
    subjects: ['toan'],
    url: 'https://www.desmos.com/calculator',
    provider: 'Desmos',
    isFree: true,
  },
  {
    id: 'res-phet',
    title: 'PhET Interactive Simulations',
    description:
      'Phòng thí nghiệm mô phỏng tương tác miễn phí từ Đại học Colorado cho cơ học, định luật Newton, bảo toàn năng lượng và cấu tạo nguyên tử.',
    category: 'website-mien-phi',
    subjects: ['vat-li', 'hoa-hoc'],
    url: 'https://phet.colorado.edu/vi/',
    provider: 'University of Colorado Boulder',
    isFree: true,
  },
  {
    id: 'res-ptable',
    title: 'Ptable – Bảng tuần hoàn tương tác',
    description:
      'Tra cứu chi tiết cấu hình electron, độ âm điện, bán kính nguyên tử, đồng vị bền và trạng thái oxi hóa của tất cả nguyên tố.',
    category: 'cong-cu-hoc-tap',
    subjects: ['hoa-hoc'],
    url: 'https://ptable.com/?lang=vi',
    provider: 'Ptable',
    isFree: true,
  },
  {
    id: 'res-cambridge-dict',
    title: 'Cambridge Learner’s Dictionary',
    description:
      'Từ điển Anh–Anh chuẩn mực giúp tra cứu phát âm IPA Anh/Mỹ, loại từ, collocations và ví dụ ngữ cảnh cho Tiếng Anh 10 Global Success.',
    category: 'nguon-huu-ich',
    subjects: ['tieng-anh'],
    url: 'https://dictionary.cambridge.org/',
    provider: 'Cambridge University Press',
    isFree: true,
  },
  {
    id: 'res-oxford-dict',
    title: 'Oxford Learner’s Dictionaries (Danh sách Oxford 3000)',
    description:
      'Kho từ vựng cốt lõi Oxford 3000 phân theo cấp độ CEFR kèm audio phát âm và ngữ pháp trọng tâm dành cho học sinh THPT.',
    category: 'nguon-huu-ich',
    subjects: ['tieng-anh'],
    url: 'https://www.oxfordlearnersdictionaries.com/',
    provider: 'Oxford University Press',
    isFree: true,
  },
  {
    id: 'res-thuvien-van',
    title: 'Thi Viện – Kho tàng văn học & thơ ca',
    description:
      'Kho tàng nguyên tác thơ Đường, Quốc âm thi tập Nguyễn Trãi, thơ mới và tiểu sử tác gia phục vụ đối chiếu văn bản Ngữ văn 10.',
    category: 'tai-lieu-tham-khao',
    subjects: ['ngu-van'],
    url: 'https://www.thivien.net/',
    provider: 'Thi Viện',
    isFree: true,
  },
  {
    id: 'res-voer',
    title: 'VOER – Tài nguyên Giáo dục Mở Việt Nam',
    description:
      'Kho học liệu mở tiếng Việt tổng hợp chuyên đề Toán, Lý, Hóa, Văn và phương pháp nghiên cứu dành cho học sinh và giáo viên.',
    category: 'tai-lieu-tham-khao',
    subjects: ['all'],
    url: 'https://voer.edu.vn/',
    provider: 'Vietnam Open Educational Resources',
    isFree: true,
  },
  {
    id: 'res-wolfram',
    title: 'Wolfram|Alpha – Đối chiếu phép tính & phương trình',
    description:
      'Công cụ kiểm tra bước giải toán đại số, lượng giác, cân bằng phương trình hóa học và tính toán hằng số vật lí.',
    category: 'cong-cu-hoc-tap',
    subjects: ['toan', 'vat-li', 'hoa-hoc'],
    url: 'https://www.wolframalpha.com/',
    provider: 'Wolfram Research',
    isFree: true,
  },
];
