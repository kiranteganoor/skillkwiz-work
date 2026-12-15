# SkillKwiz website

Updated Next.js website source for the SkillKwiz assessment-solutions site.

## Run locally

1. Install Node.js 20 or later.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.
4. Create a production build with `npm run build`.

## Demo behaviour included

- Four-slide homepage hero carousel with auto-advance, manual arrows and slide indicators.
- Responsive SkillKwiz wordmark in the site header and footer.
- Signup entry points that open the employee registration demo.
- Video player with a real poster image and the bundled MP4 source.
- Registration success dialog.
- Sample downloadable PDF report at `public/downloads/sample-skill-report.pdf`.

Registration, OTP, login and assessment data are front-end demo flows only. Connect these screens to the production API/authentication service before using them with real users. The sample report contains fictional demonstration data.
