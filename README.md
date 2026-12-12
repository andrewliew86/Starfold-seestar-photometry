# Starfold - Seestar photometry

[Open Starfold](https://andrewliew86.github.io/Starfold-seestar-photometry/) and select **Import CSV**. Files stay in your browser. Empty files are skipped.

Open index.html in Edge, Firefox or Chrome. No server, installation or internet connection required. The opening SX Phe example is synthetic. Reloading discards imported data and resets the example.

1. Select Import CSV and choose all your Seestar Magnitude_*.csv files together. Use UTF-8 with comma, semicolon or tab delimiters. Required fields are Name, EXP start(JD), EXP end(JD), Mag(obs), Mag(err) and SNR. Include EXP start for dates.
2. Choose a star. Inspect each session for outliers or abrupt jumps. The orange median only smooths the display. The range uses raw retained extremes and is sensitive to outliers.
3. Select All sessions. Adjust settings and click Apply. Defaults target short pulsators like SX Phe. Try a different period interval for other stars. The default cuts are SNR ≥ 20 and 0 < error < 0.3 mag. Duplicate midpoints per target are removed after filtering.
4. In Periodogram click a peak to fold there. Compare with another period by entering minutes in Phase fold and pressing Enter. For the example try 79.2 and 61.9. Look for a tight band with observations across the entire cycle. Try doubling the period for alternating minima.
5. Export downloads the frequency grid from Periodogram or the filtered observations from either other tab. The fold period in the export follows your manual selection. The summary always reports the strongest grid peak.

## Scope

Uses observed magnitudes supplied by Seestar. No FITS reduction, reference-star calibration, barycentric time correction or formal significance tests. The weighted sinusoid has a shared frequency and independent date intercepts. Inverse variance weights use reported errors. Power is the proportional drop in weighted residual sum of squares versus constant levels by date. Date boundaries can split an overnight run. Sparse sampling and long gaps can make multiple periods plausible. The grid targets 12 samples per inverse baseline, capped at 50,000 intervals and approximately 20 million observation-frequency pairs. For very large datasets select a shorter session. The star animation plays one illustrative cycle in eight seconds.

## Developer notes

All runtime code lives in index.html with no third-party dependencies. Run node test.cjs for a numerical smoke test using simulated CSVs and stubbed browser controls. Keep index.html at repository root for GitHub Pages. Keep personal observations outside any published repository.
