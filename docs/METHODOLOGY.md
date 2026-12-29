# Methodology: Amhara REDD+ Geospatial Restoration Monitoring

## 1. Overview and Study Design

This project applies satellite-based geospatial analysis to monitor vegetation conditions across REDD+ restoration sites in the Amhara Region of Ethiopia.

The analysis compares two monitoring periods:

- Baseline: 2017
- Assessment: 2025

The primary indicator is the Normalized Difference Vegetation Index (NDVI), derived from Sentinel-2 multispectral imagery.

The workflow combines spatial data preparation, satellite image preprocessing, vegetation-index calculation, temporal comparison, zonal statistics, and map-based reporting.

The analysis describes changes in vegetation greenness. It does not independently establish ecological restoration success or causal impacts.

## 2. Restoration-Site Data Preparation

### 2.1 Source and cleaned datasets

The original restoration-site inventory contained 1,524 features.

A subsequent cleaning process produced a monitoring dataset containing 1,522 polygon features.

Two exclusions are documented in the project history:

- Segedu daget: explicitly excluded from cleaned monitoring outputs.
- Sema_musa: excluded because of an unusable or empty geometry.

The cleaned dataset provides the intended spatial sampling units for site-level monitoring.

### 2.2 Spatial quality checks

The site-data preparation process includes the following quality-assurance requirements:

- Check unique site identifiers.
- Identify duplicate records.
- Inspect null and empty geometries.
- Validate polygon geometry.
- Check coordinate reference systems.
- Review study-area containment.
- Document exclusions and reasons.
- Reconcile vector, CSV, and raster feature counts.

The cleaned dataset count of 1,522 is documented in the project history. Reproducible validation of all final outputs remains necessary.


## 3. Satellite Data and Image Preprocessing

### 3.1 Satellite data

The project documents a Sentinel-2-based vegetation monitoring workflow using Google Earth Engine.

The documented monitoring approach uses the following spectral inputs:

| Band | Sentinel-2 band | Purpose |
|---|---|---|
| Red | B4 | Red reflectance for NDVI |
| Near-infrared | B8 | Near-infrared reflectance for NDVI |
| Scene Classification | SCL | Intended cloud, shadow, and invalid-pixel masking |

The Sentinel-2 Surface Reflectance Harmonized collection is identified in the project methodology. However, the exact collection ID and original image-processing implementation have not been independently verified from the public repository scripts.

### 3.2 Monitoring periods

The monitoring design uses:

- 2017 as the baseline period.
- 2025 as the assessment period.

Annual median compositing and calendar-year filtering are documented as the intended processing approach. However, the exact acquisition-date filters, image counts, and composite-generation procedure cannot currently be reproduced from the available public analysis script.

### 3.3 Cloud and shadow masking

The project methodology records the use of the Sentinel-2 Scene Classification Layer (SCL) for cloud, shadow, and invalid-pixel masking.

The documented exclusion classes are:

| SCL class | Description |
|---|---|
| 0 | No data |
| 1 | Saturated or defective |
| 3 | Cloud shadow |
| 8 | Cloud, medium probability |
| 9 | Cloud, high probability |
| 10 | Thin cirrus |
| 11 | Snow or ice |

These classes describe the documented masking approach. The exact implementation, including any scene-level cloud-percentage filter, remains unverified because the original Sentinel-2 preprocessing script is not included in the public repository.

### 3.4 Processing reproducibility status

The public GEE analysis script reads an existing six-band monitoring raster. It does not reconstruct the original Sentinel-2 image collections, annual composites, or cloud-masking operations.

Consequently, the satellite preprocessing details above should be treated as documented project methodology rather than independently reproducible processing steps.

The original processing script, collection identifiers, acquisition-date filters, and image metadata are required to fully reproduce this stage.

## 4. NDVI Calculation

The Normalized Difference Vegetation Index is calculated as:

\[
NDVI = \frac{NIR-Red}{NIR+Red}
\]

For Sentinel-2:

\[
NDVI = \frac{B8-B4}{B8+B4}
\]

NDVI is dimensionless and theoretically ranges from -1 to +1.

Higher values generally indicate greater vegetation greenness. Interpretation depends on vegetation type, season, rainfall, land cover, soil background, and image quality.

Invalid pixels and undefined denominators must be handled consistently.

## 5. Vegetation-Condition Classification

The documented GEE workflow uses an NDVI threshold of 0.30.

The verified classification is:

