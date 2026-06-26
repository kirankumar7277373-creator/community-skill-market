## Plan: Fix backend error in skill/server

### Information gathered
- Read `skill/server/src/server.js`.
  - `dotenv.config()` then `await connectDB()` at top-level (module load).
  - If env vars or DB connection fail, the server will crash before any useful handling.
- Read `skill/server/src/controllers/skillController.js`, `skillRoutes.js`, `authController.js`, `authMiddleware.js`, `models/Skill.js`.
  - `authController.js` throws if `process.env.JWT_SECRET` is missing.

### Plan
1. Update `skill/server/src/server.js`
   - Wrap `connectDB()` and server creation/listen in a `try/catch`.
   - Add explicit checks with clear console errors for required env vars.
   - Ensure process exits with non-zero code after logging.
2. Re-run `npm run dev` in `skill/server` and confirm whether server starts or shows the missing var/DB error.
3. If the reported error points to another module (e.g., model schema, route import, DB config), patch that specific file.

### Dependent files to edit
- `skill/server/src/server.js`

### Followup steps
- Run:
  - `cd skill/server && npm run dev`
- Verify:
  - Server either starts successfully, or logs a clear env/DB failure message.

