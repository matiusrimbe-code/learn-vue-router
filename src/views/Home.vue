<script setup>
import { RouterLink } from 'vue-router'
import srcProducts from '../data/products.json'
import { ref } from 'vue';

const products = ref(srcProducts)
</script>

<template>
    <div>
        <h1>Home</h1>
        <div class="products">
            <RouterLink class="product-item" v-for="product in products" :key="product.id"
                :to="'product/' + product.id">{{ product.name }}
            </RouterLink>
        </div>
    </div>
</template>

<style scoped>
.products {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    flex-wrap: wrap;
}

.product-item {
    text-decoration: none;
    color: #000;
    border: 2px solid gray;
    border-radius: 10px;

    background-color: #dde4eb;
    padding: 10px;
    font-size: 18px;
}

.product-item:hover {
    background-color: aliceblue;
}
</style>