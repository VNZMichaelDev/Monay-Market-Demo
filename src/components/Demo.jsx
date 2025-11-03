import DemoProducts from './demo/DemoProducts'
import DemoCart from './demo/DemoCart'
import DemoProfile from './demo/DemoProfile'

export default function Demo({ 
  currentView, 
  setCurrentView, 
  cart, 
  addToCart, 
  removeFromCart, 
  updateQuantity,
  user,
  onLogin,
  onLogout
}) {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Demo Header */}
        <div className="bg-primary-orange text-white p-4 rounded-lg mb-8 text-center">
          <h2 className="text-2xl font-bold mb-2">🎯 Demo Interactiva</h2>
          <p className="text-sm">
            Esta es una versión de demostración. Los datos se guardan en localStorage para mostrar la funcionalidad.
          </p>
        </div>

        {/* Content based on view */}
        {(currentView === 'demo' || currentView === 'products') && (
          <DemoProducts 
            addToCart={addToCart}
            user={user}
          />
        )}

        {currentView === 'cart' && (
          <DemoCart 
            cart={cart}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />
        )}

        {currentView === 'profile' && (
          <DemoProfile 
            user={user}
            onLogin={onLogin}
            onLogout={onLogout}
          />
        )}
      </div>
    </div>
  )
}
