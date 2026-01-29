import React from 'react';
import styles from './Modal.module.css';
import Header from '../Header/Header.jsx';

const Modal = ({ isOpen, onClose, children, title, long=false }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={long ? styles.modalContentLong : styles.modalContent}>
        <div className={styles.modalHeader}>
          <Header className={styles.modalTitle}>{title}</Header>
          <button className={styles.modalCloseButton} onClick={onClose}>
            &times;
          </button>
        </div>
        <div className={styles.modalBody}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;