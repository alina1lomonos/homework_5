import React from "react";
import spotify from "../assets/spotify.svg";
import styles from "../styles/Logo.module.css";

function Logo() {
  return (
    <div>
      <img className={styles.logo} src={spotify} alt="logo" />
    </div>
  );
}

export default Logo;
