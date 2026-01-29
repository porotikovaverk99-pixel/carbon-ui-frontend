import React, { useState } from "react";
import styles from "./AverageValue.module.css";

export default function AverageValue({header, content}) {
    return (
        <div className={styles.content_block}>
            <p className={styles.header}>{header}</p>
            <p className={styles.content}>{content}</p>
        </div>
    )
}