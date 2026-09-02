export interface BookingWorker {
  id: string
  name: string
  service: string
  rating: number
  reviews: number
  experience: number
  distance: string
  startingPrice: number
  verified: boolean
}

export function BookingDetails(worker: BookingWorker): string {

  return `
    <div class="booking-page">

      <!-- HEADER -->
      <header class="booking-header">

        <button
          class="booking-back"
          id="booking-back"
        >
          ←
        </button>

        <h2>Book Service</h2>

        <div class="booking-header-space"></div>

      </header>


      <!-- WORKER -->
      <section class="selected-worker-card">

        <div class="selected-worker-photo">
          👨‍🔧
        </div>

        <div class="selected-worker-info">

          <div class="selected-worker-name">

            <h3>${worker.name}</h3>

            ${
              worker.verified
                ? `<span class="verified">✓</span>`
                : ''
            }

          </div>

          <p class="selected-worker-service">
            🔧 ${worker.service}
          </p>

          <div class="selected-worker-rating">
            ⭐ ${worker.rating}
            <span>(${worker.reviews} reviews)</span>
          </div>

          <small>
            ${worker.experience} years experience
            •
            ${worker.distance} away
          </small>

        </div>

      </section>


      <!-- BOOKING DETAILS -->
      <section class="booking-section">

        <h3>Booking Details</h3>


        <div class="booking-field">

          <label for="booking-date">
            📅 Date
          </label>

          <input
            type="date"
            id="booking-date"
            required
          />

        </div>


        <div class="booking-field">

          <label for="booking-time">
            🕐 Time Slot
          </label>

          <select
            id="booking-time"
            required
          >

            <option value="">
              Select time
            </option>

            <option>
              9:00 AM - 11:00 AM
            </option>

            <option>
              11:00 AM - 1:00 PM
            </option>

            <option>
              2:00 PM - 4:00 PM
            </option>

            <option>
              4:00 PM - 6:00 PM
            </option>

            <option>
              6:00 PM - 8:00 PM
            </option>

          </select>

        </div>


        <div class="booking-field">

          <label for="service-issue">
            🔧 Service / Issue
          </label>

          <select id="service-issue">

            <option value="">
              Select issue
            </option>

            <option>
              Repair
            </option>

            <option>
              Installation
            </option>

            <option>
              Maintenance
            </option>

            <option>
              Inspection
            </option>

            <option value="other">
              Other
            </option>

          </select>

        </div>


        <div
          class="booking-field hidden-field"
          id="other-issue-field"
        >

          <label for="other-issue">
            Describe the problem
          </label>

          <textarea
            id="other-issue"
            placeholder="Describe your problem..."
            rows="3"
          ></textarea>

        </div>


        <div class="booking-field">

          <label for="problem-photo">
            📷 Problem Picture
          </label>

          <input
            type="file"
            id="problem-photo"
            accept="image/*"
          />

          <small class="field-note">
            Optional • Helps the worker understand the issue
          </small>

        </div>

      </section>


      <!-- PAYMENT -->
      <section class="booking-section">

        <h3>Payment Method</h3>

        <label class="payment-option">

          <input
            type="radio"
            name="payment"
            value="upi"
            checked
          />

          <div>
            <strong>UPI</strong>
            <small>Pay digitally</small>
          </div>

        </label>


        <label class="payment-option">

          <input
            type="radio"
            name="payment"
            value="netbanking"
          />

          <div>
            <strong>Net Banking</strong>
            <small>Pay using your bank</small>
          </div>

        </label>


        <label class="payment-option">

          <input
            type="radio"
            name="payment"
            value="after-service"
          />

          <div>
            <strong>Pay After Service</strong>
            <small>Pay when the job is completed</small>
          </div>

        </label>

      </section>


      <!-- PRICE -->
      <section class="booking-price-card">

        <div class="price-row">

          <span>
            Starting service charge
          </span>

          <strong>
            ₹${worker.startingPrice}
          </strong>

        </div>

        <small>
          Final amount may vary depending on the work required.
        </small>

      </section>


      <!-- CONFIRM -->
      <button
        class="confirm-booking-btn"
        id="confirm-booking"
      >
        Confirm Booking →
      </button>

    </div>
  `
}