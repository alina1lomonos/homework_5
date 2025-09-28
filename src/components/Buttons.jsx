import React, { useState } from "react";
import styles from "../styles/Buttons.module.css";

// логотипы можно передать через пропсы, импорт или ссылки
import image1 from "../assets/apple.svg";
import image2 from "../assets/google.svg";
import image3 from "../assets/xlogo.svg";

export default function Buttons() {
  const [activeIndex, setActiveIndex] = useState(null);

  const buttons = [
    { id: 1, btnImg: image1 },
    { id: 2, btnImg: image2 },
    { id: 3, btnImg: image3 },
  ];

  return (
    <div className={styles.buttons}>
      {buttons.map((btn, index) => (
        <button
          key={btn.id}
          onClick={() => setActiveIndex(index)}
          className={`${styles.button} ${
            activeIndex === index ? styles.active : ""
          }`}
        >
          <img
            src={btn.btnImg}
            alt={`btnImg-${btn.id}`}
            className={styles.btnImg}
          />
        </button>
      ))}
    </div>
  );
}
