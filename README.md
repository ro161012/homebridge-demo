# HomeBridge demo site

A clickable demonstration of HomeBridge, the DECA International Business Plan by John Lee, Rohan Sijaria and Sehun Park. HomeBridge connects foreign buyers with vacant rural homes in Japan. It never buys or brokers homes; licensed Japanese professionals handle every regulated step.

This is a demo. All listings and prices are sample data, and nothing is sent to a server.

## Pages

- `index.html#how`: interactive five-step route for buyers and for owners, with the fee at each step.
- `index.html#browse`: browse six sample homes, filter by prefecture, budget and rooms, and open a home to see its all-in cost.
- `index.html#list`: a four-step form where a rural owner lists a home and uploads photos. The new listing appears in Browse as "Pending verification" (saved only in this browser).
- `tour.html`: a 3D walkthrough of the Kamiyama farmhouse interior, built with Three.js (r128). It plays automatically; drag to look around.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Publish with GitHub Pages

Repository Settings > Pages > Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`.

## Files

- `index.html`: page structure and page-specific styles
- `styles.css`: shared colours, type and buttons
- `data.js`: sample listings, fees and the step text
- `app.js`: routing, filters, detail drawer and the owner form
- `tour.html`: the 3D interior walkthrough
