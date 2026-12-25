# Amhara REDD+ Restoration Sites
## Polygon Overlap Cleaning and Spatial Quality Assurance Report

- **Report date:** 25 December 2026
- **Dataset:** Amhara REDD+ Restoration Sites
- **Study features:** 1,522 sites
- **Authoritative output CRS:** EPSG:32637 (WGS 84 / UTM zone 37N)
**Status:** Spatial QA validation passed

---

### 1. Purpose

This report documents the technical review and correction of polygon overlaps in the 1,522-site Amhara REDD+ restoration dataset.

The objective was to resolve unintended positive-area overlaps while:

- Preserving all 1,522 site records and their attributes.
- Retaining the original outer spatial footprint.
- Maintaining shared polygon boundaries.
- Applying a reproducible and deterministic priority rule.
- Producing a geometrically valid output suitable for spatial analysis and area calculations.

This is a technical geometry-cleaning procedure. It does not establish legal ownership or authoritative administrative boundaries.

### 2. Input data and preservation

**Original source shapefile:**

`C:\Amhara_REDD_Results\Merged_1522_sw_4\Amhara_SW_REDD_Sites_Final_1522.shp`

**Working GeoPackage:**

`C:\Amhara_REDD_Results\Output\Spatial_QA_Overlap_Review\Amhara_SW_REDD_Sites_1522_Overlap_Cleaning_Working.gpkg`

**Working layer:** `amhara_sw_redd_sites_final_1522`

The original shapefile and working GeoPackage were preserved. Corrections were exported to separate output files.

### 3. Initial overlap assessment

The initial polygon review identified:

| Indicator | Result |
|---|---:|
| Input site polygons | 1,522 |
| Intersecting polygon pairs | 781 |
| Positive-area overlap pairs above 0.01 m² | 18 |
| Overlap pairs above 1 m² | 10 |
| Total pairwise overlap area | 185.8427 m² |
| Largest pairwise overlap | 48.6736 m² |

Shared boundaries and zero-area intersections were not treated as polygon overlaps requiring correction.

### 4. Applied cleaning rule

A deterministic smaller-polygon-priority rule was applied:

1. The polygon with the smaller original area receives priority and retains the shared overlap area.
2. The larger polygon is adjusted by subtracting the overlapping area.
3. Where original polygon areas are equal, alphabetical woreda and site-name order determines priority.
4. Source FID is used as a final deterministic tie-breaker.

The procedure preserves the site records and attributes. It changes polygon boundaries only where required to resolve the identified overlaps.

The rule is a technical allocation convention, not a legal or ecological determination of site boundaries.

### 5. Cleaning results

| Indicator | Result |
|---|---:|
| Input features | 1,522 |
| Sites with proposed boundary changes | 19 |
| Original total site area | 1,924,712,520.267489 m² |
| Corrected total site area | 1,924,712,336.209667 m² |
| Total area reassigned | 184.0578227 m² |
| Original union footprint area | 1,924,712,336.209665 m² |
| Corrected union footprint area | 1,924,712,336.209667 m² |
| Footprint difference reported | 0.0 m² |
| Remaining overlaps above 0.01 m² | 0 |

The 184.0578 m² represents the reduction in the sum of individual polygon areas due to removing duplicated overlap allocation. It is **not** a loss of the overall study footprint.

The original and corrected union footprint areas are effectively identical within numerical precision.

### 6. Authoritative cleaned output

**File:**

`Amhara_SW_REDD_Sites_1522_Overlap_Cleaned_EPSG32637.gpkg`

**Full path:**

`C:\Amhara_REDD_Results\Output\Spatial_QA_Overlap_Review\Amhara_SW_REDD_Sites_1522_Overlap_Cleaned_EPSG32637.gpkg`

**Layer:** `sites_cleaned_epsg32637`

**CRS:** EPSG:32637

**Feature count:** 1,522

The output preserves the original site attributes and includes `source_fid` to maintain traceability to the input records.

### 7. Independent spatial validation

The exported EPSG:32637 GeoPackage was reopened and independently checked.

| Validation test | Result |
|---|---|
| Feature count | 1,522 |
| Unique source FIDs | 1,522 |
| Null source FIDs | 0 |
| Invalid geometries | 0 |
| Empty geometries | 0 |
| Intersecting pairs tested | 781 |
| Remaining overlaps above 0.01 m² | 0 |
| Largest remaining overlap | 0 m² |
| Total polygon area | 1,924,712,336.209667 m² |
| Union footprint area | 1,924,712,336.209667 m² |

**Geometry composition:**

- MultiPolygon: 1,062
- Polygon: 460

All 1,522 output features passed the independent geometry-validity check. No positive-area overlaps above the specified 0.01 m² tolerance remained.

### 8. CRS and geographic-output limitation

The original cleaned EPSG:4326 output contains one geometry that is invalid when evaluated directly in geographic coordinates:

- Source FID: 1431
- Site name: `011Addiess-Amba2013-plantedAR`
- Woreda: Wegde
- Reported issue: self-intersection

The same geometry is valid in EPSG:32637. A densification diagnostic using segment lengths from 1,000 m to 1 m did not resolve the geographic-coordinate self-intersection.

Therefore:

- EPSG:32637 is the authoritative cleaned analysis output.
- The existing EPSG:4326 output is retained as a separate geographic representation.
- The geographic version must not be described as having passed full geometry-validity validation.
- No site was deleted or silently repaired to conceal this issue.

### 9. Technical limitations and interpretation

The smaller-polygon-priority rule is a reproducible technical method for resolving overlapping polygon representations. It does not independently verify the original field-survey boundaries.

The corrected dataset should therefore be interpreted as a topology-cleaned monitoring dataset. Where authoritative cadastral, administrative, or field-survey boundaries become available, they should take precedence over this technical allocation rule.

The 0.01 m² overlap threshold is the specified numerical tolerance for this QA exercise.

### 10. Reproducibility and audit files

The following files support the process:

- `create_overlap_review.py` — initial overlap assessment.
- `clean_overlaps_smaller_site_priority.py` — dry-run cleaning assessment.
- `proposed_overlap_corrections.csv` — proposed site-level corrections.
- `overlap_cleaning_dry_run_summary.json` — dry-run summary.
- `export_cleaned_sites.py` — cleaned GeoPackage export.
- `Amhara_1522_Site_Area_Change_Audit.csv` — site-level area-change audit.
- `Amhara_1522_Overlap_Cleaning_Export_Summary.json` — export validation summary.
- `Amhara_SW_REDD_Sites_1522_Overlap_Cleaned_EPSG32637.gpkg` — authoritative cleaned spatial output.

### 11. Final conclusion

The 1,522-site Amhara REDD+ restoration polygon dataset has successfully passed the documented overlap-cleaning and independent spatial validation checks in EPSG:32637.

All site records and source identifiers were retained. The corrected dataset contains no invalid or empty geometries and no remaining positive-area overlaps above 0.01 m². The overall union footprint was preserved within numerical precision.

**Final technical status: PASSED — EPSG:32637 authoritative cleaned dataset.**
