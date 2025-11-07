import useCategories from "@hooks/useCategories";
import { GridList, Heading } from "@components/common";
import { Category } from "@components/ecommerce";
import { Loading } from "@components/feedback";

const Categories = () => {
  const { records, loading, error } = useCategories();
  return (
    <>
      <Heading title="Categories" />
      <Loading status={loading} error={error} type="category">
        <GridList records={records} renderItem={(record) => <Category {...record} />} emptyMessage="There are no categories" />
      </Loading>
    </>
  );
};

export default Categories;