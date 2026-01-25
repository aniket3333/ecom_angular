export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  discountPrice: number,
  stockQuantity:number
  categoryId: number;
  isActive: boolean;
  isInStock: boolean;
  sku:string;
  imageUrl:string;
  createdAt?: string;
} 