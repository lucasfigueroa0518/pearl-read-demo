# Data Harvesting

A front-end demo of Pearl's paid training site: people sign in with their Pearl account, pick news or a story, mouth
it to their camera, and watch the money land. Built to show Liam how frictionless the real site can feel.

It starts from Liam's training page (silent-dictation `backend/src/train.html`): its styles are copied unchanged into
`css/liam.css`, its pictures and font into `art/`, and the four news pieces Pearl's onboarding falls back on into
`js/news.js`. The four stories come from the Pearl Stories doc. Everything else is new.

Nothing talks to a server. Sign-in, the text code, pay and bank transfers are pretend; the camera is live so the
"+¢" can sit beside your face, but nothing is recorded or sent. Progress is kept in the browser, and the Demo button
(bottom left) jumps to the parts worth showing or starts over.

## Run it

Open `index.html` in Chrome, or serve the folder (the camera needs `localhost` or `https`):

    python3 -m http.server 8080    # then open http://localhost:8080

It deploys to Vercel as a static site with no settings.

## Where things are

- `js/config.js`: every number (pay per word, $40 weekly limit, cash-out from $6.72) and the signup groups and questions
- `js/app.js`: the screens and what they do
- `css/harvest.css`: what this demo adds to Liam's look
- Plan and decisions: https://claude.ai/artifact/Yb7faexuX1hk3Q5teTK959
