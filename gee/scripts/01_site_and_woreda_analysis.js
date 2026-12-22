
/***************************************************************
 AMHARA REDD+ RESTORATION MONITORING
 COMPLETE SITE-LEVEL AND WOREDA-LEVEL ANALYSIS

 Study sites: 1,522 cleaned restoration sites
 Baseline: 2017
 Current: 2025
 Resolution: 30 m
 Green vegetation threshold: NDVI >= 0.30

 BAND INTERPRETATION
 B1 = NDVI 2017
 B2 = Vegetation cover 2017 (%)
 B3 = NDVI 2025
 B4 = Vegetation cover 2025 (%)
 B5 = NDVI change (2025 - 2017)
 B6 = Vegetation cover change (2025 - 2017)

 OUTPUT DRIVE FOLDER: Amhara_REDD_Results
****************************************************************/


// =============================================================
// 1. LOAD DATA
// =============================================================

var sites = ee.FeatureCollection(
  'YOUR_GEE_SITE_ASSET_ID'
);

var raster = ee.Image(
  'YOUR_GEE_SIX_BAND_RASTER_ASSET_ID'
);
// Preserve the exact source raster grid.
var rasterProjection = raster.select('b3').projection();

var rasterCrs = rasterProjection.crs();

var rasterTransform = rasterProjection.transform();

print('SOURCE RASTER CRS', rasterCrs);
print('SOURCE RASTER TRANSFORM', rasterTransform);
var GREEN_THRESHOLD = 0.30;
var SCALE = 30;

var exportRegion = sites.geometry().bounds();

print('====================================');
print('AMHARA REDD+ MONITORING');
print('====================================');

print('Number of cleaned restoration sites:', sites.size());
print('Raster bands:', raster.bandNames());
print('Raster projection:', raster.select('b3').projection());


// =============================================================
// 2. PREPARE SIX RASTER BANDS
// =============================================================

var ndvi2017 = raster.select('b1').rename('NDVI_2017');
var cover2017 = raster.select('b2').rename('Cover_2017');

var ndvi2025 = raster.select('b3').rename('NDVI_2025');
var cover2025 = raster.select('b4').rename('Cover_2025');

var ndviChange = raster.select('b5').rename('NDVI_Change');
var coverChange = raster.select('b6').rename('Cover_Change');


// =============================================================
// 3. CREATE VEGETATION AREA BANDS
// =============================================================

var pixelHa = ee.Image.pixelArea().divide(10000);

// Baseline 2017
var validArea2017 = pixelHa
  .updateMask(ndvi2017.mask())
  .rename('ValidArea2017_ha');

var greenArea2017 = pixelHa
  .updateMask(ndvi2017.gte(GREEN_THRESHOLD))
  .rename('Green2017_ha');

var redArea2017 = pixelHa
  .updateMask(ndvi2017.lt(GREEN_THRESHOLD))
  .rename('Red2017_ha');

// Current 2025
var validArea2025 = pixelHa
  .updateMask(ndvi2025.mask())
  .rename('ValidArea2025_ha');

var greenArea2025 = pixelHa
  .updateMask(ndvi2025.gte(GREEN_THRESHOLD))
  .rename('Green2025_ha');

var redArea2025 = pixelHa
  .updateMask(ndvi2025.lt(GREEN_THRESHOLD))
  .rename('Red2025_ha');


// =============================================================
// 4. CREATE ANALYSIS IMAGE
// =============================================================

var analysisImage = ee.Image.cat([
  ndvi2017,
  cover2017,
  ndvi2025,
  cover2025,
  ndviChange,
  coverChange,

  validArea2017,
  greenArea2017,
  redArea2017,

  validArea2025,
  greenArea2025,
  redArea2025
]);


// =============================================================
// 5. CREATE COMBINED STATISTICS REDUCER
// =============================================================

var statisticsReducer = ee.Reducer.mean()
  .combine({
    reducer2: ee.Reducer.min(),
    sharedInputs: true
  })
  .combine({
    reducer2: ee.Reducer.max(),
    sharedInputs: true
  })
  .combine({
    reducer2: ee.Reducer.stdDev(),
    sharedInputs: true
  })
  .combine({
    reducer2: ee.Reducer.count(),
    sharedInputs: true
  })
  .combine({
    reducer2: ee.Reducer.sum(),
    sharedInputs: true
  });


// =============================================================
// 6. SITE-LEVEL STATISTICS: 1,522 SITES
// =============================================================

