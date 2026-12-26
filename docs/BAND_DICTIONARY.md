# Six-Band GeoTIFF: Band Dictionary

## 1. Purpose

This document defines the six-band GeoTIFF used in the Amhara REDD+
Geospatial Restoration Monitoring project.

The raster supports comparison of vegetation conditions between the
2017 baseline and 2025 assessment periods.

The band mapping and change-band arithmetic have been independently
checked against the available analysis script and exported GeoTIFF.
However, the original Sentinel-2 preprocessing and source-image
provenance have not been independently reproduced.

## 2. Verified Band Definitions

| Band | Indicator | Description | Unit | Verification status |
|---|---|---|---|---|
| Band 1 | NDVI_2017 | Baseline Normalized Difference Vegetation Index | Unitless | Verified |
| Band 2 | Cover_2017 | Baseline vegetation cover derived from the NDVI threshold | Percent (%) | Verified |
| Band 3 | NDVI_2025 | Assessment Normalized Difference Vegetation Index | Unitless | Verified |
| Band 4 | Cover_2025 | Assessment vegetation cover derived from the NDVI threshold | Percent (%) | Verified |
| Band 5 | NDVI_Change | Band 3 minus Band 1 | Unitless | Arithmetic verified |
| Band 6 | Cover_Change | Band 4 minus Band 2 | Percentage points (pp) | Arithmetic verified |

The band mapping is consistent with the available GEE analysis code
and independent raster inspection.

## 3. Indicator Definitions

### 3.1 Normalized Difference Vegetation Index (NDVI)

NDVI is calculated using near-infrared and red spectral reflectance:

\[
NDVI = \frac{NIR-Red}{NIR+Red}
\]

For Sentinel-2:

- NIR: Band B8
- Red: Band B4

NDVI theoretically ranges from -1 to +1. Higher values generally
indicate greater vegetation greenness, although interpretation
depends on land cover, season, atmospheric conditions, and other factors.

The original image preprocessing and compositing workflow has not
been independently reproduced from the public repository.

### 3.2 NDVI Threshold and Vegetation Cover

The analysis uses an NDVI threshold of 0.30.

The classification rule is:

- Green: NDVI >= 0.30.
- Red: NDVI < 0.30.

The vegetation-cover percentage is calculated as:

\[
Cover(\%) =
\frac{\text{Valid pixels with NDVI >= 0.30}}
{\text{Total valid pixels}}
\times 100
\]

The threshold boundary condition is confirmed in the available
analysis code.

This indicator represents the proportion of valid pixels meeting
the selected NDVI threshold. It should not automatically be
interpreted as independently validated forest-cover percentage.

### 3.3 NDVI Change

The calculation is:

\[
NDVI\_Change = NDVI_{2025} - NDVI_{2017}
\]

Interpretation:

- Positive value: NDVI increased.
- Negative value: NDVI decreased.
- Zero: No numerical difference.

Independent raster validation found a maximum absolute difference
of approximately 0.0000000596 between Band 5 and the calculation
Band 3 minus Band 1. This is consistent with Float32 precision.

An increase in NDVI indicates increased spectral greenness, not
necessarily confirmed restoration success.

### 3.4 Vegetation-Cover Change

The calculation is:

\[
Cover\_Change = Cover_{2025} - Cover_{2017}
\]

The unit is percentage points (pp), not percent change.

For example, an increase from 60% to 75% represents an increase
of 15 percentage points.

Independent raster validation found exact agreement between
Band 6 and Band 4 minus Band 2.

## 4. Raster Characteristics

The inspected six-band GeoTIFF has the following characteristics:

| Property | Verified value |
|---|---|
| Dimensions | 5,948 × 5,383 pixels |
| Number of bands | 6 |
| Data type | Float32 |
| CRS | EPSG:4326 |
| Nominal pixel size | Approximately 30 m |
| NoData metadata | No explicit GDAL NoData value |

The raster uses NaN values for cells without valid observations.
A separate valid-pixel mask was also inspected during QA.

## 5. Independent Verification Results

The following checks have been completed:

- [x] Confirm band mapping against the available analysis code.
- [x] Inspect raster dimensions, data type, and CRS.
- [x] Calculate independent statistics for all six bands.
- [x] Check expected numerical ranges.
- [x] Compare Band 5 with Band 3 minus Band 1.
- [x] Compare Band 6 with Band 4 minus Band 2.
- [x] Verify NaN values and the separate valid-pixel mask.
- [x] Confirm the NDVI threshold boundary condition in the analysis code.
- [x] Check spatial intersection of finite raster pixels with the cleaned
      1,522-site polygons using an all-touched rasterization test.

The maximum absolute difference for Band 5 arithmetic was approximately
0.0000000596, consistent with Float32 precision. Band 6 arithmetic
matched exactly.

The spatial overlay test confirmed that every finite raster pixel
intersects at least one cleaned restoration-site polygon under the
all-touched rule. This does not establish unique pixel assignment
to individual sites.

## 6. Interpretation and Limitations

NDVI and threshold-based vegetation-cover indicators are useful for
monitoring vegetation conditions over time.

However, these indicators alone cannot establish:

- Tree survival rates.
- Tree species richness.
- Tree density.
- Independently verified forest restoration.
- The causal impact of a specific restoration intervention.

Field observations, independent validation, and additional ecological
indicators are needed to support those conclusions.

The original Sentinel-2 image collection, cloud masking, annual
compositing, and raster-generation workflow have not been independently
reproduced from the public repository. Therefore, the mathematical
consistency of the exported bands does not independently establish
the scientific validity of the source imagery or processing.

## 7. Publication Status

**Document status:** Band mapping and arithmetic independently verified;
source-image provenance and preprocessing remain unverified.

**Study area:** Amhara Region, Ethiopia.

**Monitoring periods:** 2017 baseline and 2025 assessment.

**Primary data source:** Sentinel-2 satellite imagery, as documented
by the project.

**Processing environment:** Google Earth Engine, QGIS, and Python.

The verified band definitions may be used to interpret the exported
GeoTIFF. Scientific interpretation of vegetation change must retain
the limitations described in this document.
