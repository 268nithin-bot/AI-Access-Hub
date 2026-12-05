AI ACCESS HUB — UPDATED WEBSITE
================================

WHAT'S INCLUDED
- 50 AI website links (ChatGPT, Gemini and Grok appear first)
- 12 image editing / resizing / compression tools
- 10 PDF compressor and PDF utility links
- 20 official movie / OTT destinations, including Telugu and regional services
- First-visit profile screen asking for a name and gender selection
- Owner dashboard UI with CSV export and Supabase-backed owner-only access
- Responsive layout for mobile and desktop

IMPORTANT ACCESS NOTES
- This hub does not run 50 AI models inside one website. It is a directory that opens each provider's own website in a new tab.
- Each provider sets its own free limits, login requirements, regional availability and terms. The hub cannot bypass them.
- Movie links point to official/legal services. Some have free/ad-supported titles; others require a subscription, rental or purchase.
- The name/gender profile is not identity-verified and is not a password-based visitor account.

PROFILE DATA AND OWNER ACCESS
By default, the project runs in preview mode. It saves the current visitor's profile in that visitor's own browser only. The site owner CANNOT see registrations from other people's devices until a backend is configured.

To enable a shared owner dashboard securely:
1. Create a free project at https://supabase.com/ (plan/quotas can change).
2. In Supabase Authentication > Users, create an owner account with an email and password.
3. Copy the owner's Auth user UUID.
4. Open setup-supabase.sql. Replace OWNER_AUTH_UUID in the owner policy with that UUID, then run the SQL in Supabase SQL Editor.
5. In Supabase Project Settings > API, copy the Project URL and anon/public key.
6. Paste these into config.js as supabaseUrl and supabaseAnonKey. Do NOT paste the service_role key.
7. Deploy the whole folder again. Visitors' consented profiles will be sent to the database. Only the configured owner account can read the global list.
8. Use Owner access on the website, then sign in with the owner email/password created in step 2. Export CSV from the dashboard if needed.

SECURITY / PRIVACY
- Never put a Supabase service_role key or database password in front-end files.
- Keep the owner account password private and enable multi-factor authentication where available.
- Publish a privacy notice explaining why name/gender is collected, retention, deletion requests and how to contact the site owner.
- Collect only data you genuinely need. The gender field includes “Prefer not to say”.
- If you do not want to collect gender, remove the field from the form and database schema before public launch.
- The static preview mode is not a secure owner dashboard and is not suitable for gathering other people's real registration details.
- Avoid uploading sensitive documents or photos to third-party image/PDF tools without checking their privacy policies.

RUN LOCALLY
- Extract the ZIP.
- Open index.html in a modern browser. For best results, use a local static server or deploy the folder.

PUBLISH ONLINE
- You can drag the extracted ai-access-hub folder to https://app.netlify.com/drop, or use another static host.
- If you later change config.js, upload/deploy the folder again.

FILES
- index.html: website structure
- styles.css: responsive visual design
- app.js: tool directory, search, profile and dashboard behaviour
- config.js: blank Supabase configuration placeholders
- setup-supabase.sql: database table and access policies
