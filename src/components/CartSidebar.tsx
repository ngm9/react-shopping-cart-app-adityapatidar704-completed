import React from 'react';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';

const CartSidebar: React.FC = () => {
  const { cartItems, totalPrice } = useCart();

  return (
    <div style={{ height: '100%', padding: 28, display: 'flex', flexDirection: 'column' }}>
      <h2>Your Cart</h2>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {cartItems.length === 0 ? (
          <div style={{ color: '#888' }}>Cart is empty.</div>
        ) : (
          cartItems.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))
        )}
      </div>
      <div style={{ borderTop: '2px solid #eee', marginTop: 20, paddingTop: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 'bold' }}>
          <span>Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <button 
          style={{ width: '100%', marginTop: 20, padding: '12px', background: '#333', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}
          disabled={cartItems.length === 0}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartSidebar;

