import logo from '../assets/image.png'

export function WorkerAuth(): string {

  return `
    <div class="worker-registration">

      <!-- HEADER -->

      <header class="worker-header">

        <button
          class="worker-back-btn"
          id="worker-back"
        >
          ←
        </button>

        <img
          src="${logo}"
          alt="Sahkaar Seva Logo"
          class="worker-logo"
        />

        <select
          id="worker-language"
          class="worker-language"
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>

      </header>


      <!-- PROGRESS -->

      <div class="worker-progress">

        <div class="progress-step active">
          <span>1</span>
          <small id="progress-basic">
            Basic
          </small>
        </div>

        <div class="progress-line"></div>

        <div class="progress-step">
          <span>2</span>
          <small id="progress-id">
            Identity
          </small>
        </div>

        <div class="progress-line"></div>

        <div class="progress-step">
          <span>3</span>
          <small id="progress-work">
            Work
          </small>
        </div>

        <div class="progress-line"></div>

        <div class="progress-step">
          <span>4</span>
          <small id="progress-payment">
            Payment
          </small>
        </div>

      </div>


      <!-- TITLE -->

      <section class="worker-form-title">

        <div class="worker-title-icon">
          👷
        </div>

        <h1 id="worker-form-heading">
          Worker Registration
        </h1>

        <p id="worker-form-subtitle">
          Create your professional profile
        </p>

      </section>


      <!-- FORM -->

      <form
        id="worker-registration-form"
        class="worker-registration-form"
      >


        <!-- =================================
             STEP 1
        ================================= -->

        <div
          class="worker-step active"
          id="worker-step-1"
        >

          <h2 id="basic-heading">
            Basic Details
          </h2>


          <!-- PHOTO -->

          <div class="worker-photo-section">

            <div
              class="worker-photo-preview"
              id="worker-photo-preview"
            >
              👤
            </div>

            <label
              for="worker-photo"
              class="photo-upload-btn"
              id="photo-label"
            >
              📷 Add Photo
            </label>

            <input
              type="file"
              id="worker-photo"
              accept="image/*"
              hidden
            />

          </div>


          <!-- NAME -->

          <div class="input-group">

            <label for="worker-name">
              Full Name / पूरा नाम
            </label>

            <input
              type="text"
              id="worker-name"
              placeholder="Enter your full name"
              required
            />

          </div>


          <!-- PHONE -->

          <div class="input-group">

            <label for="worker-phone">
              Mobile Number / मोबाइल नंबर
            </label>

            <input
              type="tel"
              id="worker-phone"
              placeholder="Enter 10-digit mobile number"
              maxlength="10"
              required
            />

          </div>


          <!-- AGE -->

          <div class="input-group">

            <label for="worker-age">
              Age / उम्र
            </label>

            <input
              type="number"
              id="worker-age"
              placeholder="Enter your age"
              min="18"
              max="70"
              required
            />

          </div>


          <!-- GENDER -->

          <div class="input-group">

            <label for="worker-gender">
              Gender / लिंग
            </label>

            <select
              id="worker-gender"
              required
            >

              <option value="">
                Select Gender
              </option>

              <option value="male">
                Male / पुरुष
              </option>

              <option value="female">
                Female / महिला
              </option>

              <option value="other">
                Other / अन्य
              </option>

            </select>

          </div>


          <button
            type="button"
            class="worker-next-btn"
            id="worker-next-1"
          >
            Continue →
          </button>

        </div>


        <!-- =================================
             STEP 2
        ================================= -->

        <div
          class="worker-step"
          id="worker-step-2"
        >

          <h2 id="identity-heading">
            Identity Verification
          </h2>


          <div class="verification-info">

            🔒

            <span id="verification-info-text">
              Your identity information is securely verified.
            </span>

          </div>


          <!-- AADHAAR -->

          <div class="input-group">

            <label for="worker-aadhaar">
              Aadhaar Number / आधार नंबर
            </label>

            <div class="verification-row">

              <input
                type="text"
                id="worker-aadhaar"
                placeholder="XXXX XXXX XXXX"
                maxlength="12"
                required
              />

              <button
                type="button"
                class="verify-btn"
                id="verify-aadhaar"
              >
                Verify
              </button>

            </div>

            <p
              id="aadhaar-status"
              class="verification-status"
            ></p>

          </div>


          <!-- OTP -->

          <div
            class="input-group"
            id="worker-otp-group"
            style="display:none;"
          >

            <label for="worker-otp">
              OTP / ओटीपी
            </label>

            <input
              type="text"
              id="worker-otp"
              placeholder="Enter 6-digit OTP"
              maxlength="6"
            />

            <small>
              Demo OTP: 123456
            </small>

          </div>


          <div class="worker-step-buttons">

            <button
              type="button"
              class="worker-secondary-btn"
              id="worker-prev-2"
            >
              ← Back
            </button>

            <button
              type="button"
              class="worker-next-btn"
              id="worker-next-2"
            >
              Continue →
            </button>

          </div>

        </div>


        <!-- =================================
             STEP 3
        ================================= -->

        <div
          class="worker-step"
          id="worker-step-3"
        >

          <h2 id="work-heading">
            Professional Details
          </h2>


          <!-- SKILLS -->

          <div class="input-group">

            <label for="worker-skill">
              Skillset / कौशल
            </label>

            <select
              id="worker-skill"
              required
            >

              <option value="">
                Select your primary skill
              </option>

              <option value="Electrician">
                ⚡ Electrician / इलेक्ट्रीशियन
              </option>

              <option value="Plumber">
                🔧 Plumber / प्लंबर
              </option>

              <option value="Carpenter">
                🪚 Carpenter / बढ़ई
              </option>

              <option value="Labour">
                👷 Labour / मजदूर
              </option>

              <option value="House Help">
                🏠 House Help / घरेलू सहायक
              </option>

              <option value="Cleaner">
                🧹 Cleaner / सफाई कर्मचारी
              </option>

              <option value="Painter">
                🎨 Painter / पेंटर
              </option>

              <option value="Driver">
                🚗 Driver / ड्राइवर
              </option>

            </select>

          </div>


          <!-- EXPERIENCE -->

          <div class="input-group">

            <label for="worker-experience">
              Experience / अनुभव
            </label>

            <select
              id="worker-experience"
              required
            >

              <option value="">
                Select experience
              </option>

              <option value="0-1">
                Less than 1 year / 1 साल से कम
              </option>

              <option value="1-3">
                1–3 years / 1–3 साल
              </option>

              <option value="3-5">
                3–5 years / 3–5 साल
              </option>

              <option value="5-10">
                5–10 years / 5–10 साल
              </option>

              <option value="10+">
                10+ years / 10+ साल
              </option>

            </select>

          </div>


          <!-- ABOUT -->

          <div class="input-group">

            <label for="worker-about">
              About Your Work / अपने काम के बारे में
            </label>

            <textarea
              id="worker-about"
              placeholder="Tell customers briefly about your experience..."
              rows="4"
            ></textarea>

          </div>


          <!-- ADDRESS -->

          <h3 class="sub-heading">
            Address / पता
          </h3>


          <div class="input-group">

            <label for="worker-address">
              Address / पूरा पता
            </label>

            <textarea
              id="worker-address"
              placeholder="House no., street, area"
              rows="3"
              required
            ></textarea>

          </div>


          <div class="two-column">

            <div class="input-group">

              <label for="worker-city">
                City / शहर
              </label>

              <input
                type="text"
                id="worker-city"
                placeholder="City"
                required
              />

            </div>


            <div class="input-group">

              <label for="worker-pincode">
                PIN Code / पिन कोड
              </label>

              <input
                type="text"
                id="worker-pincode"
                placeholder="PIN"
                maxlength="6"
                required
              />

            </div>

          </div>


          <div class="worker-step-buttons">

            <button
              type="button"
              class="worker-secondary-btn"
              id="worker-prev-3"
            >
              ← Back
            </button>

            <button
              type="button"
              class="worker-next-btn"
              id="worker-next-3"
            >
              Continue →
            </button>

          </div>

        </div>


        <!-- =================================
             STEP 4
        ================================= -->

        <div
          class="worker-step"
          id="worker-step-4"
        >

          <h2 id="payment-heading">
            Payment Details
          </h2>


          <div class="payment-info">

            💰

            <span>
              Your earnings will be transferred to this account.
            </span>

          </div>


          <!-- ACCOUNT NAME -->

          <div class="input-group">

            <label for="worker-account-name">
              Account Holder Name
              / खाताधारक का नाम
            </label>

            <input
              type="text"
              id="worker-account-name"
              placeholder="Enter account holder name"
              required
            />

          </div>


          <!-- ACCOUNT NUMBER -->

          <div class="input-group">

            <label for="worker-account-number">
              Bank Account Number
              / बैंक खाता नंबर
            </label>

            <input
              type="text"
              id="worker-account-number"
              placeholder="Enter account number"
              required
            />

          </div>


          <!-- IFSC -->

          <div class="input-group">

            <label for="worker-ifsc">
              IFSC Code / IFSC कोड
            </label>

            <input
              type="text"
              id="worker-ifsc"
              placeholder="Enter IFSC code"
              required
            />

          </div>


          <!-- TERMS -->

          <label class="worker-terms">

            <input
              type="checkbox"
              id="worker-terms"
              required
            />

            <span>
              I confirm that the information provided is correct.
              <br>
              मैं पुष्टि करता/करती हूँ कि दी गई जानकारी सही है।
            </span>

          </label>


          <div class="worker-step-buttons">

            <button
              type="button"
              class="worker-secondary-btn"
              id="worker-prev-4"
            >
              ← Back
            </button>

            <button
              type="submit"
              class="worker-submit-btn"
            >
              ✓ Complete Registration
            </button>

          </div>

        </div>


      </form>


      <div class="worker-security-note">

        🔒 Secure registration • Your information is protected

      </div>

    </div>
  `
}