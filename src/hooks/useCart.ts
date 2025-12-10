import { db } from "../data/db"
import { useState, useEffect, useMemo } from "react"
import type { CartItems, Guitar } from '../Types/types'

export default function useCart() {

        const initialCart = () : CartItems[] => {
        const localStorageCart = localStorage.getItem('cart')
        return localStorageCart ? JSON.parse(localStorageCart) : []
    }

    //State
    const [data] = useState(db);
    const [cart, setCart] = useState(initialCart);

    const MAX_ITEMS = 5
    const MIN_ITEMS = 1


    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])


    function addToCart(item : Guitar) {
        //Comprobar si existe el obetjo
        //se compara si el id del item que se manda ya existe en el indice del arreglo
        const itemExiste = cart.findIndex(guitar => guitar.id === item.id)

        if (itemExiste >= 0) { //Existe en el carrito
        if (cart[itemExiste].quantity >= MAX_ITEMS) return
        const updateCart = [...cart]
        updateCart[itemExiste].quantity++
        setCart(updateCart)
        } else {
        //Se crea la nueva constante, la cual toma a CartItems, se toma una copia del Item proveniente de una guitara y se agrega el quantity inicializado en 1
        const newItem : CartItems = {...item, quantity : 1}
        setCart([...cart, newItem]);
        }
    }

    function removeFromCart(id : Guitar['id']) {
        setCart(prevCart => prevCart.filter(guitar => guitar.id !== id
        ))
    }

    function increaseQuantity(id : Guitar['id']){
        const updateCart = cart.map(item => {
        if (item.id === id &&  item.quantity < MAX_ITEMS) {
            return{
            ...item,
            quantity: item.quantity + 1
            }
        }
        return item
        })
        setCart(updateCart)
    }

    function decreaseQuantity(id : Guitar['id']) {
        // console.log("Ddecrementando", id)
        const updateCart = cart.map(item => {
        if (item.id === id && item.quantity > MIN_ITEMS) {
            return{
            ...item,
            quantity: item.quantity - 1
            }
        }
        return item
        })
        setCart(updateCart)
    }

    function clearCart() {
        setCart([])
    }

    //state derivado
    const isEmpty = useMemo( () => cart.length === 0, [cart])
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.quantity * item.price), 0), [cart])


    return{
        data,
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart, 
        isEmpty,
        cartTotal
    }
}