# Quality Assurance and Reproducibility



## 1. Purpose



This document defines the quality assurance (QA) procedures for the Amhara REDD+ geospatial restoration monitoring workflow. It establishes checks for spatial data, satellite-derived indicators, raster products, site-level statistics, and reporting outputs.



The checklist distinguishes checks completed with available evidence from checks that still require independent verification.



## 2. Site Data Quality Checks



- [ ] Verify original and final site-feature counts against the source inventory.

- [ ] Confirm uniqueness of site identifiers.

- [ ] Identify and resolve duplicate identifiers.

- [ ] Check null and empty geometries.

- [ ] Validate geometry types and repair outcomes.

- [ ] Confirm coordinate reference system (CRS) for all vector outputs.

- [ ] Check study-area containment.

- [x] Document the two site exclusions: Segedu daget and Sema_musa.

- [ ] Reconcile site counts between vector, CSV, and raster outputs.



**Documented dataset history:** The original inventory contained 1,524 features. The cleaned monitoring dataset contains 1,522 polygon features after the two documented exclusions. Further independent reconciliation of all deliverables remains open.

### 2.1 Spatial overlap correction

The 1,522-site polygon dataset underwent a documented spatial overlap correction. Smaller original polygons received priority over larger overlapping polygons; deterministic tie-breakers were applied where needed. The correction preserved all 1,522 site records and the overall spatial footprint. Final validation confirmed zero remaining polygon overlaps in the authoritative EPSG:32637 output.

See [Spatial Overlap Cleaning QA Report](SPATIAL_OVERLAP_CLEANING_QA_REPORT.md) for the methodology, validation results, limitations, and supporting audit details.

## 3. Satellite Imagery Quality Checks



- [ ] Confirm Sentinel-2 collection and processing level.

- [x] Confirm monitoring periods from the analysis script: 2017 baseline and 2025 assessment.

- [ ] Independently verify cloud and shadow masking rules.

- [ ] Check image availability and seasonal comparability.

- [ ] Independently verify spectral band selection and NDVI calculation.

- [ ] Inspect missing pixels and masked areas.

- [ ] Document image counts and compositing methods.



The monitoring years are confirmed in the source analysis script. This does not, by itself, establish that the two periods have equivalent image availability, seasonal conditions, or compositing quality.



## 4. Raster Quality Checks



### 4.1 Raster structure and spatial alignment



- [x] Confirm raster dimensions: 5,948 columns x 5,383 rows.

- [x] Confirm six data bands in the exported GeoTIFF.

- [x] Confirm CRS: EPSG:4326.

- [x] Confirm that the one-band mask has the same dimensions, geotransform, and projection as the six-band raster.

- [ ] Independently verify the raster extent and pixel alignment against the source site geometries.



The raster geotransform is:



`(38.46927406407757, 0.00026949458523585647, 0.0, 11.787693158216362, 0.0, -0.00026949458523585647)`



### 4.2 Verified band dictionary



The source analysis script, `gee/scripts/01_site_and_woreda_analysis.js`, confirms the following band definitions:



| Band | Indicator | Period / calculation |

|---|---|---|

| B1 | NDVI_2017 | Baseline NDVI |

| B2 | Cover_2017 | Baseline vegetation cover (%) |

| B3 | NDVI_2025 | Assessment NDVI |

| B4 | Cover_2025 | Assessment vegetation cover (%) |

| B5 | NDVI_Change | NDVI_2025 − NDVI_2017 |

| B6 | Cover_Change | Cover_2025 − Cover_2017 |



- [x] Verify band order against the source script.

- [x] Confirm the meaning of all six exported bands.

- [x] Confirm the baseline and assessment years represented by the bands.



Cover change is expressed in percentage points because it is the difference between two vegetation-cover percentages.



### 4.3 Mask and valid-pixel coverage



The aligned one-band mask contains the following pixel counts:



| Mask value | Meaning | Pixel count |

|---|---|---:|

| 0 | Background | 28,657,197 |

| 1 | Valid study-area pixels | 2,444,895 |

| 255 | Mask NoData | 915,992 |

| **Total** | **Raster grid** | **32,018,084** |



- [x] Confirm mask dimensions and spatial alignment.

- [x] Confirm mask values and pixel counts.

- [x] Confirm 2,444,895 finite pixels in each of the six bands within mask value 1.

- [x] Confirm zero NaN pixels in each band within mask value 1.

- [x] Confirm zero finite pixels in each band within mask value 0.

- [x] Verify six-band raster values where the mask is 255; all 915,992 pixels contain NaN in every band.

- [ ] Confirm the final valid-pixel coverage and site-level sample sizes independently for all reporting outputs.



**Important limitation:** The six-band raster has no declared GDAL NoData value for its bands. Independent inspection confirmed that all 915,992 pixels identified as mask NoData (255) contain NaN in every band. The 28,657,197 background pixels (mask 0) also contain NaN in every band. All 2,444,895 valid study-area pixels (mask 1) contain finite values in all six bands. Although pixel values are verified, GDAL NoData metadata remains unset.



