import React, { useMemo, useState } from 'react';

const navGroups = [
  { label: 'WORKSPACE', items: [['Overview','◫'],['My websites','▣'],['Business manager','▤'],['Marketing hub','◉'],['AI studio','✳']] },
  { label: 'GROWTH', items: [['Services marketplace','◇'],['Learning & courses','▱'],['Projects & clients','▧'],['Analytics','⌁']] },
  { label: 'MANAGE', items: [['Integrations','⌘'],['Team & permissions','♙'],['Billing & plans','＄'],['Settings','⚙']] }
];

const initialTasks = [
  { title: 'Connect your first social account', detail: 'Link Facebook or Instagram to manage content.', done: true },
  { title: 'Add your business details', detail: 'Set your brand name, currency and timezone.', done: true },
  { title: 'Create your first website', detail: 'Choose a template and publish when ready.', done: false },
  { title: 'Invite a team member', detail: 'Work together with your team in one workspace.', done: false }
];

const services = [
  { icon: '✦', title: 'AI content studio', desc: 'Create captions, product copy, blogs and campaign ideas.', tag: 'AI POWERED', tone: 'violet' },
  { icon: '▣', title: 'Website builder', desc: 'Launch a store, portfolio, agency site or landing page.', tag: 'BUILD', tone: 'blue' },
  { icon: '◉', title: 'Social media manager', desc: 'Plan, schedule and review content across your channels.', tag: 'MARKETING', tone: 'orange' },
  { icon: '▤', title: 'Business operations', desc: 'Keep orders, customers, stock and finances organised.', tag: 'MANAGE', tone: 'green' }
];

const activity = [
  { icon: '▣', title: 'Website workspace created', sub: 'Your digital storefront is ready to customise.', time: 'Today, 10:42 AM', tone: 'blue' },
  { icon: '◉', title: 'Instagram account connected', sub: 'Social channel is ready for content planning.', time: 'Yesterday', tone: 'pink' },
  { icon: '✦', title: 'AI campaign draft generated', sub: 'Summer launch campaign · 5 content ideas', time: 'Yesterday', tone: 'violet' }
];

