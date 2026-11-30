import { useEffect, useMemo, useState } from 'react'
import {
  Accessibility, ArrowLeft, ArrowRight, Bell, BellRing, BookOpen, BriefcaseBusiness,
  Check, CheckCircle2, ChevronRight, CircleHelp, Clock3, ExternalLink, FileCheck2,
  GraduationCap, Headphones, Heart, Home, House, Info, Languages, Leaf, LoaderCircle,
  LockKeyhole, LogOut, MapPin, Menu, Mic, Pencil, Phone, RotateCcw, Search, Send,
  ShieldCheck, Sparkles, Sprout, User, UserRound, Users, Volume2, X, XCircle,
} from 'lucide-react'
import { languages, schemes, translations, type Scheme } from './data'

type Tab = 'home' | 'explore' | 'applied' | 'profile'
type Route = Tab | 'scheme' | 'eligibility' | 'result' | 'voice-results' | 'saved' | 'application' | 'edit-profile' | 'language' | 'support' | 'about' | 'notifications'
type UserData = { name: string; mobile: string; location: string; password?: string }
type Application = { id: string; schemeId: string; date: string; ref: string; status: 'Applied' | 'Under Process' | 'Approved' | 'Rejected' }

const iconMap = {
  leaf: Leaf, health: Heart, home: House, education: GraduationCap, work: BriefcaseBusiness,
  women: UserRound, senior: Users, access: Accessibility,
}

const categoryIcons: Record<string, typeof Leaf> = {
  Agriculture: Sprout, Health: Heart, Education: GraduationCap, Women: UserRound,
  'Senior Citizens': Users, Students: BookOpen, 'Daily Wage Workers': BriefcaseBusiness,
  'Persons with Disabilities': Accessibility, More: Menu,
}

const colorStyles: Record<string, string> = {
  mint: 'bg-[#e8f3e8] text-[#36aa83]', peach: 'bg-[#fff0e9] text-[#ff694c]',
  blue: 'bg-[#e9efff] text-[#3c70e8]', lavender: 'bg-[#f0eaf8] text-[#8c6bc1]',
  coral: 'bg-[#fff0e9] text-[#ff694c]',
}

const sampleApplications: Application[] = [
  { id: 'app-1', schemeId: 'pm-kisan', date: '12 Nov 2025', ref: 'HK-PMK-482901', status: 'Under Process' },
  { id: 'app-2', schemeId: 'ayushman', date: '03 Oct 2025', ref: 'HK-ABY-147208', status: 'Approved' },
  { id: 'app-3', schemeId: 'scholarship', date: '26 Sep 2025', ref: 'HK-NSP-730194', status: 'Rejected' },
]

function load<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) || '') as T } catch { return fallback }
}

function Logo() {
  return <div className="font-display text-[28px] font-extrabold tracking-[-1.5px] text-navy">Haq Ka<span className="ml-1 inline-block text-coral">ˎ</span></div>
}

