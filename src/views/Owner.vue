<script setup>
import { useRoute } from 'vue-router';
import srcProducts from '../data/products.json'
import { ref } from 'vue';

const route = useRoute();
const products = ref(srcProducts)

const { owner } = products.value.find((product) =>
    product.id === parseInt(route.params.id)
)

</script>
<template>
    <div>
        <h1>Owner</h1>
        <div v-if="owner">
            <p>{{ owner.name }}</p>
            <p>{{ owner.email }}</p>
        </div>
        <div v-else>
            <h2>Owner Not Found</h2>
        </div>
    </div>
</template>