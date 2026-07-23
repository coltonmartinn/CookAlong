# Publish cookalong.ai with Firebase Hosting

The public site is a dependency-free static page in `landing/`. Firebase serves
that folder using the tracked `firebase.json`. The Raspberry Pi application in
`web/` is separate and is not exposed by this deployment.

## One-time Firebase and GitHub connection

The GitHub workflow expects two repository settings:

- Variable `FIREBASE_PROJECT_ID`: the Firebase project ID, not its display name.
- Secret `FIREBASE_SERVICE_ACCOUNT`: the complete JSON key for a dedicated
  Firebase deployment service account.

The safest setup is to let the official Firebase CLI create the deployment
service account and GitHub integration:

```bash
npm install --global firebase-tools
firebase login
firebase init hosting:github
```

Choose the existing Firebase project and the
`coltonmartinn/CookAlong` repository. Firebase will create a deployment service
account, upload its JSON key as a GitHub secret, and generate workflow files.
You can keep Firebase's generated workflow and remove
`.github/workflows/firebase-hosting.yml`, or use the tracked workflow by adding
its expected `FIREBASE_PROJECT_ID` variable and `FIREBASE_SERVICE_ACCOUNT`
secret in **GitHub → Settings → Secrets and variables → Actions**.

For manual setup, create a dedicated service account in Google Cloud IAM with
the roles listed in Firebase's action documentation, download one JSON key, and
store that full JSON only in the GitHub secret. Never commit the key.

After the two repository settings exist, run
**Actions → Deploy landing page to Firebase Hosting → Run workflow** once.
Later changes beneath `landing/` publish automatically whenever they reach
`main`.

Official references:

- <https://firebase.google.com/docs/hosting/github-integration>
- <https://github.com/FirebaseExtended/action-hosting-deploy/blob/main/docs/service-account.md>

## Connect the GoDaddy domain

1. Open **Firebase Console → Hosting → Add custom domain**.
2. Enter `cookalong.ai`.
3. Firebase will show the exact TXT and A records required for this project.
4. Open **GoDaddy → cookalong.ai → DNS → Manage DNS** and add those exact
   records. For the root domain, GoDaddy normally displays the host as `@`.
5. Remove conflicting A, AAAA, or CNAME records for the same host when Firebase
   flags them.
6. Return to Firebase and choose **Verify**. DNS and the managed SSL certificate
   can take up to 24 hours to finish provisioning.

Optionally add `www.cookalong.ai` as a second custom domain and redirect it to
the apex domain from Firebase. Keep the nameservers at GoDaddy; only the records
Firebase provides need to change.

Official reference:

- <https://firebase.google.com/docs/hosting/custom-domain>

## Preview locally

Any static server can serve the page:

```bash
python3 -m http.server 5000 --directory landing
```

Then open <http://127.0.0.1:5000>.
