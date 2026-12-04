export interface diseñoCitas{
    id:number,
    nombre:string,
    consulta:string,
    estado:string,
    fecha:string

   
}
export interface diseñoCompras{
    id:number,
    nombre:string,
    descripcion:string,
    precio:number

   
}
export interface FormularioAction {
    nombreCompleto: string,
    cedula: number,
    direccion: string
}