import './App.css';
import { useState } from 'react';
import ProductList from './ProductList';
import Cart from './Cart';

function App() {

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphone", price: 3000 }
  ];

  const [cart, setCart] = useState([]);

  // Add To Cart
  function addToCart(product) {

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );

      setCart(updatedCart);

    } else {

      setCart([...cart, { ...product, qty: 1 }]);

    }
  }

  // Increase Quantity
  function increaseQty(id) {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    );

    setCart(updatedCart);
  }

  // Decrease Quantity
  function decreaseQty(id) {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, qty: item.qty - 1 }
        : item
    ).filter((item) => item.qty > 0);

    setCart(updatedCart);
  }

  // Remove Item
  function removeItem(id) {

    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);
  }

  return (
    <div className="container">

      <h1>E-Commerce Cart UI</h1>

      <ProductList
        products={products}
        addToCart={addToCart}
      />

      <Cart
        cart={cart}
        increaseQty={increaseQty}
        decreaseQty={decreaseQty}
        removeItem={removeItem}
      />

    </div>
  );
}

export default App;