# Amhara REDD+ NDVI Improvement Rasters — QA Report

**Assessment date:** 26 December 2026
**Study area:** Amhara Region, Ethiopia
**Restoration sites:** 1,522 cleaned polygons
**Baseline / assessment:** 2017 / 2025

## 1\. Scope

This report records quality-assurance checks for:

1. `Amhara\\\_REDD\\\_1522\\\_NDVI\\\_Improvement\\\_B5.tif` — continuous NDVI change.
2. `Amhara\\\_REDD\\\_1522\\\_NDVI\\\_Improvement\\\_Classes.tif` — five-class NDVI change.

The authoritative comparison raster was:

`Amhara\\\_REDD\\\_1522\\\_Sites\\\_6Band\\\_GeoTIFF.tif`

Its Band 5 is `NDVI\\\_Change = NDVI\\\_2025 - NDVI\\\_2017`.

The spatial reference layer was:

`Amhara\\\_SW\\\_REDD\\\_Sites\\\_1522\\\_Overlap\\\_Cleaned\\\_EPSG32637.gpkg`

Layer: `sites\\\_cleaned\\\_epsg32637`.

All checks described here were read-only. No source raster, candidate raster, vector layer, or repository file was modified.

## 2\. Raster structure and alignment

All three rasters have dimensions **5,948 × 5,383** and use **EPSG:4326**.

Both candidate rasters have the same geotransform as the six-band source:

* Origin: `(38.46927406407757, 11.787693158216362)`
* Pixel width: `0.00026949458523585647`
* Pixel height: `-0.00026949458523585647`

|Property|Continuous B5|Classified|
|-|-:|-:|
|Bands|1|1|
|Data type|Float32|Byte|
|Compression|LZW|LZW|
|Dimensions match source|Yes|Yes|
|Geotransform matches source|Yes|Yes|
|CRS matches source|Yes|Yes|
|Explicit GDAL NoData value|None|None|

**Result:** Structural and grid-alignment checks passed.

## 3\. Continuous NDVI improvement raster

The candidate B5 raster was compared pixel by pixel with Band 5 of the six-band source.

|Test|Result|
|-|-:|
|Source valid pixels|2,444,895|
|Candidate valid pixels|2,444,895|
|Candidate pixels outside source valid mask|0|
|Source valid pixels missing in candidate|0|
|Value mismatches at tolerance 0.00001|0|
|Candidate mean|-0.024872571229934692|
|Source mean|-0.024872571229934692|

**Result: Passed.** The candidate has exactly the same valid-pixel mask and values as source Band 5 within the tested tolerance.

## 4\. Five-class classification rules

The authoritative rules were found in Section 17, `NDVI IMPROVEMENT CLASSIFICATION`, of:

`gee/scripts/01\\\_site\\\_and\\\_woreda\\\_analysis.js`

|Class|NDVI change condition|Meaning|
|-:|-|-|
|1|`< -0.10`|Strong decline|
|2|`>= -0.10` and `< -0.03`|Moderate decline|
|3|`>= -0.03` and `<= 0.03`|Little/no change|
|4|`> 0.03` and `<= 0.10`|Moderate improvement|
|5|`> 0.10`|Strong improvement|

The class raster's observed values range from 0 to 5. Class 0 is the background; classes 1–5 represent the five NDVI-change categories.

### 4.1 Direct class counts

The directly counted class pixels were:

|Class|Pixels|Share of valid pixels|
|-:|-:|-:|
|1 — Strong decline|279,208|11.42%|
|2 — Moderate decline|798,264|32.65%|
|3 — Little/no change|931,752|38.11%|
|4 — Moderate improvement|374,105|15.30%|
|5 — Strong improvement|61,566|2.52%|
|**Classes 1–5 total**|**2,444,895**|**100.00%**|
|0 — Background|29,573,189|Not included|

The five nonzero classes account for all source-valid pixels. No nonzero class pixels occur outside the source-valid mask, and no source-valid pixels are assigned class 0.

The auxiliary XML histogram is marked approximate; therefore, its counts were not used as the authoritative class frequencies. The counts above came from direct pixel-array counting.

### 4.2 Independent classification comparison and boundary exception

An independent Python recreation of the GEE rules produced one mismatch among 2,444,895 valid pixels:

