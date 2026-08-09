# Cricket Scorecard Architect

Letâ€™s architect this. To get the highest quality, production-ready output from an AI UI generator like Lovable, the prompt needs to be extremely deliberate. We must explicitly define the structural hierarchy, the visual aesthetic (referencing the layouts in your screenshots), and the strict data-binding rules governed by your GCS bucket schema.

Here is the engineered prompt. You can copy and paste this directly into Lovable.

ðŸ The UI Generator Prompt

Role & Objective: Act as a Principal Front-End Engineer and UI Designer. Your task is to generate a responsive, production-ready Cricket Match Scorecard component using React and Tailwind CSS. The interface must reflect the premium, high-contrast aesthetics seen on top-tier sports broadcasting platforms (similar to Major League Cricket or international match centers).

Global Theming & Typography:

Use a clean, crisp sans-serif font (e.g., Inter or Roboto).

Implement a unified card-based layout with a white or off-white background for the scorecard tables, utilizing subtle gray borders to separate rows.

Use distinct font weights: Bold for active/on-strike players, totals, and column headers; regular for secondary text (like dismissal info).

Component Hierarchy & Layout:

1. Innings Header (Flex Container):

Left side: Team Name and Innings (e.g., "WASHINGTON FREEDOM - 2ND INNINGS").

Right side: Total Score, Wickets, Run Rate, and Overs (e.g., "175/5 (8.75) 20 Overs"). Emphasize the score and wickets with a larger, bolder font.

2. Batting Card (Data Table):

Grid/Table Columns: Batter | Dismissal | R (Runs) | B (Balls) | 4s | 6s | SR (Strike Rate).

Batter Column: Include a circular placeholder for the Avatar Photo, the player's full name, and support for conditional badges like (C) for Captain and (WK) for Wicketkeeper. Support an optional Batting Hand pill (e.g., RHB/LHB) next to the name.

Dismissal Column: Display the dismissal string (e.g., "c KIERON POLLARD b TRENT BOULT") in a muted, smaller text directly below or beside the batter's name. Use "not out" for active batters.

Highlighting: Give the current "on-crease" batters a subtle background highlight or a bolder font weight.

3. Extras & Totals:

Directly beneath the batting rows, include an "Extras" row detailing the breakdown (e.g., "10 (4b, 1lb, 1nb, 4wd)").

Follow this with a high-contrast "TOTAL" banner row that spans the table, summarizing the Runs/Wickets, Overs, Run Rate, and total boundaries.

4. Contextual Data Footer:

Did Not Bat: A simple, comma-separated inline text list of players who did not take the crease.

Fall of Wickets (FOW): Display this as a visually distinct horizontal list or timeline format: "Score/Wickets (Batter Name, Over.Ball)" (e.g., "1 - 0 (MITCHELL OWEN, 0.1 Ov)").

5. Bowling Card (Data Table):

Grid/Table Columns: Bowler (Avatar + Name) | O (Overs) | MD (Maidens) | R (Runs) | W (Wickets) | ECO (Economy) | 0s | 4s | 6s | WD | NB.

Style the bowler rows similarly to the batter rows for UI consistency.

Mock Data & Prop Binding Architecture:

Design the components to accept arrays of objects.

Map the Batter's runs to a score key, balls to ball, 4s to four_x, and 6s to six_x.

Map the Bowler's maidens to medians and economy to a rate key.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2b22207c-c173-4976-87a6-2a57929973c7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
