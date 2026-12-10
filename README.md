# Top Funnel

A mobile-first career platform for freshers and early-career marketers in India: fresher-friendly jobs, 50 CV templates, free skill roadmaps, Indian brand case studies and a mentor call.

Single static page (`index.html`), no build step.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Notes

- Jobs, companies and people are sample content.
- Case-study cards link to The Hard Copy (thehardcopy.co); summaries are original.
- The "Book a call" form saves requests through Claude artifact storage, so it only works on the Claude-hosted version. On other hosts it shows a "couldn't send" message.
