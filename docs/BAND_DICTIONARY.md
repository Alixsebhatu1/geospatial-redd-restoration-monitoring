# Six-Band GeoTIFF: Band Dictionary

## 1. Purpose

This document describes the intended structure of the six-band GeoTIFF produced for the Amhara REDD+ Geospatial Restoration Monitoring project.

The raster is intended to support comparison of vegetation conditions between the 2017 baseline and 2025 assessment periods.

**Important:** The definitions below are based on the band order and aliases in the available GEE export-script material. The actual contents of the exported GeoTIFF have not yet been independently verified. This is therefore a provisional band dictionary, not a final raster metadata specification.

## 2. Intended Band Definitions

| Band | Intended alias | Intended indicator | Unit | Verification status |
|---|---|---|---|---|
| Band 1 | NDVI_2017 | Baseline Normalized Difference Vegetation Index | Unitless | Provisional |
| Band 2 | VegPct_2017 | Baseline vegetation-cover percentage | Percent (%) | Provisional |
| Band 3 | NDVI_2025 | Assessment Normalized Difference Vegetation Index | Unitless | Provisional |
| Band 4 | VegPct_2025 | Assessment vegetation-cover percentage | Percent (%) | Provisional |
| Band 5 | NDVI_Change | Difference between assessment and baseline NDVI | Unitless | Provisional |
| Band 6 | VegCover_Change_pp | Change in vegetation-cover percentage | Percentage points (pp) | Provisional |

## 3. Indicator Definitions

### 3.1 Normalized Difference Vegetation Index (NDVI)

NDVI is calculated using the near-infrared and red spectral bands:

\[
NDVI = \frac{NIR-Red}{NIR+Red}
\]

For the Sentinel-2 workflow:

- NIR: B8
- Red: B4

NDVI values theoretically range from -1 to +1. Higher values generally indicate greater vegetation greenness, although interpretation depends on land cover, season, atmospheric conditions, and other factors.

### 3.2 Vegetation-Cover Percentage

The available GEE script uses an NDVI threshold of 0.30 to classify pixels into two groups:

- Vegetation: NDVI greater than 0.30.
- Below-threshold vegetation condition: NDVI less than or equal to 0.30.

The intended vegetation-cover percentage is:

\[
VegCover(\%) =
\frac{\text{Number of pixels above the NDVI threshold}}
{\text{Number of valid pixels}}
\times 100
\]

The exact threshold condition must be confirmed against the final processing script. In particular, the distinction between `gt(0.30)` and `gte(0.30)` must be resolved before publication.

This indicator represents the percentage of valid pixels exceeding the selected NDVI threshold. It should not automatically be interpreted as independently validated forest-cover percentage.

### 3.3 NDVI Change

The intended calculation is:

\[
NDVI\_Change = NDVI_{2025} - NDVI_{2017}
\]

Interpretation:

- Positive value: NDVI increased.
- Negative value: NDVI decreased.
- Zero: No numerical difference.

An increase in NDVI indicates increased spectral greenness, not necessarily confirmed restoration success.

### 3.4 Vegetation-Cover Change

The intended calculation is:

\[
VegCover\_Change\_{pp} =
VegPct_{2025} - VegPct_{2017}
\]

The unit is percentage points (pp), not percent change.

For example, an increase from 60% to 75% represents an increase of 15 percentage points.

## 4. Expected Band Order

According to the available GEE export-script material, the intended six-band order is:

1. NDVI_2017
2. VegPct_2017
3. NDVI_2025
4. VegPct_2025
5. NDVI_Change
6. VegCover_Change_pp

This order must be checked against the actual raster export construction and GeoTIFF metadata.

## 5. Required Verification Procedures

Before treating this dictionary as final, complete the following checks:

- [ ] Inspect the original GEE image-band construction.
- [ ] Confirm the exact band order used during export.
- [ ] Inspect the GeoTIFF band descriptions and metadata.
- [ ] Calculate independent statistics for all six bands.
- [ ] Check expected numerical ranges for each indicator.
- [ ] Compare Band 5 with Band 3 minus Band 1.
- [ ] Compare Band 6 with Band 4 minus Band 2.
- [ ] Verify NoData values and valid-pixel masks.
- [ ] Confirm that both monitoring periods use comparable processing.
- [ ] Verify the NDVI threshold boundary condition.
- [ ] Confirm that the final output corresponds to the cleaned 1,522-site dataset.

## 6. Interpretation and Limitations

NDVI and threshold-based vegetation-cover indicators are useful for monitoring vegetation conditions over time.

However, these indicators alone cannot establish:

- Tree survival rates.
- Tree species richness.
- Tree density.
- Verified forest restoration.
- The causal impact of a specific restoration intervention.

Field observations, independent validation, and additional ecological indicators are needed to support those conclusions.

## 7. Publication Status

**Document status:** Provisional band dictionary.

**Study area:** Amhara Region, Ethiopia.

**Monitoring periods:** 2017 baseline and 2025 assessment.

**Primary data source:** Sentinel-2 satellite imagery.

**Processing environment:** Google Earth Engine, QGIS, and Python.

The band definitions must remain provisional until the actual exported raster has been independently inspected and reconciled with the GEE processing workflow.