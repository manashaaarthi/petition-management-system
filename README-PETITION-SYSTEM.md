# Petition Management System: Stage 1–4 drop-in

## Install (extract this zip over your existing `petition-management/` folder)
Keep your own `package.json`, `vite.config.js`, `eslint.config.js` and `src/assets/` (they are not in this zip). Then:

    npm install three react-router-dom
    npm run dev

`index.html` and everything in `src/` is replaced/added. The code imports `src/assets/government-building.jpg`, which you already have.

## Demo logins
| Portal  | Email                  | Password   |
|---------|------------------------|------------|
| Citizen | citizen@demo.in (or register a new one) | citizen123 |
| Admin   | admin@gov.demo         | admin123   |
| Officer | water1@officer.demo (also road1/electric1/health1/sanitation1/admin1, and ...2 for each) | officer123 |

Demo petition to track on the landing page: `PET-2026-0001`.

## Test the full workflow
1. Citizen: register, New Petition, submit. Note the petition ID.
2. Admin (new tab): Petitions, open it, Start verification, Approve with remarks, choose department, officer and priority, Assign.
3. Officer: log in as that department's officer, open the petition, add inspection remarks, update to Under Enquiry, then Action Taken (report required), then Submit for closure.
4. Admin: Close petition.
5. Citizen: My Petitions and Notifications show every step. Also try "Request more information" as admin; the citizen can then respond.
Data is shared through localStorage, so all three portals can be open in different tabs.

## Structure
- `animations/`  Hero3D.jsx (Three.js scene), cardTextures.js, HeroFallback.jsx (no-WebGL), useInView.js
- `components/`  Navbar, Footer, Icon, Timeline, TrackPanel, PortalLayout, PetitionDetail ...
- `pages/`       Landing (+ landing/ sections A–F), Login, Register, Track
- `citizen/ admin/ officer/`  one module per portal
- `workflow/`    statuses.js (10 statuses, officer transitions), departments.js
- `services/`    petitionService.js and authService.js are the ONLY files to rewrite for Firebase/Flask. mockStore.js is the temporary localStorage database.

## Known limits (by design for now)
- Mock auth stores passwords in localStorage. Replace with Firebase Auth before any real use.
- File uploads store file name, size and type only (no bytes). Firebase Storage comes in Stage 5.
- Landing statistics are labelled sample data.
- Department cards reuse the one building photo with different crops. Swap in real department photos in ServicesGrid.jsx.
