import { useAppSelector } from '@store/hooks';
import { motion, AnimatePresence } from 'motion/react';
import styles from './styles.module.css';
import ToastItem from './ToastItem';

const { toastList } = styles;

const ToastList = () => {
  const { records } = useAppSelector(state => state.toasts);

  return <div className={toastList}>
    <AnimatePresence>
      {records.map(({id,type,title,message, delayAppearance, onCloseToast}) => (
        <motion.div 
          key={id}
          initial={{opacity: 0, x: 100}}
          animate={{opacity: 1, x: 0}}
          exit={{opacity: 0, x: 100}}
          transition={{ease: "backInOut"}}
          layout
        >
          <ToastItem 
            id={id}
            title={title}
            type={type}
            message={message}
            delayAppearance={delayAppearance}
            onCloseToast={onCloseToast}
          />
        </motion.div>
      ))}
    </AnimatePresence>
  </div>;
};

export default ToastList;
