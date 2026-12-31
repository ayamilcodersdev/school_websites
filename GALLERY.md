# Category gallery maintenance

The blue-and-white design is shared with the main portfolio. Do not replace the root index with a separate list.

For every new independent concept:
1. Add the concept folder as usual; verify its live preview, independent source disclosure and all pages.
2. Copy an original, approved local WebP cover to `assets/covers/<folder>.webp` (same exact image as main portfolio). Add the exact name, folder, preview URL and truthful description to `configuration/category.json`; update count.
3. Run `node scripts/build-gallery.mjs`, then `node scripts/build-gallery.mjs --check`. This deterministic builder updates the marked cards only. Shared styles, images, fonts and JS stay local to this repo.
4. Update the existing README listing and the main portfolio manifest separately; do not touch existing concept folders. Commit the category gallery and concept atomically with a non-force updated branch head.
5. Test the live category, cover, modal and live link at desktop and mobile widths. Bookmark storage is shared with the main gallery; this category preserves all other category IDs.

No client, affiliation or official website representation is implied.
