export function BookingTracking(worker: any): string {

  const workerName =
    worker?.name || 'Selected Worker'

  const workerSkill =
    worker?.skill || 'Service Worker'

  const workerInitials =
    workerName
      .split(' ')
      .map((name: string) => name[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

  const workerCity =
    worker?.city || 'Your area'

  const workerExperience =
    worker?.experience || 'Experience not available'

  const verified =
    worker?.verified
      ? `<span class="verified">✓</span>`
      : ''

  return `
    <div class="tracking-page">

      <!-- HEADER -->
      <header class="tracking-header">

        <button
          class="tracking-back"
          id="tracking-back"
          type="button"
        >
          ←
        </button>

        <h2>Booking Status</h2>

        <div class="tracking-space"></div>

      </header>


      <!-- SUCCESS -->
      <section class="tracking-success">

        <div class="success-icon">
          ✓
        </div>

        <h1>Booking Confirmed</h1>

        <p>
          Your worker has been notified.
        </p>

      </section>


      <!-- SELECTED WORKER -->
      <section class="tracking-worker">

        <div class="tracking-worker-photo">
          ${workerInitials}
        </div>

        <div class="tracking-worker-details">

          <div class="tracking-name">

            <h3>
              ${workerName}
            </h3>

            ${verified}

          </div>

          <p>
            ${workerSkill}
          </p>

          <div class="tracking-rating">
            <span class="rating-star">★</span>
            New Worker
            <span>
              (No reviews yet)
            </span>
          </div>

          <small>
            ${workerExperience} • ${workerCity}
          </small>

        </div>

        <div class="worker-online">
          <span></span>
          Online
        </div>

      </section>


      <!-- LIVE LOCATION -->
      <section class="map-section">

        <div class="map-header">

          <div>

            <h3>
              Live Location
            </h3>

            <p>
              Worker is travelling to you
            </p>

          </div>

          <span class="live-badge">
            LIVE
          </span>

        </div>


        <!-- PROTOTYPE MAP -->
        <div class="fake-map">

          <div class="map-road road-horizontal-one"></div>
          <div class="map-road road-horizontal-two"></div>
          <div class="map-road road-vertical-one"></div>
          <div class="map-road road-vertical-two"></div>

          <div class="map-building building-one"></div>
          <div class="map-building building-two"></div>
          <div class="map-building building-three"></div>
          <div class="map-building building-four"></div>

          <div class="map-route-line"></div>


          <!-- WORKER -->
          <div class="map-marker worker-marker">

            <div class="marker-pulse"></div>

            <div class="worker-marker-icon">
              🚗
            </div>

            <small>
              ${workerName}
            </small>

          </div>


          <!-- CUSTOMER -->
          <div class="map-marker customer-marker">

            <div class="customer-marker-icon">
              ●
            </div>

            <small>
              You
            </small>

          </div>


          <div class="map-controls">

            <button
              type="button"
              class="map-control"
            >
              +
            </button>

            <button
              type="button"
              class="map-control"
            >
              −
            </button>

          </div>


          <div class="map-location-label">
            Your service location
          </div>

        </div>


        <!-- LOCATION SUMMARY -->
        <div class="location-summary">

          <div class="location-item">

            <span class="location-number">
              1
            </span>

            <div>

              <strong>
                Worker location
              </strong>

              <p>
                Location tracking is in prototype mode
              </p>

            </div>

          </div>


          <div class="location-divider"></div>


          <div class="location-item">

            <span class="location-number customer-number">
              2
            </span>

            <div>

              <strong>
                Your location
              </strong>

              <p>
                Service address
              </p>

            </div>

          </div>

        </div>

      </section>


      <!-- ARRIVAL -->
      <section class="arrival-card">

        <div class="arrival-main">

          <div class="arrival-icon">
            🚗
          </div>

          <div>

            <strong>
              Worker is on the way
            </strong>

            <p>
              Expected arrival time will be updated
            </p>

          </div>

        </div>


        <div class="distance-info">
          On the way
        </div>

      </section>


      <!-- STATUS TIMELINE -->
      <section class="tracking-status">

        <h3>
          Service Status
        </h3>


        <div class="status-timeline">

          <div class="timeline-item completed">

            <div class="timeline-dot">
              ✓
            </div>

            <div>

              <strong>
                Booking Confirmed
              </strong>

              <p>
                Worker accepted your request
              </p>

            </div>

          </div>


          <div class="timeline-item active">

            <div class="timeline-dot">
              →
            </div>

            <div>

              <strong>
                Worker On The Way
              </strong>

              <p>
                Worker is travelling to your location
              </p>

            </div>

          </div>


          <div class="timeline-item">

            <div class="timeline-dot">
              3
            </div>

            <div>

              <strong>
                Worker Arrived
              </strong>

              <p>
                Waiting for worker arrival
              </p>

            </div>

          </div>


          <div class="timeline-item">

            <div class="timeline-dot">
              4
            </div>

            <div>

              <strong>
                Service Started
              </strong>

              <p>
                Work will begin after arrival
              </p>

            </div>

          </div>


          <div class="timeline-item">

            <div class="timeline-dot">
              5
            </div>

            <div>

              <strong>
                Service Completed
              </strong>

              <p>
                Final bill will be generated
              </p>

            </div>

          </div>

        </div>

      </section>


      <!-- BOOKING DETAILS -->
      <section class="tracking-info">

        <div class="tracking-info-header">

          <h3>
            Booking Details
          </h3>

          <span class="booking-id">
            Booking
          </span>

        </div>


        <div class="tracking-row">

          <span>
            Worker
          </span>

          <strong>
            ${workerName}
          </strong>

        </div>


        <div class="tracking-row">

          <span>
            Service
          </span>

          <strong>
            ${workerSkill}
          </strong>

        </div>


        <div class="tracking-row">

          <span>
            Location
          </span>

          <strong>
            ${workerCity}
          </strong>

        </div>


        <div class="tracking-row">

          <span>
            Payment
          </span>

          <strong>
            Selected during booking
          </strong>

        </div>

      </section>


      <!-- CONTACT -->
      <div class="contact-buttons">

        <button
          class="call-worker"
          id="call-worker"
          type="button"
        >
          Call Worker
        </button>


        <button
          class="chat-worker"
          id="chat-worker"
          type="button"
        >
          Chat
        </button>

      </div>


      <!-- DEMO COMPLETE -->
      <button
        class="complete-service-btn"
        id="complete-service"
        type="button"
      >
        Mark Service Completed
      </button>


      <p class="demo-note">
        Demo mode • Location shown for prototype
      </p>

    </div>
  `
}