# Calculator App — Learn GitHub Actions

## Run locally
npm install
npm test
npm start

Then open http://localhost:3000

## Project structure
src/calc.js          — pure math logic
src/index.js         — Express API server
tests/calc.test.js   — Jest tests
public/index.html    — Calculator frontend
.github/workflows/ci.yml — GitHub Actions

## The experiment
Break calc.js on purpose (change add to subtraction), push to GitHub,
watch Actions go red. Fix it, push again, watch it go green.
