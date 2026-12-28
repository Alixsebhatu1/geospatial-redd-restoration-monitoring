# Geospatial REDD+ Restoration Monitoring and Assessment

**A remote sensing and GIS workflow for assessing vegetation condition and temporal change across restoration sites in Ethiopia's Amhara Region.**

| Project information | Description |
|---|---|
| Study area | Amhara Region, Ethiopia |
| Monitoring periods | 2017 baseline and 2025 assessment |
| Main tools | Google Earth Engine, QGIS and Python |
| Satellite data | Sentinel-2 imagery |
| Main indicator | Normalized Difference Vegetation Index (NDVI) |
| Cleaned site inventory | 1,522 restoration-site polygons |
| Project outputs | Raster products, site-level statistics, CSV summaries and maps |
| Project status | Core geospatial analysis and documented spatial/raster QA completed; upstream preprocessing verification and independent ecological validation remain ongoing. |
## 1. Project overview

This project documents a geospatial workflow for preparing restoration-site data and assessing vegetation condition and temporal change using satellite imagery and GIS.

The workflow addresses spatial data quality assurance, satellite image preprocessing, NDVI calculation, site-level zonal statistics, temporal comparison, raster and CSV integration, and map production.

The project is intended to support transparent restoration monitoring and evidence-based reporting.

## 2. Monitoring questions

1. What is the vegetation condition at restoration sites during the baseline and assessment periods?
2. How does NDVI differ between 2017 and 2025?
3. Which sites show positive, negative or negligible NDVI change?
4. How do spatial and data-quality limitations affect interpretation?
5. Which findings require independent validation before being interpreted as restoration success?

## 3. Geospatial workflow

```mermaid
flowchart TD
    A[Restoration-site boundaries] --> B[Geometry and attribute QA]
    C[Sentinel-2 imagery] --> D[Cloud and shadow masking]
    D --> E[Annual image composites]
    B --> F[Site geometry preparation]
    E --> G[NDVI calculation]
    F --> H[Site-level zonal statistics]
    G --> H
    H --> I[2017 and 2025 comparison]
    I --> J[NDVI change assessment]
    J --> K[Raster and CSV outputs]
    K --> L[QGIS mapping]
    L --> M[Interpretation and validation]
```
The diagram represents the broader project workflow. The published GEE analysis script starts from an existing six-band raster and site FeatureCollection; it does not independently recreate the original Sentinel-2 preprocessing and compositing steps.

## 4. NDVI methodology

NDVI is calculated as:

\[
NDVI = \frac{NIR-Red}{NIR+Red}
\]

For Sentinel-2 imagery:

- B8 represents near-infrared.
- B4 represents red.

The temporal difference is:

\[
\Delta NDVI = NDVI_{2025}-NDVI_{2017}
\]

Interpretation:

- Positive difference: increased spectral greenness.
- Negative difference: decreased spectral greenness.
- Difference near zero: little detected NDVI change at the selected scale and periods.

NDVI is a vegetation-condition indicator. It does not independently establish forest gain, forest loss, tree survival or restoration causality.

## 5. Site inventory and data quality

The original restoration-site inventory contained 1,524 records. The cleaned monitoring inventory contains 1,522 final polygon features.

Two records were excluded from the cleaned analytical inventory:
- Segedu daget: excluded from the final monitoring inventory.
- Sema_musa: excluded because of empty geometry.

The cleaned inventory was validated for feature count, geometry validity, empty geometries and spatial overlaps. The final 1,522-feature inventory is the authoritative site layer used in the documented monitoring workflow.

## 6. Six-band raster

The six-band GeoTIFF used in the monitoring workflow contains the following verified variables:

| Band | Variable | Definition | Verification status |
|---|---|---|---|
| 1 | NDVI_2017 | Baseline NDVI | Verified |
| 2 | Cover_2017 (%) | Baseline vegetation cover (%) | Verified |
| 3 | NDVI_2025 | Assessment NDVI | Verified |
| 4 | Cover_2025 (%) | Assessment vegetation cover (%) | Verified |
| 5 | NDVI_Change | NDVI_2025 - NDVI_2017 | Verified |
| 6 | Cover_Change | Cover_2025 - Cover_2017 | Verified |

The band order and change calculations were checked against the raster values. Band 5 agrees with the difference between Bands 3 and 1 within Float32 precision, and Band 6 agrees with the difference between Bands 4 and 2.

## 7. Repository structure
```text
geospatial-redd-restoration-monitoring/
├── docs/
│   ├── METHODOLOGY.md
│   ├── DATA_SOURCES.md
│   ├── QUALITY_ASSURANCE.md
│   ├── BAND_DICTIONARY.md
│   ├── LIMITATIONS.md
│   ├── SPATIAL_OVERLAP_CLEANING_QA_REPORT.md
│   └── AMHARA_1522_NDVI_IMPROVEMENT_RASTERS_QA_REPORT.md
├── gee/
│   ├── README.md
│   └── scripts/
│       ├── 01_site_and_woreda_analysis.js
│       └── 02_ndvi_condition_and_change.js
├── python/
│   └── README.md
├── qgis/
│   └── README.md
├── screenshots/
├── data/
├── outputs/
├── LICENSE_DECISION.md
└── README.md

The published GEE scripts use placeholder asset IDs to protect private Earth Engine resources. Users must configure their own authorized asset IDs before running the scripts. Processing products are not included unless their publication and data-sharing permissions have been confirmed.

## 8. Project screenshots

The screenshots directory contains example maps and summary visualizations from the monitoring work.

## 9. Reproducibility requirements

Before final release, document:

- Exact Google Earth Engine image collection IDs and acquisition-date filters.
- Cloud and shadow masking procedures.
- Image compositing and seasonal comparison methods.
- Projection, spatial resolution and resampling choices.
- NDVI calculation and vegetation threshold definitions.
- Site inclusion, exclusion and geometry repair rules.
- Raster band order, units and NoData handling.
- Batch processing and export procedures.
- Python dependencies and QGIS version.

## 10. Interpretation and limitations

NDVI measures spectral vegetation greenness and is not a direct measurement of forest structure or restoration success.

Seasonality, rainfall, atmospheric conditions, mixed pixels and image availability can affect comparisons between years.

Forest classification requires a documented forest definition and suitable reference data. Tree survival, species richness, biomass and restoration impact require additional field measurements or independent evidence.

See [Limitations](docs/LIMITATIONS.md) for further information.

## 11. Documentation

- [Methodology](docs/METHODOLOGY.md)
- [Data sources](docs/DATA_SOURCES.md)
- [Quality assurance](docs/QUALITY_ASSURANCE.md)
- [Spatial overlap cleaning QA report](docs/SPATIAL_OVERLAP_CLEANING_QA_REPORT.md)
- [NDVI improvement rasters QA report](docs/AMHARA_1522_NDVI_IMPROVEMENT_RASTERS_QA_REPORT.md)
- [Band dictionary](docs/BAND_DICTIONARY.md)
- [Limitations](docs/LIMITATIONS.md)

## 12. Data access and permissions

Only publish code, maps, screenshots and datasets that you own or are authorized to redistribute.

Do not publish restricted restoration-site geometries, private institutional asset identifiers, raw site-level records or large raster products without the required authorization.

See [LICENSE_DECISION.md](LICENSE_DECISION.md) for the project's licensing decision.