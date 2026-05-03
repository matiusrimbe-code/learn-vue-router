<script setup>
</script>

<template>
    <div class="nav">
        <RouterLink class="btn" active-class="btn-active" to="/">Home</RouterLink>
        <RouterLink class="btn" active-class="btn-active" to="/about">About</RouterLink>
    </div>
</template>

<style scoped>
.nav {
    display: flex;
    gap: 10px;
}

.btn {
    font-weight: 700;
    text-decoration: none;
    padding: 10px 20px;
    background-color: #414040;
    border-radius: 10px;
    color: #fff;
}

.btn:hover {
    background-color: #252525;
}

.btn-active {
    font-weight: 900;
    text-decoration: none;
    padding: 10px 20px;
    background-color: #e4bf05;
    border-radius: 10px;
    color: #000;
}

.btn-active:hover {
    background-color: #ffdf3d;
}
</style>