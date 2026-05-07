import React from 'react';
import { CartItem as CartItemType } from '../types/types';
import { useCart } from '../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '12px 0' }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 'bold' }}>{item.product.name}</div>
        <div style={{ fontSize: 13, color: '#666' }}>
          ${item.product.price.toFixed(2)}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button 
          onClick={() => updateQuantity(item.product.id, -1)}
          style={{ padding: '2px 8px', cursor: 'pointer' }}
        >
          −
        </button>
        <span style={{ minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
        <button 
          onClick={() => updateQuantity(item.product.id, 1)}
          style={{ padding: '2px 8px', cursor: 'pointer' }}
        >
          +
        </button>
        <button 
          onClick={() => removeFromCart(item.product.id)}
          style={{ marginLeft: 8, color: 'crimson', border: 'none', background: 'none', cursor: 'pointer', fontSize: 13 }}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;

