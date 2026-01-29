import { useState, useRef, useEffect } from 'react';
import styles from './ActionsMenu.module.css';

export default function ActionsMenu({
  handleChangePasswordModal,
  handleChangeEmailModal,
  handleChangePasswordEmailModal
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside, true);
    return () => document.removeEventListener('click', handleClickOutside, true);
  }, []);

  const handleMenuAction = (action) => (e) => {
    e.nativeEvent.stopImmediatePropagation();
    action?.();
    setIsOpen(false);
  };

  return (
    <div className={`${styles.actionsContainer} ${isOpen ? styles.menuOpen : ''}`} ref={menuRef}>
      <button
        className={styles.actionsButton}
        onClick={(e) => {
          e.nativeEvent.stopImmediatePropagation();
          setIsOpen(!isOpen);
        }}
      >
        Действия
        <span className={styles.arrow}></span> {/* Изменено: убрали символ ▼ */}
      </button>

      {isOpen && (
        <div className={styles.dropdownMenu}>
          <button
            className={styles.btn_save}
            onClick={handleMenuAction(handleChangePasswordModal)}
          >
            Сменить пароль
          </button>
          <button
            className={styles.btn_save}
            onClick={handleMenuAction(handleChangeEmailModal)}
          >
            Привязать электронную почту
          </button>
          <button
            className={styles.btn_save}
            onClick={handleMenuAction(handleChangePasswordEmailModal)}
          >
            Сменить пароль по почте
          </button>
        </div>
      )}
    </div>
  );
}