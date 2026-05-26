function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeItem
}) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (

    <div className="cart-section">

      <h2 className="cart-title">
        🛒 Shopping Cart
      </h2>

      {
        cart.length === 0

          ?

          <div className="empty-cart">

            <h1>🛍️</h1>

            <h2>Your Cart is Empty</h2>

            <p>
              Add some amazing products to continue shopping
            </p>

          </div>

          :

          <>

            <div className="grid">

              {
                cart.map((item) => (

                  <div className="card cart-card" key={item.id}>

                    <div className="product-top">

                      <h3>{item.name}</h3>

                      <span className="price-tag">
                        ₹ {item.price}
                      </span>

                    </div>

                    <div className="qty-section">

                      <button
                        className="minus-btn"
                        onClick={() => decreaseQty(item.id)}
                      >
                        -
                      </button>

                      <span className="qty">
                        {item.qty}
                      </span>

                      <button
                        className="plus-btn"
                        onClick={() => increaseQty(item.id)}
                      >
                        +
                      </button>

                    </div>

                    <div className="subtotal">

                      Subtotal :
                      ₹ {item.price * item.qty}

                    </div>

                    <button
                      className="remove-btn remove-full"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove Item
                    </button>

                  </div>

                ))
              }

            </div>

            <div className="total-box">

              <h2>Total Amount</h2>

              <h1>₹ {total}</h1>

            </div>

          </>

      }

    </div>

  );
}

export default Cart;