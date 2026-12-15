+++
title = "Files and HTTP"
linkText = "Files and HTTP"
+++

# Files and HTTP

A workspace serves files from storage over HTTPS. You can read files with a browser or manage them from scripts with HTTP requests.

## Requests and permissions

Every request needs a session cookie or bearer token, and the session's permission groups must allow the request URL and method.

The workspace URL is:

```
https://<workspace>-<access-point>.bintoca.io/<path>
```

The examples below use:

```bash
export BINTOCA_TOKEN="your-bearer-token"
export WORKSPACE="https://myapp-yourname.bintoca.io"
```

Create the token from **Sessions** in your access point. See [Sessions](sessions).

## Supported methods

| Method | Purpose | Notes |
|---|---|---|
| `GET` | Read a file. | Supports conditional requests and byte ranges. |
| `HEAD` | Read headers without a body. | Allowed whenever `GET` is allowed. |
| `PUT` | Write a file with an allowlisted inactive media type. | Rejects other media types with `415`. No query string. |
| `PUTX` | Write any file, including active content. | Send it as `POST` with `X-HTTP-Method-Override: PUTX`. |
| `DELETE` | Delete a file. | Returns `204` even if the file does not exist. |

`PUTX` is the upload method for content outside the `PUT` allowlist. It accepts any content type. Use `PUT` for the inactive types listed below.

`POST` and `PATCH` are not file storage methods, but workspace path routes can proxy requests using those methods to external URLs.

## Read a file

```bash
curl -H "Authorization: Bearer $BINTOCA_TOKEN" \
  "$WORKSPACE/hello.txt"
```

A missing file returns `404`. If the workspace has never stored a file at `/`, the root path serves a starter page instead.

## List files

Scripts and file browsers can list a prefix without downloading the files. Send `GET` to the reserved path `/.well-known/bintoca/list` on the workspace hostname:

```bash
curl -H "Authorization: Bearer $BINTOCA_TOKEN" \
  "$WORKSPACE/.well-known/bintoca/list?prefix=/docs/"
```

The session needs a **wildcard** `GET` rule that covers the prefix. A rule for one exact path does not allow listing the folder.

### Query parameters

| Parameter | Required | Description |
|---|---|---|
| `prefix` | No | Path to list. Defaults to `/` and must end with `/`. A leading slash is optional. |
| `delimiter` | No | Use `/` to group keys below the prefix into folder prefixes instead of returning every nested object. |
| `limit` | No | Maximum number of objects to return, from `1` to `1000`. |
| `cursor` | No | Cursor from a previous response. Returns the next page. |
| `start_after` | No | Start listing after this key. A leading slash is optional. Ignored when `cursor` is provided. |

### Response

```json
{
  "objects": [
    {
      "key": "/docs/report.pdf",
      "size": 4021,
      "etag": "\"3f1c...\"",
      "uploaded": "2026-01-01T00:00:00.000Z"
    }
  ],
  "prefixes": ["/docs/images/"],
  "cursor": null
}
```

- `objects` contains files below the prefix. Keys are workspace-relative and always start with `/`.
- `size`, `etag`, and `uploaded` are `null` when the storage object does not provide them.
- `prefixes` contains immediate child folders when `delimiter=/` is used. Each prefix ends with `/`.
- `cursor` is a string when more results are available. Otherwise it is `null`.

Without a delimiter, every object below the prefix is returned:

```bash
curl -H "Authorization: Bearer $BINTOCA_TOKEN" \
  "$WORKSPACE/.well-known/bintoca/list?prefix=/docs/"
```

With a delimiter, nested keys are grouped into folder prefixes:

```bash
curl -H "Authorization: Bearer $BINTOCA_TOKEN" \
  "$WORKSPACE/.well-known/bintoca/list?prefix=/docs/&delimiter=/"
```

### Pagination

Request a page with `limit`, then pass the returned `cursor` back to fetch the next page:

```bash
curl -H "Authorization: Bearer $BINTOCA_TOKEN" \
  "$WORKSPACE/.well-known/bintoca/list?prefix=/docs/&limit=100"
```

```bash
curl -H "Authorization: Bearer $BINTOCA_TOKEN" \
  "$WORKSPACE/.well-known/bintoca/list?prefix=/docs/&cursor=<cursor>"
```

The endpoint returns `400` when the prefix does not end with `/` or when `limit` is not an integer between `1` and `1000`. Responses use `application/json` and `Cache-Control: no-store`.

## Upload an allowlisted inactive file

Use `PUT` for common inactive content:

```bash
curl -X PUT \
  -H "Authorization: Bearer $BINTOCA_TOKEN" \
  -H "Content-Type: text/plain" \
  --data-binary @hello.txt \
  "$WORKSPACE/hello.txt"
```

A successful write returns `204 No Content`.

The permission group must include the `PUT` method for the destination URL. `PUT` and `PUTX` requests with a query string return `400`.

### PUT media type allowlist

`PUT` accepts only these inactive media types:

