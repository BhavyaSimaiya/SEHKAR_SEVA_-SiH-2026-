import './style.css'

import { Welcome } from './pages/welcome'
import { CustomerAuth } from './pages/CustomerAuth'
import { CustomerDetails } from './pages/CustomerDetails'
import { CustomerHome, setupCustomerChatbot } from './pages/CustomerHome'
import { AvailableWorkers } from './pages/AvailableWorker'
import { BookingDetails } from './pages/BookingDetails'
import { BookingTracking } from './pages/BookingTracking'
import { FinalBill } from './pages/FinalBill'
import { CustomerProfile } from './pages/CustomerProfile'
import { CustomerNotifications } from './pages/CustomerNotifications'
import { WorkerAuth } from './pages/WorkerAuth'
import { WorkerHome, setupWorkerChatbot } from './pages/WorkerHome'
import { Payment } from './pages/Payement'
import { Rating } from './pages/Rating'


const app =
  document.querySelector<HTMLDivElement>('#app')!


// ===============================
// OPEN WELCOME
// ===============================

function openWelcome() {

  app.innerHTML = Welcome()

  setupWelcome()

}


// ===============================
// WELCOME PAGE SETUP
// ===============================

function setupWelcome() {

  const languageSelect =
    document.querySelector<HTMLSelectElement>(
      '#language'
    )


  languageSelect?.addEventListener(
    'change',
    () => {

      const language =
        languageSelect.value


      if (language === 'hi') {

        document.querySelector('#tagline')!.textContent =
          'भरोसेमंद सहायता। आपके पास।'

        document.querySelector('#language-label')!.textContent =
          'भाषा चुनें'

        document.querySelector('#role-title')!.textContent =
          'आप कौन हैं?'

        document.querySelector('#customer-title')!.textContent =
          'ग्राहक'

        document.querySelector('#customer-description')!.textContent =
          'सेवा बुक करें'

        document.querySelector('#worker-title')!.textContent =
          'कामगार'

        document.querySelector('#worker-description')!.textContent =
          'काम खोजें'

      } else {

        document.querySelector('#tagline')!.textContent =
          'Trusted help. Near you.'

        document.querySelector('#language-label')!.textContent =
          'Select Language'

        document.querySelector('#role-title')!.textContent =
          'Who are you?'

        document.querySelector('#customer-title')!.textContent =
          'Customer'

        document.querySelector('#customer-description')!.textContent =
          'Book services'

        document.querySelector('#worker-title')!.textContent =
          'Worker'

        document.querySelector('#worker-description')!.textContent =
          'Find service jobs'

      }

    }
  )


  // CUSTOMER

  const customerButton =
    document.querySelector<HTMLButtonElement>(
      '#customer-btn'
    )


  customerButton?.addEventListener(
    'click',
    () => {

      openCustomerAuth()

    }
  )


  // WORKER

  const workerButton =
    document.querySelector<HTMLButtonElement>(
      '#worker-btn'
    )


  workerButton?.addEventListener(
    'click',
    () => {

      openWorkerAuth()

    }
  )

}


// ===============================
// WORKER HOME
// ===============================

function openWorkerHome() {

  app.innerHTML =
    WorkerHome()

  setupWorkerChatbot()


  const statusButton =
    document.querySelector<HTMLButtonElement>(
      '#worker-status-toggle'
    )

  const statusText =
    document.querySelector<HTMLSpanElement>(
      '#worker-status-text'
    )


  statusButton?.addEventListener(
    'click',
    () => {

      const isOnline =
        statusButton.classList.contains('online')


      if (isOnline) {

        statusButton.classList.remove('online')
        statusButton.classList.add('offline')

        if (statusText) {
          statusText.textContent = 'Offline'
        }

      } else {

        statusButton.classList.remove('offline')
        statusButton.classList.add('online')

        if (statusText) {
          statusText.textContent = 'Online'
        }

      }

    }
  )


  // NOTIFICATIONS

  const notificationButton =
    document.querySelector<HTMLButtonElement>(
      '#worker-notification-btn'
    )


  notificationButton?.addEventListener(
    'click',
    () => {

      alert(
        'Notifications\n\n' +
        '🔔 2 new service requests\n' +
        '💰 Payment of ₹450 received\n' +
        '⭐ You received a 5-star rating'
      )

    }
  )


  // PROFILE

  const profileButton =
    document.querySelector<HTMLButtonElement>(
      '#worker-profile-btn'
    )


  profileButton?.addEventListener(
    'click',
    () => {

      alert(
        'Worker Profile\n\n' +
        'Rajesh Kumar\n' +
        '⚡ Electrician\n' +
        '⭐ 4.8 Rating\n' +
        '🛠️ 8 Years Experience'
      )

    }
  )


  // SERVICE REQUESTS

  const requestButtons =
    document.querySelectorAll<HTMLButtonElement>(
      '.worker-primary-action'
    )


  requestButtons.forEach(
    (button) => {

      button.addEventListener(
        'click',
        () => {

          alert(
            'Service Request\n\n' +
            'Customer request details will appear here.\n\n' +
            'Estimated earning: ₹350–₹500'
          )

        }
      )

    }
  )


  // TRACK ACTIVE JOB

  const trackButton =
    document.querySelector<HTMLButtonElement>(
      '#worker-track-job'
    )


  trackButton?.addEventListener(
    'click',
    () => {

      alert(
        'Job Tracking\n\n' +
        '📍 Customer location: 2.4 km away\n' +
        '🚗 Estimated arrival: 12 minutes'
      )

    }
  )


  // QUICK ACTIONS

  document
    .querySelector<HTMLButtonElement>(
      '#worker-jobs-btn'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'My Jobs\n\n' +
          '8 completed jobs\n' +
          '1 active job\n' +
          '2 new requests'
        )

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-earnings-btn'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'Earnings\n\n' +
          'Today: ₹1,250\n' +
          'This week: ₹6,840\n' +
          'Pending: ₹850'
        )

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-schedule-btn'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'Availability\n\n' +
          'Today: 9:00 AM – 7:00 PM\n' +
          'Status: Available'
        )

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-help-btn'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'Sahkaar Seva Support\n\n' +
          'Customer support is available to help you.'
        )

      }
    )


  // BOTTOM NAVIGATION

  document
    .querySelector<HTMLButtonElement>(
      '#worker-jobs-nav'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'Jobs\n\n' +
          'Your jobs and service requests will appear here.'
        )

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-earnings-nav'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'Earnings\n\n' +
          'Total earnings this week: ₹6,840'
        )

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-profile-nav'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'Profile\n\n' +
          'Rajesh Kumar\n' +
          '⚡ Electrician\n' +
          '⭐ 4.8'
        )

      }
    )


  // AVAILABILITY

  document
    .querySelector<HTMLButtonElement>(
      '#edit-availability'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'Availability\n\n' +
          'You are currently available from 9:00 AM to 7:00 PM.'
        )

      }
    )


  // EARNINGS

  document
    .querySelector<HTMLButtonElement>(
      '#view-all-earnings'
    )
    ?.addEventListener(
      'click',
      () => {

        alert(
          'Recent Earnings\n\n' +
          'Today: ₹1,250\n' +
          'Yesterday: ₹850\n' +
          'This Week: ₹6,840'
        )

      }
    )

}


