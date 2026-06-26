import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";

function App() {

  const addToCart = (product, size) => {
    alert(
      `${product.name} (${size}) เพิ่มลงตะกร้าแล้ว`
    );
  };

  return (
    <>
      <Navbar />
      <Hero />
      <ProductList addToCart={addToCart} />
    </>
  );
}

export default App;