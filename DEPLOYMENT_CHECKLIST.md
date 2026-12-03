# ONEHUB Global — Go-live checklist

## Before public launch
- [ ] Confirm business name and trademark availability in India.
- [ ] Publish privacy policy, terms, seller policy, refund/return policy and contact details.
- [ ] Implement Supabase Auth (email/phone verification).
- [ ] Implement server-side role checks and admin provisioning.
- [ ] Implement seller onboarding and business verification.
- [ ] Implement product image storage and moderation.
- [ ] Implement cart and server-calculated order totals.
- [ ] Integrate an India-supported payment provider; never store card details.
- [ ] Add shipping, cancellation, refunds, taxes and invoices.
- [ ] Add abuse reporting, customer support and audit logs.
- [ ] Test RLS policies with customer, seller, business owner and admin accounts.
- [ ] Security review, backups, monitoring and error logging.
- [ ] Test mobile responsiveness and accessibility.
- [ ] Deploy website and connect a custom domain.
- [ ] Only then package and submit Android app to Google Play Console.

## Do not do
- Do not publish a demo as a live shopping marketplace.
- Do not collect real payments until checkout, refund and support flows are tested.
- Do not share Supabase service_role keys or admin passwords.
