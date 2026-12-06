# ZooAtlas Interactive Model Audit

## Scope and evidence

This audit covers the Phase 1 model catalogue and its viewer components, source-figure references, focused Node tests, and desktop/mobile Playwright checks for navigation, cross-section selection, and a pathway step change. It is an implementation audit, not a scientific peer review or a claim that every interaction has been browser-validated.

## Current status

- The catalogue contains 20 models across all eight units.
- No model is a genuine 3D model.
- All 20 models remain marked as awaiting scientific review, visual-interaction verification, and production testing.
- Playwright coverage exercises model routing and history, cross-section available/pending selection, and one pathway step change on desktop Chromium and a mobile Chromium viewport. It does not establish that all controls work or that images and hotspot positions are scientifically accurate.
- Unit tests confirm that the Amphioxus plate has 32 normalized callout records corresponding to the source key. They do not verify each coordinate against the rendered plate. These markers identify the original numbered labels; they do not outline organs.
- The Amphioxus cross-section explorer has four body-region choices. Only the pharyngeal region currently has a dedicated section figure; the other three are explicitly pending.

## Model-by-model implementation snapshot

| Unit | Model | Current interaction and evidence boundary |
|---|---|---|
| I | Chordate body plan | Source-backed diagram with an anatomical guide; no verified organ-boundary overlay. |
| I | Balanoglossus internal anatomy | Source illustration and curriculum diagram with structure descriptions; figure-to-structure mapping has not been visually verified. |
| I | Tornaria metamorphosis | Stage selection; the larval figure is available, while transition and young-acorn-worm visuals are pending. |
| II | Amphioxus complete anatomy | Source-backed plate with 32 normalized callout records and structure/system controls. Coordinates have not been independently visually checked; callouts do not isolate organ layers. |
| II | Amphioxus transverse section | Four selectable body regions; only the pharyngeal section has a matching registered figure. Other regions show pending states. |
| II | Amphioxus filter feeding | Selectable process/pathway steps; scientific validation of the pathway sequence and its visual behavior remains pending. |
| II | Herdmania internal anatomy | Curriculum diagram and structure descriptions; no verified anatomy overlays. |
| II | Retrogressive metamorphosis | Stage selection with larval and adult figures; the intermediate transformation visual is pending. |
| III | Vertebrate classification atlas | Existing classification explorer, reused as the model's native interactive component. |
| III | Snake dentition and skull comparison | Figure with comparison controls; organism-specific skull correspondence has not been verified. |
| III | Dental formula explorer | Existing dental-formula explorer, reused as the model's native interactive component. |
| IV | Comparative vertebrate skeleton | Source plate with text-based comparison; organism-specific visual switching is not established. |
| IV | Jaw suspension evolution | Existing simulation plus a source illustration; taxon-specific figure correspondence and simulation behavior need review. |
| V | Ruminant stomach and rumination | Existing digestive simulation and source illustration; anatomical highlighting and scientific behavior need review. |
| VI | Countercurrent exchange | Existing exchange simulation; underlying physiological assumptions and interactive behavior need scientific review. |
| VI | Avian respiration | Selectable process steps and a curriculum diagram; two-cycle airflow animation is not established. |
| VII | Comparative vertebrate hearts | Existing heart simulation and comparative diagram; taxon-specific flow patterns need review. |
| VII | Aortic arch evolution | Existing aortic-arch explorer; source-backed comparative figure coverage is not established. |
| VII | Kidney succession | Stage selection over a composite plate; this is not a set of independent stage-specific illustrations, and opisthonephros is pending. |
| VIII | Comparative vertebrate brains | Existing brain comparison explorer and source illustration; anatomical accuracy and visual correspondence need review. |

## Interpretation

The library is a mix of study guides, existing domain-specific explorers/simulations, and selected visual controls. A selectable description or stage label alone does not demonstrate anatomical layer isolation, a changed cross-section, animated development, or 3D interaction. The available status fields intentionally remain pending until those behaviors and their scientific correspondence are tested.

## Recommended next validation

1. Visually verify or remove each Amphioxus callout coordinate against the original plate before describing those locations as verified.
2. Add interaction tests for each reusable viewer and representative native simulations, then expand coverage across all 20 model entries.
3. Source matching cross-section figures for the three pending regions; keep those choices explicitly pending until matching assets are available.
4. Review pathway sequences and comparative claims against cited scientific sources before marking any model scientifically reviewed.
5. Add stage-specific illustrations where a selected developmental stage is expected to change the figure. Do not label static composite plates as animation.
