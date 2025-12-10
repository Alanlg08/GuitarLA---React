export type Guitar = {
    id: number
    name: string
    image: string
    description: string
    price: number
}

//USO DE HERENCIA EN TYPESCRIPTS
export type CartItems = Guitar & {
    quantity: number
}

// export interface CartItems extends Guitar {
//     quantity: number
// }

//Pick - solo para escoger ciertos elementos del objeto y no heredear todos
// export type CartItems = Pick<Guitar, 'id' | 'name' | 'price'> & {
//     quantity: number
// }


//Omit - Es lo contrario, quita lo que escoges y trae los demas
// export type CartItems = Pick<Guitar, 'id' | 'name' | 'price'> & {
//     quantity: number
// }

//look up, sirve para solo tomar las variables de un solo tipo de dato
// export type GuitarID = Guitar['id']