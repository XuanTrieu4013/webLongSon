export interface FeaturedClient {
  id: string;
  name: string;
  logo: string;
}

export const FEATURED_CLIENTS: FeaturedClient[] = [
  {
    id: 'thanh-hoa',
    name: 'Tỉnh Thanh Hóa',
    logo: '/images/clients/thanh-hoa.webp',
  },
  {
    id: 'da-nang',
    name: 'Thành phố Đà Nẵng',
    logo: '/images/clients/da-nang.webp',
  },
  {
    id: 'son-la',
    name: 'Tỉnh Sơn La',
    logo: '/images/clients/son-la.webp',
  },
  {
    id: 'nghe-an',
    name: 'Tỉnh Nghệ An',
    logo: '/images/clients/nghe-an.webp',
  },
  {
    id: 'bao-qdnd',
    name: 'Báo Quân đội nhân dân',
    logo: '/images/clients/bao-qdnd.webp',
  },
  {
    id: 'so-vhtt-da-nang',
    name: 'Sở Văn hóa & Thể thao Đà Nẵng',
    logo: '/images/clients/so-vhtt-da-nang.webp',
  },
];