### 4.4 Raster statistics



The following statistics were obtained from the six-band GeoTIFF:



| Band | Minimum | Maximum | Mean | Standard deviation |

|---|---:|---:|---:|---:|

| B1 — NDVI 2017 | -0.458882 | 1.000000 | 0.413246 | 0.156367 |

| B2 — Cover 2017 (%) | 0.000000 | 100.000000 | 73.293086 | 44.242877 |

| B3 — NDVI 2025 | -0.144456 | 0.898415 | 0.388373 | 0.137835 |

| B4 — Cover 2025 (%) | 0.000000 | 100.000000 | 70.574237 | 45.570833 |

| B5 — NDVI change | -0.920470 | 0.738800 | -0.024873 | 0.068523 |

| B6 — Cover change | -100.000000 | 100.000000 | -2.718849 | 35.409430 |



The raster statistics report a valid percentage of approximately 7.636%, corresponding to the study-area pixel proportion of the full raster grid.



These are raster-level descriptive statistics. They should not be interpreted as site-level or woreda-level summary statistics.



### 4.5 Independent change-band verification



The exported change bands were checked against independently calculated differences using the valid study-area pixels (mask value 1).



**NDVI change**



`NDVI_Change = NDVI_2025 - NDVI_2017`



The independently calculated difference was compared with B5.



- [x] Verify that B5 corresponds to B3 minus B1.

- [x] Confirm agreement within Float32 rounding tolerance.

- [x] Record mean absolute difference between the two calculations: approximately 0.0000000117.



The maximum absolute discrepancy was approximately 0.0000000596, consistent with Float32 numerical precision.



**Vegetation-cover change**



`Cover_Change = Cover_2025 - Cover_2017`



The independently calculated difference was compared with B6.



- [x] Verify that B6 corresponds to B4 minus B2.

- [x] Confirm exact agreement for all tested valid study-area pixels.



### 4.6 Remaining raster checks



- [x] Verify raster values corresponding to mask NoData value 255; all six bands contain NaN at these pixels.

- [ ] Confirm comparable image processing and compositing between monitoring periods.

- [ ] Independently verify raster extent and coverage against the cleaned site geometries.

- [ ] Reconcile raster coverage and sample sizes with site-level outputs.



## 5. Statistical and Reporting Checks



- [ ] Report the number of valid sites for each indicator.

- [ ] Verify site-level and woreda-level aggregation.

- [ ] Check area calculations and percentage denominators.

- [ ] Distinguish NDVI greenness from forest/non-forest classification.

- [ ] Document uncertainty, limitations, and validation requirements.

- [ ] Avoid interpreting NDVI change alone as proof of restoration success.

- [ ] Reproduce outputs from documented inputs before publication.

- [ ] Reconcile CSV, vector, and raster deliverables.



## 6. Current Verification Status



The following items have been confirmed using the available project files and local raster inspection:



1. The cleaned monitoring dataset is documented as containing 1,522 polygon features, following two documented exclusions from the original 1,524-feature inventory.

2. The analysis script identifies 2017 as the baseline and 2025 as the assessment period.

3. The six-band raster band order and indicator definitions match the source analysis script.

4. The six-band GeoTIFF and one-band mask have matching dimensions, geotransform, and CRS.

5. All six bands contain finite values for all 2,444,895 valid study-area pixels.

6. No finite values were found in the six bands where the mask equals 0.

7. The NDVI change band matches the independently calculated 2025-minus-2017 NDVI difference within Float32 rounding tolerance.

8. The vegetation-cover change band matches the independently calculated 2025-minus-2017 cover difference exactly.
9. All six bands contain NaN at every mask-0 and mask-255 pixel, and finite values at every mask-1 pixel; GDAL NoData metadata remains unset.



The following remain open:

- Independent verification of image availability, seasonal comparability, cloud masking, and compositing.

- Complete reconciliation of site-level, woreda-level, CSV, vector, and raster outputs.

- Independent verification of all area calculations and reporting denominators.



These results represent partial independent QA. They do not establish that every analytical output is publication-ready.



## 7. Release Criteria



A dataset or analytical output should be considered publication-ready only when:



1. Its source and processing method are documented.

2. Its spatial and attribute quality checks are completed.

3. Its band definitions and units are confirmed.

4. Its site counts and statistical results are reconciled.

5. Its limitations and uncertainty are disclosed.

6. Its data-sharing permissions are confirmed.

7. All relevant open QA checks have been completed or explicitly disclosed.



---



**Project:** Amhara REDD+ Geospatial Restoration Monitoring



**Study area:** Amhara Region, Ethiopia



**Monitoring periods:** 2017–2025



**Document status:** Partial independent raster QA completed; remaining verification items are open
