import React, { useEffect } from 'react';
import SearchBar       from '../components/SearchBar.jsx';
import StatsBar        from '../components/StatsBar.jsx';
import AIAnalysisPanel from '../components/AIAnalysisPanel.jsx';
import StoreCard       from '../components/StoreCard.jsx';
import { useSearch }   from '../hooks/useSearch.js';

const POPULAR = [
  { label: '📱 iPhone 15 Pro',    q: 'iPhone 15 Pro' },
  { label: '🎧 Sony WH-1000XM5',  q: 'Sony WH-1000XM5' },
  { label: '💻 MacBook Air M3',   q: 'MacBook Air M3' },
  { label: '📺 Samsung 65 4K TV', q: 'Samsung 65 4K TV' },
  { label: '🎮 PS5',              q: 'PS5' },
  { label: '👟 Nike Air Max 270', q: 'Nike Air Max 270' },
];

const SORT_OPTIONS = [
  { value: 'price',    label: 'Price: Low → High' },
  { value: 'discount', label: 'Best Discount' },
  { value: 'rating',   label: 'Top Rated' },
];

const STORE_COLORS = ['#6c63ff','#2874F0','#9B35CA','#FF3F6C','#29B256','#0B3D91','#1C4DA1','#E40046'];

export default function Home() {
  const { results, stats, analysis, loading, error, query, sort, search, changeSort } = useSearch();

  useEffect(() => { search('Sony WH-1000XM5'); }, []);

  const minPrice = stats?.min ?? 0;
  const maxPrice = stats?.max ?? 0;

  return (
    <main style={{ position:'relative', zIndex:1 }}>

      {/* ── Hero ── */}
      <section className="hero-section">

        <div className="hero-badge">
          <span className="live-dot" />
          Live · 8 Indian retailers · Updated every 15 min
        </div>

        <h1 className="hero-title">
          <span className="hero-title-line1">Find the </span>
          <span className="hero-title-line2">lowest price</span>
          <span className="hero-title-line3"> on anything.</span>
        </h1>

        <p className="hero-sub">
          AI-powered comparison across Amazon.in, Flipkart,<br />
          Meesho, Croma & 4 more — all prices in ₹.
        </p>

        <div style={{ display:'flex', justifyContent:'center', padding:'0 20px', animation:'fadeUp .7s .22s ease both' }}>
          <SearchBar onSearch={search} loading={loading} />
        </div>
      </section>

      {/* ── Popular ── */}
      {!results.length && !loading && !error && (
        <div style={{ textAlign:'center', padding:'0 2rem 4.5rem', animation:'fadeIn .5s .35s ease both' }}>
          <div style={{ fontSize:'.72rem', color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.1em', marginBottom:'1rem' }}>
            🔥 Trending searches
          </div>
          <div style={{ display:'flex', gap:'.6rem', flexWrap:'wrap', justifyContent:'center' }}>
            {POPULAR.map(p => (
              <button key={p.q} className="popular-chip" onClick={() => search(p.q)}>
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Content ── */}
      <div style={{ maxWidth:'1180px', margin:'0 auto', padding:'0 28px 5rem' }}>

        {/* Loading */}
        {loading && (
          <div className="loading-wrap">
            <div className="loader-ring"><div className="loader-dot" /></div>
            <div style={{ textAlign:'center' }}>
              <div style={{ fontWeight:800, fontSize:'1.05rem', marginBottom:'6px' }}>Scanning retailers…</div>
              <div style={{ color:'var(--muted)', fontSize:'.86rem' }}>Comparing prices across 8 Indian stores</div>
            </div>
            <div className="loader-stores">
              {STORE_COLORS.map((color, i) => (
                <div key={i} className="loader-store-dot"
                  style={{ background:color, animation:`pulse 1s ${i*.12}s ease-in-out infinite` }} />
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="error-box">
            <div style={{ fontSize:'2.8rem', marginBottom:'.8rem' }}>⚠️</div>
            <strong style={{ fontSize:'1.05rem' }}>Could not connect to backend</strong>
            <p style={{ fontSize:'.86rem', marginTop:'.7rem', color:'var(--muted)' }}>Make sure the backend is running:</p>
            <code className="error-code">cd backend && npm run dev</code>
          </div>
        )}

        {/* Results */}
        {!loading && results.length > 0 && (
          <div style={{ animation:'fadeIn .35s ease' }}>
            {stats    && <StatsBar stats={stats} resultCount={results.length} />}
            {analysis && <AIAnalysisPanel analysis={analysis} />}

            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px', flexWrap:'wrap', gap:'10px' }}>
              <div style={{ fontSize:'.86rem', color:'var(--muted)' }}>
                <span style={{ color:'var(--text)', fontWeight:800 }}>{results.length} stores</span>
                {' '}found for &ldquo;{query}&rdquo;
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:'.6rem' }}>
                <span style={{ fontSize:'.8rem', color:'var(--muted)' }}>Sort by:</span>
                <select className="sort-select" value={sort} onChange={e => changeSort(e.target.value)}>
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))', gap:'16px' }}>
              {results.map((store, i) => (
                <StoreCard key={store.storeId} store={store} rank={i} min={minPrice} max={maxPrice} />
              ))}
            </div>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && results.length === 0 && query && (
          <div style={{ textAlign:'center', padding:'6rem 2rem', animation:'fadeIn .3s ease' }}>
            <div style={{ fontSize:'4rem', marginBottom:'1rem', animation:'float 3s ease-in-out infinite', display:'inline-block' }}>🔎</div>
            <h3 style={{ fontFamily:"'Outfit',sans-serif", fontSize:'1.6rem', fontWeight:900, marginBottom:'.6rem' }}>No results found</h3>
            <p style={{ color:'var(--muted)' }}>Try a different search term.</p>
          </div>
        )}
      </div>

      <footer>
        PriceHawk 🦅 © 2026 · All prices in ₹ · Updated every 15 min · Powered by <a href="#">Claude AI</a>
      </footer>
    </main>
  );
}
