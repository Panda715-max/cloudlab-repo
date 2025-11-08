const footerColumns = [
  {
    heading: 'Discover',
    items: ['Services', 'Trainings', 'Solutions', 'Support'],
  },
  {
    heading: 'Community',
    items: ['Blog', 'Events', 'Open Source', 'Partners'],
  },
  {
    heading: 'Resources',
    items: ['FAQs', 'Knowledge Base', 'Case Studies', 'Status'],
  },
]

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container site-footer__content">
        <div className="site-footer__brand">
          <h3>CloudLab</h3>
          <p>
            CloudLab delivers value-driven DevOps training and consulting experiences for teams building
            resilient, cloud-native products.
          </p>
        </div>
        <div className="site-footer__links">
          {footerColumns.map((column) => (
            <div key={column.heading} className="site-footer__column">
              <h4>{column.heading}</h4>
              <ul>
                {column.items.map((item) => (
                  <li key={item}>
                    <a href="#">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-content">
          <span>© {new Date().getFullYear()} CloudLab. All rights reserved.</span>
          <div className="site-footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Support</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

