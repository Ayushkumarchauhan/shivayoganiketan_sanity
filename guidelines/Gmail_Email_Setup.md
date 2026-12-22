# info@shivayoganiketan.com and the website forms

Never share passwords or codes with anyone.

## How it works now

| Message to | Arrives in | Set at |
|---|---|---|
| info@ and support@ | bhupesh.yoga@gmail.com | Cloudflare → Email → Email Routing |
| Website forms | bhupesh.yoga@gmail.com, label **Website Forms** | Web3Forms, and a filter in Gmail |

**Change who gets info@:** Email Routing → add the new **destination address** → confirm it from the message Cloudflare sends → **Routing rules** → edit `info`.
Do not delete the mail records (MX, SPF, DKIM) in Cloudflare.

**Change who gets the forms:** <https://app.web3forms.com>, signed in with handlingforbhupesh@gmail.com → **Contact page form** → **Settings** → **Email Configuration** →
**Recipient Emails**. The free plan has one receiver and 250 forms a month. The Gmail filter looks for "Shiva Yoga Niketan website" in the subject; do not change
that text in `submitForm` (`SiteExtras.tsx`).

## Part 2 — Reply as info@ (still open; in Gmail, on a computer)

**A. Make an app password**

1. Open <https://myaccount.google.com/apppasswords> with bhupesh.yoga@gmail.com, type the name `info shivayoganiketan`, click **Create**.
2. Google shows 16 letters. Keep the window open. This is a password: do not send it to anyone.

**B. Add the address**

1. Gmail → **gear** → **See all settings** → **Accounts and Import** (or **Accounts**).
2. At **Send mail as**, click **Add another email address**.
3. Name: `Shiva Yoga Niketan`. Email address: `info@shivayoganiketan.com`. Leave **Treat as an alias** ticked. **Next step**.
4. Fill in:

   | Field | Value |
   |---|---|
   | SMTP server | `smtp.gmail.com` |
   | Port | `587` |
   | Username | bhupesh.yoga@gmail.com |
   | Password | the 16 letters, without spaces |
   | Connection | TLS |

5. **Add account**. Gmail sends a confirmation message to info@, which arrives in the same inbox. Click its link.
6. Still at **Send mail as**, choose **Reply from the same address the message was sent to**.

**C. Help your replies stay out of Spam**

Cloudflare → **DNS** → **Records** → the TXT record that begins with `v=spf1` (there may only be one) → **Edit**, so it reads:

```
v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all
```

Some receivers may show "via gmail.com". If several people answer this mail, a paid mailbox such as Google Workspace is the better choice.

*Send mail as* stays. Only *Gmailify* and *Check mail from other accounts (POP)* end in January 2027; this setup uses neither
(<https://support.google.com/mail/answer/17101213>, read 22 December 2026).

## If something goes wrong

| What you see | What to do |
|---|---|
| Nothing arrives | Email Routing: the Gmail address must say **Verified**, the rule **Active**. Check Spam. A test from the same Gmail may not show up; use another account. |
| "App passwords" page is not available | 2-Step Verification is off, or the account belongs to a company or school. |
| Gmail refuses the password | Use the 16 letters, not your normal password. Make a new one if the window was closed. |

Help pages: [Gmail, send from another address](https://support.google.com/mail/answer/22370) · [Google app passwords](https://support.google.com/accounts/answer/185833) ·
[Cloudflare Email Routing](https://developers.cloudflare.com/email-service/get-started/route-emails/)
