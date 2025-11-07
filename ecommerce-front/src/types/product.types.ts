export type TProduct = {
  id: number,
  title: string,
  price: number,
  cat_prefix: string,
  image: string,
  quantity?: number;
  max: number;
  isLiked?: boolean;
  isAuthenticated?: boolean;
}