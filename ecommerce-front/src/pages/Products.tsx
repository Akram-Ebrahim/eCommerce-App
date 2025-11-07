import { Product } from "@components/ecommerce"
import { Loading } from "@components/feedback";
import { GridList, Heading } from "@components/common";
import useProducts from "@hooks/useProducts";
const Products = () => {
  const { prefix, productsFullInfo, loading, error } = useProducts()
  return (
    <>
      <Heading title={`${prefix?.toUpperCase()} Products`} />
      <Loading status={loading} error={error} type="product">
        <GridList records={productsFullInfo} renderItem={(record) => <Product {...record} />} emptyMessage="There are no Products" />
      </Loading>
    </>
  );
};

export default Products;