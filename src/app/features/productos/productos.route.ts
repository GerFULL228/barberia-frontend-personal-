
export const PRODUCTOS_ROUTE = [
  { path: 'productos',
    loadComponent: () => import('./public/pages/producto-lista/producto-list/producto-list').then(m => m.ProductoList),
  },
  
    
];