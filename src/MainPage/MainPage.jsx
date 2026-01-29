import MainLeftBlock from '../MainLeftBlock/MainLeftBlock.jsx';
import RightBlock from '../RightBlock/RightBlock.jsx';
import CenterBlock from '../CenterBlock/CenterBlock.jsx';
import styles from "./MainPage.module.css";

export default function MainPage({lang}) {
  return (
      <div className={styles.main_page}>

        <MainLeftBlock lang={lang}/>
        <CenterBlock lang={lang}/>
        <RightBlock lang={lang}/>

      </div>
  );
}

