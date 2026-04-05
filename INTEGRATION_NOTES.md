# Integration Notes

## APIs Used
Base URL: `https://api.gameball.co/api/v4.0/integrations`

**POST /customers**
Used to create a customer during signup, and to update the customer profile when the profile is edited.

**GET /customers/{customerId}/details**
Used to fetch the full customer record after login/register as the app needs to get the customer's saved information back from Gameball.

**POST /events**
Used to send events like `profile_completed` and `write_review`.

**GET /customers/{customerId}/balance**
Used to get the customer's points balance and show the points on the profile page, in the cart to know how many points can be redeemed.

**GET /customers/{customerId}/tier-progress**
Used to get VIP tier progress. Used to show current tier, next tier, and progress bar.

**GET /configurations/tiers**
Used to get tier definitions/config and to know names/icons of tiers like Bronze, Silver, Gold, etc.

**POST /transactions/hold**
Used to hold points before checkout is finalized because if the user starts checkout, we do not want those points to be double-used.

**DELETE /transactions/hold/{holdReferenceId}**
Used to release held points if the user goes back.

**POST /orders/cashback**
Used to preview how many points the order would earn.

**POST /orders**
Used to place the order in Gameball and trigger rewards/redemption handling.

---

## Assumptions Made

- No database was required and browser localStorage (Redux) was enough for cart, session, and temporary order state.
- Gameball would act as the main external loyalty system, so customer loyalty data, points, tiers, events, and order rewards were sent there instead of being stored locally.
- Using the customer email as the customerID was acceptable for this demo.
- Authentication did not need to be production-grade, so login was simplified and no real password was implemented. A mock password `"admin"` was used.
- Product catalog and displayed reviews could be implemented as dummy data.
- Review images did not need actual file upload/storage, so only metadata indicating whether the review had an image was sent.
- The backend's main role was to protect the Gameball secret key and proxy requests from the frontend.

---

## Things to Be Done Differently in a Production Integration

- Add a real database for customers, orders, reviews, cart state, and product data instead of relying on static files and localStorage.
- Implement proper authentication and authorization.
- Avoid using email as the long-term primary customer ID and use an internal permanent customer ID instead.
- Integrate a real payment provider and only confirm the Gameball order flow after verified payment success.
- Add error detecting to prevent duplicate rewards or duplicate order submissions.
- Store order and redemption transaction references in the database so refunds are reliable.
- Add better validation and error handling on both frontend and backend.
- Add automated tests for signup, profile completion, review events, point redemption, and order placement flows.
