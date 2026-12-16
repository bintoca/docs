+++
title = "Passkeys and path routes"
date = "2026-12-15"
description = "Passkey sign-in and workspace path routing are now available"
tags = ["product", "passkeys", "routes"]
+++

## Passkeys

Passkeys are now implemented for faster, more secure sign-in. On many sites, passkeys can be confusing. I think that confusion stems from the complexity of having legacy methods like passwords mixed in the UX. By never having passwords at all, bintoca can have a much cleaner UX. 

## Workspace path routes

Workspaces can now proxy path prefixes to external URLs. Open a workspace's settings page to add, edit, or delete routes.

- **External URL** routes forward requests under a path to a fixed target, appending the remaining path and query string.
- **Easy proxy** routes forward using the easy-proxy address format, such as `/docs/https/example.com/443/page`, without a fixed target.
- External routes can include an optional bearer token.

## Looking ahead

Thinking about how to structure apps inside workspaces.