function TopBar({ title, back, action }: { title?: string; back?: () => void; action?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-20 flex min-h-16 items-center gap-3 bg-[#fffaf4]/85 px-5 py-3 backdrop-blur-xl">
      {back ? <button aria-label="Go back" onClick={back} className="grid size-10 place-items-center rounded-full bg-white/70"><ArrowLeft size={21} /></button> : <Logo />}
      {title && <h1 className="font-display flex-1 text-lg font-bold">{title}</h1>}
      {!title && <div className="flex-1" />}
      {action}
    </header>
  )
}

function BottomNav({ active, onSelect, t }: { active: Tab; onSelect: (tab: Tab) => void; t: Record<string, string> }) {
  const items: [Tab, typeof Home][] = [['home', Home], ['explore', Search], ['applied', FileCheck2], ['profile', User]]
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 flex h-[78px] items-start justify-around border-t border-[#e9e2da] bg-[#fffaf4]/95 px-3 pt-3 backdrop-blur-xl">
      {items.map(([id, Icon]) => (
        <button key={id} onClick={() => onSelect(id)} className={`relative flex min-w-16 flex-col items-center gap-1 text-[11px] font-medium transition ${active === id ? 'text-navy' : 'text-[#9698a8]'}`}>
          {active === id && <span className="absolute -top-3 h-0.5 w-7 rounded-full bg-coral" />}
          <Icon size={21} strokeWidth={active === id ? 2.6 : 2} fill={active === id ? 'currentColor' : 'none'} />
          <span>{t[id]}</span>
        </button>
      ))}
    </nav>
  )
}

function SchemeIcon({ scheme, size = 'md' }: { scheme: Scheme; size?: 'sm' | 'md' | 'lg' }) {
  const Icon = iconMap[scheme.icon]
  return <div className={`grid shrink-0 place-items-center rounded-2xl ${colorStyles[scheme.color]} ${size === 'lg' ? 'size-16' : size === 'sm' ? 'size-10 rounded-xl' : 'size-12'}`}><Icon size={size === 'lg' ? 30 : 23} strokeWidth={2.2} /></div>
}

function SchemeRow({ scheme, onClick }: { scheme: Scheme; onClick: () => void }) {
  return (
    <button onClick={onClick} className="soft-card flex w-full items-center gap-3 rounded-[20px] p-3.5 text-left transition active:scale-[.99]">
      <SchemeIcon scheme={scheme} />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-display text-[15px] font-bold">{scheme.shortName}</h3>
        <p className="mt-0.5 line-clamp-1 text-xs text-[#6e7180]">{scheme.description}</p>
      </div>
      <ChevronRight size={19} />
    </button>
  )
}

function Splash({ done }: { done: () => void }) {
  useEffect(() => { const timer = window.setTimeout(done, 1300); return () => clearTimeout(timer) }, [done])
  return (
    <div onClick={done} className="app-shell relative flex min-h-[100dvh] cursor-pointer flex-col items-center justify-center overflow-hidden">
      <div className="absolute -right-24 top-[-5rem] size-72 rounded-full bg-[#899cf0]/30 blur-3xl" />
      <div className="absolute -left-20 bottom-[-5rem] size-72 rounded-full bg-[#ff9d76]/30 blur-3xl" />
      <div className="relative grid size-24 place-items-center rounded-[32px] bg-navy text-white shadow-2xl"><Leaf size={42} /><Sparkles className="absolute -right-3 -top-3 text-coral" /></div>
      <div className="mt-6"><Logo /></div>
      <p className="mt-2 text-sm text-[#6e7180]">Government schemes, made simpler.</p>
    </div>
  )
}

function Onboarding({ onComplete }: { onComplete: (u: UserData, guest?: boolean) => void }) {
  const [step, setStep] = useState<'welcome' | 'language' | 'auth' | 'signup' | 'forgot' | 'profile'>('welcome')
  const [language, setLanguage] = useState('English')
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [form, setForm] = useState({ name: '', mobile: '', password: '', location: '' })
  const [error, setError] = useState('')

  const submitAuth = () => {
    setError('')
    if (!/^\d{10}$/.test(form.mobile) || form.password.length < 4) { setError('Enter a 10-digit mobile number and at least 4 characters for password.'); return }
    if (mode === 'signup') { setStep('profile'); return }
    const registered = load<UserData | null>('haq-registered-user', null)
    if (!registered || registered.mobile !== form.mobile || registered.password !== form.password) { setError('Demo account not found. Sign up first or continue as guest.'); return }
    localStorage.setItem('haq-language', language)
    onComplete(registered)
  }
  const finishSignup = () => {
    if (!form.name.trim() || !form.location.trim()) { setError('Please add your name and location.'); return }
    const user = { name: form.name.trim(), mobile: form.mobile, password: form.password, location: form.location.trim() }
    localStorage.setItem('haq-registered-user', JSON.stringify(user))
    localStorage.setItem('haq-language', language)
    onComplete(user)
  }

  if (step === 'welcome') return (
    <div className="app-shell flex min-h-[100dvh] flex-col px-7 pb-8 pt-20">
      <div className="grid size-16 place-items-center rounded-[22px] bg-navy text-white shadow-xl"><Leaf size={30} /></div>
      <div className="mt-auto">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-coral">Welcome to Haq Ka</p>
        <h1 className="font-display text-[38px] font-extrabold leading-[1.08] tracking-[-1.5px]">Your rights.<br />Your schemes.<br /><span className="text-coral">Made simple.</span></h1>
        <p className="mt-5 max-w-sm text-[15px] leading-6 text-[#626777]">Discover government benefits, understand your eligibility, and keep every application in one safe place.</p>
        <button onClick={() => setStep('language')} className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-navy font-bold text-white shadow-xl">Get started <ArrowRight size={19} /></button>
      </div>
    </div>
  )

  if (step === 'language') return (
    <div className="app-shell min-h-[100dvh] px-5 pb-7 pt-5">
      <button onClick={() => setStep('welcome')} className="grid size-10 place-items-center rounded-full bg-white"><ArrowLeft size={20} /></button>
      <div className="mt-8 px-2"><Languages size={34} className="text-coral" /><h1 className="font-display mt-4 text-3xl font-extrabold">Choose your language</h1><p className="mt-2 text-sm text-[#6e7180]">You can change this anytime in Profile.</p></div>
      <div className="mt-7 grid grid-cols-2 gap-2.5">
        {languages.map(l => <button key={l} onClick={() => setLanguage(l)} className={`rounded-2xl border p-4 text-left font-semibold ${language === l ? 'border-navy bg-navy text-white' : 'border-white bg-white/75'}`}>{l}{language === l && <Check className="float-right" size={18} />}</button>)}
      </div>
      <button onClick={() => setStep('auth')} className="mt-5 h-14 w-full rounded-2xl bg-navy font-bold text-white">Continue</button>
    </div>
  )

  if (step === 'forgot') return (
    <div className="app-shell min-h-[100dvh] px-6 pt-6">
      <button onClick={() => setStep('auth')} className="grid size-10 place-items-center rounded-full bg-white"><ArrowLeft size={20} /></button>
      <LockKeyhole className="mt-16 text-coral" size={38} /><h1 className="font-display mt-4 text-3xl font-extrabold">Reset demo password</h1>
      <p className="mt-3 text-sm leading-6 text-[#6e7180]">No OTP will be sent in this prototype. Enter the mobile number used during signup to reset the local demo account.</p>
      <input value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} placeholder="10-digit mobile number" className="mt-8 h-14 w-full rounded-2xl border border-[#e8e1da] bg-white px-4 outline-none focus:border-navy" />
      <button onClick={() => { const u = load<UserData | null>('haq-registered-user', null); if (u?.mobile === form.mobile) { setMode('signup'); setForm({ ...form, name: u.name, location: u.location }); setStep('signup'); setError('Create a new password for your local demo account.') } else setError('No local demo account found for this number.') }} className="mt-4 h-14 w-full rounded-2xl bg-navy font-bold text-white">Continue</button>
      {error && <p className="mt-3 rounded-xl bg-[#fff0e9] p-3 text-sm text-[#b94d38]">{error}</p>}
    </div>
  )

  if (step === 'profile') return (
    <div className="app-shell min-h-[100dvh] px-6 pt-6">
      <p className="text-xs font-bold uppercase tracking-[.16em] text-coral">One last step</p><h1 className="font-display mt-3 text-3xl font-extrabold">Tell us about you</h1>
      <p className="mt-2 text-sm text-[#6e7180]">This helps make your experience more relevant.</p>
      <label className="mt-8 block text-sm font-semibold">Full name</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Utkarsh Raj" className="mt-2 h-14 w-full rounded-2xl border border-[#e8e1da] bg-white px-4 outline-none focus:border-navy" />
      <label className="mt-5 block text-sm font-semibold">City, State</label><input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Ahmedabad, Gujarat" className="mt-2 h-14 w-full rounded-2xl border border-[#e8e1da] bg-white px-4 outline-none focus:border-navy" />
      {error && <p className="mt-3 text-sm text-[#c84f3a]">{error}</p>}
      <button onClick={finishSignup} className="mt-7 h-14 w-full rounded-2xl bg-navy font-bold text-white">Create my account</button>
    </div>
  )

  return (
    <div className="app-shell flex min-h-[100dvh] flex-col px-6 pb-8 pt-7">
      <button onClick={() => setStep('language')} className="grid size-10 place-items-center rounded-full bg-white"><ArrowLeft size={20} /></button>
      <div className="mt-10"><Logo /><h1 className="font-display mt-7 text-3xl font-extrabold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1><p className="mt-2 text-sm text-[#6e7180]">{mode === 'login' ? 'Log in to continue your journey.' : 'Your details stay in this browser for the demo.'}</p></div>
      {mode === 'signup' && <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="mt-7 h-14 rounded-2xl border border-[#e8e1da] bg-white px-4 outline-none focus:border-navy" />}
      <input value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} inputMode="numeric" placeholder="Mobile number" className={`${mode === 'signup' ? 'mt-3' : 'mt-7'} h-14 rounded-2xl border border-[#e8e1da] bg-white px-4 outline-none focus:border-navy`} />
      <input value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} type="password" placeholder="Password" className="mt-3 h-14 rounded-2xl border border-[#e8e1da] bg-white px-4 outline-none focus:border-navy" />
      {error && <p className="mt-3 rounded-xl bg-[#fff0e9] p-3 text-sm text-[#b94d38]">{error}</p>}
      {mode === 'login' && <button onClick={() => setStep('forgot')} className="mt-3 self-end text-sm font-semibold text-[#4e6594]">Forgot password?</button>}
      <button onClick={submitAuth} className="mt-5 h-14 rounded-2xl bg-navy font-bold text-white">{mode === 'login' ? 'Log in' : 'Continue'}</button>
      <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }} className="mt-5 text-sm font-semibold">{mode === 'login' ? 'New here? Create an account' : 'Already registered? Log in'}</button>
      <div className="my-6 flex items-center gap-3 text-xs text-[#a1a1aa]"><span className="h-px flex-1 bg-[#ded8d1]" />OR<span className="h-px flex-1 bg-[#ded8d1]" /></div>
      <button onClick={() => { localStorage.setItem('haq-language', language); onComplete({ name: 'Demo Guest', mobile: '', location: 'India' }, true) }} className="h-14 rounded-2xl border border-navy font-bold">Explore as guest</button>
    </div>
  )
}

