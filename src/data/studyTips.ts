export interface StudyTip {
  id: string;
  category: string;
  title: string;
  tip: string;
  actionHint: string;
}

export const STUDY_TIPS: StudyTip[] = [
  {
    id: 'tip-active-recall',
    category: 'Phương pháp học',
    title: 'Gợi nhớ chủ động (Active Recall)',
    tip: 'Thay vì đọc lại vở nhiều lần, hãy gấp sách lại và tự viết ra tất cả những gì bạn nhớ về định lí hoặc công thức vừa học, sau đó mới đối chiếu để lấp chỗ hổng.',
    actionHint: 'Áp dụng ngay: Tự làm 1–2 câu hỏi ở cuối mỗi bài học trong Tàng Kinh Các.',
  },
  {
    id: 'tip-feynman',
    category: 'Phương pháp học',
    title: 'Kĩ thuật Feynman',
    tip: 'Nếu bạn chưa thể giải thích một khái niệm bằng ngôn ngữ đơn giản cho một học sinh lớp dưới hiểu, nghĩa là bạn vẫn chưa nắm vững bản chất của nó.',
    actionHint: 'Thử tóm tắt lại định luật 2 Newton hoặc quy tắc phản ứng oxi hóa – khử trong 3 câu ngắn.',
  },
  {
    id: 'tip-pomodoro',
    category: 'Quản lí thời gian',
    title: 'Chu kì tập trung 25 / 5',
    tip: 'Học tập trung sâu trong 25 phút (tắt thông báo điện thoại), nghỉ ngơi hoàn toàn 5 phút để não bộ củng cố trí nhớ ngắn hạn trước khi sang phiên mới.',
    actionHint: 'Mỗi bài học Lớp 10 trên trang được thiết kế vừa trọn 1 phiên 25–35 phút.',
  },
  {
    id: 'tip-spaced-rep',
    category: 'Ghi nhớ lâu',
    title: 'Ôn tập ngắt quãng (1 – 3 – 7 – 21)',
    tip: 'Ôn lại kiến thức mới sau 1 ngày, 3 ngày, 7 ngày và 21 ngày giúp giảm mạnh đường cong quên lãng mà không cần nhồi nhét trước ngày thi.',
    actionHint: 'Lưu bài học quan trọng vào Góc học tập để tiện mở lại đúng chu kì ôn.',
  },
  {
    id: 'tip-toan-cosin',
    category: 'Toán học 10',
    title: 'Đổi chế độ máy tính sang Deg / Rad',
    tip: 'Khi giải hệ thức lượng trong tam giác cho góc theo độ (30°, 60°, 120°), luôn kiểm tra màn hình máy tính cầm tay đang ở chữ D (Degree) trước khi bấm sin, cos.',
    actionHint: 'Thử nghiệm công thức Định lí côsin trực tiếp ở mục Công thức.',
  },
  {
    id: 'tip-toan-menh-de',
    category: 'Toán học 10',
    title: 'Mẹo phủ định lượng từ ∀ và ∃',
    tip: 'Khi lập mệnh đề phủ định, đừng chỉ phủ định biểu thức phía sau mà quên đổi lượng từ: "với mọi" (∀) phải đổi thành "tồn tại" (∃) và ngược lại.',
    actionHint: 'Kiểm tra lại bảng ví dụ ở Bài 1. Mệnh đề.',
  },
  {
    id: 'tip-ly-si',
    category: 'Vật lí 10',
    title: 'Quy đổi về hệ đơn vị chuẩn SI trước khi tính',
    tip: 'Hầu hết sai sót khi tính gia tốc, động lượng hoặc công cơ học đến từ việc quên đổi km/h sang m/s (chia 3,6), gam sang kg, hoặc cm sang mét.',
    actionHint: 'Gạch chân mọi đơn vị trong đề bài trước khi viết công thức.',
  },
  {
    id: 'tip-ly-chieu-duong',
    category: 'Vật lí 10',
    title: 'Chọn chiều dương trục tọa độ rõ ràng',
    tip: 'Vận tốc, gia tốc, lực và động lượng đều là đại lượng vectơ. Hãy vẽ trục Ox chọn chiều dương trước khi chiếu phương trình để không nhầm dấu.',
    actionHint: 'Chú ý dấu của gia tốc trong chuyển động chậm dần đều: a luôn trái dấu v₀.',
  },
  {
    id: 'tip-hoa-enthalpy',
    category: 'Hóa học 10',
    title: 'Phân biệt công thức Enthalpy: Sau − Trước vs Trước − Sau',
    tip: 'Tính ΔrH° theo nhiệt tạo thành chuẩn (ΔfH°): lấy SẢN PHẨM trừ CHẤT ĐẦU. Tính theo năng lượng liên kết (Eb): lấy CHẤT ĐẦU trừ SẢN PHẨM.',
    actionHint: 'Nhớ kiểm tra hệ số cân bằng phương trình và ghi nhớ ΔfH° của đơn chất bền = 0.',
  },
  {
    id: 'tip-hoa-dong-vi',
    category: 'Hóa học 10',
    title: 'Đọc kĩ % số nguyên tử hay % khối lượng',
    tip: 'Công thức tính nguyên tử khối trung bình Ā sử dụng tỉ lệ phần trăm về SỐ NGUYÊN TỬ của các đồng vị bền, không phải phần trăm khối lượng.',
    actionHint: 'Kiểm tra lại công thức nguyên tử khối trung bình tại Thư viện công thức.',
  },
  {
    id: 'tip-van-dinh-huong',
    category: 'Ngữ văn 10',
    title: 'Đọc văn bản theo đặc trưng thể loại',
    tip: 'Với truyện kể: bám vào tình huống, điểm nhìn và nhân vật. Với thơ: chú ý vần nhịp, hình ảnh và mạch cảm xúc. Với nghị luận: tách rõ luận đề, luận điểm và lí lẽ.',
    actionHint: 'Luyện phân tích tình huống truyện qua Bài 1. Sức hấp dẫn của truyện kể.',
  },
  {
    id: 'tip-van-trich-dan',
    category: 'Ngữ văn 10',
    title: 'Lập sổ tay dẫn chứng ngắn',
    tip: 'Mỗi tác phẩm chỉ cần chắt lọc 3–4 câu thơ hoặc chi tiết đắt giá nhất kèm tên tác giả, hoàn cảnh sáng tác để dùng chính xác khi viết đoạn văn nghị luận.',
    actionHint: 'Ghi chú ngay các dẫn chứng tâm đắc vào Sổ ghi chú cá nhân.',
  },
  {
    id: 'tip-anh-context',
    category: 'Tiếng Anh 10',
    title: 'Học từ vựng theo cụm từ (Collocations)',
    tip: 'Thay vì học từ đơn lẻ, hãy học cả cụm đi kèm như "do the laundry", "put out the rubbish", "reduce carbon footprint" để viết và nói tự nhiên hơn.',
    actionHint: 'Mở Unit 1 & Unit 2 để xem bộ cụm từ trọng tâm Global Success.',
  },
  {
    id: 'tip-anh-passive',
    category: 'Tiếng Anh 10',
    title: 'Kiểm tra 2 bước cho câu bị động',
    tip: 'Khi chuyển sang Passive Voice: Bước 1 xác định đúng thì của động từ gốc để chia "be"; Bước 2 đưa động từ chính về dạng V3/ed (quá khứ phân từ).',
    actionHint: 'Luyện chuyển đổi nhanh ở phần tự kiểm tra Unit 2.',
  },
];
