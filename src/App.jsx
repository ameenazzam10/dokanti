import React, { useState, useEffect } from 'react';
import Products from './components/Products.jsx';
import Cart from './components/Cart.jsx';
import Checkout from './components/Checkout.jsx';
import ProductDetails from './components/ProductDetails.jsx';
import Home from "./components/Home.jsx";

const ALL = [
  {id:1,name:'خبز عربي',price:0.5,cat:'grocery',img:'/images/grocery/خبز عربي.png'},
  {id:2,name:'حليب',price:1.2,cat:'grocery',img:'/images/grocery/حليب.png'},
  {id:3,name:'بيض 12',price:2,cat:'grocery',img:'/images/grocery/بيض 12.png'},
  {id:4,name:'سكر 2kg',price:1.8,cat:'grocery',img:'/images/grocery/سكر 2kg.png'},
  {id:5,name:'قميص رجالي',price:10,cat:'clothes',img:'/images/clothes/قميص رجالي.png'},
  {id:6,name:'جاكيت',price:25,cat:'clothes',img:'/images/clothes/جاكيت.png'},
  {id:7,name:'جينز',price:15,cat:'clothes',img:'/images/clothes/جينز.png'},
  {id:8,name:'حذاء',price:30,cat:'clothes',img:'/images/clothes/حذاء.png'},
  {id:9,name:'هاتف ذكي',price:300,cat:'electronics',img:'/images/electronics/هاتف ذكي.png'},
  {id:10,name:'سماعات بلوتوث',price:20,cat:'electronics',img:'/images/electronics/سماعات بلوتوث.png'},
  {id:11,name:'تلفزيون 43"',price:200,cat:'electronics',img:'/images/electronics/تلفزيون 43.png'},
  {id:12,name:'لابتوب',price:450,cat:'electronics',img:'/images/electronics/لابتوب.png'},
  {id:13,name:'فلتر زيت',price:5,cat:'carparts',img:'/images/carparts/فلتر زيت.png'},
  {id:14,name:'زيت محرك',price:12,cat:'carparts',img:'/images/carparts/زيت محرك.png'},
  {id:15,name:'فحمات بريك',price:18,cat:'carparts',img:'/images/carparts/فحمات بريك.png'},
  {id:16,name:'إطار',price:35,cat:'carparts',img:'/images/carparts/إطار.png'},
];

const CATS = [
  {key:'grocery',label:'بقالة'},
  {key:'clothes',label:'ملابس'},
  {key:'electronics',label:'أجهزة'},
  {key:'carparts',label:'قطع سيارات'},
];

