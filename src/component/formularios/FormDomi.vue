<script setup lang="ts">
    import { computed, ref } from 'vue';
    import  { type Formulario } from "@/bus/bus";
    
    const emit = defineEmits<{guardar:[payload:Formulario]}>()
    const nombre = ref('')
    const apellido = ref('')
    const direccion = ref('')
    const completo = computed(()=>{
        return nombre.value +'  '+ apellido.value
    })
    const cedula = ref(0)
    
    function enviarFormulario(){
        emit('guardar',{
            nombreCompleto: completo.value,
            cedula:cedula.value,
            direccion:direccion.value
        })
    }
    
</script>
<template>
    <div class="formulario">
        <form @submit.prevent="enviarFormulario">
        <strong>Nombre</strong><br>
        <input type="text" v-model="nombre" placeholder="Pues nombre"><br>
        <strong>Apellido</strong><br>
        <input type="text" v-model="apellido " placeholder="ya sabe"><br>
        <strong>cedula</strong><br>
        <input type="number" v-model="cedula " placeholder="ceduuuula"><br>
        <strong>Direccion</strong><br>
        <input type="text" v-model="direccion " placeholder="y siii"><br>
        <button type="submit">Confirmar datos</button>
        </form>
    </div>
    

</template>
<style scoped>
    .formulario strong{
        margin-right: 50px;
        margin-top: 700px;
    }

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