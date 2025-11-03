import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Roles from './components/Roles'
import Demo from './components/Demo'
import Stats from './components/Stats'
import Footer from './components/Footer'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [cart, setCart] = useState([])
  const [user, setUser] = useState(null)

  // Cargar datos del localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('monay-cart')
    const savedUser = localStorage.getItem('monay-user')
    
    if (savedCart) setCart(JSON.parse(savedCart))
    if (savedUser) setUser(JSON.parse(savedUser))
  }, [])

  // Guardar carrito en localStorage
  useEffect(() => {
    localStorage.setItem('monay-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      ))
    }
  }

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('monay-user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('monay-user')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        user={user}
        onLogout={logout}
      />
      
      {currentView === 'home' ? (
        <>
          <Hero setCurrentView={setCurrentView} />
          <Features />
          <Roles />
          <Stats />
        </>
      ) : (
        <Demo 
          currentView={currentView}
          setCurrentView={setCurrentView}
          cart={cart}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          user={user}
          onLogin={login}
          onLogout={logout}
        />
      )}
      
      <Footer />
    </div>
  )
}

export default App
