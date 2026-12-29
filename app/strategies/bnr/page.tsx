import { redirect } from 'next/navigation'

export default function LegacyBnRRedirectPage() {
  redirect('/strategies/order-flow')
}
