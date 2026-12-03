import { useState } from 'react'
import './Navbar.css'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'About' },
  { id: 'blog', label: 'Notes' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false)
  const navigate = (id) => { setPage(id); setOpen(false) }
  return (
    <header className="navbar">
      <button className="nav-logo" onClick={() => navigate('home')} aria-label="Henil Thakkar, home">HT<span>.</span></button>
      <button className="nav-menu-toggle" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
        <span/><span/>
      </button>
      <nav className={`nav-links${open ? ' is-open' : ''}`} aria-label="Main navigation">
        {links.map(link => <button key={link.id} onClick={() => navigate(link.id)} className={page === link.id || (page === 'blogDetail' && link.id === 'blog') ? 'active' : ''}>{link.label}</button>)}
      </nav>
      <a className="nav-availability" href="mailto:henilthakkar31@gmail.com"><span/>Available for opportunities</a>
    </header>
  )
}
