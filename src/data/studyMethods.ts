import { SubjectSlug } from '../types/curriculum';

export interface StudyMethod {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  steps: string[];
  bestFor: string;
}

export interface SubjectStrategy {
  slug: SubjectSlug;
  subjectName: string;
  coreMindset: string;
  weeklyRoutine: string[];
  avoidPitfalls: string[];
}

export const STUDY_METHODS: StudyMethod[] = [
  {
    id: 'method-active-recall',
    title: 'Active Recall – Gợi nhớ chủ động',
    subtitle: 'Kiểm tra não bộ thay vì đọc thụ động',
    summary:
      'Đọc đi đọc lại sách giáo khoa tạo ảo giác "đã hiểu". Gợi nhớ chủ động ép não tự truy xuất định nghĩa, công thức và cách chứng minh từ tờ giấy trắng.',
    steps: [
      'Đọc xong 1 mục nhỏ (khoảng 10–15 phút), gấp sách lại.',
      'Tự viết ra ý chính, công thức gốc và các công thức suy ra.',
      'Mở sách đối chiếu; khoanh tròn phần bỏ sót hoặc viết sai để ôn kĩ hơn.',
    ],
    bestFor: 'Định lí Toán, công thức Vật lí – Hóa học, cấu trúc ngữ pháp Tiếng Anh',
  },
  {
    id: 'method-spaced-repetition',
    title: 'Spaced Repetition – Ôn tập ngắt quãng',
    subtitle: 'Chống đường cong quên lãng theo chu kì 1–3–7–21',
    summary:
      'Thay vì học dồn 3 tiếng trước ngày kiểm tra, hãy chia thành các lần ôn ngắn 15 phút đúng vào thời điểm kiến thức sắp bị quên.',
    steps: [
      'Ngày 1: Học bài mới và làm 2–3 ví dụ cơ bản.',
      'Ngày 3: Xem lại phần Trọng tâm kiến thức và giải lại 1 bài từng làm sai.',
      'Ngày 7 & Ngày 21: Trộn bài giữa các chương để luyện phản xạ nhận diện dạng toán.',
    ],
    bestFor: 'Từ vựng Tiếng Anh 10, dẫn chứng Ngữ văn, bảng tuần hoàn Hóa học',
  },
  {
    id: 'method-feynman',
    title: 'Kĩ thuật Feynman – Giảng lại bằng lời đơn giản',
    subtitle: 'Hiểu bản chất thay vì học vẹt',
    summary:
      'Nếu bạn giải thích một định luật hoặc khái niệm bằng ngôn ngữ đời thường mà người khác vẫn hiểu được, bạn đã thực sự làm chủ kiến thức đó.',
    steps: [
      'Chọn một khái niệm (ví dụ: Độ dịch chuyển vs Quãng đường, hay Enthalpy).',
      'Thử diễn đạt lại bằng 3–4 câu đơn giản nhất, tránh dùng từ ngữ mơ hồ.',
      'Bất kì chỗ nào bị khựng lại, quay về SGK KNTT đọc lại đúng đoạn đó.',
    ],
    bestFor: 'Bản chất Vật lí, phản ứng oxi hóa – khử, phân tích tác phẩm văn học',
  },
  {
    id: 'method-pomodoro',
    title: 'Pomodoro 25/5 & Học sâu không xao nhãng',
    subtitle: 'Quản lí năng lượng thay vì đếm số giờ ngồi bàn',
    summary:
      'Một phiên 25 phút tập trung tuyệt đối có giá trị gấp đôi 1 tiếng vừa làm bài vừa kiểm tra tin nhắn.',
    steps: [
      'Đặt mục tiêu cụ thể trước khi bấm giờ (vd: "Hoàn thành Bài 6 Hệ thức lượng").',
      'Tập trung 25 phút không chuyển tab mạng xã hội.',
      'Nghỉ 5 phút đứng dậy vươn vai, uống nước rồi mới vào phiên tiếp theo.',
    ],
    bestFor: 'Ôn thi giữa kì, học kì và giải đề tổng hợp cuối tuần',
  },
];

