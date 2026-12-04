import { useMemo, useState } from 'react'
import './App.css'

const translations = {
  ky: {
    home:'Башкы бет', hospitals:'Ооруканалар', departments:'Бөлүмдөр', doctors:'Дарыгерлер', services:'Кызматтар', map:'MEDI MAP', appointments:'Жазылууларым', search:'Оорукананы издөө...', city:'Шаар', type:'Түрү', all:'Баары', demo:'Демо маалымат', details:'Толук маалымат', book:'Жазылуу', from:'дан', perVisit:'кабыл алуу', verified:'Текшерилген', emergency:'Тез жардам', public:'Мамлекеттик', private:'Жеке', call:'Чалуу', address:'Дарек', hours:'Иштөө убактысы', departmentsTitle:'Медициналык багыттар', doctorsTitle:'Башкы дарыгерлер', servicesTitle:'Популярдуу кызматтар', about:'Оорукана жөнүндө', rooms:'Палата жана жайлар', contact:'Байланыш', cancel:'Жокко чыгаруу', active:'Активдүү', cancelled:'Жокко чыгарылган', patient:'Сиздин аты-жөнүңүз', phone:'Телефон', date:'Күн', time:'Убакыт', confirm:'Жазылууну confirmation', select:'Тандоо', reviews:'Пикирлер', writeReview:'Пикир калтыруу', reviewPlaceholder:'Кызмат тууралуу пикир...', submit:'Жөнөтүү', verifiedOnly:'Пикир текшерилген колдонуучуларга жеткиликтүү', insurance:'Медициналык камсыздандыруу', documents:'Кабыл алуу документтери', mapTitle:'Ооруканаларды картадан табыңыз', directions:'Багыт алуу', readMore:'Көбүрөөк', servicesLabel:'Кызматтар', price:'Баасы', clear:'Тазалоо', results:'натыйжа', noAppointments:'Жазылууларыңыз жок', makeAppointment:'Кабыл алууга жазылуу', hospital:'Оорукана', department:'Бөлүм', doctor:'Дарыгер', close:'Жабуу', success:'Жазылуу ийгиликтүү сакталды', roomsTitle:'Палаталар', amenities:'Шарттар', profile:'Профили', experience:'тажрыйба', education:'Билими', schedule:'Кабыл алуу', menu:'Меню'
  },
  ru: {
    home:'Главная', hospitals:'Больницы', departments:'Отделения', doctors:'Врачи', services:'Услуги', map:'MEDI MAP', appointments:'Мои записи', search:'Поиск больницы...', city:'Город', type:'Тип', all:'Все', demo:'Демо данные', details:'Подробнее', book:'Записаться', from:'от', perVisit:'за прием', verified:'Проверено', emergency:'Скорая помощь', public:'Государственная', private:'Частная', call:'Позвонить', address:'Адрес', hours:'Часы работы', departmentsTitle:'Медицинские направления', doctorsTitle:'Ведущие врачи', servicesTitle:'Популярные услуги', about:'О больнице', rooms:'Палаты и условия', contact:'Контакты', cancel:'Отменить', active:'Активна', cancelled:'Отменена', patient:'Ваше имя', phone:'Телефон', date:'Дата', time:'Время', confirm:'Подтвердить запись', select:'Выбрать', reviews:'Отзывы', writeReview:'Оставить отзыв', reviewPlaceholder:'Отзыв о полученной услуге...', submit:'Отправить', verifiedOnly:'Отзывы доступны только проверенным пользователям', insurance:'Медицинская страховка', documents:'Документы для приема', mapTitle:'Найдите больницы на карте', directions:'Проложить маршрут', readMore:'Подробнее', servicesLabel:'Услуги', price:'Цена', clear:'Очистить', results:'результатов', noAppointments:'У вас пока нет записей', makeAppointment:'Записаться на прием', hospital:'Больница', department:'Отделение', doctor:'Врач', close:'Закрыть', success:'Запись успешно сохранена', roomsTitle:'Палаты', amenities:'Условия', profile:'Профиль', experience:'опыт', education:'Образование', schedule:'Прием', menu:'Меню'
  },
  en: {
    home:'Home', hospitals:'Hospitals', departments:'Departments', doctors:'Doctors', services:'Services', map:'MEDI MAP', appointments:'My appointments', search:'Search hospital...', city:'City', type:'Type', all:'All', demo:'Demo data', details:'Details', book:'Book', from:'from', perVisit:'per visit', verified:'Verified', emergency:'Emergency', public:'Public', private:'Private', call:'Call', address:'Address', hours:'Working hours', departmentsTitle:'Medical departments', doctorsTitle:'Leading doctors', servicesTitle:'Popular services', about:'About hospital', rooms:'Rooms & amenities', contact:'Contact', cancel:'Cancel', active:'Active', cancelled:'Cancelled', patient:'Full name', phone:'Phone', date:'Date', time:'Time', confirm:'Confirm booking', select:'Select', reviews:'Reviews', writeReview:'Write a review', reviewPlaceholder:'Share your experience...', submit:'Submit', verifiedOnly:'Reviews are limited to verified users', insurance:'Medical insurance', documents:'Documents for admission', mapTitle:'Find hospitals on the map', directions:'Get directions', readMore:'More', servicesLabel:'Services', price:'Price', clear:'Clear', results:'results', noAppointments:'You have no appointments', makeAppointment:'Make an appointment', hospital:'Hospital', department:'Department', doctor:'Doctor', close:'Close', success:'Appointment saved successfully', roomsTitle:'Patient rooms', amenities:'Amenities', profile:'Profile', experience:'experience', education:'Education', schedule:'Schedule', menu:'Menu'
  }
}

