import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        // Filter price >= 10
        const filteredProducts = data.products.filter(
          (prod) => prod.price >= 10
        );
        setProducts(filteredProducts);
      })
      .catch((err) => console.error(err));
  }, []); // IMPORTANT: add empty dependency array

  return (
    <div className="container">
      <h1 className="title">Product Dashboard</h1>

      <div className="card-container">
        {products.map((prod) => (
          <div className="card" key={prod.id}>
            <img
              src={prod.thumbnail}
              alt={prod.title}
              className="product-image"
              onClick={() => window.open(prod.thumbnail, "_blank")}
            />

            <h2>{prod.title}</h2>
            <p className="price">₹ {prod.price}</p>

            <table className="product-table">
              <tbody>
                <tr>
                  <td>Category</td>
                  <td>{prod.category}</td>
                </tr>
                <tr>
                  <td>Brand</td>
                  <td>{prod.brand}</td>
                </tr>
                <tr>
                  <td>Rating</td>
                  <td>{prod.rating}</td>
                </tr>
                <tr>
                  <td>Stock</td>
                  <td>{prod.stock}</td>
                </tr>
                <tr>
                  <td>Discount %</td>
                  <td>{prod.discountPercentage}</td>
                </tr>
                <tr>
                  <td>Return Policy</td>
                  <td>{prod.returnPolicy || "No return info"}</td>
                </tr>
                <tr>
                  <td>Shipping</td>
                  <td>{prod.shippingInformation || "Standard shipping"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
