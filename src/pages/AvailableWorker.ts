import logo from '../assets/image.png'

export function AvailableWorkers(
  service: string = 'Electrician'
): string {

  return `
    <div class="workers-page">

      <!-- HEADER -->
      <header class="workers-header">

        <button
          class="back-btn"
          id="workers-back"
          type="button"
        >
          ←
        </button>

        <div class="workers-logo">

          <img
            src="${logo}"
            alt="Sehkar Seva Logo"
          >

        </div>

        <div class="header-space"></div>

      </header>


      <!-- TITLE -->
      <section class="workers-title">

        <span class="selected-service-icon">
          🛠️
        </span>

        <div>

          <h1>
            ${service}
          </h1>

          <p>
            Available workers near you
          </p>

        </div>

      </section>


      <!-- AVAILABLE NEARBY -->
      <section class="worker-section">

        <div class="worker-section-title">

          <h2>
            Available Nearby
          </h2>

          <span class="worker-count">
            Loading...
          </span>

        </div>


        <!-- REAL DATABASE WORKERS WILL BE INSERTED HERE -->

        <div class="workers-loading">

          <div class="no-workers-icon">
            👷
          </div>

          <p>
            Finding available workers...
          </p>

        </div>
        
      </section>


    </div>
  `
}