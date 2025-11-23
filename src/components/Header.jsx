import React from 'react'

const Header = () => {

  const headerStyles = {
    width: "100%",
    padding: "20px 0",
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    color: "white",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    marginBottom: "20px",
    borderBottomLeftRadius: "15px",
    borderBottomRightRadius: "15px"
  };

  const titleStyles = {
    margin: 0,
    fontSize: "32px",
    fontWeight: "bold",
    letterSpacing: "1px",
    textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
  };

  return (
    <header style={headerStyles}>
      <h1 style={titleStyles}>Weather App ⛅</h1>
    </header>
  );
}

export default Header;
