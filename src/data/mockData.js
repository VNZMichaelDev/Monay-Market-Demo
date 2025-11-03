// Datos de ejemplo para la demo
export const categories = [
  { id: 1, name: 'Food', icon: 'utensils', color: 'bg-primary-green' },
  { id: 2, name: 'Technology', icon: 'monitor', color: 'bg-blue-500' },
  { id: 3, name: 'Groceries', icon: 'wheat', color: 'bg-primary-orange' },
  { id: 4, name: 'Spare Parts', icon: 'settings', color: 'bg-green-400' },
];

export const products = [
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
];

export const stores = [
  {
    id: 1,
    name: 'Bodegón El Trujillano',
    category: 'Groceries',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop',
    rating: 4.8,
    verified: true
  },
  {
    id: 2,
    name: 'Tech Store',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    rating: 4.5,
    verified: true
  },
  {
    id: 3,
    name: 'Pizzería Monay',
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
    rating: 4.9,
    verified: true
  },
];

export const features = [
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
];

export const roles = [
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
];

export const stats = [
  { label: 'Negocios Activos', value: '50+', icon: 'store' },
  { label: 'Productos Disponibles', value: '500+', icon: 'package' },
  { label: 'Deliverys Registrados', value: '30+', icon: 'bike' },
  { label: 'Pedidos Completados', value: '1,000+', icon: 'check-circle' },
];
