import { useCallback, useEffect, useState } from 'react';
import { useAppDispatch } from '@store/hooks';
import { removeToast, stopDelayAppearance } from '@store/toasts/toastsSlice';
import styles from './styles.module.css';
import type { TRecord } from '@types';
const { toastItem } = styles;

type ToastItemProps = TRecord;

const ToastItem = ({ id, type, title, message, delayAppearance, onCloseToast }: ToastItemProps) => {
  const dispatch = useAppDispatch();

  const progressBarScale = 100; // 100%
  const duration = 5000; // 5000 ms
  const intervalTime = duration / progressBarScale;

  const [progressBarIndicator, setProgressBarIndicator] = useState(progressBarScale);
  const [pauseProgressBarIndicator, setPauseProgressBarIndicator] = useState(false);

  const destroyToastHandler = useCallback(() => {
    dispatch(removeToast(id));
  }, [dispatch, id])

  const pauseProgressBarIndicatorHandler = () => {
    setPauseProgressBarIndicator(prev => !prev);
  }

  // Progress Bar Indicator
  useEffect(() => {
    if (delayAppearance) return;
      const interval = setInterval(() => {
        setProgressBarIndicator((prev) => {
          if (prev > 0 && !pauseProgressBarIndicator) {
            return prev - 1;
          } else {
            clearInterval(interval);
            return prev;
          }
        })
      }, intervalTime);
      return () => {
        clearInterval(interval);
      }
  }, [intervalTime, delayAppearance, pauseProgressBarIndicator]);

  // Destroy Toast After Completion
  useEffect(() => {
    if (progressBarIndicator === 0) {
      destroyToastHandler();
      onCloseToast?.();
    }
  }, [dispatch, destroyToastHandler, progressBarIndicator, onCloseToast])

  // delay appearance handler
  useEffect(() => {
    if (delayAppearance) {
      const timerId = setTimeout(() => {
        dispatch(stopDelayAppearance(id))
      }, 1000)
      return () => {
        clearTimeout(timerId);
      }
    }
  }, [dispatch, id, delayAppearance])

  if (delayAppearance) return "";

  return (
    <div key={id}
      className={`alert alert-${type} ${toastItem}`} 
      onMouseEnter={pauseProgressBarIndicatorHandler}
      onMouseLeave={pauseProgressBarIndicatorHandler}
    >
      <h5>{title ?? type}</h5>
      <p>{message}</p>
      <button className='btn-close' onClick={() => destroyToastHandler()}></button>
      <span className='placeholder' style={{ width: `${progressBarIndicator}%`, transition: `width ${intervalTime}ms linear` }}></span>
    </div>
  );
};

export default ToastItem;
