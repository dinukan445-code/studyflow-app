import { useState } from 'react'
import {
  BarChart3,
  Bell,
  Bot,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  LayoutDashboard,
  Menu,
  Mic,
  MoreHorizontal,
  Music2,
  Pause,
  Play,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  Target,
  Trash2,
  UserRound,
  X,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import './App.css'

type Tab = 'Dashboard' | 'Subjects' | 'Daily Plan' | 'Monthly Plan' | 'Music' | 'AI Helper'
type SubjectName = 'Combined Maths' | 'Biology' | 'Chemistry' | 'Physics' | 'ICT'

const subjects: { name: SubjectName; short: string; color: string }[] = [
  { name: 'Combined Maths', short: 'CM', color: '#6c63ff' },
  { name: 'Biology', short: 'BIO', color: '#22b88a' },
  { name: 'Chemistry', short: 'CHEM', color: '#ff8a65' },
  { name: 'Physics', short: 'PHY', color: '#4f86f7' },
  { name: 'ICT', short: 'ICT', color: '#b56de2' },
]

const initialTasks = [
  { id: 1, time: '06:30', title: 'Morning revision', subject: 'Chemistry', done: true },
  { id: 2, time: '08:00', title: 'Organic chemistry practice', subject: 'Chemistry', done: false },
  { id: 3, time: '10:30', title: 'Coordinate geometry', subject: 'Combined Maths', done: false },
  { id: 4, time: '14:00', title: 'Past paper: 2024', subject: 'Physics', done: false },
  { id: 5, time: '16:30', title: 'Cell biology recap', subject: 'Biology', done: false },
]

const weekData = [
  { day: 'Mon', hours: 4.2 },
  { day: 'Tue', hours: 5.1 },
  { day: 'Wed', hours: 3.8 },
  { day: 'Thu', hours: 6.3 },
  { day: 'Fri', hours: 5.5 },
  { day: 'Sat', hours: 7.2 },
  { day: 'Sun', hours: 4.8 },
]

const monthData = [
  { day: 'Week 1', hours: 31 },
  { day: 'Week 2', hours: 38 },
  { day: 'Week 3', hours: 42 },
  { day: 'Week 4', hours: 47 },
]

function App() {
  const [signedIn, setSignedIn] = useState(() => localStorage.getItem('studyflow_signed') === 'true')
  const [activeTab, setActiveTab] = useState<Tab>('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!signedIn) return <SignIn onSignIn={() => setSignedIn(true)} />

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={20} /></div>
          <span>StudyFlow</span>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
        </div>
        <nav>
          {[
            ['Dashboard', LayoutDashboard],
            ['Subjects', Target],
            ['Daily Plan', Clock3],
            ['Monthly Plan', CalendarDays],
            ['Music', Music2],
            ['AI Helper', Bot],
          ].map(([label, Icon]) => (
            <button
              key={label as string}
              className={activeTab === label ? 'nav-item active' : 'nav-item'}
              onClick={() => { setActiveTab(label as Tab); setSidebarOpen(false) }}
            >
              <Icon size={19} />
              <span>{label as string}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><Settings size={19} /><span>Settings</span></button>
          <button className="profile-card" onClick={() => { localStorage.removeItem('studyflow_signed'); setSignedIn(false) }}>
            <div className="avatar">NP</div>
            <div><strong>Nethmi Perera</strong><small>AL Science</small></div>
            <MoreHorizontal size={18} />
          </button>
        </div>
      </aside>

      <main className="main">
        <Topbar onMenu={() => setSidebarOpen(true)} title={activeTab} />
        {activeTab === 'Dashboard' && <Dashboard onNavigate={setActiveTab} />}
        {activeTab === 'Subjects' && <Subjects />}
        {activeTab === 'Daily Plan' && <DailyPlan />}
        {activeTab === 'Monthly Plan' && <MonthlyPlan />}
        {activeTab === 'Music' && <Music />}
        {activeTab === 'AI Helper' && <AIHelper />}
      </main>
    </div>
  )
}

function SignIn({ onSignIn }: { onSignIn: () => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const signIn = (event: React.FormEvent) => {
    event.preventDefault()
    localStorage.setItem('studyflow_signed', 'true')
    if (name) localStorage.setItem('studyflow_name', name)
    onSignIn()
  }

  return (
    <div className="signin-page">
      <div className="signin-art">
        <div className="signin-brand"><div className="brand-mark"><Sparkles size={20} /></div><span>StudyFlow</span></div>
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="quote-card">
          <div className="quote-icon"><Sparkles size={22} /></div>
          <h2>Small steps every day lead to big results.</h2>
          <p>Plan smarter. Study better. Achieve more.</p>
        </div>
      </div>
      <div className="signin-panel">
        <form onSubmit={signIn} className="signin-form">
          <div className="signin-mobile-brand"><div className="brand-mark"><Sparkles size={18} /></div><span>StudyFlow</span></div>
          <h1>Welcome back</h1>
          <p>Sign in to continue your study journey</p>
          <label>Full name<input value={name} onChange={e => setName(e.target.value)} placeholder="Nethmi Perera" /></label>
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nethmi@example.com" required /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required /></label>
          <div className="form-options"><label><input type="checkbox" /> Remember me</label><button type="button">Forgot password?</button></div>
          <button className="primary-btn" type="submit">Sign in <ChevronRight size={17} /></button>
          <div className="divider"><span>or</span></div>
          <button type="button" className="google-btn" onClick={signIn}><span>G</span> Continue with Google</button>
        </form>
      </div>
    </div>
  )
}

function Topbar({ onMenu, title }: { onMenu: () => void; title: string }) {
  return (
    <header className="topbar">
      <button className="menu-btn" onClick={onMenu}><Menu size={21} /></button>
      <div className="mobile-title">{title}</div>
      <div className="search-box"><Search size={17} /><input placeholder="Search anything..." /></div>
      <div className="top-actions">
        <button className="icon-btn"><Bell size={19} /><span className="notify-dot" /></button>
        <button className="icon-btn"><UserRound size={19} /></button>
      </div>
    </header>
  )
}

function Dashboard({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  return (
    <div className="page dashboard-page">
      <div className="welcome-row">
        <div><p className="eyebrow">MONDAY, DECEMBER 18</p><h1>Good morning, Nethmi <span>👋</span></h1></div>
        <button className="primary-btn compact" onClick={() => onNavigate('Daily Plan')}><Plus size={17} /> Add task</button>
      </div>
      <div className="stats-grid">
        <StatCard icon={<Clock3 />} label="Study hours" value="24.5" suffix="hrs" detail="+3.2 hrs this week" color="purple" />
        <StatCard icon={<Target />} label="Tasks completed" value="18" suffix="/24" detail="75% completion" color="green" />
        <StatCard icon={<BarChart3 />} label="Weekly streak" value="12" suffix="days" detail="Personal best: 16" color="orange" />
        <StatCard icon={<CalendarDays />} label="Exam countdown" value="42" suffix="days" detail="May 2027" color="blue" />
      </div>
      <div className="dashboard-grid">
        <section className="card chart-card">
          <div className="card-header"><div><h2>Study activity</h2><p>Hours studied this week</p></div><select><option>This week</option><option>Last week</option></select></div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weekData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                <defs><linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6c63ff" stopOpacity={0.28} /><stop offset="100%" stopColor="#6c63ff" stopOpacity={0.02} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9aa1af', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9aa1af', fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="hours" stroke="#6c63ff" strokeWidth={3} fill="url(#areaFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="card today-card">
          <div className="card-header"><div><h2>Today's plan</h2><p>Monday, December 18</p></div><button onClick={() => onNavigate('Daily Plan')} className="text-btn">View all</button></div>
          <TaskList limit={4} />
        </section>
      </div>
      <section className="card subjects-card">
        <div className="card-header"><div><h2>Subject progress</h2><p>Your completion by subject</p></div><button className="text-btn" onClick={() => onNavigate('Subjects')}>View subjects</button></div>
        <div className="subject-progress-grid">
          {subjects.map((subject, i) => <button key={subject.name} className="subject-progress" onClick={() => onNavigate('Subjects')}><div className="subject-icon" style={{ background: `${subject.color}18`, color: subject.color }}>{subject.short}</div><div className="subject-progress-info"><div><strong>{subject.name}</strong><span>{[68, 54, 72, 61, 82][i]}%</span></div><div className="progress-track"><div style={{ width: `${[68, 54, 72, 61, 82][i]}%`, background: subject.color }} /></div></div></button>)}
        </div>
      </section>
    </div>
  )
}

function StatCard({ icon, label, value, suffix, detail, color }: { icon: React.ReactNode; label: string; value: string; suffix: string; detail: string; color: string }) {
  return <section className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><div><p>{label}</p><div className="stat-value">{value} <span>{suffix}</span></div><small>{detail}</small></div></section>
}

function TaskList({ limit }: { limit?: number }) {
  const [tasks, setTasks] = useState(initialTasks)
  const visible = limit ? tasks.slice(0, limit) : tasks
  return <div className="task-list">{visible.map(task => <div className={`task-row ${task.done ? 'done' : ''}`} key={task.id}><button className="task-check" onClick={() => setTasks(items => items.map(item => item.id === task.id ? { ...item, done: !item.done } : item))}>{task.done && <Check size={13} />}</button><div className="task-time">{task.time}</div><div className="task-info"><strong>{task.title}</strong><small>{task.subject}</small></div><button className="task-more"><MoreHorizontal size={16} /></button></div>)}</div>
}

function Subjects() {
  const [selected, setSelected] = useState<SubjectName>('Combined Maths')
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem('studyflow_notes') || '{}'))
  const [noteText, setNoteText] = useState('')
  const subject = subjects.find(item => item.name === selected)!
  const saveNote = () => {
    if (!noteText.trim()) return
    const next = { ...notes, [selected]: [...(notes[selected] || []), { id: Date.now(), text: noteText.trim(), date: 'Today' }] }
    setNotes(next)
    localStorage.setItem('studyflow_notes', JSON.stringify(next))
    setNoteText('')
  }
  return (
    <div className="page">
      <div className="page-heading"><div><p className="eyebrow">LEARNING</p><h1>Subjects</h1></div></div>
      <div className="subject-tabs">{subjects.map(item => <button key={item.name} className={selected === item.name ? 'subject-tab active' : 'subject-tab'} onClick={() => setSelected(item.name)}><span style={{ background: `${item.color}18`, color: item.color }}>{item.short}</span>{item.name}</button>)}</div>
      <div className="subjects-layout">
        <section className="card notes-card"><div className="card-header"><div><h2>{subject.name} notes</h2><p>Keep your important study notes here</p></div></div>
          <div className="note-input"><input value={noteText} onChange={e => setNoteText(e.target.value)} onKeyDown={e => e.key === 'Enter' && saveNote()} placeholder="Write a note..." /><button onClick={saveNote}><Plus size={18} /></button></div>
          <div className="notes-list">
            {(notes[selected] || []).map((note: { id: number; text: string; date: string }) => <div className="note-item" key={note.id}><div className="note-dot" style={{ background: subject.color }} /><div><strong>{note.text}</strong><small>{note.date}</small></div><button onClick={() => { const next = { ...notes, [selected]: notes[selected].filter((n: { id: number }) => n.id !== note.id) }; setNotes(next); localStorage.setItem('studyflow_notes', JSON.stringify(next)) }}><Trash2 size={15} /></button></div>)}
            {!(notes[selected] || []).length && <div className="empty-state"><Sparkles size={28} /><p>No notes yet</p><small>Add your first {subject.name} note</small></div>}
          </div>
        </section>
        <section className="card subject-summary"><div className="card-header"><div><h2>Topic progress</h2><p>{subject.name}</p></div></div>{['Revision', 'Past papers', 'New lessons'].map((label, i) => <div className="topic-row" key={label}><div><span>{label}</span><strong>{[72, 48, 84][i]}%</strong></div><div className="progress-track"><div style={{ width: `${[72, 48, 84][i]}%`, background: subject.color }} /></div></div>)}</section>
      </div>
    </div>
  )
}

function DailyPlan() {
  const [tasks, setTasks] = useState(initialTasks)
  const [newTitle, setNewTitle] = useState('')
  const addTask = () => {
    if (!newTitle.trim()) return
    setTasks([...tasks, { id: Date.now(), time: '18:00', title: newTitle.trim(), subject: 'General', done: false }])
    setNewTitle('')
  }
  return (
    <div className="page">
      <div className="page-heading"><div><p className="eyebrow">DAILY ROUTINE</p><h1>Daily plan</h1></div><div className="date-nav"><button><ChevronLeft size={18} /></button><strong>Dec 18, 2026</strong><button><ChevronRight size={18} /></button></div></div>
      <div className="plan-layout">
        <section className="card schedule-card"><div className="card-header"><div><h2>Today's schedule</h2><p>{tasks.filter(t => t.done).length} of {tasks.length} tasks completed</p></div></div><div className="schedule-table">{tasks.map(task => <div className="schedule-row" key={task.id}><div className="schedule-time">{task.time}</div><button className={`task-check ${task.done ? 'checked' : ''}`} onClick={() => setTasks(items => items.map(item => item.id === task.id ? { ...item, done: !item.done } : item))}>{task.done && <Check size={13} />}</button><div className="schedule-title"><strong>{task.title}</strong><small>{task.subject}</small></div><button className="schedule-delete" onClick={() => setTasks(items => items.filter(item => item.id !== task.id))}><Trash2 size={15} /></button></div>)}</div><div className="add-task-row"><input value={newTitle} onChange={e => setNewTitle(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTask()} placeholder="Add a task..." /><button onClick={addTask}><Plus size={18} /> Add</button></div></section>
        <section className="card daily-chart-card"><div className="card-header"><div><h2>Focus hours</h2><p>Daily progress</p></div></div><div className="daily-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={weekData}><defs><linearGradient id="dailyFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22b88a" stopOpacity={0.25}/><stop offset="100%" stopColor="#22b88a" stopOpacity={0.02}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5"/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="hours" stroke="#22b88a" strokeWidth={3} fill="url(#dailyFill)"/></AreaChart></ResponsiveContainer></div></section>
      </div>
    </div>
  )
}

function MonthlyPlan() {
  const [month, setMonth] = useState(11)
  const year = 2026
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December']
  const firstDay = new Date(year, month, 1).getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells = Array.from({ length: firstDay + days }, (_, i) => i < firstDay ? null : i - firstDay + 1)
  return (
    <div className="page">
      <div className="page-heading"><div><p className="eyebrow">MONTHLY ROUTINE</p><h1>Monthly plan</h1></div><div className="date-nav"><button onClick={() => setMonth(m => Math.max(0, m - 1))}><ChevronLeft size={18} /></button><strong>{monthNames[month]} {year}</strong><button onClick={() => setMonth(m => Math.min(11, m + 1))}><ChevronRight size={18} /></button></div></div>
      <div className="monthly-layout">
        <section className="card calendar-card"><div className="weekdays">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <span key={d}>{d}</span>)}</div><div className="calendar-grid">{cells.map((day, i) => <button key={i} className={day === 18 ? 'calendar-day today' : 'calendar-day'} disabled={!day}><span>{day}</span>{day && day % 5 === 0 && <small className="event-dot purple-dot">Past paper</small>}{day && day % 7 === 0 && <small className="event-dot green-dot">Revision</small>}</button>)}</div></section>
        <section className="card month-chart-card"><div className="card-header"><div><h2>Monthly activity</h2><p>Hours by week</p></div></div><div className="month-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={monthData}><defs><linearGradient id="monthFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4f86f7" stopOpacity={0.28}/><stop offset="100%" stopColor="#4f86f7" stopOpacity={0.02}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="hours" stroke="#4f86f7" strokeWidth={3} fill="url(#monthFill)"/></AreaChart></ResponsiveContainer></div></section>
      </div>
    </div>
  )
}

function Music() {
  const [query, setQuery] = useState('')
  const [playing, setPlaying] = useState(false)
  const searchYouTube = () => {
    if (!query.trim()) return
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank', 'noopener,noreferrer')
  }
  const tracks = [
    { title: 'Deep Focus', artist: 'Study Flow', duration: '2:30:00', color: '#6c63ff' },
    { title: 'Rainy Piano', artist: 'Calm Sounds', duration: '1:45:20', color: '#4f86f7' },
    { title: 'Lo-fi Study Beats', artist: 'Lofi Club', duration: '3:12:10', color: '#22b88a' },
  ]
  return (
    <div className="page">
      <div className="page-heading"><div><p className="eyebrow">FOCUS MODE</p><h1>Music</h1></div></div>
      <div className="music-search"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && searchYouTube()} placeholder="Search music on YouTube..." /><button onClick={searchYouTube}>Search YouTube</button></div>
      <div className="music-layout">
        <section className="card now-playing"><div className="album-art"><div className="album-rings" /><Music2 size={42}/></div><div className="now-info"><small>NOW PLAYING</small><h2>Deep Focus</h2><p>Study Flow</p></div><div className="player-controls"><button><ChevronLeft size={20}/></button><button className="play-button" onClick={() => setPlaying(!playing)}>{playing ? <Pause size={22} fill="currentColor"/> : <Play size={22} fill="currentColor"/>}</button><button><ChevronRight size={20}/></button></div><div className="player-progress"><span>18:24</span><div><i /></div><span>2:30:00</span></div></section>
        <section className="card playlist-card"><div className="card-header"><div><h2>Your playlists</h2><p>Curated for better focus</p></div><button className="icon-btn"><Plus size={18}/></button></div><div className="track-list">{tracks.map((track, i) => <button className="track-row" key={track.title} onClick={() => setPlaying(i === 0 ? !playing : true)}><span className="track-number">{i + 1}</span><div className="track-art" style={{ background: `${track.color}18`, color: track.color }}><Music2 size={17}/></div><div><strong>{track.title}</strong><small>{track.artist}</small></div><span className="track-duration">{track.duration}</span><MoreHorizontal size={16}/></button>)}</div></section>
      </div>
    </div>
  )
}

function AIHelper() {
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Hi Nethmi! I can analyse your study plan, suggest a revision schedule, or help with subject questions. What would you like to work on?' }])
  const [input, setInput] = useState('')
  const send = () => {
    if (!input.trim()) return
    const question = input.trim()
    setMessages(old => [...old, { role: 'user', text: question }])
    setInput('')
    setTimeout(() => {
      let answer = 'A good plan is to focus in 50-minute blocks, take a 10-minute break, and review the topic again after 24 hours.'
      const lower = question.toLowerCase()
      if (lower.includes('math') || lower.includes('combined')) answer = 'For Combined Maths, prioritise one core topic: 20 minutes of formulas, 40 minutes of past-paper questions, then mark and review every mistake.'
      if (lower.includes('chem')) answer = 'For Chemistry, split study into theory, organic reactions, and past-paper practice. Use active recall for definitions and reaction mechanisms.'
      if (lower.includes('plan') || lower.includes('schedule')) answer = 'Try this: 06:30 revision, 08:00 practice, 10:30 maths, 14:00 past papers, and 16:30 a quick recap. Keep 1 rest block between 60-minute sessions.'
      if (lower.includes('tired') || lower.includes('stress')) answer = 'Take a 20-minute recovery break: drink water, avoid screens, and do a short walk. Then resume with the easiest 25-minute task.'
      setMessages(old => [...old, { role: 'bot', text: answer }])
    }, 450)
  }
  return (
    <div className="page ai-page">
      <div className="page-heading"><div><p className="eyebrow">STUDY ASSISTANT</p><h1>AI Helper</h1></div></div>
      <div className="ai-layout"><section className="card chat-card"><div className="chat-header"><div className="bot-avatar"><Bot size={20}/></div><div><strong>StudyFlow AI</strong><small><i/> Online</small></div><button><MoreHorizontal size={18}/></button></div><div className="chat-messages">{messages.map((message, i) => <div className={`chat-message ${message.role}`} key={i}>{message.role === 'bot' && <div className="bot-avatar small"><Bot size={15}/></div>}<div className="message-bubble">{message.text}</div></div>)}</div><div className="chat-input"><button><Mic size={18}/></button><input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask about study, plans, or subjects..." /><button className="send-btn" onClick={send}><Send size={18}/></button></div></section>
      <aside className="ai-sidebar"><section className="card insight-card"><div className="insight-icon"><Sparkles size={20}/></div><h3>Today's insight</h3><p>You are most productive in the morning. Schedule your hardest subject before 10 AM.</p></section><section className="card quick-card"><h3>Quick prompts</h3>{['Create my daily study plan','Help me revise Biology','Analyse my study progress','Reduce my exam stress'].map(prompt => <button key={prompt} onClick={() => setInput(prompt)}>{prompt}<ChevronRight size={16}/></button>)}</section></aside></div>
    </div>
  )
}

export default App
