export interface CortisSpotlight {
  id: string;
  memberName: string;
  hangulName: string;
  birthDate: string;
  role: string;
  memberBio: string;
  songTitle: string;
  songVibe: string;
  songNote: string;
  imageUrl: string;
  accentHex: string;
}

export const CORTIS_GROUP_META = {
  name: 'CORTIS',
  hangul: '코르티스',
  agency: 'BIGHIT MUSIC (HYBE)',
  debutDate: '18/08/2025',
  debutSingle: 'What You Want',
  epTitle: 'COLOR OUTSIDE THE LINES',
  epReleaseDate: '08/09/2025',
  identity: 'Young Creator Crew — 5 thành viên đồng sáng tác, biên đạo và sản xuất âm nhạc.',
};

export const CORTIS_SPOTLIGHTS: CortisSpotlight[] = [
  {
    id: 'cortis-martin',
    memberName: 'Martin',
    hangulName: '마틴',
    birthDate: '20/03/2008',
    role: 'Leader · Vocalist · Rapper · Producer',
    memberBio:
      'Trưởng nhóm mang hai dòng máu Hàn – Canada với chiều cao nổi bật (~1m90) và 6 năm thực tập. Trước khi debut, Martin đã góp mặt sáng tác cho "Deja Vu" (TXT) và "Magnetic" (ILLIT).',
    songTitle: 'What You Want',
    songVibe: 'Psychedelic Rock × Boom-bap Hip-hop',
    songNote:
      'Đĩa đơn debut phát hành ngày 18/08/2025, kết hợp riff guitar psychedelic rock thập niên 60 cùng nhịp trống boom-bap đầy bùng nổ.',
    imageUrl: '/src/assets/images/cortis_martin_what_you_want_1796663830393.jpg',
    accentHex: '#D9BC83',
  },
  {
    id: 'cortis-james',
    memberName: 'James',
    hangulName: '제임스',
    birthDate: '14/10/2005',
    role: 'Anh cả · Rapper · Dancer · Creator Crew',
    memberBio:
      'Thành viên lớn tuổi nhất của CORTIS, đóng vai trò chủ lực trong màu sắc rap, viết lời và định hình phong cách trình diễn giàu năng lượng cho nhóm.',
    songTitle: 'GO!',
    songVibe: 'Hip-hop × Kinetic Pop Intro',
    songNote:
      'Ca khúc mở màn trong EP COLOR OUTSIDE THE LINES, thể hiện tinh thần bứt phá giới hạn và năng lượng sân khấu mạnh mẽ của cả 5 thành viên.',
    imageUrl: '/src/assets/images/cortis_james_go_1796663831652.jpg',
    accentHex: '#67E8F9',
  },
  {
    id: 'cortis-juhoon',
    memberName: 'Juhoon',
    hangulName: '주훈',
    birthDate: '03/01/2008',
    role: 'Vocalist · Dancer · Creator Crew',
    memberBio:
      'Gây ấn tượng bởi thần thái sân khấu cuốn hút và chất giọng mượt mà, tham gia sâu vào quá trình đồng sáng tác và xây dựng concept cho EP đầu tay.',
    songTitle: 'FaSHioN',
    songVibe: 'Alternative Pop × Editorial Groove',
    songNote:
      'Bản nhạc tôn vinh gu thẩm mỹ, cá tính tự do và tuyên ngôn phong cách sống không rập khuôn của thế hệ trẻ.',
    imageUrl: '/src/assets/images/cortis_juhoon_fashion_v2_1796663847770.jpg',
    accentHex: '#E9CFA0',
  },
  {
    id: 'cortis-seonghyeon',
    memberName: 'Seonghyeon',
    hangulName: '성현',
    birthDate: '13/01/2009',
    role: 'Vocalist · Producer · Creator Crew',
    memberBio:
      'Thực tập từ năm 13 tuổi và sở hữu gia tài khoảng 100 bản sáng tác trước khi chính thức ra mắt, góp phần quan trọng vào phần sản xuất âm nhạc của CORTIS.',
    songTitle: 'JoyRide',
    songVibe: 'Sunlit Indie Pop × Summer Synth',
    songNote:
      'Giai điệu phóng khoáng gợi không khí chuyến dạo chơi mùa hè đầy tự do, trẻ trung và tràn ngập hứng khởi.',
    imageUrl: '/src/assets/images/cortis_seonghyeon_joyride_1796663832061.jpg',
    accentHex: '#FDBA74',
  },
  {
    id: 'cortis-keonho',
    memberName: 'Keonho',
    hangulName: '건호',
    birthDate: '14/02/2009',
    role: 'Vocalist · Maknae · Creator Crew',
    memberBio:
      'Em út của nhóm, từng là vận động viên bơi lội chuyên nghiệp trước khi gia nhập BIGHIT MUSIC. Nổi bật với visual sáng sân khấu và nhiều khoảnh khắc viral.',
    songTitle: 'Lullaby',
    songVibe: 'Dreamy R&B × Nocturnal Comfort',
    songNote:
      'Ca khúc lắng đọng khép lại hành trình EP đầu tay, mang thông điệp xoa dịu và niềm tin hướng về tương lai.',
    imageUrl: '/src/assets/images/cortis_keonho_lullaby_v2_1796663846595.jpg',
    accentHex: '#93C5FD',
  },
];
