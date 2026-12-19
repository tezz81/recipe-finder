# Start a new project

Copying the starter copies its files, but not its safety settings or keys. Do these steps in order.
Releases stay switched off until step 5, so nothing can go live by accident.

**Using Claude?** Say: "Set up a new project called Recipe Finder from the starter." Claude can do
steps 1 to 3 and 5. Steps 4 and 6 are yours.

1. **Copy the starter.** On GitHub, open the starter and choose **Use this template**, then **Create a
   new repository**. Keep it public: GitHub's free plan limits these protections on private projects.
   Pick a name no other project uses, because it becomes the web address. Download the copy:
   `gh repo clone OWNER/recipe-finder`
2. **Add the protections.** This sets the rule for `main` and your `production` approval:
   `scripts/protect.sh OWNER/recipe-finder`
3. **Rename it.** Use the same name as the repository, on a branch, then open a pull request:

   ```
   mise exec -- npm ci
   mise exec -- node scripts/rename.mjs recipe-finder "Recipe Finder"
   mise exec -- npm run fix
   mise exec -- npm run check
   ```

   If your Cloudflare address doesn't end in `tezz81.workers.dev`, change that in both workflow files
   and the handbook too.
4. **Add the keys (you).** On GitHub, open **Settings**, then **Secrets and variables**, then
   **Actions**. Add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. Never paste them into a chat,
   issue or file.
5. **Switch releases on.** Only after the rename is merged:
   `gh variable set RELEASES_ON --body true --repo OWNER/recipe-finder`
6. **Release the blank page (you).** On GitHub, open **Actions**, then **Deploy**, then **Run
   workflow**. When it pauses, choose **Review deployments** and approve it. Your site is now live.

Then request your first real change. The [handbook](handbook.md) explains the everyday routine.
