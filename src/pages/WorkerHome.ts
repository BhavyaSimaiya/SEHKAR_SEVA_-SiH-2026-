import logo from '../assets/image.png'

export function WorkerHome(): string {
  return `
    <div class="worker-home">

      <!-- =========================
           HEADER
      ========================== -->

      <header class="worker-home-header">

        <div class="worker-brand">

          <img
            src="${logo}"
            alt="Sahkaar Seva Logo"
            class="worker-home-logo"
          />

        </div>

        <div class="worker-header-actions">

          <button
            class="worker-icon-btn"
            id="worker-notification-btn"
            aria-label="Notifications"
          >
            🔔
            <span class="worker-notification-dot"></span>
          </button>

          <button
            class="worker-icon-btn"
            id="worker-profile-btn"
            aria-label="Profile"
          >
            👤
          </button>

        </div>

      </header>


      <!-- =========================
           WELCOME
      ========================== -->

      <section class="worker-welcome">

        <div>

          <p class="worker-small-text">
            Good morning 👋
          </p>

          <h1>
            Rajesh Kumar
          </h1>

          <p class="worker-service-label">
            ⚡ Electrician
          </p>

        </div>


        <!-- ONLINE TOGGLE -->

        <button
          class="worker-status-toggle online"
          id="worker-status-toggle"
        >

          <span class="status-dot"></span>

          <span id="worker-status-text">
            Online
          </span>

        </button>

      </section>


      <!-- =========================
           EARNINGS CARD
      ========================== -->

      <section class="worker-earnings-card">

        <div class="earnings-header">

          <div>

            <p>
              Today's Earnings
            </p>

            <h2>
              ₹1,250
            </h2>

          </div>

          <div class="earnings-icon">
            ₹
          </div>

        </div>


        <div class="earnings-divider"></div>


        <div class="earnings-summary">

          <div>

            <span>
              This Week
            </span>

            <strong>
              ₹6,840
            </strong>

          </div>


          <div>

            <span>
              Pending
            </span>

            <strong>
              ₹850
            </strong>

          </div>


          <div>

            <span>
              Jobs
            </span>

            <strong>
              8
            </strong>

          </div>

        </div>

      </section>


      <!-- =========================
           QUICK ACTIONS
      ========================== -->

      <section class="worker-section">

        <div class="worker-section-heading">

          <h2>
            Quick Actions
          </h2>

        </div>


        <div class="worker-quick-actions">

          <button
            class="worker-quick-card"
            id="worker-jobs-btn"
          >

            <span class="quick-icon">
              📋
            </span>

            <span>
              My Jobs
            </span>

          </button>


          <button
            class="worker-quick-card"
            id="worker-earnings-btn"
          >

            <span class="quick-icon">
              💰
            </span>

            <span>
              Earnings
            </span>

          </button>


          <button
            class="worker-quick-card"
            id="worker-schedule-btn"
          >

            <span class="quick-icon">
              📅
            </span>

            <span>
              Schedule
            </span>

          </button>


          <button
            class="worker-quick-card"
            id="worker-help-btn"
          >

            <span class="quick-icon">
              💬
            </span>

            <span>
              Help
            </span>

          </button>

        </div>

      </section>


      <!-- =========================
           NEW REQUESTS
      ========================== -->

      <section class="worker-section">

        <div class="worker-section-heading">

          <h2>
            New Service Requests
          </h2>

          <span class="worker-request-count">
            2 New
          </span>

        </div>


        <!-- REQUEST 1 -->

        <div class="worker-request-card">

          <div class="request-top">

            <div class="request-service-icon">
              ⚡
            </div>

            <div class="request-main">

              <h3>
                Electrical Repair
              </h3>

              <p>
                Rahul Sharma
              </p>

            </div>

            <span class="request-time">
              5 min
            </span>

          </div>


          <div class="request-details">

            <span>
              📍 1.8 km away
            </span>

            <span>
              🕐 10:30 AM
            </span>

          </div>


          <div class="request-price">

            <div>

              <small>
                Estimated earning
              </small>

              <strong>
                ₹350–₹500
              </strong>

            </div>

            <span class="request-status">
              New
            </span>

          </div>


          <button
            class="worker-primary-action"
            id="request-one-btn"
          >
            View Request →
          </button>

        </div>


        <!-- REQUEST 2 -->

        <div class="worker-request-card">

          <div class="request-top">

            <div class="request-service-icon">
              🔧
            </div>

            <div class="request-main">

              <h3>
                Switch & Socket Repair
              </h3>

              <p>
                Priya Mehta
              </p>

            </div>

            <span class="request-time">
              12 min
            </span>

          </div>


          <div class="request-details">

            <span>
              📍 3.2 km away
            </span>

            <span>
              🕐 12:15 PM
            </span>

          </div>


          <div class="request-price">

            <div>

              <small>
                Estimated earning
              </small>

              <strong>
                ₹250–₹400
              </strong>

            </div>

            <span class="request-status">
              New
            </span>

          </div>


          <button
            class="worker-primary-action"
            id="request-two-btn"
          >
            View Request →
          </button>

        </div>

      </section>


      <!-- =========================
           ACTIVE JOB
      ========================== -->

      <section class="worker-section">

        <div class="worker-section-heading">

          <h2>
            Active Job
          </h2>

          <span class="active-job-badge">
            In Progress
          </span>

        </div>


        <div class="active-job-card">

          <div class="active-job-header">

            <div class="active-job-icon">
              ⚡
            </div>

            <div>

              <h3>
                Ceiling Fan Installation
              </h3>

              <p>
                Amit Verma
              </p>

            </div>

          </div>


          <div class="active-job-location">

            <span>
              📍 2.4 km
            </span>

            <span>
              🕐 Started 11:05 AM
            </span>

          </div>


          <div class="job-progress">

            <div class="job-progress-track">

              <div class="job-progress-fill"></div>

            </div>

            <div class="job-progress-labels">

              <span>
                Accepted
              </span>

              <span>
                On the way
              </span>

              <span>
                Service
              </span>

              <span>
                Complete
              </span>

            </div>

          </div>


          <button
            class="worker-track-btn"
            id="worker-track-job"
          >
            📍 Track Job
          </button>

        </div>

      </section>


      <!-- =========================
           PERFORMANCE
      ========================== -->

      <section class="worker-section">

        <div class="worker-section-heading">

          <h2>
            Your Performance
          </h2>

        </div>


        <div class="worker-performance-grid">

          <div class="performance-card">

            <span>
              ⭐
            </span>

            <strong>
              4.8
            </strong>

            <small>
              Rating
            </small>

          </div>


          <div class="performance-card">

            <span>
              🛠️
            </span>

            <strong>
              124
            </strong>

            <small>
              Jobs Done
            </small>

          </div>


          <div class="performance-card">

            <span>
              🎯
            </span>

            <strong>
              96%
            </strong>

            <small>
              Acceptance
            </small>

          </div>


          <div class="performance-card">

            <span>
              ⏱️
            </span>

            <strong>
              4.9
            </strong>

            <small>
              On-time
            </small>

          </div>

        </div>

      </section>


      <!-- =========================
           AVAILABILITY
      ========================== -->

      <section class="worker-section">

        <div class="worker-section-heading">

          <h2>
            Availability
          </h2>

          <button
            class="worker-text-btn"
            id="edit-availability"
          >
            Edit
          </button>

        </div>


        <div class="availability-card">

          <div>

            <span>
              📅
            </span>

            <div>

              <strong>
                Today
              </strong>

              <p>
                9:00 AM – 7:00 PM
              </p>

            </div>

          </div>


          <span class="availability-active">
            Available
          </span>

        </div>

      </section>


      <!-- =========================
           RECENT EARNINGS
      ========================== -->

      <section class="worker-section">

        <div class="worker-section-heading">

          <h2>
            Recent Earnings
          </h2>

          <button
            class="worker-text-btn"
            id="view-all-earnings"
          >
            View all
          </button>

        </div>


        <div class="earning-row">

          <div class="earning-icon">
            ⚡
          </div>

          <div class="earning-info">

            <strong>
              Electrical Repair
            </strong>

            <small>
              Today • Rahul Sharma
            </small>

          </div>

          <strong class="earning-amount">
            +₹450
          </strong>

        </div>


        <div class="earning-row">

          <div class="earning-icon">
            🔧
          </div>

          <div class="earning-info">

            <strong>
              Switch Repair
            </strong>

            <small>
              Yesterday • Neha Singh
            </small>

          </div>

          <strong class="earning-amount">
            +₹300
          </strong>

        </div>


        <div class="earning-row">

          <div class="earning-icon">
            💡
          </div>

          <div class="earning-info">

            <strong>
              Light Installation
            </strong>

            <small>
              Yesterday • Rohan Gupta
            </small>

          </div>

          <strong class="earning-amount">
            +₹550
          </strong>

        </div>

      </section>


      <!-- =========================
           WORKER CHATBOT
      ========================== -->

      <section class="worker-section worker-chatbot-section">

        <div class="worker-section-heading">

          <div>
            <h2>Worker Assistant</h2>
            <p class="worker-chatbot-subtitle">
              Help & Support / सहायता और सपोर्ट
            </p>
          </div>

          <span class="worker-chatbot-status">
            Online
          </span>

        </div>


        <div class="worker-chatbot-card">

          <div
            class="worker-chatbot-answer"
            id="worker-chatbot-answer"
          >
            <strong>
              How can we help?
            </strong>

            <p>
              Select a question below to get a quick answer.
              / नीचे दिए गए सवाल में से एक चुनें और तुरंत जवाब पाएं।
            </p>
          </div>


          <div
            class="worker-chatbot-questions"
            id="worker-chatbot-questions"
          >

            <button
              type="button"
              class="worker-chatbot-question"
              data-question="accept"
            >
              <strong>
                How do I accept a service request?
              </strong>
              <span>
                मैं सर्विस रिक्वेस्ट कैसे स्वीकार करूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="availability"
            >
              <strong>
                How can I update my availability?
              </strong>
              <span>
                मैं अपनी उपलब्धता कैसे अपडेट कर सकता हूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="earnings"
            >
              <strong>
                Where can I see my earnings?
              </strong>
              <span>
                मैं अपनी कमाई कहाँ देख सकता हूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="jobs"
            >
              <strong>
                How do I check my upcoming jobs?
              </strong>
              <span>
                मैं अपने आने वाले काम कैसे देख सकता हूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="skills"
            >
              <strong>
                How can I update my skills?
              </strong>
              <span>
                मैं अपनी स्किल्स कैसे अपडेट कर सकता हूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="rating"
            >
              <strong>
                How can I improve my rating?
              </strong>
              <span>
                मैं अपनी रेटिंग कैसे बेहतर कर सकता हूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="payment"
            >
              <strong>
                Where can I see my payment details?
              </strong>
              <span>
                मैं अपने भुगतान का विवरण कहाँ देख सकता हूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="welfare"
            >
              <strong>
                What welfare and insurance benefits do I get?
              </strong>
              <span>
                मुझे कौन-कौन से कल्याण और बीमा लाभ मिलते हैं?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="emergency"
            >
              <strong>
                How do I handle an emergency service request?
              </strong>
              <span>
                मैं इमरजेंसी सर्विस रिक्वेस्ट कैसे संभालूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="support"
            >
              <strong>
                How can I contact Sahkaar Seva support?
              </strong>
              <span>
                मैं सहकार सेवा सपोर्ट से कैसे संपर्क करूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="profile"
            >
              <strong>
                How do I update my profile details?
              </strong>
              <span>
                मैं अपनी प्रोफ़ाइल की जानकारी कैसे अपडेट करूँ?
              </span>
            </button>


            <button
              type="button"
              class="worker-chatbot-question"
              data-question="payment-time"
            >
              <strong>
                When will I receive my payment?
              </strong>
              <span>
                मुझे अपना भुगतान कब मिलेगा?
              </span>
            </button>

          </div>

        </div>

      </section>


      <!-- =========================
           BOTTOM NAV
      ========================== -->

      <nav class="worker-bottom-nav">

        <button
          class="worker-nav-item active"
          id="worker-home-nav"
        >

          <span>
            ⌂
          </span>

          <small>
            Home
          </small>

        </button>


        <button
          class="worker-nav-item"
          id="worker-jobs-nav"
        >

          <span>
            📋
          </span>

          <small>
            Jobs
          </small>

        </button>


        <button
          class="worker-nav-item"
          id="worker-earnings-nav"
        >

          <span>
            ₹
          </span>

          <small>
            Earnings
          </small>

        </button>


        <button
          class="worker-nav-item"
          id="worker-profile-nav"
        >

          <span>
            👤
          </span>

          <small>
            Profile
          </small>

        </button>

      </nav>

    </div>
  `
}

