+++
title = "Hello bintoca!"
date = "2026-11-27"
description = "A new journey begins"
tags = ["announcements"]
+++

# Hello bintoca!

I launched bintoca this week. A place to build for yourself and for others. 

It's no secret that AI is changing everything we thought we knew about software. What used to take months of careful crafting may be attainable in minutes with AI models. But that brings up new questions. 

- Can anyone really make their own tools?
- Do they actually want to make their own tools?
- What kinds of software are still a viable business?

Ultimately bintoca is an exploration of those questions. Some of my opinions at the moment:

- People can build anything in theory but maintenance and access control will still be a major concern.
- There will be a spectrum of user sophistication. High-power users will build everything themselves. Medium-power users will build a few customizations and use tools from high-power users. Low-power users will mostly consume what others have built.
- The key thing is how people work together across that spectrum.

The bintoca approach is to go all in on web technologies. For data to be access controlled it has to be addressable. URLs are still the best way to make things globally addressable, so access control is built around HTTP URLs and methods. 

Then you need a way to process data but keep it isolated. The popular term for this right now is a sandbox. A web browser is the most ubiquitous sandbox for end users and I see a lot of potential to make the browser the home for personal and small group workloads.

A bintoca workspace is a dedicated HTTPS subdomain. This fits with the isolation primitives of a web origin and the same-origin polices implemented by web browsers. To access a workspace, an authenticated session is required. A session is a first class concept in bintoca. A user can have many sessions, each with different access permissions for specific purposes instead of one set of permissions for all activities.

[Signup Now](https://bintoca.com/signup), try out the workspace/session security model and let me know what you think. 
