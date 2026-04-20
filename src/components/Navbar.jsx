import { useEffect, useState } from "react";

function Navbar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        backgroundColor: show ? "black" : "transparent",
        transition: "all 0.5s",
        zIndex: 1000,
      }}
    >
      <h2 style={{ color: "#e50914" }}>NETFLIX</h2>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
        alt="profile"
        style={{ width: "35px", borderRadius: "4px" }}
      />
    </div>
  );
}

export default Navbar;