# Potts Relationship Context for webtrees

Potts Relationship Context adds relationship context to webtrees individual pages. It can show a relationship summary such as `Beryl Patricia Potts is your aunt.` and can add missing relationship labels to close-relative and associate events.

## Features

- Shows a relationship summary for the current individual.
- Can use the signed-in user's linked individual or favourite individual as the reference person.
- Supports a configured public reference person for signed-out visitors.
- Can fall back to the tree root individual when no reference person is available.
- Adds optional relationship labels to close-relative and associate events when webtrees has not already displayed the relationship.
- Provides a link to the built-in webtrees relationship path chart.
- Includes configurable display position, card style, label style and maximum generation search depth.
- Automatically blends with common webtrees themes and recognises Potts Modern.
- Includes Custom Module Manager update-service support via `latest-version.txt`.

## Requirements

- webtrees 2.2.x
- PHP version supported by your installed webtrees version

## Potts Biography compatibility

Version 0.1.1 retains the overall relationship summary but excludes `.potts-life-story` from fact-level relationship label scanning. Standard Facts and events labels are unchanged.

## Installation

1. Download the release ZIP from GitHub.
2. Unzip it.
3. Upload the `potts_relationship_context` folder to `modules_v4/potts_relationship_context`.
4. In webtrees, go to **Control panel → Modules**.
5. Enable **Potts Relationship Context**.
6. Open the module settings page and configure the reference person and display options.

## Configuration notes

For signed-in users, the best experience is usually to link each webtrees user account to their individual record. The module can then calculate relationships from the logged-in visitor to the current individual.

For public visitors, set a public reference individual XREF in the module settings, such as `I123`. The selected individual must be visible to signed-out visitors.

The maximum generation search depth can be increased for larger trees, but high values may be slower on very large sites.

## Privacy and data

This module does not include GEDCOM data, user data, logs, generated files or private family-tree content in the public release package. It stores configuration using normal webtrees module preferences.

## Support

Issues can be reported at:

https://github.com/PottsNet/potts-relationship-context/issues

## Licence

GPL-3.0-or-later.
