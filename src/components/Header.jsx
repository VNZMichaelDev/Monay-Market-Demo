import { ShoppingCart, User, Home, LogOut } from 'lucide-react'

export default function Header({ currentView, setCurrentView, cartCount, user, onLogout }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setCurrentView('home')}
          >
            <div className="w-10 h-10 bg-primary-green rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary-blue">Monay Market</h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentView('home')}
              className={`p-2 rounded-lg transition-colors ${
                currentView === 'home' 
                  ? 'bg-primary-green text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Home className="w-5 h-5" />
            </button>

            <button
              onClick={() => setCurrentView('cart')}
              className={`relative p-2 rounded-lg transition-colors ${
                currentView === 'cart' 
                  ? 'bg-primary-green text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-orange text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentView('profile')}
                  className={`p-2 rounded-lg transition-colors ${
                    currentView === 'profile' 
                      ? 'bg-primary-green text-white' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <User className="w-5 h-5" />
                </button>
                <button
                  onClick={onLogout}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentView('profile')}
                className="px-4 py-2 border border-primary-blue text-primary-blue rounded-lg hover:bg-primary-blue hover:text-white transition-colors"
              >
                Log in
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
