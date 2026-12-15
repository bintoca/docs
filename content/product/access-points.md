+++
title = "Access points"
linkText = "Access points"
+++

# Access points

An access point is your account on bintoca. It owns your workspaces, permission groups, shared access settings, and sessions.

## Name and URL

Access point names:

- are 5 to 20 characters long;
- use lowercase letters and digits only; and
- cannot contain spaces, hyphens, or other punctuation.

Your access point URL is:

```
https://bintoca.com/access/<access-point>
```

The name also appears in every workspace hostname:

```
https://<workspace>-<access-point>.bintoca.io
```

Choose the name carefully. It is part of the address you share with other people.

## Create an access point

1. Open [bintoca.com/signup](https://bintoca.com/signup).
2. Enter the access point name and your email address.
3. Select **Send verification code**.
4. Enter the 6-digit code from the email.
5. Select **Verify email**.

Signup also creates your first workspace, `main`, and a permission group for it. The workspace is available at:

```
https://main-<access-point>.bintoca.io
```

The group is named `main-<access-point> - Full Access`.

If the name or email is already in use, signup reports the problem instead of creating the access point.

## Sign in

1. Open your access point URL.
2. Sign in with one of these methods:
   - Select **Email me a sign-in code**, then enter the code sent to the registered email address.
   - Select **Sign in with a passkey**, then confirm with your device's screen lock, security key, or password manager.

The email code is single-use and expires. Use **Resend code** if it does not arrive.

Passkeys are optional. To add one, see [Passkeys](profile#passkeys). If you have not registered a passkey, use the email code.

If you do not know your access point URL, open [bintoca.com/login](https://bintoca.com/login), enter your email address, and select **Email me my access link**. The email lists the access points registered with that address.

There is no password to manage. Anyone with access to the registered email address can request a sign-in code, so protect that mailbox.

## Navigate the access point

After signing in, the sidebar contains:

- **Home** — create your first workspace or start a session.
- **Workspaces** — create workspaces and open workspace settings to manage path routes or delete a workspace. See [Workspaces](workspaces).
- **Permissions** — create permission groups and rules. See [Permissions](permissions).
- **Shared Access** — share your workspaces with another access point. See [Shared access](shared-access).
- **Sessions** — view and revoke browser sessions and bearer tokens. See [Sessions](sessions).
- **Profile** — view your details, manage passkeys and settings, and delete the access point. See [Profile](profile).
- **Billing** — view your plan and manage your subscription. See [Billing](billing).
- **Support** — send a message to the bintoca team. See [Support](support).

Use **Sign out** at the bottom of the sidebar when you are finished, especially on a shared computer.

## Delete an access point

Deleting an access point permanently removes the account and its settings. It cannot be undone.

1. Delete every workspace first. The **Delete access point** button stays disabled while the access point owns a workspace. See [Delete a workspace](workspaces#delete-a-workspace).
2. Open [Profile](profile).
3. Select **Delete access point**.
4. Type `DELETE` and confirm.
