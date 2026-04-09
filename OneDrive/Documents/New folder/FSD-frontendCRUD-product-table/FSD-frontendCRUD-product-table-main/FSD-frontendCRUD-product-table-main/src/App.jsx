import { useEffect, useState } from "react";

const API = "http://localhost:8080/api/products";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    os: "",
    price: ""
  });

  // Load products
  const loadProducts = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add product
  const addProduct = () => {
    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    }).then(() => {
      setForm({ name: "", os: "", price: "" });
      loadProducts();
    });
  };

  // Delete product
  const deleteProduct = (id) => {
    fetch(`${API}/${id}`, {
      method: "DELETE"
    }).then(() => loadProducts());
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>

        {/* FORM */}
        <div style={styles.card}>
          <h2>Add Product</h2>

          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="os"
            placeholder="OS"
            value={form.os}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="price"
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={handleChange}
            style={styles.input}
          />

          <button onClick={addProduct} style={styles.button}>
            Insert
          </button>
        </div>

        {/* TABLE */}
        <h3 style={{ marginTop: "40px" }}>Product List</h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>OS</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.os}</td>
                <td>{p.price}</td>
                <td>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

const styles = {
  body: {
    background: "#1e1e1e",
    minHeight: "100vh",
    color: "white",
    fontFamily: "Arial"
  },
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "50px"
  },
  card: {
    background: "#e5e5e5",
    color: "black",
    padding: "25px",
    borderRadius: "10px",
    width: "300px",
    boxShadow: "0 0 15px rgba(0,0,0,0.5)"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "5px",
    border: "none",
    background: "#333",
    color: "white"
  },
  button: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "6px",
    border: "none",
    background: "black",
    color: "white",
    cursor: "pointer"
  },
  table: {
    marginTop: "20px",
    width: "80%",
    borderCollapse: "collapse",
    textAlign: "center"
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default App;