import React, { useState } from "react";
import styles from "./AverageValues.module.css";
import question from '../images/question.png';
import question_curr from '../images/question_curr.png';

export default function AverageValues({ data }) {

    const [curr, setCurr] = useState("");
    const [open, setOpen] = useState(false);
  const blocks = data ? data.map((content) => {
    const values = content.values;

    const block_values = values ? values.map((value, index) => (
      <div className={styles.values} key={index}>
        <p className={styles.header}>{value.name}</p>
        <p className={styles.content}>{value.value}</p>
      </div>
    )) : null;

    return (
        <div className={`${styles.common_block} ${(curr === content.name && open == false) ? styles.common_block_curr : ''}`}>
            <div className={styles.block} key={content.id} onClick={() => {setOpen(false); if (curr == content.name) {setOpen(!open)}; setCurr(content.name); }}>

                <p className={styles.block_name}>{content.name}</p>
                <i className={`${styles.arrow} ${(open === false && curr === content.name) ? styles.up : styles.down}`}></i>
            </div>
            <div className={styles.common_values}>
                {block_values}
            </div>
        </div>
    );
  }) : null;

  return (
    <div className={styles.block_group}>
      {blocks}
    </div>
  );
}
