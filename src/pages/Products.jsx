import { useEffect, useState } from "react";
import ProductServices from "../services/ProductServices";
import { Link } from "react-router-dom";

const Products = () => {
  const [product, setProduct] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("");

  const fetchProducts = async () => {
    let data;

    if (searchQuery) {
      data = await ProductServices.searchProduct(searchQuery);
    } else if (sortBy && order) {
      data = await ProductServices.sortProduct(sortBy, order);
    } else {
      data = await ProductServices.getProducts();
    }

    setProduct(data.products);
  };

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, sortBy, order]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        value={searchQuery}
        onChange={handleSearch}
        placeholder="Search products..."
      />

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="">Sort By</option>
        <option value="title">Title</option>
        <option value="price">Price</option>
      </select>

      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="">Order By</option>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>

      {product.map((p) => (
        <div key={p.id}>
          <h1>{p.title}</h1>
          <Link to={`/products/${p.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
};

export default Products;