function HomeScreen({ t, language, openScheme, explore, openNotifications, startVoice }: { t: Record<string, string>; language: string; openScheme: (s: Scheme) => void; explore: () => void; openNotifications: () => void; startVoice: () => void }) {
  return (
    <div className="px-5 pb-28">
      <div className="flex items-center pt-5"><Logo /><div className="flex-1" /><button onClick={openNotifications} className="relative grid size-11 place-items-center rounded-full bg-white/70"><Bell size={21} /><span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-coral" /></button></div>
      <section className="pt-12"><p className="font-display text-[34px] font-extrabold tracking-[-1.4px]">{t.greeting}</p><p className="mt-1 text-[16px] text-[#4f5969]">{t.tagline}</p></section>
      <button onClick={startVoice} className="soft-card mesh-card mt-7 flex w-full flex-col items-center rounded-[36px] px-5 py-7">
        <div className="mb-4 flex items-center gap-4">
          <Volume2 className="text-[#8d91a2]" size={24} /><div className="grid size-16 place-items-center rounded-full bg-navy text-white shadow-xl"><Mic size={28} /></div><Volume2 className="text-[#8d91a2]" size={24} />
        </div>
        <span className="max-w-44 text-center font-display text-base font-bold">{t.voice}</span>
        <span className="mt-1 text-xs text-[#777b88]">{language === 'Hindi' ? 'आवाज़ या टेक्स्ट का उपयोग करें' : 'Use voice or type instead'}</span>
      </button>
      <div className="mt-8 flex items-center"><h2 className="font-display text-lg font-bold">{t.popular}</h2><button onClick={explore} className="ml-auto flex items-center gap-1 text-sm font-semibold">{t.seeAll} <ArrowRight size={16} /></button></div>
      <div className="hide-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-3">
        {schemes.slice(0, 5).map(s => <button key={s.id} onClick={() => openScheme(s)} className={`w-[128px] shrink-0 rounded-[22px] p-4 text-left ${colorStyles[s.color]}`}><SchemeIcon scheme={s} size="sm" /><p className="mt-5 min-h-10 text-[13px] font-bold leading-4 text-navy">{s.shortName}</p></button>)}
      </div>
      <button onClick={() => openScheme(schemes[0])} className="relative mt-4 flex w-full overflow-hidden rounded-[25px] bg-[#ffe7ce] p-5 text-left">
        <div className="relative z-10"><span className="text-xs font-bold uppercase tracking-[.14em] text-[#ad6235]">Featured</span><h3 className="font-display mt-1 text-xl font-extrabold">Kisan Samman</h3><p className="mt-2 max-w-[190px] text-xs text-[#5e5e65]">Financial support for eligible farmer families.</p></div>
        <div className="absolute -bottom-10 -right-5 size-40 rounded-full bg-gradient-to-br from-[#ffad70] to-[#747ddb] opacity-70 blur-2xl" /><span className="absolute bottom-5 right-5 grid size-10 place-items-center rounded-full bg-navy text-white"><ArrowRight size={18} /></span>
      </button>
    </div>
  )
}

function ExploreScreen({ t, openScheme, startDiscovery }: { t: Record<string, string>; openScheme: (s: Scheme) => void; startDiscovery: () => void }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['Agriculture', 'Health', 'Students', 'Women', 'Senior Citizens', 'Daily Wage Workers', 'Persons with Disabilities', 'More']
  const filtered = schemes.filter(s => {
    const q = query.toLowerCase()
    const searchMatch = !q || [s.name, s.category, s.description, ...s.keywords].join(' ').toLowerCase().includes(q)
    const categoryMatch = category === 'All' || category === 'More' || s.category === category || (category === 'Students' && s.category === 'Education')
    return searchMatch && categoryMatch
  })
  return (
    <div className="px-5 pb-28 pt-5">
      <Logo />
      <div className="relative mt-6"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#687085]" size={20} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search} className="h-14 w-full rounded-[22px] border border-white bg-white/70 pl-12 pr-10 text-sm outline-none focus:border-[#b5b9cf]" />{query && <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2"><X size={18} /></button>}</div>
      <h2 className="font-display mt-7 text-lg font-bold">{t.categories}</h2>
      <div className="hide-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-2">
        {categories.map(cat => { const Icon = categoryIcons[cat] || Menu; return <button key={cat} onClick={() => setCategory(category === cat ? 'All' : cat)} className={`flex w-[92px] shrink-0 flex-col items-center rounded-[20px] border px-2 py-4 text-center ${category === cat ? 'border-navy bg-navy text-white' : 'border-white bg-white/65'}`}><Icon size={23} /><span className="mt-2 text-[11px] font-semibold leading-3">{cat}</span></button> })}
      </div>
      <div className="mt-6 flex items-end"><h2 className="font-display text-lg font-bold">{t.allSchemes}</h2><span className="ml-auto text-xs text-[#747786]">{filtered.length} found</span></div>
      <div className="mt-3 space-y-2.5">{filtered.map(s => <SchemeRow key={s.id} scheme={s} onClick={() => openScheme(s)} />)}</div>
      {!filtered.length && <div className="py-14 text-center"><Search className="mx-auto text-[#a1a4b0]" /><h3 className="font-display mt-4 font-bold">No schemes found</h3><p className="mt-1 text-sm text-[#777b88]">Try another search or category.</p><button onClick={() => { setQuery(''); setCategory('All') }} className="mt-4 font-semibold text-coral">Clear filters</button></div>}
      <button onClick={startDiscovery} className="mesh-card mt-5 flex w-full items-center gap-3 rounded-[24px] border border-white p-4 text-left"><span className="grid size-11 place-items-center rounded-full bg-[#ffe6c8] text-[#b5672b]"><Sparkles size={21} /></span><span className="flex-1"><strong className="block text-sm">Not sure what you’re eligible for?</strong><small className="text-[#686c79]">Let Haq Ka help you find the right schemes.</small></span><ArrowRight size={18} /></button>
    </div>
  )
}

