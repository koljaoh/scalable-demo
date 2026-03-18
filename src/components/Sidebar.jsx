export default function Sidebar() {
  return (
    <aside className="w-[220px] min-h-screen bg-bg-primary flex flex-col border-r border-bg-hover/30">
      {/* Logo */}
      <div className="p-5 pt-6">
        <img src="/scalable-logo.svg" alt="Scalable Capital" width="40" height="40" className="rounded-lg" />
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-3 mt-2">
        <NavItem icon={<GridIcon />} label="Home" active />

        <div className="mt-8 mb-3 px-3">
          <span className="text-[11px] font-medium tracking-wider text-text-muted uppercase">Your Products</span>
        </div>

        <NavItem icon={<HelpIcon />} label="Support" />
        <NavItem icon={<InviteIcon />} label="Invite" />
        <NavItem icon={<MailIcon />} label="Mailbox" />
        <NavItem icon={<ProfileIcon />} label="Profile" />
      </nav>

      {/* Logout */}
      <div className="px-3 pb-6">
        <NavItem icon={<LogoutIcon />} label="Logout" />
      </div>
    </aside>
  )
}

function NavItem({ icon, label, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 cursor-default transition-colors ${
        active
          ? 'bg-accent-teal/10 text-accent-teal'
          : 'text-text-secondary hover:bg-bg-hover/50'
      }`}
    >
      <span className="w-5 h-5 flex items-center justify-center">{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </div>
  )
}

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="1" width="6" height="6" rx="1.5" />
      <rect x="11" y="1" width="6" height="6" rx="1.5" />
      <rect x="1" y="11" width="6" height="6" rx="1.5" />
      <rect x="11" y="11" width="6" height="6" rx="1.5" />
    </svg>
  )
}

function HelpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="9" r="7.5" />
      <path d="M6.5 6.5a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2.5 2-2.5 2" />
      <circle cx="9" cy="13" r="0.5" fill="currentColor" />
    </svg>
  )
}

function InviteIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="7" cy="5" r="3" />
      <path d="M1 15c0-3 2.5-5 6-5s6 2 6 5" />
      <path d="M14 7v4M12 9h4" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1.5" y="3.5" width="15" height="11" rx="2" />
      <path d="M1.5 5.5L9 10.5L16.5 5.5" />
    </svg>
  )
}

function ProfileIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="6" r="3.5" />
      <path d="M2 16.5c0-3.5 3-6 7-6s7 2.5 7 6" />
    </svg>
  )
}

function LogoutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6.5 2.5h-3a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
      <path d="M12.5 12.5l4-3.5-4-3.5" />
      <path d="M16.5 9H6.5" />
    </svg>
  )
}
