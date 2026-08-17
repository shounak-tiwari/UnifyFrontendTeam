import { useState } from 'react'
import logo from './assets/unify_logo.png'
import './App.css'
import Placements from './Placements'
import Login from './Login'
import Faq from './Faq'

function App() {
    const [activeHref, setActiveHref] = useState('#courses')

    const navItems = [
        { href: '#courses', label: 'Course Offers' },
        { href: '#placements', label: 'Placements' },
        { href: '#experts', label: 'Experts & Backbone' },
        { href: '#faq', label: "FAQ'S & Contact" },
    ]

    return (
        <>
            <nav className="navbar">
                <div className="navbar__inner">
                    <a href="#top" className="brand">
                        <img
                            src={logo}
                            alt="Unify logo"
                            className="brand__logo"
                        />
                    </a>

                    <ul className="nav-links">
                        {navItems.map((item) => (
                            <li className="nav-links__item" key={item.href}>
                                <a
                                    href={item.href}
                                    className={`nav-links__link ${
                                        activeHref === item.href
                                            ? 'is-active'
                                            : ''
                                    }`}
                                    onClick={() => setActiveHref(item.href)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="navbar__actions">
                        <a href="#login" onClick={()=>setActiveHref("#login")} className="btn btn--ghost">
                            Log in
                        </a>
                    </div>
                </div>
            </nav>

            
               {activeHref=='#placements' && <Placements/>}
               {activeHref=='#login' && <Login/>}
               {activeHref=='#faq' && <Faq/>}
            
        </>
    )
}

export default App