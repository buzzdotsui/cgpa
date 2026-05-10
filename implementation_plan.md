# CGPA Goal Planner Feature Implementation

This plan outlines how I will build the requested "Target CGPA Planner" feature, which reverses the current projector logic to tell users exactly what GPA they must average to hit a specific long-term target (e.g., First Class).

## Background
Currently, the "Projector" asks the user: *What GPA do you plan to get next semester?* and tells them their *Future CGPA*.
The new feature will act as a **Goal Planner**. It asks: *What is your Dream CGPA?* and *How many credits do you have left?* and tells them the **Exact Average GPA** they need to maintain across those remaining credits.

## Proposed Changes

### [MODIFY] `src/ui.js`
- Upgrade the `#projector` section to feature a two-column grid (or two distinct cards stacked vertically on mobile).
- **Card 1 (Existing):** "Predict Future CGPA" (Target GPA -> Resulting CGPA).
- **Card 2 (NEW):** "Set CGPA Goal" (Dream CGPA + Remaining Credits -> Required Average GPA).
- Add inputs: `#goal-cgpa` and `#goal-credits`.
- Add button: `#goal-calc-btn`.
- Add output div: `#goal-result`.

### [MODIFY] `src/main.js`
- Implement the exact mathematics for the new Goal Planner:
  1. `Required Total Quality Points = Target CGPA * (Current Credits + Remaining Credits)`
  2. `Required Future Quality Points = Required Total Quality Points - Current Quality Points`
  3. `Required Average GPA = Required Future Quality Points / Remaining Credits`
- Bind a click listener to `#goal-calc-btn`.
- Implement dynamic edge-case handling:
  - If `Required Average GPA > 5.0`: Display a styled error stating "Mathematically Impossible!" because they need higher than a 5.0.
  - If `Required Average GPA < 0`: Display a success message stating "Goal already secured!" because they can get straight F's and still hit their target.
  - Otherwise, display the exact required GPA with a beautiful UI highlight.

## Verification Plan
1. Add a sample semester with 20 credits and a 3.0 GPA.
2. In the new "Set CGPA Goal" card, enter `4.5` (First Class) and `80` remaining credits.
3. Verify the math is correct and the UI cleanly displays the required average GPA without breaking the layout on mobile.
4. Test edge cases (e.g., inputting a goal of 5.0 after getting a 2.0 to trigger the "Mathematically Impossible" block).
