import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpDown,
  Bell,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CreditCard,
  Globe,
  House,
  MapPinned,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Ticket,
  TrainFront,
  Users,
  Wallet,
} from 'lucide-react'
import './App.css'

const stationCatalog = [
  'Danapur Cantonment',
  'Saguna More',
  'RPS More',
  'Patliputra',
  'Rukanpura',
  'Raja Bazar',
  'Patna Zoo',
  'Vikas Bhawan',
  'Vidyut Bhawan',
  'Akashvani',
  'Patna Junction',
  'Mithapur',
  'Ramkrishna Nagar',
  'Jaganpur',
  'Khemni Chak',
  'Gandhi Maidan',
  'PMCH',
  'Patna University',
  'Moin Ul Haq Stadium',
  'Rajendra Nagar',
  'Malahi Pakri',
  'Bhoothnath',
  'Zero Mile',
  'New ISBT',
]

const lineColors = {
  Blue: '#1d5eff',
  Orange: '#ff7d35',
  Red: '#ef4444',
  Green: '#19a273',
  Yellow: '#f4c95d',
  Violet: '#8d5cf6',
  Pink: '#f472b6',
}

const serviceCards = [
  { title: 'Plan or Book', icon: Ticket, tone: 'light' },
  { title: 'Smart Card', icon: Wallet, tone: 'light' },
  { title: 'Rent a Locker', icon: ShieldCheck, tone: 'light' },
  { title: 'Metro Map', icon: MapPinned, tone: 'light' },
]

const quickServices = [
  { label: 'Tour Guide', icon: TrainFront },
  { label: 'Metro Museum', icon: House },
  { label: 'Nearest Metro Station', icon: MapPinned },
  { label: 'Metro Station Line', icon: Ticket },
  { label: 'Lost & Found', icon: Search },
  { label: 'DMRC Helpline', icon: Phone },
  { label: 'First & Last Metro', icon: Clock3 },
  { label: 'Railway Station Near Metro', icon: TrainFront },
]

const commuterInsights = [
  { label: 'Crowd level', value: 'Low' },
  { label: 'Best departure', value: '09:10 AM' },
  { label: 'Platform', value: '2' },
  { label: 'Accessible', value: 'Lift + Escalator' },
]

const lineLookup = {
  'Danapur Cantonment': 'Blue',
  'Saguna More': 'Blue',
  'RPS More': 'Blue',
  'Patliputra': 'Blue',
  'Rukanpura': 'Blue',
  'Raja Bazar': 'Blue',
  'Patna Zoo': 'Blue',
  'Vikas Bhawan': 'Blue',
  'Vidyut Bhawan': 'Blue',
  'Akashvani': 'Blue',
  'Patna Junction': 'Blue',
  'Mithapur': 'Blue',
  'Ramkrishna Nagar': 'Blue',
  'Jaganpur': 'Blue',
  'Khemni Chak': 'Blue',
  'Gandhi Maidan': 'Orange',
  'PMCH': 'Orange',
  'Patna University': 'Orange',
  'Moin Ul Haq Stadium': 'Orange',
  'Rajendra Nagar': 'Orange',
  'Malahi Pakri': 'Orange',
  'Bhoothnath': 'Orange',
  'Zero Mile': 'Orange',
  'New ISBT': 'Orange',
}

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function getStationWithLine(name) {
  const line = lineLookup[name] || 'Blue'
  return { name, line, color: lineColors[line] }
}

