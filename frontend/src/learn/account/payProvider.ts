// Which payment company serves the checkout (Paystack or Polar): the server
// says so with the public plan catalog. Used only to word the pages rightly
// (ways to pay, receipt, tax); the payment itself is decided on the server.
import { useEffect, useState } from 'react';
import { fetchPublicBillingCatalog, type PayProvider } from './billingApi';

export function usePayProvider(): PayProvider {
  const [provider, setProvider] = useState<PayProvider>('paystack');
  useEffect(() => {
    let on = true;
    fetchPublicBillingCatalog(false).then(res => { if (on && res) setProvider(res.provider); });
    return () => { on = false; };
  }, []);
  return provider;
}
