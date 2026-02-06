export interface ProductItem {
  id: string;
  productName: string;
  price: number;
  pcs: number;
  btnSize: 'small' | 'medium' | 'large';
  btnColor: 'primary' | 'secondary' | 'danger';
}