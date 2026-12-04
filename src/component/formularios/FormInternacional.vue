<script setup lang="ts">
import { computed, ref } from 'vue';
import type { FormularioAction} from '@/types/type';

    const emit = defineEmits<{guardarI:[payload:FormularioAction]}>()
    const nombre = ref('')
    const apellido = ref('')
    const cedula = ref(0)
    const direccion = ref('')
    const completo = computed(()=>{
        return nombre.value + apellido.value
    })
    function enviarFormulario(){
        emit('guardarI',{
        nombreCompleto: completo.value,
        cedula:cedula.value,
        direccion: direccion.value,}
    )
    }
</script>
<template>
    <div class="formulario">
        <form @submit.prevent="enviarFormulario">
        <strong>Nombre</strong><br>
        <input type="text" v-model="nombre" placeholder="De quien lo reclama"><br>
        <strong>Apellido</strong><br>
        <input type="text" v-model="apellido " placeholder="De quien lo reclama"><br>
        <strong>cedula</strong><br>
        <input type="number" v-model="cedula " placeholder="ceduuuula"><br>
        <strong>Direccion</strong><br>
        <input type="text" v-model="direccion " placeholder="y siii"><br>
        <button type="submit">Comprar</button>
        </form>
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