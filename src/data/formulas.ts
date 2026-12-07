import { Formula } from '../types/curriculum';

export const FORMULAS: Formula[] = [
  // TOÁN 10
  {
    id: 'f-toan-cosin',
    gradeId: 'grade-10',
    subjectSlug: 'toan',
    chapterId: 'toan10-c3',
    topic: 'Hệ thức lượng trong tam giác',
    name: 'Định lí côsin trong tam giác',
    latex: 'a^2 = b^2 + c^2 - 2bc\\cos A',
    plainText: 'a^2 = b^2 + c^2 - 2*b*c*cos(A)',
    variables: [
      { symbol: 'a, b, c', meaning: 'Độ dài ba cạnh đối diện các góc A, B, C của tam giác' },
      { symbol: 'A', meaning: 'Góc xen giữa hai cạnh b và c (đối diện cạnh a)', unit: 'độ (°)' },
    ],
    conditions: 'Áp dụng cho mọi tam giác ABC bất kì trong mặt phẳng Euclid.',
    units: 'Đơn vị độ dài đồng nhất cho a, b, c.',
    derivedFormulas: [
      {
        label: 'Tìm góc khi biết ba cạnh (Hệ quả định lí côsin)',
        latex: '\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}',
        note: 'Tương tự cho cos B và cos C; nếu tử số âm thì góc tù.',
      },
      {
        label: 'Tính độ dài cạnh trực tiếp',
        latex: 'a = \\sqrt{b^2 + c^2 - 2bc\\cos A}',
      },
      {
        label: 'Độ dài đường trung tuyến xuất phát từ đỉnh A',
        latex: 'm_a^2 = \\frac{2(b^2 + c^2) - a^2}{4}',
        note: 'Suy ra từ định lí côsin áp dụng cho hai tam giác kề nhau.',
      },
    ],
    workedExample: {
      problem: 'Cho tam giác ABC có b = 8, c = 5, góc A = 60°. Tính cạnh a.',
      solution: 'a² = 8² + 5² − 2·8·5·cos 60° = 64 + 25 − 80·(1/2) = 49 ⇒ a = 7.',
    },
    commonMistakes: [
      'Quên dấu trừ ở số hạng −2bc·cos A hoặc nhầm sang dấu cộng.',
      'Dùng sai góc xen giữa: phải là góc A xen giữa hai cạnh b và c.',
      'Quên chuyển máy tính cầm tay về chế độ độ (Deg) khi góc cho bằng độ.',
    ],
    relatedFormulaIds: ['f-toan-sin', 'f-toan-heron'],
    status: 'verified-textbook',
    supplementaryNote: 'Khi A = 90°, cos 90° = 0 nên định lí côsin trở thành định lí Pythagoras.',
    references: [
      {
        id: 'ref-toan10-b6',
        title: 'SGK Toán 10 Tập 1 – Bài 6: Hệ thức lượng trong tam giác',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-toan-sin',
    gradeId: 'grade-10',
    subjectSlug: 'toan',
    chapterId: 'toan10-c3',
    topic: 'Hệ thức lượng trong tam giác',
    name: 'Định lí sin trong tam giác',
    latex: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
    plainText: 'a / sin(A) = b / sin(B) = c / sin(C) = 2R',
    variables: [
      { symbol: 'a, b, c', meaning: 'Độ dài ba cạnh tam giác ABC' },
      { symbol: 'A, B, C', meaning: 'Ba góc trong của tam giác', unit: 'độ (°)' },
      { symbol: 'R', meaning: 'Bán kính đường tròn ngoại tiếp tam giác ABC' },
    ],
    conditions: 'Áp dụng cho mọi tam giác ABC (0° < A, B, C < 180°).',
    units: 'Đơn vị độ dài đồng nhất cho a, b, c và R.',
    derivedFormulas: [
      {
        label: 'Tính cạnh theo bán kính ngoại tiếp R',
        latex: 'a = 2R\\sin A; \\quad b = 2R\\sin B; \\quad c = 2R\\sin C',
      },
      {
        label: 'Tính sin của góc theo cạnh và bán kính R',
        latex: '\\sin A = \\frac{a}{2R}; \\quad R = \\frac{a}{2\\sin A}',
      },
      {
        label: 'Tỉ lệ cạnh theo sin góc đối diện',
        latex: '\\frac{a}{b} = \\frac{\\sin A}{\\sin B}',
      },
    ],
    workedExample: {
      problem: 'Tam giác ABC có a = 10, góc A = 30°. Tính bán kính R đường tròn ngoại tiếp.',
      solution: '2R = a / sin A = 10 / sin 30° = 10 / 0.5 = 20 ⇒ R = 10.',
    },
    commonMistakes: [
      'Nhầm vế phải là R thay vì 2R (đường kính đường tròn ngoại tiếp).',
      'Khi tìm góc từ sin B, bỏ sót trường hợp góc tù 180° − α nếu đề bài cho phép tam giác tù.',
    ],
    relatedFormulaIds: ['f-toan-cosin', 'f-toan-heron'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-toan10-b6-sin',
        title: 'SGK Toán 10 Tập 1 – Bài 6: Hệ thức lượng trong tam giác',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-toan-heron',
    gradeId: 'grade-10',
    subjectSlug: 'toan',
    chapterId: 'toan10-c3',
    topic: 'Diện tích tam giác',
    name: 'Công thức Heron tính diện tích tam giác',
    latex: 'S = \\sqrt{p(p-a)(p-b)(p-c)}, \\quad p = \\frac{a+b+c}{2}',
    plainText: 'S = sqrt(p*(p-a)*(p-b)*(p-c)), với p = (a+b+c)/2',
    variables: [
      { symbol: 'S', meaning: 'Diện tích tam giác ABC' },
      { symbol: 'p', meaning: 'Nửa chu vi tam giác' },
      { symbol: 'a, b, c', meaning: 'Độ dài ba cạnh tam giác' },
    ],
    conditions:
      'a, b, c thỏa mãn bất đẳng thức tam giác (tổng hai cạnh bất kì lớn hơn cạnh còn lại).',
    units: 'S tính theo đơn vị diện tích tương ứng bình phương đơn vị độ dài.',
    derivedFormulas: [
      {
        label: 'Bán kính đường tròn nội tiếp r',
        latex: 'r = \\frac{S}{p} = \\sqrt{\\frac{(p-a)(p-b)(p-c)}{p}}',
      },
      {
        label: 'Độ dài đường cao hạ từ đỉnh A',
        latex: 'h_a = \\frac{2S}{a} = \\frac{2\\sqrt{p(p-a)(p-b)(p-c)}}{a}',
      },
      {
        label: 'Các công thức diện tích liên kết với R và góc',
        latex: 'S = \\frac{1}{2}bc\\sin A = \\frac{abc}{4R} = p\\cdot r',
      },
    ],
    workedExample: {
      problem: 'Tính diện tích tam giác có ba cạnh 5, 6, 7.',
      solution: 'p = (5 + 6 + 7)/2 = 9. S = √[9(9−5)(9−6)(9−7)] = √(9·4·3·2) = 6√6.',
    },
    commonMistakes: [
      'Thay nhầm chu vi 2p vào vị trí nửa chu vi p.',
      'Quên lấy căn bậc hai sau khi tính tích p(p−a)(p−b)(p−c).',
    ],
    relatedFormulaIds: ['f-toan-cosin', 'f-toan-sin'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-toan10-b6-heron',
        title: 'SGK Toán 10 Tập 1 – Bài 6: Hệ thức lượng trong tam giác',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-toan-tich-vo-huong',
    gradeId: 'grade-10',
    subjectSlug: 'toan',
    chapterId: 'toan10-c4',
    topic: 'Vectơ và Tọa độ',
    name: 'Tích vô hướng của hai vectơ',
    latex: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}|\\cdot|\\vec{b}|\\cos(\\vec{a}, \\vec{b}) = x_1x_2 + y_1y_2',
    plainText: 'a · b = |a|*|b|*cos(a, b) = x1*x2 + y1*y2',
    variables: [
      { symbol: '\\vec{a} = (x_1; y_1)', meaning: 'Tọa độ vectơ thứ nhất trong hệ Oxy' },
      { symbol: '\\vec{b} = (x_2; y_2)', meaning: 'Tọa độ vectơ thứ hai trong hệ Oxy' },
      { symbol: '(\\vec{a}, \\vec{b})', meaning: 'Góc giữa hai vectơ, từ 0° đến 180°', unit: 'độ (°)' },
    ],
    conditions:
      'Định nghĩa góc yêu cầu hai vectơ khác vectơ-không; nếu có một vectơ bằng 0 thì tích vô hướng bằng 0.',
    units: 'Đại lượng vô hướng (số thực).',
    derivedFormulas: [
      {
        label: 'Tính côsin góc giữa hai vectơ qua tọa độ',
        latex: '\\cos(\\vec{a}, \\vec{b}) = \\frac{x_1x_2 + y_1y_2}{\\sqrt{x_1^2 + y_1^2}\\cdot\\sqrt{x_2^2 + y_2^2}}',
      },
      {
        label: 'Điều kiện hai vectơ vuông góc',
        latex: '\\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0 \\iff x_1x_2 + y_1y_2 = 0',
      },
      {
        label: 'Bình phương vô hướng và độ dài vectơ',
        latex: '\\vec{a}^2 = |\\vec{a}|^2 \\implies |\\vec{a}| = \\sqrt{x_1^2 + y_1^2}',
      },
    ],
    workedExample: {
      problem: 'Cho u = (2; −1) và v = (3; 6). Kiểm tra hai vectơ có vuông góc không.',
      solution: 'u · v = 2·3 + (−1)·6 = 6 − 6 = 0 ⇒ u ⊥ v.',
    },
    commonMistakes: [
      'Nhầm tích vô hướng là một vectơ (kết quả thực tế là một số thực).',
      'Khi tính góc giữa hai đường thẳng, quên lấy trị tuyệt đối của tích vô hướng hai vectơ pháp tuyến.',
    ],
    relatedFormulaIds: ['f-toan-khoang-cach-dt', 'f-ly-cong'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-toan10-b11',
        title: 'SGK Toán 10 Tập 1 – Bài 11: Tích vô hướng của hai vectơ',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-toan-ham-bac-hai',
    gradeId: 'grade-10',
    subjectSlug: 'toan',
    chapterId: 'toan10-c6',
    topic: 'Hàm số bậc hai & Đồ thị',
    name: 'Đỉnh và trục đối xứng của Parabol',
    latex: 'y = ax^2 + bx + c \\;(a \\neq 0), \\quad I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)',
    plainText: 'y = a*x^2 + b*x + c; Đỉnh I(-b/(2a); -Delta/(4a))',
    variables: [
      { symbol: 'a, b, c', meaning: 'Các hệ số thực với a ≠ 0' },
      { symbol: '\\Delta = b^2 - 4ac', meaning: 'Biệt thức của tam thức bậc hai' },
      { symbol: 'I(x_I; y_I)', meaning: 'Tọa độ đỉnh của parabol' },
    ],
    conditions: 'Áp dụng cho mọi hàm số bậc hai với a ≠ 0 trên tập xác định ℝ.',
    units: 'Tọa độ trên mặt phẳng Oxy.',
    derivedFormulas: [
      {
        label: 'Phương trình trục đối xứng',
        latex: 'x = -\\frac{b}{2a}',
      },
      {
        label: 'Giá trị cực trị (Min khi a > 0, Max khi a < 0)',
        latex: 'y_{\\text{min/max}} = f\\left(-\\frac{b}{2a}\\right) = -\\frac{\\Delta}{4a}',
      },
      {
        label: 'Dạng chính tắc (dịch đỉnh)',
        latex: 'y = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a}',
      },
    ],
    workedExample: {
      problem: 'Tìm tọa độ đỉnh và giá trị nhỏ nhất của hàm số y = x² − 4x + 7.',
      solution: 'x_I = −(−4)/(2·1) = 2 ⇒ y_I = 2² − 4·2 + 7 = 3. Đỉnh I(2; 3), giá trị nhỏ nhất bằng 3 tại x = 2.',
    },
    commonMistakes: [
      'Quên dấu trừ ở hoành độ đỉnh −b/(2a).',
      'Nhầm chiều bề lõm: a > 0 bề lõm hướng lên (có giá trị nhỏ nhất), a < 0 bề lõm hướng xuống (có giá trị lớn nhất).',
    ],
    relatedFormulaIds: ['f-toan-khoang-cach-dt'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-toan10-b16',
        title: 'SGK Toán 10 Tập 2 – Bài 16: Hàm số bậc hai',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-toan-khoang-cach-dt',
    gradeId: 'grade-10',
    subjectSlug: 'toan',
    chapterId: 'toan10-c7',
    topic: 'Phương pháp tọa độ trong mặt phẳng',
    name: 'Khoảng cách từ một điểm đến đường thẳng',
    latex: 'd(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}',
    plainText: 'd(M, Δ) = |a*x0 + b*y0 + c| / sqrt(a^2 + b^2)',
    variables: [
      { symbol: 'M(x_0; y_0)', meaning: 'Điểm bất kì trong mặt phẳng Oxy' },
      { symbol: '\\Delta: ax + by + c = 0', meaning: 'Phương trình tổng quát của đường thẳng Δ' },
    ],
    conditions: 'a² + b² > 0 (a và b không đồng thời bằng 0).',
    units: 'Đơn vị độ dài trên hệ trục Oxy.',
    derivedFormulas: [
      {
        label: 'Khoảng cách giữa hai đường thẳng song song Δ₁, Δ₂ cùng cặp (a; b)',
        latex: 'd(\\Delta_1, \\Delta_2) = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}',
      },
      {
        label: 'Điều kiện đường thẳng tiếp xúc đường tròn tâm I, bán kính R',
        latex: 'd(I, \\Delta) = R',
      },
    ],
    workedExample: {
      problem: 'Tính khoảng cách từ M(1; −2) đến Δ: 3x − 4y + 4 = 0.',
      solution: 'd(M, Δ) = |3·1 − 4·(−2) + 4| / √(3² + (−4)²) = |3 + 8 + 4| / 5 = 15 / 5 = 3.',
    },
    commonMistakes: [
      'Quên dấu giá trị tuyệt đối ở tử số dẫn đến kết quả âm.',
      'Áp dụng công thức khi đường thẳng đang viết ở dạng tham số mà chưa chuyển về dạng tổng quát.',
    ],
    relatedFormulaIds: ['f-toan-tich-vo-huong'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-toan10-b20',
        title: 'SGK Toán 10 Tập 2 – Bài 20: Đường thẳng trong mặt phẳng tọa độ',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },

  // VẬT LÍ 10
  {
    id: 'f-ly-pt-cd-bien-doi',
    gradeId: 'grade-10',
    subjectSlug: 'vat-li',
    chapterId: 'ly10-c2',
    topic: 'Chuyển động thẳng biến đổi đều',
    name: 'Phương trình vận tốc và độ dịch chuyển',
    latex: 'v = v_0 + a t; \\qquad d = v_0 t + \\frac{1}{2}a t^2; \\qquad v^2 - v_0^2 = 2 a d',
    plainText: 'v = v0 + a*t; d = v0*t + 0.5*a*t^2; v^2 - v0^2 = 2*a*d',
    variables: [
      { symbol: 'v_0, v', meaning: 'Vận tốc ban đầu và vận tốc tại thời điểm t', unit: 'm/s' },
      { symbol: 'a', meaning: 'Gia tốc không đổi', unit: 'm/s²' },
      { symbol: 't', meaning: 'Khoảng thời gian chuyển động', unit: 's' },
      { symbol: 'd', meaning: 'Độ dịch chuyển dọc theo trục Ox', unit: 'm' },
    ],
    conditions:
      'Vật chuyển động thẳng với gia tốc không đổi (thẳng nhanh dần đều hoặc chậm dần đều).',
    units: 'Hệ SI: m, s, m/s, m/s².',
    derivedFormulas: [
      {
        label: 'Tính gia tốc và thời gian từ vận tốc',
        latex: 'a = \\frac{v - v_0}{t}; \\qquad t = \\frac{v - v_0}{a}',
      },
      {
        label: 'Vận tốc trung bình trong chuyển động thẳng biến đổi đều',
        latex: 'v_{\\text{tb}} = \\frac{v_0 + v}{2} = \\frac{d}{t}',
        note: 'Rất hữu ích để tính nhanh độ dịch chuyển d = (v₀ + v)·t / 2 mà không cần tính gia tốc a.',
      },
      {
        label: 'Quãng đường hãm phanh đến khi dừng hẳn (v = 0)',
        latex: 's_{\\text{dừng}} = -\\frac{v_0^2}{2a} = \\frac{v_0^2}{2|a|}',
      },
    ],
    workedExample: {
      problem:
        'Một ô tô đang chạy với tốc độ 10 m/s thì tăng tốc đều với a = 2 m/s² trong 5 s. Tính vận tốc sau 5 s và độ dịch chuyển.',
      solution: 'v = 10 + 2·5 = 20 m/s; d = 10·5 + 0.5·2·5² = 50 + 25 = 75 m.',
    },
    commonMistakes: [
      'Trong chuyển động chậm dần đều, quên lấy gia tốc a trái dấu với vận tốc ban đầu v₀ (tích a·v₀ < 0).',
      'Nhầm lẫn giữa độ dịch chuyển d và quãng đường s khi vật đổi chiều chuyển động.',
    ],
    relatedFormulaIds: ['f-ly-roi-tu-do', 'f-ly-newton-2'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-ly10-b9',
        title: 'SGK Vật lí 10 – Bài 9: Chuyển động thẳng biến đổi đều',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-ly-roi-tu-do',
    gradeId: 'grade-10',
    subjectSlug: 'vat-li',
    chapterId: 'ly10-c2',
    topic: 'Sự rơi tự do',
    name: 'Công thức sự rơi tự do',
    latex: 'v = gt; \\qquad h = \\frac{1}{2} gt^2; \\qquad v = \\sqrt{2 gh}',
    plainText: 'v = g*t; h = 0.5*g*t^2; v = sqrt(2*g*h)',
    variables: [
      {
        symbol: 'g',
        meaning: 'Gia tốc rơi tự do tại nơi khảo sát (thường lấy ≈ 9.8 m/s² hoặc 10 m/s²)',
        unit: 'm/s²',
      },
      { symbol: 't', meaning: 'Thời gian rơi', unit: 's' },
      { symbol: 'h', meaning: 'Quãng đường rơi (độ cao thả vật)', unit: 'm' },
      { symbol: 'v', meaning: 'Vận tốc của vật sau thời gian t', unit: 'm/s' },
    ],
    conditions: 'Vật được thả không vận tốc đầu (v₀ = 0) và bỏ qua lực cản của không khí.',
    units: 'Hệ SI: m, s, m/s, m/s².',
    derivedFormulas: [
      {
        label: 'Thời gian rơi từ độ cao h',
        latex: 't = \\sqrt{\\frac{2h}{g}}',
      },
      {
        label: 'Độ cao rơi tính theo vận tốc chạm đất',
        latex: 'h = \\frac{v^2}{2g}',
      },
      {
        label: 'Quãng đường rơi trong giây thứ n',
        latex: '\\Delta h_n = \\frac{1}{2}g(2n - 1)',
        note: 'Ví dụ: với g = 10 m/s², giây thứ 1 rơi 5 m, giây thứ 2 rơi 15 m, giây thứ 3 rơi 25 m.',
      },
    ],
    workedExample: {
      problem:
        'Thả rơi tự do một viên bi từ độ cao h = 20 m (lấy g = 10 m/s²). Tính thời gian chạm đất.',
      solution: 't = √(2h / g) = √(40 / 10) = 2 s; vận tốc chạm đất v = 10 · 2 = 20 m/s.',
    },
    commonMistakes: [
      'Áp dụng công thức v = gt cho vật bị ném thẳng đứng xuống có vận tốc đầu v₀ ≠ 0.',
      'Quên đổi đơn vị độ cao từ cm sang m.',
    ],
    relatedFormulaIds: ['f-ly-pt-cd-bien-doi'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-ly10-b10',
        title: 'SGK Vật lí 10 – Bài 10: Sự rơi tự do',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-ly-newton-2',
    gradeId: 'grade-10',
    subjectSlug: 'vat-li',
    chapterId: 'ly10-c3',
    topic: 'Động lực học',
    name: 'Định luật 2 Newton',
    latex: '\\vec{a} = \\frac{\\vec{F}}{m} \\quad \\Leftrightarrow \\quad \\vec{F} = m\\vec{a}',
    plainText: 'a = F / m (F = m*a)',
    variables: [
      { symbol: '\\vec{F}', meaning: 'Hợp lực tác dụng lên vật', unit: 'N (Newton)' },
      { symbol: 'm', meaning: 'Khối lượng của vật', unit: 'kg' },
      { symbol: '\\vec{a}', meaning: 'Gia tốc của vật', unit: 'm/s²' },
    ],
    conditions:
      'Áp dụng trong hệ quy chiếu quán tính đối với chất điểm hoặc vật rắn chuyển động tịnh tiến có khối lượng không đổi.',
    units: '1 N = 1 kg·m/s².',
    derivedFormulas: [
      {
        label: 'Tính khối lượng quán tính',
        latex: 'm = \\frac{F}{a}',
      },
      {
        label: 'Trọng lực tác dụng lên vật (khi a = g)',
        latex: '\\vec{P} = m\\vec{g}',
      },
      {
        label: 'Liên hệ lực và độ biến thiên vận tốc',
        latex: 'F = m\\frac{v - v_0}{t}',
      },
    ],
    workedExample: {
      problem: 'Một vật khối lượng 4 kg chịu hợp lực không đổi 12 N. Tính gia tốc của vật.',
      solution: 'a = F / m = 12 / 4 = 3 m/s², cùng hướng với hợp lực F.',
    },
    commonMistakes: [
      'Chỉ lấy độ lớn một lực thành phần thay vì hợp lực của tất cả các lực tác dụng lên vật.',
      'Quên đổi khối lượng từ gam (g) sang kilôgam (kg).',
    ],
    relatedFormulaIds: ['f-ly-pt-cd-bien-doi', 'f-ly-dong-luong'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-ly10-b15',
        title: 'SGK Vật lí 10 – Bài 15: Định luật 2 Newton',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-ly-cong',
    gradeId: 'grade-10',
    subjectSlug: 'vat-li',
    chapterId: 'ly10-c4',
    topic: 'Năng lượng, Công, Công suất',
    name: 'Công cơ học và Động năng',
    latex: 'A = F \\cdot d \\cdot \\cos\\alpha; \\qquad W_{\\text{đ}} = \\frac{1}{2} mv^2',
    plainText: 'A = F * d * cos(alpha); Wđ = 0.5 * m * v^2',
    variables: [
      { symbol: 'A', meaning: 'Công của lực không đổi F', unit: 'J (Joule)' },
      { symbol: 'F', meaning: 'Độ lớn của lực tác dụng', unit: 'N' },
      { symbol: 'd', meaning: 'Độ lớn độ dịch chuyển', unit: 'm' },
      { symbol: '\\alpha', meaning: 'Góc hợp bởi hướng của lực và hướng dịch chuyển', unit: 'độ (°)' },
      { symbol: 'W_{\\text{đ}}', meaning: 'Động năng của vật', unit: 'J' },
    ],
    conditions: 'Công thức A = F·d·cosα dùng cho lực không đổi trên đoạn dịch chuyển thẳng.',
    units: '1 J = 1 N·m = 1 kg·m²/s².',
    derivedFormulas: [
      {
        label: 'Công suất cơ học trung bình và tức thời',
        latex: '\\mathcal{P} = \\frac{A}{t} = F \\cdot v \\cdot \\cos\\alpha',
      },
      {
        label: 'Định lí động năng',
        latex: 'A_{\\text{ngoại lực}} = W_{\\text{đ}2} - W_{\\text{đ}1} = \\frac{1}{2}mv_2^2 - \\frac{1}{2}mv_1^2',
      },
      {
        label: 'Tìm tốc độ từ động năng',
        latex: 'v = \\sqrt{\\frac{2W_{\\text{đ}}}{m}}',
      },
    ],
    workedExample: {
      problem:
        'Lực kéo F = 50 N hợp với phương ngang một góc 60° kéo vật dịch chuyển 4 m theo phương ngang. Tính công của lực F.',
      solution: 'A = 50 · 4 · cos 60° = 200 · 0.5 = 100 J.',
    },
    commonMistakes: [
      'Quên xét dấu của cosα: khi 90° < α ≤ 180°, lực sinh công âm (công cản).',
      'Khi lực vuông góc với độ dịch chuyển (α = 90°), công luôn bằng 0.',
    ],
    relatedFormulaIds: ['f-ly-newton-2', 'f-ly-co-nang', 'f-toan-tich-vo-huong'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-ly10-b23',
        title: 'SGK Vật lí 10 – Bài 23 & 25: Công cơ học, Động năng, Thế năng',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-ly-co-nang',
    gradeId: 'grade-10',
    subjectSlug: 'vat-li',
    chapterId: 'ly10-c4',
    topic: 'Bảo toàn cơ năng',
    name: 'Thế năng trọng trường và Định luật bảo toàn cơ năng',
    latex: 'W = W_{\\text{đ}} + W_t = \\frac{1}{2}mv^2 + mgh = \\text{hằng số}',
    plainText: 'W = 0.5*m*v^2 + m*g*h = const',
    variables: [
      { symbol: 'W', meaning: 'Cơ năng toàn phần của vật', unit: 'J' },
      { symbol: 'W_t = mgh', meaning: 'Thế năng trọng trường so với mốc thế năng', unit: 'J' },
      { symbol: 'h', meaning: 'Độ cao của vật so với mốc chọn', unit: 'm' },
    ],
    conditions: 'Vật chuyển động chỉ dưới tác dụng của trọng lực (bỏ qua lực cản, ma sát).',
    units: 'Joule (J).',
    derivedFormulas: [
      {
        label: 'Tốc độ tại độ cao h₂ khi thả từ độ cao h₁ (v₁ = 0)',
        latex: 'v_2 = \\sqrt{2g(h_1 - h_2)}',
      },
      {
        label: 'Độ cao cực đại khi ném thẳng đứng lên với tốc độ v₀',
        latex: 'h_{\\max} = \\frac{v_0^2}{2g}',
      },
      {
        label: 'Khi có lực ma sát sinh công cản A_ms',
        latex: 'W_2 - W_1 = A_{\\text{cản}} < 0',
      },
    ],
    workedExample: {
      problem: 'Ném thẳng đứng một vật từ mặt đất lên với v₀ = 10 m/s (g = 10 m/s²). Tính độ cao cực đại.',
      solution: 'Bảo toàn cơ năng: ½mv₀² = mgh_max ⇒ h_max = v₀² / (2g) = 100 / 20 = 5 m.',
    },
    commonMistakes: [
      'Thay đổi mốc thế năng giữa hai thời điểm đang so sánh.',
      'Áp dụng bảo toàn cơ năng khi vẫn còn lực ma sát đáng kể mà không trừ công cản.',
    ],
    relatedFormulaIds: ['f-ly-cong', 'f-ly-roi-tu-do'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-ly10-b26',
        title: 'SGK Vật lí 10 – Bài 26: Cơ năng và định luật bảo toàn cơ năng',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-ly-dong-luong',
    gradeId: 'grade-10',
    subjectSlug: 'vat-li',
    chapterId: 'ly10-c5',
    topic: 'Động lượng',
    name: 'Động lượng và Định luật bảo toàn động lượng',
    latex:
      '\\vec{p} = m\\vec{v}; \\qquad \\sum \\vec{p}_{\\text{trước}} = \\sum \\vec{p}_{\\text{sau}}',
    plainText: 'p = m*v; tổng p_trước = tổng p_sau (hệ kín)',
    variables: [
      { symbol: '\\vec{p}', meaning: 'Động lượng của vật (đại lượng vectơ)', unit: 'kg·m/s' },
      { symbol: 'm', meaning: 'Khối lượng của vật', unit: 'kg' },
      { symbol: '\\vec{v}', meaning: 'Vận tốc của vật', unit: 'm/s' },
    ],
    conditions:
      'Định luật bảo toàn động lượng áp dụng cho hệ kín (tổng ngoại lực bằng 0 hoặc nội lực rất lớn so với ngoại lực trong thời gian va chạm ngắn).',
    units: 'kg·m/s (tương đương N·s).',
    derivedFormulas: [
      {
        label: 'Xung lượng của lực và độ biến thiên động lượng',
        latex: '\\vec{F}\\cdot\\Delta t = \\Delta\\vec{p} = m\\vec{v}_2 - m\\vec{v}_1',
      },
      {
        label: 'Vận tốc sau va chạm mềm (m₁ chuyển động đến dính vào m₂ đứng yên)',
        latex: 'v = \\frac{m_1 v_1}{m_1 + m_2}',
      },
      {
        label: 'Chuyển động bằng phản lực (hệ ban đầu đứng yên)',
        latex: 'm_1\\vec{v}_1 + m_2\\vec{v}_2 = \\vec{0} \\implies \\vec{v}_2 = -\\frac{m_1}{m_2}\\vec{v}_1',
      },
    ],
    workedExample: {
      problem:
        'Một xe lăn khối lượng m₁ = 2 kg chuyển động với vận tốc v₁ = 3 m/s đến va chạm mềm với xe lăn m₂ = 1 kg đang đứng yên. Tính vận tốc sau va chạm.',
      solution:
        'Áp dụng bảo toàn động lượng: m₁v₁ = (m₁ + m₂)v ⇒ 2·3 = (2 + 1)v ⇒ v = 2 m/s.',
    },
    commonMistakes: [
      'Cộng đại số độ lớn động lượng mà quên tính chất vectơ (cần chiếu lên trục tọa độ chọn chiều dương).',
    ],
    relatedFormulaIds: ['f-ly-newton-2'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-ly10-b28',
        title: 'SGK Vật lí 10 – Bài 28 & 29: Động lượng và Bảo toàn động lượng',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },

  // HÓA HỌC 10
  {
    id: 'f-hoa-ntk-trung-binh',
    gradeId: 'grade-10',
    subjectSlug: 'hoa-hoc',
    chapterId: 'hoa10-c1',
    topic: 'Nguyên tố hóa học & Đồng vị',
    name: 'Nguyên tử khối trung bình của nguyên tố',
    latex: '\\overline{A} = \\frac{a_1 A_1 + a_2 A_2 + \\dots + a_n A_n}{100}',
    plainText: 'A_tb = (a1*A1 + a2*A2 + ... + an*An) / 100',
    variables: [
      { symbol: '\\overline{A}', meaning: 'Nguyên tử khối trung bình của nguyên tố', unit: 'amu' },
      { symbol: 'A_i', meaning: 'Số khối (hoặc nguyên tử khối) của đồng vị thứ i' },
      { symbol: 'a_i', meaning: 'Phần trăm số nguyên tử của đồng vị thứ i (∑aᵢ = 100%)', unit: '%' },
    ],
    conditions:
      'Các tỉ lệ aᵢ phải là tỉ lệ phần trăm về số nguyên tử (không phải phần trăm khối lượng).',
    units: 'amu (đơn vị khối lượng nguyên tử).',
    derivedFormulas: [
      {
        label: 'Tìm % số nguyên tử khi nguyên tố có 2 đồng vị (a₁ + a₂ = 100%)',
        latex: 'a_1 = \\frac{100(\\overline{A} - A_2)}{A_1 - A_2}, \\quad a_2 = 100 - a_1',
      },
      {
        label: 'Quy tắc đường chéo tìm tỉ lệ số nguyên tử 2 đồng vị',
        latex: '\\frac{a_1}{a_2} = \\frac{|A_2 - \\overline{A}|}{|\\overline{A} - A_1|}',
      },
    ],
    workedExample: {
      problem:
        'Chlorine có hai đồng vị bền: ³⁵Cl (75.77%) và ³⁷Cl (24.23%). Tính nguyên tử khối trung bình của Cl.',
      solution: 'Ā = (35 · 75.77 + 37 · 24.23) / 100 = 35.48 amu.',
    },
    commonMistakes: [
      'Nhầm lẫn số khối A với số hiệu nguyên tử Z (số proton).',
      'Khi giải ngược tìm tỉ lệ phần trăm, quên đặt điều kiện tổng các phần trăm bằng 100%.',
    ],
    relatedFormulaIds: ['f-hoa-enthalpy'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-hoa10-b2',
        title: 'SGK Hóa học 10 – Bài 2: Nguyên tố hóa học',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-hoa-enthalpy',
    gradeId: 'grade-10',
    subjectSlug: 'hoa-hoc',
    chapterId: 'hoa10-c5',
    topic: 'Năng lượng hóa học',
    name: 'Biến thiên enthalpy chuẩn của phản ứng',
    latex:
      '\\Delta_r H_{298}^{\\circ} = \\sum \\Delta_f H_{298}^{\\circ}(\\text{sản phẩm}) - \\sum \\Delta_f H_{298}^{\\circ}(\\text{chất đầu})',
    plainText: 'ΔrH°298 = ∑ ΔfH°298(sản phẩm) - ∑ ΔfH°298(chất đầu)',
    variables: [
      {
        symbol: '\\Delta_r H_{298}^{\\circ}',
        meaning: 'Biến thiên enthalpy chuẩn của phản ứng ở 298 K, 1 bar',
        unit: 'kJ',
      },
      {
        symbol: '\\Delta_f H_{298}^{\\circ}',
        meaning: 'Enthalpy tạo thành chuẩn của từng chất (nhân với hệ số tỉ lượng trong PTHH)',
        unit: 'kJ/mol',
      },
    ],
    conditions:
      'Áp dụng ở điều kiện chuẩn (áp suất 1 bar với chất khí, nồng độ 1 M với chất tan, thường xét ở 25 °C = 298 K). Enthalpy tạo thành chuẩn của đơn chất bền nhất bằng 0.',
    units: 'kJ hoặc kJ/mol.',
    derivedFormulas: [
      {
        label: 'Đảo chiều phương trình phản ứng (đổi dấu enthalpy)',
        latex: '\\Delta_r H^{\\circ}(\\text{nghịch}) = -\\Delta_r H^{\\circ}(\\text{thuận})',
      },
      {
        label: 'Nhân hệ số tỉ lượng phương trình với hằng số k',
        latex: '\\Delta_r H^{\\circ}_{\\text{mới}} = k \\cdot \\Delta_r H^{\\circ}_{\\text{cũ}}',
      },
      {
        label: 'Xác định chiều tỏa / thu nhiệt',
        latex: '\\Delta_r H_{298}^{\\circ} < 0 \\Rightarrow \\text{Tỏa nhiệt}; \\quad \\Delta_r H_{298}^{\\circ} > 0 \\Rightarrow \\text{Thu nhiệt}',
      },
    ],
    workedExample: {
      problem:
        'Cho ΔfH°298(CO₂(g)) = −393.5 kJ/mol. Tính ΔrH°298 của phản ứng C(graphite) + O₂(g) → CO₂(g).',
      solution:
        'Đơn chất bền có ΔfH° = 0 ⇒ ΔrH°298 = (−393.5) − (0 + 0) = −393.5 kJ (phản ứng tỏa nhiệt).',
    },
    commonMistakes: [
      'Lấy chất đầu trừ sản phẩm khi tính theo enthalpy tạo thành (ngược chiều với công thức năng lượng liên kết!).',
      'Quên nhân hệ số cân bằng của từng chất trong phương trình hóa học.',
    ],
    relatedFormulaIds: ['f-hoa-enthalpy-eb', 'f-hoa-vant-hoff'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-hoa10-b17',
        title: 'SGK Hóa học 10 – Bài 17: Biến thiên enthalpy trong các phản ứng hóa học',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-hoa-enthalpy-eb',
    gradeId: 'grade-10',
    subjectSlug: 'hoa-hoc',
    chapterId: 'hoa10-c5',
    topic: 'Năng lượng hóa học',
    name: 'Tính biến thiên enthalpy theo năng lượng liên kết',
    latex:
      '\\Delta_r H_{298}^{\\circ} = \\sum E_b(\\text{chất đầu}) - \\sum E_b(\\text{sản phẩm})',
    plainText: 'ΔrH°298 = ∑ Eb(chất đầu) - ∑ Eb(sản phẩm)',
    variables: [
      {
        symbol: 'E_b',
        meaning: 'Năng lượng liên kết trung bình của liên kết cộng hóa trị (nhân với số liên kết bị phá vỡ / hình thành)',
        unit: 'kJ/mol',
      },
    ],
    conditions:
      'Áp dụng cho phản ứng mà tất cả các chất đều ở thể khí và có các liên kết cộng hóa trị.',
    units: 'kJ.',
    derivedFormulas: [
      {
        label: 'Tách rõ nhiệt thu phá vỡ liên kết và nhiệt tỏa tạo liên kết mới',
        latex: '\\Delta_r H_{298}^{\\circ} = Q_{\\text{phá vỡ}} - Q_{\\text{tạo thành}}',
      },
      {
        label: 'Tìm năng lượng một liên kết chưa biết từ ΔrH°',
        latex: '\\sum E_b(\\text{cần tìm}) = \\Delta_r H^{\\circ} + \\sum E_b(\\text{sản phẩm}) - \\sum E_b(\\text{cđ khác})',
      },
    ],
    workedExample: {
      problem:
        'Tính gần đúng ΔrH° của H₂(g) + Cl₂(g) → 2HCl(g) biết Eb(H–H) = 436, Eb(Cl–Cl) = 243, Eb(H–Cl) = 432 kJ/mol.',
      solution: 'ΔrH° = (436 + 243) − 2·432 = 679 − 864 = −185 kJ.',
    },
    commonMistakes: [
      'Đảo ngược dấu với công thức theo nhiệt tạo thành: với Eb phải là tổng chất đầu trừ tổng sản phẩm (phá vỡ liên kết thu nhiệt, tạo liên kết tỏa nhiệt).',
    ],
    relatedFormulaIds: ['f-hoa-enthalpy'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-hoa10-b17-eb',
        title: 'SGK Hóa học 10 – Bài 17: Biến thiên enthalpy trong các phản ứng hóa học',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
  {
    id: 'f-hoa-vant-hoff',
    gradeId: 'grade-10',
    subjectSlug: 'hoa-hoc',
    chapterId: 'hoa10-c6',
    topic: 'Tốc độ phản ứng',
    name: "Quy tắc Van't Hoff về ảnh hưởng của nhiệt độ",
    latex: '\\frac{v_{T_2}}{v_{T_1}} = \\gamma^{\\frac{T_2 - T_1}{10}}',
    plainText: 'v(T2) / v(T1) = γ^((T2 - T1) / 10)',
    variables: [
      { symbol: 'v_{T_1}, v_{T_2}', meaning: 'Tốc độ phản ứng ở nhiệt độ T₁ và T₂' },
      { symbol: '\\gamma', meaning: "Hệ số nhiệt độ Van't Hoff (thường từ 2 đến 4)" },
      { symbol: 'T_1, T_2', meaning: 'Nhiệt độ phản ứng', unit: '°C hoặc K' },
    ],
    conditions:
      'Áp dụng gần đúng trong khoảng nhiệt độ hẹp cho đa số phản ứng hóa học đồng thể.',
    units: 'Tỉ số không thứ nguyên.',
    derivedFormulas: [
      {
        label: 'Liên hệ với thời gian phản ứng t (tỉ lệ nghịch tốc độ)',
        latex: '\\frac{t_{T_1}}{t_{T_2}} = \\frac{v_{T_2}}{v_{T_1}} = \\gamma^{\\frac{T_2 - T_1}{10}}',
        note: 'Khi tăng nhiệt độ, tốc độ tăng bao nhiêu lần thì thời gian hoàn thành phản ứng giảm bấy nhiêu lần.',
      },
      {
        label: 'Tính hệ số nhiệt độ γ khi biết tỉ lệ tốc độ',
        latex: '\\gamma = \\left(\\frac{v_{T_2}}{v_{T_1}}\\right)^{\\frac{10}{T_2 - T_1}}',
      },
    ],
    workedExample: {
      problem:
        'Một phản ứng có γ = 3. Khi tăng nhiệt độ từ 20 °C lên 40 °C thì tốc độ phản ứng tăng bao nhiêu lần?',
      solution: 'v₂ / v₁ = 3^((40 − 20)/10) = 3² = 9 lần.',
    },
    commonMistakes: ['Quên chia hiệu (T₂ − T₁) cho 10 ở số mũ.'],
    relatedFormulaIds: ['f-hoa-enthalpy'],
    status: 'verified-textbook',
    references: [
      {
        id: 'ref-hoa10-b19',
        title: 'SGK Hóa học 10 – Bài 19: Tốc độ phản ứng',
        source: 'NXB Giáo dục Việt Nam (Kết nối tri thức)',
        url: 'https://hanhtrangso.nxbgd.vn/',
      },
    ],
  },
];
