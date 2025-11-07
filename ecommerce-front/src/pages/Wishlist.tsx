
import { GridList, Heading } from "@components/common";
import { Loading } from "@components/feedback";
import { Product } from "@components/ecommerce";
import useWishlist from "@hooks/useWishlist";
const Wishlist = () => {
  const { records, loading, error } = useWishlist();
  return <>
    <Heading title="Your Wishlist" />
    <Loading status={loading} error={error} type="product">
      <GridList records={records} renderItem={(record) => <Product {...record} />} emptyMessage="Your wishlist is empty"/>
    </Loading>
  </>;
};

export default Wishlist;
