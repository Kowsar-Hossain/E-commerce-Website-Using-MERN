import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');

  const categories = ['All', 'Apparel', 'Electronics', 'Home', 'Footwear', 'Accessories'];

  const load = async () => {
    try {
      setLoading(true);
      let url = `/api/products?q=${encodeURIComponent(q)}`;
      if (category !== 'All') url += `&category=${encodeURIComponent(category)}`;
      const { data } = await axios.get(url);

      let sortedData = [...data];
      if (sort === 'low') sortedData.sort((a, b) => a.price - b.price);
      else if (sort === 'high') sortedData.sort((a, b) => b.price - a.price);

      setProducts(sortedData);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [category, sort]);

  // Banner image
  const bannerImage = "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80";

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px' }}>

      {/* Colorful Search & Filters Box */}
      <div style={{
        background: "linear-gradient(135deg, #667eea, #764ba2, #ff758c)",
        padding: '16px',
        borderRadius: '16px',
        marginBottom: 24,
        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
      }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search products..."
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 8,
              border: '1px solid #ddd',
              minWidth: 180,
            }}
          />
          <button
            onClick={load}
            style={{
              padding: '10px 20px',
              borderRadius: 8,
              backgroundColor: '#1e3a8a',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Search
          </button>

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }}
          >
            <option value="default">Sort by</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Highlight Banner under Search */}
      <div style={{
        width: '100%',
        height: 300,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 32,
        position: 'relative',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}>
        <img
          src={bannerImage}
          alt="Highlight Banner"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#fff',
          textAlign: 'center',
          backgroundColor: 'rgba(0,0,0,0.4)',
          padding: '16px 24px',
          borderRadius: 12
        }}>
          <h2 style={{ fontSize: '2rem', marginBottom: 8 }}>🔥 Big Sale Week</h2>
          <p style={{ fontSize: '1rem' }}>Grab the best deals on trending products today!</p>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <p style={{ textAlign: 'center', fontSize: 18 }}>Loading...</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: 16
        }}>
          {products.map(p => <ProductCard key={p._id} p={p} />)}
        </div>
      )}
    </div>
  );
}