- Green group: NDVI greater than or equal to 0.30.
- Red group: NDVI less than 0.30.

The vegetation-cover percentage is calculated as:

\[
VegCover(\%) =
\frac{\text{Valid pixels with NDVI greater than or equal to 0.30}}
{\text{All valid pixels}}
\times 100
\]

This is a threshold-based vegetation-condition indicator. It is not automatically a validated forest-cover classification.

The classification operator is verified against the public GEE analysis scripts: values equal to 0.30 belong to the Green group.
## 6. Temporal Change Analysis

### 6.1 NDVI change

The intended calculation is:

\[
\Delta NDVI = NDVI_{2025} - NDVI_{2017}
\]

Interpretation:

- Positive values indicate increased NDVI.
- Negative values indicate decreased NDVI.
- Zero indicates no numerical difference between the compared values.

### 6.2 Vegetation-cover change

The intended calculation is:

\[
\Delta VegCover = VegPct_{2025} - VegPct_{2017}
\]

The result is expressed in percentage points (pp).

For example, an increase from 60% to 75% represents an increase of 15 percentage points.

### 6.3 Comparability requirements

Both monitoring periods should use comparable:

- Satellite data collections.
- Image preprocessing and cloud masking.
- Compositing procedures.
- NDVI calculations.
- Spatial analysis scales.
- NoData and valid-pixel rules.

Independent calculations should verify the exported change indicators.

## 7. Site-Level Spatial Statistics

Restoration-site polygons provide the spatial units for zonal analysis.

The documented workflow uses zonal mean statistics to summarize raster indicators within site boundaries.

Potential indicators include:

- Site area in hectares.
- Mean NDVI for 2017.
- Mean NDVI for 2025.
- NDVI difference.
- Vegetation-cover percentage for each period.
- Vegetation-cover change in percentage points.

The available script uses a nominal analysis scale of 30 metres for zonal reduction.

The final implementation should document valid-pixel counts, NoData handling, minimum sample requirements, and the treatment of small or partially covered polygons.

## 8. Woreda-Level and Intervention-Level Reporting

Site-level results can be grouped by administrative and intervention attributes.

Potential reporting dimensions include:

- Woreda.
- Restoration intervention type.
- Site.
- Monitoring period.

Woreda-level summaries should specify whether they represent:

- An arithmetic mean of site-level statistics.
- An area-weighted mean.
- Statistics calculated from pooled valid pixels.

These methods can produce different results and must not be treated as interchangeable.

## 9. Software and Processing Environment

| Tool | Role |
|---|---|
| Google Earth Engine | Satellite imagery access, preprocessing, NDVI calculation, and spatial analysis |
| QGIS | Raster inspection, spatial visualization, cartographic design, and map production |
| Python | Data processing, quality checks, tabular analysis, and reproducibility support |
| Git and GitHub | Version control, documentation, and publication of approved materials |

## 10. Limitations and Uncertainty

Satellite-derived NDVI is influenced by:

- Seasonal vegetation dynamics and phenology.
- Rainfall and climatic variability.
- Soil background and mixed pixels.
- Topography and illumination.
- Cloud contamination and image availability.
- Differences in valid-pixel coverage.
- Spatial resolution and polygon size.

NDVI change alone cannot establish:

- Tree survival rates.
- Tree density.
- Species richness or composition.
- Biomass change.
- Verified forest restoration.
- Causal impacts of individual restoration interventions.

Field measurements, independent validation data, and complementary indicators are necessary for these assessments.

## 11. Reproducibility and Verification Status

The project documents a 2017-2025 Sentinel-2 monitoring workflow and a cleaned inventory of 1,522 restoration-site polygons.

The following items require confirmation against the final executed scripts and outputs:

- Exact image acquisition and compositing windows.
- Final image collection and cloud-filter settings.
- Reflectance scaling and processing details.
- Independent ecological validation of the NDVI threshold and its interpretation.
- Actual raster band identities and order.
- Independent consistency of temporal change bands.
- Site-level valid-pixel coverage.
- Reconciliation of vector, CSV, and raster outputs.

The methodology is documented but has not yet been fully independently reproduced.

---

**Project:** Amhara REDD+ Geospatial Restoration Monitoring

**Study area:** Amhara Region, Ethiopia

**Monitoring periods:** 2017 baseline and 2025 assessment

**Primary indicator:** Normalized Difference Vegetation Index (NDVI)

**Document status:** Methodology documentation; verification items remain open.
