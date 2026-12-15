+++
title = "Profile"
linkText = "Profile"
+++

# Profile

The **Profile** page shows the signed-in user's account details and lets the access point owner manage sign-in methods and settings.

## Account details

The Profile page shows:

- name, username, and email address;
- the access point name;
- whether the account is active;
- the current plan and a link to [Billing](billing); and
- when the account was created.

To change the email address associated with an access point, contact [Support](support).

## Passkeys

A **passkey** is a sign-in credential stored by your device, browser, or password manager. It uses your device's screen lock, a security key, or a password manager instead of an emailed code.

Passkeys are managed by the access point owner. The owner is the user with the access point's registered email address.

### Add a passkey

1. Sign in to your access point and open **Profile**.
2. Select **Add a passkey**.
3. Follow the browser or device prompt. You may be asked to confirm with your screen lock, fingerprint, face, or security key. The browser or password manager shows the passkey under the access point name.
4. The passkey is added with a default name. Select **Rename** to give it a recognizable label, such as `Laptop`.

You can register more than one passkey, for example one for each device. Add a new passkey before you lose access to an old device.

### Sign in with a passkey

1. Open your access point URL.
2. Select **Sign in with a passkey**.
3. Choose the passkey in the browser prompt and confirm with your device.

The passkey button appears on the sign-in page after the owner has registered at least one passkey. Email sign-in remains available as a fallback.

### Manage passkeys

The Profile page lists each passkey with its type, when it was added, and when it was last used.

- Select **Rename** to change the label.
- Select **Remove** to delete the passkey.

bintoca emails the access point owner when a passkey is added or removed. If you receive a notification you did not expect, remove the passkey and review your [sessions](sessions).

### Requirements and limits

- Passkeys require a browser and device that support WebAuthn. Most modern browsers and operating systems do.
- User verification is required. The authenticator must confirm it is you with a screen lock, biometrics, PIN, or a security key PIN.
- Passkeys are scoped to `bintoca.com`. They do not work on workspace hostnames such as `*.bintoca.io`.
- If you lose access to all passkeys, sign in with an email code and add a new passkey.
- An access point owner can register up to 10 passkeys.

### If a passkey does not work

- Select **Email me a sign-in code** instead.
- Confirm you opened your access point URL, not a workspace URL.
- Confirm the passkey is still listed on this page. If it was removed, add it again.
- Try a browser or device where the passkey is available.
- Remove the passkey from this page and add it again.

## Settings

The Profile page includes settings that apply to your account at this access point.

### Email code length

The number of digits in the emailed sign-in code, from 6 to 12. The default is 6.

### Session duration

How long an access point sign-in lasts, from 1 minute to 30 days. The default is 8 hours. This setting applies to new access point sessions; workspace sessions have their own expiration. See [Sessions](sessions).

## Delete the access point

The Profile page contains the **Delete access point** button. See [Delete an access point](access-points#delete-an-access-point) for the steps and prerequisites.
