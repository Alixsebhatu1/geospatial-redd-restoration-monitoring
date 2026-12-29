# Data Sources

This document records the datasets and data sources used in the Amhara REDD+ geospatial restoration monitoring workflow. Verified information is distinguished from details that still require confirmation.

## 1. Dataset inventory

| Dataset | Provider / collection | Period | Resolution | CRS | License / access |
|---|---|---|---|---|---|
| Restoration-site boundaries | Amhara REDD+ restoration-site inventory. Original institutional source requires confirmation. Cleaned inventory contains 1,522 polygon features. | Used for 2017-2025 monitoring. Inventory acquisition date not recorded. | Vector polygons; original mapping scale not recorded. | Original source CRS requires confirmation. | Institutional permission and data-sharing conditions must be confirmed before redistribution. |
| Satellite imagery | Sentinel-2 imagery processed in Google Earth Engine, as documented in project methodology. Exact collection ID and original processing implementation are not independently verified. | 2017 baseline and 2025 assessment. Exact acquisition dates require confirmation. | B4 red and B8 near-infrared bands documented for NDVI. Native resolution requires confirmation. | Original image-processing CRS requires confirmation. | Applicable Copernicus/Sentinel and Google Earth Engine terms must be checked for the exact product. |
| Six-band monitoring raster | Existing merged Google Earth Engine raster used by the public site and woreda analysis script. | Represents 2017 baseline and 2025 assessment indicators. | Approximately 30 m nominal resolution. | EPSG:4326 (WGS 84). | Asset access is controlled by its owner. Confirm permission before redistribution. |
| Woreda identification | `Wereda_Nam` attribute in the restoration-site inventory. The analysis script groups restoration-site polygons using this attribute. | Used for 2017-2025 monitoring summaries. | Attribute-based grouping of restoration-site polygons. | Inherits the source site geometries. | Subject to the access and redistribution conditions of the site inventory. |
| Ancillary variables | No additional ancillary dataset confirmed in the available public analysis workflow. | Not applicable until a dataset is identified. | Not applicable. | Not applicable. | Not applicable. |

## 2. Verified six-band raster metadata

The inspected six-band GeoTIFF has the following verified properties:

| Property | Verified value |
|---|---|
| Number of bands | 6 |
| Data type | Float32 |
| CRS | EPSG:4326 (WGS 84) |
| Nominal resolution | Approximately 30 m |
| Width | 5,948 pixels |
| Height | 5,383 pixels |
| Pixel width | 0.00026949458523585647 degrees |
| Pixel height | -0.00026949458523585647 degrees |
| GDAL NoData metadata | No explicit NoData value |

The six-band indicator mapping is:

| Band | Indicator | Definition | Verification |
|---|---|---|---|
| B1 | NDVI_2017 | Baseline NDVI | Verified |
| B2 | Cover_2017 | Baseline vegetation cover (%) | Verified |
| B3 | NDVI_2025 | Assessment NDVI | Verified |
| B4 | Cover_2025 | Assessment vegetation cover (%) | Verified |
| B5 | NDVI_Change | B3 minus B1 | Arithmetic verified |
| B6 | Cover_Change | B4 minus B2 | Arithmetic verified |

Independent raster inspection confirmed that Band 5 agrees with the difference between Bands 3 and 1 within Float32 precision, and Band 6 agrees exactly with the difference between Bands 4 and 2.

The raster uses NaN values for cells without valid observations. A separate valid-pixel mask was also inspected. The absence of explicit GDAL NoData metadata should be considered when interpreting or processing the raster.
## 3. Data-source verification requirements

Before final publication, verify and document:

1. The institutional origin, source metadata, and permission conditions for the restoration-site inventory.
2. The exact Sentinel-2 Earth Engine collection ID.
3. The original image acquisition-date filters and image counts for 2017 and 2025.
4. The implementation of annual compositing and SCL cloud and shadow masking.
5. Native image-band resolution and original processing and export resolutions.
6. The original image-processing CRS and projection.
7. The calculation and interpretation of all six raster bands.
8. Whether a separate administrative boundary dataset was used in other project workflows.
9. The provider, version, and license of any additional dataset actually used.

## 4. Publication and data-access note

The public GEE analysis script uses an existing six-band monitoring raster and a cleaned restoration-site FeatureCollection. It does not independently reconstruct the original Sentinel-2 preprocessing workflow.

Woreda-level summaries in the public analysis script are calculated from restoration-site polygons grouped by the `Wereda_Nam` attribute. They represent monitored restoration-site footprints, not the full administrative area of each woreda.

Do not publish restricted restoration-site geometries, institutional asset identifiers, private Google Earth Engine asset paths, or raw site-level data without the required authorization.

Unverified source details must remain clearly identified until supporting metadata or original processing scripts are available.
