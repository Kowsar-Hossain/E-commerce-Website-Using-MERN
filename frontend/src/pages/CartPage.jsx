import { useEffect, useState } from 'react';

export default function CartPage({ darkMode }) {
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [mobileNumber, setMobileNumber] = useState('');
  const [discountCode, setDiscountCode] = useState('');
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
  }, []);

  const inc = (id) => {
    const c = cart.map(i => i._id === id ? { ...i, qty: i.qty + 1 } : i);
    setCart(c);
    localStorage.setItem('cart', JSON.stringify(c));
  };

  const dec = (id) => {
    const c = cart.map(i => i._id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i);
    setCart(c);
    localStorage.setItem('cart', JSON.stringify(c));
  };

  const removeItem = (id) => {
    const c = cart.filter(i => i._id !== id);
    setCart(c);
    localStorage.setItem('cart', JSON.stringify(c));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.setItem('cart', JSON.stringify([]));
  };

  const applyDiscount = () => {
    if(discountCode.toLowerCase() === 'save10') {
      setDiscount(0.1); // 10% discount
      alert('Discount Applied: 10% off!');
    } else {
      setDiscount(0);
      alert('Invalid discount code!');
    }
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = total * 0.05;
  const finalTotal = total + tax;

  const handleCheckout = () => {
    if(cart.length === 0){
      alert('Cart is empty!');
      return;
    }

    if(paymentMethod === 'mobile' && !/^\d{10,15}$/.test(mobileNumber)) {
      alert('Please enter a valid mobile number for payment!');
      return;
    }

    const totalAfterDiscount = finalTotal * (1 - discount);
    let paymentInfo = paymentMethod === 'cod' ? 'Cash on Delivery' : `Mobile Banking (${mobileNumber})`;
    alert(`✅ Checkout Successful!\nPayment Method: ${paymentInfo}\nTotal: ${totalAfterDiscount.toLocaleString()} BDT`);
    clearCart();
    setMobileNumber('');
    setPaymentMethod('cod');
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 16, color: darkMode ? '#f8fafc' : '#111' }}>
      <h2 style={{ marginBottom: 16, color: '#38b6ff' }}>Your Cart</h2>

      {cart.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: 32, color: '#7f8c8d' }}>Cart is empty</p>
      ) : (
        <div>
          {cart.map(i => (
            <div key={i._id} style={{
              display: 'flex', alignItems: 'center', gap: 16, padding: 16,
              borderRadius: 12, marginBottom: 12,
              backgroundColor: darkMode ? '#1e293b' : '#fff',
              boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.05)',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <img src={i.image || '/img/placeholder.png'} alt={i.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, marginBottom: 4 }}>{i.name}</div>
                <small style={{ color: darkMode ? '#cbd5e1' : '#7f8c8d' }}>
                  {i.price.toLocaleString()} BDT x {i.qty} = {(i.price * i.qty).toLocaleString()} BDT
                </small>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button onClick={() => dec(i._id)} style={{
                  padding: '4px 8px', borderRadius: 6, border: '1px solid #ddd',
                  background: darkMode ? '#334155' : '#fff', color: darkMode ? '#f8fafc' : '#111'
                }}>-</button>
                <span>{i.qty}</span>
                <button onClick={() => inc(i._id)} style={{
                  padding: '4px 8px', borderRadius: 6, border: '1px solid #ddd',
                  background: darkMode ? '#334155' : '#fff', color: darkMode ? '#f8fafc' : '#111'
                }}>+</button>
              </div>
              <button onClick={() => removeItem(i._id)} style={{
                marginLeft: 12, backgroundColor: '#ff6b6b', color: '#fff', border: 'none',
                padding: '6px 12px', borderRadius: 8, cursor: 'pointer', transition: 'background-color 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#ff4c4c'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ff6b6b'}
              >
                Remove
              </button>
            </div>
          ))}

          {/* Payment & Summary Section */}
          <div style={{
            marginTop: 32, padding: 16, borderRadius: 12,
            backgroundColor: darkMode ? '#1e293b' : '#fff',
            boxShadow: darkMode ? '0 2px 12px rgba(0,0,0,0.3)' : '0 2px 12px rgba(0,0,0,0.08)'
          }}>
            <h3 style={{ marginBottom: 12 }}>Order Summary</h3>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span>Subtotal</span>
              <span>{total.toLocaleString()} BDT</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span>Tax (5%)</span>
              <span>{tax.toLocaleString()} BDT</span>
            </div>
            {discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, color: '#38b000' }}>
                <span>Discount</span>
                <span>-{(finalTotal * discount).toLocaleString()} BDT</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', marginBottom: 16 }}>
              <span>Total</span>
              <span>{(finalTotal * (1 - discount)).toLocaleString()} BDT</span>
            </div>

            {/* Discount Code */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input type="text" placeholder="Discount code" value={discountCode}
                onChange={e => setDiscountCode(e.target.value)}
                style={{
                  flex: 1, padding: 8, borderRadius: 6, border: '1px solid #ccc',
                  background: darkMode ? '#334155' : '#fff', color: darkMode ? '#f8fafc' : '#111'
                }}
              />
              <button onClick={applyDiscount} style={{
                padding: '8px 16px', borderRadius: 6, border: 'none',
                backgroundColor: '#38b000', color: '#fff', fontWeight: 'bold', cursor: 'pointer'
              }}>Apply</button>
            </div>

            {/* Payment Method */}
            <h4 style={{ marginBottom: 8 }}>Payment Method</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <input type="radio" name="payment" value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={e => setPaymentMethod(e.target.value)} />
                Cash on Delivery
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div>
                  <input type="radio" name="payment" value="mobile"
                    checked={paymentMethod === 'mobile'}
                    onChange={e => setPaymentMethod(e.target.value)} />
                  Mobile Banking
                </div>
                {paymentMethod === 'mobile' && (
                  <input type="text" placeholder="Enter mobile number (bKash/Nagad/Rocket)"
                    value={mobileNumber}
                    onChange={e => setMobileNumber(e.target.value)}
                    style={{
                      padding: 8, borderRadius: 6, border: '1px solid #ccc',
                      marginTop: 4, width: '100%',
                      background: darkMode ? '#334155' : '#fff', color: darkMode ? '#f8fafc' : '#111'
                    }}
                  />
                )}
              </label>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button onClick={handleCheckout} style={{
                flex: 1, padding: '10px 0', borderRadius: 8, border: 'none',
                backgroundColor: '#4ecdc4', color: '#fff', fontWeight: 'bold', cursor: 'pointer'
              }}>
                Checkout
              </button>
              <button onClick={clearCart} style={{
                flex: 1, padding: '10px 0', borderRadius: 8, border: '1px solid #ff6b6b',
                color: '#ff6b6b', fontWeight: 'bold', cursor: 'pointer'
              }}>
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
