# Pamasko Map

A large, snowy Christmas map of made-up Filipino places. Drag and zoom around the islands, then click a place to read about it, from the giant Christmas tree at Plaza Pamasko to the star lanterns at Parol Workshop. You can also hide a pamasko (a virtual gift with a message) on the map and share its link. You need an account to send one, but not to explore the map or open a gift.

## Features

- **A map to explore:** islands, lakes, rivers, forests, mountains, roads and ferry routes, all drawn in one SVG without a map library.
- **Places to open:** markets, churches, harbors, villages and more, each with its own description. Smaller places appear as you zoom in.
- **Mouse, touch and keyboard controls:** drag, pinch, scroll, or use the arrow keys, `+`/`-` and the zoom buttons. Keyboard and screen reader users can open places from a list of buttons.
- **Send a pamasko:** choose a gift box, ampao or parol, write a message, pick a hiding place and share the link.
- **Find and open it:** follow the clue, or use **Show me**, then open the gift and send one back.
- **Sent pamasko:** see which ones have been opened, copy their links again or delete them.
- **Optional accounts:** register, then log in with a username or email.

## Built with

- **Frontend:** React 19, JavaScript, Tailwind CSS 4 and Vite 8
- **Backend:** Django 5.2, Django REST Framework and raw SQL
- **Database:** PostgreSQL, run with Docker

## Run it

Requires Node.js 22.12 or later, Python 3.12 and Docker.

### 1. Backend (first time)

If `backend/.env` doesn't exist, copy `.env.example` to it and fill in `SECRET_KEY` and `DB_PASSWORD`. Use a different random value for each. You can make one with `python3 -c "import secrets; print(secrets.token_urlsafe(50))"`.

```sh
cd backend
docker compose up -d --wait
cd pamaskoProj
python3.12 -m venv env
env/bin/pip install -r requirements.txt
env/bin/python manage.py migrate
env/bin/python manage.py runserver
```

The API runs at `http://localhost:8000/api`. Next time, you only need the `docker compose` and `runserver` commands, plus `migrate` if there are new migrations.

### 2. Frontend

In a second terminal:

```sh
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. If that port is already in use, stop the other server first. To use a different API address, copy `frontend/.env.example` to `frontend/.env` and change `VITE_API_URL`.

Run `npm run build` in `frontend/` to create a production build in `frontend/dist/`.

## Where things are

| Path | What it does |
|---|---|
| `backend/` | Django API; see `backend/README.md` |
| `frontend/src/api/` | Calls to the API and the saved session |
| `frontend/src/constants/terrain.js` | Map size and the positions of land, water, roads, forests and mountains |
| `frontend/src/constants/places.js` | Sample places: names, descriptions, drawings and positions |
| `frontend/src/constants/placeDrawings.js` | Which drawing each place type uses |
| `frontend/src/constants/giftDrawings.js` | Gift names and drawings |
| `frontend/src/constants/pamasko.js` | Text limits and the empty pamasko form |
| `frontend/src/constants/zoom.js` | Zoom limits, starting zoom and the scale where small places appear |
| `frontend/src/components/` | Map, terrain, place drawings, labels, place card and list, zoom buttons, register and login, and pamasko screens, one component per file |
| `frontend/src/hooks/useMapView.js` | Mouse, touch, wheel and keyboard controls, and opening places and gifts |
| `frontend/src/hooks/useAccount.js`, `useAuthForm.js` | The signed-in user, and the register and login form |
| `frontend/src/hooks/usePamaskoApp.js` | Which pop-up is open, and the unsent pamasko |
| `frontend/src/hooks/useReceivedPamasko.js` | Finding and opening a pamasko from its link |
| `frontend/src/hooks/usePamaskoForm.js`, `useSentPamaskos.js`, `useShareLink.js` | Sending, listing, deleting and sharing pamasko |
| `frontend/src/hooks/useCardFocus.js` | Moves keyboard focus to the open place card |
| `frontend/src/utils/` | Path drawing, shape checks, gestures, camera maths, form checks and pamasko links, one function per file |
| `frontend/src/index.css` | Tailwind setup and map colours |

## Add a place

Add an entry to `frontend/src/constants/places.js`:

```js
{
  id: 'my-place',
  name: 'My Place',
  type: 'village',
  x: 7900,
  y: 3900,
  description: 'Shown when someone opens this place.',
},
```

`type` can be `tree`, `church`, `workshop`, `market`, `shop`, `harbor`, `village`, `lighthouse`, `rink` or `camp`. Each drawing has its own file in `frontend/src/components/` and is listed in `frontend/src/constants/placeDrawings.js`. Add `major: true` to keep the place and its label visible when the map is zoomed all the way out. Trees clear themselves around places. The map opens on the first place in the list.

Once people have sent pamasko, don't rename or remove place IDs: gifts hidden at a missing place move to Plaza Pamasko.

The map is 14400 × 9000 units. Anything added inside the `<g>` in `WorldMap.jsx`, after `<MapTerrain />`, uses the same coordinates and moves with the map.
