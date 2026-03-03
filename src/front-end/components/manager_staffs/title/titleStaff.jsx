import React from "react";
import "./TitleStaff.css";
import triangleBg from "../../../assets/tit_bg_blue.png";

const TitleStaff = () => {
  return (
    <div className="title-wrapper">
      <div className="title-container">
        <img
          src={triangleBg}
          alt="Triangle background"
          className="triangle"
        />
        <div className="blue-bar"></div>
        <h1 className="title-text">STAFFS</h1>
      </div>
    </div>
  );
};

export default TitleStaff;
