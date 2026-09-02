export function FinalBill(): string {
  return `
    <div class="bill-page">

      <!-- =========================
           SUCCESS HEADER
      ========================== -->

      <div class="bill-top">

        <div class="bill-check">
          ✓
        </div>

        <h1>
          Service Completed
        </h1>

        <p>
          Your service has been completed successfully.
        </p>

      </div>


      <!-- =========================
           BILL CARD
      ========================== -->

      <div class="bill-card">

        <div class="bill-brand">

          <strong>
            SAHKAAR
          </strong>

          <span>
            Service Invoice
          </span>

        </div>


        <!-- WORKER -->

        <div class="bill-worker">

          <div class="bill-worker-photo">
            RK
          </div>

          <div>

            <h3>
              Rajesh Kumar
            </h3>

            <p>
              Electrician
            </p>

            <span>
              ★ 4.8 • Verified Worker
            </span>

          </div>

        </div>


        <div class="bill-divider"></div>


        <!-- BOOKING DETAILS -->

        <div class="bill-details">

          <div>

            <span>
              Booking ID
            </span>

            <strong>
              #SK00124
            </strong>

          </div>


          <div>

            <span>
              Service Date
            </span>

            <strong>
              28 Aug 2026
            </strong>

          </div>


          <div>

            <span>
              Service Time
            </span>

            <strong>
              4:00 PM - 5:15 PM
            </strong>

          </div>

        </div>


        <div class="bill-divider"></div>


        <!-- PAYMENT SUMMARY -->

        <h3 class="bill-heading">
          Payment Summary
        </h3>


        <div class="bill-row">

          <span>
            Service Charge
          </span>

          <strong>
            ₹300
          </strong>

        </div>


        <div class="bill-row">

          <span>
            Platform Fee
          </span>

          <strong>
            ₹20
          </strong>

        </div>


        <div class="bill-row">

          <span>
            Taxes
          </span>

          <strong>
            ₹0
          </strong>

        </div>


        <div class="bill-divider"></div>


        <!-- TOTAL -->

        <div class="bill-total">

          <span>
            Total Amount
          </span>

          <strong>
            ₹320
          </strong>

        </div>


        <!-- PAYMENT PENDING -->

        <div class="payment-status pending">
          Payment Pending
        </div>

      </div>


      <!-- =========================
           PAYMENT ACTION
      ========================== -->

      <div class="bill-actions">

        <button
          class="pay-now-btn"
          id="pay-now"
          type="button"
        >
          Pay ₹320
        </button>


        <button
          class="rate-worker-btn"
          id="rate-worker"
          type="button"
        >
          Rate Worker
        </button>


        <button
          class="home-after-bill"
          id="bill-home"
          type="button"
        >
          Back to Home
        </button>

      </div>


      <p class="bill-note">
        Secure payment • Digital invoice generated
      </p>

    </div>
  `
}