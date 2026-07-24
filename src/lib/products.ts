export interface Product {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  category: string;
  description: string;
  sizes: string[];
  colors: string[];
}

export const allProducts: Product[] = [
  {
    id: "p1",
    title: "Getto Faith Polo Set",
    price: 85.0,
    imageUrl: "/images/product-1.jpg",
    category: "Sets",
    description: "Premium polo set from the Getto Faith collection. Made with high-quality cotton for ultimate comfort.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White"]
  },
  {
    id: "p2",
    title: "W4L Grey Co-ord Set",
    price: 150.0,
    imageUrl: "/images/product-2.jpg",
    category: "Sets",
    description: "Comfortable grey co-ord set perfect for everyday wear. Soft fabric and modern fit.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Grey"]
  },
  {
    id: "p3",
    title: "W4L Wind Jacket",
    price: 120.0,
    imageUrl: "/images/product-3.jpg",
    category: "Jackets",
    description: "Lightweight wind jacket with water-resistant fabric. Perfect for all seasons.",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Navy"]
  },
  {
    id: "p4",
    title: "#27 Getto Faith Jersey",
    price: 95.0,
    imageUrl: "/images/product-4.jpg",
    category: "Tops",
    description: "Limited edition #27 Getto Faith jersey. Show your support in style.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black"]
  },
  {
    id: "p5",
    title: "W4L Flame Tracksuit",
    price: 180.0,
    imageUrl: "/images/product-5.jpg",
    category: "Sets",
    description: "Bold flame design tracksuit. Stand out from the crowd with this unique piece.",
    sizes: ["M", "L", "XL"],
    colors: ["Red/Black"]
  },
  {
    id: "p6",
    title: "W4L Black/Red Set",
    price: 165.0,
    imageUrl: "/images/product-1.jpg",
    category: "Sets",
    description: "Bold black and red W4L set with graffiti-style prints. Standout streetwear piece.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black/Red"]
  },
  {
    id: "p7",
    title: "W4L Yellow/Black Hoodie Set",
    price: 175.0,
    imageUrl: "/images/product-2.jpg",
    category: "Sets",
    description: "Eye-catching yellow and black hoodie set with W4L branding.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Yellow/Black"]
  },
  {
    id: "p8",
    title: "Getto Faith #27 Jersey Set",
    price: 155.0,
    imageUrl: "/images/product-3.jpg",
    category: "Sets",
    description: "Getto Faith #27 jersey and pants set with pink/yellow accents.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Yellow/Pink"]
  },
  {
    id: "p9",
    title: "W4L Black/Red Tracksuit",
    price: 170.0,
    imageUrl: "/images/product-4.jpg",
    category: "Sets",
    description: "Comfortable black tracksuit with red W4L details.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black/Red"]
  },
  {
    id: "p10",
    title: "Getto Faith Green Polo Set",
    price: 145.0,
    imageUrl: "/images/product-5.jpg",
    category: "Sets",
    description: "Getto Faith green polo shirt and shorts set with number 27.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Green/White"]
  },
  {
    id: "p11",
    title: "Classic Hoodie",
    price: 75.0,
    imageUrl: "/images/product-1.jpg",
    category: "Tops",
    description: "Classic pullover hoodie with kangaroo pocket. Essential streetwear piece.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Grey"]
  },
  {
    id: "p12",
    title: "Cargo Pants",
    price: 80.0,
    imageUrl: "/images/product-2.jpg",
    category: "Bottoms",
    description: "Functional cargo pants with multiple pockets. Comfortable and stylish.",
    sizes: ["30", "32", "34", "36"],
    colors: ["Black", "Khaki", "Olive"]
  },
  {
    id: "p13",
    title: "Snapback Cap",
    price: 35.0,
    imageUrl: "/images/product-3.jpg",
    category: "Accessories",
    description: "Adjustable snapback cap with embroidered logo.",
    sizes: ["One Size"],
    colors: ["Black", "White"]
  },
  {
    id: "p14",
    title: "Graphic Tee",
    price: 45.0,
    imageUrl: "/images/product-4.jpg",
    category: "Tops",
    description: "Soft cotton tee with W4L graphic print.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Navy"]
  },
  {
    id: "p15",
    title: "Denim Jacket",
    price: 140.0,
    imageUrl: "/images/product-5.jpg",
    category: "Jackets",
    description: "Classic denim jacket with custom patches.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue"]
  }
];

export const getProductById = (id: string): Product | undefined => {
  return allProducts.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return allProducts.filter(product => product.category === category);
};

export const categories = [...new Set(allProducts.map(product => product.category))];
