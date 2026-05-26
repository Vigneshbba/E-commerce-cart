function ProductList({ products, addToCart }) {

  return (
    <div className="products">

      <h2>Products</h2>

      <div className="grid">

        {
          products.map((product) => (

            <div className="card" key={product.id}>

              <h3>{product.name}</h3>

              <p>₹ {product.price}</p>

              <button
                className="add-btn"
                onClick={() => addToCart(product)}
              >
                Add To Cart
              </button>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default ProductList;