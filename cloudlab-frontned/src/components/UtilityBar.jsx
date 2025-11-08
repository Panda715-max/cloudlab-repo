import { Link } from 'react-router-dom'

const UtilityBar = () => {
  return (
    <div className="utility-bar">
      <div className="container utility-bar__content">
        <a href="#cart" className="utility-bar__link">
          Cart
        </a>
        <div className="utility-bar__links">
          <span className="utility-bar__label">Account:</span>
          <Link to="/login" className="utility-bar__link">
            Login
          </Link>
          <Link to="/register" className="utility-bar__link">
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}

export default UtilityBar

