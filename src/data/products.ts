export type Category = 'All' | 'Makeup' | 'Skincare' | 'Haircare' | 'Accessories' | 'Mani-Pedi';

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  category: Category;
}

export interface CartItem extends Product {
  quantity: number;
}

export const products: Product[] = [
  // Makeup (7 items)
  {
    id: 1,
    name: "Velvet Matte Lipstick",
    brand: "Charlotte Tilbury",
    price: 1299,
    originalPrice: 1599,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 2340,
    category: "Makeup"
  },
  {
    id: 2,
    name: "Luminous Foundation SPF 25",
    brand: "MAC",
    price: 2499,
    image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=400&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 1820,
    category: "Makeup"
  },
  {
    id: 3,
    name: "Desert Dusk Eyeshadow Palette",
    brand: "Huda Beauty",
    price: 4599,
    originalPrice: 5499,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop",
    rating: 4.9,
    reviewCount: 3150,
    category: "Makeup"
  },
  {
    id: 4,
    name: "Volumizing Mascara",
    brand: "Jaculine",
    price: 599,
    image: "https://www.newu.in/cdn/shop/products/30068046-01_1024x1024.jpg?v=1745406970",
    rating: 4.6,
    reviewCount: 4520,
    category: "Makeup"
  },
  {
    id: 5,
    name: "Radiant Blush Trio",
    brand: "NARS",
    price: 3299,
    image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 1290,
    category: "Makeup"
  },
  {
    id: 6,
    name: "Perfect Brow Pencil",
    brand: "Benefit",
    price: 899,
    originalPrice: 1099,
    image: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?w=400&h=400&fit=crop",
    rating: 4.4,
    reviewCount: 2100,
    category: "Makeup"
  },
  {
    id: 7,
    name: "Hydrating Lip Gloss Set",
    brand: "Fenty Beauty",
    price: 1899,
    image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 1650,
    category: "Makeup"
  },

  // Skincare (6 items)
  {
    id: 8,
    name: "Hyaluronic Acid Serum",
    brand: "The Ordinary",
    price: 699,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    rating: 4.9,
    reviewCount: 8920,
    category: "Skincare"
  },
  {
    id: 9,
    name: "Vitamin C Brightening Cream",
    brand: "Kiehl's",
    price: 3499,
    originalPrice: 3999,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 2340,
    category: "Skincare"
  },
  {
    id: 10,
    name: "Retinol Night Treatment",
    brand: "ROC's Choice",
    price: 2899,
    image: "https://www.rocskincare.com/cdn/shop/files/ROC_692_RC_LSmaxhydration_Product.jpg?v=1741123214",
    rating: 4.7,
    reviewCount: 3120,
    category: "Skincare"
  },
  {
    id: 11,
    name: "Gentle Foam Cleanser",
    brand: "CeraVe",
    price: 899,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 5670,
    category: "Skincare"
  },
  {
    id: 12,
    name: "Rose Face Mist",
    brand: "Tatcha",
    price: 1599,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 1890,
    category: "Skincare"
  },
  {
    id: 13,
    name: "Clay Detox Mask",
    brand: "Innisfree",
    price: 799,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop",
    rating: 4.4,
    reviewCount: 2450,
    category: "Skincare"
  },

  // Haircare (5 items)
  {
    id: 14,
    name: "Argan Oil Hair Serum",
    brand: "Moroccanoil",
    price: 2199,
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 4230,
    category: "Haircare"
  },
  {
    id: 15,
    name: "Keratin Shampoo & Conditioner",
    brand: "Olaplex",
    price: 3299,
    originalPrice: 3799,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&h=400&fit=crop",
    rating: 4.9,
    reviewCount: 5670,
    category: "Haircare"
  },
  {
    id: 16,
    name: "Heat Protection Spray",
    brand: "Tresemme",
    price: 449,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzh0Krv8vpni6MRmF13hESu1TrvPBf2FpCjA&s",
    rating: 4.3,
    reviewCount: 1890,
    category: "Haircare"
  },
  {
    id: 17,
    name: "Deep Conditioning Mask",
    brand: "Kerastase",
    price: 2899,
    image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 2340,
    category: "Haircare"
  },
  {
    id: 18,
    name: "Scalp Treatment Oil",
    brand: "Kérastase",
    price: 1799,
    originalPrice: 2099,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 1120,
    category: "Haircare"
  },

  // Accessories (4 items)
  {
    id: 19,
    name: "Professional Brush Set",
    brand: "Sigma Beauty",
    price: 4999,
    originalPrice: 5999,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    rating: 4.9,
    reviewCount: 2890,
    category: "Accessories"
  },
  {
    id: 20,
    name: "Jade Facial Roller",
    brand: "Mount Lai",
    price: 1299,
    image: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=400&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 3450,
    category: "Accessories"
  },
  {
    id: 21,
    name: "LED Light Therapy Mask",
    brand: "Dr. Dennis Gross",
    price: 12999,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop",
    rating: 4.4,
    reviewCount: 890,
    category: "Accessories"
  },
  {
    id: 22,
    name: "Beauty Blender Set",
    brand: "Real Techniques",
    price: 799,
    image: "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 6780,
    category: "Accessories"
  },

  // Mani-Pedi (3 items)
  {
    id: 23,
    name: "Gel Nail Polish Kit",
    brand: "OPI",
    price: 2499,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 3240,
    category: "Mani-Pedi"
  },
  {
    id: 24,
    name: "Cuticle Care Set",
    brand: "Sally Hansen",
    price: 599,
    image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 1560,
    category: "Mani-Pedi"
  },
  {
    id: 25,
    name: "Foot Spa Pedicure Kit",
    brand: "Scholl",
    price: 3999,
    originalPrice: 4599,
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 2120,
    category: "Mani-Pedi"
  }
];

export const categories: Category[] = ['All', 'Makeup', 'Skincare', 'Haircare', 'Accessories', 'Mani-Pedi'];
