# Quality Assurance and Reproducibility



## 1. Purpose



This document defines the quality assurance (QA) procedures for the Amhara REDD+ geospatial restoration monitoring workflow. It establishes checks for spatial data, satellite-derived indicators, raster products, site-level statistics, and reporting outputs.



The checklist distinguishes documented procedures from checks that still require independent verification.



## 2. Site Data Quality Checks



\- \[ ] Verify original and final site-feature counts.

\- \[ ] Confirm uniqueness of site identifiers.

\- \[ ] Identify and resolve duplicate identifiers.

\- \[ ] Check null and empty geometries.

\- \[ ] Validate geometry types and repair outcomes.

\- \[ ] Confirm coordinate reference system (CRS).

\- \[ ] Check study-area containment.

\- \[ ] Document exclusions using non-sensitive reason codes.

\- \[ ] Reconcile site counts between vector, CSV, and raster outputs.



## 3. Satellite Imagery Quality Checks



\- \[ ] Confirm Sentinel-2 collection and processing level.

\- \[ ] Verify baseline and assessment dates.

\- \[ ] Confirm cloud and shadow masking rules.

\- \[ ] Check image availability and seasonal comparability.

\- \[ ] Verify spectral band selection and NDVI calculation.

\- \[ ] Inspect missing pixels and masked areas.

\- \[ ] Document image counts and compositing methods.



## 4. Raster Quality Checks



\- \[ ] Verify raster band names and band order against source code.

\- \[ ] Confirm the meaning of every exported band.

\- \[ ] Inspect NoData values and masks.

\- \[ ] Calculate minimum, maximum, mean, and standard deviation.

\- \[ ] Verify projection, resolution, extent, and pixel alignment.

\- \[ ] Confirm comparable processing between monitoring periods.

\- \[ ] Independently calculate NDVI change as assessment NDVI minus baseline NDVI.

\- \[ ] Compare the independently calculated change with the exported change band.

\- \[ ] Confirm valid-pixel coverage and site-level sample sizes.



## 5. Statistical and Reporting Checks



\- \[ ] Report the number of valid sites for each indicator.

\- \[ ] Verify site-level and woreda-level aggregation.

\- \[ ] Check area calculations and percentage denominators.

\- \[ ] Distinguish NDVI greenness from forest/non-forest classification.

\- \[ ] Document uncertainty, limitations, and validation requirements.

\- \[ ] Avoid interpreting NDVI change alone as proof of restoration success.

\- \[ ] Reproduce outputs from documented inputs before publication.



## 6. Current Verification Status



The following project details are documented:



\- Original site inventory: 1,524 features.

\- Later cleaned monitoring dataset: 1,522 polygon features.

\- Two exclusions documented in the project history: Segedu daget and Sema\_musa.

\- Monitoring periods: 2017 baseline and 2025 assessment.

\- Primary satellite indicator: NDVI.

\- Intended spatial analysis environment: Google Earth Engine, QGIS, and Python.



These details do not mean that every output has passed independent validation.



The final raster band dictionary, year-specific band identities, NDVI-change consistency, and complete output reconciliation must be verified before publication.



## 7. Release Criteria



A dataset or analytical output should be considered publication-ready only when:



1. Its source and processing method are documented.

2. Its spatial and attribute quality checks are completed.

3. Its band definitions and units are confirmed.

4. Its site counts and statistical results are reconciled.

5. Its limitations and uncertainty are disclosed.

6. Its data-sharing permissions are confirmed.



\---



\*\*Project:\*\* Amhara REDD+ Geospatial Restoration Monitoring

\*\*Study area:\*\* Amhara Region, Ethiopia

\*\*Monitoring periods:\*\* 2017–2025

\*\*Document status:\*\* QA framework; verification items remain open where evidence is unavailable.
