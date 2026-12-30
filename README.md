# BugTrail

A small error tracker for websites. It catches errors, groups repeated ones and shows the clicks that led to each one.

**Live dashboard:** https://bugtrail-xi.vercel.app

**Try it (create errors):** https://bugtrail-xi.vercel.app/demo.html

*The server is on a free plan, so the first load may take up to a minute.*

## Features
- Catches crashes, unhandled promises and failed API calls
- Records the last 10 steps before an error
- Groups duplicate errors with a count
- Live dashboard with filters
- Rate limiting and data size limits

## Tech stack
React, TypeScript, Node.js, Express, MongoDB
