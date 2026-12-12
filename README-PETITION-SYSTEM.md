# Petition Management System: Stage 1–4 drop-in

## Install (extract this zip over your existing `petition-management/` folder)
Keep your own `package.json`, `vite.config.js`, `eslint.config.js` and `src/assets/` (they are not in this zip). Then:

    npm install three react-router-dom
    npm run dev

## Firebase citizen authentication
Citizen registration and login use Firebase Authentication (Email/Password). The name appears as the Firebase user's display name. Phone numbers are saved only in this browser's local storage; they are not synced to Firebase.

Enable Email/Password in Firebase Console under Authentication → Sign-in method. The project-root `.env` already supplies the `VITE_FIREBASE_*` values expected by `src/services/firebase.js`; restart Vite after changing them.

Admin and officer demo logins still use the local mock store; petition data is also still stored locally and is not uploaded to Firestore.

`index.html` and everything in `src/` is replaced/added. The code imports `src/assets/government-building.jpg`, which you already have.

## Demo logins
| Portal  | Email                  | Password   |
|---------|------------------------|------------|
| Citizen | Register a new account in the app | Choose during registration |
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
- `services/`    Citizen authentication uses Firebase Auth; phone profiles and demo petition data remain local to the browser.

## Known limits (by design for now)
- Citizen passwords are managed by Firebase Authentication. Admin/officer demo credentials and petition data are still local-only and must be replaced before production use.
- File uploads store file name, size and type only (no bytes). Firebase Storage comes in Stage 5.
- Landing statistics are labelled sample data.
- Department cards reuse the one building photo with different crops. Swap in real department photos in ServicesGrid.jsx.
