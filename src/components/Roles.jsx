import { User, Store, Bike, Shield } from 'lucide-react'

const iconMap = {
  'user': User,
  'store': Store,
  'bike': Bike,
  'shield': Shield,
}

export default function Roles() {
  const roles = [
    {
      title: 'Cliente',
      description: 'Navega categorías, agrega productos al carrito, elige método de pago y delivery, califica negocios',
      icon: 'user',
      color: 'bg-blue-500'
    },
    {
      title: 'Negocio',
      description: 'Registra tu negocio, verifica tu cuenta, sube productos, gestiona pedidos y deliverys',
      icon: 'store',
      color: 'bg-primary-green'
    },
    {
      title: 'Delivery',
      description: 'Afíliate a negocios, toma pedidos, entrega productos y recibe calificaciones',
      icon: 'bike',
      color: 'bg-primary-orange'
    },
    {
      title: 'Administrador',
      description: 'Verifica negocios, genera códigos, supervisa pedidos y mantiene la plataforma segura',
      icon: 'shield',
      color: 'bg-primary-blue'
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary-blue mb-4">
            Roles en la Plataforma
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Un ecosistema completo que conecta a todos los actores del comercio local
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, index) => {
            const Icon = iconMap[role.icon]
            return (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
              >
                <div className={`w-16 h-16 ${role.color} rounded-full flex items-center justify-center mb-4 mx-auto`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary-blue mb-3 text-center">
                  {role.title}
                </h3>
                <p className="text-gray-600 text-center text-sm">
                  {role.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
