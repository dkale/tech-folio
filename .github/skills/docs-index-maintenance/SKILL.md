---
name: docs-index-maintenance
description: Reconcile MkDocs index.md files after Markdown files or folders are added, removed, or moved under docs/.
---

# Documentation Index Maintenance

Use this skill when files or folders inside `docs/` have been added, removed, moved, or when the user asks to repair documentation indexes.

## Goal

Keep category indexes accurate with the smallest safe change. Use the filesystem as the source of truth for what exists; do not ask the AI to reconstruct inventories from memory or rewrite every index.

## Workflow

1. Read the repository instructions that apply to `docs/` and inspect the current working tree. Do not overwrite or discard unrelated user changes.
2. Limit the inspection to the requested area when possible. For a full repair, inventory the documentation tree once:

   ```powershell
   git status --short -- docs
   Get-ChildItem -LiteralPath 'docs' -Recurse -File -Filter '*.md' |
       Select-Object -ExpandProperty FullName
   Get-ChildItem -LiteralPath 'docs' -Recurse -Directory |
       Select-Object -ExpandProperty FullName
   ```

   The Git status identifies pending additions, deletions, and moves; the file inventory catches existing content that may already be missing from an index. Ignore generated `site/` output.
3. Decide which indexes are affected:
   - Add a link for each new Markdown article to the `index.md` in its containing category.
   - Remove or update an article link when its target was deleted or moved.
   - Create a missing `index.md` for a content category that contains Markdown articles or indexed child categories.
   - Add a new category's `index.md` to its parent's index. Add top-level categories to `docs/index.md`.
   - Do not create indexes for asset-only folders such as image directories.
4. Reconcile links using direct children only: a category index lists its own Markdown articles (excluding `index.md`) and child category folders that have an `index.md`. Do not flatten nested categories into their parent index.
5. Preserve existing introductions, useful descriptions, custom ordering, admonitions, and unrelated links. Make only the link or index changes needed. Use descriptive link text, relative targets, and the exact filename casing; URL-encode spaces and other characters in link targets as needed.
6. Verify that every added link resolves to a file or index that exists, and that removed or moved files are no longer linked from affected indexes. Run the repository's required documentation checks, including `pip install -r requirements.txt` and `mkdocs build --strict`.
7. Report the created and modified files and the validation results. Mention any pre-existing working-tree changes left untouched.

## Efficient approach

For routine updates, start with `git status --short -- docs`, then inspect only the affected category index, its parent index, and `docs/index.md` when a top-level category changed. Use the recursive inventory only for a full repair or when Git status does not explain the missing links. Do not read every article, regenerate unaffected indexes, or add automation/scripts unless the user asks for that.
