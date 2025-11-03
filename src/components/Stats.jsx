import { Store, Package, Bike, CheckCircle } from 'lucide-react'

const iconMap = {
  'store': Store,
  'package': Package,
  'bike': Bike,
  'check-circle': CheckCircle,
}

export default function Stats() {
  const stats = [
    { label: 'Negocios Activos', value: '50+', icon: 'store' },
    { label: 'Productos Disponibles', value: '500+', icon: 'package' },
    { label: 'Deliverys Registrados', value: '30+', icon: 'bike' },
    { label: 'Pedidos Completados', value: '1,000+', icon: 'check-circle' },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary-blue to-primary-green">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Impacto en la Comunidad
          </h2>
          <p className="text-xl text-gray-100">
            Números que demuestran el potencial de Monay Market
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon]
            return (
              <div 
                key={index}
                className="text-center"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-100 font-medium">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
