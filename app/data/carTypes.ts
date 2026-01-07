export interface CarType {
  id: string
  name: string
  description: string
  image: string
  imageAvif?: string // Hình ảnh AVIF (tối ưu hơn, tùy chọn)
  alt: string
}
export const carTypes: CarType[] = [
  {
    id: 'xe4cho',
    name: 'Xe 4 ghế ngồi',
    description: 'Phù hợp cho 2-3 người',
    image: '/cars/xe4cho.avif',
    alt: 'Xe 4 ghế ngồi - Phù hợp cho 2-3 người'
  },
  {
    id: 'xe7chothuong',
    name: 'Xe 7 ghế ngồi thường',
    description: 'Phù hợp cho gia đình nhỏ',
    image: '/cars/xe-7-cho-thuong.jpg',
    alt: 'Xe 7 ghế ngồi - Phù hợp cho gia đình nhỏ'
  },
  {
    id: 'xe7cho',
    name: 'Xe 7 ghế ngồi rộng',
    description: 'Phù hợp cho gia đình nhỏ',
    image: '/cars/xe7cho.jpg',
    alt: 'Xe 7 ghế ngồi rộng - Phù hợp cho gia đình nhỏ và nhóm đông người'
  },
  {
    id: 'xe8chothuong',
    name: 'Xe 8 ghế ngồi',
    description: 'Phù hợp cho nhóm đông người',
    image: '/cars/xe-8-cho.jpg',
    alt: 'Xe 8 ghế ngồi - Phù hợp cho nhóm đông người'
  },
  {
    id: 'xecanival',
    name: 'Xe Canival',
    description: 'Tiện nghi và thoải mái',
    image: '/cars/xecanival.jpeg',
    alt: 'Xe Canival - Tiện nghi và thoải mái'
  },
  {
    id: 'xe16cho',
    name: 'Xe 16 ghế ngồi',
    description: 'Phù hợp cho nhóm đông người, hội nghị, hội thảo, hội thảo',
    image: '/cars/xe16c.jpg',
    alt: 'Xe 16 ghế ngồi - Phù hợp cho nhóm đông người'
  },
  {
    id: 'xe18cho',
    name: 'Xe 18 ghế ngồi',
    description: 'Phù hợp cho nhóm đông người, hội nghị, hội thảo, hội thảo',
    image: '/cars/xe-18-ghe.jpg',
    alt: 'Xe 18 ghế ngồi - Phù hợp cho nhóm đông người'
  },
  {
    id: 'xelimousine',
    name: 'Xe Limousine 9,12 ghế',
    description: 'Sang trọng và cao cấp',
    image: '/cars/xelimousin.jpg',
    alt: 'Xe Limousine - Sang trọng và cao cấp'
  }
]
