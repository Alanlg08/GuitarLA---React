import Guitar from "./Components/guitar"
import Header from "./Components/Header"
import Footer from "./Components/Footer"
import { useState } from "react"
import { db } from "./data/db"
import { useEffect } from "react"


function App() {

  const initialCart = () => {
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
  }

  //State
  const [data, setData] = useState(db);
  const [cart, setCart] = useState(initialCart);

  const MAX_ITEMS = 5
  const MIN_ITEMS = 1


  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])


  function addToCart(item) {
    //Comprobar si existe el obetjo
    //se compara si el id del item que se manda ya existe en el indice del arreglo
    const itemExiste = cart.findIndex(guitar => guitar.id === item.id)

    if (itemExiste >= 0) { //Existe en el carrito
      if (cart[itemExiste].quantity >= MAX_ITEMS) return
      const updateCart = [...cart]
      updateCart[itemExiste].quantity++
      setCart(updateCart)
    } else {
      item.quantity = 1
      //No existe, se agrega
      setCart([...cart, item]);
    }
  }

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id
    ))
  }

  function increaseQuantity(id){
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

  function decreaseQuantity(id) {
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


  return (
    <>

    <Header
      cart={cart}
      removeFromCart={removeFromCart}
      increaseQuantity={increaseQuantity}
      decreaseQuantity={decreaseQuantity}
      clearCart={clearCart}
    />

    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar
              //Nombre del prop = nombre del objeto que estamos pasando, es valido
              guitar={guitar}
              key={guitar.id}
              cart={cart}
              setCart={setCart}
              addToCart={addToCart}
            />
          ))}
        </div>
    </main>

    <Footer/>

    </>
  )
}

export default App
