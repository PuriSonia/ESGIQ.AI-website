# ESGIQ.ai — Render Static Site

This is the static version of the institutional marketing website. It preserves the original site’s navy branding, animated network, six intelligence pillars, interactive client solutions, illustration, Risk Room, commercial decision questions, £3,500 indicative founding client assessment, interactive cost-of-risk-intelligence calculator and contact form. No backend or Node.js hosting service is needed. The original Web Service version remains separate.

## 1. Deploy to Render

1. Extract this ZIP. In a new private GitHub repository, upload the contents, including the `public` directory and `render.yaml` at the repository root. Do not upload the ZIP itself.
2. In Render, create **New > Blueprint**, connect the repository and review the proposed Static Site named esgiq-promotional-static. Apply it. The included Blueprint also sets security headers.
3. Alternatively, create **New > Static Site** and select the repository. Enter:
   - Build command: `echo "Static website - no build required"`
   - Publish directory: `public`
   - Root directory: leave blank if you uploaded the project contents to the repository root.
   - Branch: the branch you uploaded, usually main.
   - Auto-deploy: enable if you want changes published after each push.
   - Under Headers, add the values in render.yaml manually if not using the Blueprint.
4. Open your onrender.com address and check the site before connecting your live domain.

No start command, server, database or API credentials are required by Render. The Static Site is separate from the previous Node service; Render does not convert an existing service type in place.

## 2. Enable the lead capture (Formspree)

The form is intentionally disabled until configured. Formspree receives enquiries by normal browser POST, performs its provider-side spam checks, and shows its own confirmation page. No fake success message is shown by ESGIQ.

1. Create a Formspree account at https://formspree.io/ and create a new form.
2. Verify your business notification email. Configure the recipient, permitted domains if supported, and spam/CAPTCHA controls in the provider dashboard.
3. Copy the public form endpoint, usually `https://formspree.io/f/FORM_ID`. You need **only the part after /f/** in `public/site-config.js`. Never enter an API key or password.
4. Complete the four privacy settings in the same file, and review the entire privacy notice in `public/privacy.html` for actual practices, provider arrangements and data retention. This is a configurable template, not a compliance certification.
5. Once ready, set `enquiriesEnabled: true`. Commit the changes and wait for deployment.
6. Test a labelled enquiry from the deployed site using your own business email. Confirm the Formspree dashboard and inbox receive all expected fields, verify the provider confirmation page, spam protections and failure behaviour, and test a phone. If your service supports custom redirect/confirmation, configure it in Formspree.
7. Review the optional briefing preference separately; do not automatically enrol contacts who have not opted in. Maintain consent/withdrawal records and follow your applicable data obligations.

Formspree may retain submitted details in its own dashboard and uses its own service and plan limits. This site stores no leads itself. HTML validation is only a usability check, not server-side security; provider anti-abuse, validation, access control, and retention have to be configured and monitored by you. All site-config.js values are public. All live submission and notification tests require the owner's actual account and form ID.

## 3. Connect your domain

Open the Render Static Site settings, add esgiq.ai and www.esgiq.ai if you control them, then follow Render's DNS instructions and verify HTTPS. Preserve existing email DNS records. If replacing another site, test on the temporary Render URL before switching the domain.

## 4. Edit after launch

Edit the files in GitHub using the file editor or locally in VS Code, then commit and push. Render can automatically redeploy the connected branch. The domain stays the same.

| File | What to change |
|---|---|
| public/index.html | Main-page text, sections, buttons, planned episodes |
| public/styles.css | Colours, layout, typography, styling |
| public/app.js | Interactive solutions and animations |
| public/site-config.js | Formspree public form ID and privacy details |
| public/lead.js | Form integration |
| public/calculator.js | Browser-only arithmetic scenario calculator |
| public/privacy.html | Privacy notice |
| render.yaml | Static hosting and security headers |

For a local preview from the project root: `python3 -m http.server 8080 --directory public`, then visit http://localhost:8080. For local validation: `node --test test/*.test.cjs` (Node 22+). No npm install required.

## 5. Commercial content and validation

The assessment is explicitly illustrative, capabilities are labelled development-stage/planned, and Risk Room episodes are concepts rather than published videos. There are no invented clients, performance claims, proprietary thresholds or model details. Add approved videos and claims only after review.

The original desktop design and updated commercial sections were previewed. The calculator input and slider were tested in the desktop browser; automated calculator and simulated form-configuration tests passed. Actual Formspree account, delivery, CAPTCHA, mobile-device testing and Render deployment remain to be verified.

Official documentation:
- https://render.com/docs/static-sites
- https://render.com/docs/blueprint-spec
- https://render.com/docs/static-site-headers
- https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering

## Commercial revision

The calculator compares a hypothetical loss with a £3,500 indicative fee, not expected loss, proven savings or model outcomes. It does not store or transmit inputs. To change the fee, update the visible price and data-fee attribute on #assessment-fee in public/index.html, plus the default calculator result values. Review all proposed deliverables and pricing before publication. The static version keeps the same Formspree configuration and Render settings.
