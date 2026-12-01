<script setup>
    const busqueda = defineModel('prioridad')
</script>

<template>
    
    <h2 class="tituloBusq">Buscador de citas</h2>
        <input class="busq" type="text" v-model="busqueda" placeholder="Dijita el nombre del cliente">
        
        
</template>
<style>
    .h2{
        margin-top: 50px;
    }
    .busq{
        padding: .3rem;
        border-radius: 4px;
        border: none;
        
    }
</style>