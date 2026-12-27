 "use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Minus, Plus, ShoppingBag, X, Menu as MenuIcon } from "lucide-react";
import { menu, type Dish } from "@/lib/menu";

type Cart = Record<string, number>;
const categories = ["Все", "Хинкали", "Выпечка", "Горячее", "Закуски", "Десерты"];
const rub = (n: number) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";

function Photo({ sources, alt, className = "" }: { sources: string[]; alt: string; className?: string }) {
  const allSources = [...sources, "/image-fallback.svg"];
  const [index, setIndex] = useState(0);
  const current = allSources[Math.min(index, allSources.length - 1)];
  return <img className={className} src={current} alt={alt} loading="lazy" decoding="async" onError={() => setIndex(i => Math.min(i + 1, allSources.length - 1))} />;
}

const landmarks = {
  narikala: { name: "Нарикала", place: "ТБИЛИСИ", fact: "Крепость возвышается над старым Тбилиси и веками охраняла городские подступы.", image: "/landmarks/narikala.webp", alt: "Крепость Нарикала на закате" },
  batumi: { name: "Али и Нино", place: "БАТУМИ", fact: "Движущаяся скульптура символизирует историю любви героев романа Курбана Саида.", image: "/landmarks/batumi.webp", alt: "Скульптура Али и Нино в Батуми" },
  alaverdi: { name: "Алаверди", place: "КАХЕТИЯ", fact: "Средневековый собор — одна из заметных святынь Кахетии, окружённая виноградниками и Кавказскими горами.", image: "/landmarks/alaverdi.webp", alt: "Собор Алаверди на фоне Кавказских гор" },
  kazbek: { name: "Гергети и Казбек", place: "СТЕПАНЦМИНДА", fact: "С Казбеком связана легенда о Прометее: по греческому мифу его приковали к Кавказским скалам, а орёл каждый день клевал его печень. В грузинском фольклоре есть близкая история героя Амирани. Это мифы, а не историческое событие.", image: "/landmarks/gergeti-kazbek.webp", alt: "Гергетская церковь на фоне горы Казбек" }
};

function LandmarkNote({ item, compact = false }: { item: typeof landmarks[keyof typeof landmarks]; compact?: boolean }) {
  return <aside className={`landmark-note${compact ? " landmark-note-compact" : ""}`}>
    <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
    <div><p className="eyebrow red-text">{item.place} · ГРУЗИЯ</p><h3>{item.name}</h3><p>{item.fact}</p></div>
  </aside>;
}

