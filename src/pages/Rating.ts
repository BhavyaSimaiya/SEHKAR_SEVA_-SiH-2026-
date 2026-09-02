export function Rating(): string {
  return `
    <div class="rating-page">

      <!-- =========================
           HEADER
      ========================== -->

      <header class="rating-header">

        <button
          id="rating-back"
          class="rating-back"
          type="button"
        >
          ←
        </button>

        <h2>Rate Your Experience</h2>

        <div></div>

      </header>


      <!-- =========================
           SUCCESS
      ========================== -->

      <section class="rating-intro">

        <div class="rating-worker-avatar">
          RK
        </div>

        <h1>
          How was your service?
        </h1>

        <p>
          Your feedback helps improve service quality
          and supports hardworking workers.
        </p>

        <div class="rating-worker-name">
          Rajesh Kumar
        </div>

        <span class="rating-service">
          Electrician
        </span>

      </section>


      <!-- =========================
           STAR RATING
      ========================== -->

      <section class="star-rating-section">

        <h3>
          Rate your experience
        </h3>

        <div class="star-rating" id="star-rating">

          <button
            type="button"
            class="rating-star-btn"
            data-rating="1"
            aria-label="1 star"
          >
            ★
          </button>

          <button
            type="button"
            class="rating-star-btn"
            data-rating="2"
            aria-label="2 stars"
          >
            ★
          </button>

          <button
            type="button"
            class="rating-star-btn"
            data-rating="3"
            aria-label="3 stars"
          >
            ★
          </button>

          <button
            type="button"
            class="rating-star-btn"
            data-rating="4"
            aria-label="4 stars"
          >
            ★
          </button>

          <button
            type="button"
            class="rating-star-btn"
            data-rating="5"
            aria-label="5 stars"
          >
            ★
          </button>

        </div>

        <p
          class="rating-label"
          id="rating-label"
        >
          Select a rating
        </p>

      </section>


      <!-- =========================
           QUICK FEEDBACK
      ========================== -->

      <section class="feedback-section">

        <h3>
          What did you like?
        </h3>

        <div class="feedback-tags">

          <button
            type="button"
            class="feedback-tag"
            data-feedback="Professional"
          >
            Professional
          </button>

          <button
            type="button"
            class="feedback-tag"
            data-feedback="On Time"
          >
            On Time
          </button>

          <button
            type="button"
            class="feedback-tag"
            data-feedback="Good Work"
          >
            Good Work
          </button>

          <button
            type="button"
            class="feedback-tag"
            data-feedback="Polite"
          >
            Polite
          </button>

          <button
            type="button"
            class="feedback-tag"
            data-feedback="Clean Work"
          >
            Clean Work
          </button>

          <button
            type="button"
            class="feedback-tag"
            data-feedback="Affordable"
          >
            Affordable
          </button>

        </div>

      </section>


      <!-- =========================
           WRITTEN FEEDBACK
      ========================== -->

      <section class="written-feedback">

        <label for="feedback-text">
          Tell us more
        </label>

        <textarea
          id="feedback-text"
          rows="4"
          maxlength="300"
          placeholder="Share your experience..."
        ></textarea>

        <small>
          Maximum 300 characters
        </small>

      </section>


      <!-- =========================
           SUBMIT
      ========================== -->

      <button
        id="submit-rating"
        class="submit-rating-btn"
        type="button"
      >
        Submit Feedback
      </button>


      <button
        id="skip-rating"
        class="skip-rating-btn"
        type="button"
      >
        Skip for now
      </button>


      <p class="rating-note">
        Your feedback is private and helps us maintain
        trusted service quality.
      </p>

    </div>
  `
}