+++
title = "Week 3"
date = "2026-12-12"
description = "Default workspaces, clearer plan limits, and billing fixes"
tags = ["product", "billing"]
+++

# Week 3

## Pro Plan

The Pro plan is now implemented for paid usage. The differences from the free plan are higher allowances for workspaces, storage, shared access points and requests. Billing is implemented through Stripe. I found the integration process with Stripe to be relatively straightforward. Their fully managed sales tax feature avoids lots of headaches with so many possible jurisdictions.

## Main workspace

Signup now creates a main workspace automatically, so you can get started faster and jump into a workspace with just one click. The bulk of future functionality will be inside workspaces so it made sense to reduce the steps to explore the more interesting parts.

## Looking ahead

- Passkeys.
- More to build on workspaces beyond uploading and listing files.
