# Managing your academic website

1. Open https://app.pagescms.org/ and sign in with GitHub as Nicolo-Balducci. Grant access only to the portfolio repository.
2. Select Nicolo-Balducci/Nicolo-Balducci and redesign-v2 (not main). If branch selection is unavailable, stop and do not edit the live website.
3. Open Academic website, edit the desired fields and save. Changes become commits on the selected branch.
4. Publications: add a record with title, authors in published order, year, type, venue, abstract and verified links. Projects, experience, biography and research interests have their own fields. Upload a portrait to images and select it; use a relative image path. Upload a PDF CV to images or use a public HTTPS URL in the CV field.
5. Add the exact public Google Scholar URL to Profile links with label Google Scholar. Do not invent a DOI, date, title or link.
6. Never store passwords, tokens or confidential research data here: this repository is public.

## Preview and release
Download the redesign-v2 ZIP from GitHub and serve its contents over HTTP (opening index.html directly may block content.json fetch). Alternatively use a separate preview hosting project, never change the production Pages source for testing. Review the design, links, mobile layout, accessibility and CMS save workflow before merging into the existing publishing branch. The live URL remains unchanged if GitHub Pages retains its current settings. Preserve backup-original untouched. Use Git history to restore prior content if necessary.
