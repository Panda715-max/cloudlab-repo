const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="container top-bar__content">
        <a href="#about" className="top-bar__link">
          About Us
        </a>
        <div className="top-bar__contact">
          <a href="#" className="top-bar__link">
            Live Chat
          </a>
          <a
            href="https://wa.me/1234567890"
            className="top-bar__link"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

export default TopBar

