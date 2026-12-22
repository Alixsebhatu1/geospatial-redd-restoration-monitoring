

# Data Sources



This document records the datasets and data sources used in the Amhara REDD+ geospatial restoration monitoring workflow. Unverified source details are explicitly identified rather than inferred.



## Dataset inventory



| Dataset | Provider / collection | Period | Resolution | CRS | License / access |

|---|---|---|---|---|---|

| Restoration-site boundaries | Amhara REDD+ restoration-site inventory. Original institutional source and asset metadata require confirmation. The cleaned monitoring inventory contains 1,522 site polygons. | Inventory acquisition date not recorded; used for the 2017-2025 monitoring workflow. | Vector polygons; source scale not recorded. | Not recorded; verify from original boundary metadata. | Institutional permission and data-sharing conditions must be confirmed before public redistribution. |

| Satellite imagery | Sentinel-2 imagery processed in Google Earth Engine. Exact Earth Engine collection ID requires verification. | 2017 baseline and 2025 assessment; exact acquisition-date windows not recorded. | B4 (red) and B8 (near-infrared) used for NDVI. Native band resolution and analysis/export resolution require verification. | Not recorded; verify from the processing script and raster metadata. | Applicable Copernicus/Sentinel data terms and Google Earth Engine terms; confirm the exact product and applicable conditions. |

| Administrative boundaries | Provider, dataset name and version not recorded in the available documentation. | Not recorded. | Vector; not recorded. | Not recorded. | Confirm provider licensing and redistribution permissions before publication. |

| Ancillary variables | No additional ancillary dataset confirmed in the available workflow documentation. | Not applicable until a dataset is identified. | Not applicable. | Not applicable. | Not applicable until a dataset is identified. |



## Data-source verification requirements



Before final publication, verify and document:



1. The institutional origin, asset metadata and permission conditions for the restoration-site boundaries.

2. The exact Sentinel-2 Google Earth Engine collection ID and image acquisition-date filters.

3. Native image-band resolution and analysis/export resolution.

4. The coordinate reference system and projection from source and exported datasets.

5. The provider, version and license of any administrative boundary dataset actually used.

6. Any ancillary datasets referenced by the final processing scripts.



## Publication note



The monitoring workflow documents Sentinel-2-based NDVI analysis for 2017 and 2025. Missing source metadata must be resolved from original processing scripts, asset metadata and exported raster properties before being presented as verified information.



Do not publish restricted restoration-site geometries, institutional asset identifiers or raw site-level data without the required authorization.
