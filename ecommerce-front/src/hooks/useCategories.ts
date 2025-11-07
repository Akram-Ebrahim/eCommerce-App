import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actGetCategories, cleanUpCategoriesRecords } from "@store/categories/categoriesSlice";

const useCategories = () => {
  const dispatch = useAppDispatch();
  const { loading, error, records } = useAppSelector(state => state.categories)
  
  // Loading Categories (if records empty then load the categories [prevent repetition of loading])
  useEffect(() => {
    const promise = dispatch(actGetCategories());
    return () => {
      dispatch(cleanUpCategoriesRecords())
      promise.abort(); // cancel loading if user leave the page
    };
  },[dispatch])
  return {loading, error, records};
};

export default useCategories;