const departments = [
  {key:'cardiology', icon:'♥', ky:'Кардиология', ru:'Кардиология', en:'Cardiology', kyDesc:'Жүрөктү жана кан тамырын текшерип, дарылоо багытын берет.', ruDesc:'Диагностика и лечение заболеваний сердца и сосудов.', enDesc:'Diagnosis and treatment of heart and vascular conditions.'},
  {key:'neurology', icon:'◉', ky:'Неврология', ru:'Неврология', en:'Neurology', kyDesc:'Мээ, жүлүн жана нерв системасынын ооруларын дарылат.', ruDesc:'Лечение заболеваний мозга, позвоночника и нервной системы.', enDesc:'Care for brain, spinal cord and nervous system conditions.'},
  {key:'surgery', icon:'✚', ky:'Хирургия', ru:'Хирургия', en:'Surgery', kyDesc:'Ар түрдүү операцияларды пландап жана коопсуз жүргүзөт.', ruDesc:'Планирование и проведение различных операций.', enDesc:'Planning and performing surgical procedures.'},
  {key:'pediatrics', icon:'♢', ky:'Педиатрия', ru:'Педиатрия', en:'Pediatrics', kyDesc:'Нәрестелер жана балдардын ден-соолугун көзөмөлдөйт.', ruDesc:'Забота о здоровье младенцев и детей.', enDesc:'Healthcare for infants and children.'},
  {key:'gynecology', icon:'♀', ky:'Гинекология', ru:'Гинекология', en:'Gynecology', kyDesc:'Аялдардын репродуктивдүү ден соолугуна кызмат көрсөтөт.', ruDesc:'Помощь в сохранении женского репродуктивного здоровья.', enDesc:'Women’s reproductive health and care.'},
  {key:'urology', icon:'◌', ky:'Урология', ru:'Урология', en:'Urology', kyDesc:'Бөйрөк жана зардалуу жолдорунун ооруларын дарылат.', ruDesc:'Лечение заболеваний почек и мочевыводящих путей.', enDesc:'Treatment of kidney and urinary tract conditions.'},
  {key:'ophthalmology', icon:'◎', ky:'Офтальмология', ru:'Офтальмология', en:'Ophthalmology', kyDesc:'Көрүү органын текшерүү жана көздүн ооруларын дарылоо.', ruDesc:'Проверка зрения и лечение глазных заболеваний.', enDesc:'Eye examinations and treatment.'},
  {key:'dentistry', icon:'◇', ky:'Стоматология', ru:'Стоматология', en:'Dentistry', kyDesc:'Тиш жана ооз куушунагынын ден-соолугуна жардам берет.', ruDesc:'Помощь при заболеваниях зубов и полости рта.', enDesc:'Dental and oral health care.'},
  {key:'trauma', icon:'✦', ky:'Травматология', ru:'Травматология', en:'Traumatology', kyDesc:'Сынык, жаракат жана муун-томуркуттун ооруларын дарылат.', ruDesc:'Лечение переломов, травм и заболеваний суставов.', enDesc:'Care for fractures, injuries and joints.'},
  {key:'oncology', icon:'✣', ky:'Онкология', ru:'Онкология', en:'Oncology', kyDesc:'Ооруну эрте аныктоо жана ракка каршы терапияны жүргүзөт.', ruDesc:'Ранняя диагностика и противораковая терапия.', enDesc:'Cancer diagnosis and therapy.'},
  {key:'therapy', icon:'+', ky:'Терапия', ru:'Терапия', en:'Therapy', kyDesc:'Жалпы текшерүү жана ичке органдардын ооруларын дарылат.', ruDesc:'Общее обследование и лечение внутренних органов.', enDesc:'General examination and internal medicine.'},
  {key:'ent', icon:'⌒', ky:'ЛОР', ru:'ЛОР', en:'ENT', kyDesc:'Кулак, мурун жана тамак ооруларын дарылат.', ruDesc:'Лечение заболеваний уха, горла и носа.', enDesc:'Ear, nose and throat care.'}
]

