// src/stores/productStore.js
import { defineStore } from "pinia";
import axios from "axios";

const API_URL = "http://localhost:3000/products";

export const useProductStore = defineStore("product", {
  state: () => ({
    products: [],
    loading: false,
  }),

  actions: {
    async fetchProducts() {
      this.loading = true;
      try {
        const res = await axios.get(API_URL);
        this.products = res.data;
      } catch (err) {
        console.error("Lỗi fetch products:", err);
      } finally {
        this.loading = false;
      }
    },

    async addProduct(product) {
      try {
        const res = await axios.post(API_URL, product);
        this.products.push(res.data);
      } catch (err) {
        console.error("Lỗi thêm sản phẩm:", err);
      }
    },

    async updateProduct(id, updatedProduct) {
      try {
        const res = await axios.put(`${API_URL}/${id}`, updatedProduct);
        const index = this.products.findIndex((p) => p.id === id);
        if (index !== -1) this.products[index] = res.data;
      } catch (err) {
        console.error("Lỗi cập nhật sản phẩm:", err);
      }
    },

    async deleteProduct(id) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        this.products = this.products.filter((p) => p.id !== id);
      } catch (err) {
        console.error("Lỗi xóa sản phẩm:", err);
      }
    },
  },
});
