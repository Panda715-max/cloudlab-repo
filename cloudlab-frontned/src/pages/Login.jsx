import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__content">
          <h1>Welcome back to CloudLab</h1>
          <p className="auth-card__lead">Sign in to access your training dashboard and project workspaces.</p>
          <form className="auth-form">
            <label htmlFor="login-email">Email</label>
            <input type="email" id="login-email" name="email" placeholder="you@example.com" required />

            <label htmlFor="login-password">Password</label>
            <input
              type="password"
              id="login-password"
              name="password"
              placeholder="Enter your password"
              required
            />

            <div className="auth-form__actions">
              <label className="checkbox">
                <input type="checkbox" name="remember" /> Remember me
              </label>
              <a href="#">Forgot password?</a>
            </div>

            <button type="submit" className="btn btn--primary btn--block">
              Login
            </button>
          </form>
          <p className="auth-card__footer">
            New to CloudLab? <Link to="/register">Create an account</Link>
          </p>
        </div>
        <div className="auth-card__visual">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80&fm=webp"
            alt="CloudLab team collaboration"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}

export default Login

