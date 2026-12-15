+++
title = "Workspaces"
linkText = "Workspaces"
+++

# Workspaces

A workspace is a private web space that serves files from storage. You can build a site, host an application, or keep documents in it.

## Workspace URLs

Every workspace has its own hostname:

```
https://<workspace>-<access-point>.bintoca.io
```

For example, `myapp` under the access point `yourname` is:

```
https://myapp-yourname.bintoca.io
```

The workspace name:

- is 1 to 20 characters long;
- uses lowercase letters and digits only; and
- cannot contain spaces, hyphens, or other punctuation.

## Create a workspace

New access points start with a `main` workspace that is created during signup:

```
https://main-<access-point>.bintoca.io
```

To create another workspace:

1. Sign in to your access point.
2. Open **Workspaces**.
3. Enter a workspace name.
4. Select **Create workspace**.

Creating a workspace also:

- creates a permission group named `<workspace>-<access-point> - Full Access`;
- adds you as a member of that group; and
- grants that group full access to the workspace.

## Open a workspace

Open the workspace URL in your browser. If you do not have a session yet, bintoca redirects you to your access point to authorize the workspace.

1. Choose one or more permission groups.
2. Optionally give the session a name.
3. Select **Authorize**.

You can also start a session from **Home** inside the access point.

## Starter page

A new workspace has no stored files at `/`. Until you upload a file to `/`, the workspace serves a starter page with an upload form. You can replace the starter page like any other file.

The starter page is a convenience, not a template. It is not stored in your workspace and disappears once you upload your own file.

## Workspace settings

Open **Workspaces** and select **Settings** next to a workspace to manage its path routes and delete it. The heading shows the workspace hostname.

## Path routes

Path routes proxy a path prefix on the workspace to an external URL. Open a workspace's settings page and use **Path routes** to add, edit, or delete routes.

The Free plan allows 2 path routes per workspace and the Pro plan allows 10. When a workspace reaches its limit, **New route** is disabled and saving a new route is rejected. Existing routes can still be edited or deleted, and routes kept after a downgrade continue to work.

Each route has a path such as `/docs` and one of two types:

- **External URL** — requests under the path are proxied to a fixed absolute external URL. The remaining path after the route prefix and the original query string are appended to the target.
- **Easy proxy** — the route has no target URL. Requests use the easy-proxy format under the route path, for example `/docs/https/example.com/443/page`, and are proxied to that destination.

Route requests are authorized against the outer workspace path and method first. Routes support `GET`, `HEAD`, `POST`, `PUT`, `PATCH`, and `DELETE`.

Upstream HTML and other active content is served as `text/plain` so it cannot run in the workspace origin. Upstream `Set-Cookie` and hop-by-hop headers are stripped. External targets must use `http` or `https`, without credentials, query strings, fragments, or bintoca hosts.

### Bearer tokens

An external route can optionally send a secret bearer token to its target:

- Select **Add bearer token** or **Update bearer token** in the route dialog to enter a token.
- The token is stored encrypted and is sent upstream as `Authorization: Bearer …`.
- Route lists only show a **Bearer token** badge.
- Select **Clear bearer token** to remove it when saving the route.
- Easy-proxy routes cannot have a bearer token.

### Routes and sessions

Applicable routes are copied onto a session when the session is created. Route changes therefore apply to new sessions; existing sessions keep their route snapshot until they expire or are revoked.

When a route is updated or deleted, active sessions that were created with that route are checked. If any still use the old route, a dialog lists them and lets you **Keep sessions** or **Revoke all** of them.

## Delete a workspace

1. Open **Workspaces**.
2. Select **Settings** next to the workspace.
3. Select **Delete workspace**.
4. Type `DELETE` to confirm.

A workspace cannot be deleted while it has path routes, while a permission group rule refers to it, or while an active session includes a rule for it. Delete its routes first in workspace settings.

## Limits

| Limit | Value |
|---|---|
| Workspaces per access point | 2 on Free, 10 on Pro |
| Path routes per workspace | 2 on Free, 10 on Pro |
| Workspace name length | 1 to 20 characters |
| Workspace name characters | `a-z`, `0-9` |
| Access | Requires a session or bearer token |

See [Billing](billing) for plan details. For the HTTP methods and headers a workspace supports, see [Files and HTTP](files-and-http).
