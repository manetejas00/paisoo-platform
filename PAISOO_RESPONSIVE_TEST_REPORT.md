# Chrome • 900px viewport height

Live before vs local production build after, reduced motion enabled. Screenshots cover the homepage first viewport only. The original animation could leave content invisible in this mode. Verified hero opacity 1 after correction.

| Width | Before | Local preview | HTML document overflow |
|---|---|---|---|
|1440|[Desktop](qa/before-1440.jpg)|[Desktop](qa/after-1440.jpg)|None detected|
|1280|[Laptop](qa/before-1280.jpg)|[Laptop](qa/after-1280.jpg)|None detected|
|820|[Tablet](qa/before-820.jpg)|[Tablet](qa/after-820.jpg)|None detected|
|390|[Mobile](qa/before-390.jpg)|[Mobile](qa/after-390.jpg)|None detected|

The browser’s XML sitemap viewer scrolls horizontally at 390px. Route checks measure document width at load; protected screens can redirect later. No photo cropping could be tested.