export default function Home() {
  const [category, setCategory] = useState("Все");
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const visible = useMemo(() => menu.filter(d => category === "Все" || d.category === category), [category]);
  const lines = Object.entries(cart).map(([id, quantity]) => ({ dish: menu.find(d => d.id === id)!, quantity })).filter(x => x.dish);
  const count = lines.reduce((s, x) => s + x.quantity, 0);
  const total = lines.reduce((s, x) => s + x.dish.price * x.quantity, 0);

  function change(dish: Dish, delta: number) {
    setCart(old => {
      const next = { ...old, [dish.id]: (old[dish.id] || 0) + delta };
      if (next[dish.id] <= 0) delete next[dish.id];
      return next;
    });
  }

  function submitOrder(form: HTMLFormElement) {
    if (!lines.length) { setNotice("Сначала добавьте блюда в корзину."); return; }
    setNotice("Это демонстрация портфолио: заказ не отправлен, данные не сохраняются.");
    setCart({});
    form.reset();
    setCartOpen(false);
  }

  function submitBooking(form: HTMLFormElement) {
    setNotice("Это демонстрация портфолио: бронь не отправлена, данные не сохраняются.");
    form.reset();
  }

  return <main>
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">ს</span> САЦИВИ<span>.</span></a>
      <nav className={mobileNavOpen ? "nav-open" : ""}><a href="#menu" onClick={() => setMobileNavOpen(false)}>Меню</a><a href="#story" onClick={() => setMobileNavOpen(false)}>О нас</a><a href="#georgia-note" onClick={() => setMobileNavOpen(false)}>Грузия</a><a href="#booking" onClick={() => setMobileNavOpen(false)}>Бронь</a></nav>
      <div className="header-actions"><button className="mobile-menu-trigger" aria-label="Открыть меню" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen(v => !v)}>{mobileNavOpen ? <X size={20}/> : <MenuIcon size={20}/>}</button><button className="cart-trigger" onClick={() => setCartOpen(true)}><ShoppingBag size={16}/> КОРЗИНА <b>{count}</b></button></div>
    </header>

    <section className="hero section" id="home">
      <div className="hero-copy">
        <p className="eyebrow">თბილისი · ГРУЗИНСКАЯ КУХНЯ · С 2024</p>
        <h1 className="display">ВКУС<br/>ГРУЗИИ<span>.</span></h1>
        <p className="hero-lead">Традиции, которые хочется разделить. Хинкали, хачапури и настоящее грузинское гостеприимство.</p>
        <div className="hero-actions"><a className="button red-button" href="#menu">Смотреть меню <ArrowUpRight size={17}/></a><a className="button outline-button" href="#booking">Забронировать</a></div>
        <div className="hero-facts"><div><b>100%</b><small>ДУША ГРУЗИИ</small></div><div><b>∞</b><small>ГОСТЕПРИИМСТВО</small></div></div>
      </div>
      <div className="hero-poster"><div className="poster-ring"/><div className="poster-diamond"/><p className="poster-top">ЕШЬ. ЛЮБИ. ПОВТОРЯЙ.</p><div className="poster-bottom"><b>ГАМАРДЖОБА!</b><span>Добро пожаловать за наш стол.</span></div><small className="coordinates">41°42' N / 44°49' E</small></div>
    </section>

    <div className="section georgia-inset" id="georgia-note"><LandmarkNote item={landmarks.narikala} compact /></div>
    <div className="demo-notice">ДЕМО-ПРОЕКТ · ЗАКАЗЫ И БРОНИРОВАНИЕ НЕ ОТПРАВЛЯЮТСЯ · ДАННЫЕ НЕ СОХРАНЯЮТСЯ</div>
    <div className="ticker">ХИНКАЛИ — ХАЧАПУРИ — ТРАДИЦИИ — ГОСТЕПРИИМСТВО — ХИНКАЛИ — ХАЧАПУРИ</div>

    <section className="section menu-section" id="menu">
      <div className="section-heading"><div><p className="eyebrow red-text">01 / НАША КУХНЯ</p><h2 className="display">МЕНЮ<span>.</span></h2></div><p className="eyebrow right-note">СВЕЖЕЕ<br/>С ЛЮБОВЬЮ</p></div>
      <div className="filters">{categories.map(c => <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}</div>
      <div className="food-grid">{visible.map(d => <article className="food-card" key={d.id}>
        <div className="food-image"><Photo sources={[d.image, ...(d.fallbacks || [])]} alt={`Фотография блюда: ${d.name}`}/>{d.tag && <span className="food-tag">{d.tag}</span>}</div>
        <div className="food-content"><p className="eyebrow red-text">{d.category}</p><h3>{d.name}</h3><p className="food-desc">{d.description}</p><details><summary>Состав блюда</summary><p>{d.ingredients}</p></details><div className="food-bottom"><b>{rub(d.price)}</b><button onClick={() => change(d, 1)}>+ ДОБАВИТЬ</button></div></div>
      </article>)}</div>
      <LandmarkNote item={landmarks.batumi} compact />
    </section>

    <section className="story-section section" id="story"><div><p className="eyebrow">02 / НАША ФИЛОСОФИЯ</p><h2 className="display">ЕДА.<br/>ЛЮДИ.<br/>ЛЮБОВЬ.</h2></div><div className="story-copy"><p>В Грузии стол — это больше, чем место для еды. Это истории, смех, долгие разговоры и блюда, приготовленные с душой.</p><b>შემოგვიერთდი!</b><small>Присоединяйся к нам!</small><LandmarkNote item={landmarks.alaverdi} compact /></div></section>



    <section className="section booking-section" id="booking">
      <p className="eyebrow red-text">03 / ВСТРЕТИМСЯ ЗА СТОЛОМ</p><h2 className="display">БРОНЬ<span>.</span></h2>
      <div className="booking-grid"><div><p className="booking-intro">Планируешь вечер с друзьями, семейный ужин или особенный повод? Мы подготовим для вас стол.</p><div className="booking-poster"><span>НАШ ПРИНЦИП</span><b>МЕСТО<br/>НАЙДЁТСЯ<br/>ДЛЯ КАЖДОГО.</b></div></div>
      <form className="form" onSubmit={e => {e.preventDefault(); submitBooking(e.currentTarget);}}>
        <p className="booking-intro">Выберите параметры условной брони. Это интерактивный макет: имя и телефон не запрашиваются, заявка никуда не отправляется.</p>
        <div className="form-row"><label>ДАТА<input name="date" required type="date" min={new Date().toISOString().slice(0,10)}/></label><label>ВРЕМЯ<select name="time"><option>12:00</option><option>13:00</option><option>14:00</option><option>15:00</option><option>16:00</option><option>17:00</option><option>18:00</option><option>19:00</option><option>20:00</option><option>21:00</option></select></label></div>
        <label>КОЛИЧЕСТВО ГОСТЕЙ<select name="guests">{Array.from({length:12},(_,i)=><option key={i} value={i+1}>{i+1}</option>)}</select></label>
        <button className="button red-button submit-button" type="submit">ПОСМОТРЕТЬ ДЕМО-БРОНЬ ↗</button>
      </form></div>
      <LandmarkNote item={landmarks.kazbek} />
    </section>

    <footer><div><a className="brand footer-brand" href="#home">САЦИВИ<span>.</span></a><p>Грузинская кухня. Большая любовь.</p></div><div><p className="eyebrow red-text">НАВИГАЦИЯ</p><a href="#menu">Меню</a><a href="#georgia-note">Грузия</a><a href="#booking">Бронирование</a><a href="#home">Наверх ↑</a></div><div><p className="eyebrow red-text">КОНТАКТЫ</p><p>Демонстрационный проект</p><p>Формы не отправляют данные</p></div><small className="copyright">© САЦИВИ · 2026 · MADE WITH LOVE</small></footer>

    {cartOpen && <div className="overlay" onMouseDown={e => {if(e.target === e.currentTarget) setCartOpen(false);}}><aside className="cart-panel"><div className="cart-head"><h2 className="display">КОРЗИНА</h2><button onClick={() => setCartOpen(false)} aria-label="Закрыть"><X/></button></div>
      <div className="cart-lines">{lines.length ? lines.map(({dish,quantity}) => <div className="cart-line" key={dish.id}><div><b>{dish.name}</b><small>{rub(dish.price)} × {quantity}</small></div><div className="quantity"><button onClick={() => change(dish,-1)}><Minus size={14}/></button><b>{quantity}</b><button onClick={() => change(dish,1)}><Plus size={14}/></button></div></div>) : <p className="empty-cart">Корзина пока пуста.</p>}</div>
      <div className="cart-footer"><div className="total"><b>ИТОГО</b><b>{rub(total)}</b></div><form className="form" onSubmit={e => {e.preventDefault(); submitOrder(e.currentTarget);}}>
        <p className="booking-intro">Проверьте состав корзины и нажмите кнопку. Это демонстрация интерфейса — заказ не оформляется.</p>
        <button className="button red-button submit-button" disabled={!lines.length}>ЗАВЕРШИТЬ ДЕМО ↗</button>
      </form></div>
    </aside></div>}
    {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}
  </main>;
}