var siteStatistics = analysisImage.reduceRegions({
  collection: sites,
  reducer: statisticsReducer,
  crs: rasterCrs,
  crsTransform: rasterTransform,
  tileScale: 4,
  maxPixelsPerRegion: 1e8
});


// =============================================================
// 7. CALCULATE SITE-LEVEL PERCENTAGES AND CHANGES
// =============================================================

var siteResults = siteStatistics.map(function(feature) {

  function safeNumber(value) {
    return ee.Number(
      ee.Algorithms.If(
        ee.Algorithms.IsEqual(value, null),
        0,
        value
      )
    );
  }

  var green17 = safeNumber(feature.get('Green2017_ha_sum'));
  var red17 = safeNumber(feature.get('Red2017_ha_sum'));
  var valid17 = safeNumber(feature.get('ValidArea2017_ha_sum'));

  var green25 = safeNumber(feature.get('Green2025_ha_sum'));
  var red25 = safeNumber(feature.get('Red2025_ha_sum'));
  var valid25 = safeNumber(feature.get('ValidArea2025_ha_sum'));

  var greenPct17 = ee.Number(
    ee.Algorithms.If(
      valid17.gt(0),
      green17.divide(valid17).multiply(100),
      0
    )
  );

  var redPct17 = ee.Number(
    ee.Algorithms.If(
      valid17.gt(0),
      red17.divide(valid17).multiply(100),
      0
    )
  );

  var greenPct25 = ee.Number(
    ee.Algorithms.If(
      valid25.gt(0),
      green25.divide(valid25).multiply(100),
      0
    )
  );

  var redPct25 = ee.Number(
    ee.Algorithms.If(
      valid25.gt(0),
      red25.divide(valid25).multiply(100),
      0
    )
  );

  var ndviMean17 = feature.get('NDVI_2017_mean');
  var ndviMean25 = feature.get('NDVI_2025_mean');
  var changeMean = feature.get('NDVI_Change_mean');

  var missingMean17 = ee.Algorithms.IsEqual(ndviMean17, null);
  var missingMean25 = ee.Algorithms.IsEqual(ndviMean25, null);
  var missingChange = ee.Algorithms.IsEqual(changeMean, null);

  var safeMean17 = safeNumber(ndviMean17);
  var safeMean25 = safeNumber(ndviMean25);
  var safeChange = safeNumber(changeMean);

  var meansAvailable = ee.Algorithms.If(
    missingMean17,
    false,
    ee.Algorithms.If(missingMean25, false, true)
  );

  var changeCategory = ee.Algorithms.If(
    missingChange,
    'No valid NDVI data',
    ee.Algorithms.If(
      safeChange.gt(0.10),
      'Strong improvement',
      ee.Algorithms.If(
        safeChange.gt(0.03),
        'Moderate improvement',
        ee.Algorithms.If(
          safeChange.gte(-0.03),
          'Little or no change',
          ee.Algorithms.If(
            safeChange.gte(-0.10),
            'Moderate decline',
            'Strong decline'
          )
        )
      )
    )
  );

  return feature.set({

    'Green_Percent_2017': greenPct17,
    'Red_Percent_2017': redPct17,

    'Green_Percent_2025': greenPct25,
    'Red_Percent_2025': redPct25,

    'Green_Area_Change_ha': green25.subtract(green17),
    'Red_Area_Change_ha': red25.subtract(red17),

    'Green_Percent_Change':
      greenPct25.subtract(greenPct17),

    'NDVI_Mean_Change_Check':
      ee.Algorithms.If(
        meansAvailable,
        safeMean25.subtract(safeMean17),
        null
      ),

    'NDVI_Improvement_Category': changeCategory
  });
});

print('SITE-LEVEL RESULTS');
print('Number of site records:', siteResults.size());
print('First five site records:', siteResults.limit(5));


// =============================================================
// 8. WOREDAS REPRESENTED IN THE SITE DATA
// =============================================================

var woredaNames = ee.List(
  sites.aggregate_array('Wereda_Nam')
).distinct().sort();

print('Woredas represented in restoration sites:', woredaNames);
print('Number of represented woredas:', woredaNames.size());


// =============================================================
// 9. WOREDА-LEVEL ANALYSIS
// =============================================================

