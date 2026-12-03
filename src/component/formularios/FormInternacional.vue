<script setup>
import { computed, ref } from 'vue';


    const nombre = ref('')
    const apellido = ref('')
    const completo = computed(()=>{
        return nombre.value + apellido.value
    })
    function enviarFormulario(){
        emit('guardar',{
        nombreCompleto: completo.value,
        cedula:null,
        direccion: direccion.value,}
    )
    }
</script>
<template>
    <div class="formulario">
        <strong>Nombre</strong>
        <input type="text" v-model="nombre" placeholder="De quien lo reclama"><br>
        <strong>Apellido</strong>
        <input type="text" v-model="apellido " placeholder="De quien lo reclama"><br>
        <strong>Direccion</strong>
        <input type="text" v-model="apellido " placeholder="y siii">
    </div>
    

</template>
<style scoped>
    .formulario{
        position: absolute;
        margin-top: .3rem;
    }
    .formulario input{
        margin-top: .7rem;
        margin-left: .3rem;
        border-radius: 3px;
        border-color: rgba(140, 194, 194, 0.367);
    }
</style>