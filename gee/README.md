# Google Earth Engine (GEE)

This directory contains Google Earth Engine scripts for geospatial monitoring of restoration interventions in the Amhara REDD+ programme, Ethiopia.

## 1. Main analysis script

**Script:** `scripts/01_site_and_woreda_analysis.js`

This script performs site-level and woreda-level analysis using:

- 1,522 cleaned restoration-site polygons.
- An existing six-band merged raster.
- Baseline year: 2017.
- Monitoring year: 2025.
- NDVI condition threshold: 0.30.

The script calculates restoration monitoring statistics and prepares CSV and GeoTIFF exports.

## 2. Input datasets

The analysis requires two Google Earth Engine assets:

1. Cleaned restoration-site FeatureCollection containing 1,522 polygon features.
2. Merged six-band raster containing NDVI and vegetation-cover indicators.

The public GitHub script intentionally uses placeholder asset IDs:

- `YOUR_GEE_SITE_ASSET_ID`
- `YOUR_GEE_SIX_BAND_RASTER_ASSET_ID`

Replace these placeholders with the appropriate asset IDs in your private Google Earth Engine Code Editor copy.

**Security:** Never commit private or account-specific Earth Engine asset paths to this public repository.

## 3. Six-band raster specification

The merged raster has six Float32 bands. The analysis script interprets these bands according to the mapping below. The definitions must be checked against the original raster-generation workflow before the indicators are treated as independently verified.

| Band | Indicator | Description |
|---|---|---|
| B1 | NDVI 2017 | Baseline NDVI |
| B2 | Vegetation cover 2017 | Baseline vegetation cover (%) |
| B3 | NDVI 2025 | Monitoring-year NDVI |
| B4 | Vegetation cover 2025 | Monitoring-year vegetation cover (%) |
| B5 | NDVI change | NDVI 2025 minus NDVI 2017 |
| B6 | Vegetation-cover change | Cover 2025 minus cover 2017 |

NDVI change is calculated as:

`NDVI_Change = NDVI_2025 - NDVI_2017`

Vegetation condition classification:

- Green: NDVI >= 0.30
- Red: NDVI < 0.30

## 4. Spatial resolution and grid alignment

The merged raster has the following documented spatial specifications:

- Coordinate reference system: EPSG:4326 (WGS 84).
- Nominal pixel spacing: approximately 30 metres at the study area's latitude. Actual ground dimensions vary with latitude because the raster uses a geographic coordinate reference system (EPSG:4326).
- Pixel width: 0.00026949458523585647 degrees.
- Pixel height: -0.00026949458523585647 degrees.
- Raster width: 47,144 pixels.
- Raster height: 5,385 pixels.
- Data type: Float32.
- Number of bands: 6.

### Affine transformation

| Parameter | Value |
|---|---:|
| X pixel size | 0.00026949458523585647 |
| X rotation | 0 |
| Upper-left X | 38.469004569492334 |
| Y rotation | 0 |
| Y pixel size | -0.00026949458523585647 |
| Upper-left Y | 11.787962652801598 |

The analysis script obtains the projection and affine transform from the source raster and uses them for spatial reductions and raster exports.

This maintains alignment with the source raster grid and avoids introducing a different grid through an independently specified scale.

## 5. Monitoring outputs

The main analysis script is configured to generate:

### CSV outputs

- Site-level restoration statistics.
- Woreda-level statistics and ranking.
- Top 10 woredas.
- Bottom 10 woredas.

### Raster outputs

- Continuous NDVI change.
- Classified NDVI change.
- Three-band NDVI condition and change raster.
- Six-band monitoring raster.

Exports are configured for Google Drive in the `Amhara_REDD_Results` folder.

Export tasks must be reviewed and started manually in the Google Earth Engine Tasks panel.

## 6. Woreda-level interpretation

Woreda summaries are calculated using the restoration-site polygons grouped by woreda.

They represent the monitored restoration-site areas within each woreda, not the entire administrative area of each woreda.

This distinction is important when interpreting and reporting woreda-level results.

## 7. Running the analysis

1. Open the Google Earth Engine Code Editor.
2. Open `scripts/01_site_and_woreda_analysis.js` from this repository.
3. Copy the script into your private GEE workspace.
4. Replace the placeholder asset IDs with your private asset IDs.
5. Save the script.
6. Run the script and inspect the Console for errors and diagnostic information.
7. Review the generated export tasks.
8. Start the required tasks manually.
9. Verify the downloaded CSV and GeoTIFF outputs before using them in reporting.

Do not publish private asset IDs or credentials.

## 8. Quality assurance

Before reporting results, verify:

- The input site count is 1,522.
- All six raster bands are available.
- The band mapping is correct.
- The raster projection and grid alignment are maintained.
- Site-level and woreda-level statistics are populated.
- Null and no-data values are handled appropriately.
- Exported files have the expected dimensions, projection, band names, and data types.

The corrected analysis workflow should be tested and its exports independently validated before results are treated as final.

## 9. Reproducibility and limitations

This script analyzes an existing six-band raster. It does not independently generate the original Sentinel-2 imagery or reconstruct the full satellite-image preprocessing workflow.

The monitoring results depend on the quality, temporal consistency, classification assumptions, and spatial coverage of the input raster.

All derived indicators should be interpreted with these methodological limitations in mind.
