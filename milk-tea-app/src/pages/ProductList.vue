<template>
  <div class="p-6 max-w-5xl mx-auto">
    <h1 class="text-3xl font-bold text-pink-600 mb-6 text-center">
      Danh sách sản phẩm
    </h1>

    <!-- Nút thêm -->
    <div class="flex justify-end mb-6">
      <RouterLink
        to="/products/new"
        class="px-4 py-2 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600 transition"
      >
        + Thêm sản phẩm
      </RouterLink>
    </div>

    <!-- Loading -->
    <div v-if="store.loading" class="text-center text-gray-500">
      Đang tải dữ liệu...
    </div>

    <!-- Bảng -->
    <table v-else class="w-full border-collapse border text-center">
      <thead class="bg-gray-200">
        <tr>
          <th class="border px-4 py-2">Tên</th>
          <th class="border px-4 py-2">Giá</th>
          <th class="border px-4 py-2">Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="p in store.products"
          :key="p.id"
          class="hover:bg-gray-50 transition"
        >
          <td class="border px-4 py-2 font-medium">{{ p.name }}</td>
          <td class="border px-4 py-2 text-pink-600 font-bold">
            {{ p.price.toLocaleString() }} đ
          </td>
          <td class="border px-4 py-2 space-x-2">
            <RouterLink
              :to="`/products/${p.id}`"
              class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Sửa
            </RouterLink>
            <button
              @click="handleDelete(p.id)"
              class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Xóa
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useProductStore } from "../stores/productStore";

const store = useProductStore();

onMounted(() => {
  store.fetchProducts();
});

const handleDelete = async (id) => {
  if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
    await store.deleteProduct(id);
  }
};
</script>
