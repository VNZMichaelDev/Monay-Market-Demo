import { useState } from 'react'
import { Search, Utensils, Monitor, Wheat, Settings, Plus, Star } from 'lucide-react'

const categoryIcons = {
  'Food': Utensils,
  'Technology': Monitor,
  'Groceries': Wheat,
  'Spare Parts': Settings,
}

const categoryColors = {
  'Food': 'bg-primary-green',
  'Technology': 'bg-blue-500',
  'Groceries': 'bg-primary-orange',
  'Spare Parts': 'bg-green-400',
}

export default function DemoProducts({ addToCart, user }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['All', 'Food', 'Technology', 'Groceries', 'Spare Parts']
  
  const products = [
    {
      id: 1,
      name: 'Cheeseburger',
      price: 5.00,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
      category: 'Food',
      store: 'Bodegón El Trujillano'
    },
    {
      id: 2,
      name: 'Smartphone',
      price: 299.00,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
      category: 'Technology',
      store: 'Tech Store'
    },
    {
      id: 3,
      name: 'Pizza Margherita',
      price: 8.50,
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
      category: 'Food',
      store: 'Pizzería Monay'
    },
    {
      id: 4,
      name: 'Laptop',
      price: 899.00,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
      category: 'Technology',
      store: 'Tech Store'
    },
    {
      id: 5,
      name: 'Fresh Vegetables',
      price: 12.00,
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
      category: 'Groceries',
      store: 'Bodegón El Trujillano'
    },
    {
      id: 6,
      name: 'Car Battery',
      price: 85.00,
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop',
      category: 'Spare Parts',
      store: 'AutoParts Monay'
    },
  ]

  const stores = [
    {
      id: 1,
      name: 'Bodegón El Trujillano',
      category: 'Groceries',
      image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop',
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Tech Store',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      rating: 4.5,
    },
    {
      id: 3,
      name: 'Pizzería Monay',
      category: 'Food',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      rating: 4.9,
    },
  ]

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleAddToCart = (product) => {
    addToCart(product)
    // Simple notification
    const notification = document.createElement('div')
    notification.className = 'fixed top-20 right-4 bg-primary-green text-white px-6 py-3 rounded-lg shadow-lg z-50'
    notification.textContent = `${product.name} agregado al carrito`
    document.body.appendChild(notification)
    setTimeout(() => notification.remove(), 2000)
  }

  return (
    <div>
      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex space-x-3 mb-8 overflow-x-auto pb-2">
        {categories.map(category => {
          const Icon = categoryIcons[category] || Utensils
          const colorClass = categoryColors[category] || 'bg-gray-500'
          
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex flex-col items-center justify-center min-w-[100px] p-4 rounded-xl transition-all ${
                selectedCategory === category
                  ? `${colorClass} text-white shadow-lg scale-105`
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {category !== 'All' && <Icon className="w-6 h-6 mb-2" />}
              <span className="text-sm font-medium">{category}</span>
            </button>
          )
        })}
      </div>

      {/* Popular Products */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-primary-blue mb-6">Popular Products</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg text-primary-blue mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{product.store}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-green">${product.price.toFixed(2)}</span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-primary-green text-white p-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stores Near You */}
      <div>
        <h2 className="text-2xl font-bold text-primary-blue mb-6">Stores Near You</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {stores.map(store => (
            <div key={store.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img 
                  src={store.image} 
                  alt={store.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg text-primary-blue mb-1">{store.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{store.category}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-semibold">{store.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
