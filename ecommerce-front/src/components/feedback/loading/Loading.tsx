import type { TLoading, TError } from "@types";
import CartSkeleton from "../skeletons/CartSkeleton";
import ProductSkeleton from "../skeletons/ProductSkeleton";
import CategorySkeleton from "../skeletons/CategorySkeleton";
import TableSkeleton from "../skeletons/TableSkeleton";
import { LottieHandler } from "@components/feedback"

const skeletonTypes = {
  category: CategorySkeleton,
  product: ProductSkeleton,
  cart: CartSkeleton,
  table: TableSkeleton
}

// *typeof skeletonTypes
/* type skeletonTypes = {
  category: "CategorySkeleton",
  product: "ProductSkeleton",
  cart: "CartSkeleton"
}
*/
// so we need just keys , we write keyof before it..

type LoadingProps = {
  status: TLoading;
  error : TError;
  children: React.ReactNode;
  type: keyof typeof skeletonTypes
}

const Loading = ({ status, error, children, type="category" } : LoadingProps) => {
  const SkeletonComponent = skeletonTypes[type];
  if (status === "pending") {
    return <SkeletonComponent />
  }
  if (status === "rejected") {
    return <div>
      <LottieHandler type="error" message={error as string} />
    </div>
  }
  return <>{children}</>;
};

export default Loading;