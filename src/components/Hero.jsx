import { ShoppingBag, ArrowRight } from 'lucide-react'

export default function Hero({ setCurrentView }) {
  return (
    <section className="bg-gradient-to-br from-primary-blue via-primary-green to-primary-orange py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Conectando Negocios Locales con la Comunidad
            </h1>
            <p className="text-xl mb-8 text-gray-100">
              Plataforma de comercio local con verificación manual, múltiples categorías, 
              sistema de delivery y pagos flexibles adaptados al mercado venezolano.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setCurrentView('demo')}
                className="bg-white text-primary-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Ver Demo Interactiva</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-blue transition-colors"
              >
                Conocer Más
              </button>
            </div>
          </div>

          {/* Image/Mockup */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform">
              <div className="aspect-[9/16] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=800&fit=crop"
                  alt="Monay Market App"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-primary-orange text-white px-6 py-3 rounded-full shadow-lg font-semibold">
              50+ Negocios
            </div>
            <div className="absolute -bottom-4 -left-4 bg-primary-green text-white px-6 py-3 rounded-full shadow-lg font-semibold">
              1,000+ Pedidos
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