function App() {
  const [screen, setScreen] = useState('login')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otpDigits, setOtpDigits] = useState(['', '', '', ''])
  const [theme, setTheme] = useState('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [journey, setJourney] = useState({
    from: 'Hindon River',
    to: 'Malviya Nagar',
    date: '16 Feb 2024',
    time: '10:21 AM',
  })
  const [tripMode, setTripMode] = useState('smart')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectorType, setSelectorType] = useState(null)
  const [showUpi, setShowUpi] = useState(false)
  const [paymentState, setPaymentState] = useState('pending')
  const [timer, setTimer] = useState(300)

  const stationOptions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return stationCatalog
    return stationCatalog.filter((station) => station.toLowerCase().includes(query))
  }, [searchQuery])

  useEffect(() => {
    if (screen !== 'payment') return

    const interval = window.setInterval(() => {
      setTimer((current) => {
        if (current <= 1) {
          window.clearInterval(interval)
          setPaymentState('success')
          return 0
        }
        return current - 1
      })
    }, 1000)

    return () => window.clearInterval(interval)
  }, [screen])

  const routePreview = useMemo(() => {
    const actualSource = journey.from
    const actualDestination = journey.to
    if (!actualSource || !actualDestination || actualSource === actualDestination) {
      return {
        stations: [actualSource || 'Hindon River', actualDestination || 'Malviya Nagar'],
        fare: 60,
        time: 22,
      }
    }

    const sourceIndex = stationCatalog.indexOf(actualSource)
    const destinationIndex = stationCatalog.indexOf(actualDestination)
    const distance = Math.max(1, Math.abs(sourceIndex - destinationIndex) + 1)
    const routeStations = stationCatalog.slice(Math.min(sourceIndex, destinationIndex), Math.max(sourceIndex, destinationIndex) + 1)
    return {
      stations: routeStations,
      fare: 60 + Math.max(0, distance - 4) * 10,
      time: 12 + distance * 2,
    }
  }, [journey])

  const routeIntelligence = useMemo(() => {
    const sourceLine = lineLookup[journey.from] || 'Blue'
    const destinationLine = lineLookup[journey.to] || 'Orange'
    const interchangeNeeded = sourceLine !== destinationLine
    const approxDelay = tripMode === 'fastest' ? '2 min faster' : 'Less crowd'

    return {
      sourceLine,
      destinationLine,
      interchangeNeeded,
      transferPoint: interchangeNeeded ? 'Patna Junction' : 'No transfer',
      crowdStatus: tripMode === 'smart' ? 'Moderate crowd' : 'Light crowd',
      departureWindow: tripMode === 'smart' ? 'Best window: 09:10 AM' : 'Best window: 08:55 AM',
      nextTrain: interchangeNeeded ? 'Next train in 3 min' : 'Next train in 2 min',
      travelHint: approxDelay,
    }
  }, [journey, tripMode])

  const handleOtpChange = (index, value) => {
    const next = [...otpDigits]
    next[index] = value
    setOtpDigits(next)

    if (value && index < otpDigits.length - 1) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  const goBack = () => {
    if (screen === 'verify') setScreen('login')
    else if (screen === 'home') setScreen('verify')
    else if (screen === 'search') setScreen('home')
    else if (screen === 'planner') setScreen('home')
    else if (screen === 'payment') setScreen('planner')
    else if (screen === 'success') setScreen('payment')
    else if (screen === 'login') setScreen('login')
  }

  const chooseStation = (station) => {
    if (selectorType === 'from') {
      setJourney((current) => ({ ...current, from: station }))
    }
    if (selectorType === 'to') {
      setJourney((current) => ({ ...current, to: station }))
    }
    setSelectorType(null)
    setSearchQuery('')
    setScreen('planner')
  }

  const handleSwap = () => {
    setJourney((current) => ({ ...current, from: current.to, to: current.from }))
  }

  const handleRouteSubmit = () => {
    setScreen('payment')
    setPaymentState('pending')
    setTimer(300)
  }

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  const toggleMenu = () => {
    setMenuOpen((currentMenu) => !currentMenu)
  }

  const renderStationSelector = () => (
    <div className="full-screen-sheet">
      <div className="sheet-header">
        <button type="button" className="icon-action" onClick={() => setSelectorType(null)} aria-label="Back">
          <ChevronLeft size={24} />
        </button>
        <div className="sheet-title">{selectorType === 'from' ? 'Select From Station' : 'Select To Station'}</div>
        <button type="button" className="icon-action subtle" onClick={() => setSearchQuery('')} aria-label="Clear search">
          <Search size={18} />
        </button>
      </div>

      <div className="search-box large-box">
        <Search size={18} />
        <input
          type="text"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder={selectorType === 'from' ? 'Type station name here...' : 'Type station name here...'}
        />
      </div>

      <div className="station-list">
        {stationOptions.map((station) => {
          const meta = getStationWithLine(station)
          return (
            <button key={station} type="button" className="station-row" onClick={() => chooseStation(station)}>
              <span className="station-name">{station}</span>
              <span className="line-pill" style={{ background: `${meta.color}22`, color: meta.color, borderColor: `${meta.color}55` }}>
                {meta.line} Line
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )

  const renderLoginScreen = () => (
    <div className="device-shell blush">
      <div className="app-logo-wrap">
        <div className="metro-mark">
          <span className="metro-inner" />
        </div>
      </div>
      <div className="brand-name serif">दिल्ली मेट्रो रेल कॉर्पोरेशन लिमिटेड</div>
      <div className="empty-space" />
      <div className="brand-name english">Patna Metro</div>
    </div>
  )

  const renderOtpScreen = () => (
    <div className="device-shell blush">
      <div className="header-row compact">
        <button type="button" className="icon-action" onClick={goBack} aria-label="Back">
          <ArrowLeft size={18} />
        </button>
        <button type="button" className="icon-action muted" aria-label="Notifications">
          <Bell size={16} />
        </button>
      </div>

      <div className="otp-title">Verify your mobile number</div>
      <div className="helper-text">OTP have been sent to mobile number 8804440044</div>

      <div className="otp-row">
        {otpDigits.map((digit, index) => (
          <input
            key={`otp-${index}`}
            id={`otp-${index}`}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(event) => handleOtpChange(index, event.target.value.replace(/\D/g, '').slice(-1))}
            className="otp-box"
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>

      <div className="otp-meta-row">
        <span>Auto fetch OTP sent via SMS</span>
        <span>27 Sec</span>
      </div>

      <div className="secondary-link">Resend OTP</div>

      <button type="button" className="cta-button red" onClick={() => setScreen('home')}>
        Submit
      </button>

      <button type="button" className="inline-back" onClick={goBack}>Back</button>
    </div>
  )

  const renderHomeScreen = () => (
    <div className="device-shell light">
      <div className="header-row compact spaced">
        <button type="button" className="icon-action" aria-label="Menu" onClick={toggleMenu}><Menu size={18} /></button>
        <div className="brand-inline">
          <div className="mini-logo"><span className="mini-inner" /></div>
          <span>PATNA <strong>METRO</strong></span>
        </div>
        <div className="header-actions">
          <button type="button" className="icon-action" aria-label="Toggle theme" onClick={toggleTheme}><Globe size={16} /></button>
          <button type="button" className="icon-action" aria-label="Favorites"><Star size={16} /></button>
        </div>
      </div>

      {menuOpen && (
        <div className="menu-drawer">
          <div className="menu-header">Quick menu</div>
          <button type="button" className="menu-item" onClick={() => setScreen('home')}>Home</button>
          <button type="button" className="menu-item" onClick={() => setScreen('planner')}>Plan Journey</button>
          <button type="button" className="menu-item" onClick={() => setScreen('search')}>Metro Map</button>
          <button type="button" className="menu-item" onClick={() => setScreen('search')}>Stations</button>
        </div>
      )}

      <div className="home-content">
        <div className="greeting-row">
          <h2>Hi Traveller!</h2>
          <button type="button" className="pill-button">India</button>
        </div>
        <div className="search-box home-search">
          <Search size={18} />
          <input type="text" placeholder="Search by keyword" />
        </div>

        <div className="smart-banner">
          <div>
            <div className="smart-kicker">Smart trip insights</div>
            <div className="smart-title">{journey.from} → {journey.to}</div>
          </div>
          <div className="smart-badge">{routeIntelligence.crowdStatus}</div>
        </div>

        <div className="insight-grid">
          {commuterInsights.map(({ label, value }) => (
            <div key={label} className="insight-pill">
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className="grid-card-row">
          {serviceCards.map(({ title, icon: Icon }) => (
            <button key={title} type="button" className="service-card" onClick={() => {
              if (title === 'Plan or Book') setScreen('planner')
              if (title === 'Metro Map') setScreen('planner')
            }}>
              <div className="service-icon"><Icon size={20} /></div>
              <div className="service-title">{title}</div>
            </button>
          ))}
        </div>

        <div className="section-label-row">
          <span>Other Services</span>
          <button type="button" className="link-button">See All</button>
        </div>

        <div className="service-grid">
          {quickServices.map(({ label, icon: Icon }) => (
            <button key={label} type="button" className="mini-service" onClick={() => setScreen('search')}>
              <div className="mini-service-icon"><Icon size={18} /></div>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bottom-nav">
        <button type="button" className="nav-item active"><House size={17} />Home</button>
        <button type="button" className="nav-item" onClick={() => setScreen('planner')}><Ticket size={17} />Ticket</button>
        <button type="button" className="nav-item"><Search size={17} />Scan</button>
        <button type="button" className="nav-item"><ShieldCheck size={17} />Locker</button>
      </div>
    </div>
  )

  const renderSearchScreen = () => (
    <div className="device-shell light">
      <div className="sheet-header with-search">
        <button type="button" className="icon-action" onClick={() => setScreen('home')} aria-label="Back">
          <ChevronLeft size={22} />
        </button>
        <div className="search-box inline-search">
          <Search size={18} />
          <input type="text" placeholder="Search Station" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
        </div>
      </div>

      <div className="station-list compact-list">
        {stationOptions.map((station) => {
          const meta = getStationWithLine(station)
          return (
            <button key={station} type="button" className="station-row input-style" onClick={() => {
              if (selectorType) {
                chooseStation(station)
              } else {
                setJourney((current) => ({ ...current, from: station }))
                setScreen('planner')
              }
            }}>
              <span className="station-name">{station}</span>
              <span className="line-pill" style={{ background: `${meta.color}22`, color: meta.color, borderColor: `${meta.color}44` }}>{meta.line}</span>
            </button>
          )
        })}
      </div>
    </div>
  )

  const renderPlannerScreen = () => (
    <div className="device-shell light planner-shell">
      <div className="header-row compact spaced top-bare">
        <button type="button" className="icon-action" onClick={() => setScreen('home')} aria-label="Back">
          <ArrowLeft size={18} />
        </button>
        <div className="planner-heading">Plan Your Journey</div>
      </div>

      <div className="journey-card">
        <div className="trip-row">
          <div className="trip-icon"><TrainFront size={16} /></div>
          <button type="button" className="trip-entry" onClick={() => {
            setSelectorType('from')
            setScreen('search')
          }}>
            <span className="entry-label">Depart From</span>
            <span className="entry-value">{journey.from}</span>
          </button>
        </div>

        <button type="button" className="swap-button" onClick={handleSwap} aria-label="Swap stations">
          <ArrowUpDown size={16} />
        </button>

        <div className="trip-row">
          <div className="trip-icon destination"><TrainFront size={16} /></div>
          <button type="button" className="trip-entry" onClick={() => {
            setSelectorType('to')
            setScreen('search')
          }}>
            <span className="entry-label">Destination</span>
            <span className="entry-value">{journey.to}</span>
          </button>
        </div>
      </div>

      <div className="date-row">
        <div className="date-box">
          <CalendarDays size={16} />
          <span>{journey.date}</span>
        </div>
        <div className="date-box">
          <Clock3 size={16} />
          <span>{journey.time}</span>
        </div>
      </div>

      <div className="pref-panel">
        <div className="pref-header">Advance Filter</div>
        <div className="toggle-row">
          <label className="toggle-pill">
            <input type="radio" name="mode" checked={tripMode === 'smart'} onChange={() => setTripMode('smart')} /> Smart route
          </label>
          <label className="toggle-pill">
            <input type="radio" name="mode" checked={tripMode === 'fastest'} onChange={() => setTripMode('fastest')} /> Fastest route
          </label>
        </div>
        <label className="checkbox-line"><input type="checkbox" /> Including Airport Line</label>
      </div>

      <div className="smart-insights-panel">
        <div className="panel-header">Route intelligence</div>
        <div className="insight-grid route-grid">
          <div className="insight-pill">
            <span>Departure</span>
            <strong>{routeIntelligence.departureWindow}</strong>
          </div>
          <div className="insight-pill">
            <span>Transfer</span>
            <strong>{routeIntelligence.transferPoint}</strong>
          </div>
          <div className="insight-pill">
            <span>Train status</span>
            <strong>{routeIntelligence.nextTrain}</strong>
          </div>
          <div className="insight-pill">
            <span>Comfort</span>
            <strong>{routeIntelligence.travelHint}</strong>
          </div>
        </div>
      </div>

      <button type="button" className="cta-button red" onClick={handleRouteSubmit}>Show Routes &amp; Fare</button>
      <button type="button" className="inline-back muted-link" onClick={() => setJourney({ from: 'Hindon River', to: 'Malviya Nagar', date: '16 Feb 2024', time: '10:21 AM' })}>Reset</button>
    </div>
  )

  const renderPaymentScreen = () => (
    <div className="device-shell light payment-shell">
      <div className="header-row compact top-bare">
        <button type="button" className="icon-action" onClick={goBack} aria-label="Back">
          <ArrowLeft size={18} />
        </button>
        <div className="payment-header">Payment with UPI</div>
      </div>

      <div className="timer-ring" style={{ '--progress': `${(timer / 300) * 100}%` }}>
        <div className="timer-inner">
          <div className="timer-value">{String(Math.floor(timer / 60)).padStart(2, '0')}:{String(timer % 60).padStart(2, '0')}</div>
          <div className="timer-subtitle">Mins remaining</div>
        </div>
      </div>

      <div className="payment-step">
        <div className="step-title">Step 1</div>
        <div className="step-copy">Go to your UPI</div>
      </div>

      <div className="payment-step">
        <div className="step-title">Step 2</div>
        <div className="step-copy">Check pending requests and approve payment by entering UPI PIN</div>
      </div>

      <button type="button" className="upi-button" onClick={() => setShowUpi(true)}>Select your UPI app</button>

      {showUpi && (
        <div className="upi-sheet">
          <div className="upi-sheet-header">
            <span>Select your UPI app</span>
            <button type="button" className="close-upi" onClick={() => setShowUpi(false)}>×</button>
          </div>
          <div className="upi-list">
            {['IndiBank', 'SBI bank', 'JioBank', 'Paytm'].map((bank) => (
              <button key={bank} type="button" className="upi-item" onClick={() => {
                setShowUpi(false)
                setPaymentState('success')
                setScreen('success')
              }}>{bank}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  const renderSuccessScreen = () => (
    <div className="device-shell light success-shell">
      <div className="success-mark-wrap">
        <div className="success-mark"><Check size={42} /></div>
      </div>

      <div className="success-title">Congratulations!</div>
      <div className="success-amount">₹ 60</div>

      <div className="success-meta">
        <div className="meta-row">
          <span>Order ID</span>
          <strong>DLMEQ9445168415312</strong>
        </div>
        <div className="meta-row">
          <span>Reference ID</span>
          <strong>412537864123255</strong>
        </div>
        <div className="meta-time">09:50 AM, 18 Feb 2024</div>
      </div>

      <button type="button" className="cta-button red" onClick={() => setScreen('home')}>GoToMy Tickets</button>
    </div>
  )

  const screens = {
    login: renderLoginScreen(),
    verify: renderOtpScreen(),
    home: renderHomeScreen(),
    search: renderSearchScreen(),
    planner: renderPlannerScreen(),
    payment: renderPaymentScreen(),
    success: renderSuccessScreen(),
  }

  return (
    <div className={`app-frame ${theme}`}>
      {screens[screen]}
      {selectorType && renderStationSelector()}
    </div>
  )
}

export default App
