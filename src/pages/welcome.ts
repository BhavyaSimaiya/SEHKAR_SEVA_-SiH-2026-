import logo from '../assets/image.png'
export function Welcome(): string {
  return `
    <div class="welcome-page">

      <div class="welcome-decoration decoration-one"></div>
      <div class="welcome-decoration decoration-two"></div>

      <div class="welcome-content">

        <!-- BRAND -->
        <div class="brand">

          <div class="brand-logo">
  <img src="${logo}" alt="Sehkar Seva Logo">
</div>

        </div>


        <!-- TRUST BADGES -->
        <div class="trust-row">

          <div class="trust-item">
            <span>✓</span>
            <small>Verified</small>
          </div>

          <div class="trust-item">
            <span>₹</span>
            <small>Fair Wages</small>
          </div>

          <div class="trust-item">
            <span>♥</span>
            <small>Community</small>
          </div>

        </div>


        <!-- TAGLINE -->
        <div class="tagline" id="tagline">
          Trusted help. Near you.
        </div>


        <!-- LANGUAGE -->
        <div class="language-section">

          <label for="language" id="language-label">
            Select Language
          </label>

          <div class="language-select">

            <span class="language-icon">🌐</span>

            <select id="language">
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
            </select>

            <span class="language-arrow">⌄</span>

          </div>

        </div>


        <!-- ROLE -->
        <div class="role-section">

          <h2 id="role-title">
            Who are you?
          </h2>


          <!-- CUSTOMER -->
          <button class="role-card" id="customer-btn">

            <div class="role-icon customer-icon">
              👤
            </div>

            <div class="role-text">

              <h3 id="customer-title">
                Customer
              </h3>

              <p id="customer-description">
                Book services
              </p>

            </div>

            <div class="role-arrow">
              →
            </div>

          </button>


          <!-- WORKER -->
          <button class="role-card" id="worker-btn">

            <div class="role-icon worker-icon">
              👷
            </div>

            <div class="role-text">

              <h3 id="worker-title">
                Worker
              </h3>

              <p id="worker-description">
                Find service jobs
              </p>

            </div>

            <div class="role-arrow">
              →
            </div>

          </button>

        </div>


        <p class="bottom-note">
          Cooperative owned • Transparent • Fair
        </p>

      </div>

    </div>
  `;
}