var woredaResults = ee.FeatureCollection(
  woredaNames.map(function(name) {

    name = ee.String(name);

    var woredaSites = sites.filter(
      ee.Filter.eq('Wereda_Nam', name)
    );

    // Union of restoration-site footprints in this woreda.
    // This avoids counting overlapping site footprints twice
    // in the woreda raster statistics.
    var woredaGeometry = woredaSites.geometry();

    var stats = ee.Dictionary(
      analysisImage.reduceRegion({
        reducer: statisticsReducer,
        geometry: woredaGeometry,
        crs: rasterCrs,
        crsTransform: rasterTransform,
        maxPixels: 1e13,
        tileScale: 4
      })
    );

    var greenHa = ee.Number(
      ee.Algorithms.If(
        stats.get('Green2025_ha_sum'),
        stats.get('Green2025_ha_sum'),
        0
      )
    );

    var redHa = ee.Number(
      ee.Algorithms.If(
        stats.get('Red2025_ha_sum'),
        stats.get('Red2025_ha_sum'),
        0
      )
    );

    var validHa = ee.Number(
      ee.Algorithms.If(
        stats.get('ValidArea2025_ha_sum'),
        stats.get('ValidArea2025_ha_sum'),
        0
      )
    );

    var greenPct = ee.Number(
      ee.Algorithms.If(
        validHa.gt(0),
        greenHa.divide(validHa).multiply(100),
        0
      )
    );

    var siteArea = ee.Number(
      ee.Algorithms.If(
        woredaSites.aggregate_sum('area2dha'),
        woredaSites.aggregate_sum('area2dha'),
        0
      )
    );

    return ee.Feature(null, stats).set({

      'Woreda': name,

      'Number_of_Sites': woredaSites.size(),

      'Restoration_Site_Area_ha': siteArea,

      'Mean_NDVI_2017': stats.get('NDVI_2017_mean'),

      'Mean_NDVI_2025': stats.get('NDVI_2025_mean'),

      'Mean_NDVI_Change': stats.get('NDVI_Change_mean'),

      'Mean_Cover_2017': stats.get('Cover_2017_mean'),

      'Mean_Cover_2025': stats.get('Cover_2025_mean'),

      'Mean_Cover_Change': stats.get('Cover_Change_mean'),

      'Green_Area_2025_ha': greenHa,

      'Red_Area_2025_ha': redHa,

      'Green_Vegetation_Percent': greenPct,

      'Valid_Area_2025_ha': validHa,

      'Performance_Category':
        ee.Algorithms.If(
          ee.Number(stats.get('NDVI_2025_mean')).gte(0.50),
          'High',
          ee.Algorithms.If(
            ee.Number(stats.get('NDVI_2025_mean')).gte(0.30),
            'Moderate',
            'Low'
          )
        )
    });
  })
);


// =============================================================
// 10. RANK WOREDAS BY CURRENT NDVI
// =============================================================

var sortedWoredas = woredaResults.sort(
  'Mean_NDVI_2025', false
);

var sortedWoredaList = sortedWoredas.toList(
  sortedWoredas.size()
);

var rankedWoredas = ee.FeatureCollection(
  ee.List.sequence(
    0,
    sortedWoredas.size().subtract(1)
  ).map(function(index) {

    var feature = ee.Feature(
      sortedWoredaList.get(index)
    );

    return feature.set(
      'Rank',
      ee.Number(index).add(1)
    );
  })
);

print('FULL WOREDА NDVI RANKING');
print(rankedWoredas);

print('TOP WOREDAS');
print(rankedWoredas.limit(10));

print('BOTTOM WOREDAS');
print(rankedWoredas.sort('Rank', false).limit(10));


// =============================================================
// 11. RANK WOREDAS BY NDVI IMPROVEMENT
// =============================================================

var rankedNDVIChange = woredaResults.sort(
  'Mean_NDVI_Change', false
);

print('WOREDAS RANKED BY NDVI IMPROVEMENT');
print(rankedNDVIChange);


// =============================================================
// 12. RANK WOREDAS BY GREEN VEGETATION PERCENTAGE
// =============================================================

var rankedGreenPercentage = woredaResults.sort(
  'Green_Vegetation_Percent', false
);

print('WOREDAS RANKED BY GREEN VEGETATION');
print(rankedGreenPercentage);


// =============================================================
// 13. CHART: CURRENT MEAN NDVI BY WOREDA
// =============================================================

var chartNDVI = ui.Chart.feature.byFeature({
  features: rankedWoredas,
  xProperty: 'Woreda',
  yProperties: ['Mean_NDVI_2025']
})
.setChartType('ColumnChart')
.setOptions({
  title: '2025 Mean NDVI by Woreda',
  hAxis: {title: 'Woreda', slantedText: true},
  vAxis: {title: 'Mean NDVI'},
  legend: {position: 'none'},
  height: 450
});

