<script setup>
import { useRoute, RouterView, useRouter } from 'vue-router';
import srcProducts from '../data/products.json'
import { ref } from 'vue';

const route = useRoute();
const router = useRouter();
const products = ref(srcProducts);
const productId = parseInt(route.params.id);

const product = products.value.find((product) =>
    product.id === productId
);

function showOwner() {
    router.push({ name: 'owner', params: { id: productId } })
};

</script>

<template>
    <div>
        <h1>Product</h1>

        <div v-if="product">
            <div>
                <h2>{{ product.name }} - {{ product.price }} </h2>
                <p>Tahun Keluaran: {{ product.year }} </p>
                <button @click="showOwner" class="btn-show">Show Owner</button>
            </div>

            <RouterView />
        </div>

        <div v-else>
            <h2>Product Not Found</h2>
        </div>
    </div>
</template>

<style scoped>
.btn-show {
    padding: 8px 12px;
    border-radius: 10px;
    cursor: pointer;
}
</style>