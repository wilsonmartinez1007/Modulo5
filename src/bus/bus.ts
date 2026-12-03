import mitt from "mitt";
export interface Formulario {
    nombreCompleto: string,
    cedula: number,
    direccion: string
}
type EventoFormulario = {
    'formulario:guardado':Formulario
}
export const busFormulario = mitt<EventoFormulario>()