import logo from '../assets/image.png'

export function CustomerHome(worker: any): string {
  return `
    <div class="customer-home">

      <!-- TOP BAR -->
      <header class="home-header">

        <button class="notification-btn" id="notification-btn">
          🔔
        </button>

        <div class="home-logo">
          <img src="${logo}" alt="Sehkar Seva Logo">
        </div>

        <button class="profile-btn" id="profile-btn">
          👤
        </button>

      </header>


      <!-- SEARCH -->
      <section class="home-search">

        <div class="search-box">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search for a service..."
            id="service-search"
          />

        </div>

      </section>


      <!-- SERVICES -->
      <section class="services-section">

        <div class="section-heading">
          <h2>Services</h2>
          <button id="more-services">View all</button>
        </div>


        <div class="services-grid">

          <button class="service-card">
            <div class="service-icon">⚡</div>
            <span>Electrician</span>
          </button>

          <button class="service-card">
            <div class="service-icon">🔧</div>
            <span>Plumber</span>
          </button>

          <button class="service-card">
            <div class="service-icon">🪚</div>
            <span>Carpenter</span>
          </button>

          <button class="service-card">
            <div class="service-icon">👷</div>
            <span>Labour</span>
          </button>

          <button class="service-card">
            <div class="service-icon">🏠</div>
            <span>House Help</span>
          </button>

          <button class="service-card">
            <div class="service-icon">🧹</div>
            <span>Cleaner</span>
          </button>

          <button class="service-card">
            <div class="service-icon">🎨</div>
            <span>Painter</span>
          </button>

          <button class="service-card">
            <div class="service-icon">🚗</div>
            <span>Driver</span>
          </button>

        </div>

      </section>


      <!-- SOS -->
      <section class="sos-section">

        <div class="sos-content">

          <div class="sos-icon">
            🚨
          </div>

          <div>
            <h3>Emergency Service</h3>
            <p>Need urgent help?</p>
          </div>

          <button
            class="sos-btn"
            id="sos-btn"
            type="button"
          >
            SOS
          </button>

        </div>

      </section>

      
<!-- BULK BOOKING -->

<section class="bulk-booking-banner">

  <div class="bulk-booking-banner-icon">
    👥
  </div>

  <div class="bulk-booking-banner-content">

    <span>
      FOR INSTITUTIONS & GROUPS
    </span>

    <h3>
      Need multiple workers?
    </h3>

    <p>
      Book electricians, plumbers, cleaners and more in one request.
    </p>

  </div>

  <button
    id="bulk-booking-btn"
    type="button"
  >
    Book in Bulk →
  </button>

</section>

      <!-- HOW IT WORKS -->
      <section class="how-section">

        <h2>How It Works</h2>

        <div class="how-steps">

          <div class="how-step">
            <div>🔍</div>
            <span>Choose a service</span>
          </div>

          <div class="how-step">
            <div>👷</div>
            <span>Select a worker</span>
          </div>

          <div class="how-step">
            <div>🤝</div>
            <span>Book & get help</span>
          </div>

        </div>

      </section>


      <!-- =========================
           CUSTOMER CHATBOT
      ========================== -->

      <div
        class="customer-chatbot-panel"
        id="customer-chatbot-panel"
        hidden
      >

        <div class="customer-chatbot-header">

          <div>
            <span class="customer-chatbot-label">
              SAHKAAR ASSISTANT
            </span>

            <h3>
              Customer Help / ग्राहक सहायता
            </h3>

            <p>
              Quick answers to common questions
            </p>
          </div>

          <button
            id="customer-chatbot-close"
            class="customer-chatbot-close"
            type="button"
          >
            ×
          </button>

        </div>


        <div
          class="customer-chatbot-answer"
          id="customer-chatbot-answer"
        >

          <strong>
            How can we help? / हम आपकी कैसे मदद कर सकते हैं?
          </strong>

          <p>
            Select a question below to get a quick answer.
            / नीचे दिए गए सवाल में से एक चुनें।
          </p>

        </div>


        <div
          class="customer-chatbot-questions"
          id="customer-chatbot-questions"
        >

          <button class="customer-faq" type="button" data-faq="booking">
            <strong>How do I book a service?</strong>
            <span>मैं सर्विस कैसे बुक करूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="nearby">
            <strong>How do I find a nearby worker?</strong>
            <span>मुझे पास का कामगार कैसे मिलेगा?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="choose-worker">
            <strong>How can I choose the right worker?</strong>
            <span>मैं सही कामगार कैसे चुनूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="ratings">
            <strong>How can I check a worker's rating and reviews?</strong>
            <span>मैं कामगार की रेटिंग और रिव्यू कैसे देखूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="tracking">
            <strong>How do I track my booking?</strong>
            <span>मैं अपनी बुकिंग कैसे ट्रैक करूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="reschedule">
            <strong>How can I reschedule my booking?</strong>
            <span>मैं अपनी बुकिंग का समय कैसे बदलूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="cancel">
            <strong>How can I cancel a booking?</strong>
            <span>मैं अपनी बुकिंग कैसे कैंसल करूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="payment">
            <strong>How do I make a payment?</strong>
            <span>मैं पेमेंट कैसे करूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="payment-methods">
            <strong>What payment methods are available?</strong>
            <span>कौन-कौन से पेमेंट विकल्प उपलब्ध हैं?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="bill">
            <strong>How do I get my service bill?</strong>
            <span>मुझे सर्विस बिल कैसे मिलेगा?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="review">
            <strong>How can I rate and review a worker?</strong>
            <span>मैं कामगार को रेट और रिव्यू कैसे दूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="unsatisfied">
            <strong>What if I am not satisfied with the service?</strong>
            <span>अगर मैं सर्विस से संतुष्ट नहीं हूँ तो क्या करूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="emergency">
            <strong>How do I request an emergency service?</strong>
            <span>मैं इमरजेंसी सर्विस कैसे बुक करूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="location">
            <strong>How does location-based matching work?</strong>
            <span>लोकेशन के आधार पर कामगार कैसे मिलता है?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="contact-worker">
            <strong>How do I contact my worker?</strong>
            <span>मैं कामगार से कैसे संपर्क करूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="address">
            <strong>How can I update my service address?</strong>
            <span>मैं अपना सर्विस एड्रेस कैसे बदलूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="bookings">
            <strong>How do I view my previous bookings?</strong>
            <span>मैं अपनी पुरानी बुकिंग कैसे देखूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="verified">
            <strong>Is the worker verified?</strong>
            <span>क्या कामगार verified है?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="support">
            <strong>How can I contact Sahkaar support?</strong>
            <span>मैं सहकार सपोर्ट से कैसे संपर्क करूँ?</span>
          </button>

          <button class="customer-faq" type="button" data-faq="security">
            <strong>How is my payment kept secure?</strong>
            <span>मेरा payment कैसे सुरक्षित रखा जाता है?</span>
          </button>

        </div>

      </div>


      <!-- CHATBOT -->
      <button
        class="chatbot-btn"
        id="chatbot-btn"
        type="button"
        aria-label="Open customer assistant"
      >
        💬
      </button>


      <!-- BOTTOM NAVIGATION -->
      <nav class="bottom-nav">

        <button class="bottom-nav-item active" type="button">
          <span>⌂</span>
          <small>Home</small>
        </button>

        <button class="bottom-nav-item" type="button">
          <span>📋</span>
          <small>Bookings</small>
        </button>

      </nav>

    </div>
  `;
}


