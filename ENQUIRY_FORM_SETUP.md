# Mercure Homes — Online enquiry delivery

The enquiry form sends an asynchronous POST to `/api/enquiry` and shows a success message **only if email delivery is accepted by the configured provider**. It no longer opens the visitor's email client.

## Required server environment variables

Set these on the deployed Next.js application's **server** (Hosting platform → Environment Variables), not in client-side code:

```env
RESEND_API_KEY=re_your_resend_api_key
ENQUIRY_FROM_EMAIL=Mercure Homes <enquiries@your-verified-domain.com>
ENQUIRY_TO_EMAIL=info@mercurehomes.com
```

1. Create a Resend account and verify a sender domain owned by Mercure Homes.
2. Generate an API key and add `RESEND_API_KEY` privately to hosting.
3. Set `ENQUIRY_FROM_EMAIL` to an address on the verified sending domain. The `Mercure Homes <...>` format is accepted; do not use an unverified domain.
4. Confirm the client inbox for `ENQUIRY_TO_EMAIL`, then redeploy/restart the Next.js server.
5. Test with an actual submission, confirm it appears in the inbox, and confirm errors and invalid inputs are displayed correctly.

Do not commit keys. `ENQUIRY_TO_EMAIL` defaults to `info@mercurehomes.com` if omitted.

If credentials are missing, the API returns **503** with a user-visible error; it never pretends an enquiry was submitted. If the provider rejects delivery, the API returns **502**. The form validates name, phone, email and project type on both client and server.

**Important:** The project must be hosted as a working Next.js server deployment to handle `/api/enquiry`; a static-only export cannot receive server-side form requests.
