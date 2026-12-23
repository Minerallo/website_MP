// Each entry links to the provider. Pictures are local illustrations with independent credits.
const nasa='https://images.nasa.gov/details/';
const modis='NASA GSFC · Jeff Schmaltz, MODIS Land Rapid Response Team';
const station='NASA · International Space Station';
const etopo=['NOAA NCEI · ETOPO 2022, shaded relief','https://doi.org/10.25921/fd45-gt74'];
const birds=['Bird (2003) · PB2002, via H. Ahlenius / Nordpil','https://github.com/fraxen/tectonicplates'];
const odc=['ODC Attribution 1.0','https://opendatacommons.org/licenses/by/1-0/'];
const ccby=['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'];
const comcat=['USGS ComCat · M4.5 and above, 10 Dec 2025 to 9 Dec 2026','../data/earthquakes-year.json'];
function photo(file,caption,credit){
 const source=file.match(/^g\d{4}$/)?'GSFC_20171208_Archive_e00'+file.slice(1):file;
 return {src:'./sphere/tool-images/'+file+'.jpg',caption,credits:[[credit,nasa+source]]};
}
function map(view,caption,...sources){
 return {view,caption,credits:[etopo,...sources]};
}
const topics={plates:'Tectonics',terrain:'Topography & oceans',hazards:'Earthquakes & volcanoes',rocks:'Geology',climate:'Climate & ice',images:'Satellites',models:'Modelling & GIS'};
const formats={web:'Interactive map',data:'Data archive',code:'Software'};
function resource(id,name,org,format,tags,href,description,image,keywords=''){
 return {id,name,org,format,tags:tags.split(' '),href,description,image,keywords};
}
export const resources=[
 resource('submap','Submap','Géosciences Montpellier','web','plates hazards','https://submap.gm.umontpellier.fr/submap-database',
  'Compare subduction zones on a map, then examine how the descending plate bends beneath each margin.',
  map('submap','Trench profile locations around Japan and the Kuril Islands, drawn from the SPHERE atlas.',['Lallemand et al. (2024) · Supplementary Table S1, locations replotted','https://doi.org/10.5802/crgeos.252'],ccby),'subduction slab geometry dip trenches sediments seismicity'),
 resource('etopo','ETOPO 2022','NOAA NCEI','data','terrain','https://www.ncei.noaa.gov/products/etopo-global-relief-model',
  'Download a global elevation grid that joins mountain ranges, continental shelves and the deep seafloor.',
  map('etopo','Shaded relief of the Andes, the Peru–Chile Trench and the Pacific seafloor. Display resolution is reduced.'),'bathymetry DEM topography relief ocean floor ice surface bedrock'),
 resource('worldview','NASA Worldview','NASA Earthdata','web','images climate hazards','https://worldview.earthdata.nasa.gov/',
  'Move through daily satellite imagery to follow ash plumes, wildfires, storms and changing ice cover.',
  photo('g2050','Ash drifting from Eyjafjallajökull, Iceland, on 6 May 2010.',modis),'remote sensing weather wildfire volcano atmosphere MODIS'),
 resource('gplates','GPlates','GPlates project','code','plates models','https://www.gplates.org/',
  'Reconstruct continents through geological time. Load a rotation model and follow a plate or a sample site into the past.',
  {src:'./sphere/earth.jpg',caption:'SPHERE reconstruction of continental crust and plate boundaries at 250 Ma.',credits:[['SPHERE · Merdith et al. (2021), model v1.2.4','https://doi.org/10.5281/zenodo.13635864']]},'continental drift palaeogeography paleogeography reconstruction kinematics pyGPlates'),
 resource('comcat','Earthquake Catalog','USGS · ComCat','data','hazards plates','https://earthquake.usgs.gov/earthquakes/search/',
  'Select an area, time range, magnitude and depth to map earthquakes or download an event catalogue.',
  map('quakes','Earthquakes around Indonesia. Larger symbols indicate greater magnitude. Yellow events are shallower than orange and purple events.',comcat),'seismicity seismic events EQ hypocentres fault'),
 resource('macrostrat','Macrostrat','University of Wisconsin–Madison','web','rocks','https://macrostrat.org/map/',
  'Select a point on a geological map to identify rock units, their ages and the source of the mapping.',
  photo('iss074e0301902','The Colorado River cutting through the Grand Canyon, Arizona.',station),'lithology lithological stratigraphy sediments formations geology'),
 resource('slab2','Slab2','USGS','data','plates hazards','https://doi.org/10.5066/F7PV6JNV',
  'Download modelled slab surfaces and uncertainties to estimate how deep a plate lies beneath a volcano or earthquake.',
  map('slabs','Slab2 beneath South America. The modelled slab surface deepens inland from yellow through orange to violet.',['Hayes (2018) · Slab2, sampled at 0.2°','https://doi.org/10.5066/F7PV6JNV']),'subduction zone depth dip slab geometry trench megathrust'),
 resource('heatflow','Global Heat Flow Database','International Heat Flow Commission','data','plates rocks terrain','https://www.heatflow.world/',
  'Find measurements of heat escaping through continents and the seafloor. Follow a measurement back to its study.',
  photo('g0775','Iceland and the surrounding North Atlantic seen by Terra.',modis),'heatflow geothermal lithosphere thermal flux IHFC'),
 resource('gvp','Global Volcanism Program','Smithsonian Institution','data','hazards rocks','https://volcano.si.edu/search_volcano.cfm',
  'Look up a volcano by name or region, read its eruption history and trace reports to the original observations.',
  photo('PIA03371','Mount Etna, Sicily, in a perspective view made with ASTER imagery.','NASA / JPL'),'volcanoes eruptions holocene pleistocene volcanism magma GVP'),
 resource('gmrt','GMRT MapTool','Global Multi-Resolution Topography','web','terrain','https://www.gmrt.org/GMRTMapTool/',
  'Draw a line across a ridge or trench to see a depth profile, or choose a region and export a terrain grid.',
  map('gmrt','Shaded relief of the Mid-Atlantic Ridge from NOAA’s ETOPO 2022 grid.'),'bathymetry seafloor elevation multibeam cross section'),
 resource('opentopo','OpenTopography','OpenTopography','web','terrain images','https://portal.opentopography.org/datasets',
  'Search by location for lidar surveys, point clouds and digital elevation models at different resolutions.',
  photo('PIA03312','Radar relief near Laguna Meliquina in the Argentine Andes.','NASA / JPL / NIMA · SRTM'),'dem lidar topography raster relief terrain'),
 resource('gebco','GEBCO','General Bathymetric Chart of the Oceans','data','terrain','https://www.gebco.net/data-products/gridded-bathymetry-data',
  'Get global bathymetry and use the accompanying grid to identify which type of source underlies each cell.',
  photo('PIA03401','Australia’s Great Barrier Reef as seen by the MISR instrument on Terra.','NASA / GSFC / LaRC / JPL · MISR Team'),'bathymetry depth ocean seabed grids elevation seafloor'),
 resource('gem','Global Active Faults','GEM Foundation','data','hazards plates','https://github.com/GEMScienceTools/gem-global-active-faults',
  'Download active fault traces for GIS and inspect fault motion and slip rates where the source mapping provides them.',
  map('faults','Mapped fault traces in the eastern Mediterranean, drawn over regional relief. Coverage varies by country.',['Styron & Pagani (2020) · GEM, traces rounded and replotted','https://doi.org/10.1177/8755293020944182'],['Fault layer · CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/']),'earthquake geodesy tectonic structures faults slip'),
 resource('gcmt','Global CMT','Global CMT project','data','hazards plates','https://www.globalcmt.org/CMTsearch',
  'Search moment tensors to compare the style of faulting in earthquakes at different depths and plate boundaries.',
  map('cmt','USGS earthquake locations in the southwest Pacific, coloured by depth. The dots show epicentres.',comcat),'focal mechanism beachball seismology earthquake centroid moment tensor'),
 resource('gportal','GPlates Portal','EarthByte','web','plates terrain','https://portal.gplates.org/',
  'Explore digital globes in a browser to see ocean crust ages, plate boundaries and other global datasets.',
  map('plates','Plate boundaries around the eastern Pacific. Orange marks subduction, turquoise spreading and pale yellow transform motion.',birds,odc),'ocean floor age plates reconstructions tectonics seafloor'),
 resource('marine','Marine Geoscience Data System','MGDS','data','terrain rocks plates','https://www.marine-geo.org/',
  'Find research cruises and locate ship tracks, bathymetric surveys, seismic profiles and marine samples.',
  photo('g1418','A phytoplankton bloom in the North Atlantic Ocean.',modis),'marine geology multibeam sediment seismic reflection cruises ocean'),
 resource('globsed','GlobSed','NOAA NCEI · CaltechDATA archive','data','terrain rocks plates','https://data.caltech.edu/records/k4070-ngc79',
  'Download the global grid of sediment thickness across the seafloor and continental margins. Trench fill is measured separately.',
  photo('g2160','The Lena River delta in a Landsat 7 image from 27 July 2000.','NASA / USGS · Landsat 7'),'sediment thickness seafloor trench flux erosion subduction'),
 resource('earthchem','EarthChem','IEDA','data','rocks','https://earthchem.org/',
  'Find chemical analyses of rocks and sediments, then compare samples by location, material or element.',
  photo('41g-120-040','The Makran ranges and Indus basin seen from the Space Shuttle.','NASA · STS-41G'),'geochemistry samples isotope petrology zircon PetDB GEOROC'),
 resource('pbdb','PBDB Navigator','Paleobiology Database','web','rocks climate','https://paleobiodb.org/navigator/',
  'Choose a fossil group and geological interval to see where specimens have been recorded and which papers describe them.',
  photo('iss069e003192','Himalayan peaks and sedimentary terrain near Mount Everest.',station),'paleontology palaeontology fossils biodiversity evolution paleobiology deep time'),
 resource('paleo','Paleoclimatology','NOAA NCEI','data','climate rocks','https://www.ncei.noaa.gov/products/paleoclimatology',
  'Search ice cores, tree rings, corals and sediment records for evidence of past temperature and rainfall.',
  photo('g1753','A frozen melt pond on the Greenland ice sheet.','NASA · Jim Yungel, Operation IceBridge'),'palaeoclimate paleoclimate proxies precipitation glaciation marine sediments'),
 resource('seaice','Sea Ice Index','NSIDC','web','climate images','https://nsidc.org/data/seaice_index/',
  'Compare daily and monthly sea ice maps in the Arctic and Antarctic, or follow the change in ice extent over time.',
  photo('g0643','Drifting sea ice in the Greenland Sea.',modis),'climate cryosphere ice cover extent polar satellite'),
 resource('copernicus','Copernicus Browser','Copernicus Data Space Ecosystem','web','images climate terrain','https://browser.dataspace.copernicus.eu/',
  'Search Sentinel scenes by date and cloud cover to compare a glacier, river or coastline through time.',
  photo('g1938','Matusevich Glacier, Antarctica, from Earth Observing-1.','NASA Earth Observatory · Jesse Allen and Robert Simmon, EO-1 team'),'earth observation remote sensing satellite imagery radar optical'),
 resource('pangaea','PANGAEA','AWI & MARUM','data','climate rocks terrain','https://www.pangaea.de/',
  'Find georeferenced datasets from published studies, including marine cores, rock samples and environmental time series.',
  photo('g1711','Sea ice in the Chukchi Sea.','NASA · Kathryn Hansen'),'sediments archive research data DOI repository polar ocean'),
 resource('aspect','ASPECT','Computational Infrastructure for Geodynamics','code','plates models','https://aspect.geodynamics.org/',
  'Simulate mantle convection, subduction and lithospheric deformation with a finite element code.',
  {src:'../img/datadriven_model.png',caption:'An ASPECT simulation showing topography, deformation and temperature.',credits:[['Michaël Pons · Model gallery','model_gallery.html']]},'geodynamics numerical modelling simulation mantle rheology C++'),
 resource('worldbuilder','Geodynamic World Builder','World Builder project','code','plates models','https://geodynamicworldbuilder.github.io/',
  'Define plates, slabs and other structures to generate the initial geometry and material fields for geodynamic models.',
  photo('iss058e000188','The Chilean coast and the Andes viewed from orbit.',station),'GWB initial conditions subduction setup modelling simulation'),
 resource('fastscape','FastScape','FastScape project','code','terrain models climate','https://fastscape.org/',
  'Model how uplift, river incision and sediment transport shape a landscape. Explore the Python tools and numerical libraries.',
  {src:'./sphere/copper-river.jpg',caption:'The Copper River carrying glacial sediment to the Gulf of Alaska.',credits:[['NASA Earth Observatory · Landsat 8','https://science.nasa.gov/earth/earth-observatory/copper-river-delta-81784/']]},'surface processes landscape evolution erosion rainfall geomorphology Fastscapelib'),
 resource('qgis','QGIS','QGIS project','code','models terrain images','https://www.qgis.org/',
  'Combine raster grids, field observations and geological boundaries, analyse their spatial relationships and prepare maps.',
  photo('PIA03310','Colour-coded elevation and shaded relief in the Argentine Andes.','NASA / JPL / NIMA · SRTM'),'GIS desktop cartography shapefile geopackage geojson spatial analysis'),
 resource('gmt','Generic Mapping Tools','GMT project','code','models terrain','https://www.generic-mapping-tools.org/',
  'Script reproducible maps and cross-sections from grids and tables, with control over projections, contours and colour scales.',
  map('gmt','Shaded topography of the Himalayas and Tibetan Plateau, rendered from ETOPO.'),'cartography GMT PyGMT GIS command line maps geophysics'),
 resource('geomapapp','GeoMapApp','Lamont-Doherty Earth Observatory','code','models terrain plates','https://www.geomapapp.org/',
  'Inspect bathymetry alongside seismic lines and cruise tracks, and bring your own observations into a desktop map.',
  photo('PIA24983','Apusiaajik Glacier on the coast of Greenland.','NASA / JPL-Caltech'),'GIS profiles ocean seafloor marine geophysics Java'),
 resource('earthbyte','EarthByte resources','University of Sydney','data','plates models','https://www.earthbyte.org/category/resources/',
  'Find plate models, rotation files and supporting datasets for reconstructing ancient oceans and continents.',
  photo('iss058e006004','Argentina, Chile and the Andes from the International Space Station.',station),'GPlates pyGPlates palaeogeography plate tectonics deep time')
];