function SchemeDetails({ scheme, saved, toggleSaved, back, check }: { scheme: Scheme; saved: boolean; toggleSaved: () => void; back: () => void; check: () => void }) {
  const sections = [
    ['Benefits', scheme.benefits], ['Eligibility criteria', scheme.criteria],
    ['Required documents', scheme.documents], ['How to apply', scheme.process],
  ] as const
  return (
    <div className="pb-32">
      <TopBar title="Scheme details" back={back} action={<button onClick={toggleSaved} className={`grid size-10 place-items-center rounded-full ${saved ? 'bg-[#ffe9e4] text-coral' : 'bg-white'}`}><Heart size={20} fill={saved ? 'currentColor' : 'none'} /></button>} />
      <div className="px-5">
        <section className="mesh-card rounded-[30px] border border-white p-5"><SchemeIcon scheme={scheme} size="lg" /><span className="mt-5 inline-block rounded-full bg-white/70 px-3 py-1 text-[11px] font-bold text-[#667087]">{scheme.category}</span><h1 className="font-display mt-3 text-[27px] font-extrabold leading-tight">{scheme.name}</h1><p className="mt-3 text-sm leading-6 text-[#5f6573]">{scheme.description}</p></section>
        <section className="mt-6"><h2 className="font-display text-lg font-bold">Overview</h2><p className="mt-2 text-sm leading-6 text-[#5f6573]">{scheme.eligibility} Final eligibility is determined only by the relevant government authority.</p></section>
        {sections.map(([title, points], idx) => <section key={title} className="mt-6"><h2 className="font-display text-lg font-bold">{title}</h2><div className="mt-3 space-y-2">{points.map((p, i) => <div key={p} className="soft-card flex gap-3 rounded-2xl p-3.5"><span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${idx === 0 ? 'bg-[#def4e9] text-[#269c73]' : 'bg-[#ececfa] text-[#5967a2]'}`}>{idx === 3 ? i + 1 : <Check size={12} />}</span><p className="text-[13px] leading-5 text-[#555b69]">{p}</p></div>)}</div></section>)}
        <a href={scheme.website} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-[#d9dce6] p-4 text-sm font-bold">Visit official website <ExternalLink size={16} /></a>
        <div className="mt-4 rounded-2xl bg-[#fff2df] p-4 text-xs leading-5 text-[#705838]"><strong>Important:</strong> Haq Ka provides preliminary guidance only and does not access live government records.</div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 flex gap-2 border-t border-[#e9e2da] bg-[#fffaf4]/95 p-4 backdrop-blur-xl"><button onClick={toggleSaved} className="h-14 flex-1 rounded-2xl border border-navy font-bold">{saved ? 'Saved' : 'Save scheme'}</button><button onClick={check} className="h-14 flex-[1.4] rounded-2xl bg-navy font-bold text-white">Check eligibility</button></div>
    </div>
  )
}

function EligibilityFlow({ scheme, back, done }: { scheme: Scheme; back: () => void; done: (outcome: 'Likely Eligible' | 'Not Eligible' | 'More Information Required') => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const q = scheme.questions[step]
  const answer = answers[q?.key] || ''
  const finish = () => {
    const vals = Object.values(answers)
    if (vals.some(v => ['Not sure', 'In process'].includes(v)) || vals.some(v => !v.trim())) return done('More Information Required')
    const notEligible =
      (scheme.id === 'pm-kisan' && (answers.occupation !== 'Farmer' || answers.land === 'No')) ||
      (scheme.id === 'pm-awas' && answers.home === 'Yes') ||
      (scheme.id === 'mgnrega' && (Number(answers.age) < 18 || answers.rural === 'No' || answers.work === 'No')) ||
      (scheme.id === 'scholarship' && answers.student === 'No') ||
      (scheme.id === 'ujjwala' && (answers.gender === 'Man' || answers.lpg === 'Yes')) ||
      (scheme.id === 'old-age' && Number(answers.age) < 60) ||
      (scheme.id === 'disability' && answers.student === 'No')
    done(notEligible ? 'Not Eligible' : 'Likely Eligible')
  }
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <TopBar title="Check eligibility" back={back} />
      <div className="px-5"><div className="flex items-center gap-1.5">{scheme.questions.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-coral' : 'bg-[#e5ddd6]'}`} />)}</div><p className="mt-3 text-xs font-semibold text-[#7b7e8c]">Question {step + 1} of {scheme.questions.length}</p></div>
      <div className="flex flex-1 flex-col px-6 pb-7 pt-12"><SchemeIcon scheme={scheme} /><h1 className="font-display mt-6 text-[28px] font-extrabold leading-tight">{q.label}</h1><p className="mt-2 text-sm text-[#747885]">Choose the answer that best describes your situation.</p>
        <div className="mt-8 space-y-3">
          {q.type === 'choice' ? q.options?.map(o => <button key={o} onClick={() => setAnswers({ ...answers, [q.key]: o })} className={`flex h-14 w-full items-center rounded-2xl border px-4 text-left font-semibold ${answer === o ? 'border-navy bg-navy text-white' : 'border-[#e5dfd8] bg-white/75'}`}><span className="flex-1">{o}</span>{answer === o && <Check size={18} />}</button>) :
            <input autoFocus value={answer} type={q.type === 'number' ? 'number' : 'text'} onChange={e => setAnswers({ ...answers, [q.key]: e.target.value })} placeholder={q.type === 'number' ? 'Enter your age' : 'Type your answer'} className="h-16 w-full rounded-2xl border border-[#e5dfd8] bg-white px-5 text-lg outline-none focus:border-navy" />}
        </div>
        <div className="mt-auto flex gap-3 pt-10">{step > 0 && <button onClick={() => setStep(step - 1)} className="h-14 flex-1 rounded-2xl border border-navy font-bold">Back</button>}<button disabled={!answer.trim()} onClick={() => step === scheme.questions.length - 1 ? finish() : setStep(step + 1)} className="h-14 flex-[1.6] rounded-2xl bg-navy font-bold text-white disabled:opacity-35">{step === scheme.questions.length - 1 ? 'See my result' : 'Continue'}</button></div>
      </div>
    </div>
  )
}

function EligibilityResult({ scheme, outcome, back, apply }: { scheme: Scheme; outcome: string; back: () => void; apply: () => void }) {
  const positive = outcome === 'Likely Eligible', unsure = outcome === 'More Information Required'
  return (
    <div className="flex min-h-[100dvh] flex-col px-6 pb-8 pt-8">
      <button onClick={back} className="grid size-10 place-items-center rounded-full bg-white"><X size={20} /></button>
      <div className="my-auto text-center"><div className={`mx-auto grid size-24 place-items-center rounded-full ${positive ? 'bg-[#dcf5e9] text-[#2caf80]' : unsure ? 'bg-[#fff0d9] text-[#d98a2c]' : 'bg-[#ffe7e2] text-[#df624d]'}`}>{positive ? <CheckCircle2 size={48} /> : unsure ? <CircleHelp size={48} /> : <XCircle size={48} />}</div><p className="mt-8 text-xs font-bold uppercase tracking-[.16em] text-[#777b89]">Preliminary guidance</p><h1 className="font-display mt-3 text-3xl font-extrabold">{outcome}</h1><p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-[#626777]">{positive ? `Based on your answers, you may meet the key criteria for ${scheme.shortName}.` : unsure ? 'We need a little more information to provide useful guidance. Check the official portal or seek support.' : `Based on your answers, you may not meet one or more key criteria for ${scheme.shortName}.`}</p><div className="mt-6 rounded-2xl bg-[#fff2df] p-4 text-left text-xs leading-5 text-[#705838]">This result is generated by the Haq Ka prototype and is <strong>not an official eligibility confirmation</strong>.</div></div>
      {positive && <button onClick={apply} className="h-14 w-full rounded-2xl bg-navy font-bold text-white">Add demo application</button>}<button onClick={back} className="mt-3 h-14 w-full rounded-2xl border border-navy font-bold">{positive ? 'Back to scheme' : 'Review scheme'}</button>
    </div>
  )
}

function VoiceFlow({ back, showResults }: { back: () => void; showResults: (ids: string[]) => void }) {
  const [listening, setListening] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const start = () => {
    setError('')
    const Recognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!Recognition) { setError('Voice recognition is not available in this browser. You can type below instead.'); return }
    const recognition = new Recognition()
    recognition.lang = 'en-IN'; recognition.interimResults = true
    recognition.onstart = () => setListening(true)
    recognition.onresult = (event: any) => setText(Array.from(event.results).map((r: any) => r[0].transcript).join(' '))
    recognition.onerror = () => { setListening(false); setError('We could not access the microphone. Please type your details below.') }
    recognition.onend = () => setListening(false)
    recognition.start()
  }
  const submit = () => {
    if (!text.trim()) { setError('Tell us a little about yourself before continuing.'); return }
    setProcessing(true)
    window.setTimeout(() => {
      const q = text.toLowerCase()
      let matches = schemes.filter(s => [s.category, ...s.keywords].some(k => q.includes(k.toLowerCase())))
      if (q.includes('student') || q.includes('study')) matches = schemes.filter(s => ['Students', 'Persons with Disabilities'].includes(s.category))
      if (q.includes('farmer') || q.includes('farming')) matches = [schemes[0], schemes[4]]
      if (!matches.length) matches = schemes.slice(0, 4)
      setProcessing(false); showResults([...new Set(matches.map(s => s.id))])
    }, 1100)
  }
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <TopBar title="Tell Haq Ka" back={back} />
      <div className="flex flex-1 flex-col px-6 pb-8 pt-8">
        <p className="text-center text-sm leading-6 text-[#646a79]">Share your age, work, income, location, or situation. Avoid sharing Aadhaar, bank, or other sensitive numbers.</p>
        <button onClick={start} className={`mx-auto mt-10 grid size-28 place-items-center rounded-full text-white shadow-xl ${listening ? 'recording bg-coral' : 'bg-navy'}`}><Mic size={42} /></button>
        <div className={`voice-wave mx-auto mt-7 flex h-8 items-center gap-1 ${listening ? 'opacity-100' : 'opacity-25'}`}>{[12, 22, 30, 20, 28, 18, 10].map((h, i) => <span key={i} className="w-1 rounded-full bg-coral" style={{ height: h }} />)}</div>
        <h2 className="mt-3 text-center font-display text-xl font-bold">{listening ? 'Listening…' : 'Tap the microphone to speak'}</h2>
        <label className="mt-8 text-xs font-bold uppercase tracking-[.12em] text-[#777b89]">Your response</label><textarea value={text} onChange={e => setText(e.target.value)} placeholder="Example: I am a 24-year-old student in Gujarat and my family income is below ₹2 lakh." className="mt-2 min-h-32 resize-none rounded-2xl border border-[#e1dbd5] bg-white/75 p-4 text-sm leading-6 outline-none focus:border-navy" />
        {error && <p className="mt-3 rounded-xl bg-[#fff0e9] p-3 text-xs text-[#a64f3d]">{error}</p>}
        <div className="mt-auto flex gap-3 pt-6"><button onClick={() => { setText(''); start() }} className="grid h-14 w-14 place-items-center rounded-2xl border border-navy"><RotateCcw size={20} /></button><button disabled={processing} onClick={submit} className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-navy font-bold text-white disabled:opacity-60">{processing ? <><LoaderCircle className="animate-spin" size={19} /> Finding matches…</> : <>Find schemes <Sparkles size={18} /></>}</button></div>
      </div>
    </div>
  )
}

