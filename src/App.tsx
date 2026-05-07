import React, { Suspense, lazy } from 'react';
import { CartProvider } from './context/CartContext';

const ProductList = lazy(() => import('./components/ProductList'));
const CartSidebar = lazy(() => import('./components/CartSidebar'));

const App: React.FC = () => {
  return (
    <CartProvider>
      <div style={{ display: 'flex', minHeight: '100vh', background: '#fafafa' }}>
        <main style={{ flex: 1, padding: '40px' }}>
          <h1>Acme Shop – Products</h1>
          <Suspense fallback={<div>Loading catalog...</div>}>
            <ProductList />
          </Suspense>
        </main>
        <aside style={{ width: 320, background: '#fff', boxShadow: '0 0 6px #ddd', borderLeft: '1px solid #eee' }}>
          <Suspense fallback={<div>Loading cart...</div>}>
            <CartSidebar />
          </Suspense>
        </aside>
      </div>
    </CartProvider>
  );
};

export default App;

