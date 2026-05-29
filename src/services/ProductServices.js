import api from "./api";

class ProductServices {
  async getProducts() {
    const res = await api.get("/products");
    return res.data;
  }
  async getProductById(id) {
    const res = await api.get(`/products/${id}`);
    return res.data;
  }
  async searchProduct(query) {
    const res = await api.get(`/products/search?q=${query}`);
    return res.data;
  }
  async sortProduct(sortBy, order) {
    const res = await api.get(`/products?sortBy=${sortBy}&order=${order}`);
    return res.data;
  }
}
export default new ProductServices();