// ===============================
// CUSTOMER CHATBOT SETUP
// ===============================

export function setupCustomerChatbot(): void {

  const panel =
    document.querySelector<HTMLDivElement>(
      '#customer-chatbot-panel'
    )

  const openButton =
    document.querySelector<HTMLButtonElement>(
      '#chatbot-btn'
    )

  const closeButton =
    document.querySelector<HTMLButtonElement>(
      '#customer-chatbot-close'
    )

  const answer =
    document.querySelector<HTMLDivElement>(
      '#customer-chatbot-answer'
    )

  if (!panel || !openButton || !closeButton || !answer) {
    return
  }


  const answers: Record<string, string> = {

    booking:
      'Choose a service such as Electrician or Plumber, select a verified worker, choose your booking details and confirm the booking. / Electrician या Plumber जैसी service चुनें, verified worker चुनें, booking details भरें और booking confirm करें।',

    nearby:
      'After selecting a service, Sahkaar shows available workers with distance and profile details so you can choose a nearby worker. / Service चुनने के बाद पास के available workers उनकी distance और profile details के साथ दिखते हैं।',

    'choose-worker':
      'Compare rating, reviews, experience, verification status, distance and starting price before selecting a worker. / Worker चुनने से पहले rating, reviews, experience, verification, distance और starting price compare करें।',

    ratings:
      'Worker cards show rating and review count. You can use these details to compare service providers before booking. / Worker card पर rating और reviews की संख्या देखकर providers compare कर सकते हैं।',

    tracking:
      'After confirming a booking, open Booking Status to see the worker status, location, distance and estimated arrival time. / Booking confirm होने के बाद Booking Status में worker का status, location, distance और arrival time देखें।',

    reschedule:
      'Open your booking details and choose the available rescheduling option. If the option is unavailable, contact Sahkaar Support. / Booking details खोलकर available rescheduling option चुनें। Option न मिले तो Sahkaar Support से संपर्क करें।',

    cancel:
      'Open the booking details and use the cancellation option if available. For an active or emergency booking, contact support if needed. / Booking details में cancellation option इस्तेमाल करें। Active या emergency booking के लिए जरूरत पड़ने पर support से संपर्क करें।',

    payment:
      'After the service, review the final bill and select an available payment method such as UPI, card or cash. / Service के बाद final bill देखें और UPI, card या cash जैसे available payment method चुनें।',

    'payment-methods':
      'The prototype supports UPI, Debit/Credit Card and Cash After Service. / Prototype में UPI, Debit/Credit Card और Cash After Service उपलब्ध हैं।',

    bill:
      'After the service is completed, the final bill shows the service charge, platform fee, total amount and payment status. / Service complete होने के बाद final bill में service charge, platform fee, total amount और payment status दिखता है।',

    review:
      'After payment, use Rate Worker to select stars and submit feedback. / Payment के बाद Rate Worker पर जाकर stars चुनें और अपना feedback submit करें।',

    unsatisfied:
      'Contact Sahkaar Support and share your booking details and issue. Your feedback can also be submitted through the rating and review system. / Sahkaar Support से booking details और problem share करें। Rating और review में भी feedback दे सकते हैं।',

    emergency:
      'Tap SOS on Customer Home, select the emergency type and request a nearby verified worker. / Customer Home पर SOS दबाएँ, emergency type चुनें और nearby verified worker request करें।',

    location:
      'Sahkaar uses the customer location and worker distance to help match customers with nearby service providers. / Sahkaar customer location और worker distance के आधार पर nearby service providers match करने में मदद करता है।',

    'contact-worker':
      'Once a booking is confirmed, use the Call Worker or Chat option on the Booking Status screen. / Booking confirm होने के बाद Booking Status screen पर Call Worker या Chat option इस्तेमाल करें।',

    address:
      'Use your customer profile and saved address options to manage your service location. / Customer Profile और saved address options से अपना service location manage करें।',

    bookings:
      'Open My Bookings from your customer account to review previous and active bookings. / Customer account में My Bookings खोलकर previous और active bookings देखें।',

    verified:
      'Verified workers are marked with a verification indicator on their profile. Review their skills, experience, rating and verification before booking. / Verified workers की profile पर verification indicator होता है। Booking से पहले skills, experience, rating और verification देखें।',

    support:
      'Open Help or Support from your customer profile to get assistance with bookings, payments, workers or account issues. / Customer Profile में Help या Support खोलकर booking, payment, worker या account issues में सहायता लें।',

    security:
      'Payment information should be handled through the platform payment flow. The prototype provides secure payment UI for the supported payment methods. / Payment information platform payment flow के माध्यम से handle किया जाता है और prototype में supported payment methods के लिए secure payment UI है।'
  }


  openButton.addEventListener(
    'click',
    () => {

      panel.hidden = false

    }
  )


  closeButton.addEventListener(
    'click',
    () => {

      panel.hidden = true

    }
  )


  const faqButtons =
    document.querySelectorAll<HTMLButtonElement>(
      '.customer-faq'
    )


  faqButtons.forEach(
    (button) => {

      button.addEventListener(
        'click',
        () => {

          const key =
            button.dataset.faq || ''

          const question =
            button.querySelector('strong')?.textContent ||
            ''

          const solution =
            answers[key] ||
            'Please contact Sahkaar Support / सहकार सपोर्ट से संपर्क करें।'


          answer.innerHTML = `
            <strong>
              ${question}
            </strong>

            <p>
              ${solution}
            </p>
          `


          faqButtons.forEach(
            (item) => {

              item.classList.toggle(
                'selected',
                item === button
              )

            }
          )

        }
      )

    }
  )


  panel.addEventListener(
    'click',
    (event) => {

      if (event.target === panel) {
        panel.hidden = true
      }

    }
  )

}
