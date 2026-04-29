# Anti-Generic Design Principles

When generating or evaluating UI designs, avoiding a "generic AI look" is crucial for creating a premium and memorable experience. Here are the core principles to follow and check for:

## 1. Avoid Default Color Palettes
*   **Generic:** Plain red, blue, green, or standard hex colors (`#FF0000`, `#0000FF`). Pure black (`#000000`) and pure white (`#FFFFFF`) can often feel stark.
*   **Premium:** Curated, harmonious palettes. Use HSL values to tailor colors, sleek dark modes (e.g., `#0f172a`), or rich, deep tones for backgrounds. Incorporate smooth gradients instead of flat colors.

## 2. Ditch Basic Typography
*   **Generic:** System default fonts like Arial, Times New Roman, or generic sans-serifs without consideration for weight or line height.
*   **Premium:** Modern typography from Google Fonts such as Inter, Roboto, Outfit, Poppins, or Playfair Display. Use distinct font weights (e.g., 300 for sleek body text, 700/800 for impactful headers). Ensure appropriate line height and letter spacing.

## 3. Embrace Depth and Layering (Glassmorphism & Shadows)
*   **Generic:** Flat, 2D boxes with solid borders and no depth.
*   **Premium:** Use Glassmorphism (backdrop-filter: blur) on semi-transparent cards to create depth. Apply subtle, multi-layered box shadows to make elements lift off the page, rather than harsh, solid drop shadows.

## 4. Prioritize Dynamic Micro-Animations
*   **Generic:** Static elements that don't react to user input. Instant hover state changes without transitions.
*   **Premium:** Smooth, subtle micro-animations. Elements should scale up slightly or shift colors gracefully on hover (using `transition: all 0.3s ease`). Add staggered entrance animations when elements scroll into view.

## 5. Implement Meaningful Layouts & White Space
*   **Generic:** Cluttered interfaces with tight margins, or completely symmetrical, boxy grid layouts that look like basic templates.
*   **Premium:** Generous use of padding and margin (whitespace) to let elements breathe. Asymmetrical or overlapping layouts that guide the user's eye and create visual interest.

## Checklist for Reviewing AI Designs:
- [ ] Are the colors custom and cohesive?
- [ ] Is the typography modern and well-proportioned?
- [ ] Do interactive elements have smooth hover transitions?
- [ ] Is there depth in the UI (shadows, blur effects)?
- [ ] Does the page feel dynamic and responsive rather than static?

By adhering to these principles, you ensure the design feels high-end, bespoke, and thoughtfully crafted.
