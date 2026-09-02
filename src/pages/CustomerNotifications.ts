export function CustomerNotifications(): string {
  return `
    <div class="notification-overlay" id="notification-overlay">

      <div class="notification-panel">

        <div class="notification-header">
          <div>
            <h2>Notifications</h2>
            <p>Your latest updates</p>
          </div>

          <button
            class="notification-close"
            id="notification-close"
          >
            ×
          </button>
        </div>


        <div class="notification-list">

          <div class="notification-item unread">

            <div class="notification-icon">
              ✓
            </div>

            <div class="notification-text">
              <strong>Booking Confirmed</strong>

              <p>
                Your electrician booking with Rajesh Kumar
                has been confirmed.
              </p>

              <small>Just now</small>
            </div>

          </div>


          <div class="notification-item">

            <div class="notification-icon">
              🚗
            </div>

            <div class="notification-text">
              <strong>Worker is on the way</strong>

              <p>
                Rajesh Kumar has started travelling
                to your location.
              </p>

              <small>10 minutes ago</small>
            </div>

          </div>


          <div class="notification-item">

            <div class="notification-icon">
              🔔
            </div>

            <div class="notification-text">
              <strong>Service Update</strong>

              <p>
                You can track your worker's arrival
                from your active booking.
              </p>

              <small>30 minutes ago</small>
            </div>

          </div>


          <div class="notification-item">

            <div class="notification-icon">
              💳
            </div>

            <div class="notification-text">
              <strong>Payment Successful</strong>

              <p>
                Your previous service payment
                was completed successfully.
              </p>

              <small>Yesterday</small>
            </div>

          </div>

        </div>


        <button
          class="clear-notifications"
          id="clear-notifications"
        >
          Mark all as read
        </button>

      </div>

    </div>
  `
}