print(chartNDVI);


// =============================================================
// 14. CHART: NDVI IMPROVEMENT BY WOREDA
// =============================================================

var chartChange = ui.Chart.feature.byFeature({
  features: rankedNDVIChange,
  xProperty: 'Woreda',
  yProperties: ['Mean_NDVI_Change']
})
.setChartType('ColumnChart')
.setOptions({
  title: '2017–2025 NDVI Improvement by Woreda',
  hAxis: {title: 'Woreda', slantedText: true},
  vAxis: {title: 'Mean NDVI Change'},
  legend: {position: 'none'},
  height: 450
});

print(chartChange);


// =============================================================
// 15. CHART: GREEN VEGETATION PERCENTAGE
// =============================================================

var chartGreen = ui.Chart.feature.byFeature({
  features: rankedGreenPercentage,
  xProperty: 'Woreda',
  yProperties: ['Green_Vegetation_Percent']
})
.setChartType('ColumnChart')
.setOptions({
  title: '2025 Green Vegetation Percentage by Woreda',
  hAxis: {title: 'Woreda', slantedText: true},
  vAxis: {title: 'Green vegetation (%)'},
  legend: {position: 'none'},
  height: 450
});

print(chartGreen);


// =============================================================
// 16. CHART: RESTORATION SITE AREA BY WOREDA
// =============================================================

var chartArea = ui.Chart.feature.byFeature({
  features: woredaResults.sort(
    'Restoration_Site_Area_ha', false
  ),
  xProperty: 'Woreda',
  yProperties: ['Restoration_Site_Area_ha']
})
.setChartType('ColumnChart')
.setOptions({
  title: 'Restoration Site Area by Woreda',
  hAxis: {title: 'Woreda', slantedText: true},
  vAxis: {title: 'Restoration area (ha)'},
  legend: {position: 'none'},
  height: 450
});

print(chartArea);


// =============================================================
// 17. NDVI IMPROVEMENT CLASSIFICATION
// =============================================================

// Class 1: Strong decline (< -0.10)
// Class 2: Moderate decline (-0.10 to < -0.03)
// Class 3: Little/no change (-0.03 to +0.03)
// Class 4: Moderate improvement (> +0.03 to +0.10)
// Class 5: Strong improvement (> +0.10)

var ndviChangeClass = ee.Image(0)
  .where(ndviChange.lt(-0.10), 1)

  .where(
    ndviChange.gte(-0.10)
      .and(ndviChange.lt(-0.03)), 2
  )

  .where(
    ndviChange.gte(-0.03)
      .and(ndviChange.lte(0.03)), 3
  )

  .where(
    ndviChange.gt(0.03)
      .and(ndviChange.lte(0.10)), 4
  )

  .where(ndviChange.gt(0.10), 5)

  .rename('NDVI_Improvement_Class')
  .toByte()
  .updateMask(ndviChange.mask());


// =============================================================
// 18. MAP VISUALIZATION
// =============================================================

Map.centerObject(sites, 8);

// Continuous NDVI change
Map.addLayer(
  ndviChange.clip(exportRegion),
  {
    min: -0.20,
    max: 0.20,
    palette: [
      'red',
      'orange',
      'yellow',
      'lightgreen',
      'darkgreen'
    ]
  },
  'NDVI Improvement - B5'
);

// Classified NDVI change
Map.addLayer(
  ndviChangeClass.clip(exportRegion),
  {
    min: 1,
    max: 5,
    palette: [
      'red',
      'orange',
      'yellow',
      'lightgreen',
      'darkgreen'
    ]
  },
  'NDVI Improvement Classes'
);

// Current NDVI
Map.addLayer(
  ndvi2025.clip(exportRegion),
  {
    min: 0,
    max: 0.8,
    palette: ['brown', 'yellow', 'lightgreen', 'darkgreen']
  },
  'Current NDVI 2025',
  false
);

// Restoration site boundaries
var siteBoundaries = ee.Image().byte().paint({
  featureCollection: sites,
  color: 1,
  width: 1
});

Map.addLayer(
  siteBoundaries,
  {palette: ['000000']},
  '1,522 Restoration Site Boundaries'
);


// =============================================================
// 19. MAP LEGEND
// =============================================================

var legend = ui.Panel({
  style: {
    position: 'bottom-left',
    padding: '8px 12px'
  }
});

