import { Link } from 'react-router-dom'

const menuItems = [
  { label: 'Services', href: '#services' },
  { label: 'Trainings', href: '#trainings' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Support', href: '#support' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Search', href: '#search' },
]

const MainNav = () => {
  return (
    <nav className="main-nav">
      <div className="container main-nav__content">
        <Link to="/" className="main-nav__brand" aria-label="CloudLab home">
          CloudLab
        </Link>
        <ul className="main-nav__menu">
          {menuItems.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="main-nav__link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="main-nav__search" id="search">
          <input type="search" placeholder="Search CloudLab" aria-label="Search CloudLab" />
        </div>
      </div>
    </nav>
  )
}

export default MainNav

