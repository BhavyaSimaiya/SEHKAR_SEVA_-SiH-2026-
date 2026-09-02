import logo from '../assets/image.png'

export function AvailableWorkers(service: string = 'Electrician'): string {

  const serviceData: Record<string, {
    icon: string
    workers: {
      name: string
      rating: string
      reviews: string
      distance: string
      price: string
      experience: string
    }[]
  }> = {

    Electrician: {
      icon: '⚡',
      workers: [
        {
          name: 'Rajesh Kumar',
          rating: '4.8',
          reviews: '124',
          distance: '1.2 km',
          price: '₹300',
          experience: '8 yrs'
        },
        {
          name: 'Amit Sharma',
          rating: '4.6',
          reviews: '89',
          distance: '2.4 km',
          price: '₹250',
          experience: '6 yrs'
        }
      ]
    },

    Plumber: {
      icon: '🔧',
      workers: [
        {
          name: 'Ramesh Kumar',
          rating: '4.8',
          reviews: '118',
          distance: '1.5 km',
          price: '₹350',
          experience: '9 yrs'
        },
        {
          name: 'Suresh Meena',
          rating: '4.6',
          reviews: '76',
          distance: '2.1 km',
          price: '₹300',
          experience: '7 yrs'
        }
      ]
    },

    Carpenter: {
      icon: '🪚',
      workers: [
        {
          name: 'Mohan Singh',
          rating: '4.9',
          reviews: '96',
          distance: '1.8 km',
          price: '₹400',
          experience: '10 yrs'
        },
        {
          name: 'Deepak Verma',
          rating: '4.7',
          reviews: '64',
          distance: '3.0 km',
          price: '₹350',
          experience: '7 yrs'
        }
      ]
    },

    Labour: {
      icon: '👷',
      workers: [
        {
          name: 'Ravi Kumar',
          rating: '4.7',
          reviews: '91',
          distance: '1.1 km',
          price: '₹500',
          experience: '5 yrs'
        },
        {
          name: 'Mohan Lal',
          rating: '4.5',
          reviews: '58',
          distance: '2.7 km',
          price: '₹450',
          experience: '6 yrs'
        }
      ]
    },

    'House Help': {
      icon: '🏠',
      workers: [
        {
          name: 'Sunita Devi',
          rating: '4.9',
          reviews: '143',
          distance: '1.3 km',
          price: '₹250',
          experience: '8 yrs'
        },
        {
          name: 'Pooja Sharma',
          rating: '4.7',
          reviews: '87',
          distance: '2.2 km',
          price: '₹220',
          experience: '5 yrs'
        }
      ]
    },

    Cleaner: {
      icon: '🧹',
      workers: [
        {
          name: 'Anil Kumar',
          rating: '4.8',
          reviews: '102',
          distance: '1.4 km',
          price: '₹250',
          experience: '6 yrs'
        },
        {
          name: 'Vikas Sharma',
          rating: '4.6',
          reviews: '73',
          distance: '2.8 km',
          price: '₹200',
          experience: '5 yrs'
        }
      ]
    },

    Painter: {
      icon: '🎨',
      workers: [
        {
          name: 'Vijay Singh',
          rating: '4.9',
          reviews: '156',
          distance: '1.7 km',
          price: '₹450',
          experience: '8 yrs'
        },
        {
          name: 'Manoj Verma',
          rating: '4.7',
          reviews: '102',
          distance: '2.5 km',
          price: '₹400',
          experience: '6 yrs'
        }
      ]
    },

    Driver: {
      icon: '🚗',
      workers: [
        {
          name: 'Arjun Sharma',
          rating: '4.8',
          reviews: '131',
          distance: '1.9 km',
          price: '₹500',
          experience: '9 yrs'
        },
        {
          name: 'Rahul Meena',
          rating: '4.6',
          reviews: '84',
          distance: '2.6 km',
          price: '₹450',
          experience: '7 yrs'
        }
      ]
    }

  }

  const currentService =
    serviceData[service] || serviceData['Electrician']


  return `
    <div class="workers-page">

      <!-- HEADER -->
      <header class="workers-header">

        <button
          class="back-btn"
          id="workers-back"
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
          ${currentService.icon}
        </span>

        <div>
          <h1>${service}</h1>
          <p>Available workers near you</p>
        </div>

      </section>


      <!-- AVAILABLE NEARBY -->
      <section class="worker-section">

        <div class="worker-section-title">

          <h2>Available Nearby</h2>

          <span class="worker-count">
            ${currentService.workers.length} found
          </span>

        </div>


        ${currentService.workers.map(worker => `

          <div class="worker-card">

            <div class="worker-top">

              <div class="worker-photo">
                👨‍🔧
              </div>

              <div class="worker-info">

                <div class="worker-name-row">

                  <h3>
                    ${worker.name}
                  </h3>

                  <span class="verified">
                    ✓
                  </span>

                </div>

                <p class="worker-skill">
                  ${currentService.icon} ${service}
                </p>

                <div class="worker-rating">
                  ⭐ ${worker.rating}

                  <span>
                    (${worker.reviews} reviews)
                  </span>
                </div>

              </div>

              <span class="available-dot">
                ● Online
              </span>

            </div>


            <div class="worker-details">

              <span>
                📍 ${worker.distance}
              </span>

              <span>
                ${worker.price} starting
              </span>

            </div>


            <button class="select-worker">
              Select Worker →
            </button>

          </div>

        `).join('')}

      </section>


      <!-- BOOK FOR LATER -->
      <section class="worker-section later-section">

        <div class="worker-section-title">

          <h2>
            Book for Later
          </h2>

          <span class="later-icon">
            📅
          </span>

        </div>


        ${currentService.workers.map(worker => `

          <div class="later-card">

            <div class="later-photo">
              👨‍🔧
            </div>

            <div class="later-info">

              <h3>
                ${worker.name}
              </h3>

              <p>
                ${currentService.icon}
                ${service} •
                ${worker.experience} experience
              </p>

              <div class="worker-rating">
                ⭐ ${worker.rating}

                <span>
                  (${worker.reviews} reviews)
                </span>
              </div>

            </div>

            <button class="later-select">
              Select
            </button>

          </div>

        `).join('')}

      </section>

    </div>
  `
}