* Raster row: `2319`
* Raster column: `4671`
* Source Band 5 stored value: `0.10000000149011612`
* Python's expected class using a double-precision `0.10` comparison: Class 4
* Exported GEE class: Class 5

The stored Float32 value is slightly greater than the decimal threshold `0.10`. GEE's `gt(0.10)` condition therefore assigns it to Class 5. The independent Python comparison used a double-precision threshold and placed this one pixel in Class 4.

This explains the one-pixel difference in the independent class counts:

|Class|Python expected|Exported raster|Difference|
|-:|-:|-:|-:|
|4|374,106|374,105|-1|
|5|61,565|61,566|+1|

All other class counts agree exactly. This is documented as a single Float32 threshold-boundary precision exception, not evidence of a broader classification error. The exported raster was not changed.

**Result:** Classification rules and class distribution are verified, with one explained numerical boundary exception.

## 5\. Spatial footprint against cleaned site polygons

The 1,522 cleaned polygons were transformed from EPSG:32637 to EPSG:4326 using traditional GIS axis order. The polygons were rasterized on the source raster grid using `ALL\\\_TOUCHED=TRUE`.

|Spatial check|Result|
|-|-:|
|Cleaned polygon features|1,522|
|Transformed polygon features|1,522|
|Pixels touched by polygons|2,467,466|
|Source-valid pixels|2,444,895|
|Source-valid pixels outside polygons|0|
|Polygon-covered pixels without source data|22,571|

All source-valid pixels are within the rasterized cleaned-site footprint. The 22,571 polygon-touched pixels without source data are locations covered by the polygon rasterization but lacking valid source observations; they are not valid-data pixels outside the sites.

Because both candidate rasters have the same valid mask as source Band 5, the same spatial-footprint result applies to both.

**Result: Passed.** No valid pixels occur outside the cleaned restoration-site polygons.

## 6\. NoData and background handling

Neither candidate raster has an explicit GDAL NoData value.

* The continuous B5 raster uses non-finite/NaN cells for invalid or background locations.
* The classified raster uses class `0` for background and classes `1–5` for valid classified pixels.

This handling was consistent with the source mask in the tests. However, the absence of an explicit NoData metadata value should be documented for users and downstream GIS workflows. Class 0 must not be interpreted as a valid NDVI-change category.

## 7\. Overall QA assessment

|QA item|Assessment|
|-|-|
|Raster dimensions, CRS and geotransform|Passed|
|Continuous B5 source-value agreement|Passed|
|Continuous B5 valid-mask agreement|Passed|
|Class 0 background handling|Passed|
|Five-class thresholds and labels traced to GEE source|Verified|
|Class distribution and valid-pixel coverage|Passed|
|Independent class recreation|One explained Float32 boundary exception|
|Spatial confinement to 1,522 cleaned polygons|Passed|
|Explicit GDAL NoData metadata|Limitation — absent|

### Overall conclusion

The two NDVI improvement rasters pass the tested structural, alignment, source-value, valid-mask, class-coverage, and spatial-footprint checks.

The continuous improvement raster exactly matches source Band 5 at the tested tolerance. The classified raster follows the five documented GEE classes, with one identified and explained Float32 threshold-boundary pixel at `+0.10`. Both rasters' valid pixels are confined to the cleaned 1,522-site polygon footprint.

**No raster or vector corrections are recommended from these QA results.** Preserve the original outputs. Record the single threshold-boundary exception and the lack of explicit GDAL NoData metadata in future documentation.

## 8\. Scope and limitations

* These checks validate the exported rasters against the supplied six-band source and cleaned site polygons; they do not independently validate the upstream Sentinel-2 processing or ecological interpretation.
* `ALL\\\_TOUCHED=TRUE` is a pixel-footprint test. Polygon-touched pixels without valid raster observations are not evidence of missing valid data.
* The single boundary exception is explained by Float32 representation and the strict `> 0.10` rule.
* This report does not make legal determinations about restoration-site boundaries.
* No files were modified during the reported QA checks.

\---

**\*\*Report status:\*\* QA report reviewed and approved for inclusion in the public GitHub repository.**

## 9. Styled presentation raster and QGIS project verification

**Verification date:** 26 December 2026

### 9.1 Styled raster output

The presentation-ready classified raster is:

