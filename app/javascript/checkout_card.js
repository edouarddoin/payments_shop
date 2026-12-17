import { AdyenCheckout, Card} from '@adyen/adyen-web';
import '@adyen/adyen-web/styles/adyen.css';

// Starting the components flow. The initCard function is called from the view file (app/views/orders/pay_components.html.erb) when the page is loaded.

export async function initCardCheckout() {
  const card_container = document.querySelector("#card-container"); 
  if (!card_container) return;
  const Configuration = {
    session: {
      id: card_container.dataset.sessionId,      
      sessionData: card_container.dataset.sessionData
    },
    environment: 'test',
    amount: {
        value: Number(card_container.dataset.amount), // The amount value is in minor units. For example, for EUR 10.00, this value should be 1000.
        currency: 'EUR'
    },
    locale: 'en-US',
    countryCode: 'NL',
    showPayButton: true,
    clientKey: card_container.dataset.clientKey, // Public key used for client-side authentication: https://docs.adyen.com/development-resources/client-side-authentication
    onPaymentCompleted: (result, component) => {
      const orderId = card_container.dataset.orderId;
      window.location.href =`/orders/${orderId}/payment_result?sessionResult=${encodeURIComponent(result.sessionResult)}`;
      console.info("Payment completed:", result, component);
    },
    onPaymentFailed: (result, component) => {
        console.info("Payment failed:", result, component);
    },
    onError: (error, component) => {
        console.error("OnError is called:",error.name, error.message, error.stack, component);
    },
    beforeSubmit(data, component, actions, state){
        console.log('Before submit is called', state);
        console.info(data, component, actions);
        console.info("[Adyen] beforeSubmit entered");
        // Continue the Sessions flow.
        actions.resolve(data);
        console.info("[Adyen] beforeSubmit released");
    },
    onActionHandled: (data) => console.info("Action handled:", data),

  };

  const cardConfiguration = {
    hasHolderName: true,
    holderNameRequired: true,
  };
        
  console.log('Mounting Adyen component with shopper country and locale:', {
    countryCode: Configuration.countryCode,
    locale: Configuration.locale
  });

  const checkout = await AdyenCheckout(Configuration);
  new Card(checkout, cardConfiguration).mount('#card-container');
}