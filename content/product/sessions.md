+++
title = "Sessions"
linkText = "Sessions"
+++

# Sessions

A session proves who is making a request and which permission groups apply. bintoca supports two kinds of session:

- **Browser** — a secure cookie used when you open a workspace in a browser.
- **Bearer token** — a token you send from a script or API client.

## Create a session

Start a browser session from **Home**:

1. Sign in to your access point and open **Home**.
2. Under **Create a session**, select the button for a permission group. Each group that has a start URL or a rule that allows `GET` appears here with the URL it will open.
3. The browser session opens in a new tab with the default 8-hour expiration.

Quick-start sessions always use the selected group and its start URL. Permission groups without a start URL or `GET` rule do not appear as quick-start buttons.

For a bearer token or custom settings:

1. Sign in to your access point and open **Home**.
2. Expand **Advanced session options**.
3. Choose **Browser** or **Bearer token**.
4. Optionally enter a session name, such as `deploy script`.
5. Select one or more permission groups.
6. For a browser session, choose a **Start URL** from the selected groups. The first available URL is selected automatically.
7. Set an expiration between 1 minute and 365 days.
8. Select **Create session**.

The default expiration is 8 hours. A browser session opens the selected start URL in a new tab. A bearer token is shown once, immediately after creation.

A session records the rules from the groups you select at creation time and the workspace path routes that apply to those rules. If you change a group's rules or a workspace route later, revoke the old session and create a new session to use the changes. Updating or deleting a route shows a dialog for revoking active sessions that still use that route.

## Browser sessions

A browser session sets a secure, HTTP-only cookie and opens the selected start URL in a new tab. Use a quick-start button on **Home** to open a workspace with one click, or expand **Advanced session options** to choose the permission groups, name, start URL, and expiration.

## Bearer tokens

A bearer token is shown once, immediately after creation. Copy it before leaving the page.

Send it in the `Authorization` header:

```bash
curl -H "Authorization: Bearer $BINTOCA_TOKEN" \
  https://myapp-yourname.bintoca.io/
```

If you lose a token, revoke it and create a new one. Treat a bearer token like a password.

## View and revoke sessions

The **Sessions** page lists active sessions with:

- the session type and, for external access, the access point it came from;
- the user;
- the start URL, if set;
- the session name;
- the last four characters of the token when available;
- when the session was created and when it expires.

Select **Revoke** to end a session immediately. Revoking a session does not delete files or permission groups.

## Expiration and limits

| Setting | Value |
|---|---|
| Minimum expiration | 1 minute |
| Maximum expiration | 365 days |
| Default expiration | 8 hours |
| Bearer token display | Once, at creation |

Session activity is rate limited. If a script receives `429 Too Many Requests`, retry after the delay indicated by the response.

## Security notes

- Sign out of shared computers and revoke browser sessions you no longer need.
- Give scripts the narrowest permission group that works.
- Use short expirations for temporary access.
- Revoke a token immediately if it is exposed.
- Do not put bearer tokens in URLs, logs, or client-side code.
