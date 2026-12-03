# ONEHUB Global — Marketplace MVP Starter

આ ZIPમાં ONEHUB Global માટે સુધારેલું Next.js + Supabase વેબ પ્રોજેક્ટ છે. આ હજુ launch-ready/fully audited e-commerce system નથી. Payment, cart checkout, shipping, returns, tax invoices, KYC, customer support અને security audit હજી બાકી છે.

## આ વર્ઝનમાં શું તૈયાર છે
- Responsive ONEHUB Global storefront
- Product search અને category filter
- Supabase Auth signup/signin
- Customer / Seller / Business Owner signup roles
- Seller product submission (admin approval માટે pending)
- Approved productsનું live display
- Admin account માટે pending product approval UI
- Database schema અને Row Level Security policies

## જરૂરી એકાઉન્ટ
- GitHub: https://github.com
- Supabase: https://supabase.com
- Vercel: https://vercel.com

## Supabase સેટઅપ
1. Supabaseમાં New Project બનાવો.
2. SQL Editor > New query ખોલો.
3. આ ZIPની `supabase/schema.sql` ફાઇલનો આખો કોડ paste કરીને Run કરો.
4. Project Settings > API Keysમાંથી Project URL અને Publishable key લો.
5. Auth > URL Configurationમાં તમારી Vercel website URL ઉમેરો (deploy થયા પછી).

## Vercel Environment Variables
Vercel Project > Settings > Environment Variablesમાં ઉમેરો:
- `NEXT_PUBLIC_SUPABASE_URL` = Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Supabase Publishable key

જૂના Supabase projectsમાં `anon` key નામ દેખાય તો તે public browser key છે. `service_role` અથવા Secret key ક્યારેય અહીં ન મૂકશો.

## Deploy
Vercelમાં GitHub Repository Import કરો, Framework Next.js રહેવા દો, Environment Variables ઉમેરો અને Deploy કરો.

## પ્રથમ Admin બનાવવો
1. તમારી વેબસાઇટ પર તમારા પોતાના emailથી સામાન્ય Customer account બનાવો.
2. Supabase SQL Editorમાં schema.sqlની છેલ્લી commented queryમાં તમારું email મૂકી query ચલાવો:
`update public.profiles p set role='admin' from auth.users u where p.id=u.id and u.email='YOUR_ADMIN_EMAIL';`
3. વેબસાઇટમાંથી sign out કરીને ફરી sign in કરો. Admin section દેખાશે.

## મહત્વપૂર્ણ મર્યાદાઓ
- Admin approval screen માત્ર pending products approve કરે છે; complete admin management suite નથી.
- હાલ checkout/payment/order creation UI જોડાયેલું નથી.
- Product images માટે હમણાં public image URL છે; secure image upload/storage આગળ ઉમેરવાનું છે.
- Live launch પહેલાં payment provider, shipping, tax, privacy policy, terms, refund policy, security review અને testing જરૂરી છે.
- Password, OTP, Supabase Secret/service_role key ક્યારેય ChatGPT અથવા અન્ય વ્યક્તિને ન આપશો.

## Build
Node.js 20+ પર:
`npm install`
`npm run build`