const hospitals = [
  {id:1,name:'National Hospital',cityKy:'Бишкек',cityRu:'Бишкек',cityEn:'Bishkek',address:'Чүй проспекти, 75',phone:'+996 312 000 101',type:'public',hours:'24/7',rating:4.8,reviews:214,image:'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=85',coords:['National Hospital','Бишкек'],descKy:'Шаардын бейтаптарды көп профилдүү медициналык жардам берүү кызматы.',descRu:'Многопрофильная больница с современным стационаром и аварийным отделением.',descEn:'A multidisciplinary hospital with modern inpatient and emergency care.',amenities:['Wi-Fi','Асхана','Такси жеткирүү'],emergency:'+996 103'},
  {id:2,name:'MediCare Plus',cityKy:'Ош',cityRu:'Ош',cityEn:'Osh',address:'Ленин көчөсү, 42',phone:'+996 3222 55 010',type:'private',hours:'08:00 — 20:00',rating:4.7,reviews:168,image:'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85',coords:['MediCare Plus','Ош'],descKy:'Жеке клиника: диагностика, консультативдик кабыл алуу жана стационар.',descRu:'Частная клиника с диагностикой, консультациями и стационаром.',descEn:'Private clinic for diagnostics, consultations and inpatient care.',amenities:['Wi-Fi','Асхана','Паркинг'],emergency:'+996 3222 11 222'},
  {id:3,name:'Мedical Center Ala-Too',cityKy:'Каракол',cityRu:'Каракол',cityEn:'Karakol',address:'Жеңиш көчөсү, 18',phone:'+996 3922 41 717',type:'public',hours:'08:00 — 18:00',rating:4.6,reviews:96,image:'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=85',coords:['Ala-Too Medical','Каракол'],descKy:'Аймактык клиникалык текшерүү жана реабилитация борбору.',descRu:'Региональный центр диагностики и реабилитации.',descEn:'Regional center for diagnostics and rehabilitation.',amenities:['Wi-Fi','Лифт','Паркинг'],emergency:'+996 3922 10 303'}
]

const doctors = [
  {id:1,name:'Др. Айбек Маматалиев',nameRu:'Доктор Айбек Маматалиев',nameEn:'Dr. Aibek Mamataliyev',specKy:'Кардиолог',specRu:'Кардиолог',specEn:'Cardiologist',edu:'Кыргыз-Түрк Манас Университети',exp:'12 жыл',price:1500,hours:'Пн — Жм · 09:00 — 16:00',image:'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=85'},
  {id:2,name:'Др. Назгүл Өмүрова',nameRu:'Доктор Назгуль Омурова',nameEn:'Dr. Nazgul Omurova',specKy:'Невролог',specRu:'Невролог',specEn:'Neurologist',edu:'КР СЖ ОСТУ',exp:'9 жыл',price:1200,hours:'Вт — Иш · 10:00 — 17:00',image:'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=85'},
  {id:3,name:'Др. Тимур Беков',nameRu:'Доктор Тимур Беков',nameEn:'Dr. Timur Bekov',specKy:'Хирург',specRu:'Хирург',specEn:'Surgeon',edu:'КР АДГМИ',exp:'15 жыл',price:1800,hours:'Ша — Жек · 08:30 — 15:30',image:'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=85'}
]

