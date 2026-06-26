
import React from "react";
import "./Navbar.css";

function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">

      <div className="logo">
        🐷 สุกรแสบแถบวัดพร
      </div>

      <ul className="menu">
        <li>หน้าแรก</li>
        <li>เนื้อหมู</li>
        <li>เครื่องใน</li>
        <li>ตะกร้าสินค้า</li>
      </ul>

      <div className="search-box">
        <input
          type="text"
          placeholder="ค้นหาสินค้า..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

    </nav>
  );
}

export default Navbar;