export type CheckoutPlan = { id: string; name: string; amount: number; durationMonths: number }

// The server endpoint creates a Stripe Checkout Session with the live secret key.
// Never place STRIPE_SECRET_KEY in this client bundle. The webhook must verify
// checkout.session.completed and invoice.payment_failed before updating Firestore.
export async function startSubscriptionCheckout(plan: CheckoutPlan, ownerId: string) {
  const response = await fetch('/api/stripe/create-checkout-session', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ planId: plan.id, ownerId }),
  })
  if (!response.ok) throw new Error('Unable to start Stripe Checkout.')
  const { url } = await response.json() as { url: string }
  window.location.assign(url)
}
