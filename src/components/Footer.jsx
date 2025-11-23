import React from 'react'
import weatherIcon from '../assets/weatherhouse.png'

const Footer = () => {

  const footerContainer = {
    textAlign: "center",
    padding: "30px 15px",
    marginTop: "40px",
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    color: "white",
    borderTopLeftRadius: "20px",
    borderTopRightRadius: "20px",
    boxShadow: "0 -5px 15px rgba(0,0,0,0.1)"
  };

  const iconStyle = {
    width: "80px",
    height: "auto",
    marginBottom: "10px",
    filter: "drop-shadow(2px 2px 5px rgba(0,0,0,0.3))"
  };

  const textStyle = {
    margin: 0,
    fontSize: "16px",
    letterSpacing: "0.4px",
    opacity: "0.9"
  };

  return (
    <div style={footerContainer}>
      <img src={weatherIcon} alt="Weather House" style={iconStyle} />
      <footer>
        <p style={textStyle}>© 2024 Weather App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Footer
