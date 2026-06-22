export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  salePrice: number | null;
  image: string;
  size?: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  couponCode: string | null;
  discount: number;
}