export function setupWorkerChatbot(): void {

  const answers: Record<string, string> = {

    accept:
      'Open Service Requests / सर्विस रिक्वेस्ट, select the request and tap Accept Job / काम स्वीकार करें. Customer details and estimated earning will then appear.',

    availability:
      'Use the Online / Offline status button on Worker Home to change your availability. / Worker Home पर Online / Offline बटन से अपनी उपलब्धता बदलें।',

    earnings:
      'Open Earnings / कमाई from Quick Actions or the bottom navigation. You can see today, weekly and pending earnings. / यहाँ आज, साप्ताहिक और pending कमाई देख सकते हैं।',

    jobs:
      'Open My Jobs / मेरे काम or Schedule / शेड्यूल to view active and upcoming jobs. / Active और upcoming jobs देखने के लिए My Jobs या Schedule खोलें।',

    skills:
      'Open Profile / प्रोफ़ाइल and update your professional skills and experience. / Profile में जाकर अपनी skills और experience अपडेट करें।',

    rating:
      'Provide professional, on-time and quality service and communicate politely with customers. / समय पर अच्छी और professional service दें और customers से विनम्रता से बात करें।',

    payment:
      'Open Earnings / कमाई to review completed payments and pending amounts. / Completed payments और pending amount देखने के लिए Earnings खोलें।',

    welfare:
      'Worker welfare and insurance benefits are provided through the cooperative. Contact Support / सहायता to check eligibility and available benefits. / लाभ और eligibility के लिए Support से संपर्क करें।',

    emergency:
      'Accept an emergency request only when you are available. Check the customer location and service details, then reach the customer quickly. / केवल available होने पर emergency request स्वीकार करें और location देखकर customer तक पहुँचें।',

    support:
      'Open Help / सहायता from Worker Home for service, payment, profile or account issues. / Service, payment, profile या account issues के लिए Worker Home में Help खोलें।',

    profile:
      'Open Profile / प्रोफ़ाइल and update your personal, professional and availability details. / Profile में personal, professional और availability details अपडेट करें।',

    'payment-time':
      'Payment status is shown in Earnings / कमाई. Completed jobs and pending amounts can be tracked there. / Payment status Earnings में दिखेगा और pending amount वहीं track कर सकते हैं।'
  }

  const buttons =
    document.querySelectorAll<HTMLButtonElement>(
      '.worker-chatbot-question'
    )

  const answer =
    document.querySelector<HTMLDivElement>(
      '#worker-chatbot-answer'
    )

  buttons.forEach(
    (button) => {

      button.addEventListener(
        'click',
        () => {

          const key =
            button.dataset.question || ''

          const text =
            answers[key] ||
            'Please contact Sahkaar Seva Support / सहकार सेवा सहायता for more help.'

          if (answer) {

            answer.innerHTML = `
              <strong>
                ${button.querySelector('strong')?.textContent || ''}
              </strong>

              <p>
                ${text}
              </p>
            `

          }

          buttons.forEach(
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
}
