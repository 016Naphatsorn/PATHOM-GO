import { useMemo, useState } from 'react'
import {
  Search, MapPin, Heart, ChevronDown, ArrowRight, Clock3, Star,
  Coffee, Utensils, Trees, Landmark, Camera, CalendarDays, Menu,
  Navigation, Sparkles, X, SlidersHorizontal, Bookmark, Compass
} from 'lucide-react'

const categories = [
  { label: 'ทั้งหมด', icon: Compass, value: 'ทั้งหมด' },
  { label: 'วัดและสถานที่', icon: Landmark, value: 'วัด' },
  { label: 'ร้านอาหาร', icon: Utensils, value: 'ร้านอาหาร' },
  { label: 'คาเฟ่', icon: Coffee, value: 'คาเฟ่' },
  { label: 'ธรรมชาติ', icon: Trees, value: 'ธรรมชาติ' },
  { label: 'กิจกรรม', icon: Camera, value: 'กิจกรรม' },
]

const places = [
  {
    id: 1, name: 'พระปฐมเจดีย์', category: 'วัด', area: 'อำเภอเมืองนครปฐม',
    rating: '4.8', reviews: '2.1k', time: '1–2 ชั่วโมง', price: 'เข้าชมฟรี',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85',
    tag: 'แลนด์มาร์กห้ามพลาด', color: 'gold'
  },
  {
    id: 2, name: 'ตลาดน้ำดอนหวาย', category: 'ร้านอาหาร', area: 'อำเภอสามพราน',
    rating: '4.7', reviews: '986', time: '2–3 ชั่วโมง', price: 'ตามการใช้จ่าย',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=85',
    tag: 'สายกินต้องลอง', color: 'peach'
  },
  {
    id: 3, name: 'Little Tree Garden', category: 'คาเฟ่', area: 'อำเภอสามพราน',
    rating: '4.6', reviews: '754', time: '1–2 ชั่วโมง', price: '฿฿',
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85',
    tag: 'มุมถ่ายรูปสวย', color: 'green'
  },
  {
    id: 4, name: 'สวนสามพราน', category: 'ธรรมชาติ', area: 'อำเภอสามพราน',
    rating: '4.5', reviews: '612', time: 'ครึ่งวัน', price: 'มีค่าเข้าชม',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85',
    tag: 'พักใจใกล้ธรรมชาติ', color: 'green'
  },
  {
    id: 5, name: 'พิพิธภัณฑ์หุ่นขี้ผึ้งไทย', category: 'กิจกรรม', area: 'อำเภอนครชัยศรี',
    rating: '4.4', reviews: '438', time: '1–2 ชั่วโมง', price: 'มีค่าเข้าชม',
    image: 'https://images.unsplash.com/photo-1566127992631-137a642a90f4?auto=format&fit=crop&w=900&q=85',
    tag: 'เที่ยวได้ทั้งครอบครัว', color: 'blue'
  },
  {
    id: 6, name: 'วัดไร่ขิง', category: 'วัด', area: 'อำเภอสามพราน',
    rating: '4.7', reviews: '1.3k', time: '1 ชั่วโมง', price: 'เข้าชมฟรี',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85',
    tag: 'ไหว้พระขอพร', color: 'gold'
  },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('ทั้งหมด')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState([1, 3])
  const [showAll, setShowAll] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedPlace, setSelectedPlace] = useState(null)

  const filteredPlaces = useMemo(() => places.filter((place) => {
    const matchCategory = activeCategory === 'ทั้งหมด' || place.category === activeCategory
    const matchSearch = `${place.name} ${place.area} ${place.category}`.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  }), [activeCategory, search])

  const visiblePlaces = showAll ? filteredPlaces : filteredPlaces.slice(0, 4)

  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Nakhon Pathom Explore More">
          <span className="brand-mark"><Landmark size={23} /></span>
          <span><b>NAKHON PATHOM</b><em>Explore More</em></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="เปิดเมนู">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a className="nav-active" href="#home"><Compass size={15} /> หน้าแรก</a>
          <a href="#discover"><MapPin size={15} /> สถานที่</a>
          <a href="#map"><Navigation size={15} /> แผนที่</a>
          <a href="#planner"><CalendarDays size={15} /> วางแผนเที่ยว</a>
          <a href="#discover"><Sparkles size={15} /> กิจกรรม</a>
        </nav>
        <div className="top-actions">
          <button className="icon-button favorite-top" aria-label="รายการโปรด"><Heart size={19} /></button>
          <button className="profile"><span>👩🏻</span><ChevronDown size={13} /></button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-photo" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow"><span /> เที่ยวใกล้กรุง… เติมความสุขได้ทุกวัน <span>✦</span></div>
            <h1>NAKHON PATHOM<br /><i>Explore</i> <strong>More.</strong></h1>
            <p>ค้นพบเสน่ห์นครปฐม ในมุมที่คุณอาจยังไม่เคยรู้จัก<br className="desktop-break" /> รวมที่เที่ยว ร้านอาหาร คาเฟ่ และกิจกรรมไว้ในที่เดียว</p>
            <div className="search-box">
              <Search size={19} />
              <input value={search} onChange={(e) => { setSearch(e.target.value); document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' }) }} placeholder="ค้นหาสถานที่ เช่น วัด คาเฟ่ ร้านอาหาร..." />
              <button onClick={() => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' })}>ค้นหา <ArrowRight size={15} /></button>
            </div>
            <div className="hero-note"><Sparkles size={14} /> เที่ยวได้ง่าย ๆ วางแผนได้ในคลิกเดียว</div>
          </div>
          <div className="hero-sticker">เที่ยว<br /><b>นครปฐม</b><br />กันเถอะ! <span>♡</span></div>
          <div className="hero-caption"><span className="caption-dot" /> เมืองแห่งวัฒนธรรมและวิถีชีวิตที่อบอุ่น</div>
        </section>

        <section className="category-strip" aria-label="หมวดหมู่สถานที่">
          {categories.map(({ label, icon: Icon, value }) => (
            <button key={value} onClick={() => { setActiveCategory(value); document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' }) }} className={activeCategory === value ? 'category active' : 'category'}>
              <span className="category-icon"><Icon size={20} /></span><span>{label}</span>
            </button>
          ))}
        </section>

        <section className="content-grid">
          <div className="main-column">
            <div className="section-heading" id="discover">
              <div><span className="section-kicker">DISCOVER YOUR NEXT STOP</span><h2>ออกไปค้นพบที่เที่ยว <span>กัน!</span></h2><p>เลือกสถานที่ที่ใช่ แล้วออกไปสร้างความทรงจำดี ๆ</p></div>
              <button className="text-link" onClick={() => setShowAll(!showAll)}>{showAll ? 'แสดงน้อยลง' : 'ดูทั้งหมด'} <ArrowRight size={16} /></button>
            </div>

            <div className="filter-row">
              <div className="filter-pills">
                {categories.slice(0, 5).map(({ label, value }) => <button key={value} className={activeCategory === value ? 'filter-pill selected' : 'filter-pill'} onClick={() => setActiveCategory(value)}>{label}</button>)}
              </div>
              <button className="filter-button"><SlidersHorizontal size={15} /> ตัวกรอง</button>
            </div>

            <div className="place-grid">
              {visiblePlaces.map((place) => (
                <article className="place-card" key={place.id} onClick={() => setSelectedPlace(place)}>
                  <div className="place-image-wrap">
                    <img src={place.image} alt={place.name} />
                    <span className={`place-tag ${place.color}`}>{place.tag}</span>
                    <button className={favorites.includes(place.id) ? 'heart-button saved' : 'heart-button'} onClick={(e) => { e.stopPropagation(); toggleFavorite(place.id) }} aria-label="เพิ่มรายการโปรด"><Heart size={17} fill={favorites.includes(place.id) ? 'currentColor' : 'none'} /></button>
                  </div>
                  <div className="place-info">
                    <div className="place-meta"><span>{place.category}</span><span className="rating"><Star size={13} fill="currentColor" /> {place.rating} <small>({place.reviews})</small></span></div>
                    <h3>{place.name}</h3>
                    <p className="place-area"><MapPin size={13} /> {place.area}</p>
                    <div className="place-bottom"><span><Clock3 size={13} /> {place.time}</span><b>{place.price}</b></div>
                  </div>
                </article>
              ))}
              {visiblePlaces.length === 0 && <div className="empty-state">ไม่พบสถานที่ที่ค้นหา ลองเปลี่ยนคำค้นหาหรือหมวดหมู่ดูนะ</div>}
            </div>
          </div>

          <aside className="side-column">
            <section className="map-card" id="map">
              <div className="side-heading"><div><span className="mini-icon mint"><MapPin size={15} /></span><b>แผนที่ท่องเที่ยว</b></div><button>ขยายแผนที่ <ArrowRight size={13} /></button></div>
              <div className="illustrated-map">
                <div className="map-river" />
                <div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" />
                <span className="map-tree tree-one">🌳</span><span className="map-tree tree-two">🌲</span><span className="map-tree tree-three">🌳</span>
                <span className="map-building">🏛️</span><span className="map-building small-building">⛩️</span>
                <span className="map-pin pin-one">📍</span><span className="map-pin pin-two">📍</span><span className="map-pin pin-three">📍</span>
                <span className="map-label label-one">องค์พระปฐมเจดีย์</span><span className="map-label label-two">คาเฟ่</span>
                <div className="map-compass">N<br />↑</div>
              </div>
              <div className="map-footer"><span><span className="legend-dot" /> สถานที่แนะนำ</span><span><span className="legend-dot pink-dot" /> จุดยอดนิยม</span><button onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=Nakhon+Pathom', '_blank')}>เปิด Google Maps <ArrowRight size={13} /></button></div>
            </section>

            <section className="planner-card" id="planner">
              <div className="planner-title"><span className="mini-icon peach-icon"><CalendarDays size={15} /></span><b>แพลนเที่ยวของคุณ</b><span className="new-label">NEW</span></div>
              <div className="planner-content">
                <div className="planner-thumb"><img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=300&q=80" alt="พระปฐมเจดีย์" /></div>
                <div><b>วันสบาย ๆ ในนครปฐม</b><p>1 วัน · 4 สถานที่</p><span className="planner-status"><span /> พร้อมออกเดินทาง</span></div>
              </div>
              <button className="planner-button" onClick={() => alert('ฟีเจอร์วางแผนเที่ยวกำลังเตรียมให้ใช้งานเร็ว ๆ นี้')}>ดูแพลนของฉัน <ArrowRight size={15} /></button>
            </section>

            <section className="tip-card">
              <div className="tip-icon">💡</div><div><b>ทริคเล็ก ๆ ก่อนออกเดินทาง</b><p>อย่าลืมเช็กเวลาเปิด–ปิด และเตรียมกล้องให้พร้อม เก็บทุกโมเมนต์ดี ๆ</p></div>
            </section>
          </aside>
        </section>

        <section className="bottom-banner">
          <div className="banner-spark">✦</div><div><span>YOUR JOURNEY STARTS HERE</span><h2>นครปฐมมีอะไรให้ค้นพบอีกเยอะเลย</h2><p>เริ่มต้นทริปเล็ก ๆ ที่เต็มไปด้วยเรื่องราวดี ๆ ไปด้วยกัน</p></div>
          <button onClick={() => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' })}>ค้นหาที่เที่ยว <ArrowRight size={16} /></button>
          <div className="banner-flower">✿</div>
        </section>
      </main>

      <footer><a className="footer-brand" href="#home">NAKHON PATHOM <i>Explore More</i></a><span>ค้นพบความสุขใกล้ตัว ในแบบของคุณ ♡</span><span>© 2026 Explore More</span></footer>

      {selectedPlace && <div className="modal-backdrop" onClick={() => setSelectedPlace(null)}><div className="detail-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedPlace(null)}><X size={18} /></button><img src={selectedPlace.image} alt={selectedPlace.name} /><div className="modal-body"><span className="section-kicker">{selectedPlace.category}</span><h2>{selectedPlace.name}</h2><p><MapPin size={15} /> {selectedPlace.area}</p><div className="modal-facts"><span><Star size={14} fill="currentColor" /> {selectedPlace.rating} ({selectedPlace.reviews} รีวิว)</span><span><Clock3 size={14} /> {selectedPlace.time}</span><b>{selectedPlace.price}</b></div><button className="modal-action" onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedPlace.name + ' นครปฐม')}`, '_blank')}>ดูเส้นทางบน Google Maps <ArrowRight size={15} /></button></div></div></div>}
    </div>
  )
}

export default App
