export function CustomerProfile(): string {
  return `
    <div class="profile-overlay" id="profile-overlay">

      <div class="profile-popup">

        <!-- HEADER -->

        <div class="profile-popup-header">

          <div>
            <h2>My Profile</h2>
            <p>Manage your account</p>
          </div>

          <button
            class="profile-close"
            id="profile-close"
          >
            ×
          </button>

        </div>


        <!-- USER -->

        <div class="profile-user">

          <div class="profile-avatar">
            👤
          </div>

          <div class="profile-user-info">

            <h3>Bhavya</h3>

            <p>Customer</p>

            <span>
              ✓ Verified Account
            </span>

          </div>

        </div>


        <!-- OPTIONS -->

        <div class="profile-options">


          <button
            class="profile-option"
            id="edit-profile"
          >

            <span class="option-icon">
              ✏️
            </span>

            <div>
              <strong>Edit Profile</strong>
              <small>
                Update your personal details
              </small>
            </div>

            <b>›</b>

          </button>


          <button
            class="profile-option"
            id="my-bookings"
          >

            <span class="option-icon">
              📋
            </span>

            <div>
              <strong>My Bookings</strong>
              <small>
                View your service bookings
              </small>
            </div>

            <b>›</b>

          </button>


          <button
            class="profile-option"
            id="saved-addresses"
          >

            <span class="option-icon">
              📍
            </span>

            <div>
              <strong>Saved Addresses</strong>
              <small>
                Manage your service locations
              </small>
            </div>

            <b>›</b>

          </button>


          <button
            class="profile-option"
            id="payment-methods"
          >

            <span class="option-icon">
              💳
            </span>

            <div>
              <strong>Payment Methods</strong>
              <small>
                Manage your payment options
              </small>
            </div>

            <b>›</b>

          </button>


          <button
            class="profile-option"
            id="contact-help"
          >

            <span class="option-icon">
              ❓
            </span>

            <div>
              <strong>Contact for Help</strong>
              <small>
                Get support from Sahkaar
              </small>
            </div>

            <b>›</b>

          </button>


          <button
            class="profile-option"
            id="settings"
          >

            <span class="option-icon">
              ⚙️
            </span>

            <div>
              <strong>Settings</strong>
              <small>
                App preferences
              </small>
            </div>

            <b>›</b>

          </button>


        </div>


        <!-- LOGOUT -->

        <button
          class="profile-logout"
          id="logout-btn"
        >
          🚪 Logout
        </button>


        <p class="profile-footer">
          SAHKAAR • Trusted help. Near you.
        </p>

      </div>

    </div>
  `
}