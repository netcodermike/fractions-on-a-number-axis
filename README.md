# Fractions on a Number Axis

Build and compare rational numbers on a shared axis and explain when they reduce to the same value.

[Open the browser app](https://surfingcoder.com/apps/fractions-on-a-number-axis/)

![Browser capture of the working app](docs/demo.webp)

Use integer numerators from −24 to 24 and denominators from 1 to 12. The comparison uses exact integer products. The chosen scale adapts to include both fractions and zero.

## Run locally

Use **Show exact gap and midpoint** to mark the segment between the fractions and see both quantities as reduced fractions.

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