`Amhara_REDD_1522_NDVI_Improvement_Classes_Styled.tif`

The original classified raster, `Amhara_REDD_1522_NDVI_Improvement_Classes.tif`, was preserved unchanged.

The styled raster was independently checked against the original classification raster and the valid-pixel mask.

| Validation check | Result |
|---|---|
| Pixel values identical to original | Passed |
| Valid-mask pixels | 2,444,895 |
| Class counts preserved | Passed |
| Background pixels outside valid mask | 29,573,189 |
| Background values outside valid mask | All zero |
| Background NoData value | 0 |
| Color table | Palette |
| Color table entries | 256 |
| Raster grid and alignment | Match original |
| Overall validation | Passed |

The five displayed categories use the following colors:

| Class | Meaning | Display color |
|---:|---|---|
| 1 | Strong decline | Red |
| 2 | Moderate decline | Orange |
| 3 | Little/no change | Yellow |
| 4 | Moderate improvement | Light green |
| 5 | Strong improvement | Dark green |

The zero-valued background is assigned NoData in the styled copy so that it displays transparently. The 256-entry color table reflects the Byte data type; only values 0–5 are used in this raster.

### 9.2 QGIS styling verification

The styled GeoTIFF was opened in QGIS 3.40.10 and configured using the Paletted/Unique values renderer.

Verification confirmed:

- Five classification categories are displayed.
- The class labels and colors are correctly represented.
- Background value 0 is treated as NoData.
- The map displays correctly with the background transparent.

### 9.3 QGIS project preservation

The QGIS project was saved as:

`Amhara_REDD_NDVI_Improvement_Map.qgz`

A separate backup was created as:

`Amhara_REDD_NDVI_Improvement_Map_BACKUP.qgz`

The saved project was closed and reopened successfully. The five-category raster display was confirmed after reopening.

### 9.4 Presentation-output QA conclusion

**Result: Passed.** The styled presentation raster preserves the original classification values and spatial grid. Its five-category palette and transparent background were verified, and the QGIS project successfully passed the save-and-reopen check.

This presentation workflow did not modify the original classified raster or the authoritative six-band source raster.
---

## 10. NDVI condition and change raster — pixel-level verification

**Verification date:** 28 December 2026

### 10.1 Output raster

The three-band diagnostic raster is:

`Amhara_1522_NDVI_Condition_Change5.tif`

Its bands are:

1. `NDVI_Condition_2017` — 2017 NDVI condition.
2. `NDVI_Condition_2025` — 2025 NDVI condition.
3. `NDVI_Change` — continuous NDVI change.

The classification threshold is 0.30:
- NDVI >= 0.30: classified as 1.
- NDVI < 0.30: classified as 0.

### 10.2 Geographic alignment

The source six-band GeoTIFF and the three-band output have matching dimensions (5,948 × 5,383), CRS (EPSG:4326), and pixel size.

Their GDAL geotransform origins differ by one pixel. The comparison therefore aligned corresponding geographic pixels using the appropriate one-row and one-column array offset rather than comparing identical array indices.

The output transform matches the source raster projection reported by Google Earth Engine.

### 10.3 Pixel-by-pixel comparison

The three output bands were compared against the corresponding source bands at geographically matching pixel locations.

| Validation check | Valid matched pixels | Mismatches | Maximum difference |
|---|---:|---:|---:|
| 2017 NDVI condition (source Band 1) | 2,444,873 | 0 | 0 |
| 2025 NDVI condition (source Band 3) | 2,444,873 | 0 | 0 |
| NDVI change (source Band 5) | 2,444,873 | 0 | 0 |
| **Total comparisons** | **7,334,619** | **0** | **0** |

The classification outputs were checked against the source NDVI values using the 0.30 threshold. NDVI change was checked against source Band 5 with a tolerance of 0.000001.

All three comparisons produced zero mismatches.

### 10.4 QA conclusion

**Result: Passed.** The three-band output reproduces the expected 2017 classification, 2025 classification, and continuous NDVI change values exactly across all 2,444,873 geographically matched valid pixels.

The one-pixel origin difference was accounted for during comparison. No additional raster export or correction is indicated by this test.

This verification establishes pixel-level agreement for the tested overlapping valid area. It does not independently validate upstream Sentinel-2 processing or ecological interpretation.