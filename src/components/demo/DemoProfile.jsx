import { useState } from 'react'
import { User, Mail, Phone, MapPin, Package, Settings, ChevronRight } from 'lucide-react'

export default function DemoProfile({ user, onLogin, onLogout }) {
  const [loginForm, setLoginForm] = useState({
    name: '',
    email: '',
    phone: ''
  })

  const handleLogin = (e) => {
    e.preventDefault()
    if (loginForm.name && loginForm.email) {
      onLogin({
        name: loginForm.name,
        email: loginForm.email,
        phone: loginForm.phone,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(loginForm.name)}&background=2D8659&color=fff`
      })
    }
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-primary-green rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-primary-blue mb-2">Welcome to Monay Market</h2>
            <p className="text-gray-600">Sign in to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={loginForm.name}
                onChange={(e) => setLoginForm({...loginForm, name: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                placeholder="john@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone (optional)</label>
              <input
                type="tel"
                value={loginForm.phone}
                onChange={(e) => setLoginForm({...loginForm, phone: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                placeholder="+58 424 123 4567"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-green text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Sign In (Demo)
            </button>
          </form>

          <p className="text-sm text-gray-500 text-center mt-4">
            Esta es una demo. Los datos se guardan localmente.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-primary-blue mb-8">Profile</h1>

      {/* User Info */}
      <div className="bg-white rounded-xl shadow-md p-8 mb-6">
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden mb-4">
            <img 
              src={user.avatar} 
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-bold text-primary-blue">{user.name}</h2>
          <p className="text-gray-600">{user.email}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-gray-600">
            <Mail className="w-5 h-5" />
            <span>{user.email}</span>
          </div>
          {user.phone && (
            <div className="flex items-center space-x-3 text-gray-600">
              <Phone className="w-5 h-5" />
              <span>{user.phone}</span>
            </div>
          )}
        </div>
      </div>

      {/* Menu Options */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b">
          <div className="flex items-center space-x-3">
            <Package className="w-5 h-5 text-primary-green" />
            <span className="font-medium">Orders</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b">
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-primary-green" />
            <span className="font-medium">Addresses</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center space-x-3">
            <Settings className="w-5 h-5 text-primary-green" />
            <span className="font-medium">Settings</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full bg-primary-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
      >
        Logout
      </button>
    </div>
  )
}
