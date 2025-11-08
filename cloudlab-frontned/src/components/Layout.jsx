import { Outlet } from 'react-router-dom'
import TopBar from './TopBar.jsx'
import UtilityBar from './UtilityBar.jsx'
import MainNav from './MainNav.jsx'
import Footer from './Footer.jsx'
import ChatbotButton from './ChatbotButton.jsx'

const Layout = () => {
  return (
    <div className="app-shell">
      <TopBar />
      <UtilityBar />
      <MainNav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ChatbotButton />
    </div>
  )
}

export default Layout

