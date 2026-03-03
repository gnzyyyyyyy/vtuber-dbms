import React from "react";
import "./TitleStream.css";
import triangleBg from "../../../assets/tit_bg_blue.png";

const TitleStream = () => {
  return (
    <div className="title-wrapper">
      <div className="title-container">
        <img
          src={triangleBg}
          alt="Triangle background"
          className="triangle"
        />
        <div className="blue-bar"></div>
        <h1 className="title-text">STREAMS</h1>
      </div>
    </div>
  );
};

export default TitleStream;