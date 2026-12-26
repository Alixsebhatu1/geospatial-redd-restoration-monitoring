# Python and Local QA

## Purpose

This directory is reserved for Python-based processing and analysis
scripts associated with the Amhara REDD+ restoration monitoring project.

No Python processing scripts are currently published in this directory.

## Local Quality Assurance

Python and geospatial tools were used for local quality assurance,
including:

- QGIS and its bundled Python environment.
- GDAL/OSGeo for raster and vector data inspection.
- NumPy for raster value analysis.
- Shapely for geometry checks and spatial operations.
- PyProj for coordinate reference system transformations.

The local QA work included raster metadata inspection, band arithmetic
verification, NoData and NaN checks, and spatial overlay validation
against the cleaned 1,522-site polygon dataset.

The local QA scripts and intermediate outputs are not included in
this repository.

## Google Earth Engine Analysis

The published Google Earth Engine analysis script is located at:

`gee/scripts/01_site_and_woreda_analysis.js`

It performs site-level and woreda-level analysis using the existing
six-band raster and cleaned restoration-site polygons.

## Reproducibility and Data Access

The original Sentinel-2 image preprocessing and six-band raster
generation workflow is not currently included in this repository.

Access to the original Google Earth Engine assets is required to
execute the analysis. Private asset identifiers and credentials
must not be published.

## Future Contributions

Python processing scripts may be added to this directory after
they have been reviewed, tested, documented, and approved for
public release.
