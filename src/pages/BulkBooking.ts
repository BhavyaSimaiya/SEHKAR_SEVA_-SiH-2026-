export function BulkBooking(): string {

  return `

    <div class="bulk-booking-page">

      <!-- HEADER -->

      <header class="bulk-booking-header">

        <button
          id="bulk-booking-back"
          class="bulk-back-btn"
          type="button"
        >
          ←
        </button>

        <div>
          <span class="bulk-eyebrow">
            SAHKAAR SEVA
          </span>

          <h1>
            Bulk Booking
          </h1>
        </div>

      </header>


      <!-- PROGRESS -->

      <div class="bulk-progress">

        <div
          class="bulk-progress-step active"
        >
          <span>1</span>
          <small>Details</small>
        </div>

        <div class="bulk-progress-line"></div>

        <div class="bulk-progress-step">
          <span>2</span>
          <small>Workers</small>
        </div>

        <div class="bulk-progress-line"></div>

        <div class="bulk-progress-step">
          <span>3</span>
          <small>Review</small>
        </div>

      </div>


      <!-- =========================
           STEP 1
      ========================== -->

      <section
        id="bulk-step-1"
        class="bulk-step active"
      >

        <div class="bulk-card">

          <div class="bulk-section-heading">

            <span class="bulk-section-icon">
              📋
            </span>

            <div>
              <h2>Booking Details</h2>

              <p>
                Tell us when and where you need workers.
              </p>
            </div>

          </div>


          <div class="bulk-field">

            <label for="bulk-customer-name">
              Organization / Customer Name *
            </label>

            <input
              id="bulk-customer-name"
              type="text"
              placeholder="Enter name"
            />

          </div>


          <div class="bulk-two-column">

            <div class="bulk-field">

              <label for="bulk-date">
                Date *
              </label>

              <input
                id="bulk-date"
                type="date"
              />

            </div>


            <div class="bulk-field">

              <label for="bulk-time">
                Time *
              </label>

              <input
                id="bulk-time"
                type="time"
              />

            </div>

          </div>


          <div class="bulk-field">

            <label for="bulk-duration">
              Expected Duration *
            </label>

            <select id="bulk-duration">

              <option value="">
                Select duration
              </option>

              <option value="1–2 hours">
                1–2 hours
              </option>

              <option value="Half day">
                Half day
              </option>

              <option value="Full day">
                Full day
              </option>

              <option value="Multiple days">
                Multiple days
              </option>

            </select>

          </div>


          <div class="bulk-field">

            <label for="bulk-location">
              Service Location *
            </label>

            <textarea
              id="bulk-location"
              rows="3"
              placeholder="Enter complete service location"
            ></textarea>

          </div>


          <div class="bulk-field">

            <label for="bulk-requirements">
              Additional Requirements
            </label>

            <textarea
              id="bulk-requirements"
              rows="3"
              placeholder="Any special requirements..."
            ></textarea>

          </div>


          <button
            id="bulk-next-1"
            class="bulk-primary-btn"
            type="button"
          >
            Continue to Workers →
          </button>

        </div>

      </section>


      <!-- =========================
           STEP 2
      ========================== -->

      <section
        id="bulk-step-2"
        class="bulk-step"
      >

        <div class="bulk-card">

          <div class="bulk-section-heading">

            <span class="bulk-section-icon">
              👷
            </span>

            <div>
              <h2>Select Workers</h2>

              <p>
                Choose how many workers you need.
              </p>
            </div>

          </div>


          <!-- ELECTRICIAN -->

          <div class="bulk-service-row">

            <div class="bulk-service-info">

              <div class="bulk-service-icon">
                ⚡
              </div>

              <div>
                <strong>Electrician</strong>
                <small>Electrical work</small>
              </div>

            </div>

            <div class="bulk-quantity">

              <button
                class="bulk-qty-btn"
                data-service="Electrician"
                data-action="minus"
                type="button"
              >
                −
              </button>

              <span id="qty-Electrician">0</span>

              <button
                class="bulk-qty-btn"
                data-service="Electrician"
                data-action="plus"
                type="button"
              >
                +
              </button>

            </div>

          </div>


          <!-- PLUMBER -->

          <div class="bulk-service-row">

            <div class="bulk-service-info">

              <div class="bulk-service-icon">
                🔧
              </div>

              <div>
                <strong>Plumber</strong>
                <small>Plumbing work</small>
              </div>

            </div>

            <div class="bulk-quantity">

              <button
                class="bulk-qty-btn"
                data-service="Plumber"
                data-action="minus"
                type="button"
              >
                −
              </button>

              <span id="qty-Plumber">0</span>

              <button
                class="bulk-qty-btn"
                data-service="Plumber"
                data-action="plus"
                type="button"
              >
                +
              </button>

            </div>

          </div>


          <!-- CARPENTER -->

          <div class="bulk-service-row">

            <div class="bulk-service-info">

              <div class="bulk-service-icon">
                🪚
              </div>

              <div>
                <strong>Carpenter</strong>
                <small>Carpentry work</small>
              </div>

            </div>

            <div class="bulk-quantity">

              <button
                class="bulk-qty-btn"
                data-service="Carpenter"
                data-action="minus"
                type="button"
              >
                −
              </button>

              <span id="qty-Carpenter">0</span>

              <button
                class="bulk-qty-btn"
                data-service="Carpenter"
                data-action="plus"
                type="button"
              >
                +
              </button>

            </div>

          </div>


          <!-- LABOUR -->

          <div class="bulk-service-row">

            <div class="bulk-service-info">

              <div class="bulk-service-icon">
                👷
              </div>

              <div>
                <strong>Labour</strong>
                <small>General labour</small>
              </div>

            </div>

            <div class="bulk-quantity">

              <button
                class="bulk-qty-btn"
                data-service="Labour"
                data-action="minus"
                type="button"
              >
                −
              </button>

              <span id="qty-Labour">0</span>

              <button
                class="bulk-qty-btn"
                data-service="Labour"
                data-action="plus"
                type="button"
              >
                +
              </button>

            </div>

          </div>


          <!-- CLEANER -->

          <div class="bulk-service-row">

            <div class="bulk-service-info">

              <div class="bulk-service-icon">
                🧹
              </div>

              <div>
                <strong>Cleaner</strong>
                <small>Cleaning work</small>
              </div>

            </div>

            <div class="bulk-quantity">

              <button
                class="bulk-qty-btn"
                data-service="Cleaner"
                data-action="minus"
                type="button"
              >
                −
              </button>

              <span id="qty-Cleaner">0</span>

              <button
                class="bulk-qty-btn"
                data-service="Cleaner"
                data-action="plus"
                type="button"
              >
                +
              </button>

            </div>

          </div>


          <!-- PAINTER -->

          <div class="bulk-service-row">

            <div class="bulk-service-info">

              <div class="bulk-service-icon">
                🎨
              </div>

              <div>
                <strong>Painter</strong>
                <small>Painting work</small>
              </div>

            </div>

            <div class="bulk-quantity">

              <button
                class="bulk-qty-btn"
                data-service="Painter"
                data-action="minus"
                type="button"
              >
                −
              </button>

              <span id="qty-Painter">0</span>

              <button
                class="bulk-qty-btn"
                data-service="Painter"
                data-action="plus"
                type="button"
              >
                +
              </button>

            </div>

          </div>


          <!-- TOTAL -->

          <div class="bulk-total-card">

            <div>

              <span>Total Workers</span>

              <strong id="bulk-total-workers">
                0
              </strong>

            </div>

            <div>

              <span>Services</span>

              <strong id="bulk-total-services">
                0
              </strong>

            </div>

          </div>


          <div class="bulk-step-buttons">

            <button
              id="bulk-back-2"
              class="bulk-secondary-btn"
              type="button"
            >
              ← Back
            </button>

            <button
              id="bulk-next-2"
              class="bulk-primary-btn"
              type="button"
            >
              Review Booking →
            </button>

          </div>

        </div>

      </section>


      <!-- =========================
           STEP 3
      ========================== -->

      <section
        id="bulk-step-3"
        class="bulk-step"
      >

        <div class="bulk-card">

          <div class="bulk-section-heading">

            <span class="bulk-section-icon">
              ✓
            </span>

            <div>
              <h2>Review Booking</h2>

              <p>
                Check everything before confirming.
              </p>
            </div>

          </div>


          <div class="bulk-review-card">

            <div class="bulk-review-row">
              <span>Customer</span>
              <strong id="review-customer">—</strong>
            </div>

            <div class="bulk-review-row">
              <span>Date</span>
              <strong id="review-date">—</strong>
            </div>

            <div class="bulk-review-row">
              <span>Time</span>
              <strong id="review-time">—</strong>
            </div>

            <div class="bulk-review-row">
              <span>Duration</span>
              <strong id="review-duration">—</strong>
            </div>

            <div class="bulk-review-row">
              <span>Location</span>
              <strong id="review-location">—</strong>
            </div>

            <div class="bulk-review-row">
              <span>Requirements</span>
              <strong id="review-requirements">—</strong>
            </div>

          </div>


          <h3 class="bulk-review-heading">
            Workers Requested
          </h3>

          <div id="review-services"></div>


          <div class="bulk-matching-note">

            <span>🤝</span>

            <div>

              <strong>
                Smart Worker Matching
              </strong>

              <p>
                Cooperative workers will be matched
                according to skill, location and availability.
              </p>

            </div>

          </div>


          <div class="bulk-step-buttons">

            <button
              id="bulk-back-3"
              class="bulk-secondary-btn"
              type="button"
            >
              ← Back
            </button>

            <button
              id="bulk-confirm"
              class="bulk-primary-btn"
              type="button"
            >
              Confirm Booking ✓
            </button>

          </div>

        </div>

      </section>

    </div>

  `
}