# Connect info@shivayoganiketan.com to your Gmail

Written 22 December 2026. Everything here is free. It takes about 20 minutes.

**Part 1 is done (22 December 2026).** info@ and support@ arrive in **bhupesh.yoga@gmail.com**. A test to info@ arrived.
Part 2, answering *as* info@, is still open: it needs an app password that only you may make.

You need: the Cloudflare login, and the login of the Gmail account that should get the messages. Never share the passwords or the
codes with anyone.

---

## Part 1 — Receive: info@ → your Gmail (in Cloudflare)

1. Open <https://dash.cloudflare.com> and click **shivayoganiketan.com**.
2. In the left menu open **Email**, then **Email Routing**. Click **Get started** / **Onboard domain** if it shows.
3. **Destination address:** type your Gmail address and save.
4. Open Gmail. Cloudflare has sent a message with a link. Click it to confirm. Look in Spam if it is not there.
5. Back in Cloudflare, open **Routing rules** → **Create address**:
   - Custom address: `info`
   - Action: **Send to an email**
   - Destination: your Gmail address
   - **Save**
6. Cloudflare offers to add the mail records (MX and one TXT record). Accept. **Do not delete any other record**: they run the website.
7. Test: from a *different* e-mail account, write to info@shivayoganiketan.com. It should reach your Gmail in a few minutes.
   A test from the same Gmail account may not show up, because Gmail hides copies of your own messages.

Old listings (Google, Facebook, Tripadvisor) still show **support@**. Repeat step 5 with `support`, so those messages arrive too.

---

## Part 2 — Reply as info@ (in Gmail, on a computer)

Cloudflare only forwards. To *send* as info@, Gmail needs a few settings.

**A. Make an app password**

1. Open <https://myaccount.google.com/security> and switch on **2-Step Verification**, if it is off.
2. Open <https://myaccount.google.com/apppasswords>, type the name `info shivayoganiketan`, click **Create**.
3. Google shows 16 letters. Keep the window open for the next step. This is a password: do not send it to anyone.

**B. Add the address**

1. In Gmail click the **gear** → **See all settings** → **Accounts and Import** (or **Accounts**).
2. At **Send mail as**, click **Add another email address**.
3. Name: `Shiva Yoga Niketan`. Email address: `info@shivayoganiketan.com`. Leave **Treat as an alias** ticked. **Next step**.
4. Fill in:

   | Field | Value |
   |---|---|
   | SMTP server | `smtp.gmail.com` |
   | Port | `587` |
   | Username | your full Gmail address |
   | Password | the 16 letters from A, without spaces |
   | Connection | TLS |

5. **Add account**. Gmail sends a confirmation message to info@, which arrives in your own inbox because of Part 1. Click its link.
6. Still at **Send mail as**, choose **Reply from the same address the message was sent to**.

**C. Help your replies stay out of Spam**

In Cloudflare → **DNS** → **Records**, find the TXT record that begins with `v=spf1`. **Edit** it (there may only be one) so it reads:

```
v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all
```

Limit of this free way: some receivers may show "via gmail.com" or be stricter with it. If you send a lot of mail, or several people
answer it, a real mailbox such as Google Workspace (paid) is the better choice.

---

## Part 3 — Keep it tidy (optional)

1. In Gmail's search box click the filter icon. At **To** type `info@shivayoganiketan.com`, then **Create filter**.
2. Tick **Apply the label** → new label `Website`, and **Never send it to Spam**. Click **Create filter**.

---

## The website's forms

All forms go to **bhupesh.yoga@gmail.com** since 22 December 2026 (before: handlingforbhupesh@gmail.com). Tested with the newsletter form.
Gmail gives them the label **Website Forms**, keeps them in the inbox and never sends them to Spam. The filter looks for
"Shiva Yoga Niketan website" in the subject, so do not change that text in `submitForm` (`SiteExtras.tsx`).

To change the receiver: sign in at <https://app.web3forms.com> with handlingforbhupesh@gmail.com → **Contact page form** → **Settings** →
**Email Configuration** → **Recipient Emails**. The free plan has one receiver and 250 forms a month. The website code stays the same.

---

## You may have read that Gmail is stopping this

Many articles from late 2026 say "Send mail as" ends in January 2027. **Google changed its mind.** Its help page, updated on
16 December 2026, says it stays, also for own domains. What does end in January 2027 is *Gmailify* and *Check mail from other
accounts (POP)*. This guide uses neither.

## If something goes wrong

| What you see | What to do |
|---|---|
| Nothing arrives | Cloudflare → Email Routing: the Gmail address must say **Verified**, and the rule must be **Active**. Check Spam. |
| "App passwords" page is not available | 2-Step Verification is off, or the account belongs to a company or school. |
| Gmail refuses the password | Use the 16 letters, not your normal password. Make a new one if it was closed. |
| The confirmation message for info@ does not arrive | Part 1 is not working yet. Finish its test first. |

## Sources (read on 22 December 2026)

- Cloudflare: <https://developers.cloudflare.com/email-service/get-started/route-emails/>
- Gmail, send from another address: <https://support.google.com/mail/answer/22370>
- Google, app passwords: <https://support.google.com/accounts/answer/185833>
- Google, what changes in January 2027: <https://support.google.com/mail/answer/17101213>

The button names were read in these help pages; Part 1 was carried out on 22 December 2026; Part 2 was not, so a label there may differ slightly.
