import { useState, useEffect, useRef } from 'react'

// ─── Theme palette ────────────────────────────────────────────────────────────

const C = {
  bg:         '#070810',
  card:       '#0F1119',
  cardE:      '#161B28',
  primary:    '#FF5C35',
  primaryDim: 'rgba(255,92,53,0.14)',
  purple:     '#7C3AED',
  purpleDim:  'rgba(124,58,237,0.14)',
  green:      '#22C55E',
  amber:      '#F59E0B',
  red:        '#EF4444',
  sky:        '#38BDF8',
  text:       '#F0F0F5',
  sub:        '#8E8E9A',
  muted:      '#48484F',
  border:     'rgba(255,255,255,0.07)',
  borderHi:   'rgba(255,255,255,0.13)',
}

const FF = { display: "'Plus Jakarta Sans', sans-serif", body: "'Inter', sans-serif" }

// ─── Types ────────────────────────────────────────────────────────────────────

type Screen = 'home' | 'cart' | 'success' | 'tracking' | 'history' | 'profile'

interface Food {
  id: string; name: string; desc: string; cat: string; img: string
  price: number; mrp: number; disc: number
  cal: number; protein: number; fat: number; carbs: number
  rating: number; reviews: number; prepTime: number; ordered: number
  isVeg: boolean; isBest: boolean; isTrend: boolean; isNew: boolean
  spice: number; stock: number; allergens: string[]
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const FOODS: Food[] = [
  { id:'1',  name:'Chicken Biryani',       desc:'Aromatic basmati rice slow-cooked with tender chicken, saffron & whole spices',      cat:'Lunch',      img:'https://images.unsplash.com/photo-1563379091339-03246cf28e7c?w=420&h=300&fit=crop&auto=format', price:149, mrp:199, disc:25, cal:520, protein:28, fat:18, carbs:65, rating:4.8, reviews:1247, prepTime:15, ordered:342, isVeg:false, isBest:true,  isTrend:true,  isNew:false, spice:2, stock:45,  allergens:['Dairy','Gluten'] },
  { id:'2',  name:'Paneer Butter Masala',  desc:'Cottage cheese cubes in a velvety tomato-cream gravy with aromatic spices',          cat:'Lunch',      img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=420&h=300&fit=crop&auto=format', price:129, mrp:159, disc:19, cal:380, protein:15, fat:22, carbs:28, rating:4.6, reviews:892,  prepTime:12, ordered:218, isVeg:true,  isBest:true,  isTrend:false, isNew:false, spice:1, stock:30,  allergens:['Dairy'] },
  { id:'3',  name:'Masala Dosa',           desc:'Crispy golden rice crepe filled with spiced potato masala, sambar & chutneys',       cat:'Breakfast',  img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=420&h=300&fit=crop&auto=format', price:79,  mrp:99,  disc:20, cal:280, protein:8,  fat:12, carbs:42, rating:4.7, reviews:2103, prepTime:8,  ordered:567, isVeg:true,  isBest:true,  isTrend:true,  isNew:false, spice:1, stock:80,  allergens:[] },
  { id:'4',  name:'Veg Zinger Burger',     desc:'Crispy veg patty with jalapeño sauce, fresh lettuce & melted cheese in a brioche',  cat:'Snacks',     img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=420&h=300&fit=crop&auto=format', price:109, mrp:129, disc:15, cal:420, protein:12, fat:18, carbs:55, rating:4.4, reviews:543,  prepTime:10, ordered:187, isVeg:true,  isBest:false, isTrend:true,  isNew:true,  spice:2, stock:25,  allergens:['Gluten','Dairy'] },
  { id:'5',  name:'Dal Makhani',           desc:'Slow-simmered black lentils in a smoky tomato-butter gravy, finished with cream',   cat:'Lunch',      img:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=420&h=300&fit=crop&auto=format', price:99,  mrp:119, disc:17, cal:310, protein:14, fat:16, carbs:35, rating:4.5, reviews:678,  prepTime:10, ordered:145, isVeg:true,  isBest:false, isTrend:false, isNew:false, spice:1, stock:40,  allergens:['Dairy'] },
  { id:'6',  name:'Grilled Chicken Salad', desc:'Chargrilled chicken breast over mixed greens with quinoa, avocado & lemon dressing',cat:'Healthy',    img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=420&h=300&fit=crop&auto=format', price:159, mrp:189, disc:16, cal:260, protein:32, fat:8,  carbs:18, rating:4.6, reviews:421,  prepTime:8,  ordered:98,  isVeg:false, isBest:false, isTrend:false, isNew:false, spice:0, stock:20,  allergens:[] },
  { id:'7',  name:'Filter Coffee',         desc:'South Indian decoction with steamed milk — the quintessential mid-morning ritual',   cat:'Beverages',  img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=420&h=300&fit=crop&auto=format', price:39,  mrp:49,  disc:20, cal:90,  protein:3,  fat:4,  carbs:11, rating:4.9, reviews:3421, prepTime:3,  ordered:891, isVeg:true,  isBest:true,  isTrend:true,  isNew:false, spice:0, stock:200, allergens:['Dairy'] },
  { id:'8',  name:'Pasta Arrabiata',       desc:'Penne in fiery tomato-chilli sauce with fresh basil and a dusting of parmesan',     cat:'Continental',img:'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=420&h=300&fit=crop&auto=format', price:139, mrp:169, disc:18, cal:380, protein:12, fat:10, carbs:62, rating:4.3, reviews:312,  prepTime:12, ordered:76,  isVeg:true,  isBest:false, isTrend:false, isNew:false, spice:2, stock:18,  allergens:['Gluten','Dairy'] },
  { id:'9',  name:'Chicken Club Sandwich', desc:'Triple-decker with grilled chicken, crispy bacon, egg, tomato & chipotle mayo',     cat:'Snacks',     img:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=420&h=300&fit=crop&auto=format', price:119, mrp:149, disc:20, cal:450, protein:26, fat:20, carbs:48, rating:4.5, reviews:567,  prepTime:8,  ordered:203, isVeg:false, isBest:false, isTrend:true,  isNew:false, spice:1, stock:22,  allergens:['Gluten','Eggs'] },
  { id:'10', name:'Fresh Lime Soda',       desc:'Cold-pressed limes over sparkling water with ginger syrup and crushed mint',        cat:'Beverages',  img:'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=420&h=300&fit=crop&auto=format', price:49,  mrp:59,  disc:17, cal:60,  protein:0,  fat:0,  carbs:16, rating:4.7, reviews:892,  prepTime:2,  ordered:445, isVeg:true,  isBest:false, isTrend:true,  isNew:false, spice:0, stock:150, allergens:[] },
  { id:'11', name:'High Protein Bowl',     desc:'Grilled chicken, boiled eggs, chickpeas & quinoa in a bold garlic-herb dressing',  cat:'Healthy',    img:'https://images.unsplash.com/photo-1547592180-85f173d888a5?w=420&h=300&fit=crop&auto=format', price:179, mrp:209, disc:14, cal:420, protein:45, fat:14, carbs:32, rating:4.8, reviews:289,  prepTime:10, ordered:134, isVeg:false, isBest:false, isTrend:false, isNew:true,  spice:0, stock:15,  allergens:['Eggs'] },
  { id:'12', name:'Gulab Jamun',           desc:'Melt-in-mouth milk-solid dumplings soaked in rose & cardamom sugar syrup',         cat:'Desserts',   img:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=420&h=300&fit=crop&auto=format', price:59,  mrp:79,  disc:25, cal:220, protein:4,  fat:8,  carbs:36, rating:4.6, reviews:1089, prepTime:5,  ordered:312, isVeg:true,  isBest:true,  isTrend:false, isNew:false, spice:0, stock:60,  allergens:['Dairy'] },
]

const BANNERS = [
  { id:1, title:"Today's Special",  sub:'30% off on Chicken Biryani', tag:'LIMITED TIME', grad:'linear-gradient(135deg,#FF5C35 0%,#FF8C42 100%)', emoji:'🍛' },
  { id:2, title:'Healthy Week',     sub:'Salads & Bowls starting ₹149',tag:'THIS WEEK',   grad:'linear-gradient(135deg,#16A34A 0%,#059669 100%)', emoji:'🥗' },
  { id:3, title:'Free Dessert',     sub:'On orders above ₹250',       tag:'OFFER',        grad:'linear-gradient(135deg,#7C3AED 0%,#A855F7 100%)', emoji:'🍮' },
  { id:4, title:'Flash Sale ⚡',    sub:'12 PM – 1 PM only!',         tag:'HURRY UP',     grad:'linear-gradient(135deg,#D97706 0%,#F59E0B 100%)', emoji:'⚡' },
  { id:5, title:'Breakfast Combo',  sub:'Dosa + Coffee at just ₹99',  tag:'COMBO',        grad:'linear-gradient(135deg,#0EA5E9 0%,#3B82F6 100%)', emoji:'☕' },
]

const CATS = ['All','Breakfast','Lunch','Snacks','Beverages','Healthy','Desserts','Continental','Veg','Non-Veg']

const ADDONS = [
  { id:'cheese', label:'Extra Cheese', price:20 },
  { id:'sauce',  label:'Extra Sauce',  price:10 },
  { id:'egg',    label:'Extra Egg',    price:25 },
  { id:'paneer', label:'Extra Paneer', price:35 },
]

// ─── Helper atoms ─────────────────────────────────────────────────────────────

function VegDot({ isVeg }: { isVeg: boolean }) {
  return (
    <div style={{ width:18, height:18, border:`1.5px solid ${isVeg ? C.green : C.red}`, borderRadius:3, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
      <div style={{ width:8, height:8, borderRadius:'50%', background: isVeg ? C.green : C.red }} />
    </div>
  )
}

function Spice({ level }: { level: number }) {
  return (
    <div style={{ display:'flex', gap:1 }}>
      {[1,2,3].map(i => <span key={i} style={{ fontSize:9, opacity: i <= level ? 1 : 0.2 }}>🌶</span>)}
    </div>
  )
}

function NutriBadge({ label, val, color }: { label:string; val:string; color:string }) {
  return (
    <div style={{ background:C.cardE, borderRadius:10, padding:'8px 6px', textAlign:'center' }}>
      <div style={{ fontFamily:FF.display, fontSize:17, fontWeight:800, color }}>{val}</div>
      <div style={{ fontSize:9, color:C.muted, fontWeight:600, marginTop:1 }}>kcal</div>
      <div style={{ fontSize:10, color:C.sub, marginTop:1 }}>{label}</div>
    </div>
  )
}

// ─── Qty Control (morphing Add → stepper) ─────────────────────────────────────

function QtyControl({ qty, onAdd, onRemove, size = 'sm' }: {
  qty: number; onAdd: () => void; onRemove: () => void; size?: 'sm' | 'lg'
}) {
  const h  = size === 'lg' ? 44 : 32
  const wOn = size === 'lg' ? 116 : 96
  const wOff = size === 'lg' ? 90 : 72
  const on = qty > 0
  return (
    <div className="add-btn" style={{
      display:'flex', alignItems:'center',
      background: on ? C.primaryDim : C.primary,
      border: on ? `1.5px solid ${C.primary}` : 'none',
      borderRadius:100, overflow:'hidden',
      width: on ? wOn : wOff, height: h,
    }}>
      {on ? (
        <>
          <button onClick={onRemove} style={{ flex:1, height:'100%', background:'none', border:'none', color:C.primary, fontSize:20, fontWeight:700, cursor:'pointer', lineHeight:1 }}>−</button>
          <span style={{ color:C.text, fontSize:14, fontWeight:800, minWidth:22, textAlign:'center', fontFamily:FF.display }}>{qty}</span>
          <button onClick={onAdd}    style={{ flex:1, height:'100%', background:'none', border:'none', color:C.primary, fontSize:20, fontWeight:700, cursor:'pointer', lineHeight:1 }}>+</button>
        </>
      ) : (
        <button onClick={onAdd} style={{ width:'100%', height:'100%', background:'none', border:'none', color:'#fff', fontSize:13, fontWeight:800, cursor:'pointer', letterSpacing:0.8, fontFamily:FF.display }}>ADD</button>
      )}
    </div>
  )
}

// ─── Banner Carousel ──────────────────────────────────────────────────────────

function BannerCarousel() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % BANNERS.length), 3800)
    return () => clearInterval(t)
  }, [])
  return (
    <div style={{ padding:'0 20px' }}>
      <div style={{ borderRadius:22, overflow:'hidden', position:'relative', height:148 }}>
        {BANNERS.map((b, i) => (
          <div key={b.id} style={{
            position:'absolute', inset:0,
            background: b.grad,
            display:'flex', alignItems:'center', padding:'20px 22px', gap:14,
            transition:'opacity 0.55s ease, transform 0.55s ease',
            opacity: i === active ? 1 : 0,
            transform: i === active ? 'translateX(0)' : i < active ? 'translateX(-18px)' : 'translateX(18px)',
            pointerEvents: i === active ? 'auto' : 'none',
          }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:10, fontWeight:800, color:'rgba(255,255,255,0.7)', letterSpacing:2, marginBottom:5 }}>{b.tag}</div>
              <div style={{ fontFamily:FF.display, fontSize:23, fontWeight:800, color:'#fff', lineHeight:1.2, marginBottom:6 }}>{b.title}</div>
              <div style={{ fontSize:13, color:'rgba(255,255,255,0.85)', fontWeight:500, marginBottom:12 }}>{b.sub}</div>
              <button style={{ background:'rgba(255,255,255,0.22)', border:'1px solid rgba(255,255,255,0.4)', color:'#fff', borderRadius:100, padding:'5px 16px', fontSize:12, fontWeight:700, cursor:'pointer' }}>
                Order Now →
              </button>
            </div>
            <div style={{ fontSize:64, flexShrink:0, filter:'drop-shadow(0 4px 16px rgba(0,0,0,0.3))' }}>{b.emoji}</div>
          </div>
        ))}
        <div style={{ position:'absolute', bottom:10, right:12, display:'flex', gap:5 }}>
          {BANNERS.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              width: i === active ? 22 : 6, height:6,
              borderRadius:3,
              background: i === active ? '#fff' : 'rgba(255,255,255,0.35)',
              border:'none', cursor:'pointer', padding:0,
              transition:'all 0.3s ease',
            }} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Category Strip ───────────────────────────────────────────────────────────

function CategoryStrip({ active, onChange }: { active: string; onChange: (c: string) => void }) {
  return (
    <div style={{ overflowX:'auto', display:'flex', gap:8, padding:'0 20px' }}>
      {CATS.map(cat => {
        const on = cat === active
        return (
          <button key={cat} className="chip-btn" onClick={() => onChange(cat)} style={{
            flexShrink:0, padding:'8px 16px', borderRadius:100,
            border: on ? 'none' : `1px solid ${C.border}`,
            background: on ? C.primary : C.card,
            color: on ? '#fff' : C.sub,
            fontSize:13, fontWeight: on ? 700 : 500,
            cursor:'pointer', whiteSpace:'nowrap',
            fontFamily: FF.body,
            boxShadow: on ? `0 4px 14px rgba(255,92,53,0.35)` : 'none',
            transition:'all 0.25s ease',
          }}>{cat}</button>
        )
      })}
    </div>
  )
}

// ─── Header ──────────────────────────────────────────────────────────────────

function Header({ cartCount, onCartOpen }: { cartCount: number; onCartOpen: () => void }) {
  const [shake, setShake] = useState(false)
  const [time, setTime] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t) }, [])
  const h = time.getHours()
  const greeting = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening'
  const meal     = h < 10 ? '🍳 Breakfast' : h < 15 ? '🍱 Lunch' : h < 18 ? '🧃 Snacks' : '🌙 Dinner'

  const triggerShake = () => { setShake(true); setTimeout(() => setShake(false), 600) }

  return (
    <div style={{ padding:'18px 20px 12px', background: C.bg }}>
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:12, color:C.sub, fontWeight:500, marginBottom:2 }}>TechCorp HQ  ·  {meal}</div>
          <div style={{ fontFamily:FF.display, fontSize:23, fontWeight:800, color:C.text, letterSpacing:-0.3 }}>
            {greeting}, Arjun 👋
          </div>
          <div style={{ fontSize:12, color:C.muted, marginTop:3 }}>
            {time.toLocaleDateString('en-IN',{ weekday:'long', day:'numeric', month:'short' })}
            {'  ·  '}
            {time.toLocaleTimeString('en-IN',{ hour:'2-digit', minute:'2-digit' })}
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <button onClick={triggerShake} className={shake ? 'anim-shake' : ''} style={{
            width:40, height:40, borderRadius:13, background:C.card, border:`1px solid ${C.border}`,
            display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:18, position:'relative',
          }}>
            🔔
            <span style={{ position:'absolute', top:7, right:7, width:7, height:7, background:C.red, borderRadius:'50%', border:`2px solid ${C.bg}` }} />
          </button>
          <button onClick={onCartOpen} style={{
            width:40, height:40, borderRadius:13, background:C.card, border:`1px solid ${C.border}`,
            display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:18, position:'relative',
          }}>
            🛒
            {cartCount > 0 && (
              <span className="anim-pop" style={{
                position:'absolute', top:-7, right:-7,
                minWidth:18, height:18, background:C.primary, borderRadius:20,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:10, fontWeight:800, color:'#fff', padding:'0 4px',
                border:`2px solid ${C.bg}`,
              }}>{cartCount > 9 ? '9+' : cartCount}</span>
            )}
          </button>
          <div style={{
            width:40, height:40, borderRadius:14,
            background:`linear-gradient(135deg,${C.primary},#FF8C42)`,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:FF.display, fontWeight:800, fontSize:17, color:'#fff', cursor:'pointer',
          }}>A</div>
        </div>
      </div>
      {/* Smart status pills */}
      <div style={{ display:'flex', gap:8, marginTop:12, overflowX:'auto' }}>
        {[
          { icon:'🏋️', label:`42g protein today`,  color:C.green },
          { icon:'💰', label:`₹280 budget left`,   color:C.amber },
          { icon:'⚡', label:`Kitchen: Busy`,       color:C.primary },
          { icon:'⭐', label:`Daily score: 7.2`,    color:C.sky },
        ].map(p => (
          <div key={p.label} style={{
            flexShrink:0, display:'flex', alignItems:'center', gap:5,
            background:C.card, border:`1px solid ${C.border}`, borderRadius:100, padding:'5px 12px', cursor:'pointer',
            transition:'border-color 0.2s',
          }}>
            <span style={{ fontSize:11 }}>{p.icon}</span>
            <span style={{ fontSize:11, fontWeight:600, color:p.color, whiteSpace:'nowrap' }}>{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Search Bar ───────────────────────────────────────────────────────────────

function SearchBar() {
  const [focused, setFocused] = useState(false)
  const [query,   setQuery]   = useState('')
  const hits = query ? FOODS.filter(f => f.name.toLowerCase().includes(query.toLowerCase())).slice(0,4) : []

  return (
    <div style={{ padding:'8px 20px', position:'relative', zIndex:30 }}>
      <div style={{
        display:'flex', alignItems:'center', gap:11,
        background: C.card, borderRadius:16, padding:'11px 16px',
        border:`1.5px solid ${focused ? C.primary : C.border}`,
        boxShadow: focused ? `0 0 0 3px ${C.primaryDim}` : 'none',
        transition:'border-color 0.25s, box-shadow 0.25s',
      }}>
        <span style={{ fontSize:17 }}>🔍</span>
        <input
          value={query} onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 180)}
          placeholder="Search biryani, coffee, dosa..."
          style={{ flex:1, background:'none', border:'none', outline:'none', color:C.text, fontSize:14, fontFamily:FF.body }}
        />
        <button style={{ background:'none', border:'none', fontSize:17, cursor:'pointer', color:C.sub }}>🎙️</button>
      </div>

      {focused && hits.length > 0 && (
        <div className="anim-fade-in" style={{
          position:'absolute', top:'calc(100% - 4px)', left:20, right:20,
          background:C.cardE, borderRadius:16,
          border:`1px solid ${C.borderHi}`, boxShadow:'0 24px 64px rgba(0,0,0,0.55)', overflow:'hidden', zIndex:50,
        }}>
          {hits.map((f, i) => (
            <div key={f.id} style={{
              display:'flex', alignItems:'center', gap:12, padding:'11px 16px',
              cursor:'pointer', borderBottom: i < hits.length-1 ? `1px solid ${C.border}` : 'none',
              transition:'background 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = C.card}
            onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = ''}
            >
              <img src={f.img} alt={f.name} style={{ width:42, height:42, borderRadius:10, objectFit:'cover' }} />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:14, color:C.text }}>{f.name}</div>
                <div style={{ fontSize:12, color:C.sub }}>₹{f.price}  ·  {f.prepTime} min</div>
              </div>
              <VegDot isVeg={f.isVeg} />
            </div>
          ))}
        </div>
      )}

      {focused && !query && (
        <div className="anim-fade-in" style={{
          position:'absolute', top:'calc(100% - 4px)', left:20, right:20,
          background:C.cardE, borderRadius:16, padding:'16px',
          border:`1px solid ${C.borderHi}`, boxShadow:'0 24px 64px rgba(0,0,0,0.55)', zIndex:50,
        }}>
          <div style={{ fontSize:10, fontWeight:800, color:C.muted, letterSpacing:1.5, marginBottom:10 }}>TRENDING NOW</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {['Biryani','Filter Coffee','Masala Dosa','Protein Bowl','Gulab Jamun','Pasta'].map(t => (
              <span key={t} onClick={() => setQuery(t)} style={{
                background:C.card, border:`1px solid ${C.border}`, borderRadius:100,
                padding:'6px 14px', fontSize:13, color:C.text, cursor:'pointer', transition:'all 0.15s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLSpanElement).style.background = C.primaryDim; (e.currentTarget as HTMLSpanElement).style.borderColor = C.primary; (e.currentTarget as HTMLSpanElement).style.color = C.primary }}
              onMouseLeave={e => { (e.currentTarget as HTMLSpanElement).style.background = C.card;       (e.currentTarget as HTMLSpanElement).style.borderColor = C.border;  (e.currentTarget as HTMLSpanElement).style.color = C.text }}
              >{t}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHdr({ title, sub, emoji }: { title:string; sub?:string; emoji?:string }) {
  return (
    <div style={{ padding:'18px 20px 10px', display:'flex', alignItems:'flex-end', justifyContent:'space-between' }}>
      <div>
        <div style={{ fontFamily:FF.display, fontSize:19, fontWeight:800, color:C.text }}>
          {emoji && <span style={{ marginRight:6 }}>{emoji}</span>}{title}
        </div>
        {sub && <div style={{ fontSize:12, color:C.sub, marginTop:2 }}>{sub}</div>}
      </div>
      <button style={{ fontSize:13, color:C.primary, fontWeight:600, background:'none', border:'none', cursor:'pointer' }}>See all</button>
    </div>
  )
}

// ─── Food Card ────────────────────────────────────────────────────────────────

function FoodCard({ food, qty, onAdd, onRemove, onFav, isFav, onDetail }: {
  food:Food; qty:number; onAdd:()=>void; onRemove:()=>void; onFav:()=>void; isFav:boolean; onDetail:()=>void
}) {
  const [loaded, setLoaded] = useState(false)
  const [heartAnim, setHeartAnim] = useState(false)

  const handleFav = () => { setHeartAnim(true); setTimeout(() => setHeartAnim(false), 450); onFav() }

  return (
    <div className="food-card-inner" style={{ background:C.card, borderRadius:20, overflow:'hidden', border:`1px solid ${C.border}`, position:'relative', cursor:'pointer' }}>
      {/* Image */}
      <div style={{ position:'relative', height:155, background:C.cardE }} onClick={onDetail}>
        {!loaded && <div className="shimmer" style={{ position:'absolute', inset:0 }} />}
        <img src={food.img} alt={food.name} onLoad={() => setLoaded(true)}
          style={{ width:'100%', height:'100%', objectFit:'cover', display: loaded ? 'block' : 'none', transition:'transform 0.3s ease' }} />
        {/* Badges */}
        <div style={{ position:'absolute', top:10, left:10, display:'flex', flexDirection:'column', gap:4 }}>
          {food.disc > 0 && <span style={{ background:C.primary, color:'#fff', fontSize:9, fontWeight:800, padding:'2px 8px', borderRadius:20 }}>{food.disc}% OFF</span>}
          {food.isBest && <span style={{ background:'rgba(0,0,0,0.65)', color:'#FFD700', fontSize:9, fontWeight:700, padding:'2px 8px', borderRadius:20, backdropFilter:'blur(8px)' }}>⭐ BEST</span>}
          {food.isNew  && <span style={{ background:C.purple, color:'#fff', fontSize:9, fontWeight:800, padding:'2px 8px', borderRadius:20 }}>NEW</span>}
          {food.isTrend && !food.isBest && <span style={{ background:'rgba(0,0,0,0.65)', color:C.primary, fontSize:9, fontWeight:700, padding:'2px 8px', borderRadius:20, backdropFilter:'blur(8px)' }}>🔥 HOT</span>}
        </div>
        {/* Fav */}
        <button onClick={e => { e.stopPropagation(); handleFav() }}
          className={heartAnim ? 'anim-heart' : ''}
          style={{ position:'absolute', top:9, right:9, width:31, height:31, borderRadius:'50%', background:'rgba(0,0,0,0.5)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(10px)', fontSize:14 }}>
          {isFav ? '❤️' : '🤍'}
        </button>
        {/* Ordered count */}
        {food.ordered > 100 && (
          <div style={{ position:'absolute', bottom:8, left:9, background:'rgba(0,0,0,0.65)', backdropFilter:'blur(6px)', borderRadius:20, padding:'2px 9px' }}>
            <span style={{ color:'#fff', fontSize:9, fontWeight:600 }}>🔥 {food.ordered} ordered today</span>
          </div>
        )}
      </div>
      {/* Body */}
      <div style={{ padding:'11px 13px', display:'flex', flexDirection:'column', gap:7 }} onClick={onDetail}>
        <div style={{ display:'flex', alignItems:'center', gap:5 }}>
          <VegDot isVeg={food.isVeg} />
          {food.spice > 0 && <Spice level={food.spice} />}
        </div>
        <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text, lineHeight:1.25 }}>{food.name}</div>
        <div style={{ fontSize:11, color:C.sub, lineHeight:1.4, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{food.desc}</div>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <span style={{ fontSize:11, color:C.sub }}>⭐ <span style={{ color:C.text, fontWeight:600 }}>{food.rating}</span></span>
          <span style={{ fontSize:11, color:C.sub }}>⏱ {food.prepTime}m</span>
          <span style={{ fontSize:11, color:C.green, fontWeight:600 }}>🔥{food.cal}</span>
        </div>
        {/* Macro pills */}
        <div style={{ display:'flex', gap:5 }}>
          {[['P', food.protein+'g'], ['F', food.fat+'g'], ['C', food.carbs+'g']].map(([k,v]) => (
            <span key={k} style={{ background:C.cardE, borderRadius:10, padding:'2px 7px', fontSize:10, color:C.sub }}>
              <span style={{ color:C.text, fontWeight:700 }}>{v}</span> {k}
            </span>
          ))}
        </div>
      </div>
      {/* Price + CTA */}
      <div style={{ padding:'0 13px 13px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <span style={{ fontFamily:FF.display, fontSize:18, fontWeight:800, color:C.text }}>₹{food.price}</span>
          {food.disc > 0 && <span style={{ fontSize:12, color:C.muted, textDecoration:'line-through', marginLeft:5 }}>₹{food.mrp}</span>}
        </div>
        <QtyControl qty={qty} onAdd={onAdd} onRemove={onRemove} />
      </div>
    </div>
  )
}

// ─── Food Detail Modal ────────────────────────────────────────────────────────

function FoodDetailModal({ food, qty, onAdd, onRemove, onFav, isFav, onClose, onAddToCart }: {
  food:Food; qty:number; onAdd:()=>void; onRemove:()=>void; onFav:()=>void; isFav:boolean
  onClose:()=>void; onAddToCart:()=>void
}) {
  const [addons,  setAddons]  = useState<string[]>([])
  const [spice,   setSpice]   = useState<'mild'|'medium'|'hot'>('medium')
  const [note,    setNote]    = useState('')
  const addonTotal = addons.reduce((s,id) => s + (ADDONS.find(a=>a.id===id)?.price||0), 0)

  const toggleAddon = (id:string) => setAddons(p => p.includes(id) ? p.filter(a=>a!==id) : [...p,id])

  return (
    <div style={{ position:'fixed', inset:0, zIndex:100, display:'flex', flexDirection:'column', justifyContent:'flex-end' }}>
      <div onClick={onClose} style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.72)', backdropFilter:'blur(6px)' }} />
      <div className="anim-slide-up" style={{
        position:'relative', background:C.card, borderRadius:'26px 26px 0 0',
        maxHeight:'93vh', overflowY:'auto',
      }}>
        {/* Handle */}
        <div style={{ display:'flex', justifyContent:'center', paddingTop:12, paddingBottom:6 }}>
          <div style={{ width:38, height:4, background:C.border, borderRadius:2 }} />
        </div>
        {/* Hero */}
        <div style={{ position:'relative', height:226 }}>
          <img src={food.img} alt={food.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(15,17,25,0.95) 0%, rgba(15,17,25,0.2) 55%, transparent 100%)' }} />
          <button onClick={onClose} style={{ position:'absolute', top:14, right:14, width:34, height:34, borderRadius:'50%', background:'rgba(0,0,0,0.55)', border:'none', color:'#fff', fontSize:18, cursor:'pointer', backdropFilter:'blur(10px)', display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
          <button onClick={onFav}   style={{ position:'absolute', top:14, left:14,  width:34, height:34, borderRadius:'50%', background:'rgba(0,0,0,0.55)', border:'none', fontSize:17, cursor:'pointer', backdropFilter:'blur(10px)', display:'flex', alignItems:'center', justifyContent:'center' }}>{isFav?'❤️':'🤍'}</button>
          <div style={{ position:'absolute', bottom:14, left:18, right:18 }}>
            <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:5 }}>
              <VegDot isVeg={food.isVeg} />
              {food.isBest && <span style={{ background:'rgba(255,215,0,0.18)', color:'#FFD700', fontSize:10, fontWeight:700, padding:'2px 10px', borderRadius:20, border:'1px solid rgba(255,215,0,0.3)' }}>⭐ BEST SELLER</span>}
              {food.disc > 0 && <span style={{ background:C.primary, color:'#fff', fontSize:10, fontWeight:700, padding:'2px 10px', borderRadius:20 }}>{food.disc}% OFF</span>}
            </div>
            <div style={{ fontFamily:FF.display, fontSize:25, fontWeight:800, color:'#fff', letterSpacing:-0.3 }}>{food.name}</div>
          </div>
        </div>
        <div style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:18 }}>
          {/* Meta */}
          <div>
            <p style={{ fontSize:14, color:C.sub, lineHeight:1.65, margin:'0 0 12px' }}>{food.desc}</p>
            <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
              {[
                { icon:'⭐', val:`${food.rating}  (${food.reviews.toLocaleString()} reviews)` },
                { icon:'⏱',  val:`${food.prepTime} min prep time` },
                { icon:'📦', val:`${food.stock} left in stock` },
              ].map(m => (
                <span key={m.icon} style={{ fontSize:13, color:C.sub, display:'flex', alignItems:'center', gap:4 }}>
                  {m.icon} <span style={{ color:C.text, fontWeight:500 }}>{m.val}</span>
                </span>
              ))}
            </div>
            {food.allergens.length > 0 && (
              <div style={{ marginTop:8, fontSize:12, color:C.amber }}>⚠️ Contains: {food.allergens.join(', ')}</div>
            )}
          </div>
          {/* Nutrition */}
          <div style={{ background:C.cardE, borderRadius:18, padding:'16px' }}>
            <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text, marginBottom:12 }}>Nutrition Facts  <span style={{ color:C.sub, fontWeight:400, fontSize:12 }}>per serving</span></div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:8 }}>
              <NutriBadge label="Calories" val={String(food.cal)}    color={C.primary} />
              <NutriBadge label="Protein"  val={`${food.protein}g`}  color={C.green} />
              <NutriBadge label="Fat"      val={`${food.fat}g`}      color={C.amber} />
              <NutriBadge label="Carbs"    val={`${food.carbs}g`}    color={C.sky} />
            </div>
          </div>
          {/* Spice */}
          <div>
            <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text, marginBottom:10 }}>Spice Level</div>
            <div style={{ display:'flex', gap:8 }}>
              {([['mild','Mild 🌶','No heat'],['medium','Medium 🌶🌶','Balanced'],['hot','Extra Hot 🌶🌶🌶','Fiery!']] as const).map(([id,lbl,sub]) => (
                <button key={id} onClick={() => setSpice(id)} style={{
                  flex:1, padding:'9px 4px', borderRadius:12, cursor:'pointer',
                  border: spice===id ? `2px solid ${C.primary}` : `1px solid ${C.border}`,
                  background: spice===id ? C.primaryDim : C.cardE,
                  transition:'all 0.22s ease',
                }}>
                  <div style={{ fontSize:12, fontWeight:700, color: spice===id ? C.primary : C.text }}>{lbl}</div>
                  <div style={{ fontSize:10, color:C.sub, marginTop:2 }}>{sub}</div>
                </button>
              ))}
            </div>
          </div>
          {/* Addons */}
          <div>
            <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text, marginBottom:10 }}>Extra Addons</div>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {ADDONS.map(a => {
                const on = addons.includes(a.id)
                return (
                  <div key={a.id} onClick={() => toggleAddon(a.id)} style={{
                    display:'flex', alignItems:'center', justifyContent:'space-between',
                    padding:'12px 14px', borderRadius:13, cursor:'pointer',
                    background: on ? C.primaryDim : C.cardE,
                    border: on ? `1.5px solid ${C.primary}` : `1px solid ${C.border}`,
                    transition:'all 0.22s ease',
                  }}>
                    <span style={{ fontSize:14, fontWeight:500, color: on ? C.primary : C.text }}>{a.label}</span>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <span style={{ fontSize:13, fontWeight:700, color:C.sub }}>+₹{a.price}</span>
                      <div style={{
                        width:22, height:22, borderRadius:6,
                        border:`2px solid ${on ? C.primary : C.border}`,
                        background: on ? C.primary : 'transparent',
                        display:'flex', alignItems:'center', justifyContent:'center',
                        transition:'all 0.2s ease',
                      }}>
                        {on && <span style={{ color:'#fff', fontSize:12, fontWeight:800 }}>✓</span>}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          {/* Note */}
          <div>
            <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text, marginBottom:10 }}>Special Instructions</div>
            <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="E.g. No onions, less salt, extra spicy..." rows={2}
              style={{ width:'100%', background:C.cardE, border:`1px solid ${C.border}`, borderRadius:12, padding:'12px 14px', color:C.text, fontSize:13, fontFamily:FF.body, resize:'none', outline:'none', boxSizing:'border-box' }} />
          </div>
          {/* CTA */}
          <div style={{ display:'flex', gap:12, paddingBottom:8 }}>
            <QtyControl qty={qty} onAdd={onAdd} onRemove={onRemove} size="lg" />
            <button className="btn-primary" onClick={onAddToCart} style={{
              flex:1, height:44, background:`linear-gradient(135deg,${C.primary},#FF8C42)`,
              border:'none', borderRadius:100, color:'#fff',
              fontFamily:FF.display, fontSize:15, fontWeight:800, cursor:'pointer',
              display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              boxShadow:`0 8px 24px rgba(255,92,53,0.4)`,
            }}>
              Add to Cart  <span style={{ opacity:0.85, fontWeight:500 }}>₹{food.price + addonTotal}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Cart Page ────────────────────────────────────────────────────────────────

function CartPage({ cart, onQtyChange, onCheckout, onBack }: {
  cart:Record<string,{qty:number}>; onQtyChange:(id:string,d:number)=>void; onCheckout:()=>void; onBack:()=>void
}) {
  const [coupon,  setCoupon]  = useState('')
  const [applied, setApplied] = useState(false)
  const [pay,     setPay]     = useState('payroll')

  const items     = FOODS.filter(f => (cart[f.id]?.qty ?? 0) > 0)
  const subtotal  = items.reduce((s,f) => s + f.price * cart[f.id].qty, 0)
  const savings   = items.reduce((s,f) => s + (f.mrp - f.price) * cart[f.id].qty, 0)
  const empDisc   = Math.round(subtotal * 0.05)
  const couponAmt = applied ? Math.round(subtotal * 0.1) : 0
  const gst       = Math.round((subtotal - empDisc - couponAmt) * 0.05)
  const total     = subtotal - empDisc - couponAmt + gst

  if (items.length === 0) return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px 24px', textAlign:'center' }}>
      <div className="anim-float" style={{ fontSize:72, marginBottom:18 }}>🛒</div>
      <div style={{ fontFamily:FF.display, fontSize:22, fontWeight:800, color:C.text, marginBottom:8 }}>Your cart is empty</div>
      <div style={{ fontSize:14, color:C.sub, marginBottom:24 }}>Add something delicious to fuel your day!</div>
      <button onClick={onBack} className="btn-primary" style={{ background:C.primary, color:'#fff', border:'none', borderRadius:100, padding:'13px 32px', fontSize:15, fontWeight:700, cursor:'pointer', boxShadow:`0 8px 24px rgba(255,92,53,0.35)` }}>Browse Menu</button>
    </div>
  )

  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:80 }}>
      <div style={{ padding:'16px 20px', display:'flex', alignItems:'center', gap:12, borderBottom:`1px solid ${C.border}` }}>
        <button onClick={onBack} style={{ width:36, height:36, borderRadius:12, background:C.card, border:`1px solid ${C.border}`, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:18 }}>←</button>
        <div>
          <div style={{ fontFamily:FF.display, fontSize:18, fontWeight:800, color:C.text }}>Your Cart</div>
          <div style={{ fontSize:12, color:C.sub }}>{items.length} item{items.length>1?'s':''} · Est. pickup 15–20 min</div>
        </div>
      </div>

      <div style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
        {items.map(f => (
          <div key={f.id} className="anim-fade-in" style={{ display:'flex', gap:12, background:C.card, borderRadius:16, padding:12, border:`1px solid ${C.border}` }}>
            <img src={f.img} alt={f.name} style={{ width:72, height:72, borderRadius:13, objectFit:'cover', flexShrink:0 }} />
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:6 }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:5, marginBottom:2 }}>
                    <VegDot isVeg={f.isVeg} />
                    <div style={{ fontWeight:700, fontSize:14, color:C.text, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{f.name}</div>
                  </div>
                  <div style={{ fontSize:11, color:C.sub }}>{f.cal} kcal · {f.protein}g protein</div>
                </div>
                <button onClick={() => onQtyChange(f.id, -cart[f.id].qty)} style={{ fontSize:11, color:C.red, background:'none', border:'none', cursor:'pointer', padding:'2px 6px', flexShrink:0 }}>✕ Remove</button>
              </div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:10 }}>
                <QtyControl qty={cart[f.id].qty} onAdd={() => onQtyChange(f.id,1)} onRemove={() => onQtyChange(f.id,-1)} />
                <span style={{ fontFamily:FF.display, fontWeight:800, fontSize:16, color:C.text }}>₹{f.price * cart[f.id].qty}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coupon */}
      <div style={{ padding:'0 20px 16px' }}>
        <div style={{ background:C.card, borderRadius:18, padding:'16px', border:`1px solid ${C.border}` }}>
          <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text, marginBottom:12 }}>🎁 Apply Coupon</div>
          <div style={{ display:'flex', gap:8 }}>
            <input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="Enter code (try HRMS10)"
              style={{ flex:1, background:C.cardE, border:`1px solid ${C.border}`, borderRadius:12, padding:'10px 14px', color:C.text, fontSize:13, fontFamily:FF.body, outline:'none' }} />
            <button onClick={() => { if (coupon === 'HRMS10') setApplied(true) }} style={{
              background: applied ? C.green : C.primary, color:'#fff', border:'none', borderRadius:12, padding:'10px 18px',
              fontSize:13, fontWeight:700, cursor:'pointer', whiteSpace:'nowrap', transition:'background 0.25s',
            }}>{applied ? '✓ Applied' : 'Apply'}</button>
          </div>
          {applied && <div style={{ marginTop:8, fontSize:12, color:C.green, fontWeight:600 }}>🎉 ₹{couponAmt} saved with HRMS10!</div>}
          <div style={{ display:'flex', gap:6, marginTop:10, overflowX:'auto' }}>
            {[{code:'HRMS10',lbl:'10% off'},{code:'FIRST50',lbl:'₹50 off'},{code:'HEALTH',lbl:'Salad 20%'}].map(c => (
              <button key={c.code} onClick={() => { setCoupon(c.code); if(c.code==='HRMS10') setApplied(true) }}
                style={{ flexShrink:0, background:C.primaryDim, border:`1px dashed ${C.primary}`, borderRadius:100, padding:'4px 12px', fontSize:11, fontWeight:700, color:C.primary, cursor:'pointer' }}>
                {c.code} · {c.lbl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Payment */}
      <div style={{ padding:'0 20px 16px' }}>
        <div style={{ background:C.card, borderRadius:18, padding:'16px', border:`1px solid ${C.border}` }}>
          <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text, marginBottom:12 }}>💳 Payment Method</div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {[
              { id:'payroll', label:'Payroll Deduction', sub:'Auto-deducted from salary', icon:'💼' },
              { id:'wallet',  label:'Canteen Wallet',    sub:'Balance: ₹450',             icon:'👝' },
              { id:'upi',     label:'UPI / Net Banking', sub:'GPay, PhonePe, BHIM',       icon:'📱' },
              { id:'cash',    label:'Cash at Counter',   sub:'Pay when you pick up',      icon:'💵' },
            ].map(m => (
              <div key={m.id} onClick={() => setPay(m.id)} style={{
                display:'flex', alignItems:'center', gap:12, padding:'10px 12px', borderRadius:12, cursor:'pointer',
                background: pay===m.id ? C.primaryDim : C.cardE,
                border: pay===m.id ? `1.5px solid ${C.primary}` : `1px solid ${C.border}`,
                transition:'all 0.22s ease',
              }}>
                <span style={{ fontSize:20 }}>{m.icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600, color: pay===m.id ? C.primary : C.text }}>{m.label}</div>
                  <div style={{ fontSize:11, color:C.sub }}>{m.sub}</div>
                </div>
                <div style={{ width:18, height:18, borderRadius:'50%', border:`2px solid ${pay===m.id?C.primary:C.border}`, display:'flex', alignItems:'center', justifyContent:'center', transition:'border-color 0.2s' }}>
                  {pay===m.id && <div style={{ width:8, height:8, borderRadius:'50%', background:C.primary }} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bill */}
      <div style={{ padding:'0 20px 20px' }}>
        <div style={{ background:C.card, borderRadius:18, padding:'16px', border:`1px solid ${C.border}` }}>
          <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text, marginBottom:14 }}>Bill Summary</div>
          {[
            { label:'Subtotal',           val:`₹${subtotal}`,               col:'' },
            { label:'Item Savings',       val:`−₹${savings}`,               col:C.green },
            { label:'Employee Discount (5%)', val:`−₹${empDisc}`,          col:C.green },
            ...(applied ? [{ label:`Coupon (HRMS10)`, val:`−₹${couponAmt}`, col:C.green }] : []),
            { label:'GST (5%)',           val:`₹${gst}`,                    col:'' },
          ].map(r => (
            <div key={r.label} style={{ display:'flex', justifyContent:'space-between', marginBottom:9 }}>
              <span style={{ fontSize:13, color:C.sub }}>{r.label}</span>
              <span style={{ fontSize:13, fontWeight:600, color: r.col || C.text }}>{r.val}</span>
            </div>
          ))}
          <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:12, marginTop:4, display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
            <span style={{ fontFamily:FF.display, fontSize:16, fontWeight:800, color:C.text }}>Total</span>
            <span style={{ fontFamily:FF.display, fontSize:22, fontWeight:800, color:C.primary }}>₹{total}</span>
          </div>
          <div style={{ marginTop:4, fontSize:12, color:C.green, textAlign:'right', fontWeight:600 }}>
            You save ₹{savings + empDisc + couponAmt} on this order 🎉
          </div>
        </div>
      </div>

      {/* Checkout button */}
      <div style={{ position:'fixed', bottom:64, left:'50%', transform:'translateX(-50%)', width:'100%', maxWidth:430, padding:'0 20px 16px', background:`linear-gradient(to top,${C.bg} 75%,transparent)`, zIndex:20 }}>
        <button className="btn-primary" onClick={onCheckout} style={{
          width:'100%', height:52, background:`linear-gradient(135deg,${C.primary},#FF8C42)`,
          border:'none', borderRadius:16, color:'#fff',
          fontFamily:FF.display, fontSize:16, fontWeight:800, cursor:'pointer',
          boxShadow:`0 10px 32px rgba(255,92,53,0.4)`,
          display:'flex', alignItems:'center', justifyContent:'center', gap:8,
        }}>
          Confirm Order  ·  ₹{total}
        </button>
      </div>
    </div>
  )
}

// ─── Order Success ────────────────────────────────────────────────────────────

function OrderSuccess({ onTrack, onHome }: { onTrack:()=>void; onHome:()=>void }) {
  const token   = 'A-' + String(Math.floor(Math.random()*90+10))
  const orderId = 'ORD' + Date.now().toString().slice(-8)

  return (
    <div style={{ flex:1, overflowY:'auto', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px 24px', textAlign:'center' }}>
      {/* Animated check */}
      <div className="anim-circle" style={{ width:120, height:120, borderRadius:'50%', background:`linear-gradient(135deg,${C.green},#16A34A)`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 0 0 20px rgba(34,197,94,0.1),0 0 0 42px rgba(34,197,94,0.05)`, marginBottom:24 }}>
        <svg width="58" height="58" viewBox="0 0 58 58" fill="none">
          <path d="M14 29L25 40L44 18" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
            style={{ strokeDasharray:80, strokeDashoffset:80, animation:'checkDraw 0.65s 0.25s ease forwards' }} />
        </svg>
      </div>

      <div className="anim-fade-in" style={{ animationDelay:'0.3s', width:'100%', maxWidth:340 }}>
        <div style={{ fontFamily:FF.display, fontSize:27, fontWeight:800, color:C.text, marginBottom:6 }}>Order Placed! 🎉</div>
        <div style={{ fontSize:14, color:C.sub, marginBottom:24 }}>Your food is being prepared with love</div>

        <div style={{ background:C.card, borderRadius:22, padding:'20px', border:`1px solid ${C.border}`, marginBottom:16 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:12 }}>
            {[
              { label:'Order ID',     val:orderId,     big:false },
              { label:'Pickup Token', val:token,       big:true  },
              { label:'Counter',      val:'Counter B', big:false },
              { label:'Ready In',     val:'~15 min',   big:false },
            ].map(d => (
              <div key={d.label} style={{ background:C.cardE, borderRadius:13, padding:'12px 8px', textAlign:'center' }}>
                <div style={{ fontSize:11, color:C.sub, marginBottom:5 }}>{d.label}</div>
                <div style={{ fontFamily:FF.display, fontSize: d.big ? 28 : 13, fontWeight:800, color: d.big ? C.primary : d.label==='Ready In' ? C.green : C.text }}>{d.val}</div>
              </div>
            ))}
          </div>
          {/* QR mockup */}
          <div style={{ background:C.cardE, borderRadius:13, padding:'14px', display:'flex', flexDirection:'column', alignItems:'center' }}>
            <div style={{ width:84, height:84, background:'#fff', borderRadius:8, display:'grid', gridTemplateColumns:'repeat(8,1fr)', gap:1.5, padding:7 }}>
              {Array.from({length:64},(_,i) => <div key={i} style={{ background: ([0,1,2,5,6,7,8,15,16,23,48,55,56,57,62,63].includes(i)||Math.random()>0.55) ? '#111' : '#fff', borderRadius:1 }} />)}
            </div>
            <div style={{ fontSize:11, color:C.sub, marginTop:8, fontWeight:500 }}>Show QR code at counter</div>
          </div>
        </div>

        <div style={{ display:'flex', gap:10 }}>
          <button onClick={onTrack} className="btn-primary" style={{ flex:1, background:C.primaryDim, border:`1.5px solid ${C.primary}`, borderRadius:14, padding:'13px', color:C.primary, fontFamily:FF.display, fontSize:14, fontWeight:700, cursor:'pointer' }}>Track Order</button>
          <button onClick={onHome}  className="btn-primary" style={{ flex:1, background:`linear-gradient(135deg,${C.primary},#FF8C42)`, border:'none', borderRadius:14, padding:'13px', color:'#fff', fontFamily:FF.display, fontSize:14, fontWeight:700, cursor:'pointer', boxShadow:`0 8px 24px rgba(255,92,53,0.35)` }}>Order More</button>
        </div>
      </div>
    </div>
  )
}

// ─── Order Tracking ───────────────────────────────────────────────────────────

function OrderTracking({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(2)
  const steps = [
    { label:'Order Received', sub:'Your order has been placed',   icon:'📋', time:'12:34 PM' },
    { label:'Accepted',       sub:'Kitchen accepted your order',  icon:'✅', time:'12:35 PM' },
    { label:'Preparing',      sub:'Chef is cooking your meal',    icon:'👨‍🍳', time:'12:36 PM' },
    { label:'Ready for Pickup',sub:'Your food is ready!',         icon:'✨', time:'~12:51 PM' },
    { label:'Collected',      sub:'Picked up at counter',         icon:'🎉', time:'—' },
  ]
  useEffect(() => {
    if (step < 3) { const t = setTimeout(() => setStep(p=>p+1), 3200); return () => clearTimeout(t) }
  }, [step])

  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:80 }}>
      <div style={{ padding:'16px 20px', display:'flex', alignItems:'center', gap:12, borderBottom:`1px solid ${C.border}` }}>
        <button onClick={onBack} style={{ width:36, height:36, borderRadius:12, background:C.card, border:`1px solid ${C.border}`, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:18 }}>←</button>
        <div>
          <div style={{ fontFamily:FF.display, fontSize:18, fontWeight:800, color:C.text }}>Live Tracking</div>
          <div style={{ fontSize:12, color:C.sub }}>Order #ORD47382910</div>
        </div>
      </div>

      {/* Hero status */}
      <div style={{ padding:'28px 20px 20px', textAlign:'center' }}>
        <div className="anim-float" style={{ fontSize:68, marginBottom:10 }}>{steps[step]?.icon}</div>
        <div style={{ fontFamily:FF.display, fontSize:22, fontWeight:800, color:C.text }}>{steps[step]?.label}</div>
        <div style={{ fontSize:14, color:C.sub, marginTop:5 }}>{steps[step]?.sub}</div>
        {step < 3 && (
          <div style={{ marginTop:16, display:'inline-flex', alignItems:'center', gap:9, background:C.primaryDim, border:`1px solid ${C.primary}`, borderRadius:100, padding:'9px 22px' }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:C.primary, animation:'progressPulse 1.3s ease infinite' }} />
            <span style={{ fontSize:14, fontWeight:700, color:C.primary }}>~{(3-step)*5+5} min remaining</span>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div style={{ padding:'0 20px 20px' }}>
        <div style={{ background:C.card, borderRadius:22, padding:'22px 20px', border:`1px solid ${C.border}` }}>
          {steps.map((s, i) => {
            const done = i <= step
            const curr = i === step
            return (
              <div key={i} style={{ display:'flex', gap:14, position:'relative' }}>
                {i < steps.length-1 && (
                  <div style={{ position:'absolute', left:19, top:42, width:2, height:'calc(100% - 20px)', background: done ? C.primary : C.border, transition:'background 0.5s ease' }} />
                )}
                <div style={{
                  width:40, height:40, borderRadius:'50%', flexShrink:0,
                  background: curr ? C.primary : done ? 'rgba(34,197,94,0.15)' : C.cardE,
                  border: curr ? `2px solid ${C.primary}` : done ? `2px solid ${C.green}` : `2px solid ${C.border}`,
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:15,
                  boxShadow: curr ? `0 0 18px rgba(255,92,53,0.45)` : 'none',
                  animation: curr ? 'progressPulse 1.6s ease infinite' : 'none',
                  transition:'all 0.45s ease',
                }}>
                  {done && !curr ? <span style={{ color:C.green, fontWeight:800, fontSize:14 }}>✓</span> : s.icon}
                </div>
                <div style={{ flex:1, paddingBottom:26 }}>
                  <div style={{ fontWeight:700, fontSize:14, color: done ? C.text : C.muted, transition:'color 0.4s' }}>{s.label}</div>
                  <div style={{ fontSize:12, color: done ? C.sub : C.muted, marginTop:2 }}>{s.sub}</div>
                  <div style={{ fontSize:11, color: done ? C.primary : C.muted, fontWeight:600, marginTop:2 }}>{s.time}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Counter */}
      <div style={{ padding:'0 20px' }}>
        <div style={{ background:`linear-gradient(135deg,${C.primary},#FF8C42)`, borderRadius:18, padding:'16px 20px', display:'flex', alignItems:'center', gap:14 }}>
          <span style={{ fontSize:36 }}>🏪</span>
          <div>
            <div style={{ fontFamily:FF.display, fontSize:16, fontWeight:800, color:'#fff' }}>Pick up at Counter B</div>
            <div style={{ fontSize:13, color:'rgba(255,255,255,0.8)', marginTop:3 }}>Ground Floor, East Wing  ·  Token: A-23</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Order History ────────────────────────────────────────────────────────────

function OrderHistory({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState('all')
  const orders = [
    { id:'ORD47382910', date:'Today, 12:34 PM',   items:['Chicken Biryani','Filter Coffee'],   total:188, status:'preparing', counter:'B', pay:'Payroll'  },
    { id:'ORD47381245', date:'Yesterday, 1:15 PM', items:['Masala Dosa','Fresh Lime Soda'],     total:128, status:'completed', counter:'A', pay:'Wallet'   },
    { id:'ORD47378901', date:'Jul 18, 12:45 PM',   items:['Paneer Butter Masala','Dal Makhani'],total:228, status:'completed', counter:'A', pay:'Payroll'  },
    { id:'ORD47376234', date:'Jul 17, 9:10 AM',    items:['Filter Coffee','Gulab Jamun'],       total:98,  status:'completed', counter:'B', pay:'UPI'      },
    { id:'ORD47374567', date:'Jul 16, 1:30 PM',    items:['Veg Zinger Burger'],                 total:109, status:'cancelled', counter:'—', pay:'Wallet'   },
  ]
  const filtered = tab === 'all' ? orders : orders.filter(o => o.status === tab)
  const stColor = (s:string) => s==='completed'?C.green:s==='preparing'?C.amber:s==='cancelled'?C.red:C.sub

  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:80 }}>
      <div style={{ padding:'16px 20px', display:'flex', alignItems:'center', gap:12, borderBottom:`1px solid ${C.border}` }}>
        <button onClick={onBack} style={{ width:36, height:36, borderRadius:12, background:C.card, border:`1px solid ${C.border}`, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:18 }}>←</button>
        <div style={{ fontFamily:FF.display, fontSize:18, fontWeight:800, color:C.text }}>Order History</div>
      </div>
      <div style={{ display:'flex', padding:'12px 20px', gap:0, borderBottom:`1px solid ${C.border}` }}>
        {['all','preparing','completed','cancelled'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex:1, padding:'8px 4px', background:'none', border:'none', cursor:'pointer',
            fontSize:12, fontWeight:700, textTransform:'capitalize' as const,
            color: tab===t ? C.primary : C.sub,
            borderBottom: tab===t ? `2px solid ${C.primary}` : '2px solid transparent',
            transition:'all 0.22s ease',
          }}>{t}</button>
        ))}
      </div>
      <div style={{ padding:'12px 20px', display:'flex', flexDirection:'column', gap:12 }}>
        {filtered.map(o => (
          <div key={o.id} className="anim-fade-in" style={{ background:C.card, borderRadius:18, padding:'16px', border:`1px solid ${C.border}` }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
              <div>
                <div style={{ fontFamily:FF.display, fontWeight:700, fontSize:14, color:C.text }}>{o.id}</div>
                <div style={{ fontSize:12, color:C.sub, marginTop:2 }}>{o.date}</div>
              </div>
              <span style={{
                fontSize:11, fontWeight:700, color:stColor(o.status),
                background: o.status==='completed'?'rgba(34,197,94,0.1)':o.status==='preparing'?'rgba(245,158,11,0.1)':'rgba(239,68,68,0.1)',
                padding:'3px 10px', borderRadius:100, textTransform:'capitalize' as const,
              }}>{o.status}</span>
            </div>
            <div style={{ fontSize:13, color:C.sub, marginBottom:10 }}>{o.items.join('  ·  ')}</div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:10, borderTop:`1px solid ${C.border}` }}>
              <div style={{ fontSize:12, color:C.sub }}>Counter {o.counter}  ·  {o.pay}</div>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <span style={{ fontFamily:FF.display, fontSize:16, fontWeight:800, color:C.text }}>₹{o.total}</span>
                {o.status === 'completed' && (
                  <button className="btn-primary" style={{ background:C.primaryDim, border:`1px solid ${C.primary}`, borderRadius:100, padding:'4px 14px', fontSize:12, fontWeight:700, color:C.primary, cursor:'pointer' }}>Reorder</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Profile Screen ───────────────────────────────────────────────────────────

function ProfileScreen() {
  return (
    <div style={{ flex:1, overflowY:'auto', padding:'20px 20px 100px' }}>
      {/* Avatar */}
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', paddingTop:12, paddingBottom:24 }}>
        <div style={{ width:88, height:88, borderRadius:'50%', background:`linear-gradient(135deg,${C.primary},#FF8C42)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:FF.display, fontSize:34, fontWeight:800, color:'#fff', marginBottom:14, boxShadow:`0 8px 28px rgba(255,92,53,0.4)` }}>A</div>
        <div style={{ fontFamily:FF.display, fontSize:20, fontWeight:800, color:C.text }}>Arjun Sharma</div>
        <div style={{ fontSize:13, color:C.sub, marginTop:3 }}>Senior Engineer  ·  TechCorp HQ</div>
        <div style={{ fontSize:12, color:C.primary, marginTop:2, fontWeight:600 }}>Employee ID: EMP-20847</div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginBottom:20 }}>
        {[
          { icon:'🍱', val:'247',   label:'Total Orders' },
          { icon:'💰', val:'₹8.4K', label:'This Month'   },
          { icon:'⭐', val:'4.8',   label:'Avg Rating'   },
        ].map(s => (
          <div key={s.label} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:'14px 10px', textAlign:'center' }}>
            <div style={{ fontSize:22, marginBottom:5 }}>{s.icon}</div>
            <div style={{ fontFamily:FF.display, fontSize:18, fontWeight:800, color:C.text }}>{s.val}</div>
            <div style={{ fontSize:11, color:C.sub, marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Wallet */}
      <div style={{ background:`linear-gradient(135deg,${C.primary},#FF8C42)`, borderRadius:20, padding:'18px 20px', marginBottom:16, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.75)', marginBottom:4 }}>Canteen Wallet</div>
          <div style={{ fontFamily:FF.display, fontSize:30, fontWeight:800, color:'#fff' }}>₹450</div>
          <div style={{ fontSize:12, color:'rgba(255,255,255,0.75)', marginTop:2 }}>Monthly limit: ₹2,000</div>
        </div>
        <div style={{ fontSize:48 }}>👝</div>
      </div>

      {/* Settings */}
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:18, overflow:'hidden' }}>
        {[
          { icon:'❤️', label:'Favourite Meals',     sub:'12 saved' },
          { icon:'📊', label:'Nutrition Dashboard', sub:'Weekly report' },
          { icon:'🔔', label:'Meal Reminders',      sub:'Set up alerts' },
          { icon:'📄', label:'Download Invoices',   sub:'Tax & billing' },
          { icon:'⚙️', label:'Preferences',         sub:'Diet, allergies' },
        ].map((item, i, arr) => (
          <div key={item.label} style={{ display:'flex', alignItems:'center', gap:13, padding:'14px 18px', borderBottom: i<arr.length-1 ? `1px solid ${C.border}` : 'none', cursor:'pointer', transition:'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background=C.cardE}
            onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background=''}>
            <span style={{ fontSize:22 }}>{item.icon}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:600, color:C.text }}>{item.label}</div>
              <div style={{ fontSize:12, color:C.sub }}>{item.sub}</div>
            </div>
            <span style={{ color:C.muted, fontSize:16 }}>›</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Bottom Nav ───────────────────────────────────────────────────────────────

function BottomNav({ active, onChange, cartCount }: { active:Screen; onChange:(s:Screen)=>void; cartCount:number }) {
  const tabs: { id:Screen; icon:string; label:string }[] = [
    { id:'home',    icon:'🏠', label:'Home'    },
    { id:'history', icon:'📋', label:'Orders'  },
    { id:'cart',    icon:'🛒', label:'Cart'    },
    { id:'tracking',icon:'🔄', label:'Track'   },
    { id:'profile', icon:'👤', label:'Profile' },
  ]
  return (
    <div style={{ position:'fixed', bottom:0, left:'50%', transform:'translateX(-50%)', width:'100%', maxWidth:430, background:C.card, borderTop:`1px solid ${C.border}`, display:'flex', zIndex:50 }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} className="nav-icon" style={{
          flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
          padding:'9px 4px 13px', background:'none', border:'none', cursor:'pointer', position:'relative',
        }}>
          {active===t.id && (
            <div style={{ position:'absolute', top:0, left:'50%', transform:'translateX(-50%)', width:24, height:3, background:C.primary, borderRadius:'0 0 3px 3px', transition:'left 0.25s ease' }} />
          )}
          <div style={{ position:'relative', marginBottom:3 }}>
            <span style={{ fontSize:20, filter: active===t.id ? 'none' : 'grayscale(100%) opacity(0.45)', transition:'filter 0.22s ease' }}>{t.icon}</span>
            {t.id === 'cart' && cartCount > 0 && (
              <span style={{ position:'absolute', top:-7, right:-8, minWidth:16, height:16, background:C.primary, borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', fontSize:9, fontWeight:800, color:'#fff', padding:'0 3px', border:`2px solid ${C.card}` }}>{cartCount > 9 ? '9+' : cartCount}</span>
            )}
          </div>
          <span style={{ fontSize:10, fontWeight: active===t.id ? 700 : 500, color: active===t.id ? C.primary : C.muted, transition:'color 0.22s ease', fontFamily:FF.body }}>{t.label}</span>
        </button>
      ))}
    </div>
  )
}

// ─── Snackbar ─────────────────────────────────────────────────────────────────

function Snackbar({ msg, visible }: { msg:string; visible:boolean }) {
  if (!visible) return null
  return (
    <div className="anim-snack" style={{
      position:'fixed', bottom:82, left:'50%', transform:'translateX(-50%)',
      background:'#1C1F2E', border:`1px solid ${C.borderHi}`,
      borderRadius:100, padding:'10px 20px',
      display:'flex', alignItems:'center', gap:10,
      boxShadow:'0 8px 32px rgba(0,0,0,0.5)', zIndex:200, whiteSpace:'nowrap',
    }}>
      <span style={{ fontSize:13, color:C.text, fontFamily:FF.body, fontWeight:500 }}>{msg}</span>
      <button style={{ fontSize:12, fontWeight:700, color:C.primary, background:'none', border:'none', cursor:'pointer', padding:0 }}>Undo</button>
    </div>
  )
}

// ─── Home Screen ──────────────────────────────────────────────────────────────

function HomeScreen({ cart, onFoodDetail, onAdd, onRemove, onFav, favs, cartCount, onCartOpen }: {
  cart:Record<string,{qty:number}>; onFoodDetail:(f:Food)=>void
  onAdd:(f:Food)=>void; onRemove:(f:Food)=>void; onFav:(id:string)=>void
  favs:Set<string>; cartCount:number; onCartOpen:()=>void
}) {
  const [activeCat, setActiveCat] = useState('All')

  const filtered = activeCat==='All' ? FOODS
    : activeCat==='Veg'     ? FOODS.filter(f=>f.isVeg)
    : activeCat==='Non-Veg' ? FOODS.filter(f=>!f.isVeg)
    : FOODS.filter(f=>f.cat===activeCat)

  const recommended = FOODS.filter(f=>f.isBest||f.isTrend).slice(0,4)
  const popular     = [...FOODS].sort((a,b)=>b.ordered-a.ordered).slice(0,6)

  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:80 }}>
      <Header cartCount={cartCount} onCartOpen={onCartOpen} />
      <SearchBar />
      <BannerCarousel />

      {/* AI Recommended */}
      <SectionHdr title="AI Recommended" sub="Based on your past orders & preferences" emoji="🤖" />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, padding:'0 20px' }}>
        {recommended.map(f => (
          <FoodCard key={f.id} food={f} qty={cart[f.id]?.qty||0}
            onAdd={() => onAdd(f)} onRemove={() => onRemove(f)}
            onFav={() => onFav(f.id)} isFav={favs.has(f.id)} onDetail={() => onFoodDetail(f)} />
        ))}
      </div>

      {/* Popular Today */}
      <SectionHdr title="Popular Today" sub="What your colleagues are loving" emoji="🔥" />
      <div style={{ overflowX:'auto', display:'flex', gap:12, padding:'0 20px' }}>
        {popular.map(f => (
          <div key={f.id} style={{ flexShrink:0, width:185 }} onClick={() => onFoodDetail(f)}>
            <div className="food-card-inner" style={{ background:C.card, borderRadius:16, overflow:'hidden', border:`1px solid ${C.border}`, cursor:'pointer' }}>
              <div style={{ position:'relative', height:115 }}>
                <img src={f.img} alt={f.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(15,17,25,0.7) 0%,transparent 55%)' }} />
                <div style={{ position:'absolute', bottom:7, left:9, background:'rgba(0,0,0,0.6)', backdropFilter:'blur(6px)', borderRadius:20, padding:'2px 8px' }}>
                  <span style={{ color:'#fff', fontSize:9, fontWeight:600 }}>🔥 {f.ordered} today</span>
                </div>
              </div>
              <div style={{ padding:'9px 11px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:4, marginBottom:3 }}>
                  <VegDot isVeg={f.isVeg} />
                  <span style={{ fontSize:12, fontWeight:700, color:C.text, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{f.name}</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <span style={{ fontFamily:FF.display, fontSize:14, fontWeight:800, color:C.text }}>₹{f.price}</span>
                  <span style={{ fontSize:11, color:C.sub }}>⭐ {f.rating}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Browse Menu */}
      <div style={{ paddingTop:8 }}>
        <div style={{ padding:'18px 20px 10px', display:'flex', alignItems:'flex-end', justifyContent:'space-between' }}>
          <div style={{ fontFamily:FF.display, fontSize:19, fontWeight:800, color:C.text }}>Browse Menu</div>
          <div style={{ fontSize:12, color:C.sub }}>{filtered.length} items</div>
        </div>
        <div style={{ marginBottom:10 }}>
          <CategoryStrip active={activeCat} onChange={setActiveCat} />
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, padding:'4px 20px' }}>
          {filtered.map(f => (
            <FoodCard key={f.id} food={f} qty={cart[f.id]?.qty||0}
              onAdd={() => onAdd(f)} onRemove={() => onRemove(f)}
              onFav={() => onFav(f.id)} isFav={favs.has(f.id)} onDetail={() => onFoodDetail(f)} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── App (root) ───────────────────────────────────────────────────────────────

export default function App() {
  const [screen,       setScreen]       = useState<Screen>('home')
  const [cart,         setCart]         = useState<Record<string,{qty:number}>>({})
  const [favs,         setFavs]         = useState<Set<string>>(new Set(['3','7']))
  const [selectedFood, setSelectedFood] = useState<Food|null>(null)
  const [snack,        setSnack]        = useState({ visible:false, msg:'' })
  const snackRef = useRef<ReturnType<typeof setTimeout>|null>(null)

  const cartCount = Object.values(cart).reduce((s,v) => s + v.qty, 0)

  const showSnack = (msg: string) => {
    if (snackRef.current) clearTimeout(snackRef.current)
    setSnack({ visible:true, msg })
    snackRef.current = setTimeout(() => setSnack(p => ({ ...p, visible:false })), 2600)
  }

  const handleAdd = (f: Food) => {
    setCart(p => ({ ...p, [f.id]:{ qty:(p[f.id]?.qty||0)+1 } }))
    showSnack(`${f.name} added to cart 🛒`)
  }

  const handleRemove = (f: Food) => {
    setCart(p => {
      const q = (p[f.id]?.qty||0) - 1
      if (q <= 0) { const { [f.id]:_, ...rest } = p; return rest }
      return { ...p, [f.id]:{ qty:q } }
    })
  }

  const handleQtyChange = (id: string, delta: number) => {
    const f = FOODS.find(x => x.id === id)
    if (!f) return
    if (delta > 0) handleAdd(f); else handleRemove(f)
  }

  const handleFav = (id: string) => {
    setFavs(p => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n })
  }

  const renderScreen = () => {
    switch (screen) {
      case 'cart':     return <CartPage cart={cart} onQtyChange={handleQtyChange} onCheckout={() => setScreen('success')} onBack={() => setScreen('home')} />
      case 'success':  return <OrderSuccess onTrack={() => setScreen('tracking')} onHome={() => setScreen('home')} />
      case 'tracking': return <OrderTracking onBack={() => setScreen('home')} />
      case 'history':  return <OrderHistory onBack={() => setScreen('home')} />
      case 'profile':  return <ProfileScreen />
      default:         return (
        <HomeScreen cart={cart} onFoodDetail={f => setSelectedFood(f)} onAdd={handleAdd} onRemove={handleRemove} onFav={handleFav} favs={favs} cartCount={cartCount} onCartOpen={() => setScreen('cart')} />
      )
    }
  }

  return (
    <div style={{ display:'flex', justifyContent:'center', background:'#000', minHeight:'100dvh' }}>
      <div style={{ width:'100%', maxWidth:430, background:C.bg, minHeight:'100dvh', display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
        {renderScreen()}

        {selectedFood && (
          <FoodDetailModal
            food={selectedFood}
            qty={cart[selectedFood.id]?.qty||0}
            onAdd={() => handleAdd(selectedFood)}
            onRemove={() => handleRemove(selectedFood)}
            onFav={() => handleFav(selectedFood.id)}
            isFav={favs.has(selectedFood.id)}
            onClose={() => setSelectedFood(null)}
            onAddToCart={() => { handleAdd(selectedFood); setSelectedFood(null) }}
          />
        )}

        {screen !== 'success' && (
          <BottomNav active={screen} onChange={setScreen} cartCount={cartCount} />
        )}

        <Snackbar msg={snack.msg} visible={snack.visible} />
      </div>
    </div>
  )
}
