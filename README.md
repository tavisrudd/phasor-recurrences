# Minimum Recurrence Width for the Moments of a Planar Walk with Prescribed Step Lengths

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25156682-blue.svg)](https://doi.org/10.5281/zenodo.25156682) · Originally published 2026-12-13 ([10.5281/zenodo.25156683](https://doi.org/10.5281/zenodo.25156683))

Tavis Rudd · December 2026

[Manuscript (PDF)](https://tavisrudd.github.io/phasor-recurrences/main.pdf) · [Visual guide (PDF)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf) · [TeX source](main.tex) · [Build](#building-the-paper)

We prove an exact formula for the minimum width of a polynomial recurrence
for the moments of squared displacement in a planar walk with independent
uniform directions. Group the steps of equal length. Count the choices
of how many steps to reverse in each group that leave a positive signed
sum. This count is the minimum width, even when several choices give
the same sum. Each such choice forces a factor in the leading polynomial
of every recurrence. To distinguish coincident sums we use continuation
around zero in a Bessel system, where changing one sign still identifies
the length that changed. The same count plus one gives the minimum number
of terms, even if gaps between shifts are allowed.

## Visual companion

Two signed walks finish at the same point. Would one more distinct endpoint make the recurrence longer? Try changing one length and count the roots that move.

This [seven-plate guide](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf) follows *Minimum Recurrence Width for the Moments of a Planar Walk with Prescribed Step Lengths*. Stacked marks count choices among equal lengths. The paper supplies the analytic argument that preserves their multiplicities even when leading terms cancel.

[![Cover. Five independent steps and their vector sum determine the random distance whose moments are studied.](visual_proof/pages/page-1.png)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf)

<p>
<a id="proof-thumbnails" name="proof-thumbnails"></a><a name="user-content-proof-thumbnails"></a>
<a href="https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=2"><img src="visual_proof/pages/page-2.png" width="110" alt="Go to proof plate 1"></a>
<a href="https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=3"><img src="visual_proof/pages/page-3.png" width="110" alt="Go to proof plate 2"></a>
<a href="https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=4"><img src="visual_proof/pages/page-4.png" width="110" alt="Go to proof plate 3"></a>
<a href="https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=5"><img src="visual_proof/pages/page-5.png" width="110" alt="Go to proof plate 4"></a>
<a href="https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=6"><img src="visual_proof/pages/page-6.png" width="110" alt="Go to proof plate 5"></a>
<a href="https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=7"><img src="visual_proof/pages/page-7.png" width="110" alt="Go to proof plate 6"></a>
<a href="https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=8"><img src="visual_proof/pages/page-8.png" width="110" alt="Go to proof plate 7"></a>
</p>

<details>
<summary><strong>Show or hide all 7 plates</strong></summary>

<a id="proof-plate-1" name="proof-plate-1"></a><a name="user-content-proof-plate-1"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 1. For (1,1,2,2,4) five positive frequencies carry eight occupations. For (3,1,1,1,10) seven positive frequencies carry eight occupations.](visual_proof/pages/page-2.png)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=2)

<a id="proof-plate-2" name="proof-plate-2"></a><a name="user-content-proof-plate-2"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 2. Two parity steps produce an output and a new state, bounding the width by the dimension of the image.](visual_proof/pages/page-3.png)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=3)

<a id="proof-plate-3" name="proof-plate-3"></a><a name="user-content-proof-plate-3"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 3. Averaging separates distinct frequencies. A correction shrinking to zero places each component in the closed kernel.](visual_proof/pages/page-4.png)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=4)

<a id="proof-plate-4" name="proof-plate-4"></a><a name="user-content-proof-plate-4"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 4. The changes in frequency single out the moves for each distinct length even when the sums coincide.](visual_proof/pages/page-5.png)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=5)

<a id="proof-plate-5" name="proof-plate-5"></a><a name="user-content-proof-plate-5"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 5. Each shift contributes one power of the variable in the leading polynomial.](visual_proof/pages/page-6.png)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=6)

<a id="proof-plate-6" name="proof-plate-6"></a><a name="user-content-proof-plate-6"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 6. Three independent series at one frequency force three distinct exponents and a triple root.](visual_proof/pages/page-7.png)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=7)

<a id="proof-plate-7" name="proof-plate-7"></a><a name="user-content-proof-plate-7"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 7. Lengthening one step splits the double root without saving a shift despite cancellation in the original walk.](visual_proof/pages/page-8.png)](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf#page=8)

</details>

## Building the paper

With Nix flakes enabled, run `make check` in this directory to rebuild
in a temporary directory and compare the PDF byte for byte. Run
`make update` to regenerate the tracked PDF.

Run `make -C visual_proof check` to rebuild the visual guide and compare
its PDF and all page images byte for byte. Run
`make -C visual_proof update` to regenerate them.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *Minimum Recurrence Width for the Moments of a Planar Walk with Prescribed Step Lengths*, December 2026.

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
