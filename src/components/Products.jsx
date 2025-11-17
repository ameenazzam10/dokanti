import React from 'react'

export default function Products({ products = [], addToCart = () => {}, onOpenDetails }) {
  return (
    <section>
      <div className="grid">
        {products.map(p=> (
          <article 
            key={p.id} 
            className="card"
            onClick={()=> onOpenDetails(p)}
            style={{ cursor:"pointer" }}
          >
            <img src={p.img} alt={p.name} className="product-img" />
            <h3>{p.name}</h3>
            <div className="price">{p.price} دينار</div>
            <button 
              className="btn btn-primary"
              onClick={(e)=>{ e.stopPropagation(); addToCart(p); }}
            >
              أضف للسلة
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
