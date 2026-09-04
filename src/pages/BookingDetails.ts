export interface BookingWorker {
  id: number
  name: string
  skill: string
  experience: string
  city: string
  verified: boolean
}

export function BookingDetails(
  worker: BookingWorker
): string {

  return `
    <div class="booking-page">

      <!-- HEADER -->
      <header class="booking-header">

        <button
          class="booking-back"
          id="booking-back"
          type="button"
        >
          ←
        </button>

        <h2>Book Service</h2>

        <div class="booking-header-space"></div>

      </header>


      <!-- SELECTED WORKER -->
      <section class="selected-worker-card">

        <div class="selected-worker-photo">
          👨‍🔧
        </div>

        <div class="selected-worker-info">

          <div class="selected-worker-name">

            <h3>
              ${worker.name}
            </h3>

            ${
              worker.verified
                ? `<span class="verified">✓</span>`
                : ''
            }

          </div>

          <p class="selected-worker-service">
            🛠️ ${worker.skill}
          </p>

          <div class="selected-worker-rating">
            ⭐ New Worker
            <span>
              (No reviews yet)
            </span>
          </div>

          <small>
            ${worker.experience} experience
            •
            📍 ${worker.city}
          </small>

        </div>

      </section>


      <!-- BOOKING DETAILS -->
      <section class="booking-section">

        <h3>
          Booking Details
        </h3>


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

            <option value="9-11">
              9:00 AM - 11:00 AM
            </option>

            <option value="11-1">
              11:00 AM - 1:00 PM
            </option>

            <option value="2-4">
              2:00 PM - 4:00 PM
            </option>

            <option value="4-6">
              4:00 PM - 6:00 PM
            </option>

            <option value="6-8">
              6:00 PM - 8:00 PM
            </option>

          </select>

        </div>


        <div class="booking-field">

          <label for="service-issue">
            🔧 Service / Issue
          </label>

          <select
            id="service-issue"
          >

            <option value="">
              Select issue
            </option>

            <option value="repair">
              Repair
            </option>

            <option value="installation">
              Installation
            </option>

            <option value="maintenance">
              Maintenance
            </option>

            <option value="inspection">
              Inspection
            </option>

            <option value="other">
              Other
            </option>

          </select>

        </div>


        <!-- OTHER ISSUE -->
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


        <!-- PROBLEM PHOTO -->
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

        <h3>
          Payment Method
        </h3>


        <label class="payment-option">

          <input
            type="radio"
            name="payment"
            value="upi"
            checked
          />

          <div>

            <strong>
              UPI
            </strong>

            <small>
              Pay digitally
            </small>

          </div>

        </label>


        <label class="payment-option">

          <input
            type="radio"
            name="payment"
            value="netbanking"
          />

          <div>

            <strong>
              Net Banking
            </strong>

            <small>
              Pay using your bank
            </small>

          </div>

        </label>


        <label class="payment-option">

          <input
            type="radio"
            name="payment"
            value="after-service"
          />

          <div>

            <strong>
              Pay After Service
            </strong>

            <small>
              Pay when the job is completed
            </small>

          </div>

        </label>

      </section>


      <!-- PRICE -->
      <section class="booking-price-card">

        <div class="price-row">

          <span>
            Service charge
          </span>

          <strong>
            To be confirmed
          </strong>

        </div>

        <small>
          Final amount will depend on the work required.
        </small>

      </section>


      <!-- CONFIRM BOOKING -->
      <button
        class="confirm-booking-btn"
        id="confirm-booking"
        type="button"
      >
        Confirm Booking →
      </button>

    </div>
  `
}