export const SUBJECT_STRATEGIES: SubjectStrategy[] = [
  {
    slug: 'toan',
    subjectName: 'Toán học 10',
    coreMindset:
      'Nắm chắc định nghĩa gốc và tự biến đổi ra công thức suy ra để không bị lúng túng khi đề bài hỏi ngược.',
    weeklyRoutine: [
      'Vẽ hình hoặc phác thảo đồ thị (Parabol, vectơ, miền nghiệm) trước khi đặt bút tính.',
      'Mỗi khi học một định lí mới (như Côsin, Sin, Heron), tự nhẩm lại 2–3 hệ quả suy ra.',
      'Ghi lại một cuốn "Sổ lỗi sai" cho những lần bấm nhầm Deg/Rad hoặc quên điều kiện.',
    ],
    avoidPitfalls: [
      'Học thuộc lòng công thức mà không kiểm tra điều kiện áp dụng (như a² + b² > 0, tam giác thỏa bất đẳng thức cạnh).',
      'Bỏ qua bước thử lại nghiệm vào phương trình gốc đối với phương trình chứa căn.',
    ],
  },
  {
    slug: 'vat-li',
    subjectName: 'Vật lí 10',
    coreMindset:
      'Mọi bài toán cơ học đều bắt đầu từ: chọn hệ quy chiếu, vẽ các vectơ lực/vận tốc và quy đổi chuẩn đơn vị SI.',
    weeklyRoutine: [
      'Đọc đề và gạch chân các đại lượng kèm đơn vị (đổi ngay km/h → m/s, g → kg, cm → m).',
      'Vẽ trục tọa độ Ox chỉ rõ chiều dương trước khi viết phương trình chuyển động hoặc động lượng.',
      'Tập suy luận thứ nguyên để tự kiểm tra kết quả tính toán có hợp lí về mặt vật lí không.',
    ],
    avoidPitfalls: [
      'Nhầm lẫn quãng đường s với độ dịch chuyển d khi vật quay đầu.',
      'Cộng đại số các đại lượng vectơ (lực, động lượng) mà quên xét hướng.',
    ],
  },
  {
    slug: 'hoa-hoc',
    subjectName: 'Hóa học 10',
    coreMindset:
      'Hiểu quy luật cấu tạo nguyên tử và bảng tuần hoàn sẽ giúp suy ra tính chất thay vì học thuộc từng phản ứng rời rạc.',
    weeklyRoutine: [
      'Viết thành thạo cấu hình electron của 20 nguyên tố đầu và xác định vị trí chu kì/nhóm.',
      'Luyện cân bằng phản ứng oxi hóa – khử theo đúng 4 bước thăng bằng electron.',
      'Phân biệt thật rõ chiều trừ của 2 công thức Enthalpy: ΔfH° (Sau − Trước) và Eb (Trước − Sau).',
    ],
    avoidPitfalls: [
      'Quên nhân hệ số cân bằng phương trình khi tính biến thiên enthalpy.',
      'Nhầm phần trăm số nguyên tử với phần trăm khối lượng trong bài toán đồng vị.',
    ],
  },
  {
    slug: 'ngu-van',
    subjectName: 'Ngữ văn 10',
    coreMindset:
      'Đọc hiểu theo đặc trưng thể loại (Truyện, Thơ, Sử thi, Nghị luận) kết hợp lập dàn ý trước khi viết.',
    weeklyRoutine: [
      'Tóm tắt văn bản trong 5 câu ngắn để nắm mạch sự kiện hoặc mạch cảm xúc.',
      'Gạch chân 3–4 chi tiết nghệ thuật đắt giá nhất của mỗi tác phẩm kèm ý nghĩa tư tưởng.',
      'Luyện viết đoạn văn nghị luận 150–200 chữ theo cấu trúc Diễn dịch hoặc Tổng – Phân – Hợp.',
    ],
    avoidPitfalls: [
      'Kể lại cốt truyện dài dòng thay vì phân tích giá trị nghệ thuật và thông điệp.',
      'Phân tích thơ nhưng quên bám vào từ ngữ, nhịp điệu và hình ảnh cụ thể trong văn bản.',
    ],
  },
  {
    slug: 'tieng-anh',
    subjectName: 'Tiếng Anh 10 (Global Success)',
    coreMindset:
      'Học từ vựng theo cụm từ (collocations) và ngữ cảnh từng Unit, kết hợp luyện nghe đều 15 phút mỗi ngày.',
    weeklyRoutine: [
      'Mỗi Unit chọn 10–12 cụm từ trọng tâm và tự đặt 1 câu ví dụ gắn với đời sống của mình.',
      'So sánh cặp thì hay nhầm (Present Simple vs Continuous, Past Simple vs Continuous, Will vs Be going to).',
      'Nghe lại audio bài đọc trên Hoclieu.vn và đọc nhại theo (Shadowing) để chuẩn phát âm & trọng âm.',
    ],
    avoidPitfalls: [
      'Học từ đơn lẻ không biết giới từ hoặc động từ đi kèm.',
      'Chia sai dạng "be" khi chuyển câu bị động (Passive Voice) ở các thì khác nhau.',
    ],
  },
];