const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('–','-');
export function matching({topic='',format='',query='',savedOnly=false},saved=new Set()){
 const terms=fold(query).trim().split(/\s+/);
 return resources.filter(r=>{
  if(topic&&!r.tags.includes(topic)||format&&format!==r.format||savedOnly&&!saved.has(r.id))return false;
  const text=fold([r.name,r.org,r.description,r.keywords,formats[r.format],...r.tags.map(t=>topics[t])].join(' '));
  return terms.every(t=>text.includes(t));
 });
}
const storeKey='sphere.directory.v1';
let mounted=false;
export function openDirectory(q){
 if(mounted)return;
 const grid=q('toolGrid'),count=q('toolTotal'),subjects=q('toolTopics'),query=q('toolQuery'),format=q('toolFormat');
 const details=q('toolInfo'),saved=new Set(),cards=new Map(),buttons=new Map();
 const filter={topic:'',savedOnly:false};
 try{
  const ids=JSON.parse(localStorage.getItem(storeKey)||'[]');
  if(Array.isArray(ids))for(const r of resources)if(ids.includes(r.id))saved.add(r.id);
 }catch{q('toolStorage').hidden=false}
 function element(tag,text,cls){
  const el=document.createElement(tag);
  if(text)el.textContent=text;
  if(cls)el.className=cls;
  return el;
 }
 function external(a,url){a.href=url;a.target='_blank';a.rel='noopener noreferrer'}
 function button(name,label,cls){
  const b=element('button',null,cls);b.type='button';b.title=label;b.setAttribute('aria-label',label);
  b.innerHTML='<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
  return b;
 }
 // Share the terrain decoder, but only fetch overlays when the corresponding cards approach the viewport.
 const pending=new WeakMap();
 function loadMap(target){
  if(!pending.has(target)){
   images.unobserve(target);
   pending.set(target,import('./tool-maps.js').then(m=>m.drawMap(target,target.dataset.map)).then(()=>true,()=>{
    target.replaceWith(element('span','Map unavailable','missingPreview'));
    return false;
   }));
  }
  return pending.get(target);
 }
 const images=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting)loadMap(target);
 },{rootMargin:'260px'});
 function showCredit(r,media){
  q('toolInfoTitle').textContent=r.name;
  const source=media.firstElementChild,copy=source.cloneNode(true);
  if(source.tagName==='CANVAS'){
   const waiting=element('span','Loading map…','missingPreview');
   q('creditFigure').replaceChildren(waiting);
   loadMap(source).then(loaded=>{
    if(!loaded){waiting.textContent='Map unavailable';return}
    copy.width=source.width;copy.height=source.height;
    copy.getContext('2d').drawImage(source,0,0);
    waiting.replaceWith(copy);
   });
  }else{
   q('creditFigure').replaceChildren(copy);
  }
  details.querySelector('figcaption').textContent=r.image.caption;
  const credit=details.querySelector('p');credit.replaceChildren();
  for(const [who,href] of r.image.credits){
   const a=element('a',who+' ↗');external(a,href);credit.append(a);
  }
  details.showModal();
 }
 function addCard(r){
  const card=element('article'),media=element('div',null,'toolMedia');
  const pic=element(r.image.src?'img':'canvas');
  if(r.image.src){
   pic.loading='lazy';pic.decoding='async';pic.alt=r.image.caption;pic.src=r.image.src;
   pic.onerror=()=>pic.replaceWith(element('span','Image unavailable','missingPreview'));
  }else{
   pic.dataset.map=r.image.view;pic.setAttribute('role','img');pic.setAttribute('aria-label',r.image.caption);
   images.observe(pic);
  }
  const credit=button('info','Image and credits for '+r.name,'toolCredit');
  credit.onclick=()=>showCredit(r,media);
  const save=button('bookmarkTool','Save '+r.name,'toolBookmark');
  save.setAttribute('aria-pressed',saved.has(r.id));
  save.onclick=()=>{
   if(saved.has(r.id))saved.delete(r.id);else saved.add(r.id);
   try{localStorage.setItem(storeKey,JSON.stringify([...saved]))}catch{q('toolStorage').hidden=false}
   save.setAttribute('aria-pressed',saved.has(r.id));
   render();
   if(card.hidden)q('toolSaved').focus({preventScroll:true});
  };
  const heading=element('h3'),a=element('a',r.name);external(a,r.href);
  a.title='Open '+r.name+' in a new tab';
  const arrow=element('span','↗');arrow.setAttribute('aria-hidden','true');a.append(arrow);heading.append(a);
  const body=element('div',null,'toolCopy');
  body.append(element('div',r.org,'provider'),heading,element('p',r.description));
  media.append(pic,element('span',formats[r.format],'toolBadge'));
  card.append(media,body,save,credit);
  cards.set(r,card);grid.append(card);
 }
 function render(){
  filter.query=query.value;filter.format=format.value;
  const matches=new Set(matching(filter,saved));
  for(const [r,el] of cards)el.hidden=!matches.has(r);
  for(const [key,b] of buttons)b.setAttribute('aria-pressed',key===filter.topic);
  q('toolSaved').setAttribute('aria-pressed',filter.savedOnly);
  q('savedTotal').textContent=saved.size;
  count.textContent=matches.size+' '+(filter.savedOnly?'saved ':'')+(matches.size===1?'resource':'resources');
  q('resetDirectory').hidden=!(filter.topic||filter.savedOnly||filter.query||filter.format)||!matches.size;
  const empty=q('toolEmpty');empty.hidden=matches.size>0;
  if(!matches.size){
   const noneSaved=filter.savedOnly&&!saved.size;
   empty.querySelector('h3').textContent=noneSaved?'No saved tools yet':'No matching tools';
   empty.querySelector('p').textContent=noneSaved?'Select the bookmark on a card to save it in this browser.':'Try another term or clear the filters to browse the full directory.';
  }
 }
 for(const [key,title] of Object.entries({'':'All topics',...topics})){
  const b=element('button',title);b.onclick=()=>{filter.topic=key;render()};
  buttons.set(key,b);subjects.append(b);
 }
 for(const [key,title] of Object.entries(formats))format.add(new Option(title,key));
 resources.forEach(addCard);
 details.querySelector('button').onclick=()=>details.close();
 details.onclick=e=>{if(e.target===details){
  const b=details.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)details.close();
 }};
 query.oninput=format.onchange=render;
 q('toolSaved').onclick=()=>{filter.savedOnly=!filter.savedOnly;render()};
 q('resetDirectory').onclick=q('allResources').onclick=()=>{
  query.value=format.value=filter.topic='';filter.savedOnly=false;render();query.focus({preventScroll:true});
 };
 render();mounted=true;
}
