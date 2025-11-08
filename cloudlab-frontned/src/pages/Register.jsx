import { Link } from 'react-router-dom'

const Register = () => {
  return (
    <div className="auth-page">
      <div className="auth-card auth-card--reverse">
        <div className="auth-card__content">
          <h1>Create your CloudLab account</h1>
          <p className="auth-card__lead">
            Join our community of platform engineers and unlock hands-on DevOps labs tailored to your goals.
          </p>
          <form className="auth-form">
            <label htmlFor="register-name">Full name</label>
            <input type="text" id="register-name" name="name" placeholder="Ada Lovelace" required />

            <label htmlFor="register-email">Email</label>
            <input type="email" id="register-email" name="email" placeholder="you@example.com" required />

            <label htmlFor="register-role">Role</label>
            <select id="register-role" name="role" required>
              <option value="">Select your role</option>
              <option value="developer">Developer</option>
              <option value="sre">Site Reliability Engineer</option>
              <option value="platform">Platform Engineer</option>
              <option value="manager">Engineering Manager</option>
            </select>

            <label htmlFor="register-password">Password</label>
            <input
              type="password"
              id="register-password"
              name="password"
              placeholder="Create a secure password"
              required
            />

            <label htmlFor="register-confirm">Confirm password</label>
            <input
              type="password"
              id="register-confirm"
              name="confirm"
              placeholder="Re-enter your password"
              required
            />

            <label className="checkbox">
              <input type="checkbox" name="terms" required /> I agree to the CloudLab Terms and Privacy Policy
            </label>

            <button type="submit" className="btn btn--primary btn--block">
              Create account
            </button>
          </form>
          <p className="auth-card__footer">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
        <div className="auth-card__visual">
          <img
            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80&fm=webp"
            alt="Team working with cloud dashboards"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}

export default Register

