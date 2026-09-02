export function Payment(): string {
  return `
    <div class="payment-page">

      <header class="payment-header">

        <button
          id="payment-back"
          class="payment-back"
          type="button"
        >
          ←
        </button>

        <h2>Payment</h2>

        <div></div>

      </header>


      <section class="payment-summary">

        <p>Total Amount</p>

        <h1>₹320</h1>

        <span>
          Booking #SK00124
        </span>

      </section>


      <section class="payment-section">

        <h3>
          Select Payment Method
        </h3>


        <button
          class="payment-method selected"
          data-method="upi"
          type="button"
        >

          <div class="payment-method-icon">
            UPI
          </div>

          <div class="payment-method-info">

            <strong>
              UPI
            </strong>

            <span>
              Google Pay, PhonePe, Paytm
            </span>

          </div>

          <span class="payment-radio">
            ●
          </span>

        </button>


        <button
          class="payment-method"
          data-method="card"
          type="button"
        >

          <div class="payment-method-icon">
            CARD
          </div>

          <div class="payment-method-info">

            <strong>
              Debit / Credit Card
            </strong>

            <span>
              Visa, Mastercard, RuPay
            </span>

          </div>

          <span class="payment-radio">
            ○
          </span>

        </button>


        <button
          class="payment-method"
          data-method="cash"
          type="button"
        >

          <div class="payment-method-icon">
            CASH
          </div>

          <div class="payment-method-info">

            <strong>
              Cash After Service
            </strong>

            <span>
              Pay directly to the worker
            </span>

          </div>

          <span class="payment-radio">
            ○
          </span>

        </button>

      </section>


      <section class="payment-breakdown">

        <div>
          <span>Service Charge</span>
          <strong>₹300</strong>
        </div>

        <div>
          <span>Platform Fee</span>
          <strong>₹20</strong>
        </div>

        <div class="payment-total-row">
          <span>Total</span>
          <strong>₹320</strong>
        </div>

      </section>


      <button
        id="make-payment"
        class="make-payment-btn"
        type="button"
      >
        Pay ₹320
      </button>


      <p class="payment-security">
        Secure & encrypted payment
      </p>

    </div>
  `
}