function VoiceResults({ ids, open, back }: { ids: string[]; open: (s: Scheme) => void; back: () => void }) {
  const matched = schemes.filter(s => ids.includes(s.id))
  return <div className="pb-8"><TopBar title="Your matches" back={back} /><div className="px-5"><div className="rounded-[26px] bg-[#e7f4eb] p-5"><Sparkles className="text-[#2b9e76]" /><h1 className="font-display mt-3 text-2xl font-extrabold">{matched.length} schemes to explore</h1><p className="mt-2 text-sm leading-5 text-[#5d6b65]">These matches are based on the details you shared, not official eligibility.</p></div><div className="mt-5 space-y-3">{matched.map(s => <SchemeRow key={s.id} scheme={s} onClick={() => open(s)} />)}</div><button onClick={back} className="mt-6 h-14 w-full rounded-2xl border border-navy font-bold">Tell us more</button></div></div>
}

function AppliedScreen({ apps, openApp, support }: { apps: Application[]; openApp: (a: Application) => void; support: () => void }) {
  const stages = ['Eligibility Checked', 'Applied', 'Under Process', 'Approved']
  const statusStyle: Record<string, string> = { Applied: 'bg-[#eaf0ff] text-[#356dd5]', 'Under Process': 'bg-[#fff1dc] text-[#be7525]', Approved: 'bg-[#def5e9] text-[#269c73]', Rejected: 'bg-[#ffe5e1] text-[#ce5744]' }
  return (
    <div className="px-5 pb-28 pt-5"><h1 className="font-display text-[28px] font-extrabold">Your Schemes</h1><p className="mt-1 text-sm text-[#6b7080]">Track your demo applications in one place.</p>
      <div className="mesh-card mt-5 rounded-[26px] border border-white p-5"><p className="text-sm font-bold">Application journey</p><div className="mt-5 flex items-start">{stages.map((stage, i) => <div key={stage} className="relative flex flex-1 flex-col items-center text-center"><span className={`relative z-10 grid size-7 place-items-center rounded-full ${i < 3 ? 'bg-[#8c77bd] text-white' : 'bg-[#e4dce9] text-[#998da1]'}`}>{i < 2 ? <Check size={13} /> : i + 1}</span>{i < 3 && <span className="absolute left-1/2 top-3 h-px w-full bg-[#c8bdd3]" />}<small className="mt-2 max-w-16 text-[9px] leading-3">{stage}</small></div>)}</div></div>
      <div className="mt-6 flex items-end"><h2 className="font-display text-lg font-bold">Applications</h2><span className="ml-auto text-xs text-[#777b88]">Simulated tracking</span></div>
      <div className="mt-3 space-y-3">{apps.map(a => { const s = schemes.find(x => x.id === a.schemeId)!; return <button key={a.id} onClick={() => openApp(a)} className="soft-card w-full rounded-[22px] p-4 text-left"><div className="flex gap-3"><SchemeIcon scheme={s} /><div className="min-w-0 flex-1"><h3 className="truncate font-display text-sm font-bold">{s.shortName}</h3><p className="mt-1 text-[11px] text-[#777b88]">{a.ref}</p></div><ChevronRight size={18} /></div><div className="mt-4 flex items-center"><span className={`rounded-full px-3 py-1 text-[11px] font-bold ${statusStyle[a.status]}`}>{a.status}</span><span className="ml-auto text-[11px] text-[#777b88]">{a.date}</span></div></button>})}</div>
      {apps.length === 0 && <div className="py-14 text-center"><FileCheck2 className="mx-auto text-[#a2a5b0]" size={34} /><h3 className="mt-3 font-bold">No applications yet</h3><p className="mt-1 text-sm text-[#777b88]">Check a scheme’s eligibility to add a demo application.</p></div>}
      <button onClick={support} className="mt-5 flex w-full items-center gap-3 rounded-[22px] bg-[#eceafb] p-4 text-left"><Headphones size={28} /><span className="flex-1"><strong className="block text-sm">Need Help?</strong><small>Chat with us or call 14555.</small></span><ChevronRight size={18} /></button>
      <p className="mt-4 text-center text-[10px] leading-4 text-[#858894]">Prototype only — statuses shown here are not connected to government systems.</p>
    </div>
  )
}