// ===============================
// WORKER AUTH
// ===============================

function openWorkerAuth() {

  app.innerHTML =
    WorkerAuth()


  const backButton =
    document.querySelector<HTMLButtonElement>(
      '#worker-back'
    )


  backButton?.addEventListener(
    'click',
    () => {

      openWelcome()

    }
  )


  const form =
    document.querySelector<HTMLFormElement>(
      '#worker-registration-form'
    )


  const steps =
    document.querySelectorAll<HTMLElement>(
      '.worker-step'
    )


  const progressSteps =
    document.querySelectorAll<HTMLElement>(
      '.progress-step'
    )


  let cs = 0


  function showStep(index: number) {

    cs = index


    steps.forEach(
      (step, stepIndex) => {

        step.classList.toggle(
          'active',
          stepIndex === index
        )

      }
    )


    progressSteps.forEach(
      (step, stepIndex) => {

        step.classList.toggle(
          'active',
          stepIndex <= index
        )

      }
    )

  }


  document
    .querySelector<HTMLButtonElement>(
      '#worker-next-1'
    )
    ?.addEventListener(
      'click',
      () => {

        const name =
          document.querySelector<HTMLInputElement>(
            '#worker-name'
          )?.value.trim()

        const phone =
          document.querySelector<HTMLInputElement>(
            '#worker-phone'
          )?.value.trim()

        const age =
          document.querySelector<HTMLInputElement>(
            '#worker-age'
          )?.value

        const gender =
          document.querySelector<HTMLSelectElement>(
            '#worker-gender'
          )?.value


        if (
          !name ||
          !phone ||
          !age ||
          !gender
        ) {

          alert(
            'Please complete all basic details.'
          )

          return

        }


        showStep(1)

      }
    )


  // AADHAAR VERIFY

  const verifyAadhaar =
    document.querySelector<HTMLButtonElement>(
      '#verify-aadhaar'
    )


  verifyAadhaar?.addEventListener(
    'click',
    () => {

      const aadhaar =
        document.querySelector<HTMLInputElement>(
          '#worker-aadhaar'
        )


      const status =
        document.querySelector<HTMLParagraphElement>(
          '#aadhaar-status'
        )


      const otpGroup =
        document.querySelector<HTMLDivElement>(
          '#worker-otp-group'
        )


      if (
        !aadhaar?.value ||
        aadhaar.value.length !== 12
      ) {

        if (status) {

          status.textContent =
            'Please enter a valid 12-digit Aadhaar number.'

        }

        return

      }


      if (status) {

        status.textContent =
          '✓ Aadhaar verification OTP sent.'

      }


      if (otpGroup) {

        otpGroup.style.display =
          'block'

      }

    }
  )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-next-2'
    )
    ?.addEventListener(
      'click',
      () => {

        const aadhaar =
          document.querySelector<HTMLInputElement>(
            '#worker-aadhaar'
          )?.value


        const otp =
          document.querySelector<HTMLInputElement>(
            '#worker-otp'
          )?.value


        if (
          !aadhaar ||
          aadhaar.length !== 12
        ) {

          alert(
            'Please verify your Aadhaar first.'
          )

          return

        }


        if (
          !otp ||
          otp.length !== 6
        ) {

          alert(
            'Please enter the 6-digit OTP.'
          )

          return

        }


        if (otp !== '123456') {

          alert(
            'For this demo, please use OTP 123456.'
          )

          return

        }


        const status =
          document.querySelector<HTMLParagraphElement>(
            '#aadhaar-status'
          )


        if (status) {

          status.textContent =
            '✓ Aadhaar verified successfully.'

        }


        showStep(2)

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-prev-2'
    )
    ?.addEventListener(
      'click',
      () => {

        showStep(0)

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-next-3'
    )
    ?.addEventListener(
      'click',
      () => {

        const skill =
          document.querySelector<HTMLSelectElement>(
            '#worker-skill'
          )?.value

        const experience =
          document.querySelector<HTMLSelectElement>(
            '#worker-experience'
          )?.value

        const address =
          document.querySelector<HTMLTextAreaElement>(
            '#worker-address'
          )?.value.trim()

        const city =
          document.querySelector<HTMLInputElement>(
            '#worker-city'
          )?.value.trim()

        const pincode =
          document.querySelector<HTMLInputElement>(
            '#worker-pincode'
          )?.value.trim()


        if (
          !skill ||
          !experience ||
          !address ||
          !city ||
          !pincode
        ) {

          alert(
            'Please complete your professional details.'
          )

          return

        }


        showStep(3)

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-prev-3'
    )
    ?.addEventListener(
      'click',
      () => {

        showStep(1)

      }
    )


  document
    .querySelector<HTMLButtonElement>(
      '#worker-prev-4'
    )
    ?.addEventListener(
      'click',
      () => {

        showStep(2)

      }
    )


  // PHOTO PREVIEW

  const photoInput =
    document.querySelector<HTMLInputElement>(
      '#worker-photo'
    )


  const photoPreview =
    document.querySelector<HTMLDivElement>(
      '#worker-photo-preview'
    )


  photoInput?.addEventListener(
    'change',
    () => {

      const file =
        photoInput.files?.[0]


      if (!file || !photoPreview) {

        return

      }


      const reader =
        new FileReader()


      reader.onload =
        () => {

          photoPreview.innerHTML = `
            <img
              src="${reader.result}"
              alt="Worker photo"
            />
          `

        }


      reader.readAsDataURL(file)

    }
  )


  // LANGUAGE

  const workerLanguage =
    document.querySelector<HTMLSelectElement>(
      '#worker-language'
    )


  workerLanguage?.addEventListener(
    'change',
    () => {

      const isHindi =
        workerLanguage.value === 'hi'


      const heading =
        document.querySelector<HTMLHeadingElement>(
          '#worker-form-heading'
        )


      const subtitle =
        document.querySelector<HTMLParagraphElement>(
          '#worker-form-subtitle'
        )


      const basicHeading =
        document.querySelector<HTMLHeadingElement>(
          '#basic-heading'
        )


      const identityHeading =
        document.querySelector<HTMLHeadingElement>(
          '#identity-heading'
        )


      const workHeading =
        document.querySelector<HTMLHeadingElement>(
          '#work-heading'
        )


      const paymentHeading =
        document.querySelector<HTMLHeadingElement>(
          '#payment-heading'
        )


      if (isHindi) {

        if (heading)
          heading.textContent =
            'कामगार पंजीकरण'

        if (subtitle)
          subtitle.textContent =
            'अपनी पेशेवर प्रोफ़ाइल बनाएं'

        if (basicHeading)
          basicHeading.textContent =
            'व्यक्तिगत जानकारी'

        if (identityHeading)
          identityHeading.textContent =
            'पहचान सत्यापन'

        if (workHeading)
          workHeading.textContent =
            'व्यावसायिक जानकारी'

        if (paymentHeading)
          paymentHeading.textContent =
            'भुगतान विवरण'

      } else {

        if (heading)
          heading.textContent =
            'Worker Registration'

        if (subtitle)
          subtitle.textContent =
            'Create your professional profile'

        if (basicHeading)
          basicHeading.textContent =
            'Basic Details'

        if (identityHeading)
          identityHeading.textContent =
            'Identity Verification'

        if (workHeading)
          workHeading.textContent =
            'Professional Details'

        if (paymentHeading)
          paymentHeading.textContent =
            'Payment Details'

      }

    }
  )
// ===============================
// FINAL SUBMIT
// ===============================

const completeRegistrationButton =
  document.querySelector<HTMLButtonElement>(
    '.worker-submit-btn'
  )

completeRegistrationButton?.addEventListener(
  'click',
  async (event) => {

    event.preventDefault()

    const terms =
      document.querySelector<HTMLInputElement>(
        '#worker-terms'
      )

    if (!terms?.checked) {

      alert(
        'Please confirm that your information is correct.'
      )

      return

    }


    const accountName =
      document.querySelector<HTMLInputElement>(
        '#worker-account-name'
      )?.value.trim()

    const accountNumber =
      document.querySelector<HTMLInputElement>(
        '#worker-account-number'
      )?.value.trim()

    const ifsc =
      document.querySelector<HTMLInputElement>(
        '#worker-ifsc'
      )?.value.trim()


    if (
      !accountName ||
      !accountNumber ||
      !ifsc
    ) {

      alert(
        'Please complete all payment details.'
      )

      return

    }


    // GET WORKER DETAILS

    const name =
      document.querySelector<HTMLInputElement>(
        '#worker-name'
      )?.value.trim()

    const phone =
      document.querySelector<HTMLInputElement>(
        '#worker-phone'
      )?.value.trim()

    const age =
      document.querySelector<HTMLInputElement>(
        '#worker-age'
      )?.value

    const gender =
      document.querySelector<HTMLSelectElement>(
        '#worker-gender'
      )?.value

    const skill =
      document.querySelector<HTMLSelectElement>(
        '#worker-skill'
      )?.value

    const experience =
      document.querySelector<HTMLSelectElement>(
        '#worker-experience'
      )?.value

    const address =
      document.querySelector<HTMLTextAreaElement>(
        '#worker-address'
      )?.value.trim()

    const city =
      document.querySelector<HTMLInputElement>(
        '#worker-city'
      )?.value.trim()

    const pincode =
      document.querySelector<HTMLInputElement>(
        '#worker-pincode'
      )?.value.trim()

    const language =
      document.querySelector<HTMLSelectElement>(
        '#worker-language'
      )?.value


    try {

      const response =
        await fetch(
          'http://localhost:5000/api/workers/register',
          {
            method: 'POST',

            headers: {
              'Content-Type': 'application/json'
            },

            body: JSON.stringify({
              name,
              phone,
              age,
              gender,
              skill,
              experience,
              address,
              city,
              pincode,
              language
            })
          }
        )


      const data =
        await response.json()


      if (!response.ok) {

        alert(
          data.message ||
          'Worker registration failed.'
        )

        return

      }


      alert(
        'Worker registration completed successfully!'
      )


      openWorkerHome()


    } catch (error) {

      console.error(error)

      alert(
        'Cannot connect to the server. Please make sure the backend is running.'
      )

    }

  }
)

}


// ===============================
// WORKER DATA
// ===============================

const workerData:
  Record<string, any[]> = {

  Electrician: [

    {
      id: 'W001',
      name: 'Rajesh Kumar',
      service: 'Electrician',
      rating: 4.8,
      reviews: 124,
      experience: 8,
      distance: '1.2 km',
      startingPrice: 300,
      verified: true
    },

    {
      id: 'W002',
      name: 'Amit Sharma',
      service: 'Electrician',
      rating: 4.6,
      reviews: 89,
      experience: 6,
      distance: '2.4 km',
      startingPrice: 250,
      verified: true
    }

  ],

  Plumber: [

    {
      id: 'W003',
      name: 'Ramesh Kumar',
      service: 'Plumber',
      rating: 4.8,
      reviews: 118,
      experience: 9,
      distance: '1.5 km',
      startingPrice: 350,
      verified: true
    },

    {
      id: 'W004',
      name: 'Suresh Meena',
      service: 'Plumber',
      rating: 4.6,
      reviews: 76,
      experience: 7,
      distance: '2.1 km',
      startingPrice: 300,
      verified: true
    }

  ],

  Carpenter: [

    {
      id: 'W005',
      name: 'Mohan Singh',
      service: 'Carpenter',
      rating: 4.9,
      reviews: 96,
      experience: 10,
      distance: '1.8 km',
      startingPrice: 400,
      verified: true
    },

    {
      id: 'W006',
      name: 'Deepak Verma',
      service: 'Carpenter',
      rating: 4.7,
      reviews: 64,
      experience: 7,
      distance: '3.0 km',
      startingPrice: 350,
      verified: true
    }

  ],

  Labour: [

    {
      id: 'W007',
      name: 'Ravi Kumar',
      service: 'Labour',
      rating: 4.7,
      reviews: 91,
      experience: 5,
      distance: '1.1 km',
      startingPrice: 500,
      verified: true
    },

    {
      id: 'W008',
      name: 'Mohan Lal',
      service: 'Labour',
      rating: 4.5,
      reviews: 58,
      experience: 6,
      distance: '2.7 km',
      startingPrice: 450,
      verified: true
    }

  ],

  'House Help': [

    {
      id: 'W009',
      name: 'Sunita Devi',
      service: 'House Help',
      rating: 4.9,
      reviews: 143,
      experience: 8,
      distance: '1.3 km',
      startingPrice: 250,
      verified: true
    },

    {
      id: 'W010',
      name: 'Pooja Sharma',
      service: 'House Help',
      rating: 4.7,
      reviews: 87,
      experience: 5,
      distance: '2.2 km',
      startingPrice: 220,
      verified: true
    }

  ],

  Cleaner: [

    {
      id: 'W011',
      name: 'Anil Kumar',
      service: 'Cleaner',
      rating: 4.8,
      reviews: 102,
      experience: 6,
      distance: '1.4 km',
      startingPrice: 250,
      verified: true
    },

    {
      id: 'W012',
      name: 'Vikas Sharma',
      service: 'Cleaner',
      rating: 4.6,
      reviews: 73,
      experience: 5,
      distance: '2.8 km',
      startingPrice: 200,
      verified: true
    }

  ],

  Painter: [

    {
      id: 'W013',
      name: 'Vijay Singh',
      service: 'Painter',
      rating: 4.9,
      reviews: 156,
      experience: 8,
      distance: '1.7 km',
      startingPrice: 450,
      verified: true
    },

    {
      id: 'W014',
      name: 'Manoj Verma',
      service: 'Painter',
      rating: 4.7,
      reviews: 102,
      experience: 6,
      distance: '2.5 km',
      startingPrice: 400,
      verified: true
    }

  ],

  Driver: [

    {
      id: 'W015',
      name: 'Arjun Sharma',
      service: 'Driver',
      rating: 4.8,
      reviews: 131,
      experience: 9,
      distance: '1.9 km',
      startingPrice: 500,
      verified: true
    }

  ]

}




// ===============================
// OPEN RATING
// ===============================

function openRating() {

  app.innerHTML =
    Rating()


  // STAR RATING

  const stars =
    document.querySelectorAll<HTMLButtonElement>(
      '.rating-star-btn'
    )


  const ratingLabel =
    document.querySelector<HTMLParagraphElement>(
      '#rating-label'
    )


  let selectedRating = 0


  const ratingText: Record<number, string> = {
    1: 'Very Poor',
    2: 'Poor',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent'
  }


  stars.forEach(
    (star) => {

      star.addEventListener(
        'click',
        () => {

          selectedRating =
            Number(
              star.dataset.rating
            )


          stars.forEach(
            (item) => {

              const itemRating =
                Number(
                  item.dataset.rating
                )


              item.classList.toggle(
                'selected',
                itemRating <= selectedRating
              )

            }
          )


          if (ratingLabel) {

            ratingLabel.textContent =
              ratingText[selectedRating]

          }

        }
      )

    }
  )


  // QUICK FEEDBACK TAGS

  const feedbackTags =
    document.querySelectorAll<HTMLButtonElement>(
      '.feedback-tag'
    )


  feedbackTags.forEach(
    (tag) => {

      tag.addEventListener(
        'click',
        () => {

          tag.classList.toggle(
            'selected'
          )

        }
      )

    }
  )


  // SUBMIT FEEDBACK

  const submitButton =
    document.querySelector<HTMLButtonElement>(
      '#submit-rating'
    )


  submitButton?.addEventListener(
    'click',
    () => {

      if (selectedRating === 0) {

        alert(
          'Please select a rating first.'
        )

        return

      }


      alert(
        'Thank you! Your feedback has been submitted successfully.'
      )


      openCustomerHome()

    }
  )


  // SKIP

  const skipButton =
    document.querySelector<HTMLButtonElement>(
      '#skip-rating'
    )


  skipButton?.addEventListener(
    'click',
    () => {

      openCustomerHome()

    }
  )


  // BACK

  const backButton =
    document.querySelector<HTMLButtonElement>(
      '#rating-back'
    )


  backButton?.addEventListener(
    'click',
    () => {

      openCustomerHome()

    }
  )

}

// ===============================
// OPEN PAYMENT
// ===============================

function openPayment() {

  app.innerHTML =
    Payment()


  // PAYMENT METHODS

  const paymentMethods =
    document.querySelectorAll<HTMLButtonElement>(
      '.payment-method'
    )


  const payButton =
    document.querySelector<HTMLButtonElement>(
      '#make-payment'
    )


  paymentMethods.forEach(
    (method) => {

      method.addEventListener(
        'click',
        () => {

          paymentMethods.forEach(
            (item) => {

              item.classList.remove(
                'selected'
              )

              const radio =
                item.querySelector(
                  '.payment-radio'
                )

              if (radio) {
                radio.textContent = '○'
              }

            }
          )


          method.classList.add(
            'selected'
          )


          const radio =
            method.querySelector(
              '.payment-radio'
            )


          if (radio) {
            radio.textContent = '●'
          }


          const selectedMethod =
            method.dataset.method


          if (payButton) {

            if (
              selectedMethod === 'cash'
            ) {

              payButton.textContent =
                'Confirm Cash Payment'

            } else {

              payButton.textContent =
                'Pay ₹320'

            }

          }

        }
      )

    }
  )


  // MAKE PAYMENT

  payButton?.addEventListener(
    'click',
    () => {

      const selected =
        document.querySelector<HTMLButtonElement>(
          '.payment-method.selected'
        )


      const method =
        selected?.dataset.method


      if (!method) {

        alert(
          'Please select a payment method.'
        )

        return

      }


      if (method === 'cash') {

        alert(
          'Cash payment confirmed successfully!'
        )

      } else {

        alert(
          'Payment successful!'
        )

      }


      // Payment success screen

      app.innerHTML = `
        <div class="payment-success-page">

          <div class="payment-success-icon">
            ✓
          </div>

          <h1>
            Payment Successful
          </h1>

          <p>
            Your payment of ₹320 has been processed successfully.
          </p>

          <div class="payment-success-card">

            <div>
              <span>Booking ID</span>
              <strong>#SK00124</strong>
            </div>

            <div>
              <span>Worker</span>
              <strong>Rajesh Kumar</strong>
            </div>

            <div>
              <span>Amount Paid</span>
              <strong>₹320</strong>
            </div>

            <div>
              <span>Payment Method</span>
              <strong>
                ${
                  method === 'cash'
                    ? 'Cash'
                    : method === 'upi'
                      ? 'UPI'
                      : 'Debit / Credit Card'
                }
              </strong>
            </div>

          </div>

          <button
            id="payment-home"
            class="payment-home-btn"
            type="button"
          >
            Continue
          </button>

        </div>
      `


      const homeButton =
        document.querySelector<HTMLButtonElement>(
          '#payment-home'
        )


      homeButton?.addEventListener(
        'click',
        () => {

          openRating()

        }
      )

    }
  )


  // BACK

  const backButton =
    document.querySelector<HTMLButtonElement>(
      '#payment-back'
    )


  backButton?.addEventListener(
    'click',
    () => {

      app.innerHTML =
        FinalBill()

      setupFinalBill()

    }
  )

}


// ===============================
// FINAL BILL SETUP
// ===============================

function setupFinalBill() {

  // PAY NOW

  const payButton =
    document.querySelector<HTMLButtonElement>(
      '#pay-now'
    )


  payButton?.addEventListener(
    'click',
    () => {

      openPayment()

    }
  )


  // BACK HOME

  const homeButton =
    document.querySelector<HTMLButtonElement>(
      '#bill-home'
    )


  homeButton?.addEventListener(
    'click',
    () => {

      openCustomerHome()

    }
  )


  // RATE WORKER

  const rateButton =
    document.querySelector<HTMLButtonElement>(
      '#rate-worker'
    )


  rateButton?.addEventListener(
    'click',
    () => {

      openRating()

    }
  )

}


// ===============================
// OPEN BOOKING DETAILS
// ===============================

function openBookingDetails(
  worker: any,
  service: string
) {

  app.innerHTML =
    BookingDetails(worker)


  const confirmButton =
    document.querySelector<HTMLButtonElement>(
      '#confirm-booking'
    )


  confirmButton?.addEventListener(
    'click',
    () => {

      app.innerHTML =
        BookingTracking(worker)


      const completeButton =
        document.querySelector<HTMLButtonElement>(
          '#complete-service'
        )


      completeButton?.addEventListener(
        'click',
        () => {

          app.innerHTML =
            FinalBill()

          setupFinalBill()

        }
      )


      const trackingBack =
        document.querySelector<HTMLButtonElement>(
          '#tracking-back'
        )


      trackingBack?.addEventListener(
        'click',
        () => {

          openBookingDetails(
            worker,
            service
          )

        }
      )

    }
  )


  const bookingBack =
    document.querySelector<HTMLButtonElement>(
      '#booking-back'
    )


  bookingBack?.addEventListener(
    'click',
    () => {

      openAvailableWorkers(service)

    }
  )


  const issueSelect =
    document.querySelector<HTMLSelectElement>(
      '#service-issue'
    )


  const otherField =
    document.querySelector<HTMLDivElement>(
      '#other-issue-field'
    )


  issueSelect?.addEventListener(
    'change',
    () => {

      if (
        issueSelect.value === 'other'
      ) {

        otherField?.classList.remove(
          'hidden-field'
        )

      } else {

        otherField?.classList.add(
          'hidden-field'
        )

      }

    }
  )

}


// ===============================
// OPEN AVAILABLE WORKERS
// ===============================

function openAvailableWorkers(
  service: string
) {

  app.innerHTML =
    AvailableWorkers(service)


  const backButton =
    document.querySelector<HTMLButtonElement>(
      '#workers-back'
    )


  backButton?.addEventListener(
    'click',
    () => {

      openCustomerHome()

    }
  )


  // GET REAL WORKERS FROM DATABASE

  fetch(
    `http://localhost:5000/api/workers?service=${encodeURIComponent(service)}`
  )
    .then(
      async (response) => {

        if (!response.ok) {
          throw new Error('Failed to fetch workers')
        }

        return response.json()

      }
    )
    .then(
      (workers) => {

        console.log(
          'Workers from database:',
          workers
        )

        const workerCards =
          document.querySelectorAll(
            '.worker-card'
          )

        const laterCards =
          document.querySelectorAll(
            '.later-card'
          )


        // Remove MOCK workers

        workerCards.forEach(
          (card) => card.remove()
        )

        laterCards.forEach(
          (card) => card.remove()
        )


        const workerSection =
          document.querySelector(
            '.worker-section'
          )


        if (!workerSection) {
          return
        }


        // NO WORKERS
        // NO WORKERS
if (workers.length === 0) {

  workerSection.innerHTML = `

    <div class="no-workers-card">

      <div class="no-workers-icon">
        👷
      </div>

      <h3>
        No workers available yet
      </h3>

      <p>
        We don't have any registered ${service}
        workers in your area yet.
      </p>

      <div class="no-workers-info">
        <span>🔔</span>
        <span>
          New workers will appear here as soon as they register.
        </span>
      </div>

      <button
        type="button"
        class="no-workers-back"
        id="no-workers-back"
      >
        ← Browse Other Services
      </button>

    </div>

  `


  document
    .querySelector<HTMLButtonElement>(
      '#no-workers-back'
    )
    ?.addEventListener(
      'click',
      () => {

        openCustomerHome()

      }
    )

  return
}


        // SHOW DATABASE WORKERS

        workers.forEach(
          (worker: any) => {

            const card =
              document.createElement('div')

            card.className =
              'worker-card'


            card.innerHTML = `

              <div class="worker-top">

                <div class="worker-photo">
                  👨‍🔧
                </div>

                <div class="worker-info">

                  <div class="worker-name-row">

                    <h3>
                      ${worker.name}
                    </h3>

                    ${
                      worker.verified
                        ? '<span class="verified">✓</span>'
                        : ''
                    }

                  </div>

                  <p class="worker-skill">
                    🛠️ ${worker.skill}
                  </p>

                  <div class="worker-rating">
                    ⭐ New Worker

                    <span>
                      (No reviews yet)
                    </span>
                  </div>

                </div>

                <span class="available-dot">
                  ● Available
                </span>

              </div>


              <div class="worker-details">

                <span>
                  📍 ${worker.city}
                </span>

                <span>
                  ${worker.experience} experience
                </span>

              </div>


              <button
                class="select-worker"
                type="button"
              >
                Select Worker →
              </button>

            `


            workerSection.appendChild(
              card
            )


            card
              .querySelector<HTMLButtonElement>(
                '.select-worker'
              )
              ?.addEventListener(
                'click',
                () => {

                  openBookingDetails(
                    worker,
                    service
                  )

                }
              )

          }
        )

      }
    )
    .catch(
      (error) => {

        console.error(
          'Error loading workers:',
          error
        )

        alert(
          'Unable to load workers. Please make sure the backend is running.'
        )

      }
    )

}

// ===============================
// CUSTOMER PROFILE
// ===============================

function openCustomerProfile() {

  app.insertAdjacentHTML(
    'beforeend',
    CustomerProfile()
  )


  const closeButton =
    document.querySelector<HTMLButtonElement>(
      '#profile-close'
    )


  closeButton?.addEventListener(
    'click',
    () => {

      document
        .querySelector('#profile-overlay')
        ?.remove()

    }
  )


  const profileOverlay =
    document.querySelector<HTMLDivElement>(
      '#profile-overlay'
    )


  profileOverlay?.addEventListener(
    'click',
    (event) => {

      if (
        event.target === profileOverlay
      ) {

        profileOverlay.remove()

      }

    }
  )


  const logoutButton =
    document.querySelector<HTMLButtonElement>(
      '#logout-btn'
    )


  logoutButton?.addEventListener(
    'click',
    () => {

      openWelcome()

    }
  )


  const optionButtons =
    document.querySelectorAll<HTMLButtonElement>(
      '.profile-option'
    )


  optionButtons.forEach(
    (button) => {

      button.addEventListener(
        'click',
        () => {

          const option =
            button.id


          if (
            option === 'contact-help'
          ) {

            alert(
              'Sahkaar Support\n\nCall: 1800-XXX-XXXX\n\nOur support team is available to help you.'
            )

          }

          else if (
            option === 'my-bookings'
          ) {

            alert(
              'My Bookings\n\nYour recent bookings will appear here.'
            )

          }

          else if (
            option === 'saved-addresses'
          ) {

            alert(
              'Saved Addresses\n\nYour saved service addresses will appear here.'
            )

          }

          else if (
            option === 'payment-methods'
          ) {

            alert(
              'Payment Methods\n\nUPI\nNet Banking\nPay After Service'
            )

          }

          else if (
            option === 'edit-profile'
          ) {

            alert(
              'Edit Profile\n\nYour personal details can be updated here.'
            )

          }

          else if (
            option === 'settings'
          ) {

            alert(
              'Settings\n\nLanguage\nNotifications\nPrivacy'
            )

          }

        }
      )

    }
  )

}


// ===============================
// CUSTOMER NOTIFICATIONS
// ===============================

function openCustomerNotifications() {

  app.insertAdjacentHTML(
    'beforeend',
    CustomerNotifications()
  )


  const closeButton =
    document.querySelector<HTMLButtonElement>(
      '#notification-close'
    )


  closeButton?.addEventListener(
    'click',
    () => {

      document
        .querySelector('#notification-overlay')
        ?.remove()

    }
  )


  const notificationOverlay =
    document.querySelector<HTMLDivElement>(
      '#notification-overlay'
    )


  notificationOverlay?.addEventListener(
    'click',
    (event) => {

      if (
        event.target === notificationOverlay
      ) {

        notificationOverlay.remove()

      }

    }
  )


  const clearButton =
    document.querySelector<HTMLButtonElement>(
      '#clear-notifications'
    )


  clearButton?.addEventListener(
    'click',
    () => {

      document
        .querySelectorAll(
          '.notification-item.unread'
        )
        .forEach(
          (item) => {

            item.classList.remove(
              'unread'
            )

          }
        )

    }
  )

}


// ===============================
// CUSTOMER HOME
// ===============================

function openCustomerHome() {

  app.innerHTML =
    CustomerHome()


  const serviceButtons =
    document.querySelectorAll<HTMLButtonElement>(
      '.service-card'
    )


  serviceButtons.forEach(
    (button) => {

      button.addEventListener(
        'click',
        () => {

          const service =
            button
              .querySelector(
                'span:last-child'
              )
              ?.textContent
              ?.trim()
              || 'Electrician'


          openAvailableWorkers(
            service
          )

        }
      )

    }
  )


  const profileButton =
    document.querySelector<HTMLButtonElement>(
      '#profile-btn'
    )


  profileButton?.addEventListener(
    'click',
    () => {

      openCustomerProfile()

    }
  )


  const notificationButton =
    document.querySelector<HTMLButtonElement>(
      '#notification-btn'
    )


    notificationButton?.addEventListener(
    'click',
    () => {

      openCustomerNotifications()

    }
  )


  // ===============================
  // EMERGENCY SOS
  // ===============================

  const sosButton =
    document.querySelector<HTMLButtonElement>(
      '#sos-btn'
    )


  sosButton?.addEventListener(
    'click',
    () => {

      if (
        document.querySelector(
          '#emergency-overlay'
        )
      ) {

        return

      }


      const popup =
        document.createElement('div')


      popup.id =
        'emergency-overlay'

      popup.className =
        'emergency-overlay'


      popup.innerHTML = `

        <div class="emergency-popup">

          <div class="emergency-popup-header">

            <div>

              <span class="emergency-label">
                EMERGENCY SERVICE
              </span>

              <h2>
                Need urgent help?
              </h2>

              <p>
                Get a nearby verified worker quickly.
              </p>

            </div>


            <button
              id="close-emergency"
              class="emergency-close"
              type="button"
            >
              ×
            </button>

          </div>


          <div class="emergency-options">

            <button
              class="emergency-option"
              data-service="Electrician"
              type="button"
            >
              <strong>
                Electrical Emergency
              </strong>

              <span>
                Power, wiring or electrical issue
              </span>
            </button>


            <button
              class="emergency-option"
              data-service="Plumber"
              type="button"
            >
              <strong>
                Plumbing Emergency
              </strong>

              <span>
                Water leakage or pipe issue
              </span>
            </button>


            <button
              class="emergency-option"
              data-service="Carpenter"
              type="button"
            >
              <strong>
                Carpentry Emergency
              </strong>

              <span>
                Door, lock or furniture issue
              </span>
            </button>


            <button
              class="emergency-option"
              data-service="Cleaner"
              type="button"
            >
              <strong>
                Urgent Cleaning
              </strong>

              <span>
                Immediate household cleaning help
              </span>
            </button>


            <button
              class="emergency-option"
              data-service="Other Emergency"
              type="button"
            >
              <strong>
                Other Emergency
              </strong>

              <span>
                Other urgent household problem
              </span>
            </button>

          </div>


          <div class="emergency-location">

            <div>

              <strong>
                Service Location
              </strong>

              <p>
                Current location • Ready for matching
              </p>

            </div>

            <span class="location-ready">
              READY
            </span>

          </div>


          <button
            id="confirm-emergency"
            class="confirm-emergency"
            type="button"
            disabled
          >
            Select emergency type
          </button>


          <p class="emergency-note">
            Only verified nearby workers will be matched.
          </p>

        </div>

      `


      document.body.appendChild(
        popup
      )


      let selectedService =
        ''


      const options =
        popup.querySelectorAll<HTMLButtonElement>(
          '.emergency-option'
        )


      const confirmButton =
        popup.querySelector<HTMLButtonElement>(
          '#confirm-emergency'
        )


      options.forEach(
        (option) => {

          option.addEventListener(
            'click',
            () => {

              options.forEach(
                (item) => {

                  item.classList.remove(
                    'selected'
                  )

                }
              )


              option.classList.add(
                'selected'
              )


              selectedService =
                option.dataset.service || ''


              if (confirmButton) {

                confirmButton.disabled =
                  false

                confirmButton.textContent =
                  `Find Nearby ${selectedService}`

              }

            }
          )

        }
      )


      popup
        .querySelector<HTMLButtonElement>(
          '#close-emergency'
        )
        ?.addEventListener(
          'click',
          () => {

            popup.remove()

          }
        )


      popup.addEventListener(
        'click',
        (event) => {

          if (
            event.target === popup
          ) {

            popup.remove()

          }

        }
      )


      confirmButton?.addEventListener(
        'click',
        () => {

          if (!selectedService) {
            return
          }


          popup.remove()


          alert(
            `${selectedService} requested successfully!\n\n` +
            'Finding the nearest verified worker...'
          )


          if (
            workerData[selectedService]
          ) {

            openAvailableWorkers(
              selectedService
            )

          } else {

            openAvailableWorkers(
              'Electrician'
            )

          }

        }
      )

    }
  )

}
// ===============================
// CUSTOMER AUTH
// ===============================

function openCustomerAuth() {

  app.innerHTML =
    CustomerAuth()


  const signupTab =
    document.querySelector<HTMLButtonElement>(
      '#signup-tab'
    )


  const loginTab =
    document.querySelector<HTMLButtonElement>(
      '#login-tab'
    )


  const authForm =
    document.querySelector<HTMLFormElement>(
      '#auth-form'
    )


  // SIGN UP

  signupTab?.addEventListener(
    'click',
    () => {

      signupTab.classList.add(
        'active'
      )

      loginTab?.classList.remove(
        'active'
      )


      if (authForm) {

        authForm.innerHTML = `

          <div class="input-group">

            <label for="name">
              Name
            </label>

            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              required
            />

          </div>


          <div class="input-group">

            <label for="email">
              Email
            </label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />

          </div>


          <div class="input-group">

            <label for="phone">
              Phone Number
            </label>

            <input
              type="tel"
              id="phone"
              placeholder="Enter your phone number"
              maxlength="10"
              required
            />

          </div>


          <button
            type="submit"
            class="primary-btn"
          >
            Continue
          </button>

        `

      }

    }
  )


  // LOGIN

  loginTab?.addEventListener(
    'click',
    () => {

      loginTab.classList.add(
        'active'
      )

      signupTab?.classList.remove(
        'active'
      )


      if (authForm) {

        authForm.innerHTML = `

          <div class="input-group">

            <label for="phone">
              Phone Number
            </label>

            <input
              type="tel"
              id="phone"
              placeholder="Enter your phone number"
              maxlength="10"
              required
            />

          </div>


          <div class="input-group">

            <label for="email">
              Email
            </label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />

          </div>


          <button
            type="submit"
            class="primary-btn"
          >
            Continue
          </button>

        `

      }

    }
  )


  // SUBMIT

  authForm?.addEventListener(
    'submit',
    (event) => {

      event.preventDefault()


      if (
        signupTab?.classList.contains(
          'active'
        )
      ) {

        app.innerHTML =
          CustomerDetails()


        const detailsForm =
          document.querySelector<HTMLFormElement>(
            '#customer-details-form'
          )


        detailsForm?.addEventListener(
          'submit',
          (event) => {

            event.preventDefault()

            openCustomerHome()

          }
        )

      }

      else {

        openCustomerHome()

      }

    }
  )

}


// ===============================
// START APP
// ===============================

openWelcome()