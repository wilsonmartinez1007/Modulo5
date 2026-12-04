<script setup lang="ts">
    import { storeCitas } from '@/stores/storeCitas';
    import { storeToRefs } from 'pinia';
    import ListaCitas from './ListaCitas.vue';
    import SeleccionMultiple from './SeleccionMultiple.vue';
    import { useSeleccionMultiple } from '@/composable/useSeleccionMultiple';
    import { computed, ref, type Component} from 'vue';
    import FiltroCitas from './FiltroCitas.vue';
    import { useTema} from '@/composable/useTema';
    import { strategiasTarifa } from '@/strategies/strategiasTarifa';
    import type { TipoTarifa } from "@/types/tipoTarifa"
    import FormTienda from './formularios/FormTienda.vue';
    import FormDomi from './formularios/FormDomi.vue';
    import FormInternacional from './formularios/FormInternacional.vue';
    import FormNada from './formularios/FormNada.vue';
    import type { FormularioAction } from '@/types/type.ts';
    //import { busFormulario, type Formulario } from '@/bus/bus.ts';

    const {cambiarTema, esClaro} = useTema()
    const citasStore = storeCitas()
    const {busqueda,creoCitas, creoCompras} = storeToRefs(citasStore)
    const ids = computed(()=>{
        return creoCitas.value.map(c=>c.id)
    })
    const {seleccionados,alternar,isSelecc,limpiar,selecTodas,} = useSeleccionMultiple(ids)
    
    const tipoSelecc= ref<TipoTarifa>('aunNara')
    const porductosFiltro = computed(()=>{
        return creoCompras.value.filter(p=>seleccionados.value.includes(p.id))
    })

    const formularios: Record<TipoTarifa, Component>={
        aunNara: FormNada,
        tienda:FormTienda,
        domicilio: FormDomi,
        internacional: FormInternacional
    }
    const formularoiActu = computed(()=>formularios[tipoSelecc.value])
    const total = strategiasTarifa(tipoSelecc, porductosFiltro)
    //mitt
    /* 
    function onGuardarFormulario(datos:Formulario){
        datosFormularioActivo.value = datos
    }
    
    function totalclick(){
        if(!porductosFiltro.value.length && tipoSelecc.value !=='aunNara'){
            alert('Aun no seleccionas producto o tarifa')
            return
        
        }
        if(!datosFormularioActivo.value){
            alert('Confirma el formulario')
        }
        busFormulario.emit('formulario:guardado', datosFormularioActivo.value)
        alert(`Compra registrada $${total.value}`)
        limpiar()
        tipoSelecc.value ='aunNara'
    
    
    
        
    }
        */
    //onAction
    function onGuardarFormulario(datos:FormularioAction){
        citasStore.guardarFormulario(datos)
        console.log('nombre'+ datos.nombreCompleto)
        if(!porductosFiltro.value.length && tipoSelecc.value !=='aunNara'){
            alert('Aun no seleccionas producto o tarifa')
            return
        
        }
        alert(`Compra registrada $${total.value}`)
        limpiar()
        tipoSelecc.value = 'aunNara'
    }
    
    
    citasStore.$onAction(({name,args,after,onError})=>{
        after((resultado)=>{
            console.log(`accion ${name} finalizada`,resultado)
        })
    })//n
    </script>
<template>
    <header :class="esClaro? 'comprobarClaro':'comprobarOscuro'">
        <button @click="cambiarTema" class="botonTema" >Cambiar tema</button>
    </header>
    
    <!--CHECKBOX
    <SeleccionMultiple v-slot="{seleccionados,alternar,selecc}">
        <h2>Total marcados {{ seleccionados.length }}</h2>
        <label v-for="x in citasStore.itemsPagina" :key="x.id">
            <input type="checkbox" :checked="selecc(x.id)" @change="alternar(x.id)">
        {{ x.nombre }}
        
        </label>
    </SeleccionMultiple>-->
    <div :class="esClaro? 'panelClaro': 'panelOscuro'">
        <div>
            <div :class="esClaro?'filtroCit':'filtroCitasOsc'">
                <FiltroCitas
                v-model:prioridad="busqueda"/>
            </div>
            
            
            
            <ListaCitas
            
            :items-citas="citasStore.itemsPagina"
            :pagina="citasStore.pagina"
            :total-pagina="citasStore.totalPaginas"
            @anterior="citasStore.anterior()"
            @siguiente="citasStore.siguiente()"
            /></div>
        <div :class="esClaro?'panelCompras':'panelComprasOsc'">
            <!--<SeleccionMultiple :ids="ids.value" v-slot="{alternar,limpiar,selecc,seTodas}">
              <div class="columnas">
                <div  v-for="x in creoCitas" :key="x.id" @click="alternar(x.id)" :class="{activar:selecc(x.id)}" class="tarjetas">
                   
                    <strong>Nombre: {{x.nombre  }} </strong><br>
                    <strong>Consulta: {{ x.consulta }}</strong><br>
                    <strong>Estado: {{ x.estado }}</strong><br>
                    <strong>Fecha: {{ x.fecha }}</strong><br>
                
                
                </div>
              </div>
                
                <button @click="seTodas(),botones=!botones" :disabled="!botones" >seleccionar todas</button>
                <button @click="limpiar(),botones=!botones" :disabled="botones">limpiar selecciones</button>
            </SeleccionMultiple>-->
             <h1>________________________________________________________________________</h1>
             <h1>Tiendaaaaa </h1>       
                
            <button @click="selecTodas()" :disabled="seleccionados.length===ids.length" class="botonSleecionar">seleccionar todas</button>
            <button @click="limpiar()" :disabled="seleccionados.length===0">limpiar selecciones</button>    
            <div class="columnas">
                <div  class="columnaTarjetas">
                    <div  v-for="x in creoCompras" :key="x.id" @click="alternar(x.id)" >
                   <div :class="[
                    esClaro? 'tarjetas':'tarjetasOscuro' ,
                    isSelecc(x.id)?'activar':'']"><strong>Nombre: {{x.nombre  }} </strong><br>
                    <strong>Descripcion: {{ x.descripcion }}</strong><br>
                    <strong>Precio: {{ x.precio }}</strong><br></div>
                    
                
                
                </div>
                </div>
                
                <div class="bloqueDer">
                    
                    <label for="selec">Tarifa </label>
                    <select name="tiposelec" id="selec" v-model="tipoSelecc">
                        <option value="tienda">Recoger en tienda</option>
                        <option value="domicilio">A domicilio</option>
                        <option value="internacional">Envio Internacional</option>
                    </select>
                    
                    
                    
                    <component :is="formularoiActu" @guardarI="onGuardarFormulario"/> 
                </div>
                    
                    
                
              </div>
                 
               </div>
        
    