function ApplicationDetails({ app, back }: { app: Application; back: () => void }) {
  const scheme = schemes.find(s => s.id === app.schemeId)!
  const stageIndex = app.status === 'Applied' ? 1 : app.status === 'Under Process' ? 2 : 3
  const stages = ['Eligibility checked', 'Application submitted', app.status === 'Rejected' ? 'Review completed' : 'Under process', app.status]
  return <div><TopBar title="Application details" back={back} /><div className="px-5"><div className="mesh-card rounded-[26px] border border-white p-5"><SchemeIcon scheme={scheme} size="lg" /><h1 className="font-display mt-4 text-2xl font-extrabold">{scheme.shortName}</h1><div className="mt-4 grid grid-cols-2 gap-3 text-xs"><div className="rounded-xl bg-white/60 p-3"><span className="text-[#777b88]">Applied on</span><strong className="mt-1 block">{app.date}</strong></div><div className="rounded-xl bg-white/60 p-3"><span className="text-[#777b88]">Reference</span><strong className="mt-1 block">{app.ref}</strong></div></div></div>
    <h2 className="font-display mt-7 text-lg font-bold">Application status</h2><div className="mt-4">{stages.map((stage, i) => <div key={i} className="relative flex min-h-20 gap-4"><div className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full ${i <= stageIndex ? app.status === 'Rejected' && i === 3 ? 'bg-[#df624d] text-white' : 'bg-[#45b88c] text-white' : 'bg-[#e3e0de] text-[#999]'}`}>{i <= stageIndex ? i === 3 && app.status === 'Rejected' ? <X size={15} /> : <Check size={15} /> : i + 1}</div>{i < 3 && <span className="absolute left-[15px] top-8 h-12 w-px bg-[#d9d2cb]" />}<div><p className="font-bold">{stage}</p><p className="mt-1 text-xs text-[#717584]">{i <= stageIndex ? 'Completed in this simulated application.' : 'You will see an update here.'}</p></div></div>)}</div>
    <div className="mt-4 rounded-2xl bg-[#fff2df] p-4 text-xs leading-5 text-[#705838]">This reference and tracking history are generated for this prototype. Verify real applications only on official government portals.</div></div></div>
}

function ProfileScreen({ user, t, language, notifications, setNotifications, navigate, logout }: { user: UserData; t: Record<string, string>; language: string; notifications: boolean; setNotifications: (v: boolean) => void; navigate: (r: Route) => void; logout: () => void }) {
  const items = [
    [t.applications, FileCheck2, 'applied' as Route, ''], [t.saved, Heart, 'saved' as Route, ''],
    [t.language, Languages, 'language' as Route, language], [t.help, Headphones, 'support' as Route, ''],
    [t.about, Info, 'about' as Route, ''],
  ] as const
  return <div className="pb-28"><div className="relative overflow-hidden pb-8 pt-9 text-center"><div className="absolute -right-20 -top-28 size-72 rounded-full bg-[#7e91e7]/30 blur-3xl" /><button onClick={() => navigate('edit-profile')} className="relative mx-auto grid size-24 place-items-center rounded-full bg-gradient-to-br from-white to-[#d9cde8] text-navy shadow-xl"><UserRound size={48} /><span className="absolute bottom-0 right-0 grid size-8 place-items-center rounded-full bg-navy text-white"><Pencil size={13} /></span></button><h1 className="font-display relative mt-5 text-2xl font-extrabold">{user.name}</h1><p className="relative mt-2 flex items-center justify-center gap-1.5 text-sm"><MapPin size={15} /> {user.location}</p></div>
    <div className="px-5"><div className="soft-card overflow-hidden rounded-[24px]">{items.slice(0, 3).map(([label, Icon, route, meta]) => <button key={route} onClick={() => navigate(route)} className="flex h-[62px] w-full items-center gap-3 border-b border-[#eee7e0] px-4 text-left last:border-0"><Icon size={21} className="text-[#737b99]" /><span className="flex-1 font-semibold">{label}</span>{meta && <span className="text-xs text-[#777b88]">{meta}</span>}<ChevronRight size={18} className="text-[#9497a3]" /></button>)}<div className="flex h-[62px] items-center gap-3 border-b border-[#eee7e0] px-4"><Bell size={21} className="text-[#737b99]" /><span className="flex-1 font-semibold">{t.notifications}</span><button aria-label="Toggle notifications" onClick={() => setNotifications(!notifications)} className={`flex h-7 w-12 items-center rounded-full p-1 transition ${notifications ? 'justify-end bg-navy' : 'justify-start bg-[#c8c7ca]'}`}><span className="size-5 rounded-full bg-white shadow" /></button></div>{items.slice(3).map(([label, Icon, route]) => <button key={route} onClick={() => navigate(route)} className="flex h-[62px] w-full items-center gap-3 border-b border-[#eee7e0] px-4 text-left last:border-0"><Icon size={21} className="text-[#737b99]" /><span className="flex-1 font-semibold">{label}</span><ChevronRight size={18} className="text-[#9497a3]" /></button>)}</div>
    <button onClick={logout} className="soft-card mt-3 flex h-[62px] w-full items-center gap-3 rounded-[20px] px-4 text-coral"><LogOut size={21} /><span className="font-bold">{t.logout}</span></button><p className="mt-6 text-center text-[11px] text-[#92949d]">Haq Ka prototype · Version 1.0</p></div></div>
}

function SimplePage({ route, back, saved, openScheme, language, setLanguage, user, setUser }: { route: Route; back: () => void; saved: string[]; openScheme: (s: Scheme) => void; language: string; setLanguage: (l: string) => void; user: UserData; setUser: (u: UserData) => void }) {
  if (route === 'saved') return <div><TopBar title="Saved schemes" back={back} /><div className="space-y-3 px-5">{schemes.filter(s => saved.includes(s.id)).map(s => <SchemeRow key={s.id} scheme={s} onClick={() => openScheme(s)} />)}{!saved.length && <div className="py-20 text-center"><Heart className="mx-auto text-[#aaa]" /><h2 className="mt-4 font-display text-lg font-bold">Nothing saved yet</h2><p className="mt-2 text-sm text-[#777b88]">Tap the heart on a scheme to keep it here.</p></div>}</div></div>
  if (route === 'language') return <div><TopBar title="Language" back={back} /><div className="px-5"><p className="mb-4 text-sm text-[#6e7180]">Main navigation and key interface labels update with your selection.</p><div className="soft-card overflow-hidden rounded-[22px]">{languages.map(l => <button key={l} onClick={() => setLanguage(l)} className="flex h-14 w-full items-center border-b border-[#eee7e0] px-4 text-left last:border-0"><span className="flex-1 font-semibold">{l}</span>{language === l && <CheckCircle2 className="text-[#2da77b]" size={20} />}</button>)}</div></div></div>
  if (route === 'edit-profile') {
    return <EditProfile user={user} save={u => { setUser(u); back() }} back={back} />
  }
  if (route === 'support') return <div><TopBar title="Help & Support" back={back} /><div className="px-5"><div className="mesh-card rounded-[26px] border border-white p-6"><Headphones size={36} /><h1 className="font-display mt-4 text-2xl font-extrabold">How can we help?</h1><p className="mt-2 text-sm leading-6 text-[#626777]">Get help understanding the prototype or finding the correct official channel.</p></div><a href="tel:14555" className="soft-card mt-4 flex items-center gap-3 rounded-2xl p-4"><Phone size={21} /><span className="flex-1"><strong className="block">Call 14555</strong><small className="text-[#777b88]">Government health helpline</small></span><ChevronRight /></a><a href="mailto:support@example.com" className="soft-card mt-3 flex items-center gap-3 rounded-2xl p-4"><Send size={21} /><span className="flex-1"><strong className="block">Email demo support</strong><small className="text-[#777b88]">Opens your mail app</small></span><ChevronRight /></a><div className="mt-5 rounded-2xl bg-[#fff2df] p-4 text-xs leading-5 text-[#705838]">Haq Ka does not represent a government department. Never share OTPs, passwords, Aadhaar numbers, or bank PINs with anyone.</div></div></div>
  if (route === 'notifications') return <div><TopBar title="Notifications" back={back} /><div className="px-5"><div className="soft-card flex gap-3 rounded-[22px] p-4"><span className="grid size-11 place-items-center rounded-full bg-[#ffeae5] text-coral"><BellRing size={20} /></span><div><h3 className="font-bold">Application update</h3><p className="mt-1 text-xs leading-5 text-[#6e7180]">Your PM Kisan demo application is under process.</p><small className="mt-2 block text-[#9a9ca5]">2 hours ago</small></div></div><div className="soft-card mt-3 flex gap-3 rounded-[22px] p-4"><span className="grid size-11 place-items-center rounded-full bg-[#e8f4ec] text-[#2c9e76]"><Sparkles size={20} /></span><div><h3 className="font-bold">New scheme match</h3><p className="mt-1 text-xs leading-5 text-[#6e7180]">A student scholarship may match your profile.</p><small className="mt-2 block text-[#9a9ca5]">Yesterday</small></div></div></div></div>
  return <div><TopBar title="About Haq Ka" back={back} /><div className="px-5"><div className="grid size-16 place-items-center rounded-[22px] bg-navy text-white"><Leaf size={30} /></div><h1 className="font-display mt-5 text-3xl font-extrabold">Technology should simplify people’s lives.</h1><p className="mt-4 text-sm leading-6 text-[#5f6573]">Haq Ka is a prototype for discovering, understanding and tracking government schemes through an inclusive, voice-first experience.</p><div className="mt-6 space-y-3">{[['Discover easily', Search], ['Understand eligibility', ShieldCheck], ['Track in one place', Clock3]].map(([label, Icon]) => <div key={label as string} className="soft-card flex items-center gap-3 rounded-2xl p-4"><Icon size={21} /><strong>{label as string}</strong></div>)}</div><p className="mt-6 text-xs leading-5 text-[#7a7d88]">This application is a demonstration and is not affiliated with, endorsed by, or connected to the Government of India.</p></div></div>
}

function EditProfile({ user, save, back }: { user: UserData; save: (u: UserData) => void; back: () => void }) {
  const [draft, setDraft] = useState(user)
  return <div><TopBar title="Edit profile" back={back} /><div className="px-5"><label className="text-sm font-bold">Full name</label><input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} className="mt-2 h-14 w-full rounded-2xl border border-[#e4ddd6] bg-white px-4 outline-none focus:border-navy" /><label className="mt-5 block text-sm font-bold">Location</label><input value={draft.location} onChange={e => setDraft({ ...draft, location: e.target.value })} className="mt-2 h-14 w-full rounded-2xl border border-[#e4ddd6] bg-white px-4 outline-none focus:border-navy" /><label className="mt-5 block text-sm font-bold">Mobile number</label><input value={draft.mobile} onChange={e => setDraft({ ...draft, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} inputMode="numeric" className="mt-2 h-14 w-full rounded-2xl border border-[#e4ddd6] bg-white px-4 outline-none focus:border-navy" /><button disabled={!draft.name.trim() || !draft.location.trim()} onClick={() => save(draft)} className="mt-7 h-14 w-full rounded-2xl bg-navy font-bold text-white disabled:opacity-40">Save changes</button></div></div>
}

export default function App() {
  const [splash, setSplash] = useState(true)
  const [user, setUser] = useState<UserData | null>(() => load('haq-session', null))
  const [tab, setTab] = useState<Tab>('home')
  const [route, setRoute] = useState<Route>('home')
  const [selected, setSelected] = useState<Scheme>(schemes[0])
  const [selectedApp, setSelectedApp] = useState<Application>(sampleApplications[0])
  const [saved, setSaved] = useState<string[]>(() => load('haq-saved', ['pm-kisan']))
  const [apps, setApps] = useState<Application[]>(() => load('haq-applications', sampleApplications))
  const [language, setLanguageState] = useState(() => localStorage.getItem('haq-language') || 'English')
  const [notifications, setNotificationsState] = useState(() => load('haq-notifications', true))
  const [outcome, setOutcome] = useState<'Likely Eligible' | 'Not Eligible' | 'More Information Required'>('Likely Eligible')
  const [voiceIds, setVoiceIds] = useState<string[]>([])

  useEffect(() => localStorage.setItem('haq-saved', JSON.stringify(saved)), [saved])
  useEffect(() => localStorage.setItem('haq-applications', JSON.stringify(apps)), [apps])
  const t = translations[language] || translations.English
  const setLanguage = (l: string) => { setLanguageState(l); localStorage.setItem('haq-language', l) }
  const setNotifications = (v: boolean) => { setNotificationsState(v); localStorage.setItem('haq-notifications', JSON.stringify(v)) }
  const navigateTab = (next: Tab) => { setTab(next); setRoute(next) }
  const openScheme = (s: Scheme) => { setSelected(s); setRoute('scheme') }
  const toggleSaved = () => setSaved(prev => prev.includes(selected.id) ? prev.filter(id => id !== selected.id) : [...prev, selected.id])
  const login = (u: UserData) => { setUser(u); localStorage.setItem('haq-session', JSON.stringify(u)); setRoute('home'); setTab('home') }
  const updateUser = (u: UserData) => { setUser(u); localStorage.setItem('haq-session', JSON.stringify(u)); if (u.password) localStorage.setItem('haq-registered-user', JSON.stringify(u)) }
  const logout = () => { localStorage.removeItem('haq-session'); setUser(null); setRoute('home'); setTab('home') }
  const addApplication = () => {
    if (!apps.some(a => a.schemeId === selected.id)) setApps([{ id: `app-${Date.now()}`, schemeId: selected.id, date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }), ref: `HK-${selected.id.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`, status: 'Applied' }, ...apps])
    setTab('applied'); setRoute('applied')
  }
  const activeTab = ['home', 'explore', 'applied', 'profile'].includes(route) ? route as Tab : tab
  const mainRoute = ['home', 'explore', 'applied', 'profile'].includes(route)
  const backTo = (fallback: Route = activeTab) => setRoute(fallback)

  if (splash) return <div className="mx-auto min-h-[100dvh] max-w-[430px] overflow-hidden shadow-2xl"><Splash done={() => setSplash(false)} /></div>
  if (!user) return <div className="mx-auto min-h-[100dvh] max-w-[430px] overflow-hidden shadow-2xl"><Onboarding onComplete={login} /></div>

  let content: React.ReactNode
  if (route === 'home') content = <HomeScreen t={t} language={language} openScheme={openScheme} explore={() => navigateTab('explore')} openNotifications={() => setRoute('notifications')} startVoice={() => setRoute('eligibility')} />
  else if (route === 'explore') content = <ExploreScreen t={t} openScheme={openScheme} startDiscovery={() => setRoute('eligibility')} />
  else if (route === 'applied') content = <AppliedScreen apps={apps} openApp={a => { setSelectedApp(a); setRoute('application') }} support={() => setRoute('support')} />
  else if (route === 'profile') content = <ProfileScreen user={user} t={t} language={language} notifications={notifications} setNotifications={setNotifications} navigate={r => r === 'applied' ? navigateTab('applied') : setRoute(r)} logout={logout} />
  else if (route === 'scheme') content = <SchemeDetails scheme={selected} saved={saved.includes(selected.id)} toggleSaved={toggleSaved} back={() => backTo(tab)} check={() => { setVoiceIds([]); setRoute('result') }} />
  else if (route === 'result') content = <EligibilityFlow scheme={selected} back={() => setRoute('scheme')} done={o => { setOutcome(o); setRoute('voice-results' as Route) }} />
  else if (route === 'voice-results' && voiceIds.length === 0) content = <EligibilityResult scheme={selected} outcome={outcome} back={() => setRoute('scheme')} apply={addApplication} />
  else if (route === 'eligibility') content = <VoiceFlow back={() => backTo(tab)} showResults={ids => { setVoiceIds(ids); setRoute('voice-results') }} />
  else if (route === 'voice-results') content = <VoiceResults ids={voiceIds} open={openScheme} back={() => { setVoiceIds([]); setRoute('eligibility') }} />
  else if (route === 'application') content = <ApplicationDetails app={selectedApp} back={() => setRoute('applied')} />
  else content = <SimplePage route={route} back={() => backTo(tab)} saved={saved} openScheme={openScheme} language={language} setLanguage={setLanguage} user={user} setUser={updateUser} />

  return (
    <div className="min-h-[100dvh] bg-[#eee9e2] md:py-6">
      <main className="app-shell relative mx-auto min-h-[100dvh] max-w-[430px] overflow-x-hidden shadow-2xl md:min-h-[calc(100dvh-3rem)] md:rounded-[36px]">
        <div className={mainRoute ? 'h-[calc(100dvh-78px)] overflow-y-auto md:h-[calc(100dvh-3rem-78px)]' : 'min-h-[100dvh] overflow-y-auto md:min-h-[calc(100dvh-3rem)]'}>{content}</div>
        {mainRoute && <BottomNav active={activeTab} onSelect={navigateTab} t={t} />}
      </main>
    </div>
  )
}