function App() {
  const [active, setActive] = useState('Overview');
  const [period, setPeriod] = useState('Last 30 days');
  const [showAll, setShowAll] = useState(false);
  const [tasks, setTasks] = useState(initialTasks);
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const [search, setSearch] = useState('');

  const completed = tasks.filter(t => t.done).length;
  const pageTitle = active === 'Overview' ? 'Good morning, welcome back' : active;
  const filteredServices = useMemo(() => services.filter(s => (s.title + s.desc).toLowerCase().includes(search.toLowerCase())), [search]);

  function selectNav(item) {
    setActive(item);
    setMobileNav(false);
    setNotice('');
  }

  function toggleTask(index) {
    setTasks(current => current.map((task, i) => i === index ? { ...task, done: !task.done } : task));
  }

  function actionMessage(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3200);
  }

  return (
    <div className="app-shell">
      <aside className={mobileNav ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <div className="brand-mark">e<span>.</span></div>
          <div><div className="brand-name">ebp<span>.</span></div><div className="brand-caption">E-BUSINESS PORTAL</div></div>
          <button className="mobile-close" onClick={() => setMobileNav(false)}>×</button>
        </div>
        <div className="workspace-switch">
          <div className="workspace-avatar">A</div>
          <div className="workspace-copy"><strong>Acme Studio</strong><small>Free workspace</small></div>
          <span className="chevron">⌄</span>
        </div>
        <nav>
          {navGroups.map(group => <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map(([label, icon]) => <button key={label} className={active === label ? 'nav-item active' : 'nav-item'} onClick={() => selectNav(label)}>
              <span className="nav-icon">{icon}</span><span>{label}</span>{label === 'AI studio' && <span className="nav-new">NEW</span>}
            </button>)}
          </div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">✧</div>
            <strong>Ready to grow faster?</strong>
            <p>Unlock more tools, automation and team features.</p>
            <button onClick={() => selectNav('Billing & plans')}>Explore plans <span>→</span></button>
          </div>
          <button className="profile-row" onClick={() => selectNav('Settings')}>
            <div className="profile-avatar">HK</div><div><strong>Hakim Abdullah</strong><small>Workspace owner</small></div><span className="more">···</span>
          </button>
        </div>
      </aside>

      {mobileNav && <button className="scrim" aria-label="Close menu" onClick={() => setMobileNav(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => setMobileNav(true)}>☰</button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="global-search"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tools..." /><kbd>⌘ K</kbd></label>
            <button className="icon-button" title="Help" onClick={() => actionMessage('Help centre preview is coming soon.')}>?</button>
            <button className="icon-button notification" title="Notifications" onClick={() => actionMessage('You are all caught up!')}>♧<i /></button>
            <div className="top-avatar">HK</div>
          </div>
        </header>

        <div className="content-wrap">
          {notice && <div className="toast"><span>✓</span>{notice}<button onClick={() => setNotice('')}>×</button></div>}
          {active === 'Overview' ? (
            <>
              <section className="welcome-row">
                <div><div className="eyebrow"><span className="live-dot" /> YOUR BUSINESS, ONE PLACE</div><h1>{pageTitle}<span>.</span></h1><p>Here’s what’s happening across your digital business today.</p></div>
                <div className="welcome-actions"><button className="btn btn-light" onClick={() => actionMessage('Your workspace report is being prepared.')}>↧ Export report</button><button className="btn btn-primary" onClick={() => selectNav('AI studio')}><span>✦</span> Create with AI</button></div>
              </section>

              <section className="stats-grid">
                <StatCard label="Total revenue" value="$12,480" change="+12.8%" note="vs. previous 30 days" icon="$" color="green" />
                <StatCard label="Total orders" value="284" change="+8.2%" note="vs. previous 30 days" icon="▤" color="blue" />
                <StatCard label="Website visitors" value="8,642" change="+18.4%" note="vs. previous 30 days" icon="◉" color="violet" />
                <StatCard label="Conversion rate" value="3.24%" change="+0.6%" note="vs. previous 30 days" icon="⌁" color="orange" />
              </section>

              <section className="middle-grid">
                <div className="panel revenue-panel">
                  <div className="panel-head"><div><h2>Business performance</h2><p>Track your revenue across connected channels.</p></div><select value={period} onChange={e => setPeriod(e.target.value)}><option>Last 30 days</option><option>Last 7 days</option><option>Last 12 months</option></select></div>
                  <div className="revenue-summary"><strong>$12,480.00</strong><span className="positive">↗ 12.8%</span><small>Total revenue · {period.toLowerCase()}</small></div>
                  <div className="chart">
                    <div className="chart-y"><span>$4k</span><span>$3k</span><span>$2k</span><span>$1k</span><span>$0</span></div>
                    <div className="chart-main">
                      <div className="grid-lines"><i/><i/><i/><i/><i/></div>
                      <svg viewBox="0 0 700 190" preserveAspectRatio="none" role="img" aria-label="Revenue trend chart">
                        <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6257e8" stopOpacity=".22"/><stop offset="100%" stopColor="#6257e8" stopOpacity="0"/></linearGradient></defs>
                        <path d="M0 150 C35 145 42 122 75 130 S120 108 150 118 S190 85 225 104 S265 95 300 90 S345 110 375 83 S420 90 450 66 S500 88 525 58 S570 66 600 42 S650 58 700 18 L700 190 L0 190Z" fill="url(#area)"/>
                        <path d="M0 150 C35 145 42 122 75 130 S120 108 150 118 S190 85 225 104 S265 95 300 90 S345 110 375 83 S420 90 450 66 S500 88 525 58 S570 66 600 42 S650 58 700 18" fill="none" stroke="#6257e8" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round"/>
                        <circle cx="600" cy="42" r="5" fill="#fff" stroke="#6257e8" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
                      </svg>
                      <div className="chart-x"><span>1 Jun</span><span>5 Jun</span><span>10 Jun</span><span>15 Jun</span><span>20 Jun</span><span>25 Jun</span><span>30 Jun</span></div>
                    </div>
                  </div>
                  <div className="chart-legend"><span><i className="legend-purple"/> Revenue</span><span><i className="legend-muted"/> Previous period</span></div>
                </div>

                <div className="panel setup-panel">
                  <div className="panel-head"><div><h2>Get started</h2><p>Complete your workspace setup.</p></div><span className="progress-count">{completed}/{tasks.length}</span></div>
                  <div className="progress-track"><span style={{width: (completed/tasks.length*100)+'%'}}/></div>
                  <div className="progress-caption">{Math.round(completed/tasks.length*100)}% completed</div>
                  <div className="task-list">{tasks.map((task, i) => <button key={task.title} className={task.done ? 'task done' : 'task'} onClick={() => toggleTask(i)}>
                    <span className="task-check">{task.done ? '✓' : ''}</span><span className="task-copy"><strong>{task.title}</strong><small>{task.detail}</small></span><span className="task-arrow">›</span>
                  </button>)}</div>
                  <button className="text-link" onClick={() => actionMessage('You have completed '+completed+' of '+tasks.length+' setup steps.')}>View setup guide <span>→</span></button>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="panel services-panel">
                  <div className="panel-head"><div><h2>Your business toolkit</h2><p>Everything you need to build and grow.</p></div><button className="text-link" onClick={() => selectNav('AI studio')}>Explore all tools <span>→</span></button></div>
                  <div className="service-grid">{services.map(service => <button className="service-card" key={service.title} onClick={() => selectNav(service.title === 'AI content studio' ? 'AI studio' : service.title === 'Website builder' ? 'My websites' : service.title === 'Social media manager' ? 'Marketing hub' : 'Business manager')}>
                    <div className={'service-icon '+service.tone}>{service.icon}</div><div className="service-tag">{service.tag}</div><strong>{service.title}</strong><p>{service.desc}</p><span className="service-arrow">↗</span>
                  </button>)}</div>
                </div>
                <div className="panel activity-panel">
                  <div className="panel-head"><div><h2>Recent activity</h2><p>Latest updates in your workspace.</p></div><button className="dots" onClick={() => setShowAll(v => !v)}>···</button></div>
                  <div className="activity-list">{(showAll ? [...activity, {icon:'♙',title:'Team workspace is ready',sub:'Your team settings are available.',time:'2 days ago',tone:'green'}] : activity).map((item, i) => <div className="activity-item" key={i}><div className={'activity-icon '+item.tone}>{item.icon}</div><div className="activity-copy"><strong>{item.title}</strong><p>{item.sub}</p><small>{item.time}</small></div></div>)}</div>
                  <button className="text-link" onClick={() => setShowAll(v => !v)}>{showAll ? 'Show less' : 'View all activity'} <span>→</span></button>
                </div>
              </section>
            </>
          ) : (
            <section className="module-page">
              <div className="eyebrow"><span className="live-dot"/> EBP WORKSPACE</div>
              <h1>{active}<span>.</span></h1>
              <p className="module-intro">Your {active.toLowerCase()} workspace brings the tools, insights and workflows for your business into one place.</p>
              <div className="module-banner"><div className="banner-icon">✦</div><div><strong>One connected workspace. More room to grow.</strong><p>This module is part of the EBP interactive product preview.</p></div><button className="btn btn-primary" onClick={() => actionMessage(active+' module selected for the product roadmap.')}>Explore module</button></div>
              <div className="module-cards">{(active === 'My websites' ? [['▣','Website builder','Create a website with templates and flexible sections.'],['↗','Connect a website','Bring an existing WordPress, Shopify or custom site.'],['◈','Domains & hosting','Manage domains, publishing and site performance.']] : active === 'Marketing hub' ? [['◉','Social planner','Plan and schedule content across social channels.'],['✉','Email campaigns','Build audiences and send campaign emails.'],['⌁','Ads & analytics','Monitor campaigns and measure results.']] : active === 'AI studio' ? [['✦','AI content writer','Generate product copy, captions, blogs and emails.'],['▧','Creative assistant','Prepare briefs and creative concepts.'],['⌘','AI business assistant','Ask questions about your business workflows.']] : [['▤','Manage your workspace','Bring your key business workflows together.'],['◇','Discover services','Find tools and professional support.'],['⌁','Track performance','Monitor progress and business insights.']]).map(([icon,title,desc]) => <div className="module-card" key={title}><div className="module-card-icon">{icon}</div><h3>{title}</h3><p>{desc}</p><button onClick={() => actionMessage(title+' will be available in the next preview iteration.')}>Open workspace <span>→</span></button></div>)}</div>
              <button className="back-link" onClick={() => selectNav('Overview')}>← Back to overview</button>
            </section>
          )}
          <footer className="footer"><span>© 2026 EBP · E-Business Portal</span><span><a href="#privacy" onClick={e => {e.preventDefault(); actionMessage('Privacy information will be added before launch.')}}>Privacy</a><a href="#terms" onClick={e => {e.preventDefault(); actionMessage('Terms will be added before launch.')}}>Terms</a><span className="status"><i/> All systems operational</span></span></footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({label, value, change, note, icon, color}) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className={'stat-icon '+color}>{icon}</div></div><div className="stat-value">{value}</div><div className="stat-foot"><span className="positive">{change}</span><span>{note}</span></div></div>;
}

export default App;