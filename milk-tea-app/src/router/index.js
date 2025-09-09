import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import ProductList from "../pages/ProductList.vue";
import ProductForm from "../pages/ProductForm.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/products", component: ProductList },
  { path: "/products/new", component: ProductForm },
  { path: "/products/:id", component: ProductForm },
];

const router = createRouter({
  history: createWebHistory(),
  routes, //
});

export default router;
