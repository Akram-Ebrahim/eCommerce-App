import { Link } from "react-router-dom";
import styles from "./styles.module.css";
import type { TCategory } from "@types";
const { category, categoryImg, categoryTitle } = styles;

const Category = ({title, prefix, image}: TCategory) => {
  return (
    <div className={category}>
      <Link to={`/categories/products/${prefix}`}>
        <div className={categoryImg}>
          <img
            src={image}
            alt={title}
          />
        </div>
        <h4 className={categoryTitle}>{title}</h4>
      </Link>
    </div>
  );
};

export default Category;