- `text/plain`
- `application/json`
- `text/csv`
- `application/octet-stream`
- `image/png`, `image/jpeg`, `image/gif`, and `image/webp`
- any `audio/*` type, such as `audio/mpeg` or `audio/ogg`
- any `video/*` type, such as `video/mp4` or `video/webm`

A `Content-Type` header is required. Parameters such as `charset=utf-8` are ignored when matching the base media type.

Everything else requires `PUTX`. This includes `text/html`, `image/svg+xml`, XHTML, XML, XSLT, JavaScript, CSS, PDF, and unrecognized media types.

## Upload active or other content

`PUT` refuses content outside the allowlist so that ordinary uploads can be allowed without allowing scripts or plugins to run from a workspace origin. Upload those files with `PUTX`:

```bash
curl -X POST \
  -H "Authorization: Bearer $BINTOCA_TOKEN" \
  -H "X-HTTP-Method-Override: PUTX" \
  -H "Content-Type: text/html; charset=utf-8" \
  --data-binary @index.html \
  "$WORKSPACE/index.html"
```

The permission group must include `PUTX`, not `PUT`. `PUTX` accepts any content type, including HTML, SVG, XHTML, XML, XSLT, JavaScript, CSS, PDF, and types not listed in the allowlist.

## Delete a file

```bash
curl -X DELETE \
  -H "Authorization: Bearer $BINTOCA_TOKEN" \
  "$WORKSPACE/hello.txt"
```

The permission group must include `DELETE` for the URL.

## Conditional requests

Writes and reads support standard conditional headers:

- `If-Match` and `If-None-Match` with an `ETag`;
- `If-Modified-Since` and `If-Unmodified-Since` with `Last-Modified`.

A matching condition can return `304 Not Modified` for reads or `412 Precondition Failed` for writes. Responses include `ETag` and `Last-Modified` when the storage object provides them.

## Byte ranges

`GET` and `HEAD` responses advertise `Accept-Ranges: bytes`. Send a `Range` header to request part of a file:

```bash
curl -H "Authorization: Bearer $BINTOCA_TOKEN" \
  -H "Range: bytes=0-99" \
  "$WORKSPACE/video.mp4"
```

A partial response returns `206 Partial Content` with `Content-Range`.

## Metadata

These request headers are stored with the object and returned on later reads:

- `Cache-Control`
- `Content-Disposition`
- `Content-Encoding`
- `Content-Language`
- `Content-Type`
- any `X-Amz-Meta-*` header

## Easy proxy

Easy proxy exposes a path on one workspace under another workspace's hostname. The target must be a registered workspace, and the session must be authorized for the target workspace and path.

```text
https://myapp-yourname.bintoca.io/.well-known/easy-proxy/https/docs-yourname.bintoca.io/443/index.html
```

The format is:

```text
/.well-known/easy-proxy/<scheme>/<target-workspace-host>/<port>/<path>
```

Easy proxy serves allowlisted inactive media types unchanged. It rewrites every other media type — including HTML, XHTML, SVG, XML, XSLT, JavaScript, CSS, PDF, and unknown types — to `text/plain` so remote markup or scripts cannot run in the outer workspace's origin. Writes through an alias apply to the target workspace path and use the target workspace's rules. Use `PUTX` when writing content outside the allowlist through an alias.

## Path routes

Workspace path routes proxy a path prefix to an external URL or to the easy-proxy address format. Configure routes from **Workspaces** → **Settings** in your access point. See [Workspaces](workspaces#path-routes).

An external route at `/docs` targeting `https://docs.example.com/base` proxies:

```text
https://myapp-yourname.bintoca.io/docs/page
```

to `https://docs.example.com/base/page`.

An easy-proxy route at `/docs` instead takes the destination from the request path:

```text
https://myapp-yourname.bintoca.io/docs/https/example.com/443/page
```

This is proxied to `https://example.com:443/page` through the fetch proxy. The request still needs a session rule that covers the outer workspace path and method.

Path routes rewrite active upstream content to `text/plain` and strip upstream `Set-Cookie` and hop-by-hop headers. External routes can send a configured bearer token upstream as `Authorization: Bearer …`; easy-proxy routes cannot have a bearer token. Route changes are copied to new sessions, and updating or deleting a route can prompt you to revoke active sessions that still use the old route.

## Status codes

| Status | Meaning |
|---|---|
| `200` | The request succeeded. |
| `204` | The write or delete succeeded. |
| `206` | A byte range was returned. |
| `304` | The cached copy is still valid. |
| `400` | The request is malformed, such as a write with a query string. |
| `401` | No valid session or bearer token. |
| `403` | The session is valid but no rule allows this URL and method. |
| `404` | The file or workspace was not found. |
| `405` | The method is not supported. |
| `412` | A conditional request failed. |
| `415` | `PUT` was used without an allowlisted media type. Use `PUTX`. |
| `429` | The request was rate limited. Retry later. |
| `500` | The request could not be completed. |
| `502` | A workspace path route could not reach its upstream target. |

For fixes, see [Troubleshooting](troubleshooting).