</div>
    
</template>
<style scoped>
    .bloqueDer{
        margin-left: 100px;
    }
    .bloqueDer button{
        margin-left: 200px;
    }
    .panelCompras{
        overflow-y: auto;
        margin-top: 50px;
        margin-left: 200px;
    }
    .panelCompras h1{color: tomato;}
    

    .panelCompras button{
        margin-left:10px;
        border-radius: 5px;
        border:none;
        padding: .3rem;
        background-color: aquamarine;
    }
    .panelCompras button:hover{
        background-color: rgb(42, 126, 126);
    }
    .panelCompras button:disabled{
        background-color: rgb(233, 227, 227);
    }
    
    .panelComprasOsc{
        overflow-y: auto;
        margin-top: 50px;
        margin-left: 200px;
    }
    .panelComprasOsc h1{color: rgb(61, 58, 58);}
    

    .panelComprasOsc button{
        margin-left:10px;
        border-radius: 5px;
        border:none;
        padding: .3rem;
        background-color: rgb(244, 247, 246);
    }
    .panelComprasOsc button:hover{
        background-color: rgb(42, 126, 126);
    }
    .panelComprasOsc button:disabled{
        background-color: rgb(150, 140, 140);
    }
    .panelComprasOsc .columnas .bloqueDer button{
        background-color: rgb(30, 174, 182);
        border-color: aquamarine;
    }
    .panelComprasOsc .columnas .bloqueDer button:hover{
        background-color: aquamarine;
    }
    .panelOscuro{
        display:grid;
        grid-template-rows: auto minmax(0,1fr);
        background-color: rgb(156, 153, 153);
        height: 100%;
        width: 100%;
    }
    .panelClaro{
        display:grid;
        grid-template-rows: auto minmax(0,1fr);
        background-color: rgb(251, 244, 244);
        height: 100%;
        margin-top: 0px;
        width: 100%;
    }
    
    
    .comprobarClaro{
        background-color: tomato;
        height: 88px;
        width: 1508px;}
    .comprobarOscuro{
        background-color: rgb(73, 71, 74);
        height: 88px;
        width: 1508px;}
    .botonTema{
        margin-left: 1335px;
        margin-top: 20px;
        padding: .3rem;
        border-radius: 5px;
        border-color: aqua;

    }
    .botonTema:hover{
        background-color: aqua;
    }
    
    .filtroCitasOsc{
        margin-left: 200px;
        color: rgb(59, 55, 54);
        font-size: 1.5rem;
    }
    .filtroCit{
        margin-left: 200px;
        color: tomato;
        font-size: 1.5rem;
    }
    
    .columnas{
        display:grid;
        grid-auto-flow: column;
        justify-content: start;
        align-items: start;
        gap:15px;
    }
    .columnas button{
        margin-top: 2rem;
        margin-right: .3rem;
        margin-left: .3rem;
        background-color: rgb(218, 218, 215);
        border: 2px solid tomato;
        padding: .3rem;
        font-family: sans-serif;
        border-radius: 6px;
    }
    .columnas button:hover{
        background-color: tomato;
    }
    .columnas button:disabled{
        border: white;
        color:rgb(158, 154, 154);
        
    }
    .columnaTarjetas{
        margin-top: 50px;
        margin-bottom: 10px;
        display: grid;
        grid-template-columns: repeat(2, auto); /* Exactamente 2 columnas de ancho automático */
        gap: 15px;   
    }
   
    
    .tarjetas{
        display: grid;
        grid-template-columns: 2,1fr;
        border-left: .3rem solid rgb(197, 193, 188);
        font-family:sans-serif;
        padding: .5rem;   
        margin-top: 25px; 
        border-radius: 10px;
        background-color: rgb(175, 227, 227);
        width:200px;
    }
    
    .tarjetasOscuro{
        display: grid;
        grid-template-columns: 2,1fr;
        border-left: .3rem solid rgb(255, 252, 252);
        font-family:sans-serif;
        padding: .5rem;  
        margin-top: 25px; 
        border-radius: 10px;
        background-color: rgb(98, 97, 101);
        width:200px;
    }
    .activar{
        background-color: aquamarine;
    }
    
    
    </style>