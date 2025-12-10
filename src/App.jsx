import Guitar from "./Components/guitar"
import Header from "./Components/Header"
import Footer from "./Components/Footer"
import useCart from "./hooks/useCart"

function App() {

  //Tomar mi hook personalizado desde useCart
  const {data, cart, addToCart, removeFromCart, decreaseQuantity, increaseQuantity, clearCart, isEmpty, cartTotal} = useCart();


  return (
    <>

    <Header
      cart={cart}
      removeFromCart={removeFromCart}
      increaseQuantity={increaseQuantity}
      decreaseQuantity={decreaseQuantity}
      clearCart={clearCart}
      isEmpty={isEmpty}
      cartTotal={cartTotal}
    />

    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar
              //Nombre del prop = nombre del objeto que estamos pasando, es valido
              guitar={guitar}
              key={guitar.id}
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