const services = [
  {icon:'⌬',nameKy:'УЗИ текшерүү',nameRu:'УЗИ диагностика',nameEn:'Ultrasound',descKy:'Органдардын жана ткандардын текшерүүлөрү.',descRu:'Безопасная визуализация органов и тканей.',descEn:'Safe imaging of organs and tissues.',price:900},
  {icon:'◉',nameKy:'МРТ',nameRu:'МРТ',nameEn:'MRI',descKy:'Жогорку тактыктагы магниттик түзүлүш.',descRu:'Магнитная томография высокой точности.',descEn:'High-precision magnetic resonance imaging.',price:6500},
  {icon:'▧',nameKy:'КТ',nameRu:'КТ',nameEn:'CT Scan',descKy:'Кесилиштүү радиологиялык текшерүү.',descRu:'Томографическое рентгеновское исследование.',descEn:'Cross-sectional radiology examination.',price:4200},
  {icon:'∿',nameKy:'ЭКГ',nameRu:'ЭКГ',nameEn:'ECG',descKy:'Жүрөктүн электрдик активдүүлүгүн текшерүү.',descRu:'Запись электрической активности сердца.',descEn:'Measurement of heart electrical activity.',price:450},
  {icon:'☷',nameKy:'Рентген',nameRu:'Рентген',nameEn:'X-Ray',descKy:'Сөөк жана органдардын рентгендик текшерүүсү.',descRu:'Рентгеновское исследование костей и органов.',descEn:'X-ray imaging for bones and organs.',price:600},
  {icon:'⌁',nameKy:'Анализдер',nameRu:'Анализы',nameEn:'Lab tests',descKy:'Жалпы жана атайын лабораториялык анализдер.',descRu:'Общий и специализированный лабораторный анализ.',descEn:'General and specialist laboratory testing.',price:350}
]