export default function App() {
  const [showCats, setShowCats] = useState(false);
  const [active,setActive] = useState('grocery');
  const [query,setQuery] = useState('');
  const [products,setProducts] = useState(ALL.filter(p => p.cat === 'grocery'));
  const [cart,setCart] = useState([]);
  const [view,setView] = useState('home');
  const [selectedProduct,setSelectedProduct] = useState(null);

  // نتائج البحث
  const searchResults = ALL.filter(p =>
    query.trim() !== '' &&
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const q = query.trim().toLowerCase();
    setProducts(
      ALL.filter(p =>
        p.cat === active &&
        (q === '' || p.name.toLowerCase().includes(q))
      )
    );
  }, [active, query]);

  function addToCart(p){
    setCart(prev => {
      const f = prev.find(x => x.id === p.id);
      if(f) return prev.map(x => x.id === p.id ? {...x, qty:x.qty+1} : x);
      return [...prev, {...p, qty:1}];
    });
  }

  const subtotal = cart.reduce((s,i)=> s + i.price * i.qty, 0);


  return (
    <div>

      {/* الهيدر */}
      <header className="header">
        <div className="container topbar">
          <button 
            onClick={() => {
           
              if(view !== 'shop') setView('shop');
              setShowCats(true);
            }}
            style={{
              background:'#007bff',
              color:'#fff',
              border:'none',
              padding:'8px 14px',
              borderRadius:'8px',
              cursor:'pointer',
              fontSize:'16px'
            }}
          >
            ☰ الفئات
          </button>

          <div className="brand" style={{cursor:'pointer'}} onClick={() => setView('home')}>DOCANTI</div>

          
          <div className="search" style={{ position:'relative' }}>

            <input
              placeholder="ابحث عن منتج..."
              value={query}
              onChange={e=> setQuery(e.target.value)}
            />

           

            
            {query.trim() !== '' && (
              <div className="search-results" style={{
                position:'absolute',
                top:'100%',
                left:0,
                width:'100%',
                background:'#fff',
                borderRadius:'10px',
                boxShadow:'0 8px 20px rgba(0,0,0,0.08)',
                zIndex:99,
                maxHeight:'260px',
                overflowY:'auto',
                marginTop:'6px'
              }}>
                {searchResults.length === 0 ? (
                  <p className="no-results">لا توجد نتائج</p>
                ) : (
                  searchResults.map(p => (
                    <div 
                      className="search-item" 
                      key={p.id}
                      onClick={()=>{
                        setSelectedProduct(p);
                        setView('details');
                        setQuery("");
                                            }}
                      style={{
                        display:'flex',
                        alignItems:'center',
                        padding:'8px',
                        gap:'10px',
                        cursor:'pointer',
                        borderBottom:'1px solid #eee'
                      }}
                    >
                      <img 
                        src={p.img} 
                        alt={p.name} 
                        style={{
                          width:'55px',
                          height:'55px',
                          borderRadius:'8px',
                          objectFit:'cover'
                        }}
                      />
                      <div>
                        <h4 style={{margin:0,fontSize:'14px'}}>{p.name}</h4>
                        <p style={{margin:0,fontSize:'12px',color:'#555'}}>{p.price} دينار</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>
        </div>
      </header>

      
      {view === 'details' && selectedProduct && (
        <ProductDetails 
          product={selectedProduct}
          onBack={() => setView('shop')}
        />
      )}

      
      {view === 'home' && (
        <Home
          products={ALL.slice(0, 8)}   
          onProductClick={(p) => {
            setSelectedProduct(p);
            setView('details');
          }}
        />
      )}

      
      {view === 'shop' && (
        <div className="container">

          
          <div
            style={{
              position:'fixed',
              top:0,
              right: showCats ? 0 : '-260px',
              width:'240px',
              height:'100vh',
              background:'#fff',
              boxShadow:'-3px 0 15px rgba(0,0,0,0.15)',
              padding:'20px',
              display:'flex',
              flexDirection:'column',
              gap:'12px',
              zIndex:2000,
              transition:'right 0.28s ease'
            }}
            aria-hidden={!showCats}
          >
            
            <button 
              onClick={() => setShowCats(false)}
              style={{
                alignSelf:'flex-start',
                background:'transparent',
                border:'none',
                fontSize:'22px',
                cursor:'pointer'
              }}
            >
              ❌
            </button>

            {CATS.map(c => (
              <button 
                key={c.key}
                onClick={()=>{
                  setActive(c.key);
                  setShowCats(false);
                }}
                style={{
                  padding:'10px',
                  borderRadius:'10px',
                  fontSize:'16px',
                  border: active === c.key ? '2px solid #007bff' : '1px solid #ddd',
                  background: active === c.key ? '#e8f1ff' : '#f7f7f7',
                  cursor:'pointer',
                  textAlign:'center'
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          
          <Products 
            products={products}
            addToCart={addToCart}
            onOpenDetails={(p)=>{ setSelectedProduct(p); setView('details'); }}
          />

          
          <div style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:16, marginTop:18}}>
            <div />

            <aside className="sidebar">
              <h4>السلة</h4>

              {cart.length === 0 ? (
                <p>السلة فارغة</p>
              ) : (
                <div>
                  {cart.map(i => (
                    <div 
                      key={i.id} 
                      className="cart-item" 
                      style={{
                        display:'flex',
                        alignItems:'center',
                        gap:'12px',
                        padding:'10px 0',
                        borderBottom:'none'
                      }}
                    >
                      <img 
                        src={i.img} 
                        alt={i.name} 
                        style={{width:'60px',height:'60px',borderRadius:'8px',objectFit:'cover'}}
                      />

                      <div style={{flex:1}}>
                        <div style={{fontWeight:'700',fontSize:'15px'}}>{i.name}</div>
                        <div style={{display:'flex',alignItems:'center',gap:'10px',marginTop:'6px'}}>

                          {/* زر ناقص */}
                          <button 
                            onClick={() => {
                              if(i.qty === 1){
                                setCart(prev => prev.filter(x => x.id !== i.id));
                              } else {
                                setCart(prev => prev.map(x => 
                                  x.id === i.id ? {...x, qty:x.qty - 1} : x
                                ));
                              }
                            }}
                            style={{
                              padding:'4px 10px',
                              border:'1px solid #ddd',
                              borderRadius:'8px',
                              cursor:'pointer',
                              fontSize:'17px',
                              background:'#fff'
                            }}
                          >−</button>

                          {/* العدد */}
                          <span style={{fontSize:'16px',fontWeight:'600'}}>{i.qty}</span>

                          {/* زر زائد */}
                          <button 
                            onClick={() =>
                              setCart(prev => prev.map(x => 
                                x.id === i.id ? {...x, qty:x.qty + 1} : x
                              ))
                            }
                            style={{
                              padding:'4px 10px',
                              border:'1px solid #ddd',
                              borderRadius:'8px',
                              cursor:'pointer',
                              fontSize:'17px',
                              background:'#fff'
                            }}
                          >+</button>

                          {/* زر سلة قمامة */}
                          <button
                            onClick={() => 
                              setCart(prev => prev.filter(x => x.id !== i.id))
                            }
                            style={{
                              marginLeft:'10px',
                              background:'transparent',
                              border:'none',
                              cursor:'pointer',
                              fontSize:'20px',
                            }}
                          >
                            🗑️
                          </button>

                        </div>
                      </div>

                      <div style={{fontWeight:'800'}}>
                        {(i.price * i.qty).toFixed(2)}
                      </div>
                    </div>
                  ))}

                  <div style={{display:'flex', justifyContent:'space-between', marginTop:8, fontWeight:800}}>
                    <span>المجموع</span>
                    <span>{subtotal.toFixed(2)} دينار</span>
                  </div>

                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:12}}>
  
  
  <div 
    style={{
      background:'red',
      color:'#fff',
      padding:'6px 12px',
      borderRadius:'12px',
      fontWeight:'bold',
      fontSize:'15px'
    }}
  >
    {cart.reduce((s,i)=> s + i.qty, 0)} 🛒
  </div>

  <button 
    className="btn btn-primary"
    onClick={()=> setView('checkout')}
    style={{padding:'10px 30px'}}
  >
    الانتقال للدفع
  </button>

</div>

                </div>
              )}
            </aside>
          </div>
        </div>
      )}

      {/* الدفع */}
      {view === 'checkout' && (
        <Checkout 
          cart={cart}
          onDone={() => { setCart([]); setView('shop'); }}
          onBack={() => setView('shop')}
        />
      )}

      <footer className="footer">
        © {new Date().getFullYear()} دكانتي — كل الحقوق محفوظة
      </footer>
    </div>
  );
}