legend.add(ui.Label({
  value: 'NDVI Improvement (B5)',
  style: {
    fontWeight: 'bold',
    fontSize: '14px'
  }
}));

var legendItems = [
  ['Strong decline (< -0.10)', 'red'],
  ['Moderate decline', 'orange'],
  ['Little/no change', 'yellow'],
  ['Moderate improvement', 'lightgreen'],
  ['Strong improvement (> +0.10)', 'darkgreen']
];

legendItems.forEach(function(item) {

  var colorBox = ui.Label('', {
    backgroundColor: item[1],
    padding: '8px',
    margin: '0 6px 4px 0'
  });

  var description = ui.Label(item[0]);

  legend.add(ui.Panel({
    widgets: [colorBox, description],
    layout: ui.Panel.Layout.Flow('horizontal')
  }));
});

Map.add(legend);


// =============================================================
// 20. EXPORT SITE-LEVEL CSV
// =============================================================

Export.table.toDrive({
  collection: siteResults,
  description: 'Amhara_1522_NDVI_Site_Statistics',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_1522_NDVI_Site_Statistics',
  fileFormat: 'CSV'
});


// =============================================================
// 21. EXPORT FULL WOREDА RANKING CSV
// =============================================================

Export.table.toDrive({
  collection: rankedWoredas,
  description: 'Amhara_Woreda_NDVI_Full_Ranking',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_Woreda_NDVI_Full_Ranking',
  fileFormat: 'CSV'
});


// =============================================================
// 22. EXPORT TOP 10 WOREDAS
// =============================================================

Export.table.toDrive({
  collection: rankedWoredas.limit(10),
  description: 'Amhara_Top10_NDVI_Woredas',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_Top10_NDVI_Woredas',
  fileFormat: 'CSV'
});


// =============================================================
// 23. EXPORT BOTTOM 10 WOREDAS
// =============================================================

Export.table.toDrive({
  collection: rankedWoredas.sort('Rank', false).limit(10),
  description: 'Amhara_Bottom10_NDVI_Woredas',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_Bottom10_NDVI_Woredas',
  fileFormat: 'CSV'
});


// =============================================================
// 24. EXPORT CONTINUOUS NDVI IMPROVEMENT B5
// =============================================================

Export.image.toDrive({
  image: ndviChange,
  description: 'Amhara_REDD_1522_NDVI_Improvement_B5',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_REDD_1522_NDVI_Improvement_B5',
  region: exportRegion,
  crs: rasterCrs,
  crsTransform: rasterTransform,
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 25. EXPORT CLASSIFIED NDVI IMPROVEMENT
// =============================================================

Export.image.toDrive({
  image: ndviChangeClass,
  description: 'Amhara_REDD_1522_NDVI_Improvement_Classes',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_REDD_1522_NDVI_Improvement_Classes',
  region: exportRegion,
  crs: rasterCrs,
  crsTransform: rasterTransform,
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 26. EXPORT THREE-BAND NDVI CONDITION CHANGE
// =============================================================

var ndviConditionChange = ee.Image.cat([
  ndvi2017,
  ndvi2025,
  ndviChange
]).toFloat();

Export.image.toDrive({
  image: ndviConditionChange,
  description: 'Amhara_REDD_1522_NDVI_Condition_Change',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_REDD_1522_NDVI_Condition_Change',
  region: exportRegion,
  crs: rasterCrs,
  crsTransform: rasterTransform,
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 27. EXPORT ORIGINAL SIX-BAND MONITORING RASTER
// =============================================================

Export.image.toDrive({
  image: raster.select([
    'b1', 'b2', 'b3', 'b4', 'b5', 'b6'
  ]),
  description: 'Amhara_REDD_1522_Sites_6Band_GeoTIFF',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_REDD_1522_Sites_6Band_GeoTIFF',
  region: exportRegion,
  crs: rasterCrs,
  crsTransform: rasterTransform,
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 28. FINAL VALIDATION
// =============================================================

print('====================================');
print('FINAL VALIDATION');
print('====================================');

print('Expected cleaned sites: 1522');
print('Actual cleaned sites:', sites.size());

print('Site statistics records:', siteResults.size());

print('Woreda statistics records:', woredaResults.size());

print('NDVI change image:', ndviChange);

print('NDVI class image:', ndviChangeClass);

print('NDVI change classification values: 1 to 5');

print('All export tasks are now configured.');
print('Open the Tasks tab to start the exports.');