function App() {
  const [lang,setLang] = useState('ky')
  const [page,setPage] = useState('home')
  const [menuOpen,setMenuOpen] = useState(false)
  const [query,setQuery] = useState('')
  const [city,setCity] = useState('all')
  const [type,setType] = useState('all')
  const [dept,setDept] = useState('all')
  const [selectedHospital,setSelectedHospital] = useState(null)
  const [selectedDoctor,setSelectedDoctor] = useState(null)
  const [bookingOpen,setBookingOpen] = useState(false)
  const [toast,setToast] = useState('')
  const [appointments,setAppointments] = useState(() => JSON.parse(localStorage.getItem('mediAppointments') || '[]'))
  const [form,setForm] = useState({patient:'',phone:'',date:'',time:''})
  const t = translations[lang]

  const localName = (item) => lang === 'ky' ? item.name : lang === 'ru' ? (item.nameRu || item.name) : (item.nameEn || item.name)
  const cityName = (h) => lang === 'ky' ? h.cityKy : lang === 'ru' ? h.cityRu : h.cityEn

  const filteredHospitals = useMemo(() => hospitals.filter(h => {
    const text = `${h.name} ${h.address} ${cityName(h)} ${h.descKy}`.toLowerCase()
    return (!query || text.includes(query.toLowerCase())) && (city === 'all' || cityName(h) === city) && (type === 'all' || h.type === type) && (dept === 'all' || h.descKy.toLower)
  }),[query,city,type,dept,lang])

  const navigate = (target) => { setPage(target); setMenuOpen(false); window.scrollTo({top:0,behavior:'smooth'}) }

  const openBooking = (doctor, hospital=hospitals[0]) => {
    setSelectedDoctor(doctor); setSelectedHospital(hospital); setBookingOpen(true)
  }

  const saveAppointment = (e) => {
    e.prevent.preventDefault()
    const item = {id:Date.now(),hospital:selectedHospital?.name || hospitals[0].name,department:selectedDoctor?.specKy || departments[0][lang==='en'?'en':lang==='ru'?'ru':'ky'],doctor:selectedDoctor ? localName(selectedDoctor) : '',...form,status:'active'}
    const next=[item,...appointments]; setAppointments(next); localStorage.setItem('mediAppointments',JSON.stringify(next)); setBookingOpen(false); setForm({patient:'',phone:'',date:'',time:''}); setToast(t.success); setTimeout(()=>setToast(''),3500)
  }

  const cancelAppointment=(id)=>{const next=appointments.map(a=>a.id===id?{...a,status:'cancelled'}:a);setAppointments(next);localStorage.setItem('mediAppointments',JSON.stringify(next))}

  const navItems=[['home',t.home],['hospitals',t.hospitals],['departments',t.departments],['doctors',t.doctors],['services',t.services],['map',t.map],['appointments',t.appointments]]

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={()=>navigate('home')} aria-label="MEDI-CONNECT home">
        <span className="brand-mark"><span>+</span></span><span>MEDI<span className="brand-accent">CONNECT</span></span>
      </button>
      <nav className={menuOpen?'nav open':'nav'}>
        {navItems.map(([key,label])=> <button key={key} className={page===key?'nav-link active':'nav-link'} onClick={()=>navigate(key)}>{label}</button>)}
      </nav>
      <div className="header-actions">
        <button className="emergency"><span>☎</span><div><small>{t.emergency}</small><b>103</b></div></button>
        <select value={lang} onChange={e=>setLang(e.target.value)} aria-label="Language"><option value="ky">KY</option><option value="ru">RU</option><option value="en">EN</option></select>
        <button className="menu-btn" onClick={()=>setMenuOpen(!menuOpen)} aria-label={t.menu}>☰</button>
      </div>
    </header>

    <main>
      {page==='home' && <>
        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow"><i></i> MEDI-CONNECT</span>
            <h1>{lang==='ky'?'Саламаттыкты биргеликте сактайлы':lang==='ru'?'Забота о здоровье вместе':'Better care, together'}</h1>
            <p>{lang==='ky'?'Ишенимдүү ооруканаларды, адистерди жана медициналык кызматтарды бир жерден табыңыз.':lang==='ru'?'Найдите проверенные больницы, специалистов и медицинские услуги в одном месте.':'Find trusted hospitals, specialists and medical services in one place.'}</p>
            <div className="home-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/><button onClick={()=>navigate('hospitals')}>Издөө</button></div>
            <div className="hero-stats"><div><b>30+</b><span>{t.departments}</span></div><div><b>120+</b><span>{t.doctors}</span></div><div><b>24/7</b><span>{t.emergency}</span></div></div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=850&q=90" alt="Medical doctor"/>
            <div className="floating-card"><span class="status-dot"></span><div><b>24/7</b><small>{t.emergency}</small></div></div>
          </div>
        </section>

        <section className="section featured"><div className="section-head"><div><span className="kicker">MEDI-CONNECT</span><h2>{t.hospitals}</h2></div><button className="text-btn" onClick={()=>navigate('hospitals')}>{t.readMore} →</button></div>
          <div className="card-grid hospital-grid">{hospitals.slice(0,3).map(h=><HospitalCard key={h.id} h={h} t={t} lang={lang} cityName={cityName(h)} onOpen={()=>setSelectedHospital(h)} onBook={()=>openBooking(null,h)}/>)}</div>
        </section>

        <section className="section dept-section"><div className="section-head"><div><span className="kicker">{t.servicesLabel}</span><h2>{t.departmentsTitle}</h2></div></div><div className="dept-grid">{departments.slice(0,8).map(d=> <button className="dept-card" key={d.key} onClick={()=>navigate('departments')}><span className="dept-icon">{d.icon}</span><div><b>{d[lang==='en'?'en':lang==='ru'?'ru':'ky']}</b><small>{d[lang==='en'?'enDesc':lang==='ru'?'ruDesc':'kyDesc']}</small></div></button>)}</div></section>
      </>}

      {page==='hospitals' && <section className="page-section"><div className="page-title"><div><span className="kicker">MEDI-CONNECT</span><h1>{t.hospitals}</h1></div><span className="demo-tag">● {t.demo}</span></div>
        <div className="filters"><label>⌕<input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label><select value={city} onChange={e=>setCity(e.target.value)}><option value="all">{t.city}: {t.all}</option>{[...new Set(hospitals.map(cityName))].map(c=> <option key={c}>{c}</option>)}</select><select value={type} onChange={e=>setType(e.target.value)}><option value="all">{t.type}: {t.all}</option><option value="public">{t.public}</option><option value="private">{t.private}</option></select><button onClick={()=>{setQuery('');setCity('all');setType('all')}}>{t.clear}</button></div>
        <p className="result-count"><b>{filteredHospitals.length}</b> {t.results}</p>
        <div className="card-grid hospital-grid">{filteredHospitals.map(h=><HospitalCard key={h.id} h={h} t={t} lang={lang} cityName={cityName(h)} onOpen={()=>setSelectedHospital(h)} onBook={()=>openBooking(null,h)}/>)}</div>
      </section>}

      {page==='departments' && <section className="page-section"><div className="page-title"><div><span className="kicker">MEDI-CONNECT</span><h1>{t.departmentsTitle}</h1></div></div><div className="dept-grid large">{departments.map(d=><button className="dept-card" key={d.key} onClick={()=>navigate('doctors')}><span className="dept-icon">{d.icon}</span><div><b>{d[lang==='en'?'en':lang==='ru'?'ru':'ky']}</b><small>{d[lang==='en'?'enDesc':lang==='ru'?'ruDesc':'kyDesc']}</small></div><span className="arrow">→</span></button>)}</div></section>}

      {page==='doctors' && <section className="page-section"><div className="page-title"><div><span className="kicker">MEDI-CONNECT</span><h1>{t.doctorsTitle}</h1></div><span className="demo-tag">● {t.demo}</span></div><div className="card-grid doctor-grid">{doctors.map(d=><article className="doctor-card" key={d.id}><img src={d.image} alt={localName(d)}/><div className="doctor-content"><span className="spec">{d[lang==='en'?'specEn':lang==='ru'?'specRu':'specKy']}</span><h3>{localName(d)}</h3><p><b>{t.education}:</b> {d.edu}</p><p><b>{d.exp}</b> {t.experience}</p><p className="schedule">◷ {d.hours}</p><div className="doctor-foot"><strong>{d.price.toLocaleString()} сом</strong><button onClick={()=>openBooking(d)}>{t.book}</button></div></div></article>)}</div></section>}

      {page==='services' && <section className="page-section"><div className="page-title"><div><span className="kicker">MEDI-CONNECT</span><h1>{t.servicesTitle}</h1></div><span class="demo-tag">● {t.demo}</span></div><div className="services-grid">{services.map((s,i)=><article className="service-card" key={i}><span className="service-icon">{s.icon}</span><h3>{s[lang==='en'?'nameEn':lang==='ru'?'nameRu':'nameKy']}</h3><p>{s[lang==='en'?'descEn':lang==='ru'?'descRu':'descKy']}</p><div><strong>{s.price.toLocaleString()} сом</strong><button onClick={()=>navigate('hospitals')}>{t.details}</button></div></article>)}</div></section>}

      {page==='map' && <section className="page-section map-page"><div className="page-title"><div><span className="kicker">MEDI-CONNECT</span><h1>{t.mapTitle}</h1></div></div><div className="map-layout"><aside className="map-list">{hospitals.map(h=><button key={h.id} onClick={()=>setSelectedHospital(h)}><img src={h.image} alt=""/><div><b>{h.name}</b><small>{cityName(h)} · {h.address}</small></div></button>)}</aside><div className="map-canvas"><div className="road r1"></div><div className="road r2"></div><div className="road r3"></div><div className="river"></div>{hospitals.map((h,i)=><button key={h.id} className={`map-pin pin${i+1}`} onClick={()=>setSelectedHospital(h)} title={h.name}>+</button>)}</div></div></section>}

      {page==='appointments' && <section className="page-section"><div className="page-title"><div><span className="kicker">MEDI-CONNECT</span><h1>{t.appointments}</h1></div></div>{appointments.length===0?<div className="empty-state"><span>◷</span><h2>{t.noAppointments}</h2><button onClick={()=>navigate('doctors')}>{t.makeAppointment}</button></div>:<div className="appointment-list">{appointments.map(a=><article className="appointment-card" key={a.id}><div className="appointment-status"><span className={a.status==='active'?'active':'cancelled'}>{a.status==='active'?t.active:t.cancelled}</span></div><div className="appointment-info"><h3>{a.hospital}</h3><p><b>{t.department}:</b> {a.department}</p><p><b>{t.doctor}:</b> {a.doctor}</p></div><div className="appointment-date"><b>{a.date}</b><span>{a.time}</span></div>{a.status==='active'&&<button className="cancel-btn" onClick={()=>cancelAppointment(a.id)}>{t.cancel}</button>}</article>)}</div>}</section>}
    </main>

    {selectedHospital && <div className="modal-backdrop" onMouseDown={()=>setSelectedHospital(null)}><aside className="hospital-modal" onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelectedHospital(null)}>×</button><img className="modal-image" src={selectedHospital.image} alt={selectedHospital.name}/><div className="modal-body"><span className="modal-label">● {t.demo}</span><h2>{selectedHospital.name}</h2><div className="modal-rating">★ {selectedHospital.rating} <span>({selectedHospital.reviews} {t.reviews})</span></div><p className="modal-description">{selectedHospital[lang==='en'?'descEn':lang==='ru'?'descRu':'descKy']}</p><div className="modal-info"><div><small>{t.address}</small><b>{selectedHospital.address}</b></div><div><small>{t.hours}</small><b>{selectedHospital.hours}</b></div><div><small>{t.emergency}</small><b>{selectedHospital.emergency}</b></div></div><h3>{t.roomsTitle}</h3><div className="room-tags"><span>1 {lang==='ky'?'кишилик':lang==='ru'?'местная':'person'}</span><span>2 {lang==='ky'?'кишилик':lang==='ru'?'местная':'person'}</span><span>{lang==='ky'?'Көп киши':lang==='ru'?'Многоместная':'Shared'}</span></div><h3>{t.amenities}</h3><div className="amenity-tags">{selectedHospital.amenities.map(a=> <span key={a}>✓ {a}</span>)}</div><div className="modal-actions"><a className="outline-btn" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedHospital.address)}`} target="_blank" rel="noreferrer">⌖ {t.directions}</a><button onClick={()=>openBooking(null,selectedHospital)}>{t.book}</button></div></div></aside></div>}

    {bookingOpen && <div className="modal-backdrop" onMouseDown={()=>setBookingOpen(false)}><div className="booking-modal" onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setBookingOpen(false)}>×</button><span className="kicker">{t.makeAppointment}</span><h2>{selectedHospital?.name}</h2><form onSubmit={saveAppointment}><label>{t.patient}<input required value={form.patient} onChange={e=>setForm({...form,patient:e.target.value})}/></label><label>{t.phone}<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>{t.department}<select value={selectedDoctor?.specKy || departments[0].ky} onChange={()=>{}}>{departments.map(d=><option key={d.key}>{d[lang==='en'?'en':lang==='ru'?'ru':'ky']}</option>)}</select></label><div className="form-row"><label>{t.date}<input required type="date" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label><label>{t.time}<select required value={form.time} onChange={e=>setForm({...form,time:e.target.value})}><option value="">—</option><option>09:00</option><option>10:30</option><option>12:00</option><option>14:30</option><option>16:00</option></select></label></div><button className="confirm-btn" type="submit">{t.confirm}</button></form></div></div>}

    {toast&&<div className="toast">✓ {toast}</div>}
  </div>
}

function HospitalCard({h,t,lang,cityName,onOpen,onBook}){
  return <article className="hospital-card"><div className="card-image"><img src={h.image} alt={h.name}/><span className="type-tag">{h.type==='public'?t.public:t.private}</span></div><div className="card-body"><div className="card-location">⌖ {cityName} · {h.address}</div><h3>{h.name}</h3><div className="rating">★ <b>{h.rating}</b><span>({h.reviews})</span></div><p>{h[lang==='en'?'descEn':lang==='ru'?'descRu':'descKy']}</p><div className="card-foot"><button className="details-btn" onClick={onOpen}>{t.details}</button><button className="book-btn" onClick={onBook}>{t.book}</button></div></div></article>
}

export default App
