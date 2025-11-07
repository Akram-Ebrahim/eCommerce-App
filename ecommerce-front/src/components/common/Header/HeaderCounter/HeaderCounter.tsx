import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './styles.module.css'
const { container, totalNum, pumpAnimate, iconWrapper } = styles;

type HeaderCounterProps = {
  title: string;
  totalQuantity: number;
  svgIcon: React.ReactNode;
  to: string;
}

const HeaderCounter = ({title, totalQuantity, svgIcon, to}: HeaderCounterProps) => {
  const [ isAnimate, setIsAnimate ] = useState(false);
  const quantityStyle = `${totalNum} ${isAnimate ? pumpAnimate : ''}`

  const navigate = useNavigate();
  useEffect(() => {
    if(!totalQuantity) {
      return;
    }
    setIsAnimate(true);
    const debounce = setTimeout(() => {
      setIsAnimate(false);
    },300)
    return () => clearTimeout(debounce);
  },[totalQuantity])
  return (
    <div className={container} onClick={() => navigate(to)}>
      <div className={iconWrapper}>
        {svgIcon}
        { totalQuantity > 0 && (
          <div className={quantityStyle}>{totalQuantity}</div> 
        )}
      </div>
      <h3>{title}</h3>
    </div>
  );
};

export default HeaderCounter;
