# Drop story slide art here

This folder is intentionally empty — DivisionQuest ships with a placeholder
frame (see `StoryImagePlaceholder` in `src/features/story/StoryPhase.jsx`)
until real illustrations are ready.

When art is ready, name the four files to match `STORY_SLIDES` order in
`src/features/story/storyScripts/slides.js`:

    1.png   — Max's Mango Muddle (the muddled mango stack)
    2.png   — Sophie remembers the multiplication fact
    3.png   — Flip the Fox explains the fact family
    4.png   — Max tells the customer / hands Sophie a mango

Recommended size: 660 × 210 px (landscape), object-fit: cover — this matches
`.story-image-full`'s desktop frame exactly (steps to 175px at ≤768px and
140px at ≤480px automatically via the existing CSS breakpoints).

Then swap `StoryImagePlaceholder` for an `<img>` with the same onError →
placeholder fallback pattern used in the reference module (see TRD §10.3).
