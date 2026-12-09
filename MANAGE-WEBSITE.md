# Managing your academic website

## Edit the live website without code
1. Open https://app.pagescms.org/ and sign in with GitHub as Nicolo-Balducci. Grant access only to the portfolio repository.
2. Select Nicolo-Balducci/Nicolo-Balducci and the main branch. Saving on main updates the official GitHub Pages site after its deployment succeeds.
3. Open Academic website, edit the desired fields and save. Changes become commits on the selected branch.
4. Publications: add a record with title, authors in published order, year, type, venue, abstract and verified links. Projects, experience, biography and research interests have their own fields. Upload a portrait or PDF CV to images and select its relative path; public HTTPS URLs also work.
5. Keep the public Google Scholar URL in Profile links with label Google Scholar. Do not invent a DOI, date, title or link.
6. Never store passwords, tokens or confidential research data here: this repository is public.

## Preview and release
For larger changes, create a new branch from current main, select that branch in Pages CMS, and use its Vercel preview to review the changes before merging into main. Do not use the historical redesign-v2 branch for new edits without first synchronizing it with main. Keep the GitHub Pages publishing settings unchanged. The original site is preserved in backup-before-redesign-v2; use Git history to restore prior content if necessary.
