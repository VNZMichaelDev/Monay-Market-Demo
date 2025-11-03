import { ShieldCheck, Grid3x3, Truck, CreditCard, Star, LayoutDashboard } from 'lucide-react'

const iconMap = {
  'shield-check': ShieldCheck,
  'grid-3x3': Grid3x3,
  'truck': Truck,
  'credit-card': CreditCard,
  'star': Star,
  'layout-dashboard': LayoutDashboard,
}

export default function Features() {
  const features = [
    {
      title: 'Verificación Manual',
      description: 'Todos los negocios son verificados por WhatsApp antes de poder vender',
      icon: 'shield-check'
    },
    {
      title: 'Múltiples Categorías',
      description: 'Comida, tecnología, víveres, repuestos y más',
      icon: 'grid-3x3'
    },
    {
      title: 'Sistema de Delivery',
      description: 'Red de repartidores afiliados a negocios locales',
      icon: 'truck'
    },
    {
      title: 'Pagos Flexibles',
      description: 'Pago móvil o efectivo, adaptado al mercado local',
      icon: 'credit-card'
    },
    {
      title: 'Calificaciones',
      description: 'Sistema de reseñas para negocios y deliverys',
      icon: 'star'
    },
    {
      title: 'Panel de Control',
      description: 'Gestión completa para negocios, deliverys y administradores',
      icon: 'layout-dashboard'
    },
  ]

  return (
    <section id="features" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary-blue mb-4">
            Características Principales
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Una plataforma completa diseñada para el mercado local venezolano
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon]
            return (
              <div 
                key={index}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 bg-primary-green rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary-blue mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
