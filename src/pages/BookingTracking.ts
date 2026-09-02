export function BookingTracking(): string {
  return `
    <div class="tracking-page">

      <!-- =========================
           HEADER
      ========================== -->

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


      <!-- =========================
           SUCCESS
      ========================== -->

      <section class="tracking-success">

        <div class="success-icon">
          ✓
        </div>

        <h1>Booking Confirmed</h1>

        <p>
          Your worker has been notified.
        </p>

      </section>


      <!-- =========================
           WORKER
      ========================== -->

      <section class="tracking-worker">

        <div class="tracking-worker-photo">
          RK
        </div>

        <div class="tracking-worker-details">

          <div class="tracking-name">

            <h3>
              Rajesh Kumar
            </h3>

            <span class="verified">
              ✓
            </span>

          </div>

          <p>
            Electrician
          </p>

          <div class="tracking-rating">
            <span class="rating-star">★</span>
            4.8
            <span>(124 reviews)</span>
          </div>

        </div>

        <div class="worker-online">
          <span></span>
          Online
        </div>

      </section>


      <!-- =========================
           LIVE LOCATION
      ========================== -->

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


        <!-- MAP -->

        <div class="fake-map">

          <!-- Roads -->

          <div class="map-road road-horizontal-one"></div>
          <div class="map-road road-horizontal-two"></div>
          <div class="map-road road-vertical-one"></div>
          <div class="map-road road-vertical-two"></div>

          <!-- Buildings -->

          <div class="map-building building-one"></div>
          <div class="map-building building-two"></div>
          <div class="map-building building-three"></div>
          <div class="map-building building-four"></div>


          <!-- Route -->

          <div class="map-route-line"></div>


          <!-- WORKER -->

          <div class="map-marker worker-marker">

            <div class="marker-pulse"></div>

            <div class="worker-marker-icon">
              🚗
            </div>

            <small>
              Rajesh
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


          <!-- MAP CONTROLS -->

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
                1.2 km away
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


      <!-- =========================
           ARRIVAL
      ========================== -->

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
              Expected arrival in
              <b>10 minutes</b>
            </p>

          </div>

        </div>


        <div class="distance-info">
          1.2 km
        </div>

      </section>


      <!-- =========================
           STATUS TIMELINE
      ========================== -->

      <section class="tracking-status">

        <h3>
          Service Status
        </h3>


        <div class="status-timeline">

          <!-- CONFIRMED -->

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


          <!-- ON THE WAY -->

          <div class="timeline-item active">

            <div class="timeline-dot">
              →
            </div>

            <div>

              <strong>
                Worker On The Way
              </strong>

              <p>
                Estimated arrival: 10 minutes
              </p>

            </div>

          </div>


          <!-- ARRIVED -->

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


          <!-- SERVICE -->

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


          <!-- COMPLETE -->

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


      <!-- =========================
           BOOKING DETAILS
      ========================== -->

      <section class="tracking-info">

        <div class="tracking-info-header">

          <h3>
            Booking Details
          </h3>

          <span class="booking-id">
            #SS-10482
          </span>

        </div>


        <div class="tracking-row">

          <span>
            Date
          </span>

          <strong>
            Today
          </strong>

        </div>


        <div class="tracking-row">

          <span>
            Time
          </span>

          <strong>
            4:00 PM – 6:00 PM
          </strong>

        </div>


        <div class="tracking-row">

          <span>
            Service
          </span>

          <strong>
            Electrical Repair
          </strong>

        </div>


        <div class="tracking-row">

          <span>
            Payment
          </span>

          <strong>
            Pay after service
          </strong>

        </div>

      </section>


      <!-- =========================
           CONTACT
      ========================== -->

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


      <!-- =========================
           DEMO COMPLETE
      ========================== -->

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