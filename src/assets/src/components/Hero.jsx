import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>🐷 สุกรแสบแถบวัดพร</h1>

        <h2>หมูสด สะอาด ใหม่ทุกวัน</h2>

        <p>
          จำหน่ายเนื้อหมูสด เครื่องใน และชิ้นส่วนหมู
          คัดคุณภาพทุกวัน ราคายุติธรรม
        </p>

        <button>เลือกซื้อสินค้า</button>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700"
          alt="Pork"
        />

      </div>

    </section>
  );
}

export default Hero;