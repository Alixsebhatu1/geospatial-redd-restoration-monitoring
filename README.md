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
| Project status | Geospatial monitoring workflow developed; documentation and independent validation are ongoing. |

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

The original restoration-site inventory contained 1,524 records. The cleaned monitoring inventory contains 1,522 polygon features.

Two records were excluded from the cleaned analytical inventory:

- Segedu daget: excluded from the study outputs.
- Sema_musa: excluded because of unusable or empty geometry.

The cleaned inventory contains 1,522 polygon features. The two documented exclusions and the final inventory should be reconciled against the authoritative source dataset before publication.

## 6. Six-band raster

A six-band GeoTIFF was produced for the monitoring workflow.

The intended band assignments documented in the working processing workflow are:

| Band | Intended variable | Verification status |
|---|---|---|
| 1 | NDVI_2017 | Provisional |
| 2 | VegPct_2017 | Provisional |
| 3 | NDVI_2025 | Provisional |
| 4 | VegPct_2025 | Provisional |
| 5 | NDVI_Change | Provisional |
| 6 | VegCover_Change_pp | Provisional |

These assignments must be checked against the original image-building code, export metadata and pixel values before being treated as independently verified.

## 7. Repository structure

```text
geospatial-redd-restoration-monitoring/
|-- README.md
|-- LICENSE_DECISION.md
|-- .gitignore
|-- data/
|   `-- README.md
|-- docs/
|   |-- METHODOLOGY.md
|   |-- DATA_SOURCES.md
|   |-- QUALITY_ASSURANCE.md
|   |-- BAND_DICTIONARY.md
|   `-- LIMITATIONS.md
|-- gee/
|   |-- README.md
|   `-- scripts/
|-- python/
|   |-- README.md
|   `-- scripts/
|-- qgis/
|   |-- README.md
|   `-- styles/
|-- outputs/
|   `-- README.md
`-- screenshots/
    |-- README.md
    |-- Map_GEE_Around Hayike.png
    |-- PiChart_TotalRestoration.png
    |-- Woreda Ranking By current Mean NDVI2017.png
    `-- Woreda Ranking By current_vegetationCover.png
```

The scripts and processing products should be added only after they have been checked, sanitized and authorized for publication.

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