import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'

export default function DemoCart({ cart, removeFromCart, updateQuantity }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handleCheckout = () => {
    alert('🎉 Demo: En la versión real, aquí se procesaría el pago (Pago Móvil o Efectivo) y se enviaría el pedido al negocio para verificación.')
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-600 mb-2">Your cart is empty</h2>
        <p className="text-gray-500">Add some products to get started!</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary-blue mb-8">Cart</h1>

      {/* Cart Items */}
      <div className="space-y-4 mb-8">
        {cart.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow-md p-4 flex items-center space-x-4">
            <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-primary-blue">{item.name}</h3>
              <p className="text-sm text-gray-500">{item.store}</p>
              <p className="text-xl font-bold text-primary-green mt-1">
                ${item.price.toFixed(2)}
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      {/* Total and Checkout */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <span className="text-xl font-semibold text-gray-700">Total</span>
          <span className="text-3xl font-bold text-primary-green">${total.toFixed(2)}</span>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold">${total.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Delivery (opcional)</span>
            <span className="font-semibold">$2.00</span>
          </div>
          <div className="border-t pt-3 flex items-center justify-between">
            <span className="font-semibold">Total con delivery</span>
            <span className="text-xl font-bold text-primary-green">${(total + 2).toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={handleCheckout}
          className="w-full bg-primary-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
        >
          Checkout
        </button>

        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 text-center">
            <strong>Métodos de pago:</strong> Pago Móvil o Efectivo
          </p>
        </div>
      </div>
    </div>
  )
}
