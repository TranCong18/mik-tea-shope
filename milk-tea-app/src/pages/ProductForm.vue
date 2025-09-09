<template>
  <div class="max-w-md mx-auto p-6 bg-white shadow rounded">
    <h2 class="text-2xl font-bold mb-4">
      {{ id ? "Sửa sản phẩm" : "Thêm sản phẩm" }}
    </h2>

    <div class="mb-3">
      <label class="block mb-1">Tên sản phẩm</label>
      <input
        v-model="name"
        class="border p-2 w-full rounded"
        placeholder="Tên sản phẩm"
      />
    </div>

    <div class="mb-3">
      <label class="block mb-1">Giá</label>
      <input
        v-model="price"
        type="number"
        class="border p-2 w-full rounded"
        placeholder="Giá sản phẩm"
      />
    </div>

    <button
      @click="handleSubmit"
      class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
    >
      Lưu
    </button>
    <RouterLink
      to="/products"
      class="ml-3 px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
    >
      Quay lại
    </RouterLink>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useProductStore } from "../stores/productStore";

const route = useRoute();
const router = useRouter();
const store = useProductStore();

const id = route.params.id ? Number(route.params.id) : null;
const name = ref("");
const price = ref("");

onMounted(() => {
  if (id) {
    const product = store.products.find((p) => p.id === id);
    if (product) {
      name.value = product.name;
      price.value = product.price;
    }
  }
});

const handleSubmit = async () => {
  if (!name.value || !price.value) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  if (id) {
    await store.updateProduct(id, {
      name: name.value,
      price: Number(price.value),
    });
    alert("Cập nhật thành công!");
  } else {
    await store.addProduct({
      name: name.value,
      price: Number(price.value),
    });
    alert("Thêm thành công!");
  }
  router.push("/products");
};
</script>
