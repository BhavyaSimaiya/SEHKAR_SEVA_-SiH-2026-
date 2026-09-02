import logo from '../assets/image.png'
export function CustomerDetails(): string {
  return `
    <div class="details-page">

      <div class="details-content">

        <div class="details-header">

  <div class="brand-logo">
    <img src="${logo}" alt="Sehkar Seva Logo">
  </div>

  <h1>Personal Details</h1>

  <p>Please enter your details</p>

</div>

        <div class="details-card">

          <form id="customer-details-form">

            <div class="input-group">
              <label for="customer-name">Name</label>

              <input
                type="text"
                id="customer-name"
                placeholder="Enter your full name"
              />
            </div>


            <div class="input-group">
              <label for="customer-contact">Contact</label>

              <input
                type="tel"
                id="customer-contact"
                placeholder="Enter your contact number"
                maxlength="10"
              />
            </div>


            <div class="input-group">
              <label for="customer-gender">Gender</label>

              <select id="customer-gender">
                <option value="">Select gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>


            <div class="input-group">
              <label for="customer-age">Age</label>

              <input
                type="number"
                id="customer-age"
                placeholder="Enter your age"
                min="1"
                max="120"
              />
            </div>


            <div class="address-section">

  <h3 class="address-title">Address</h3>

  <div class="input-group">
    <label for="flat-plot">Flat / Plot Number</label>

    <input
      type="text"
      id="flat-plot"
      placeholder="Enter flat / plot number"
    />
  </div>

  <div class="input-group">
    <label for="area-block">Area / Block</label>

    <input
      type="text"
      id="area-block"
      placeholder="Enter area / block"
    />
  </div>

  <div class="input-group">
    <label for="city">City</label>

    <input
      type="text"
      id="city"
      placeholder="Enter city"
    />
  </div>

  <div class="input-group">
    <label for="state">State</label>

    <input
      type="text"
      id="state"
      placeholder="Enter state"
    />
  </div>

  <div class="input-group">
    <label for="pincode">PIN Code</label>

    <input
      type="text"
      id="pincode"
      placeholder="Enter PIN code"
      maxlength="6"
    />
  </div>

</div>


            <button
              type="submit"
              class="primary-btn details-btn"
            >
              Continue
            </button>

          </form>

        </div>

      </div>

    </div>
  `;
}