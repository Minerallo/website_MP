export const model=['Merdith et al. (2021) · SPHERE calculations','https://doi.org/10.1016/j.earscirev.2020.103477','https://doi.org/10.5281/zenodo.13635864'];
const macro=['Zaffos, Finnegan & Peters (2017)','https://doi.org/10.1073/pnas.1702297114','https://github.com/UW-Macrostrat/PNAS_201702297/tree/master/FinalData'];
const zircon=['Wu et al. (2023) · v2.1','https://doi.org/10.5194/essd-15-5171-2023','https://doi.org/10.5281/zenodo.8303076'];
const climate=['Judd et al. (2024) · PhanDA','https://doi.org/10.1126/science.adk3705','https://github.com/EJJudd/PhanDA'];
const rocks=['Boucot et al. (2013) · GPlates','','https://github.com/GPlates/gplates-web-service/blob/master/django/GWS/data/paleo/Boucot_paleolithology.csv'];
export const quantities={speed:'Normal convergence',sub:'Subducting speed',over:'Overriding speed',length:'Trench length'};
export const seriesGroups=[
 ['Reconstructed sites',model,[['atlantic','Brazil–Angola site separation','km']]],
 ['Zircon geochronology',zircon,[['h4','Zircon age counts','analyses']]],
 ['Continents',macro,[['h0','Continental fragmentation','index']]],
 ['Continents',model,[['h1','Blocks ≥1 million km²','blocks'],['h3','Blocks ≥5 million km²','blocks'],['h2','Largest block share','%'],[7,'Continental area in tropics','%'],[9,'Continental area','km²']]],
 ['Plate motion',model,[[1,'Continental RMS speed','cm/yr'],[24,'Normal convergence','cm/yr'],[2,'Subduction length','km'],[3,'Ridge length','km'],[4,'Subduction / ridge','ratio'],[27,'Converging trenches','km'],[28,'Separating trenches','km'],[5,'Unfiltered mid-ocean ridges','km']]],
 ['Global temperature',climate,[[15,'Surface temperature · median','°C'],[14,'Temperature · 16th percentile','°C'],[16,'Temperature · 84th percentile','°C']]],
 ['Sedimentary record',rocks,[[19,'Coal','records'],[20,'Evaporites','records'],[21,'Bauxite','records'],[22,'Tillites and dropstones','records'],[23,'Before reconstruction','records']]],
 ['Marine record',macro,[['h5','Marine genera','genera'],['h6','Marine rock record','records']]],
 ['Model coverage',model,[[6,'Continental velocity coverage','%'],[8,'Unresolved ridge length','km'],[10,'Plate coverage','%'],[25,'Convergence coverage','%'],[26,'Polarity coverage','%'],[29,'Resolved convergence length','km']]],
];
export const gridFields={
 gridAge:{name:'Oceanic crustal age · grid',unit:'Myr',breaks:[20,60,100],source:['Seton et al. (2020)','https://doi.org/10.1029/2020GC009214']},
 gridDepth:{name:'Water depth · grid',unit:'km',breaks:[3,5,7],source:['SRTM15+ v2.7','https://doi.org/10.1029/2019EA000658']},
 gridSed:{name:'Sediment thickness · grid',unit:'km',breaks:[.5,1,3],source:['GlobSed','https://doi.org/10.1029/2018GC008115']}
};
const slabSource=['Hayes (2018) · Slab2','https://doi.org/10.5066/F7PV6JNV'];
export const slabFields={
 slabDepth:{name:'Slab2 depth',unit:'km',breaks:[7,10,20],source:slabSource},
 slabUnc:{name:'Slab2 depth uncertainty',unit:'km',breaks:[5,7,9],source:slabSource}
};
export const fields={
 fill:{name:'Trench fill',breaks:[1,3,6]},
 depth:{name:'Trench depth',breaks:[3,5,7]},
 plate:{name:'Incoming sediment',breaks:[.5,1,3]},
 channel:{name:'Channel thickness',breaks:[.5,1,2]},
 close0:{name:'Normal convergence · 0 Ma',unit:'cm/yr',breaks:[0,4,8]},
 down0:{name:'Subducting speed · 0 Ma',unit:'cm/yr',breaks:[2,5,8]},
 up0:{name:'Overriding speed · 0 Ma',unit:'cm/yr',breaks:[2,5,8]},
 eqMean:{name:'Mean earthquake magnitude',unit:'M',breaks:[5,5.5,6]},
 eqMax:{name:'Largest earthquake',unit:'M',breaks:[5,6,7]},
 eqDepth:{name:'Mean earthquake depth',unit:'km',breaks:[35,70,300]},
 eqCount:{name:'Nearby earthquakes',unit:'events',breaks:[1,5,20]},
 ...gridFields,...slabFields,
 type:{name:'Margin type',labels:['Accretionary','Erosional'],colours:['#007575','#b24f17']}
};
export const models={
 heat:{name:'Heat flow',index:3,unit:'mW/m²',breaks:[50,75,100]},
 stress:{name:'Shear stress',index:4,unit:'MPa',breaks:[10,15,20]}
};
export const regionalFields={
 heat:models.heat,stress:models.stress,
 crustMu:{name:'Effective friction · crust',unit:'μ',breaks:[.03,.05,.09]},
 mantleMu:{name:'Effective friction · mantle',unit:'μ',breaks:[.02,.022,.025]}
};
export const locations={lat:{name:'Latitude',unit:'°N',breaks:[-30,0,30]},lon:{name:'Longitude',unit:'°E',breaks:[-90,0,90]}};
export const eventFields={
 eqMag:{name:'Event magnitude',unit:'M',breaks:[5,6,7]},
 eqZ:{name:'Hypocentral depth',unit:'km',breaks:[35,70,300]},
 eqDist:{name:'Epicentral distance to match',unit:'km',breaks:[25,50,100]},
 eqLat:{name:'Epicentre latitude',unit:'°N',breaks:[-30,0,30]},
 eqLon:{name:'Epicentre longitude',unit:'°E',breaks:[-90,0,90]}
};
export const axes={...fields,...regionalFields,...locations,...eventFields};
export const fieldGroups={'Profile observations':['fill','depth','plate','channel'],'Seafloor grids':Object.keys(gridFields),'Slab geometry':Object.keys(slabFields),'Individual earthquakes':Object.keys(eventFields),'Earthquakes by location':['eqCount','eqMax','eqMean','eqDepth'],'Plate motion':['close0','down0','up0'],'Regional models':Object.keys(regionalFields),'Coordinates':Object.keys(locations)};
