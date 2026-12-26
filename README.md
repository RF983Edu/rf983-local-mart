# RF983 Local Mart

**Together We Grow!**  
Your Neighbourhood Marketplace.

A bilingual (English + Malayalam), customer-first local grocery marketplace concept connecting customers, neighbourhood shops and independent delivery partners.

## Current milestone: M01 — Foundation

The current GitHub Pages frontend is a **static demonstration preview**. It includes:

- Customer-first landing page and navigation
- English / Malayalam language toggle
- Sample grocery categories, shops and products
- Product search and shop filter
- Demonstration cart with multiple sample shops
- Shopkeeper and delivery partner portal entry points
- Responsive desktop and mobile layout

## Important preview limitations

- Sample shops, products, prices and stock are fictional demonstration data.
- The cart is local to the browser and does not create an order.
- No customer, shopkeeper or delivery-partner accounts are created.
- No personal data, payments, UPI, COD, live delivery requests or location tracking are processed.
- Portal buttons explain the planned workflows; they are not live registration forms.

Do not enter real customer or business information into this preview.

## Planned architecture

- Frontend: HTML, CSS and JavaScript hosted on GitHub Pages
- Backend: Supabase (PostgreSQL, Auth, Storage and Edge Functions)
- Roles: customer, shopkeeper, delivery partner and administrator
- Multi-shop checkout: one customer checkout creates a parent order with separate shop orders
- Languages: English and Malayalam
- Payment choices planned: COD and an appropriately approved UPI/payment-provider arrangement

Sensitive operations must be validated server-side. Never place Supabase service-role keys, passwords, payment secrets or private customer information in frontend code or this public repository.

## Local preview

Open `index.html` in a browser, or run a simple local static server from the repository root.

## GitHub Pages

After enabling Pages for the `main` branch (root folder), the expected site URL is:

`https://rf983edu.github.io/rf983-local-mart/`

The URL becomes available after Pages is configured and the deployment succeeds.

## Before a real-world pilot

The project is being developed by a minor. A parent/guardian and qualified professionals must be involved in business registration, seller and delivery agreements, payment-provider onboarding, food-business/e-commerce compliance, tax, privacy, consumer grievance handling and delivery-partner safety. Do not accept real orders until these matters and the backend security controls are ready.

---

RF983 Local Mart · **Together We Grow!**
