import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function ProductPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const [mainImage, setMainImage] = useState('')

  useEffect(() => {
    (async () => {
      const { data } = await axios.get(`/api/products/${id}`)
      setProduct(data)
      setMainImage(data.images?.[0] || 'https://source.unsplash.com/250x250/?product')
    })()
  }, [id])

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const exists = cart.find(item => item._id === product._id)
    if (exists) exists.qty += qty
    else cart.push({ _id: product._id, name: product.name, price: product.price, image: mainImage, qty })
    localStorage.setItem('cart', JSON.stringify(cart))
    nav('/cart')
  }

  if (!product) return <p style={{ textAlign: 'center', marginTop: 32 }}>Loading...</p>

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 16 }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        backgroundColor: '#fff',
        borderRadius: 12,
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        overflow: 'hidden'
      }}>
        {/* Main Image */}
        <div style={{ textAlign: 'center' }}>
          <img
            src={mainImage}
            alt={product.name}
            style={{ width: '100%', height: 250, objectFit: 'cover', borderRadius: 12 }}
          />
        </div>

        {/* Related Images */}
        {product.images?.length > 1 && (
          <div style={{ display: 'flex', gap: 8, marginTop: 8, overflowX: 'auto', padding: '0 8px' }}>
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`related-${idx}`}
                style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, cursor: 'pointer', border: mainImage === img ? '2px solid #4ecdc4' : '2px solid transparent' }}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        )}

        {/* Product Info */}
        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ color: '#ff6b6b', fontSize: 22 }}>{product.name}</h2>
          <p style={{ opacity: 0.8 }}>{product.description}</p>
          <div style={{ fontWeight: 700, fontSize: 18, color: '#4ecdc4' }}>{product.price.toLocaleString()} BDT</div>

          {/* Quantity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: '4px 8px', borderRadius: 6 }}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)} style={{ padding: '4px 8px', borderRadius: 6 }}>+</button>
          </div>

          {/* Add to Cart */}
          <button onClick={addToCart} style={{
            marginTop: 12, padding: '10px 16px', borderRadius: 8,
            border: 'none', backgroundColor: '#4ecdc4', color: '#fff', fontWeight: 'bold',
            cursor: 'pointer', transition: 'background 0.2s'
          }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#38b2ac'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#4ecdc4'}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
