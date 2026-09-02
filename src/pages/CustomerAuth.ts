import logo from '../assets/image.png'
export function CustomerAuth(): string {
  return `
    <div class="auth-page">

      <div class="auth-content">

        <div class="auth-brand">
  <div class="brand-logo">
    <img src="${logo}" alt="Sehkar Seva Logo">
  </div>
  <p>Customer Account</p>
</div>
        <div class="auth-card">

          <h2>Login / Sign Up</h2>

          <div class="auth-tabs">
            <button class="auth-tab active" id="login-tab">
              Login
            </button>

            <button class="auth-tab" id="signup-tab">
              Sign Up
            </button>
          </div>

          <form id="auth-form">

            <div class="input-group">
              <label for="phone">Phone Number</label>

              <input
                type="tel"
                id="phone"
                placeholder="Enter your phone number"
                maxlength="10"
              />
            </div>

            <div class="input-group">
              <label for="email">Email</label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
              />
            </div>

            <button type="submit" class="primary-btn">
              Continue
            </button>

          </form>

          <button class="back-btn" id="back-btn">
            ← Back
          </button>

        </div>

      </div>

    </div>
  `;
}