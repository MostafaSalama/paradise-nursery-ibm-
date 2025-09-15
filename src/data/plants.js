// Plant data for Paradise Nursery
export const plants = [
  // Aromatic Plants
  {
    id: 1,
    name: "Lavender",
    category: "aromatic",
    price: 24.99,
    description: "Known for its calming fragrance and beautiful purple flowers. Perfect for relaxation and aromatherapy.",
    image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    id: 2,
    name: "Rosemary",
    category: "aromatic",
    price: 19.99,
    description: "A fragrant herb with needle-like leaves. Great for cooking and has a wonderful pine-like scent.",
    image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    id: 3,
    name: "Eucalyptus",
    category: "aromatic",
    price: 29.99,
    description: "Fresh, clean scent with beautiful silvery-green leaves. Known for its refreshing aroma.",
    image: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=300&h=300&fit=crop",
    inStock: true
  },

  // Medicinal Plants
  {
    id: 4,
    name: "Aloe Vera",
    category: "medicinal",
    price: 16.99,
    description: "Succulent plant known for its healing gel. Great for treating burns and skin conditions.",
    image: "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    id: 5,
    name: "Snake Plant",
    category: "medicinal",
    price: 32.99,
    description: "Air-purifying plant that removes toxins from your home. Very easy to care for.",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    id: 6,
    name: "Peace Lily",
    category: "medicinal",
    price: 27.99,
    description: "Beautiful white flowers and air-purifying qualities. Helps improve indoor air quality.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=300&fit=crop",
    inStock: true
  },

  // Decorative Plants
  {
    id: 7,
    name: "Fiddle Leaf Fig",
    category: "decorative",
    price: 49.99,
    description: "Striking large leaves make this a perfect statement plant for any room.",
    image: "https://images.unsplash.com/photo-1586093630261-b4d20bc40e65?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    id: 8,
    name: "Monstera Deliciosa",
    category: "decorative",
    price: 39.99,
    description: "Swiss cheese plant with unique split leaves. A trendy and Instagram-worthy houseplant.",
    image: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=300&h=300&fit=crop",
    inStock: true
  }
];

export const categories = {
  aromatic: {
    name: "Aromatic Plants",
    description: "Fill your home with natural fragrances from these beautiful aromatic plants."
  },
  medicinal: {
    name: "Medicinal Plants",
    description: "Natural healing and air-purifying plants for a healthier home environment."
  },
  decorative: {
    name: "Decorative Plants",
    description: "Stunning statement plants that transform any space into a green paradise."
  }
};
