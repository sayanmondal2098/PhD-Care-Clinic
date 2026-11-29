# PhD Care Clinic

A responsive static website for academic mentoring of aspiring doctoral researchers and PhD scholars.

## Run locally

Open `index.html` in a browser, or serve the directory with any static-file server.

## Before publishing

1. The enquiry form is configured to open a message addressed to `sayanmondal2098@gmail.com`. It uses the visitor's email application—no data is collected or stored by this static site.
2. Obtain mentor approval for the profile, qualifications, ACM membership, MINDSPEC association and the free initial conversation. Obtain a professional portrait and verified profile and MINDSPEC URLs before adding them.
3. Confirm session inclusions and approve the payment, cancellation, rescheduling and refund terms to share privately before payment. Verify the contact email, response time and privacy wording. The site currently opens an email draft; test the complete enquiry flow with the intended inbox on desktop and mobile.
4. Publish research contributions and a forthcoming-book feature only after receiving verified citations, links and book details. List workshops only when planned or available. Obtain final mentor approval before public deployment.
5. In the repository’s **Settings → Pages**, select **GitHub Actions** as the deployment source. This one-time setup is required before the workflow can deploy.

After setup, every push to `main` runs `.github/workflows/deploy-pages.yml` and deploys the latest site automatically. The workflow publishes only the HTML, CSS, JavaScript and image files needed by the website.

### First GitHub Pages deployment

The reported `Get Pages site failed` error means Pages has not been enabled for the repository yet. Choose one one-time setup path:

1. In **Settings → Pages**, select **GitHub Actions** as the source, then rerun the workflow.
2. Or add a `PAGES_ENABLEMENT_TOKEN` repository secret containing a fine-grained personal access token with **Pages: write** and **Administration: write** access to this repository. The workflow uses it only to create the Pages site; later deployments use the built-in `GITHUB_TOKEN`.

The workflow now uses Node 24-based Actions and the pinned Ubuntu 24.04 runner, so the Node 20 and `ubuntu-latest` migration notices are removed.

## Project files

- `index.html` — all site content and semantic structure
- `mentor.html` — dedicated Meet Your Mentor profile page
- `styles.css` — responsive design system and layout
- `script.js` — mobile navigation, reveal effects and static email enquiry form
- `images/` — site logo, mentor portrait and source images
- `.github/workflows/deploy-pages.yml` — GitHub Pages CI/CD
