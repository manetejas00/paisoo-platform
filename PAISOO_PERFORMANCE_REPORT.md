# Homepage • local production build

One parallel Chrome run on loopback, reduced motion, no network throttling. Navigation duration and summed resource transferSize at network idle (excluding document, including prefetch). These are lab observations, not field metrics or a comparison to Vercel.

|Width|Navigation ms|Resources bytes|
|---|---:|---:|
|1440|332|558256|
|1280|363|558256|
|820|281|407889|
|390|335|407889|

No photo payload yet. Recheck LCP, CLS, transfer size and lazy loading with final photography.
