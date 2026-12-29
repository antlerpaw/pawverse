// True 3D hybrid maps for the New era modes (2026-12-26).
// Design example: chess is a 3D chessboard map and you steer the snake to
// move the pieces. Every hybrid map here is geometry in the existing
// three.js scene under a perspective camera, never a flat 2D overlay.
// The 3D snake is the controller: its head selects, pushes, strikes and
// aims, its body is the paddle, trail and drag rope, and apples, growth
// and tail collision stay live in the main game underneath.
// All pieces, courts, crates, drums and tables are original procedural
// geometry drawn in code. No copied assets, names or branding.
export const HYBRID_KINDS={
  'hc-009681':'pong','hc-009682':'maze','hc-009683':'falling',
  'hc-009684':'chess','hc-009685':'dice','hc-009687':'taiko',
  'hc-009688':'breakout','hc-009689':'sokoban','hc-009690':'mines',
  'hc-009691':'pinball','hc-009692':'tower',
  'hc-010533':'pong', 'hc-010534':'maze', 'hc-010535':'falling', 'hc-010536':'chess', 'hc-010537':'dice', 'hc-010538':'taiko', 'hc-010539':'breakout', 'hc-010540':'sokoban', 'hc-010541':'mines', 'hc-010542':'pinball', 'hc-010543':'tower', 'hc-010544':'chess', 'hc-011052':'pong', 'hc-011053':'maze', 'hc-011054':'falling', 'hc-011055':'chess', 'hc-011056':'dice', 'hc-011057':'taiko', 'hc-011058':'breakout', 'hc-011059':'sokoban', 'hc-011060':'mines', 'hc-011061':'pinball', 'hc-011062':'tower', 'hc-011063':'chess', 'hc-011064':'pong', 'hc-011065':'maze', 'hc-011066':'falling', 'hc-011067':'chess', 'hc-011068':'dice', 'hc-011070':'taiko', 'hc-011071':'breakout', 'hc-011072':'sokoban', 'hc-011073':'mines', 'hc-011074':'pinball', 'hc-011075':'tower', 'hc-011076':'pong', 'hc-011077':'maze', 'hc-011078':'falling', 'hc-011079':'chess', 'hc-011080':'dice', 'hc-011082':'taiko', 'hc-011083':'breakout', 'hc-011084':'sokoban', 'hc-011085':'mines', 'hc-011086':'pinball', 'hc-011087':'tower',
  'hc-011088':'timeloop', 'hc-011089':'pocket', 'hc-011090':'joker', 'hc-011091':'possess', 'hc-011092':'bomb', 'hc-011093':'stretch', 'hc-011094':'audio', 'hc-011095':'deck', 'hc-011096':'bullet', 'hc-011097':'portalboss', 'hc-011098':'perspective', 'hc-011099':'impossible', 'hc-011100':'mathkey',
  'hc-011101':'slingshot', 'hc-011102':'sonar', 'hc-011103':'current', 'hc-011104':'escapement', 'hc-011105':'magnet', 'hc-011106':'vine', 'hc-011107':'floe', 'hc-011108':'pollinate', 'hc-011109':'beam', 'hc-011110':'switchyard', 'hc-011111':'vent', 'hc-011112':'shadow',
  'hc-011113':'sluice', 'hc-011114':'constellation', 'hc-011115':'oven', 'hc-011116':'crevasse', 'hc-011117':'sorting', 'hc-011118':'pressure', 'hc-011119':'kite', 'hc-011120':'smoker', 'hc-011121':'canallock', 'hc-011122':'spotlight', 'hc-011123':'irrigation', 'hc-011124':'comet',
  'hc-011125':'windmill', 'hc-011126':'mistvents', 'hc-011127':'domeslit', 'hc-011128':'kilncones', 'hc-011129':'marketscale', 'hc-011130':'seeddrill', 'hc-011131':'fireflyjar', 'hc-011132':'calving', 'hc-011133':'marionette', 'hc-011134':'ladderheights', 'hc-011135':'geargap', 'hc-011136':'ballast',
  'hc-011137':'abacus', 'hc-011138':'semaphore', 'hc-011139':'fallow', 'hc-011140':'trebuchet', 'hc-011141':'dyemix', 'hc-011142':'loom',
  'hc-011143':'ferryhaul', 'hc-011144':'curlingsweep', 'hc-011145':'orrery', 'hc-011146':'sourdoughfold', 'hc-011147':'accordion', 'hc-011148':'tuganchor',
  'hc-011149':'triangulate', 'hc-011150':'pintumbler', 'hc-011151':'typewriter', 'hc-011152':'elevator', 'hc-011153':'digbrush', 'hc-011154':'origami',
  'hc-011155':'pottery', 'hc-011156':'graft', 'hc-011157':'quench', 'hc-011158':'icecore', 'hc-011159':'seismograph', 'hc-011160':'turnstile',
  'hc-011161':'glassblow', 'hc-011162':'centrifuge', 'hc-011163':'bookbinder', 'hc-011164':'choir', 'hc-011165':'auction', 'hc-011166':'firebreak',
  'hc-011167':'sheepdog', 'hc-011168':'avalanche', 'hc-011169':'pianotune', 'hc-011170':'roundabout', 'hc-011171':'tidalbore', 'hc-011172':'bonsai',
  'hc-011173':'boomerang', 'hc-011174':'waggle', 'hc-011175':'tightrope', 'hc-011176':'echomoth', 'hc-011177':'levee', 'hc-011178':'anttrail',
  'hc-011179':'dominotopple', 'hc-011180':'ikebana', 'hc-011181':'clepsydra', 'hc-011182':'pressedflower', 'hc-011183':'divingbell', 'hc-011184':'dreamcatcher',
  'hc-011185':'docking', 'hc-011186':'gelbands', 'hc-011187':'pcrcycle', 'hc-011188':'packetttl', 'hc-011189':'planetarium', 'hc-011190':'ropebridge',
  'hc-011191':'calligraphy', 'hc-011192':'headway', 'hc-011193':'changering', 'hc-011194':'lifostack', 'hc-011195':'morsekey', 'hc-011196':'tacking',
  'hc-011197':'foucault', 'hc-011198':'braille', 'hc-011199':'knitting', 'hc-011200':'organstops', 'hc-011201':'greenwave', 'hc-011202':'harmonics',
  'hc-011203':'astrolabe', 'hc-011204':'mycelium', 'hc-011205':'brewery', 'hc-011206':'falconry', 'hc-011207':'resurfacer', 'hc-011208':'goko',
  'hc-011209':'fresnel', 'hc-011210':'lockstitch', 'hc-011211':'hiveframe', 'hc-011212':'funicular', 'hc-011213':'darkroom', 'hc-011214':'cablestay',
  'hc-011215':'espresso', 'hc-011216':'canopyflare', 'hc-011217':'turbineyaw', 'hc-011218':'pushback', 'hc-011219':'coxswain', 'hc-011220':'firstlayer',
  'hc-011221':'archerywind', 'hc-011222':'deadreckon', 'hc-011223':'zdrag', 'hc-011224':'siphonhead', 'hc-011225':'seedstrat', 'hc-011226':'affinage',
  'hc-011227':'tidegauge', 'hc-011228':'annealing', 'hc-011229':'lunardistance', 'hc-011230':'reefing', 'hc-011231':'marbling', 'hc-011232':'electroplate',
  'hc-011233':'compostheat', 'hc-011234':'chocolatetemper', 'hc-011235':'aquaponics', 'hc-011236':'solderreflow', 'hc-011237':'snowmaking', 'hc-011238':'silkreeling',
  'hc-011239':'bellfounding', 'hc-011240':'fishweir', 'hc-011241':'seedvaultgerm', 'hc-011242':'frescogiornata', 'hc-011243':'ropewalklay', 'hc-011244':'reedthatching',
  'hc-011245':'drystone', 'hc-011246':'breastwheel', 'hc-011247':'fullingstocks', 'hc-011248':'icehouse', 'hc-011249':'ciderpress', 'hc-011250':'staddlestones',
  'hc-011251':'hurdleweave', 'hc-011252':'saltpan', 'hc-011253':'dovecote', 'hc-011254':'sawpit', 'hc-011255':'kipperhang', 'hc-011256':'warrenmound',
  'hc-011257':'parchmentherse', 'hc-011258':'besombind', 'hc-011259':'wheeltyre', 'hc-011260':'netmend', 'hc-011261':'rushlight', 'hc-011262':'saddlestitch',
  'hc-011263':'cooperadze', 'hc-011264':'flaxretting', 'hc-011265':'charcoalclamp', 'hc-011266':'thatchspar', 'hc-011267':'limekiln', 'hc-011268':'millfurrow',
  'hc-011269':'tinsolder', 'hc-011270':'lastpeg', 'hc-011271':'watergild', 'hc-011272':'boltrope', 'hc-011273':'horncomb', 'hc-011274':'willowsoak',
  'hc-011275':'pewtermould', 'hc-011276':'fletcher', 'hc-011277':'oakumdrive', 'hc-011278':'quernstone', 'hc-011279':'maltfloor', 'hc-011280':'teaselnap',
  'hc-011281':'pigmentstop', 'hc-011282':'madderdips', 'hc-011283':'gearmesh', 'hc-011284':'reheatwindow', 'hc-011285':'backsplice', 'hc-011286':'saggarstack',
  'hc-011287':'blackwork', 'hc-011288':'balancepans', 'hc-011289':'windveer', 'hc-011290':'canalpaddles', 'hc-011291':'barkliquor', 'hc-011292':'drydockpump',
  'hc-011293':'fretsawpierce', 'hc-011294':'chainmeasure', 'hc-011295':'diviningfork', 'hc-011296':'skateedges', 'hc-011297':'hopcure', 'hc-011298':'candledippairs',
  'hc-011299':'peatbank', 'hc-011300':'iceharvest', 'hc-011301':'fogsignal', 'hc-011302':'woolcard', 'hc-011303':'frisketpress', 'hc-011304':'butterchurn',
  'hc-011305':'etchbite', 'hc-011306':'spawnrun', 'hc-011307':'shearing', 'hc-011308':'quillvoice', 'hc-011309':'pouncecartoon', 'hc-011310':'windpump',
  'hc-011311':'oilpress', 'hc-011312':'tomatostring', 'hc-011313':'slatesplit', 'hc-011314':'potatoridge', 'hc-011315':'bellmethod', 'hc-011316':'grindstone',
  'hc-011317':'coraclepitch', 'hc-011318':'oysterrelay', 'hc-011319':'flintknap', 'hc-011320':'kelpash', 'hc-011321':'leadcame', 'hc-011322':'sundialalign',
  'hc-011323':'aeolianharp', 'hc-011324':'snowbridge', 'hc-011325':'raingarden', 'hc-011326':'theodolite', 'hc-011327':'onggi', 'hc-011328':'tidemill',
  'hc-011329':'solarstill', 'hc-011330':'vermibin', 'hc-011331':'rainbarrel', 'hc-011332':'mycebrick', 'hc-011333':'saffron', 'hc-011334':'espalier',
  'hc-011335':'hugelmound', 'hc-011336':'wickbed', 'hc-011337':'seedtape', 'hc-011338':'coldframe', 'hc-011339':'olla', 'hc-011340':'bokashi',
  'hc-011341':'shibori', 'hc-011342':'kintsugi', 'hc-011343':'heliograph', 'hc-011344':'cyanotype', 'hc-011345':'sashiko', 'hc-011346':'tatting',
  'hc-011347':'kumihimo', 'hc-011348':'washi', 'hc-011349':'gyotaku', 'hc-011350':'mokuhanga', 'hc-011351':'nerikomi', 'hc-011352':'temari',
  'hc-011353':'urushi', 'hc-011354':'cloisonne', 'hc-011355':'marquetry', 'hc-011356':'scrimshaw', 'hc-011357':'mokume', 'hc-011358':'granulation',
  'hc-011359':'filigree', 'hc-011360':'niello', 'hc-011361':'repousse', 'hc-011362':'tarkashi', 'hc-011363':'pietradura', 'hc-011364':'scagliola',
  'hc-011365':'guilloche', 'hc-011366':'champleve', 'hc-011367':'pliqueajour', 'hc-011368':'intaglio', 'hc-011369':'cameo', 'hc-011370':'damascene',
  'hc-011371':'ikat', 'hc-011372':'batik', 'hc-011373':'lostwax', 'hc-011374':'polelathe', 'hc-011375':'sgraffito', 'hc-011376':'encaustic',
  'hc-011377':'millefiori','hc-011378':'lampwork','hc-011379':'hedgelaying','hc-011380':'coppice','hc-011381':'basketry','hc-011382':'patedeverre',
  'hc-011383':'brickmould','hc-011384':'corkstrip','hc-011385':'feltroll','hc-011386':'goldpan','hc-011387':'mapletap','hc-011388':'soapcure',
  'hc-011389':'indigovat', 'hc-011390':'bobbinlace', 'hc-011391':'birchtar', 'hc-011392':'rushseat', 'hc-011393':'scythepeen', 'hc-011394':'hornbook',  'hc-011395':'waxtablet', 'hc-011396':'sprangframe', 'hc-011397':'nalbinding', 'hc-011398':'tabletweave', 'hc-011399':'dropspindle', 'hc-011400':'plysplit',  'hc-011401':'intarsia', 'hc-011402':'micromosaic', 'hc-011403':'tapacloth', 'hc-011404':'katazome', 'hc-011405':'furoshiki', 'hc-011406':'kogin', 'hc-011407':'kumiko', 'hc-011408':'keumboo', 'hc-011409':'suminagashi', 'hc-011410':'trapunto', 'hc-011411':'steambend', 'hc-011412':'hairpinlace', 'hc-011413':'caneweb', 'hc-011414':'foredge', 'hc-011415':'eglomise', 'hc-011416':'quilling', 'hc-011417':'lithostone', 'hc-011418':'woodengrave', 'hc-011419':'drypoint', 'hc-011420':'mezzotint', 'hc-011421':'aquatint', 'hc-011422':'softground', 'hc-011423':'collagraph', 'hc-011424':'monotype', 'hc-011425':'sextant', 'hc-011426':'linotype', 'hc-011427':'dryplate', 'hc-011428':'pianoroll', 'hc-011429':'armillary', 'hc-011430':'planimeter', 'hc-011431':'pantograph', 'hc-011432':'harmonograph', 'hc-011433':'kaleidoscope', 'hc-011434':'sliderule', 'hc-011435':'stereoscope', 'hc-011436':'zoetrope', 'hc-011437':'thaumatrope', 'hc-011438':'phenakistoscope', 'hc-011439':'praxinoscope', 'hc-011440':'cameraobscura', 'hc-011441':'magiclantern', 'hc-011442':'diorama', 'hc-011443':'quipu', 'hc-011444':'barograph', 'hc-011445':'galvanometer', 'hc-011446':'odometer', 'hc-011447':'shaduf', 'hc-011448':'capstan', 'hc-011449':'hygrometer', 'hc-011450':'manometer', 'hc-011451':'gyroscope', 'hc-011452':'cottongin', 'hc-011453':'winnowing', 'hc-011454':'treadwheel', 'hc-011455':'anemometer', 'hc-011456':'pluviometer', 'hc-011457':'heliostat', 'hc-011458':'periscope', 'hc-011459':'metronome', 'hc-011460':'tuningfork',
  'hc-011461':'theremin', 'hc-011462':'oscilloscope', 'hc-011463':'spectrometer', 'hc-011464':'refractometer', 'hc-011465':'pyrometer', 'hc-011466':'tachometer',
  'hc-011467':'polarimeter', 'hc-011468':'viscometer', 'hc-011469':'calorimeter', 'hc-011470':'magnetometer', 'hc-011471':'nephelometer', 'hc-011472':'bolometer',
  'hc-011473':'densimeter', 'hc-011474':'ebulliometer', 'hc-011475':'osmometer', 'hc-011476':'tensiometer', 'hc-011477':'dilatometer', 'hc-011478':'rheometer',
};
export const HYBRID_TEMPO={'hc-010533':1.18,'hc-010534':1.05,'hc-010535':1.22,'hc-010536':0.92,'hc-010537':1.25,'hc-010538':1.15,'hc-010539':1.12,'hc-010540':0.95,'hc-010541':1.0,'hc-010542':1.28,'hc-010543':1.1,'hc-010544':1.35, 'hc-011052':1.08, 'hc-011053':1.0, 'hc-011054':1.14, 'hc-011055':0.9, 'hc-011056':1.2, 'hc-011057':1.22, 'hc-011058':1.1, 'hc-011059':0.94, 'hc-011060':1.02, 'hc-011061':1.3, 'hc-011062':1.06, 'hc-011063':1.18, 'hc-011064':1.22, 'hc-011065':1.05, 'hc-011066':1.15, 'hc-011067':1.18, 'hc-011068':1.08, 'hc-011070':1.26, 'hc-011071':1.2, 'hc-011072':1.02, 'hc-011073':1.12, 'hc-011074':1.28, 'hc-011075':1.1, 'hc-011076':1.16, 'hc-011077':0.98, 'hc-011078':1.08, 'hc-011079':0.94, 'hc-011080':1.14, 'hc-011082':1.32, 'hc-011083':1.18, 'hc-011084':0.9, 'hc-011085':1.04, 'hc-011086':1.36, 'hc-011087':1.02, 'hc-011088':0.96, 'hc-011089':1.04, 'hc-011090':1.0, 'hc-011091':1.08, 'hc-011092':1.16, 'hc-011093':0.94, 'hc-011094':0.98, 'hc-011095':1.02, 'hc-011096':1.12, 'hc-011097':1.2, 'hc-011098':0.92, 'hc-011099':1.06, 'hc-011100':0.95, 'hc-011101':1.05, 'hc-011102':0.94, 'hc-011103':1.0, 'hc-011104':1.08, 'hc-011105':1.02, 'hc-011106':1.1, 'hc-011107':0.92, 'hc-011108':1.04, 'hc-011109':1.06, 'hc-011110':1.0, 'hc-011111':1.12, 'hc-011112':0.96, 'hc-011113':1.0, 'hc-011114':0.94, 'hc-011115':1.06, 'hc-011116':0.92, 'hc-011117':1.12, 'hc-011118':0.98, 'hc-011119':1.1, 'hc-011120':1.02, 'hc-011121':0.96, 'hc-011122':1.04, 'hc-011123':0.98, 'hc-011124':1.14, 'hc-011125':1, 'hc-011126':1.06, 'hc-011127':0.94, 'hc-011128':1.02, 'hc-011129':0.98, 'hc-011130':1.08, 'hc-011131':1.12, 'hc-011132':1.04, 'hc-011133':1.1, 'hc-011134':1, 'hc-011135':1.06, 'hc-011136':0.96, 'hc-011137':0.98, 'hc-011138':1.04, 'hc-011139':1, 'hc-011140':1.08, 'hc-011141':1.02, 'hc-011142':0.96, 'hc-011143':1, 'hc-011144':0.94, 'hc-011145':1.06, 'hc-011146':0.98, 'hc-011147':1.1, 'hc-011148':1.04, 'hc-011149':0.96, 'hc-011150':1.02, 'hc-011151':1.08, 'hc-011152':0.98, 'hc-011153':0.94, 'hc-011154':1, 'hc-011155':0.96, 'hc-011156':1, 'hc-011157':1.06, 'hc-011158':0.94, 'hc-011159':1.02, 'hc-011160':1.08, 'hc-011161':0.98, 'hc-011162':1.1, 'hc-011163':0.94, 'hc-011164':1.02, 'hc-011165':1.06, 'hc-011166':1.12, 'hc-011167':1, 'hc-011168':0.96, 'hc-011169':0.94, 'hc-011170':1.08, 'hc-011171':1.14, 'hc-011172':0.98, 'hc-011173':1.04, 'hc-011174':0.96, 'hc-011175':1, 'hc-011176':1.08, 'hc-011177':1.12, 'hc-011178':0.94, 'hc-011179':1.02, 'hc-011180':0.96, 'hc-011181':0.98, 'hc-011182':0.94, 'hc-011183':1.06, 'hc-011184':1, 'hc-011185':0.98, 'hc-011186':1, 'hc-011187':1.04, 'hc-011188':1.08, 'hc-011189':0.96, 'hc-011190':1.02, 'hc-011191':0.96, 'hc-011192':1.04, 'hc-011193':0.94, 'hc-011194':1.0, 'hc-011195':1.08, 'hc-011196':1.02, 'hc-011197':0.98, 'hc-011198':0.94, 'hc-011199':1.0, 'hc-011200':0.96, 'hc-011201':1.06, 'hc-011202':1.02, 'hc-011203':0.98, 'hc-011204':1.04, 'hc-011205':0.96, 'hc-011206':1.1, 'hc-011207':1.0, 'hc-011208':0.94, 'hc-011209':0.98, 'hc-011210':1.04, 'hc-011211':0.96, 'hc-011212':1.02, 'hc-011213':0.94, 'hc-011214':1.06, 'hc-011215':0.98, 'hc-011216':1.04, 'hc-011217':1.0, 'hc-011218':0.94, 'hc-011219':1.08, 'hc-011220':0.96, 'hc-011221':1.0, 'hc-011222':0.96, 'hc-011223':0.98, 'hc-011224':1.02, 'hc-011225':0.94, 'hc-011226':0.96, 'hc-011227':0.98, 'hc-011228':0.94, 'hc-011229':1.0, 'hc-011230':1.06, 'hc-011231':0.96, 'hc-011232':1.02, 'hc-011233':0.98, 'hc-011234':1.0, 'hc-011235':1.02, 'hc-011236':1.04, 'hc-011237':1.06, 'hc-011238':0.96, 'hc-011239':0.98, 'hc-011240':1.0, 'hc-011241':0.94, 'hc-011242':0.96, 'hc-011243':1.02, 'hc-011244':0.98, 'hc-011245':0.96, 'hc-011246':1.0, 'hc-011247':1.04, 'hc-011248':0.94, 'hc-011249':0.98, 'hc-011250':0.92, 'hc-011251':0.96, 'hc-011252':0.94, 'hc-011253':0.92, 'hc-011254':1.02, 'hc-011255':0.98, 'hc-011256':1.0, 'hc-011257':1.0, 'hc-011258':1.04, 'hc-011259':1.06, 'hc-011260':1.02, 'hc-011261':1.08, 'hc-011262':1.0, 'hc-011263':1.02, 'hc-011264':0.98, 'hc-011265':1.06, 'hc-011266':1.0, 'hc-011267':1.04, 'hc-011268':0.96, 'hc-011269':1.04, 'hc-011270':0.98, 'hc-011271':1.0, 'hc-011272':1.06, 'hc-011273':0.96, 'hc-011274':1.02, 'hc-011275':1.0, 'hc-011276':1.04, 'hc-011277':0.98, 'hc-011278':1.02, 'hc-011279':0.96, 'hc-011280':1.06, 'hc-011281':0.98, 'hc-011282':1.02, 'hc-011283':1.04, 'hc-011284':1.08, 'hc-011285':0.96, 'hc-011286':1.0, 'hc-011287':0.98, 'hc-011288':1.02, 'hc-011289':1.04, 'hc-011290':1.0, 'hc-011291':0.96, 'hc-011292':1.06, 'hc-011293':1.0, 'hc-011294':0.98, 'hc-011295':1.02, 'hc-011296':1.08, 'hc-011297':0.96, 'hc-011298':1.04, 'hc-011299':1.0, 'hc-011300':0.98, 'hc-011301':1.04, 'hc-011302':0.96, 'hc-011303':1.0, 'hc-011304':1.06, 'hc-011305':1.0, 'hc-011306':0.98, 'hc-011307':1.04, 'hc-011308':0.96, 'hc-011309':1.02, 'hc-011310':1.06, 'hc-011311':1.02, 'hc-011312':0.96, 'hc-011313':1.0, 'hc-011314':1.06, 'hc-011315':0.98, 'hc-011316':1.04, 'hc-011317':1.0, 'hc-011318':0.98, 'hc-011319':1.06, 'hc-011320':1.02, 'hc-011321':0.96, 'hc-011322':1.04, 'hc-011323':0.98, 'hc-011324':1.02, 'hc-011325':1.0, 'hc-011326':0.96, 'hc-011327':1.04, 'hc-011328':1.06, 'hc-011329':1.02, 'hc-011330':0.98, 'hc-011331':1.04, 'hc-011332':0.96, 'hc-011333':1.08, 'hc-011334':1.0, 'hc-011335':1.02, 'hc-011336':0.98, 'hc-011337':1.06, 'hc-011338':0.96, 'hc-011339':1.0, 'hc-011340':1.04, 'hc-011341':1.02, 'hc-011342':0.98, 'hc-011343':1.06, 'hc-011344':1.0, 'hc-011345':0.96, 'hc-011346':1.04, 'hc-011347':1.0, 'hc-011348':0.96, 'hc-011349':1.04, 'hc-011350':0.98, 'hc-011351':1.02, 'hc-011352':1.06, 'hc-011353':1.0, 'hc-011354':0.98, 'hc-011355':1.04, 'hc-011356':0.96, 'hc-011357':1.02, 'hc-011358':1.06, 'hc-011359':1.0, 'hc-011360':1.04, 'hc-011361':0.98, 'hc-011362':1.02, 'hc-011363':1.06, 'hc-011364':0.96, 'hc-011365':1, 'hc-011366':1.04, 'hc-011367':0.98, 'hc-011368':1.02, 'hc-011369':0.96, 'hc-011370':1.06, 'hc-011371':1.0, 'hc-011372':1.04, 'hc-011373':0.98, 'hc-011374':1.02, 'hc-011375':0.96, 'hc-011376':1.06, 'hc-011377':1.0, 'hc-011378':1.04, 'hc-011379':0.98, 'hc-011380':1.02, 'hc-011381':0.96, 'hc-011382':1.06, 'hc-011383':1.0, 'hc-011384':1.04, 'hc-011385':0.98, 'hc-011386':1.02, 'hc-011387':0.96, 'hc-011388':1.06, 'hc-011389':1.0, 'hc-011390':1.04, 'hc-011391':0.98, 'hc-011392':1.02, 'hc-011393':0.96, 'hc-011394':1.06, 'hc-011395':1.0, 'hc-011396':1.04, 'hc-011397':0.98, 'hc-011398':1.02, 'hc-011399':0.96, 'hc-011400':1.06, 'hc-011401':1.0, 'hc-011402':1.04, 'hc-011403':0.98, 'hc-011404':1.02, 'hc-011405':0.96, 'hc-011406':1.06, 'hc-011407':1.0, 'hc-011408':1.04, 'hc-011409':0.98, 'hc-011410':1.02, 'hc-011411':0.96, 'hc-011412':1.06, 'hc-011413':1.0, 'hc-011414':1.04, 'hc-011415':0.98, 'hc-011416':1.02, 'hc-011417':0.96, 'hc-011418':1.06};
export const tempoOf=mode=>HYBRID_TEMPO[String(mode||'').slice(0,9)]||1;
export const kindOf=mode=>HYBRID_KINDS[String(mode||'').slice(0,9)]||null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Nowa Era Matematyka z Kluczem: deterministic question deck, answers are
// the true result plus two near misses, correct pad rotates so position
// alone never solves it. Wrong answer costs a layer point, never locks.
export const MATH_QUESTIONS=[
  {text:'7 + 5 = ?',answer:12},{text:'9 - 4 = ?',answer:5},
  {text:'6 x 3 = ?',answer:18},{text:'15 / 3 = ?',answer:5},
  {text:'8 + 9 = ?',answer:17},{text:'4 x 4 = ?',answer:16},
  {text:'20 - 7 = ?',answer:13},{text:'36 / 6 = ?',answer:6},
  {text:'11 + 8 = ?',answer:19},{text:'7 x 3 = ?',answer:21}];
export function makeMathQuestion(i){
  const q=MATH_QUESTIONS[((i%MATH_QUESTIONS.length)+MATH_QUESTIONS.length)%MATH_QUESTIONS.length];
  const wrong=[q.answer+1,q.answer-2];
  const options=[...wrong];options.splice(i%3,0,q.answer);
  return{text:q.text,answer:q.answer,options,correct:i%3}}
const GLYPH={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
export const PIECE_VALUE={p:1,n:3,b:3,r:5,q:9,k:100};

// ---------- chess engine: legal moves, check, mate, stalemate ----------
// Board index = rank*8+file. Rank 0 is White home rank (near camera),
// rank 7 is Black home rank. File 0 is a-file on the left.
export function initialChess(){
  const back=['r','n','b','q','k','b','n','r'],board=new Array(64).fill(null);
  back.forEach((t,f)=>{board[f]={t,c:'w'};board[56+f]={t,c:'b'};
    board[8+f]={t:'p',c:'w'};board[48+f]={t:'p',c:'b'}});
  return{board,turn:'w',castling:{wK:true,wQ:true,bK:true,bQ:true},
    ep:null,halfmove:0,fullmove:1,captured:{w:[],b:[]},
    selected:null,lastMove:null,status:'White to move',over:false,aiAt:0};
}
const fileOf=i=>i%8,rankOf=i=>Math.floor(i/8);
const inside=(f,r)=>f>=0&&f<8&&r>=0&&r<8;
const idx=(f,r)=>r*8+f;
export const squareName=i=>'abcdefgh'[fileOf(i)]+(rankOf(i)+1);
// Snake head cell on the arena -> chess square under the head.
export function squareFromHead(head,arena=21){
  const f=clamp(Math.floor((head.x+.5)/arena*8),0,7);
  const r=7-clamp(Math.floor((head.z+.5)/arena*8),0,7);
  return idx(f,r);
}
function pseudoMoves(st,i){
  const p=st.board[i];if(!p)return[];
  const f=fileOf(i),r=rankOf(i),out=[];
  const foe=p.c==='w'?'b':'w';
  const add=(tf,tr,extra={})=>{if(!inside(tf,tr))return false;
    const to=idx(tf,tr),q=st.board[to];
    if(q&&q.c===p.c)return false;
    out.push({from:i,to,capture:q?q.t:(extra.ep?'p':null),...extra});
    return!q};
  if(p.t==='p'){
    const dir=p.c==='w'?1:-1,start=p.c==='w'?1:6,last=p.c==='w'?7:0;
    const promo=tr=>tr===last?{promotion:'q'}:{};
    if(inside(f,r+dir)&&!st.board[idx(f,r+dir)]){
      add(f,r+dir,promo(r+dir));
      if(r===start&&!st.board[idx(f,r+2*dir)])
        add(f,r+2*dir,{double:true});
    }
    for(const df of[-1,1]){
      const tf=f+df,tr=r+dir;if(!inside(tf,tr))continue;
      const q=st.board[idx(tf,tr)];
      if(q&&q.c===foe)add(tf,tr,promo(tr));
      else if(st.ep===idx(tf,tr))add(tf,tr,{ep:true});
    }
  }else if(p.t==='n'){
    for(const[df,dr]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])
      add(f+df,r+dr);
  }else if(p.t==='k'){
    for(let df=-1;df<=1;df++)for(let dr=-1;dr<=1;dr++)
      if(df||dr)add(f+df,r+dr);
    const home=p.c==='w'?0:7;
    if(r===home&&f===4){
      const rights=p.c==='w'?['wK','wQ']:['bK','bQ'];
      const safe=sqs=>sqs.every(s=>!isAttacked(st,s,foe));
      if(st.castling[rights[0]]&&!st.board[idx(5,home)]&&!st.board[idx(6,home)]
        &&st.board[idx(7,home)]?.t==='r'&&safe([i,idx(5,home),idx(6,home)]))
        out.push({from:i,to:idx(6,home),castle:'K'});
      if(st.castling[rights[1]]&&!st.board[idx(3,home)]&&!st.board[idx(2,home)]
        &&!st.board[idx(1,home)]&&st.board[idx(0,home)]?.t==='r'
        &&safe([i,idx(3,home),idx(2,home)]))
        out.push({from:i,to:idx(2,home),castle:'Q'});
    }
  }else{
    const dirs=p.t==='r'?[[1,0],[-1,0],[0,1],[0,-1]]
      :p.t==='b'?[[1,1],[1,-1],[-1,1],[-1,-1]]
      :[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    for(const[df,dr]of dirs){let tf=f+df,tr=r+dr;
      while(add(tf,tr)){tf+=df;tr+=dr}}
  }
  return out;
}
export function isAttacked(st,sq,by){
  const f=fileOf(sq),r=rankOf(sq);
  const pawnRank=by==='w'?r-1:r+1;
  for(const df of[-1,1])if(inside(f+df,pawnRank)){
    const q=st.board[idx(f+df,pawnRank)];
    if(q&&q.c===by&&q.t==='p')return true}
  for(const[df,dr]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])
    if(inside(f+df,r+dr)){const q=st.board[idx(f+df,r+dr)];
      if(q&&q.c===by&&q.t==='n')return true}
  for(let df=-1;df<=1;df++)for(let dr=-1;dr<=1;dr++){
    if(!df&&!dr)continue;
    if(inside(f+df,r+dr)){const q=st.board[idx(f+df,r+dr)];
      if(q&&q.c===by&&q.t==='k')return true}}
  const rays=[[[1,0],[-1,0],[0,1],[0,-1],'rq'],
    [[1,1],[1,-1],[-1,1],[-1,-1],'bq']];
  for(const group of rays){const types=group[4];
    for(let k=0;k<4;k++){const[df,dr]=group[k];let tf=f+df,tr=r+dr;
      while(inside(tf,tr)){const q=st.board[idx(tf,tr)];
        if(q){if(q.c===by&&types.includes(q.t))return true;break}
        tf+=df;tr+=dr}}}
  return false;
}
function kingSquare(st,color){
  return st.board.findIndex(p=>p&&p.t==='k'&&p.c===color);
}
function cloneChess(st){
  return{...st,board:st.board.map(p=>p?{...p}:null),
    castling:{...st.castling},
    captured:{w:[...st.captured.w],b:[...st.captured.b]}};
}
function applyRaw(st,m){
  const p=st.board[m.from],foe=p.c==='w'?'b':'w';
  let captured=st.board[m.to];
  if(m.ep){const capSq=idx(fileOf(m.to),rankOf(m.from));
    captured=st.board[capSq];st.board[capSq]=null}
  st.board[m.to]=m.promotion?{t:m.promotion,c:p.c}:p;
  st.board[m.from]=null;
  if(m.castle){const home=p.c==='w'?0:7;
    if(m.castle==='K'){st.board[idx(5,home)]=st.board[idx(7,home)];
      st.board[idx(7,home)]=null}
    else{st.board[idx(3,home)]=st.board[idx(0,home)];
      st.board[idx(0,home)]=null}}
  if(p.t==='k'){if(p.c==='w'){st.castling.wK=st.castling.wQ=false}
    else{st.castling.bK=st.castling.bQ=false}}
  const rookHome={0:'wQ',7:'wK',56:'bQ',63:'bK'};
  if(rookHome[m.from])st.castling[rookHome[m.from]]=false;
  if(rookHome[m.to])st.castling[rookHome[m.to]]=false;
  st.ep=m.double?idx(fileOf(m.from),(rankOf(m.from)+rankOf(m.to))/2):null;
  st.halfmove=(p.t==='p'||captured)?0:st.halfmove+1;
  if(p.c==='b')st.fullmove++;
  st.turn=foe;st.lastMove=m;
  return captured;
}
export function legalMoves(st,color=st.turn){
  const out=[];
  st.board.forEach((p,i)=>{
    if(!p||p.c!==color)return;
    for(const m of pseudoMoves(st,i)){
      const next=cloneChess(st);applyRaw(next,m);
      if(!isAttacked(next,kingSquare(next,color),color==='w'?'b':'w'))
        out.push(m);
    }});
  return out;
}
export function chessStatus(st){
  const moves=legalMoves(st,st.turn);
  const check=isAttacked(st,kingSquare(st,st.turn),st.turn==='w'?'b':'w');
  if(!moves.length)return check
    ?{over:true,check:true,mate:true,winner:st.turn==='w'?'b':'w',
      text:(st.turn==='w'?'Black':'White')+' wins by checkmate'}
    :{over:true,check:false,mate:false,winner:null,text:'Stalemate, draw'};
  if(st.halfmove>=100)
    return{over:true,check,mate:false,winner:null,text:'Draw, fifty moves'};
  return{over:false,check,mate:false,winner:null,
    text:(st.turn==='w'?'White':'Black')+' to move'+(check?', check!':'')};
}
export function applyChessMove(st,m){
  const piece=st.board[m.from];
  const captured=applyRaw(st,m);
  if(captured)st.captured[piece.c].push(captured.t);
  st.selected=null;
  const s=chessStatus(st);st.over=s.over;st.status=s.text;
  return{captured:captured?captured.t:null,status:s,piece:piece.t};
}
export function bestChessMove(st,color='b'){
  const moves=legalMoves(st,color);if(!moves.length)return null;
  let best=null,bestScore=-Infinity;
  for(const m of moves){
    const next=cloneChess(st);const cap=applyRaw(next,m);
    let score=(cap?PIECE_VALUE[cap.t]*10:0)
      +(m.promotion?90:0)+(m.castle?4:0);
    const f=fileOf(m.to),r=rankOf(m.to);
    score+=3-Math.abs(3.5-f)*.4-Math.abs(3.5-r)*.25;
    const reply=legalMoves(next,next.turn);
    if(!reply.length&&isAttacked(next,kingSquare(next,next.turn),color))
      score+=10000;
    // do not hang the moved piece for free
    if(isAttacked(next,m.to,next.turn))
      score-=PIECE_VALUE[next.board[m.to].t]*6;
    score+=((m.from*31+m.to*17)%7)*.01; // deterministic tie break
    if(score>bestScore){bestScore=score;best=m}
  }
  return best;
}

// ---------- three.js hybrid stage ----------
export function createHybrid3D(THREE,scene,arena=21){
  const group=new THREE.Group();group.visible=false;scene.add(group);
  const HALF=(arena-1)/2,EDGE=arena/2;
  let state=null,builtKind=null;
  const mat=(color,opt={})=>new THREE.MeshStandardMaterial(
    {color,roughness:.5,metalness:.06,...opt});
  function add(mesh,x=0,y=0,z=0,parent=group){
    mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;
    parent.add(mesh);return mesh}
  const box=(w,h,d,color,opt)=>new THREE.Mesh(
    new THREE.BoxGeometry(w,h,d),mat(color,opt));
  const cyl=(rt,rb,h,color,opt,seg=20)=>new THREE.Mesh(
    new THREE.CylinderGeometry(rt,rb,h,seg),mat(color,opt));
  const sph=(r,color,opt)=>new THREE.Mesh(
    new THREE.SphereGeometry(r,20,16),mat(color,opt));
  const cone=(r,h,color,opt,seg=18)=>new THREE.Mesh(
    new THREE.ConeGeometry(r,h,seg),mat(color,opt));
  const torus=(r,t,color,opt)=>new THREE.Mesh(
    new THREE.TorusGeometry(r,t,12,44),mat(color,opt));
  function textSprite(text,color='#ffffff',size=1){
    const cv=document.createElement('canvas');cv.width=cv.height=128;
    const c=cv.getContext('2d');c.fillStyle=color;
    c.textAlign='center';let fs=72;c.font='800 '+fs+'px system-ui,sans-serif';while(c.measureText(text).width>116&&fs>20){fs-=6;c.font='800 '+fs+'px system-ui,sans-serif'}
    c.textBaseline='middle';c.fillText(text,64,68);
    const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial(
      {map:tex,transparent:true,depthWrite:false}));
    sp.scale.set(size,size,1);return sp}
  function slab(color,edge){
    add(box(arena+.7,.36,arena+.7,color,{roughness:.65}),0,.02,0);
    for(const[px,pz,w,d]of[[0,-EDGE-.5,arena+1.3,.32],[0,EDGE+.5,arena+1.3,.32],
        [-EDGE-.5,0,.32,arena+1.3],[EDGE+.5,0,.32,arena+1.3]])
      add(box(w,.55,d,edge,{emissive:edge,emissiveIntensity:.35}),px,.16,pz);
    for(const sx of[-1,1])for(const sz of[-1,1]){
      add(cyl(.15,.22,2.4,edge,{emissive:edge,emissiveIntensity:.4}),
        sx*(EDGE+.5),1.2,sz*(EDGE+.5));
      add(sph(.32,0xffd8e4,{emissive:0xb5838d,emissiveIntensity:.7}),
        sx*(EDGE+.5),2.65,sz*(EDGE+.5))}}
  function clear(){
    group.traverse(n=>{if(n.geometry)n.geometry.dispose();
      if(n.material){if(n.material.map)n.material.map.dispose();
        n.material.dispose()}});
    group.clear();state=null;builtKind=null}
  const headWorld=head=>({x:head.x-HALF,z:head.z-HALF});

  // ----- chess: 3D board, snake head selects, body drags the piece -----
  function makePiece(t,c,scale=1){
    const g=new THREE.Group();
    const body=c==='w'?0xf3e5cf:0x3a2a20;
    const trim=c==='w'?0xb5838d:0xd0bcff;
    const opt={roughness:.38,metalness:.12};
    add(cyl(.78,.92,.28,body,opt,24),0,.14,0,g);
    add(torus(.72,.09,trim,{emissive:trim,emissiveIntensity:.25}),0,.3,0,g)
      .rotation.x=Math.PI/2;
    if(t==='p'){add(cyl(.34,.52,.62,body,opt),0,.58,0,g);
      add(sph(.42,body,opt),0,1.12,0,g)}
    else if(t==='r'){add(cyl(.52,.62,.95,body,opt,18),0,.75,0,g);
      add(cyl(.68,.68,.3,body,opt,18),0,1.36,0,g);
      for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;
        add(box(.34,.34,.34,body,opt),Math.cos(a)*.46,1.66,Math.sin(a)*.46,g)}}
    else if(t==='n'){add(cyl(.42,.6,.7,body,opt),0,.6,0,g);
      const neck=add(box(.52,1.05,.62,body,opt),0,1.18,-.05,g);
      neck.rotation.x=-.42;
      const muzzle=add(box(.42,.42,.95,body,opt),0,1.52,-.48,g);
      muzzle.rotation.x=.5;
      add(cone(.16,.5,trim,opt),-.2,1.95,.18,g);
      add(cone(.16,.5,trim,opt),.2,1.95,.18,g);
      add(sph(.09,0x141218),-.24,1.62,-.42,g);
      add(sph(.09,0x141218),.24,1.62,-.42,g);
      for(let k=0;k<4;k++)add(box(.14,.5,.3,trim,opt),0,1.78-k*.24,.34-k*.1,g)}
    else if(t==='b'){add(cyl(.36,.58,.85,body,opt),0,.68,0,g);
      const mitre=add(cone(.52,1.15,body,opt,20),0,1.62,0,g);
      mitre.scale.z=.72;
      const slit=add(box(.1,.72,.62,trim,{emissive:trim,emissiveIntensity:.4}),
        0,1.62,0,g);slit.rotation.z=.6;
      add(sph(.17,trim,opt),0,2.32,0,g)}
    else if(t==='q'){add(cyl(.4,.66,1.05,body,opt),0,.78,0,g);
      add(cyl(.62,.42,.42,body,opt,20),0,1.5,0,g);
      for(let k=0;k<6;k++){const a=k/6*Math.PI*2;
        add(cone(.13,.52,trim,opt),Math.cos(a)*.48,1.92,Math.sin(a)*.48,g);
        add(sph(.13,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.5}),
          Math.cos(a)*.48,2.24,Math.sin(a)*.48,g)}
      add(sph(.24,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.6}),0,2.05,0,g)}
    else{add(cyl(.44,.68,1.15,body,opt),0,.84,0,g);
      add(cyl(.64,.46,.46,body,opt,20),0,1.62,0,g);
      add(box(.18,.72,.18,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.55}),
        0,2.2,0,g);
      add(box(.52,.18,.18,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.55}),
        0,2.28,0,g)}
    g.scale.setScalar(scale);
    if(c==='b')g.rotation.y=Math.PI;
    return g}
  function buildChess(){
    slab(0x2b2118,0x6750a4);
    const sq=arena/8,light=0xf0d9b5,dark=0x8a5a33;
    const squarePos=i=>({x:(fileOf(i)+.5)*sq-EDGE,
      z:((7-rankOf(i))+.5)*sq-EDGE});
    for(let i=0;i<64;i++){const p=squarePos(i);
      add(box(sq-.06,.34,sq-.06,(fileOf(i)+rankOf(i))%2?light:dark,
        {roughness:.55}),p.x,.2,p.z)}
    for(let f=0;f<8;f++){
      const a=textSprite('abcdefgh'[f],'#eaddff',.85);
      a.position.set((f+.5)*sq-EDGE,.7,EDGE+.55);group.add(a);
      const n=textSprite(String(f+1),'#eaddff',.85);
      n.position.set(-EDGE-.55,.7,((7-f)+.5)*sq-EDGE);group.add(n)}
    const st=initialChess();
    const piecesGroup=new THREE.Group();group.add(piecesGroup);
    const marksGroup=new THREE.Group();group.add(marksGroup);
    const trayGroup=new THREE.Group();group.add(trayGroup);
    let pieceMeshes=new Map(),lastHeadSq=null,dirty=true;
    function syncPieces(){
      piecesGroup.clear();pieceMeshes=new Map();
      st.board.forEach((p,i)=>{if(!p)return;
        const g=makePiece(p.t,p.c,sq/2.9);const pos=squarePos(i);
        g.position.set(pos.x,.37,pos.z);piecesGroup.add(g);
        pieceMeshes.set(i,g)});
      trayGroup.clear();
      st.captured.w.forEach((t,k)=>{
        const g=makePiece(t,'b',.34);
        g.position.set(-EDGE+1+k*1.05,.42,EDGE+1.15);trayGroup.add(g)});
      st.captured.b.forEach((t,k)=>{
        const g=makePiece(t,'w',.34);
        g.position.set(-EDGE+1+k*1.05,.42,-EDGE-1.15);trayGroup.add(g)});
    }
    function syncMarks(){
      marksGroup.clear();
      if(st.lastMove)for(const i of[st.lastMove.from,st.lastMove.to]){
        const p=squarePos(i);
        add(box(sq-.18,.1,sq-.18,0xffd23f,
          {transparent:true,opacity:.45,emissive:0xaa7700,emissiveIntensity:.5}),
          p.x,.42,p.z,marksGroup)}
      if(st.selected!==null){
        const p=squarePos(st.selected);
        const ring=add(torus(sq*.42,.1,0x69f0ae,
          {emissive:0x2e7d32,emissiveIntensity:.9}),p.x,.5,p.z,marksGroup);
        ring.rotation.x=Math.PI/2;
        for(const m of legalMoves(st,'w').filter(m=>m.from===st.selected)){
          const q=squarePos(m.to);
          if(m.capture){const r=add(torus(sq*.44,.11,0xff5d73,
            {emissive:0xba1a1a,emissiveIntensity:.9}),q.x,.52,q.z,marksGroup);
            r.rotation.x=Math.PI/2}
          else add(cyl(.34,.34,.16,0x69f0ae,
            {emissive:0x2e7d32,emissiveIntensity:.8}),q.x,.48,q.z,marksGroup)}}
      const checkSq=isAttacked(st,kingSquare(st,st.turn),
        st.turn==='w'?'b':'w')?kingSquare(st,st.turn):null;
      if(checkSq!==null){const p=squarePos(checkSq);
        const r=add(torus(sq*.48,.13,0xff1744,
          {emissive:0xba1a1a,emissiveIntensity:1.2}),p.x,.55,p.z,marksGroup);
        r.rotation.x=Math.PI/2;r.name='checkRing'}
      // turn banner ring around the board edge
      const turnColor=st.turn==='w'?0xf3e5cf:0x6750a4;
      add(box(arena+.9,.16,.24,turnColor,
        {emissive:turnColor,emissiveIntensity:.7}),
        0,.62,st.turn==='w'?EDGE+.5:-EDGE-.5,marksGroup);
    }
    function refresh(){syncPieces();syncMarks();dirty=false}
    function announce(events,res,mover){
      const m=st.lastMove;
      let msg=(mover==='w'?'White ':'Black ')+GLYPH[res.piece]+' '+
        squareName(m.from)+' to '+squareName(m.to);
      if(res.captured)msg+=' captures '+GLYPH[res.captured];
      if(m.castle)msg+=' castles';
      if(m.promotion)msg+=' promotes to queen';
      events.push({type:'toast',msg});
      if(mover==='w'&&res.captured)
        events.push({type:'points',n:PIECE_VALUE[res.captured],
          msg:'Capture +'+PIECE_VALUE[res.captured]});
      if(res.status.over)events.push({type:res.status.winner==='w'?'win'
        :res.status.winner==='b'?'lose':'toast',
        msg:res.status.text+(res.status.winner==='w'
          ?' - the snake checkmated the deer king!':'')});
      else if(res.status.check)
        events.push({type:'judge',label:'CHECK!'});
    }
    refresh();
    return{kind:'chess',chess:st,
      title:'Snake Chess - 3D board',
      instruction:'Steer the snake head onto a white piece to pick it up, drag it with your body to a green square',
      get status(){
        const capW=st.captured.w.map(t=>GLYPH[t]).join(' ')||'-';
        const capB=st.captured.b.map(t=>GLYPH[t]).join(' ')||'-';
        return st.status+(st.selected!==null
          ?' - carrying '+GLYPH[st.board[st.selected].t]+' from '+
            squareName(st.selected)+', drag to a green square':'')+
          ' - captured '+capW+' / lost '+capB},
      tap(side,head,events){
        if(st.selected!==null&&st.turn==='w'){
          st.selected=null;dirty=true;
          events.push({type:'toast',msg:'Piece put back down'})}},
      update(info,events){
        if(dirty)refresh();
        const ring=marksGroup.getObjectByName('checkRing');
        if(ring){const s=1+Math.sin(info.t*6)*.08;ring.scale.set(s,s,1)}
        // black reply, greedy engine move after a short think
        if(!st.over&&st.turn==='b'&&info.t>=st.aiAt){
          const m=bestChessMove(st,'b');
          if(m){const res=applyChessMove(st,m);announce(events,res,'b');
            dirty=true;refresh()}
        }
        if(st.over||st.turn!=='w')return;
        const sqHead=squareFromHead(info.head,arena);
        // carried piece rides the snake head, body is the drag rope
        if(st.selected!==null){
          const g=pieceMeshes.get(st.selected),hw=headWorld(info.head);
          if(g){g.position.x+=(hw.x-g.position.x)*.35;
            g.position.z+=(hw.z-g.position.z)*.35;
            g.position.y=.37+1.15+Math.sin(info.t*5)*.08;
            g.rotation.y+=.04}
        }
        if(sqHead===lastHeadSq)return;
        lastHeadSq=sqHead;
        const piece=st.board[sqHead];
        if(st.selected===null){
          if(piece&&piece.c==='w'){
            st.selected=sqHead;dirty=true;refresh();
            events.push({type:'judge',label:'PICK UP '+GLYPH[piece.t]});
            events.push({type:'toast',msg:'Carrying '+GLYPH[piece.t]+' from '+
              squareName(sqHead)+' - legal squares glow green'})}
          return}
        if(sqHead===st.selected)return;
        const move=legalMoves(st,'w')
          .find(m=>m.from===st.selected&&m.to===sqHead);
        if(move){
          const res=applyChessMove(st,move);
          st.aiAt=info.t+.8;announce(events,res,'w');
          dirty=true;refresh();return}
        if(piece&&piece.c==='w'){ // swap to another own piece
          st.selected=sqHead;dirty=true;refresh();
          events.push({type:'judge',label:'PICK UP '+GLYPH[piece.t]})}
        // illegal square: keep carrying, snake drags through squares
      }};
  }

  // ----- pong: 3D court, snake body is the right paddle -----
  function buildPong(){
    slab(0x14532d,0x69f0ae);
    add(box(.18,.5,arena,0xeaffea),0,.45,0);
    const ring=add(torus(3.2,.09,0xeaffea),0,.45,0);ring.rotation.x=Math.PI/2;
    const ball=add(sph(.55,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.6}),
      0,.95,0);
    const padR=add(box(.7,1.5,4.6,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:.5}),
      EDGE-1,.95,0);
    const padL=add(box(.7,1.5,4.6,0xffd8e4,{emissive:0xb5838d,emissiveIntensity:.5}),
      -EDGE+1,.95,0);
    const st={ball:{x:0,z:0,vx:9,vz:5},you:0,deer:0,padLz:0};
    return{kind:'pong',title:'Snake Pong - 3D court',
      instruction:'Your snake head and body are the right paddle, block the ball',
      get status(){return 'You '+st.you+' - '+st.deer+' deer, first to 7'},
      tap(){},
      update(info,events){
        const hw=headWorld(info.head);
        padR.position.z=clamp(hw.z,-EDGE+2.4,EDGE-2.4);
        st.padLz+=clamp(st.ball.z-st.padLz,-info.dt*8,info.dt*8);
        padL.position.z=clamp(st.padLz,-EDGE+2.4,EDGE-2.4);
        const b=st.ball;b.x+=b.vx*info.dt;b.z+=b.vz*info.dt;
        if(Math.abs(b.z)>EDGE-.7){b.vz*=-1;b.z=clamp(b.z,-EDGE+.7,EDGE-.7)}
        if(b.x>EDGE-1.8&&b.vx>0&&Math.abs(b.z-padR.position.z)<2.7){
          b.vx=-Math.abs(b.vx)*1.04;b.vz+=(b.z-padR.position.z)*2.2;
          events.push({type:'judge',label:'BLOCK!'})}
        if(b.x<-EDGE+1.8&&b.vx<0&&Math.abs(b.z-padL.position.z)<2.7){
          b.vx=Math.abs(b.vx)*1.02;b.vz+=(b.z-padL.position.z)*2}
        if(b.x>EDGE+.5||b.x<-EDGE-.5){
          if(b.x<-EDGE-.5){st.you++;events.push({type:'points',n:1,msg:'Pong point!'});
            events.push({type:'judge',label:'GOAL!'})}
          else{st.deer++;events.push({type:'judge',label:'DEER GOAL'})}
          if(st.you>=7)events.push({type:'win',msg:'Pong won 7 - '+st.deer+'!'});
          b.x=0;b.z=0;b.vx=(st.you+st.deer)%2?9:-9;b.vz=4}
        ball.position.set(b.x,.95+Math.abs(Math.sin(info.t*7))*.18,b.z);
      }};
  }

  // ----- maze: 3D walls, pellets, ghost deer -----
  function buildMaze(){
    slab(0x101736,0x3555d6);
    const cols=13,rows=11,cw=arena/cols,ch=arena/rows;
    const walls=new Set(),pellets=new Map();
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const wall=i===0||j===0||i===cols-1||j===rows-1||((i*7+j*11)%5===0&&i%2===0);
      const x=(i+.5)*cw-EDGE,z=(j+.5)*ch-EDGE;
      if(wall){walls.add(i+','+j);
        add(box(cw-.12,1.7,ch-.12,0x3555d6,{emissive:0x1a237e,emissiveIntensity:.45}),
          x,1.05,z)}
      else pellets.set(i+','+j,add(sph(.22,0xffe9b0,
        {emissive:0xaa7700,emissiveIntensity:.7}),x,.62,z))}
    const ghostCols=[0xff5d73,0xffb3e2,0x6ee7ff,0xffb35c];
    const ghosts=ghostCols.map((c,k)=>{
      const g=new THREE.Group();
      add(sph(.72,c,{emissive:c,emissiveIntensity:.35}),0,1.05,0,g);
      add(cyl(.72,.8,.8,c,{emissive:c,emissiveIntensity:.3}),0,.55,0,g);
      add(cone(.14,.6,0x8a5a33),-.3,1.95,0,g);
      add(cone(.14,.6,0x8a5a33),.3,1.95,0,g);
      add(sph(.13,0xffffff),-.26,1.2,.62,g);
      add(sph(.13,0xffffff),.26,1.2,.62,g);
      g.position.set((k%2?7:-7),0,k<2?-5:5);group.add(g);
      return{g,x:g.position.x,z:g.position.z,cool:0}});
    const st={eaten:0};
    return{kind:'maze',title:'Snake Maze - 3D walls',
      instruction:'Eat the glowing pellets, dodge the ghost deer',
      get status(){return 'Pellets '+st.eaten+' eaten, '+pellets.size+' left'},
      tap(){},
      update(info,events){
        const hw=headWorld(info.head);
        const ci=clamp(Math.floor((hw.x+EDGE)/cw),0,cols-1);
        const cj=clamp(Math.floor((hw.z+EDGE)/ch),0,rows-1);
        const key=ci+','+cj;
        if(pellets.has(key)){group.remove(pellets.get(key));pellets.delete(key);
          st.eaten++;
          if(st.eaten%8===0)events.push({type:'points',n:1,msg:'Maze pellets +1'});
          if(!pellets.size)events.push({type:'win',msg:'Maze cleared!'})}
        ghosts.forEach((gh,k)=>{
          gh.cool=Math.max(0,gh.cool-info.dt);
          const dx=hw.x-gh.x,dz=hw.z-gh.z,d=Math.hypot(dx,dz)||1;
          const sp=k===0?2.1:1.5;
          gh.x+=dx/d*sp*info.dt+Math.sin(info.t*1.7+k)*info.dt;
          gh.z+=dz/d*sp*info.dt+Math.cos(info.t*1.3+k)*info.dt;
          gh.x=clamp(gh.x,-EDGE+1,EDGE-1);gh.z=clamp(gh.z,-EDGE+1,EDGE-1);
          gh.g.position.set(gh.x,Math.sin(info.t*5+k)*.14,gh.z);
          if(d<1.25&&gh.cool<=0){gh.cool=2.5;
            events.push({type:'judge',label:'GHOST DEER!'});
            events.push({type:'toast',msg:'A ghost deer bonked the snake head'})}});
      }};
  }

  // ----- falling blocks: 3D well, snake head aims the piece -----
  function buildFalling(){
    slab(0x16162e,0x8b93ff);
    const cols=10,rows=14,cell=1.42;
    const ox=-cols*cell/2,oz=2.5;
    for(const sx of[-1,1])add(box(.4,rows*.62,1.2,0x8b93ff,
      {emissive:0x3949ab,emissiveIntensity:.5}),sx*(cols*cell/2+.3),rows*.31,oz);
    add(box(cols*cell+1,.4,1.4,0x8b93ff),0,.2,oz);
    const shapes=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[1,1]],
      [[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[2,1]],
      [[1,0],[2,0],[0,1],[1,1]]];
    const colors=[0x39d3f3,0xb388ff,0xffd23f,0xff8a80,0x69f0ae];
    const stack=new Map(); // "c,r" -> mesh, r 0 bottom
    const pieceGroup=new THREE.Group();group.add(pieceGroup);
    const st={shape:0,rot:0,col:3,row:rows-2,timer:0,lines:0};
    const cells=()=>shapes[st.shape].map(([x,y])=>{
      let a=x,b=y;for(let k=0;k<st.rot;k++){const t=a;a=-b;b=t}
      return[st.col+a,st.row+b]});
    const collides=cs=>cs.some(([c,r])=>c<0||c>=cols||r<0||stack.has(c+','+r));
    function drawPiece(){
      pieceGroup.clear();
      for(const[c,r]of cells())
        add(box(cell-.12,cell-.12,cell-.12,colors[st.shape],
          {emissive:colors[st.shape],emissiveIntensity:.35}),
          ox+(c+.5)*cell,.7+r*.62,oz,pieceGroup)}
    function spawn(events){
      st.shape=(st.shape+1)%shapes.length;st.rot=0;st.col=3;st.row=rows-2;
      if(collides(cells())){stack.forEach(m=>group.remove(m));stack.clear();
        events.push({type:'judge',label:'WELL FULL, RESET'})}
      drawPiece()}
    drawPiece();
    return{kind:'falling',title:'Falling Blocks - 3D well',
      instruction:'Snake head left and right aims the piece, tap rotates it',
      get status(){return 'Lines cleared '+st.lines},
      tap(side,head,events){st.rot=(st.rot+1)%4;
        if(collides(cells()))st.rot=(st.rot+3)%4;drawPiece();
        events.push({type:'judge',label:'ROTATE'})},
      update(info,events){
        const hw=headWorld(info.head);
        const want=clamp(Math.floor((hw.x+EDGE)/arena*cols),0,cols-1)-1;
        if(want!==st.col){const old=st.col;st.col=want;
          if(collides(cells()))st.col=old;else drawPiece()}
        st.timer+=info.dt;
        if(st.timer<.55)return;st.timer=0;
        st.row--;
        if(collides(cells())){
          st.row++;
          for(const[c,r]of cells()){
            const m=add(box(cell-.12,cell-.12,cell-.12,colors[st.shape],
              {roughness:.45}),ox+(c+.5)*cell,.7+r*.62,oz);
            stack.set(c+','+r,m)}
          for(let r=0;r<rows;r++){
            let full=true;
            for(let c=0;c<cols;c++)if(!stack.has(c+','+r))full=false;
            if(full){st.lines++;
              for(let c=0;c<cols;c++){group.remove(stack.get(c+','+r));
                stack.delete(c+','+r)}
              const moved=[...stack.entries()]
                .filter(([k])=>+k.split(',')[1]>r);
              for(const[k,m]of moved){stack.delete(k);
                const[c,rr]=k.split(',').map(Number);
                m.position.y-=.62;stack.set(c+','+(rr-1),m)}
              events.push({type:'points',n:2,msg:'Line clear +2'});
              events.push({type:'judge',label:'LINE CLEAR!'});r--}}
          spawn(events)}
        else drawPiece();
      }};
  }

  // ----- dice race: 3D circular track, tap rolls -----
  function buildDice(){
    slab(0x123524,0xffd23f);
    const steps=28,tiles=[];
    for(let i=0;i<steps;i++){const a=i/steps*Math.PI*2;
      const x=Math.cos(a)*8.2,z=Math.sin(a)*8.2;
      tiles.push({x,z});
      add(cyl(1.05,1.15,.34,i%7===0?0xffd23f:i%2?0xeaffea:0x9be7b0),
        x,.38,z);
      const n=textSprite(String(i+1),'#123524',.8);
      n.position.set(x,1.05,z);group.add(n)}
    const token=add(sph(.72,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:.6}),
      tiles[0].x,1.15,tiles[0].z);
    const deerToken=new THREE.Group();
    add(sph(.62,0x9a6a3b),0,1.05,0,deerToken);
    add(cone(.13,.65,0x6b4423),-.28,1.85,0,deerToken);
    add(cone(.13,.65,0x6b4423),.28,1.85,0,deerToken);
    deerToken.position.set(tiles[7].x,0,tiles[7].z);group.add(deerToken);
    const die=add(box(2.2,2.2,2.2,0xffffff,{roughness:.3}),0,1.7,0);
    const pipGroup=new THREE.Group();group.add(pipGroup);
    const st={pos:0,deer:7,roll:1,rolling:0};
    function pips(n){
      pipGroup.clear();
      const map={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],
        4:[[-1,-1],[1,-1],[-1,1],[1,1]],
        5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],
        6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];
      for(const[i,j]of map)add(sph(.24,0xd32f2f),i*.58,2.86,j*.58,pipGroup)}
    pips(1);
    return{kind:'dice',title:'Dice Race - 3D track',
      instruction:'Tap anywhere to roll the big die, race the deer token home',
      get status(){return 'You on '+(st.pos+1)+', deer on '+(st.deer+1)+
        ', last roll '+st.roll},
      tap(side,head,events){
        if(st.rolling>0)return;st.rolling=.7;
        st.roll=1+Math.floor(Math.random()*6);pips(st.roll);
        st.pos+=st.roll;
        const deerRoll=1+Math.floor(Math.random()*6);
        st.deer+=deerRoll;
        events.push({type:'judge',label:'ROLL '+st.roll});
        events.push({type:'toast',msg:'You rolled '+st.roll+
          ', deer rolled '+deerRoll});
        if(st.pos>=steps){events.push({type:'win',msg:'Dice race won!'});
          st.pos=0;st.deer=7}
        else if(st.deer>=steps){
          events.push({type:'judge',label:'DEER HOME FIRST'});
          st.pos=0;st.deer=7}
        else if(st.roll===6)events.push({type:'points',n:1,msg:'Six! +1'})},
      update(info){
        st.rolling=Math.max(0,st.rolling-info.dt);
        die.rotation.y+=info.dt*(st.rolling>0?9:.6);
        die.rotation.x=st.rolling>0?die.rotation.x+info.dt*7:0;
        die.position.y=1.7+Math.sin(info.t*2.4)*.16+(st.rolling>0?.7:0);
        pipGroup.position.y=die.position.y-1.7;
        const a=tiles[st.pos%steps],b=tiles[st.deer%steps];
        token.position.x+=(a.x-token.position.x)*.12;
        token.position.z+=(a.z-token.position.z)*.12;
        token.position.y=1.15+Math.abs(Math.sin(info.t*6))*.22;
        deerToken.position.x+=(b.x-deerToken.position.x)*.12;
        deerToken.position.z+=(b.z-deerToken.position.z)*.12;
      }};
  }

  // ----- taiko: 3D drum and note lane -----
  function buildTaiko(){
    slab(0x3b1d12,0xffb300);
    const laneZ=1.5;
    add(box(arena-1,.4,3.6,0xf7e8c9),0,.42,laneZ);
    const hitX=-EDGE+3.2;
    const hitRing=add(torus(1.55,.13,0x8d5a2b,
      {emissive:0x8d5a2b,emissiveIntensity:.6}),hitX,1.85,laneZ);
    const drum=new THREE.Group();
    const face=add(cyl(2.5,2.5,.9,0x4fc3f7,{roughness:.4}),0,0,0,drum);
    face.rotation.x=Math.PI/2;
    const centre=add(cyl(1.55,1.55,1,0xe53935,{emissive:0x7f1d1d,emissiveIntensity:.5}),
      0,0,.08,drum);centre.rotation.x=Math.PI/2;
    add(box(.5,2.6,.5,0x6d4c2f),-1.6,-2.4,0,drum);
    add(box(.5,2.6,.5,0x6d4c2f),1.6,-2.4,0,drum);
    drum.position.set(-EDGE+3.2,3.1,-4.6);group.add(drum);
    const donLabel=textSprite('DON','#ffffff',1.5);
    donLabel.position.set(-EDGE+3.2,3.1,-3.4);group.add(donLabel);
    const soulBack=add(box(arena-3,.55,.4,0x5d4037),0,.75,-EDGE+1.4);
    const soul=add(box(1,.62,.46,0xffb300,
      {emissive:0xff8f00,emissiveIntensity:.8}),0,.75,-EDGE+1.4);
    const notes=[];
    for(let i=0;i<10;i++){
      const don=i%3!==2;
      const n=add(cyl(1.25,1.25,.55,don?0xe53935:0x29b6f6,
        {emissive:don?0x7f1d1d:0x01579b,emissiveIntensity:.55}),0,1.85,laneZ);
      n.rotation.x=Math.PI/2;
      const label=textSprite(don?'DON':'KAT','#ffffff',1.05);
      group.add(label);notes.push({n,label,don,beat:i})}
    return{kind:'taiko',title:'Snake Taiko - 3D drum lane',
      instruction:'Left tap is DON on red, right tap is KAT on blue, on the beat',
      get status(){return 'Soul gauge grows with your combo'},
      tap(){},
      update(info){
        const beatMs=500,now=info.t*1000;
        notes.forEach((note,i)=>{
          const cycle=Math.floor(now/beatMs/10)*10;
          let beat=cycle+note.beat;
          if((beat*beatMs-now)<-beatMs)beat+=10;
          const dtMs=beat*beatMs-now;
          const x=hitX+dtMs/beatMs*3.4;
          note.n.visible=x<EDGE+.5;note.label.visible=note.n.visible;
          note.n.position.x=x;note.label.position.set(x,1.85,laneZ+.75);
          const near=Math.abs(dtMs)<120;
          note.n.scale.setScalar(near?1.18:1)});
        const flash=info.hitSide?1.14:1;
        drum.scale.setScalar(flash);
        hitRing.scale.setScalar(1+Math.sin(info.t*12.56)*.05);
        const fill=clamp(.3+(info.combo||0)*.05,0,1);
        soul.scale.x=(arena-3)*fill;
        soul.position.x=-(arena-3)/2+(arena-3)*fill/2;
      }};
  }

  // ----- breakout: 3D brick wall, snake head is the paddle -----
  function buildBreakout(){
    slab(0x101a33,0x6ee7ff);
    const cols=8,rows=5,bw=(arena-3)/cols;
    const colors=[0xff5d73,0xffb35c,0xffd23f,0x69f0ae,0x6ee7ff];
    const bricks=new Map();
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const m=add(box(bw-.18,1.05,1.15,colors[j],
        {emissive:colors[j],emissiveIntensity:.28}),
        -EDGE+1.5+(i+.5)*bw,1.05,-EDGE+2+j*1.55);
      bricks.set(i+','+j,m)}
    const paddle=add(box(4.8,.8,1,0xeaffea,
      {emissive:0x69f0ae,emissiveIntensity:.5}),0,.85,EDGE-2);
    const ball=add(sph(.55,0xffffff,{emissive:0xffd23f,emissiveIntensity:.6}),
      0,1.1,4);
    const st={ball:{x:0,z:4,vx:6,vz:-8},broken:0,lives:3};
    return{kind:'breakout',title:'Breakout - 3D brick wall',
      instruction:'Snake head steers the paddle, smash every brick',
      get status(){return 'Bricks left '+bricks.size+', lives '+st.lives},
      tap(){},
      update(info,events){
        const hw=headWorld(info.head);
        paddle.position.x=clamp(hw.x,-EDGE+2.6,EDGE-2.6);
        const b=st.ball;b.x+=b.vx*info.dt;b.z+=b.vz*info.dt;
        if(Math.abs(b.x)>EDGE-.8){b.vx*=-1;b.x=clamp(b.x,-EDGE+.8,EDGE-.8)}
        if(b.z<-EDGE+.8){b.vz=Math.abs(b.vz)}
        if(b.z>EDGE-3&&b.vz>0&&Math.abs(b.x-paddle.position.x)<2.8){
          b.vz=-Math.abs(b.vz);b.vx+=(b.x-paddle.position.x)*1.8;
          events.push({type:'judge',label:'PADDLE!'})}
        if(b.z>EDGE+.5){st.lives--;b.x=0;b.z=4;b.vx=6;b.vz=-8;
          events.push({type:'judge',label:'BALL LOST'});
          if(st.lives<=0){st.lives=3;
            events.push({type:'toast',msg:'Out of balls, three fresh ones'})}}
        for(const[key,m]of[...bricks]){
          if(Math.abs(b.x-m.position.x)<bw/2&&Math.abs(b.z-m.position.z)<1){
            group.remove(m);bricks.delete(key);st.broken++;b.vz*=-1;
            if(st.broken%6===0)events.push({type:'points',n:1,msg:'Bricks +1'});
            events.push({type:'judge',label:'BRICK!'});
            if(!bricks.size)events.push({type:'win',msg:'Brick wall smashed!'});
            break}}
        ball.position.set(b.x,1.1+Math.abs(Math.sin(info.t*8))*.15,b.z);
      }};
  }

  // ----- sokoban: 3D warehouse, snake pushes crates -----
  function buildSokoban(){
    slab(0x2e2418,0xffb35c);
    const map=['#########','#  #    #','# o o #*#','#     #*#',
      '# o # o*#','#    *  #','#########'];
    const rows=map.length,cols=map[0].length;
    const cw=arena/cols,ch=arena/rows;
    const pos=(i,j)=>({x:(i+.5)*cw-EDGE,z:(j+.5)*ch-EDGE});
    const walls=new Set(),pads=new Set();let crates=[];
    map.forEach((row,j)=>[...row].forEach((g,i)=>{
      const p=pos(i,j);
      if(g==='#'){walls.add(i+','+j);
        add(box(cw-.1,2.1,ch-.1,0x6d4c2f),p.x,1.25,p.z)}
      else{add(box(cw-.08,.3,ch-.08,0xc9a86a),p.x,.35,p.z);
        if(g==='*'){pads.add(i+','+j);
          const r=add(torus(.72,.11,0xd32f2f,
            {emissive:0xba1a1a,emissiveIntensity:.7}),p.x,.58,p.z);
          r.rotation.x=Math.PI/2;
          add(cyl(.1,.1,.85,0xffffff),p.x,.75,p.z).rotation.z=Math.PI/2}
        if(g==='o')crates.push({i,j})}}));
    const crateMeshes=crates.map(()=>{
      const g=new THREE.Group();
      add(box(1.7,1.7,1.7,0xa9743a),0,1.15,0,g);
      add(box(1.86,.28,1.86,0x5d3a17),0,1.95,0,g);
      add(box(1.86,.28,.3,0x5d3a17),0,1.15,.82,g);
      group.add(g);return g});
    let lastCell=null;
    const sync=()=>crates.forEach((c,k)=>{const p=pos(c.i,c.j);
      crateMeshes[k].position.x+=(p.x-crateMeshes[k].position.x)*.3;
      crateMeshes[k].position.z+=(p.z-crateMeshes[k].position.z)*.3});
    crates.forEach((c,k)=>{const p=pos(c.i,c.j);
      crateMeshes[k].position.set(p.x,0,p.z)});
    return{kind:'sokoban',title:'Sokoban - 3D crates',
      instruction:'Push every crate onto a red bone pad with the snake head',
      get status(){const done=crates.filter(c=>pads.has(c.i+','+c.j)).length;
        return 'Crates on pads '+done+' / '+crates.length},
      tap(){},
      update(info,events){
        sync();
        const hw=headWorld(info.head);
        const ci=clamp(Math.floor((hw.x+EDGE)/cw),0,cols-1);
        const cj=clamp(Math.floor((hw.z+EDGE)/ch),0,rows-1);
        const key=ci+','+cj;
        if(key===lastCell)return;
        const prev=lastCell;lastCell=key;
        if(!prev)return;
        const[pi,pj]=prev.split(',').map(Number);
        const di=ci-pi,dj=cj-pj;
        if(Math.abs(di)+Math.abs(dj)!==1)return;
        const crate=crates.find(c=>c.i===ci&&c.j===cj);
        if(!crate)return;
        const ni=ci+di,nj=cj+dj;
        if(walls.has(ni+','+nj)||crates.some(c=>c.i===ni&&c.j===nj)){
          events.push({type:'judge',label:'CRATE STUCK'});return}
        crate.i=ni;crate.j=nj;
        events.push({type:'judge',label:'PUSH!'});
        if(pads.has(ni+','+nj)){
          events.push({type:'points',n:1,msg:'Crate on pad +1'});
          if(crates.every(c=>pads.has(c.i+','+c.j)))
            events.push({type:'win',msg:'All crates on bone pads!'})}
      }};
  }

  // ----- minesweeper: 3D tile field, head reveals, tap flags -----
  function buildMines(){
    slab(0x37474f,0x90a4ae);
    const cols=9,rows=9,cell=arena/cols;
    const mines=new Set(['2,1','6,2','4,4','7,6','1,7','5,8','8,0','0,5']);
    const revealed=new Set(),flags=new Set();
    const tiles=new Map(),labels=new Map();
    const pos=(i,j)=>({x:(i+.5)*cell-EDGE,z:(j+.5)*cell-EDGE});
    const count=(i,j)=>{let n=0;
      for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)
        if(mines.has((i+a)+','+(j+b)))n++;return n};
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const p=pos(i,j);
      tiles.set(i+','+j,add(box(cell-.14,.75,cell-.14,0x90a4ae,
        {roughness:.45}),p.x,.58,p.z))}
    const numColors=['','#1976d2','#388e3c','#d32f2f','#7b1fa2',
      '#f57c00','#0097a7','#424242','#616161'];
    function reveal(i,j,events){
      const key=i+','+j;
      if(revealed.has(key)||flags.has(key))return;
      revealed.add(key);
      const m=tiles.get(key),p=pos(i,j);
      m.scale.y=.32;m.position.y=.42;
      m.material=mat(mines.has(key)?0x212121:0xeceff1);
      if(mines.has(key)){
        add(sph(.62,0x212121,{emissive:0xff1744,emissiveIntensity:.5}),
          p.x,1.05,p.z);
        for(let k=0;k<6;k++){const a=k/6*Math.PI*2;
          add(cyl(.06,.06,.75,0x212121),
            p.x+Math.cos(a)*.55,1.05,p.z+Math.sin(a)*.55)
            .rotation.z=Math.PI/2}
        events.push({type:'judge',label:'BOOM!'});
        events.push({type:'toast',msg:'Mine! The field resets, flags stay honest'});
        setTimeout(()=>{},0);
        revealed.clear();
        tiles.forEach(t=>{t.scale.y=1;t.position.y=.58;
          t.material=mat(0x90a4ae,{roughness:.45})});
        labels.forEach(l=>group.remove(l));labels.clear();
        return}
      const n=count(i,j);
      if(n){const s=textSprite(String(n),numColors[n],1.25);
        s.position.set(p.x,1.25,p.z);group.add(s);labels.set(key,s)}
      else for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){
        const ni=i+a,nj=j+b;
        if(ni>=0&&ni<cols&&nj>=0&&nj<rows)reveal(ni,nj,events)}
      if(revealed.size>=cols*rows-mines.size)
        events.push({type:'win',msg:'Minefield cleared!'});
      else if(revealed.size%12===0)
        events.push({type:'points',n:1,msg:'Safe tiles +1'});
    }
    let lastCell=null;
    const headCell=head=>{
      const hw=headWorld(head);
      return[clamp(Math.floor((hw.x+EDGE)/cell),0,cols-1),
        clamp(Math.floor((hw.z+EDGE)/cell),0,rows-1)]};
    return{kind:'mines',title:'Minesweeper - 3D field',
      instruction:'Snake head reveals tiles, tap flags the tile under the head',
      get status(){return 'Revealed '+revealed.size+', flags '+flags.size+
        ' / '+mines.size+' mines'},
      tap(side,head,events){
        const[i,j]=headCell(head),key=i+','+j,p=pos(i,j);
        if(revealed.has(key))return;
        if(flags.has(key)){flags.delete(key);
          const f=labels.get('flag'+key);
          if(f){group.remove(f);labels.delete('flag'+key)}}
        else{flags.add(key);
          const g=new THREE.Group();
          add(cyl(.05,.05,1.5,0xffffff),0,1.2,0,g);
          add(box(.85,.55,.08,0xd32f2f,{emissive:0xba1a1a,emissiveIntensity:.6}),
            .45,1.72,0,g);
          g.position.set(p.x,0,p.z);group.add(g);
          labels.set('flag'+key,g);
          events.push({type:'judge',label:'FLAG'})}},
      update(info,events){
        const[i,j]=headCell(info.head),key=i+','+j;
        if(key===lastCell)return;lastCell=key;
        reveal(i,j,events)}};
  }

  // ----- pinball: 3D table, bumpers, flippers -----
  function buildPinball(){
    slab(0x1a237e,0xffd23f);
    add(box(arena-4,.5,arena-1,0x283593),-1,.42,0);
    for(const sx of[-1,1])add(box(.45,1.4,arena-1,0xffd23f,
      {emissive:0xaa7700,emissiveIntensity:.4}),-1+sx*(EDGE-2.2),1,0);
    const bumpers=[[-4.5,-4,0xff5d73],[2.5,-4,0x6ee7ff],[-1,.5,0xffd23f]]
      .map(([x,z,c])=>{
        const m=add(cyl(1.45,1.65,1.15,c,
          {emissive:c,emissiveIntensity:.55}),x,1.15,z);
        add(sph(.62,0xffffff),x,1.95,z);
        return{m,x,z,flash:0}});
    for(let i=0;i<4;i++)add(cyl(.42,.42,.8,
      i%2?0xffd23f:0x5c6bc0,{emissive:0x3949ab,emissiveIntensity:.6}),
      -6.5+i*3.6,1,-EDGE+2.2);
    const flipL=new THREE.Group(),flipR=new THREE.Group();
    add(box(3.4,.55,.85,0xffffff),1.55,.85,0,flipL);
    add(box(3.4,.55,.85,0xffffff),-1.55,.85,0,flipR);
    flipL.position.set(-4.6,0,EDGE-2.6);flipR.position.set(2.6,0,EDGE-2.6);
    group.add(flipL,flipR);
    add(cyl(.5,.5,.9,0xffd23f),-4.6,.95,EDGE-2.6);
    add(cyl(.5,.5,.9,0xffd23f),2.6,.95,EDGE-2.6);
    // plunger lane
    add(box(.35,1.2,arena-3,0xffd23f),EDGE-1.1,1,0);
    add(box(1.1,1,2.2,0xff5d73,{emissive:0xba1a1a,emissiveIntensity:.6}),
      EDGE-1.9,.95,EDGE-2.4);
    const ball=add(sph(.58,0xf5f5f5,{metalness:.7,roughness:.2}),-1,1.25,-6);
    const st={ball:{x:-1,z:-6,vx:5,vz:3},score:0,lives:3,flipL:0,flipR:0};
    return{kind:'pinball',title:'Snake Pinball - 3D table',
      instruction:'Tap left or right half for flippers, bumpers score',
      get status(){return 'Pinball score '+st.score+', balls '+st.lives},
      tap(side,head,events){
        if(side==='left')st.flipL=.22;else st.flipR=.22;
        events.push({type:'judge',label:'FLIP!'})},
      update(info,events){
        st.flipL=Math.max(0,st.flipL-info.dt);
        st.flipR=Math.max(0,st.flipR-info.dt);
        flipL.rotation.y=st.flipL>0?-.65:.32;
        flipR.rotation.y=st.flipR>0?.65:-.32;
        const b=st.ball;
        b.vz+=7*info.dt;b.x+=b.vx*info.dt;b.z+=b.vz*info.dt;
        if(b.x<-EDGE+2.6||b.x>EDGE-3.4)b.vx*=-1;
        b.x=clamp(b.x,-EDGE+2.6,EDGE-3.4);
        if(b.z<-EDGE+1.4)b.vz=Math.abs(b.vz);
        for(const bp of bumpers){
          bp.flash=Math.max(0,bp.flash-info.dt);
          bp.m.scale.setScalar(bp.flash>0?1.18:1);
          const dx=b.x-bp.x,dz=b.z-bp.z,d=Math.hypot(dx,dz);
          if(d<2.15&&d>0){b.vx=dx/d*11;b.vz=dz/d*11;bp.flash=.25;
            st.score+=100;
            events.push({type:'judge',label:'BUMPER 100'});
            if(st.score%500===0)
              events.push({type:'points',n:1,msg:'Pinball 500 +1'})}}
        const flipZ=EDGE-2.6;
        if(b.z>flipZ-1&&b.z<flipZ+1.2&&b.vz>0){
          if(st.flipL>0&&b.x>-5.2&&b.x<-1){b.vz=-15;b.vx+=4;
            events.push({type:'judge',label:'LEFT FLIP!'})}
          if(st.flipR>0&&b.x>-1&&b.x<3.2){b.vz=-15;b.vx-=4;
            events.push({type:'judge',label:'RIGHT FLIP!'})}}
        if(b.z>EDGE+.4){st.lives--;b.x=-1;b.z=-6;b.vx=5;b.vz=3;
          events.push({type:'judge',label:'DRAIN'});
          if(st.lives<=0){st.lives=3;st.score=0;
            events.push({type:'toast',msg:'New pinball game, three balls'})}}
        ball.position.set(b.x,1.25,b.z);
      }};
  }

  // ----- tower defense: 3D lane, towers, deer waves, vault -----
  function buildTower(){
    slab(0x1b3a24,0x69f0ae);
    const path=[[-EDGE+1,-5],[4,-5],[4,0],[-3,0],[-3,5],[EDGE-2.5,5]];
    const pathPts=[];
    for(let s=0;s<path.length-1;s++){
      const[a,b]=[path[s],path[s+1]];
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]),steps=Math.ceil(len/1.1);
      for(let k=0;k<steps;k++){
        const x=a[0]+(b[0]-a[0])*k/steps,z=a[1]+(b[1]-a[1])*k/steps;
        pathPts.push({x,z});
        add(box(1.5,.42,1.5,0xc9a86a),x,.42,z)}}
    pathPts.push({x:path[path.length-1][0],z:path[path.length-1][1]});
    const towers=[[-4,-2],[7,-2],[0,2.8],[6,2.8]].map(([x,z])=>{
      const g=new THREE.Group();
      add(cyl(1,1.3,2.6,0x8d6e63),0,1.6,0,g);
      add(cone(1.55,1.5,0x5d4037),0,3.6,0,g);
      add(sph(.55,0x9a6a3b),0,3,0,g);
      add(cone(.12,.7,0x6b4423),-.3,3.75,0,g);
      add(cone(.12,.7,0x6b4423),.3,3.75,0,g);
      const range=add(torus(4.6,.06,0xffd23f,
        {transparent:true,opacity:.4,emissive:0xaa7700,emissiveIntensity:.6}),
        0,.55,0,g);range.rotation.x=Math.PI/2;
      g.position.set(x,0,z);group.add(g);
      return{x,z,cool:0,g}});
    // bone vault castle
    const vault=new THREE.Group();
    add(box(3.2,3.4,3.2,0x90a4ae),0,2,0,vault);
    add(cone(2.5,2,0x5d4037),0,4.7,0,vault);
    add(cyl(.14,.14,1.6,0xffffff),0,3.1,1.7,vault).rotation.z=Math.PI/2;
    vault.position.set(EDGE-1.8,0,5);group.add(vault);
    const enemies=[],shots=[];
    const st={wave:1,lives:10,kills:0,spawn:0,toSpawn:6};
    function spawnEnemy(){
      const g=new THREE.Group();
      add(sph(.68,0x9a6a3b),0,1,0,g);
      add(sph(.42,0x9a6a3b),0,1.55,.5,g);
      add(cone(.11,.65,0x6b4423),-.26,2.15,.5,g);
      add(cone(.11,.65,0x6b4423),.26,2.15,.5,g);
      group.add(g);
      enemies.push({g,dist:0,hp:3+st.wave,speed:1.15+st.wave*.12})}
    return{kind:'tower',title:'Tower Defense - 3D lane',
      instruction:'Snake head near a tower makes it fire faster, hold the lane',
      get status(){return 'Wave '+st.wave+', vault lives '+st.lives+
        ', deer stopped '+st.kills},
      tap(){},
      update(info,events){
        const hw=headWorld(info.head);
        st.spawn-=info.dt;
        if(st.toSpawn>0&&st.spawn<=0){spawnEnemy();st.toSpawn--;st.spawn=1.1}
        if(!st.toSpawn&&!enemies.length){st.wave++;st.toSpawn=5+st.wave;
          events.push({type:'points',n:1,msg:'Wave cleared +1'});
          events.push({type:'judge',label:'WAVE '+st.wave})}
        const total=pathPts.length-1;
        for(const e of[...enemies]){
          e.dist+=e.speed*info.dt;
          const i=Math.min(total-1,Math.floor(e.dist));
          const frac=e.dist-i,a=pathPts[i],b=pathPts[i+1]||a;
          e.x=a.x+(b.x-a.x)*frac;e.z=a.z+(b.z-a.z)*frac;
          e.g.position.set(e.x,Math.abs(Math.sin(info.t*8+e.dist))*.16,e.z);
          if(e.dist>=total-1){group.remove(e.g);
            enemies.splice(enemies.indexOf(e),1);st.lives--;
            events.push({type:'judge',label:'VAULT HIT'});
            if(st.lives<=0){st.lives=10;st.wave=1;
              events.push({type:'toast',msg:'Vault rebuilt, wave one again'})}}}
        for(const tw of towers){
          tw.cool-=info.dt*(Math.hypot(hw.x-tw.x,hw.z-tw.z)<4.6?2.2:1);
          const target=enemies.find(e=>
            Math.hypot(e.x-tw.x,e.z-tw.z)<4.8);
          if(target&&tw.cool<=0){tw.cool=.75;
            const shot=add(sph(.24,0xffeb3b,
              {emissive:0xff8f00,emissiveIntensity:1}),tw.x,3.2,tw.z);
            shots.push({m:shot,target})}}
        for(const s of[...shots]){
          if(!enemies.includes(s.target)){group.remove(s.m);
            shots.splice(shots.indexOf(s),1);continue}
          const dx=s.target.x-s.m.position.x,dz=s.target.z-s.m.position.z;
          const d=Math.hypot(dx,dz)||1;
          s.m.position.x+=dx/d*14*info.dt;
          s.m.position.z+=dz/d*14*info.dt;
          s.m.position.y+=(1.2-s.m.position.y)*.2;
          if(d<.7){group.remove(s.m);shots.splice(shots.indexOf(s),1);
            s.target.hp--;
            if(s.target.hp<=0){group.remove(s.target.g);
              enemies.splice(enemies.indexOf(s.target),1);st.kills++;
              events.push({type:'judge',label:'DEER STOPPED'});
              if(st.kills%5===0)
                events.push({type:'points',n:1,msg:'Five deer stopped +1'})}}}
      }};
  }

  // ----- modern mechanics batch (DAO consultation 2026-12-26) -----
  // Design rule: no thirty variants of one family. Each kind below is a
  // different modern mechanic with its own 3D props and its own rule.
  function modernBase(kind,title,instruction){
    slab(0x241f31,0xffd166);
    const st={kind,title,instruction,score:0,cool:0,phase:0,
      get status(){return title+' - layer score '+st.score},
      tap(){},update(){}};
    return st}
  function ringAt(x,z,r,color){
    const m=add(torus(r,.09,color,{emissive:color,emissiveIntensity:.7}),x,.45,z);
    m.rotation.x=Math.PI/2;return m}
  const near=(hw,x,z,r)=>Math.hypot(hw.x-x,hw.z-z)<r;
  function award(st,events,n,label){
    st.score+=n;events.push({type:'points',n,msg:label+' +'+n});
    events.push({type:'judge',label})}
  function buildTimeloop(){
    const st=modernBase('timeloop','Time Loop Ghost','Park on the plate, your ghost repeats it next loop');
    ringAt(-6,0,2.6,0x69f0ae);ringAt(6,0,2.6,0xffd166);
    add(box(.5,4.5,7,0x6750a4),0,2.25,0);
    const ghost=add(sph(.7,0xb2ebf2,{transparent:true,opacity:.55,emissive:0x4fc3f7,emissiveIntensity:.8}),-6,1,0);
    let parked=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const loop=Math.floor(info.t/18),ph=(info.t%18)/18;
      ghost.position.x=-6+12*Math.min(1,ph*1.4);
      ghost.position.z=Math.sin(ph*Math.PI*4)*3;
      if(near(hw,-6,0,2.6)&&ph<.5)parked=loop;
      if(near(hw,6,0,2.6)&&parked===loop-1&&st.cool<info.t){
        st.cool=info.t+9;award(st,events,2,'GHOST HELD THE PLATE')}};
    return st}
  function buildPocket(){
    const st=modernBase('pocket','Pocket Dimension Orb','Push the orb, dive through its glowing mouth');
    const orb=add(sph(2.2,0xb3e5fc,{transparent:true,opacity:.45,emissive:0x4fc3f7,emissiveIntensity:.5}),0,2.2,-4);
    add(sph(.55,0xef5350),0,2.2,-4);add(cyl(.18,.18,1.6,0x6d4c41),0,3.4,-4);
    ringAt(0,6,2.4,0xffd166);
    let ox=0,oz=-4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(near(hw,ox,oz,3)){ox+=(hw.x-ox)*.02;oz+=(hw.z-oz)*.02}
      orb.position.set(ox,2.2+Math.sin(info.t*2)*.15,oz);
      if(near(hw,ox,oz,1.4)&&st.cool<info.t){st.cool=info.t+8;
        award(st,events,2,'MINI APPLE INSIDE THE ORB')}};
    return st}
  function buildJoker(){
    const st=modernBase('joker','Joker Order Body','Cross joker pads head-first in scoring order');
    const pads=[[-7,-5,0xef5350,'x2'],[0,-7,0xffd166,'GOLD'],[7,-5,0x69f0ae,'SHIELD'],[0,6,0xba68c8,'SLOW']];
    for(const[x,z,c,t]of pads){ringAt(x,z,2,c);
      const s=textSprite(t,'#ffffff',1.6);s.position.set(x,1.6,z);group.add(s)}
    let chain=[];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      pads.forEach(([x,z],i)=>{if(near(hw,x,z,2)&&chain[chain.length-1]!==i){
        chain.push(i);if(chain.length>=3&&st.cool<info.t){
          st.cool=info.t+10;award(st,events,chain[0]===0?3:1,'JOKER CHAIN FIRED');chain=[]}}})};
    return st}
  function buildPossess(){
    const st=modernBase('possess','Possess the Furniture','Touch an object to possess it, tap to use its trick');
    add(box(2.4,1.8,1.6,0xb0bec5),-7,1,-5);add(box(1.8,.3,.5,0x8d6e63),-7,2.1,-5);
    add(cyl(.3,.3,3.4,0x90a4ae),7,1.7,-5);
    const blades=add(box(3.4,.25,.6,0xe1f5fe),7,3.6,-5);
    add(box(2.2,1.2,2.2,0xffd54f),0,.7,7);
    let held=null;
    st.tap=(side,head,events)=>{if(held&&st.cool<performance.now()/1000){
      st.cool=performance.now()/1000+6;award(st,events,1,'POSSESSED '+held.toUpperCase())}};
    st.update=(info,events)=>{const hw=headWorld(info.head);blades.rotation.y=info.t*7;
      held=near(hw,-7,-5,2.6)?'toaster':near(hw,7,-5,2.6)?'fan':near(hw,0,7,2.6)?'sponge':held};
    return st}
  function buildBomb(){
    const st=modernBase('bomb','Bomb Propulsion','Coil beside a lit bomb and let the blast throw you');
    add(box(arena,.3,3.4,0x141218),0,.15,0);
    for(const x of[-6,6]){add(sph(1,0x263238),x,1,-5);
      add(cyl(.12,.12,1.1,0xffd166,{emissive:0xff8f00,emissiveIntensity:1}),x,2.2,-5);
      ringAt(x,-5,2.8,0xff7043)}
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const fuse=(info.t%7);
      if(fuse>6.4&&[-6,6].some(x=>near(hw,x,-5,3))&&st.cool<info.t){
        st.cool=info.t+7;award(st,events,2,'BLAST LAUNCH OVER THE CHASM')}};
    return st}
  function buildStretch(){
    const st=modernBase('stretch','Stretch Rooms','Hook a wall ring and pull the room longer');
    const wall=add(box(.6,3.6,arena,0x7e57c2),-EDGE+1,1.8,0);
    ringAt(-EDGE+2.6,0,2,0xffd166);ringAt(EDGE-3,0,2.4,0x69f0ae);
    let pull=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(near(hw,-EDGE+2.6,0,2.4))pull=Math.min(1,pull+info.dt*.25);
      else pull=Math.max(0,pull-info.dt*.5);
      wall.position.x=-EDGE+1+pull*4;wall.scale.y=1+pull*.4;
      if(pull>.85&&near(hw,EDGE-3,0,2.6)&&st.cool<info.t){
        st.cool=info.t+9;award(st,events,2,'APPLE SLID DOWN THE SLOPE')}};
    return st}
  function buildAudio(){
    const st=modernBase('audio','Audio Plants','Touch the singing plants in the hummed order');
    const notes=[[-8,-6,0xef5350],[-4,4,0xff9800],[0,-8,0xffd166],[4,4,0x69f0ae],[8,-6,0x42a5f5]];
    const heads=notes.map(([x,z,c])=>{add(cyl(.16,.22,2.2,0x33691e),x,1.1,z);
      return add(sph(.75,c,{emissive:c,emissiveIntensity:.4}),x,2.7,z)});
    const order=[2,0,4,1,3];let step=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      heads.forEach((h,i)=>{h.scale.setScalar(order[step]===i?1.25+Math.sin(info.t*6)*.15:1)});
      notes.forEach(([x,z],i)=>{if(near(hw,x,z,1.9)&&last!==i){last=i;
        if(i===order[step]){step++;if(step===5){step=0;
          award(st,events,3,'MELODY BLOOMED')}}else step=0}})};
    return st}
  function buildDeck(){
    const st=modernBase('deck','Deckbuilder Draft','Steer onto one of three rule cards to draft it');
    const cards=[[-7,-6,0x4fc3f7,'WRAP'],[0,-8,0xffd166,'GOLD'],[7,-6,0xba68c8,'GHOST']];
    for(const[x,z,c,t]of cards){add(box(3,4.4,.3,c),x,2.4,z);
      const s=textSprite(t,'#141218',1.8);s.position.set(x,2.6,z+.4);group.add(s)}
    let drafted=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(st.cool<info.t)for(const[x,z]of cards)if(near(hw,x,z,2.2)){
        st.cool=info.t+12;drafted++;
        award(st,events,1,'RULE DRAFTED '+drafted);break}};
    return st}
  function buildBullet(){
    const st=modernBase('bullet','Bullet Heaven Orchard','You only steer, the orchard weapons fire themselves');
    const cores=[0,1,2].map(i=>add(sph(.5,0xffd166,{emissive:0xff8f00,emissiveIntensity:.9}),0,1.4,0));
    ringAt(0,0,5,0xef5350);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      cores.forEach((c,i)=>{const a=info.t*2.4+i*Math.PI*2/3;
        c.position.set(hw.x+Math.cos(a)*3.4,1.4,hw.z+Math.sin(a)*3.4)});
      if(Math.hypot(hw.x,hw.z)<5&&st.cool<info.t){st.cool=info.t+6;
        award(st,events,1,'ORBIT CORES CLEARED THE SURGE')}};
    return st}
  function buildPortalBoss(){
    const st=modernBase('portalboss','Portal Boss Phases','Bait the boss charge out of the flashing ring, on the beat');
    const rings=[[-7,-7],[7,-7],[-7,7],[7,7]].map(([x,z])=>{
      const m=add(torus(1.9,.18,0xba68c8,{emissive:0x7e57c2,emissiveIntensity:.9}),x,2.2,z);
      return{x,z,m}});
    const boss=add(sph(1.3,0x9a6a3b),0,1.6,0);
    add(cone(.2,1.2,0xffd700),-.6,3,0);add(cone(.2,1.2,0xffd700),.6,3,0);
    let phase=1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const beat=Math.floor(info.t*1.4),active=rings[beat%4];
      rings.forEach(r=>r.m.material.emissiveIntensity=r===active?2:.5);
      boss.position.x+=(active.x-boss.position.x)*.04;
      boss.position.z+=(active.z-boss.position.z)*.04;
      if(near(hw,active.x,active.z,2.4)&&st.cool<info.t){
        st.cool=info.t+8;phase=Math.min(3,phase+1);
        award(st,events,2,'BOSS PHASE '+phase+' BROKEN')}};
    return st}
  function buildPerspective(){
    const st=modernBase('perspective','Forced Perspective','Align head, apple and tower to make it giant');
    add(cyl(1.2,1.8,9,0x8d6e63),0,4.5,-EDGE+2);
    add(cone(2.2,2.6,0x5d4037),0,10.2,-EDGE+2);
    const apple=add(sph(.8,0xef5350,{emissive:0xb71c1c,emissiveIntensity:.6}),0,1.4,-2);
    ringAt(0,7,2.2,0xffd166);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const aligned=Math.abs(hw.x)<1.6&&hw.z>3;
      apple.scale.setScalar(aligned?2.6:1);
      if(aligned&&near(hw,0,7,2.4)&&st.cool<info.t){st.cool=info.t+9;
        award(st,events,3,'GIANT BY PERSPECTIVE')}};
    return st}
  function buildImpossible(){
    const st=modernBase('impossible','Impossible Geometry','Enter an arch at an angle, exit somewhere impossible');
    const arch=(x,z,ry,c)=>{const g=new THREE.Group();
      add(box(.6,5,.6,c),-2,2.5,0,g);add(box(.6,5,.6,c),2,2.5,0,g);
      add(box(4.6,.6,.6,c),0,5,0,g);g.position.set(x,0,z);g.rotation.y=ry;group.add(g)};
    arch(0,-8,0,0x42a5f5);arch(0,8,0,0xef5350);
    arch(-8,0,Math.PI/2,0xffd166);arch(8,0,Math.PI/2,0x69f0ae);
    let last=null;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const doors=[[0,-8],[0,8],[-8,0],[8,0]];
      doors.forEach(([x,z],i)=>{if(near(hw,x,z,2)&&last!==i){
        if(last!==null&&st.cool<info.t){st.cool=info.t+7;
          award(st,events,2,'IMPOSSIBLE EXIT FOUND')}last=i}})};
    return st}

  function buildMathKey(){
    const st=modernBase('mathkey','Nowa Era Matematyka z Kluczem','Rozwiaz zadanie, zdobadz klucz, otworz brame');
    // gate: two posts, lintel, five bars that lift only with the key
    add(box(.7,5.4,.7,0x6750a4),-3.2,2.7,-7);add(box(.7,5.4,.7,0x6750a4),3.2,2.7,-7);
    add(box(7.6,.7,.7,0xffd166,{emissive:0xff8f00,emissiveIntensity:.5}),0,5.6,-7);
    const bars=new THREE.Group();group.add(bars);
    for(let i=-2;i<=2;i++)add(cyl(.14,.14,5,0xb0bec5,{metalness:.6,roughness:.3}),i*1.3,2.5,-7,bars);
    ringAt(0,-9,1.9,0x69f0ae);
    // golden key prop: torus bow, stem, two teeth, hidden until earned
    const key=new THREE.Group();group.add(key);
    const bow=add(torus(.75,.2,0xffd700,{emissive:0xff8f00,emissiveIntensity:.8,metalness:.7}),0,0,0,key);
    add(cyl(.16,.16,2.2,0xffd700,{emissive:0xff8f00,emissiveIntensity:.6,metalness:.7}),1.7,0,0,key).rotation.z=Math.PI/2;
    add(box(.25,.8,.25,0xffd700),2.5,-.45,0,key);add(box(.25,.55,.25,0xffd700),1.95,-.32,0,key);
    key.position.set(0,2.6,-4.6);key.visible=false;
    const padX=[-6,0,6],padC=[0x42a5f5,0xffd166,0xba68c8];
    padX.forEach((x,i)=>ringAt(x,4,2.1,padC[i]));
    let qi=0,q=makeMathQuestion(0),hasKey=false,lastPad=-1,sprites=[];
    function drawQuestion(){
      for(const sp of sprites)group.remove(sp);sprites=[];
      const eq=textSprite(q.text,'#ffffff',2.6);eq.scale.set(5.2,2.6,1);
      eq.position.set(0,7.2,-7);group.add(eq);sprites.push(eq);
      q.options.forEach((n,i)=>{const sp=textSprite(String(n),'#ffffff',1.9);
        sp.position.set(padX[i],1.7,4);group.add(sp);sprites.push(sp)})}
    drawQuestion();
    st.update=(info,events)=>{const hw=headWorld(info.head);
      key.visible=hasKey;
      if(hasKey){key.rotation.y=info.t*2.4;key.position.y=2.6+Math.sin(info.t*3)*.25}
      bars.position.y+=(((hasKey)?4.6:0)-bars.position.y)*Math.min(1,info.dt*3);
      let onPad=-1;
      padX.forEach((x,i)=>{if(near(hw,x,4,2.1))onPad=i});
      if(!hasKey&&onPad>=0&&onPad!==lastPad){
        if(onPad===q.correct){hasKey=true;
          award(st,events,2,'DOBRA ODPOWIEDZ - KLUCZ ZDOBYTY')}
        else{st.score-=1;
          events.push({type:'judge',label:'ZLA ODPOWIEDZ -1, SPROBUJ INNEJ'});
          events.push({type:'toast',msg:'Klucz nie pasuje: -1, zadanie zostaje, zero softlocka'})}}
      lastPad=onPad;
      if(hasKey&&near(hw,0,-9,2)&&st.cool<info.t){
        st.cool=info.t+2;hasKey=false;qi++;q=makeMathQuestion(qi);
        drawQuestion();award(st,events,3,'BRAMA OTWARTA - NOWE ZADANIE')}};
    return st}

  // ----- hourly batch 2026-12-27: twelve more new mechanics -----
  function buildSlingshot(){
    const st=modernBase('slingshot','Orbital Slingshot','Lap the planet inside the ring, exit on the tangent');
    const planet=add(sph(2.6,0x7e57c2,{emissive:0x4527a0,emissiveIntensity:.5}),0,3,0);
    add(torus(3.4,.22,0xffd166,{emissive:0xff8f00,emissiveIntensity:.7}),0,3,0).rotation.x=Math.PI/2.4;
    ringAt(0,0,5.4,0x69f0ae);ringAt(8.6,0,2,0xffd166);
    add(box(.5,4.4,.5,0xffd166),8.6,2.2,-2);add(box(.5,4.4,.5,0xffd166),8.6,2.2,2);
    let lap=0,lastA=null;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      planet.rotation.y=info.t*.6;
      const d=Math.hypot(hw.x,hw.z),a=Math.atan2(hw.z,hw.x);
      if(d>3.6&&d<7.2){if(lastA!==null){let da=a-lastA;
        if(da>Math.PI)da-=Math.PI*2;if(da<-Math.PI)da+=Math.PI*2;
        lap+=Math.abs(da)}lastA=a}else{lastA=null;if(d>=7.2)lap=Math.max(0,lap-info.dt*2)}
      if(lap>Math.PI*2&&near(hw,8.6,0,2.2)&&st.cool<info.t){
        st.cool=info.t+8;lap=0;award(st,events,3,'GRAVITY ASSIST BANKED')}};
    return st}
  function buildSonar(){
    const st=modernBase('sonar','Echo Sonar Cavern','Ping the dish, visit pads in the order they answered');
    add(cyl(.3,.5,3.4,0x546e7a),0,1.7,7);
    const dish=add(sph(1.7,0xb0bec5,{emissive:0x4fc3f7,emissiveIntensity:.5}),0,4,7);
    dish.scale.y=.45;ringAt(0,7,2.4,0x4fc3f7);
    const pads=[[-7,-6,0xef5350],[0,-8,0xffd166],[7,-6,0x69f0ae]];
    const crystals=pads.map(([x,z,c])=>{ringAt(x,z,2,c);
      return add(cone(.9,3,c,{emissive:c,emissiveIntensity:.25}),x,1.5,z)});
    let order=[],step=0,pingAt=-9,lastPad=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      dish.rotation.y=info.t*1.4;
      if(near(hw,0,7,2.4)&&info.t-pingAt>4){pingAt=info.t;step=0;
        const base=Math.floor(info.t)%3;order=[base,(base+1)%3,(base+2)%3];
        events.push({type:'judge',label:'PING SENT - LISTEN'})}
      crystals.forEach((c,i)=>{const show=order.length&&info.t-pingAt<3&&
        order[Math.floor((info.t-pingAt))]===i;
        c.material.emissiveIntensity=show?2:.25;c.scale.setScalar(show?1.25:1)});
      let on=-1;pads.forEach(([x,z],i)=>{if(near(hw,x,z,2))on=i});
      if(on>=0&&on!==lastPad&&order.length){
        if(on===order[step]){step++;
          if(step===3){order=[];award(st,events,3,'ECHO SEQUENCE COMPLETE')}}
        else{order=[];st.score-=1;
          events.push({type:'judge',label:'WRONG ECHO - PING AGAIN'})}}
      lastPad=on};
    return st}
  function buildCurrent(){
    const st=modernBase('current','Ferry Current Crossing','Dock to dock while the ferry bell window is open');
    add(box(arena,.3,9,0x1565c0),0,.15,0);
    const foam=[];
    for(let lane=-1;lane<=1;lane++)for(let i=0;i<5;i++){
      const m=add(torus(.8,.12,0xe1f5fe,{emissive:0x4fc3f7,emissiveIntensity:.6}),
        -8+i*4,.5,lane*3);m.rotation.x=Math.PI/2;foam.push({m,lane})}
    ringAt(0,8,2.4,0xffd166);ringAt(0,-8,2.4,0x69f0ae);
    add(box(5,.6,2.4,0x8d6e63),0,.4,8);add(box(5,.6,2.4,0x8d6e63),0,.4,-8);
    let side=1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      for(const f of foam){const dir=f.lane===0?-1:1,sp=f.lane===0?3.4:1.8;
        f.m.position.x+=dir*sp*info.dt;
        if(f.m.position.x>10)f.m.position.x=-10;
        if(f.m.position.x<-10)f.m.position.x=10}
      const open=(info.t%14)<8;
      if(near(hw,0,8,2.4))side=1;
      if(open&&side===1&&near(hw,0,-8,2.4)&&st.cool<info.t){
        st.cool=info.t+6;side=-1;award(st,events,2,'FERRY CROSSING MADE')}};
    return st}
  function buildEscapement(){
    const st=modernBase('escapement','Clockwork Escapement','Thread the gap ring at the top of the swing');
    add(box(arena,3.4,.8,0x5d4037),0,1.7,0);
    const gates=[[-5,1.7,0xffd166],[5,0.9,0x69f0ae]].map(([x,sp,c])=>{
      const pivot=new THREE.Group();pivot.position.set(x,6.4,0);group.add(pivot);
      add(cyl(.14,.14,5.4,0xb0bec5),0,-2.7,0,pivot);
      add(sph(1.1,c,{emissive:c,emissiveIntensity:.7}),0,-5.4,0,pivot);
      ringAt(x,0,2.1,c);return{x,sp,pivot,phase:0}});
    let lastGate=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      gates.forEach((g,i)=>{g.phase=Math.sin(info.t*g.sp);
        g.pivot.rotation.z=g.phase*.75;
        if(Math.abs(g.phase)<.22&&near(hw,g.x,0,2.1)&&st.cool<info.t){
          st.cool=info.t+5;
          award(st,events,lastGate!==i&&lastGate>=0?3:2,
            lastGate!==i&&lastGate>=0?'ESCAPEMENT COMBO':'CLEAN TICK THROUGH');
          lastGate=i}})};
    return st}
  function buildMagnet(){
    const st=modernBase('magnet','Magnet Polarity Switch','Flip polarity, herd iron orbs into the coil');
    add(box(1,5.4,1,0xef5350),-1.4,2.7,-8);add(box(1,5.4,1,0x42a5f5),1.4,2.7,-8);
    add(box(3.8,1,1,0xb0bec5),0,5.6,-8);
    ringAt(0,7,2.6,0xffd166);ringAt(7,-2,2.2,0xba68c8);
    const label=textSprite('FLIP','#ffffff',1.6);label.position.set(7,1.8,-2);group.add(label);
    const orbs=[[-6,2],[0,-3],[6,3]].map(([x,z])=>({
      m:add(sph(.85,0x78909c,{metalness:.8,roughness:.25}),x,.85,z),x,z}));
    let attract=true,wasOn=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const on=near(hw,7,-2,2.2);
      if(on&&!wasOn){attract=!attract;
        events.push({type:'judge',label:attract?'POLARITY: ATTRACT':'POLARITY: REPEL'})}
      wasOn=on;
      for(const o of orbs){const dx=hw.x-o.x,dz=hw.z-o.z,d=Math.hypot(dx,dz);
        if(d<6&&d>.4){const s=(attract?1:-1)*info.dt*2.6/d;
          o.x+=dx*s;o.z+=dz*s}
        o.x=Math.max(-9,Math.min(9,o.x));o.z=Math.max(-9,Math.min(9,o.z));
        o.m.position.set(o.x,.85,o.z);
        if(near({x:o.x,z:o.z},0,7,2.6)&&st.cool<info.t){
          st.cool=info.t+6;o.x=-6;o.z=-4;
          award(st,events,2,'ORB BANKED IN THE COIL')}}};
    return st}
  function buildVine(){
    const st=modernBase('vine','Vine Swing Canopy','Grab the vine, build the arc, cross the chasm');
    add(box(arena,.3,4.4,0x1b5e20),0,.15,0);
    const anchors=[[-6,0xffd166],[0,0x69f0ae],[6,0xff80ab]].map(([x,c])=>{
      add(box(.7,7,.7,0x5d4037),x-3,3.5,-6);add(box(.7,7,.7,0x5d4037),x+3,3.5,-6);
      add(box(7,.7,.7,0x6d4c41),x,7,-6);
      const vine=add(cyl(.09,.09,5.6,0x43a047),x,4.2,-6);
      add(sph(.7,c,{emissive:c,emissiveIntensity:.7}),x,1.3,-6);
      ringAt(x,-6,2,c);return{x,vine,charge:0}});
    ringAt(0,6.5,2.6,0xffd166);
    let charged=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      anchors.forEach(a=>{const on=near(hw,a.x,-6,2.2);
        a.charge=on?Math.min(1,a.charge+info.dt*.8):Math.max(0,a.charge-info.dt*.3);
        a.vine.rotation.z=Math.sin(info.t*2.2)*a.charge*.7;
        if(a.charge>.9)charged=info.t});
      if(info.t-charged<3&&near(hw,0,6.5,2.6)&&st.cool<info.t){
        st.cool=info.t+7;charged=-9;award(st,events,3,'CANOPY SWING LANDED')}};
    return st}
  function buildFloe(){
    const st=modernBase('floe','Ice Floe Drift','Ride a floe ring around to the far dock');
    add(box(arena,.3,arena,0x0277bd),0,.15,0);
    const floes=[[0,0,6.5,.22,0],[-2,1,4.2,-.3,2],[2,-1,8.2,.16,4]].map(
      ([cx,cz,r,sp,ph])=>{const m=add(cyl(2.3,2.6,.7,0xe1f5fe),cx+r,.5,cz);
        const ring=ringAt(cx+r,cz,1.9,0xffffff);return{cx,cz,r,sp,ph,m,ring,x:cx+r,z:cz}});
    ringAt(0,-8.6,2.3,0xffd166);add(box(5.4,.7,2.2,0x8d6e63),0,.5,-8.6);
    let riding=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);riding=false;
      for(const f of floes){const a=info.t*f.sp+f.ph;
        f.x=f.cx+Math.cos(a)*f.r;f.z=f.cz+Math.sin(a)*f.r;
        f.m.position.set(f.x,.5+Math.sin(info.t*1.6+f.ph)*.08,f.z);
        f.ring.position.set(f.x,.95,f.z);
        if(near(hw,f.x,f.z,1.9))riding=true}
      if(riding&&near(hw,0,-8.6,3.4)&&st.cool<info.t){
        st.cool=info.t+8;award(st,events,3,'FLOE RIDE DOCKED')}};
    return st}
  function buildPollinate(){
    const st=modernBase('pollinate','Beehive Pollination','Flower to flower with pollen, then home to the hive');
    for(let i=0;i<4;i++)add(sph(1.7-i*.22,0xffca28,{emissive:0xff8f00,emissiveIntensity:.35}),0,4.6-i*1.05,-8);
    ringAt(0,-8,2.4,0xffd166);
    const flowers=[[-7,3,0xff80ab],[0,7,0xba68c8],[7,3,0xef5350]].map(([x,z,c])=>{
      add(cyl(.16,.22,2.6,0x33691e),x,1.3,z);
      for(let i=0;i<6;i++){const a=i*Math.PI/3;
        add(sph(.62,c,{emissive:c,emissiveIntensity:.45}),
          x+Math.cos(a)*1.05,2.9,z+Math.sin(a)*1.05)}
      add(sph(.66,0xffd54f,{emissive:0xff8f00,emissiveIntensity:.8}),x,3,z);
      ringAt(x,z,2.1,c);return{x,z}});
    let loaded=-1,done=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;flowers.forEach((f,i)=>{if(near(hw,f.x,f.z,2.1))on=i});
      if(on>=0&&on!==last){
        if(loaded<0){loaded=on;
          events.push({type:'judge',label:'POLLEN LOADED'})}
        else if(on!==loaded){loaded=on;done++;
          events.push({type:'judge',label:'FLOWER POLLINATED '+done})}}
      last=on;
      if(done>=2&&near(hw,0,-8,2.4)&&st.cool<info.t){
        st.cool=info.t+6;done=0;loaded=-1;
        award(st,events,3,'HONEY LOAD DELIVERED')}};
    return st}
  function buildBeam(){
    const st=modernBase('beam','Lighthouse Beam Sweep','Reach a buoy while the beam shines on it');
    add(cyl(1.7,2.3,7.5,0xf5f5f5),0,3.75,-8.6);
    add(cyl(1.95,2.05,1.8,0xd84315),0,5.6,-8.6);
    add(sph(1,0xfff9c4,{emissive:0xffd166,emissiveIntensity:1.6}),0,8.2,-8.6);
    const beam=add(box(1.6,.5,15,0xfff9c4,{emissive:0xffd166,emissiveIntensity:1.1,transparent:true,opacity:.55}),0,7.6,-1);
    const buoys=[[-7,2],[0,7],[7,2]].map(([x,z])=>{
      add(cyl(.8,1.1,1.6,0xef5350),x,.8,z);
      add(sph(.42,0xfff9c4,{emissive:0xffd166,emissiveIntensity:.8}),x,2,z);
      ringAt(x,z,2,0x4fc3f7);return{x,z,a:Math.atan2(z+8.6,x)}});
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const ang=Math.sin(info.t*.55)*1.05;
      beam.rotation.y=ang;
      beam.position.set(Math.sin(ang)*7.5,7.6,-8.6+Math.cos(ang)*7.5);
      for(const b of buoys){
        const lit=Math.abs(Math.atan2(b.x,b.z+8.6)-ang)<.24;
        if(lit&&near(hw,b.x,b.z,2)&&st.cool<info.t){
          st.cool=info.t+7;award(st,events,2,'BUOY LIT AND CLAIMED')}}};
    return st}
  function buildSwitchyard(){
    const st=modernBase('switchyard','Subway Switchyard','Set the switches before the train arrives');
    add(box(arena,.3,3,0x37474f),0,.15,-4);add(box(arena,.3,3,0x37474f),0,.15,4);
    const train=new THREE.Group();group.add(train);
    add(box(4.6,2.2,2.2,0x42a5f5),0,1.5,0,train);
    add(box(4.8,.6,2.4,0x1565c0),0,2.9,0,train);
    for(let i=0;i<4;i++)add(box(.8,.9,.2,0xfff9c4),-1.6+i*1.05,1.8,1.15,train);
    const levers=[[-6,-4],[6,4]].map(([x,z])=>{
      add(box(1.2,1,1.2,0x546e7a),x,.5,z);
      const arm=add(cyl(.12,.12,2.6,0xffd166),x,2,z);
      add(sph(.42,0xef5350,{emissive:0xb71c1c,emissiveIntensity:.8}),x,3.3,z);
      ringAt(x,z,2,0xffd166);return{x,z,arm,on:false,was:false}});
    const signs=[[-7,7.5,0x69f0ae],[7,7.5,0xff80ab]].map(([x,z,c])=>{
      add(box(4.4,2.4,.4,c,{emissive:c,emissiveIntensity:.35}),x,3.4,z);
      ringAt(x,5.6,2.2,c);return{x,c}});
    let target=0,arrived=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const cycle=Math.floor(info.t/12),ph=(info.t%12)/12;
      train.position.set(-11+ph*22,0,ph<.5?-4:4);
      signs.forEach((s,i)=>{s.c=i===target?0x69f0ae:0x37474f});
      levers.forEach(l=>{const on=near(hw,l.x,l.z,2);
        if(on&&!l.was){l.on=!l.on;l.arm.rotation.z=l.on?.7:-.7;
          events.push({type:'judge',label:'SWITCH THROWN'})}l.was=on});
      if(ph>.92&&arrived!==cycle){arrived=cycle;
        const route=(levers[0].on?1:0)+(levers[1].on?1:0);
        if(route%2===target)award(st,events,3,'TRAIN SERVED THE LIT PLATFORM');
        else events.push({type:'judge',label:'WRONG PLATFORM - RESET'});
        target=1-target}};
    return st}
  function buildVent(){
    const st=modernBase('vent','Volcano Vent Glider','Vent rings in rising order, then the summit');
    const coneM=add(cone(7.5,8.5,0x6d4c41),0,4.25,-3);
    add(cyl(2,2.6,1.2,0xff7043,{emissive:0xd84315,emissiveIntensity:1}),0,8.6,-3);
    ringAt(0,-3,2.6,0xff7043);
    const vents=[[-7,5,0xffd166],[0,7.5,0xffab91],[7,5,0xef5350]].map(([x,z,c],i)=>{
      add(cyl(1.1,1.5,1.6,0x4e342e),x,.8,z);
      const smoke=add(sph(1,c,{transparent:true,opacity:.55,emissive:c,emissiveIntensity:.6}),x,3,z);
      ringAt(x,z,2.1,c);return{x,z,smoke,i}});
    let step=0,last=-1,highAt=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      vents.forEach(v=>{const blow=Math.floor(info.t/3+v.i)%3===v.i;
        v.smoke.position.y=blow?3+Math.sin(info.t*3+v.i)*.8:2;
        v.smoke.scale.setScalar(blow?1.5:.7)});
      let on=-1;vents.forEach((v,i)=>{if(near(hw,v.x,v.z,2.1))on=i});
      if(on>=0&&on!==last){
        if(on===step){step++;
          events.push({type:'judge',label:'THERMAL '+step+' CAUGHT'});
          if(step===3){highAt=info.t;step=0}}
        else{step=0;events.push({type:'judge',label:'WRONG VENT - SEQUENCE RESET'})}}
      last=on;
      if(info.t-highAt<4&&near(hw,0,-3,3.2)&&st.cool<info.t){
        st.cool=info.t+7;highAt=-9;award(st,events,3,'SUMMIT GLIDE LANDED')}};
    return st}
  function buildShadow(){
    const st=modernBase('shadow','Shadow Puppet Theatre','Hold the sweet spot between lamp and screen');
    add(box(15,7.5,.5,0xfff3e0),0,3.75,-8.8);
    add(box(16,.7,.7,0x6d4c41),0,7.8,-8.8);
    const ring=add(torus(2.2,.18,0xef5350,{emissive:0xb71c1c,emissiveIntensity:.9}),0,4.2,-8.4);
    add(cyl(.3,.45,3.2,0x37474f),0,1.6,8.4);
    const lamp=add(sph(.95,0xfff9c4,{emissive:0xffd166,emissiveIntensity:1.7}),0,3.8,8.4);
    const spot=ringAt(0,1.5,2.6,0xffd166);
    let held=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const sway=Math.sin(info.t*.5)*3.4;
      lamp.position.x=sway;ring.position.x=-sway*.7;
      spot.position.x=-sway*.35;
      const inSpot=Math.hypot(hw.x+sway*.35,hw.z-1.5)<2.6;
      held=inSpot?held+info.dt:Math.max(0,held-info.dt*2);
      spot.scale.setScalar(1+Math.min(held,2)*.12);
      if(held>2&&st.cool<info.t){st.cool=info.t+8;held=0;
        award(st,events,3,'SHADOW FILLED THE RING')}};
    return st}
  // ----- hourly batch 2026-12-27: twelve more new mechanics -----
  function buildSluice(){
    const st=modernBase('sluice','Tidepool Sluice','Open gates in tide order, then swim the pool ring');
    add(cyl(4.6,5,0.5,0x0277bd),0,0.25,0);
    const gates=[[-7,-6,0xef5350],[0,-8,0xffd166],[7,-6,0x69f0ae]].map(([x,z,c])=>{
      add(box(3.4,3.6,0.7,0x546e7a),x,1.8,z);
      const lamp=add(sph(0.55,c,{emissive:c,emissiveIntensity:0.3}),x,4.1,z);
      ringAt(x,z+2.6,2,c);return{x,z:z+2.6,lamp}});
    ringAt(0,2,2.6,0x4fc3f7);
    let step=0,order=[0,1,2],last=-1,filled=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      gates.forEach((g,i)=>{g.lamp.material.emissiveIntensity=
        order[step]===i?2:0.3;g.lamp.scale.setScalar(order[step]===i?1.35:1)});
      let on=-1;gates.forEach((g,i)=>{if(near(hw,g.x,g.z,2))on=i});
      if(on>=0&&on!==last){
        if(on===order[step]){step++;
          events.push({type:'judge',label:'SLUICE GATE '+step+' OPEN'});
          if(step===3){filled=info.t;step=0;
            order=[order[1],order[2],order[0]]}}
        else{step=0;events.push({type:'judge',label:'WRONG GATE - POOL DRAINED'})}}
      last=on;
      if(info.t-filled<5&&near(hw,0,2,2.6)&&st.cool<info.t){
        st.cool=info.t+7;filled=-9;award(st,events,3,'TIDEPOOL FILLED AND SWUM')}};
    return st}
  function buildConstellation(){
    const st=modernBase('constellation','Constellation Chart','Connect the lit stars in chart order');
    add(sph(3.2,0x283593,{transparent:true,opacity:0.35,emissive:0x3949ab,emissiveIntensity:0.5}),0,5.4,-8);
    const stars=[[-7,-4],[ -2,-7],[3,-5],[7,-1]].map(([x,z],i)=>{
      const s=add(sph(0.62,0xfff9c4,{emissive:0xffd166,emissiveIntensity:0.6}),x,2.6,z);
      add(cyl(0.12,0.18,2.6,0x90a4ae),x,1.3,z);ringAt(x,z,1.9,0xffd166);
      return{x,z,s}});
    ringAt(0,7,2.4,0xba68c8);
    let step=0,start=0,last=-1,doneAt=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const want=(start+step)%4;
      stars.forEach((s,i)=>{const lit=i===want;
        s.s.material.emissiveIntensity=lit?2.2:0.6;
        s.s.scale.setScalar(lit?1.45:1)});
      let on=-1;stars.forEach((s,i)=>{if(near(hw,s.x,s.z,1.9))on=i});
      if(on>=0&&on!==last){
        if(on===want){step++;
          events.push({type:'judge',label:'STAR '+step+' CONNECTED'});
          if(step===4){doneAt=info.t;step=0;start=(start+1)%4}}
        else{step=0;events.push({type:'judge',label:'WRONG STAR - CHART RESET'})}}
      last=on;
      if(info.t-doneAt<5&&near(hw,0,7,2.4)&&st.cool<info.t){
        st.cool=info.t+7;doneAt=-9;award(st,events,3,'CONSTELLATION DRAWN')}};
    return st}
  function buildOven(){
    const st=modernBase('oven','Bakery Oven Temp','Charge in the hot ring, bank in the cool ring');
    add(box(9,6,3,0x8d6e63),0,3,-8);
    const mouth=add(box(5,3.4,0.6,0xff7043,{emissive:0xd84315,emissiveIntensity:1.2}),0,2.2,-6.4);
    add(cyl(0.7,0.9,3.4,0x546e7a),3,7.4,-8);
    ringAt(0,-4,2.6,0xff7043);ringAt(0,7,2.6,0x4fc3f7);
    add(box(6,0.8,2.4,0xb08968),0,1.2,8.6);
    for(let i=0;i<3;i++)add(sph(0.85,0xffcc80),-2+i*2,2,8.6);
    let heat=0,hotAt=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      mouth.material.emissiveIntensity=1+heat*0.8;
      if(near(hw,0,-4,2.6)){heat=Math.min(1.4,heat+info.dt*0.55);hotAt=info.t;
        if(heat>=1.4){heat=0;events.push({type:'judge',label:'OVERHEATED - LOAF BURNT'})}}
      else if(heat>0&&info.t-hotAt>3.5){heat=0;
        events.push({type:'judge',label:'HEAT LOST - CHARGE AGAIN'})}
      if(heat>=0.7&&near(hw,0,7,2.6)&&st.cool<info.t){
        st.cool=info.t+7;heat=0;award(st,events,3,'LOAF BANKED GOLDEN')}};
    return st}
  function buildCrevasse(){
    const st=modernBase('crevasse','Crevasse Planks','Cross plank by plank, each sinks behind you');
    add(box(3.2,0.4,20,0x0d2137),0,0.2,0);
    add(box(7,1.2,20,0xe1f5fe),-6.4,0.6,0);add(box(7,1.2,20,0xe1f5fe),6.4,0.6,0);
    const planks=[[-3.4,-6],[-1.2,-2],[1.2,2],[3.4,6]].map(([x,z])=>{
      const m=add(box(3.6,0.5,2,0xb08968),x,1,z);
      ringAt(x,z,1.8,0xffd166);return{x,z,m,sunk:-9}});
    ringAt(7.6,6,2.2,0x69f0ae);add(cyl(0.16,0.22,4.4,0x90a4ae),7.6,2.2,8.4);
    add(box(2,1.2,0.2,0xef5350),8.6,4,8.4);
    let step=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      planks.forEach((p,i)=>{const sunk=info.t-p.sunk<4;
        p.m.position.y=sunk?0.25:1;
        p.m.material.emissive=new THREE.Color(i===step?0x8a6d00:0x000000)});
      let on=-1;planks.forEach((p,i)=>{if(near(hw,p.x,p.z,1.8))on=i});
      if(on>=0&&on!==last){
        if(on===step){planks[on].sunk=info.t;step++;
          events.push({type:'judge',label:'PLANK '+(on+1)+' CROSSED'})}
        else if(on>step)events.push({type:'judge',label:'PLANK TOO FAR - CROSS IN ORDER'})}
      last=on;
      if(step===4&&near(hw,7.6,6,2.2)&&st.cool<info.t){
        st.cool=info.t+8;step=0;award(st,events,3,'CREVASSE CROSSED')}};
    return st}
  function buildSorting(){
    const st=modernBase('sorting','Parcel Sorting','Deliver yourself to the chute matching the lamp');
    const chutes=[[-6,0xef5350],[0,0xffd166],[6,0x69f0ae]].map(([x,c])=>{
      add(box(3.6,4.6,2.6,c,{emissive:c,emissiveIntensity:0.25}),x,2.3,-7.6);
      add(box(2.4,1.6,0.4,0x263238),x,1.4,-6.2);
      ringAt(x,-4,2.1,c);return{x,c}});
    const lamp=add(sph(0.9,0xef5350,{emissive:0xef5350,emissiveIntensity:1.4}),0,5.6,-7.6);
    add(box(4,2.6,4,0xb08968),0,1.3,6.4);ringAt(0,6.4,2.4,0xffffff);
    let want=0,last=-1,sorted=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const cycle=7-Math.min(3,sorted);
      want=Math.floor(info.t/cycle)%3;
      lamp.material.color=new THREE.Color(chutes[want].c);
      lamp.material.emissive=new THREE.Color(chutes[want].c);
      let on=-1;chutes.forEach((c,i)=>{if(near(hw,c.x,-4,2.1))on=i});
      if(on>=0&&on!==last&&st.cool<info.t){
        if(on===want){sorted++;st.cool=info.t+3;
          award(st,events,2,'PARCEL SORTED RIGHT')}
        else{st.score-=1;st.cool=info.t+2;
          events.push({type:'judge',label:'WRONG CHUTE -1'})}}
      last=on};
    return st}
  function buildPressure(){
    const st=modernBase('pressure','Pressure Valves','Alternate valves to balance, then the hatch');
    add(cyl(3,3.4,2.2,0x546e7a),0,1.4,-7.6);
    const hatch=add(torus(1.9,0.35,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.7}),0,3.2,-6.2);
    ringAt(0,-3.4,2.3,0xffd166);
    const valves=[[-6.5,3,0xef5350],[6.5,3,0x42a5f5]].map(([x,z,c])=>{
      add(cyl(0.35,0.45,2.6,0x90a4ae),x,1.3,z);
      const wheel=add(torus(1.25,0.22,c,{emissive:c,emissiveIntensity:0.6}),x,3,z);
      ringAt(x,z,2.1,c);return{x,z,wheel}});
    let balance=0,lastValve=-1,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      valves.forEach((v,i)=>{v.wheel.rotation.z=info.t*(i? -1.4:1.4)});
      hatch.rotation.z=balance*0.9;
      let on=-1;valves.forEach((v,i)=>{if(near(hw,v.x,v.z,2.1))on=i});
      if(on>=0&&on!==last){
        if(on!==lastValve){balance=Math.min(4,balance+1);lastValve=on;
          events.push({type:'judge',label:'PRESSURE '+balance+'/4'})}
        else{balance=Math.max(0,balance-1);
          events.push({type:'judge',label:'SAME VALVE - PRESSURE SLIPS'})}}
      last=on;
      if(balance>=4&&near(hw,0,-3.4,2.3)&&st.cool<info.t){
        st.cool=info.t+8;balance=0;lastValve=-1;
        award(st,events,3,'HATCH OPENED AT BALANCE')}};
    return st}
  function buildKite(){
    const st=modernBase('kite','Kite Gusts','Claim ribbon rings only while the gust blows');
    add(cyl(0.16,0.22,6.4,0x90a4ae),0,3.2,-8);
    const flag=add(box(2.8,1.1,0.16,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.6}),1.5,5.8,-8);
    const kites=[[-7,-3,0xff80ab],[0,2,0x4fc3f7],[7,-3,0xffd166]].map(([x,z,c])=>{
      const k=add(box(2.4,3,0.18,c,{emissive:c,emissiveIntensity:0.45}),x,5.6,z);
      k.rotation.z=0.7;ringAt(x,z+3,2.1,c);return{x,z:z+3,k,c}});
    let last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const gust=Math.floor(info.t/6)%2===0;
      const live=Math.floor(info.t/6)%3;
      flag.rotation.y=gust?0.5:-0.5;flag.scale.x=gust?1.25:0.7;
      kites.forEach((k,i)=>{k.k.position.y=5.6+Math.sin(info.t*2+i)*0.5;
        k.k.material.emissiveIntensity=gust&&i===live?1.6:0.45});
      let on=-1;kites.forEach((k,i)=>{if(near(hw,k.x,k.z,2.1))on=i});
      if(on>=0&&on!==last){
        if(gust&&on===live&&st.cool<info.t){st.cool=info.t+6;
          award(st,events,2,'RIBBON CAUGHT ON THE GUST')}
        else events.push({type:'judge',label:gust?'WRONG RIBBON FOR THIS GUST':'CALM AIR - WAIT FOR THE FLAG'})}
      last=on};
    return st}
  function buildSmoker(){
    const st=modernBase('smoker','Apiary Smoker','Puff the pads to calm the hive, take the honey');
    for(let i=0;i<4;i++)add(sph(1.9-i*0.26,0xffca28,{emissive:0xff8f00,emissiveIntensity:0.35}),0,4.8-i*1.1,-8);
    ringAt(0,-5,2.5,0xffd166);
    const pads=[[-7,3],[0,7],[7,3]].map(([x,z])=>{
      add(cyl(0.8,1,1.8,0x90a4ae),x,0.9,z);
      const puff=add(sph(1,0xeceff1,{transparent:true,opacity:0.55}),x,2.6,z);
      ringAt(x,z,2.1,0xb0bec5);return{x,z,puff}});
    let calm=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      calm=Math.max(0,calm-info.dt*0.16);
      pads.forEach((p,i)=>{p.puff.position.y=2.6+Math.sin(info.t*2.4+i*2)*0.35;
        p.puff.scale.setScalar(1+calm*0.3)});
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,p.z,2.1))on=i});
      if(on>=0&&on!==last){calm=Math.min(1,calm+0.45);
        events.push({type:'judge',label:'SMOKE PUFF - HIVE CALMING'})}
      last=on;
      if(calm>0.65&&near(hw,0,-5,2.5)&&st.cool<info.t){
        st.cool=info.t+8;calm=0;award(st,events,3,'HONEY TAKEN CALMLY')}};
    return st}
  function buildCanalLock(){
    const st=modernBase('canallock','Canal Lock Level','Crank both pads to raise the water, board the boat');
    add(box(9,0.5,15,0x1565c0),0,0.25,0);
    add(box(1.2,4.4,15,0x8d6e63),-5.2,2.2,0);add(box(1.2,4.4,15,0x8d6e63),5.2,2.2,0);
    const boat=new THREE.Group();group.add(boat);
    add(box(3.6,1,6.4,0xef5350),0,0.6,0,boat);
    add(box(2.4,1.6,2.6,0xfff3e0),0,1.8,-0.6,boat);
    ringAt(0,0,2.6,0xffd166);
    const cranks=[[-7.6,-5],[7.6,5]].map(([x,z])=>{
      add(box(1.4,1.6,1.4,0x546e7a),x,0.8,z);
      const arm=add(cyl(0.13,0.13,2.8,0xffd166),x,2.6,z);
      ringAt(x,z,2.1,0xffd166);return{x,z,arm}});
    let level=0,lastCrank=-1,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      boat.position.y=level*0.85+Math.sin(info.t*1.8)*0.08;
      let on=-1;cranks.forEach((c,i)=>{if(near(hw,c.x,c.z,2.1))on=i});
      if(on>=0&&on!==last){
        if(on!==lastCrank){level=Math.min(4,level+1);lastCrank=on;
          cranks[on].arm.rotation.z+=1.2;
          events.push({type:'judge',label:'WATER LEVEL '+level+'/4'})}
        else events.push({type:'judge',label:'OTHER CRANK - GATES BIND'})}
      last=on;
      if(level>=4&&near(hw,0,0,2.6)&&st.cool<info.t){
        st.cool=info.t+8;level=0;lastCrank=-1;
        award(st,events,3,'BOAT RAISED AND BOARDED')}};
    return st}
  function buildSpotlight(){
    const st=modernBase('spotlight','Spotlight Marks','Hold inside the moving spotlight');
    add(box(17,7,0.7,0x4a148c),0,3.5,-8.8);
    for(let i=0;i<7;i++)add(box(1.1,7,0.4,0x6a1b9a),-8+i*2.7,3.5,-8.3);
    add(cyl(0.3,0.45,3.4,0x37474f),0,1.7,8.6);
    const lamp=add(sph(0.85,0xfff9c4,{emissive:0xffd166,emissiveIntensity:1.6}),0,3.9,8.6);
    const spot=ringAt(0,0,2.7,0xfff9c4);
    let held=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const sx=Math.sin(info.t*0.55)*5.6,sz=Math.cos(info.t*0.42)*4.2;
      spot.position.x=sx;spot.position.z=sz;lamp.position.x=sx*0.4;
      const inside=Math.hypot(hw.x-sx,hw.z-sz)<2.7;
      held=inside?held+info.dt:Math.max(0,held-info.dt*1.6);
      spot.scale.setScalar(1+Math.min(held,2.4)*0.1);
      if(held>2.4&&st.cool<info.t){st.cool=info.t+8;held=0;
        award(st,events,3,'APPLAUSE - MARK HELD')}};
    return st}
  function buildIrrigation(){
    const st=modernBase('irrigation','Irrigation Channels','Route water pad to pad, then the bloom ring');
    add(box(15,0.4,3,0x6d4c41),0,0.2,-7.6);
    const beds=[-5,0,5].map(x=>{const m=add(sph(1.15,0x8d6e63),x,0.8,-7.6);
      add(cyl(0.16,0.22,1.6,0x33691e),x,1.9,-7.6);return m});
    const pads=[[-6.5,5,0x4fc3f7],[0,1,0x29b6f6],[6.5,-3,0x0288d1]].map(([x,z,c])=>{
      add(cyl(1.5,1.8,0.9,c,{emissive:c,emissiveIntensity:0.4}),x,0.45,z);
      ringAt(x,z,2.1,c);return{x,z}});
    ringAt(0,-5.4,2.5,0x69f0ae);
    let step=0,last=-1,flowAt=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      beds.forEach((b,i)=>{b.material.color=new THREE.Color(
        info.t-flowAt<5?0x66bb6a:0x8d6e63)});
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,p.z,2.1))on=i});
      if(on>=0&&on!==last){
        if(on===step){step++;
          events.push({type:'judge',label:'CHANNEL '+step+' FLOWING'});
          if(step===3){flowAt=info.t;step=0}}
        else{step=0;events.push({type:'judge',label:'WRONG CHANNEL - FLOODED'})}}
      last=on;
      if(info.t-flowAt<5&&near(hw,0,-5.4,2.5)&&st.cool<info.t){
        st.cool=info.t+7;flowAt=-9;award(st,events,3,'BEDS BLOOMING')}};
    return st}
  function buildComet(){
    const st=modernBase('comet','Comet Stardust','Sweep three stardust orbs, then the nucleus');
    const nucleus=add(sph(1.7,0xb3e5fc,{emissive:0x4fc3f7,emissiveIntensity:0.9}),0,3.4,-6);
    ringAt(0,-6,2.5,0x4fc3f7);
    const orbs=[0,1,2].map(i=>{
      const m=add(sph(0.62,0xfff9c4,{emissive:0xffd166,emissiveIntensity:1.3}),0,1.4,0);
      return{m,ph:i*Math.PI*2/3,got:false,x:0,z:0}});
    let got=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      nucleus.rotation.y=info.t*1.6;
      for(const o of orbs){const a=info.t*0.65+o.ph;
        o.x=Math.cos(a)*6.4;o.z=-1+Math.sin(a)*5.2;
        o.m.position.set(o.x,1.4+Math.sin(info.t*3+o.ph)*0.3,o.z);
        o.m.visible=!o.got;
        if(!o.got&&near(hw,o.x,o.z,1.7)){o.got=true;got++;
          events.push({type:'judge',label:'STARDUST '+got+'/3'})}}
      if(got>=3&&near(hw,0,-6,2.5)&&st.cool<info.t){
        st.cool=info.t+8;got=0;orbs.forEach(o=>o.got=false);
        award(st,events,3,'COMET TAIL BANKED')}};
    return st}

  // ----- hourly batch 2026-12-27 later: twelve more new mechanics -----
  function buildWindmill(){
    const st=modernBase('windmill','Windmill Sail Shadow','Claim sacks only in the sail shadow');
    add(cyl(2.2,3.4,8,0xeceff1),0,4,-7.6);add(cone(3,2.6,0xb71c1c),0,9.3,-7.6);
    const sails=new THREE.Group();sails.position.set(0,7.4,-5.6);group.add(sails);
    for(let i=0;i<4;i++){const arm=add(box(1.1,5.6,0.18,0xfff3e0,{emissive:0x8a6d00,emissiveIntensity:0.35}),0,2.8,0,sails);
      const holder=new THREE.Group();holder.rotation.z=i*Math.PI/2;holder.add(arm);sails.add(holder)}
    const sacks=[[0,-2.6],[6.4,2],[0,6.6],[-6.4,2]].map(([x,z])=>{
      add(sph(1.05,0xb08968),x,0.9,z);ringAt(x,z,2,0xffd166);return{x,z}});
    let got=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      sails.rotation.z=info.t*0.55;
      const live=Math.floor(((info.t*0.55)%(Math.PI*2))/(Math.PI/2))%4;
      let on=-1;sacks.forEach((s,i)=>{if(near(hw,s.x,s.z,2))on=i});
      if(on>=0&&on!==last){
        if(on===live){got++;events.push({type:'judge',label:'SACK IN SHADOW '+got+'/3'});
          if(got>=3&&st.cool<info.t){st.cool=info.t+8;got=0;award(st,events,3,'MILL SACKS CLAIMED')}}
        else events.push({type:'judge',label:'SUNLIT SACK - WAIT FOR SHADE'})}
      last=on};
    return st}
  function buildMistvents(){
    const st=modernBase('mistvents','Greenhouse Mist Vents','Open vents before humidity fills');
    add(box(16,5,0.5,0xb2dfdb,{transparent:true,opacity:0.55}),0,2.5,-8);
    add(box(16,0.5,6,0x80cbc4,{transparent:true,opacity:0.6}),0,5.4,-6);
    for(let i=0;i<5;i++){add(cyl(0.7,0.9,1.2,0xbf360c),-6.4+i*3.2,0.6,-5);
      add(sph(1.05,0x2e7d32),-6.4+i*3.2,2,-5)}
    const vents=[[-6.5,3],[0,6.5],[6.5,3]].map(([x,z])=>{
      const m=add(box(2.6,0.35,2.6,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:0.4}),x,3.4,z);
      add(cyl(0.16,0.16,3.4,0x90a4ae),x,1.7,z);ringAt(x,z,2.1,0x4fc3f7);return{x,z,m}});
    ringAt(0,-2.6,2.4,0x69f0ae);
    let step=0,last=-1,meter=0,dryAt=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      meter=Math.min(1,meter+info.dt*0.055);
      vents.forEach((v,i)=>{v.m.rotation.x=i===step?0.85:0.08;
        v.m.material.emissiveIntensity=i===step?1.7:0.4});
      if(meter>=1){meter=0;step=0;events.push({type:'judge',label:'HUMIDITY FULL - VENTS RESET'})}
      let on=-1;vents.forEach((v,i)=>{if(near(hw,v.x,v.z,2.1))on=i});
      if(on>=0&&on!==last&&on===step){step++;meter=Math.max(0,meter-0.3);
        events.push({type:'judge',label:'VENT '+step+' OPEN'});
        if(step===3){dryAt=info.t;step=0;meter=0}}
      last=on;
      if(info.t-dryAt<5&&near(hw,0,-2.6,2.4)&&st.cool<info.t){
        st.cool=info.t+8;dryAt=-9;award(st,events,3,'GREENHOUSE DRIED')}};
    return st}
  function buildDomeslit(){
    const st=modernBase('domeslit','Observatory Dome Slit','Align the slit with the moving star');
    add(cyl(4.6,5,3.4,0x546e7a),0,1.7,-7.4);
    const dome=add(sph(4.4,0x90a4ae,{transparent:true,opacity:0.75}),0,3.6,-7.4);
    dome.scale.y=0.72;
    const slit=add(box(1.1,3.6,0.4,0xfff9c4,{emissive:0xffd166,emissiveIntensity:1.5}),0,5.2,-3.6);
    const star=add(sph(0.62,0xffffff,{emissive:0xfff9c4,emissiveIntensity:2}),0,6.4,-1);
    const cranks=[[-6.5,4],[6.5,4]].map(([x,z])=>{
      add(box(1.5,1.7,1.5,0x37474f),x,0.85,z);ringAt(x,z,2.1,0xffd166);return{x,z}});
    ringAt(0,6.8,2.4,0xba68c8);
    let angle=0,last=-1,alignedAt=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const starA=Math.sin(info.t*0.34)*2.4;
      star.position.x=starA*2.2;slit.position.x=angle*2.2;
      let on=-1;cranks.forEach((c,i)=>{if(near(hw,c.x,c.z,2.1))on=i});
      if(on>=0&&on!==last){angle=Math.max(-2,Math.min(2,angle+(on?1:-1)));
        events.push({type:'judge',label:'DOME SLIT STEP '+angle});
        if(Math.abs(angle-starA)<0.55){alignedAt=info.t;
          events.push({type:'judge',label:'STAR IN THE SLIT'})}}
      last=on;
      if(info.t-alignedAt<5&&near(hw,0,6.8,2.4)&&st.cool<info.t){
        st.cool=info.t+8;alignedAt=-9;award(st,events,3,'OBSERVATION LOGGED')}};
    return st}
  function buildKilncones(){
    const st=modernBase('kilncones','Kiln Cone Order','Cones smallest to largest, kiln cooling');
    add(cyl(3.6,4.2,5,0x8d6e63),0,2.5,-7.6);
    const mouth=add(box(3.4,2.6,0.5,0xff7043,{emissive:0xd84315,emissiveIntensity:1.3}),0,1.8,-5.2);
    const cones=[[ -6.8,2,0.8],[-2.3,6,1.25],[2.3,6,1.7],[6.8,2,2.2]].map(([x,z,h])=>{
      add(cone(0.75,h*1.7,0xffcc80,{emissive:0xff8f00,emissiveIntensity:0.35}),x,h*0.85,z);
      ringAt(x,z,1.9,0xffcc80);return{x,z}});
    ringAt(0,-2.8,2.4,0xff7043);
    let step=0,last=-1,cool=1,doneAt=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      cool=Math.max(0.25,cool-info.dt*0.03);
      mouth.material.emissiveIntensity=0.5+cool;
      let on=-1;cones.forEach((c,i)=>{if(near(hw,c.x,c.z,1.9))on=i});
      if(on>=0&&on!==last){
        if(on===step){step++;events.push({type:'judge',label:'CONE '+step+' BENT TRUE'});
          if(step===4){doneAt=info.t;step=0;cool=1}}
        else{step=0;events.push({type:'judge',label:'WRONG CONE - FIRING CRACKED'})}}
      last=on;
      if(info.t-doneAt<5&&near(hw,0,-2.8,2.4)&&st.cool<info.t){
        st.cool=info.t+8;doneAt=-9;award(st,events,3,'KILN UNLOADED CLEAN')}};
    return st}
  function buildMarketscale(){
    const st=modernBase('marketscale','Market Scale Exact','Exact weight, overshoot empties the pan');
    add(cyl(0.3,0.4,6.4,0x8d6e63),0,3.2,-7);
    const beam=add(box(11,0.4,0.5,0xffd166,{emissive:0x8a6d00,emissiveIntensity:0.5}),0,6.4,-7);
    for(const x of[-5,5]){add(cyl(1.9,1.4,0.5,0xb08968),x,4.2,-7);
      add(cyl(0.08,0.08,2,0x546e7a),x,5.4,-7)}
    const pads=[[-6.5,4,1],[0,7,2],[6.5,4,4]].map(([x,z,w])=>{
      add(box(1.7,1.1+w*0.35,1.7,0x546e7a),x,0.8,z);ringAt(x,z,2,0xffd166);return{x,z,w}});
    ringAt(0,-3.2,2.4,0x69f0ae);
    let load=0,target=5,round=0,last=-1,exactAt=-9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      beam.rotation.z=(load-target)*0.07;
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,p.z,2))on=i});
      if(on>=0&&on!==last){load+=pads[on].w;
        if(load===target){exactAt=info.t;events.push({type:'judge',label:'EXACT '+target+' - TO THE TILL RING'})}
        else if(load>target){load=0;events.push({type:'judge',label:'OVERSHOT - PAN EMPTIED'})}
        else events.push({type:'judge',label:'LOAD '+load+' OF '+target})}
      last=on;
      if(info.t-exactAt<6&&near(hw,0,-3.2,2.4)&&st.cool<info.t){
        st.cool=info.t+8;exactAt=-9;load=0;round++;target=[5,6,3,7][round%4];
        award(st,events,3,'WEIGHED EXACT, NEXT '+target)}};
    return st}
  function buildSeeddrill(){
    const st=modernBase('seeddrill','Seed Drill Rows','Four furrows, one straight row, no doubling back');
    add(box(16,0.35,7,0x6d4c41),0,0.18,1);
    for(let i=0;i<4;i++)add(box(16,0.22,0.7,0x4e342e),0,0.4,-1.6+i*1.8);
    add(box(3.4,2,2.4,0x2e7d32),-7.6,1.4,-6.4);
    add(cyl(0.85,0.85,0.5,0x212121),-7.6,0.85,-4.9);
    const pads=[[-6,1],[-2,1],[2,1],[6,1]].map(([x,z],i)=>{
      const sprout=add(cone(0.55,1.5,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:0.4}),x,0.9,z);
      sprout.visible=false;ringAt(x,z,1.9,0x69f0ae);return{x,z,sprout}});
    ringAt(7.6,6.4,2.2,0xffd166);
    let step=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,p.z,1.9))on=i});
      if(on>=0&&on!==last){
        if(on===step){pads[on].sprout.visible=true;step++;
          events.push({type:'judge',label:'FURROW '+step+' SOWN STRAIGHT'})}
        else if(on<step){step=0;pads.forEach(p=>p.sprout.visible=false);
          events.push({type:'judge',label:'DOUBLED BACK - ROW SPOILED'})}
        else events.push({type:'judge',label:'GAP IN THE ROW - SOW IN LINE'})}
      last=on;
      if(step===4&&near(hw,7.6,6.4,2.2)&&st.cool<info.t){
        st.cool=info.t+8;step=0;pads.forEach(p=>p.sprout.visible=false);
        award(st,events,3,'ROW SOWN TRUE')}};
    return st}
  function buildFireflyjar(){
    const st=modernBase('fireflyjar','Firefly Jar Fade','Three fireflies, jar them before the light fades');
    add(cyl(1.7,1.9,3,0xb3e5fc,{transparent:true,opacity:0.45}),0,1.5,-6.8);
    add(cyl(1.85,1.85,0.5,0xffd166),0,3.25,-6.8);
    ringAt(0,-4,2.5,0xfff9c4);
    for(let i=0;i<6;i++){add(cyl(0.22,0.3,4.6,0x33691e),-8+i*3.2,2.3,7.6);
      add(sph(1.15,0x2e7d32),-8+i*3.2,5,7.6)}
    const flies=[0,1,2].map(i=>{
      const m=add(sph(0.5,0xfff9c4,{emissive:0xffd166,emissiveIntensity:1.8}),0,1.6,0);
      return{m,ph:i*2.1,got:false,x:0,z:0}});
    let got=0,firstAt=-99;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(got>0&&info.t-firstAt>11){got=0;flies.forEach(f=>f.got=false);
        events.push({type:'judge',label:'LIGHT FADED - CATCH AGAIN'})}
      for(const f of flies){const a=info.t*0.5+f.ph;
        f.x=Math.cos(a)*6.6;f.z=1.5+Math.sin(a*1.3)*4.6;
        f.m.position.set(f.x,1.6+Math.sin(info.t*3+f.ph)*0.4,f.z);
        f.m.visible=!f.got;
        if(!f.got&&near(hw,f.x,f.z,1.7)){f.got=true;
          if(got===0)firstAt=info.t;got++;
          events.push({type:'judge',label:'FIREFLY '+got+'/3 - HURRY TO THE JAR'})}}
      if(got>=3&&near(hw,0,-4,2.5)&&st.cool<info.t){
        st.cool=info.t+8;got=0;flies.forEach(f=>f.got=false);
        award(st,events,3,'JAR GLOWING FULL')}};
    return st}
  function buildCalving(){
    const st=modernBase('calving','Glacier Calving Crystal','Clear of the fall, then dive for the crystal');
    add(box(17,9,2.6,0xb3e5fc,{transparent:true,opacity:0.85}),0,4.5,-8.4);
    for(let i=0;i<5;i++)add(cone(1.3,4.4,0xe1f5fe),-7+i*3.5,2.2,-6.6);
    const shadow=ringAt(0,-3.4,2.7,0xef5350);
    const crystal=add(cone(0.85,2.3,0x80deea,{emissive:0x00acc1,emissiveIntensity:1.4}),0,1.2,-3.4);
    crystal.visible=false;
    ringAt(0,6.8,2.3,0x69f0ae);
    let cycle=-1,armed=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const cyc=Math.floor(info.t/9),ph=info.t%9;
      shadow.scale.setScalar(ph<5?1+ph*0.06:1.3);
      crystal.visible=ph>=5&&ph<8.4;
      crystal.rotation.y=info.t*2.4;
      if(cyc!==cycle){cycle=cyc;armed=true}
      if(ph>=5&&armed){armed=false;
        if(near(hw,0,-3.4,2.7))events.push({type:'judge',label:'ICE FELL ON YOU - NO CRYSTAL'});
        else events.push({type:'judge',label:'CALVED! CRYSTAL FREE - DIVE IN'})}
      if(crystal.visible&&near(hw,0,-3.4,2.2)&&st.cool<info.t){
        st.cool=info.t+8;award(st,events,3,'CRYSTAL FROM THE RUBBLE')}};
    return st}
  function buildMarionette(){
    const st=modernBase('marionette','Marionette String Window','All three strings inside six seconds');
    add(box(17,1,1.4,0x6d4c41),0,8.6,-7.6);
    add(box(15,6.4,0.6,0x4a148c),0,3.2,-8.6);
    const puppet=add(sph(1.15,0xffccbc),0,4.6,-6.6);
    add(box(1.7,2.6,1,0x7b1fa2),0,2.6,-6.6);
    const pads=[[-6.5,3],[0,6.8],[6.5,3]].map(([x,z])=>{
      add(cyl(0.07,0.07,7.6,0xffffff),x,4.6,z-2);
      add(sph(0.55,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.9}),x,1,z);
      ringAt(x,z,2.1,0xff80ab);return{x,z,hit:-99}});
    let last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      puppet.position.y=4.6+Math.sin(info.t*2.2)*0.35;
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,p.z,2.1))on=i});
      if(on>=0&&on!==last){pads[on].hit=info.t;
        const inside=pads.filter(p=>info.t-p.hit<6).length;
        events.push({type:'judge',label:'STRING '+inside+'/3 IN WINDOW'});
        if(inside===3&&st.cool<info.t){st.cool=info.t+8;
          pads.forEach(p=>p.hit=-99);award(st,events,3,'PUPPET BOWS')}}
      last=on};
    return st}
  function buildLadderheights(){
    const st=modernBase('ladderheights','Orchard Ladder Heights','Climb to the fruit height, descend to bank');
    const trees=[-6,0,6].map((x,i)=>{
      add(cyl(0.4,0.55,4.6,0x6d4c41),x,2.3,-6.8);
      add(sph(2.3,0x2e7d32),x,6,-6.8);
      const fruit=add(sph(0.62,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.7}),x,4.4+i*1.3,-5.2);
      ringAt(x,-3.4,2.1,0xef5350);return{x,fruit,h:i+1}});
    const ladders=[[-7.4,4],[7.4,4]].map(([x,z])=>{
      add(box(0.28,5.4,0.28,0xb08968),x-0.7,2.7,z);add(box(0.28,5.4,0.28,0xb08968),x+0.7,2.7,z);
      for(let i=0;i<5;i++)add(box(1.7,0.22,0.3,0xd7a86e),x,0.9+i*1.05,z);
      ringAt(x,z,2,0xffd166);return{x,z}});
    ringAt(0,7,2.4,0xb08968);add(box(3.4,1.6,2.6,0xb08968),0,0.8,8.8);
    let level=0,want=1,picked=false,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      trees.forEach(t=>{t.fruit.material.emissiveIntensity=t.h===want&&!picked?1.8:0.4;
        t.fruit.scale.setScalar(t.h===want&&!picked?1.35:1)});
      let on=-1;ladders.forEach((l,i)=>{if(near(hw,l.x,l.z,2))on=i});
      if(on>=0&&on!==last){level=on===0?Math.min(3,level+1):Math.max(0,level-1);
        events.push({type:'judge',label:'LADDER LEVEL '+level})}
      last=on;
      const tree=trees.find(t=>near(hw,t.x,-3.4,2.1));
      if(tree&&!picked){
        if(tree.h===want&&level===want){picked=true;
          events.push({type:'judge',label:'PICKED AT HEIGHT '+want+' - DESCEND TO CRATE'})}
        else if(tree.h===want)events.push({type:'judge',label:'WRONG HEIGHT - LADDER LEVEL '+want})}
      if(picked&&level===0&&near(hw,0,7,2.4)&&st.cool<info.t){
        st.cool=info.t+8;picked=false;want=want%3+1;
        award(st,events,3,'CRATE BANKED, NEXT HEIGHT '+want)}};
    return st}
  function buildGeargap(){
    const st=modernBase('geargap','Millwheel Gear Gap','Enter only when the tooth gap aligns');
    const gear=new THREE.Group();gear.position.set(0,4.6,-7);group.add(gear);
    add(torus(3.1,0.55,0x8d6e63),0,0,0,gear);
    for(let i=0;i<9;i++){if(i===0)continue;const a=i/9*Math.PI*2;
      add(box(1.1,1.5,0.9,0xb08968),Math.cos(a)*3.6,Math.sin(a)*3.6,0,gear)}
    add(cyl(0.5,0.5,2.4,0x546e7a),0,4.6,-7);
    ringAt(0,-2.8,2.5,0xffd166);
    add(box(13,0.5,3,0x1565c0),0,0.25,6.8);
    let passes=0,lastIn=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      gear.rotation.z=info.t*0.7;
      const phase=((info.t*0.7)%(Math.PI*2))/(Math.PI*2);
      const open=phase<0.14||phase>0.93;
      const inside=near(hw,0,-2.8,2.5);
      if(inside&&!lastIn){
        if(open){passes++;events.push({type:'judge',label:'THROUGH THE GAP '+passes+'/3'});
          if(passes>=3&&st.cool<info.t){st.cool=info.t+8;passes=0;
            award(st,events,3,'MILLWHEEL MASTERED')}}
        else events.push({type:'judge',label:'TOOTH THERE - WAIT FOR THE GAP'})}
      lastIn=inside};
    return st}
  function buildBallast(){
    const st=modernBase('ballast','Balloon Ballast Band','Hold altitude inside the glowing band');
    const balloon=new THREE.Group();group.add(balloon);
    add(sph(2.5,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.35}),0,3.4,0,balloon);
    add(box(1.7,1.3,1.7,0xb08968),0,0.4,0,balloon);
    balloon.position.set(0,2.6,-7);
    const band=ringAt(0,0.5,3.1,0x69f0ae);
    const pads=[[-6.5,5,'ballast'],[6.5,5,'vent']].map(([x,z,kind])=>{
      add(box(2,1.5,2,kind==='ballast'?0x546e7a:0x4fc3f7),x,0.75,z);
      ringAt(x,z,2.1,kind==='ballast'?0xffd166:0x4fc3f7);return{x,z,kind}});
    let alt=0.5,held=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      alt=clamp(alt+Math.sin(info.t*0.6)*info.dt*0.16,0,1);
      balloon.position.y=1.4+alt*4.4;
      balloon.position.x=Math.sin(info.t*0.4)*3.4;
      const target=0.5+Math.sin(info.t*0.23)*0.28;
      band.position.y=0.45;band.scale.setScalar(0.8+target*0.5);
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,p.z,2.1))on=i});
      if(on>=0&&on!==last){alt=clamp(alt+(pads[on].kind==='ballast'?0.22:-0.22),0,1);
        events.push({type:'judge',label:pads[on].kind==='ballast'?'BALLAST DROPPED - RISING':'VENTED - SINKING'})}
      last=on;
      const inBand=Math.abs(alt-target)<0.16&&near(hw,0,0.5,3.4);
      held=inBand?held+info.dt:Math.max(0,held-info.dt*1.5);
      if(held>2.6&&st.cool<info.t){st.cool=info.t+8;held=0;
        award(st,events,3,'ALTITUDE HELD IN BAND')}};
    return st}

  // ----- night swarm 2026-12-27: six more new mechanics, no variants -----
  function buildAbacus(){
    const st=modernBase('abacus','Abacus Bead Columns','Set hundreds, tens, ones, then confirm');
    add(box(13,0.7,0.7,0x6d4c41),0,7.4,-7);add(box(13,0.7,0.7,0x6d4c41),0,0.7,-7);
    const cols=[-4.4,0,4.4].map((x,i)=>{
      add(cyl(0.14,0.14,6.6,0xb0bec5),x,4,-7);
      const beads=[];for(let b=0;b<5;b++)beads.push(add(sph(0.72,[0xef5350,0xffd166,0x4fc3f7][i],{emissive:0x333333,emissiveIntensity:0.4}),x,1.4+b*1.25,-7));
      ringAt(x,2.5,2,0xffd166);return{x,beads}});
    ringAt(0,7,2.4,0x69f0ae);
    let digits=[0,0,0],targets=[2,4,7],round=0,last=-1,lastRing=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      cols.forEach((c,i)=>c.beads.forEach((b,j)=>{b.position.y=1.4+j*1.25+(j<digits[i]%5?0.55:0);
        b.material.emissiveIntensity=j<digits[i]%5?1.4:0.3}));
      let on=-1;cols.forEach((c,i)=>{if(near(hw,c.x,2.5,2))on=i});
      if(on>=0&&on!==last){digits[on]=(digits[on]+1)%10;
        events.push({type:'judge',label:'ABACUS '+digits.join('')+' OF '+targets.join('')})}
      last=on;
      const ring=near(hw,0,7,2.4);
      if(ring&&!lastRing){
        if(digits.join('')===targets.join('')&&st.cool<info.t){st.cool=info.t+8;round++;
          targets=[[2,4,7],[5,0,3],[1,8,6],[9,2,5]][round%4];digits=[0,0,0];
          award(st,events,3,'NUMBER SET EXACT, NEXT '+targets.join(''))}
        else events.push({type:'judge',label:'NOT '+targets.join('')+' YET - KEEP SLIDING'})}
      lastRing=ring};
    return st}
  function buildSemaphore(){
    const st=modernBase('semaphore','Semaphore Flag Code','Match both arms to the ghost signal');
    add(cyl(0.35,0.5,7,0x546e7a),0,3.5,-7.6);add(sph(0.9,0xffccbc),0,6.4,-7.6);
    const mkArm=(side,color)=>{const g=new THREE.Group();g.position.set(side*0.8,5.6,-7.4);group.add(g);
      add(box(0.28,3.4,0.28,0x8d6e63),0,1.7,0,g);
      add(box(1.5,1,0.14,color,{emissive:color,emissiveIntensity:0.55}),0.75,3.1,0,g);return g};
    const ghostL=mkArm(-1,0xffffff),ghostR=mkArm(1,0xffffff);
    ghostL.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=0.45}});
    ghostR.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=0.45}});
    const armL=mkArm(-1,0xef5350),armR=mkArm(1,0xffd166);
    armL.position.z=-5.6;armR.position.z=-5.6;
    const pads=[[-6.5,3],[6.5,3]].map(([x,z])=>{ringAt(x,z,2.1,0xff80ab);return{x,z}});
    ringAt(0,7,2.4,0x69f0ae);
    let pos=[0,0],want=[2,5],round=0,last=-1,lastRing=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      armL.rotation.z=pos[0]*Math.PI/4;armR.rotation.z=-pos[1]*Math.PI/4;
      ghostL.rotation.z=want[0]*Math.PI/4;ghostR.rotation.z=-want[1]*Math.PI/4;
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,p.z,2.1))on=i});
      if(on>=0&&on!==last){pos[on]=(pos[on]+1)%8;
        events.push({type:'judge',label:(on?'RIGHT':'LEFT')+' ARM STEP '+pos[on]+'/8'})}
      last=on;
      const ring=near(hw,0,7,2.4);
      if(ring&&!lastRing){
        if(pos[0]===want[0]&&pos[1]===want[1]&&st.cool<info.t){st.cool=info.t+8;round++;
          want=[[2,5],[6,1],[3,7],[0,4]][round%4];pos=[0,0];
          award(st,events,3,'SIGNAL SPELLED TRUE')}
        else events.push({type:'judge',label:'FLAGS DO NOT MATCH THE GHOST'})}
      lastRing=ring};
    return st}
  function buildFallow(){
    const st=modernBase('fallow','Fallow Field Rotation','Harvest rested fields, never tired soil');
    add(box(3,2.6,3,0xb71c1c),0,1.3,-8);add(cone(2.6,1.8,0x6d4c41),0,3.5,-8);
    const fields=[[-6.5,-2],[6.5,-2],[-6.5,5],[6.5,5]].map(([x,z])=>{
      const soil=add(box(5,0.5,4.6,0x8bc34a),x,0.25,z);
      const crop=add(cone(1.3,2.6,0xffd166,{emissive:0x8a6d00,emissiveIntensity:0.5}),x,1.7,z);
      ringAt(x,z,2.3,0x69f0ae);return{x,z,soil,crop,rest:0}});
    let streak=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      fields.forEach(f=>{f.soil.material.color.setHex(f.rest>0?0x6d4c41:0x8bc34a);
        f.crop.visible=f.rest===0});
      let on=-1;fields.forEach((f,i)=>{if(near(hw,f.x,f.z,2.3))on=i});
      if(on>=0&&on!==last){
        if(fields[on].rest>0){streak=0;fields.forEach(f=>f.rest=0);
          events.push({type:'judge',label:'TIRED SOIL - STREAK SPOILED, ALL RESTED'})}
        else{fields.forEach(f=>{if(f.rest>0)f.rest--});
          fields[on].rest=2;streak++;
          events.push({type:'judge',label:'RESTED HARVEST '+streak+'/3'});
          if(streak>=3&&st.cool<info.t){st.cool=info.t+8;streak=0;
            fields.forEach(f=>f.rest=0);award(st,events,3,'ROTATION KEPT THE SOIL ALIVE')}}}
      last=on};
    return st}
  function buildTrebuchet(){
    const st=modernBase('trebuchet','Trebuchet Release Arc','Release at the right swing phase');
    add(box(1,5,1,0x6d4c41),-6,2.5,-4);add(box(1,5,1,0x6d4c41),-6,2.5,1);
    add(cyl(0.3,0.3,6,0x8d6e63),-6,5,-1.5);
    const arm=new THREE.Group();arm.position.set(-6,5,-1.5);group.add(arm);
    add(box(0.45,7.6,0.45,0xb08968),0,2.2,0,arm);
    add(box(1.8,1.4,1.8,0x546e7a),0,-2.2,0,arm);
    const stone=add(sph(0.8,0x90a4ae),-6,8,-1.5);
    add(box(4,6,4,0x78909c),7.6,3,-7.6);add(box(4.6,1,4.6,0x546e7a),7.6,6.4,-7.6);
    ringAt(5.5,4.5,2.5,0xef5350);ringAt(-6,5.5,2.2,0xffd166);
    let hits=0,lastPad=false,flight=-9,landX=0,landZ=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const phase=Math.sin(info.t*1.15);
      arm.rotation.x=phase*0.95;
      const ft=info.t-flight;
      if(ft<1.4){const k=ft/1.4;
        stone.position.set(-6+(landX+6)*k,8+Math.sin(k*Math.PI)*4.5-7.2*k*k,-1.5+(landZ+1.5)*k)}
      else stone.position.set(-6,8.6+phase*0.8,-1.5);
      const pad=near(hw,-6,5.5,2.2);
      if(pad&&!lastPad&&ft>=1.4){
        flight=info.t;landX=5.5+(phase-0.15)*9;landZ=4.5;
        const good=Math.abs(phase-0.15)<0.28;
        events.push({type:'judge',label:good?'STONE FLYING TRUE':'STONE FLYING '+(phase<0.15?'SHORT':'LONG')});
        if(good){hits++;
          if(hits>=2&&st.cool<info.t){st.cool=info.t+8;hits=0;
            award(st,events,3,'TWO STONES IN THE RING')}}
        else hits=0}
      lastPad=pad};
    return st}
  function buildDyemix(){
    const st=modernBase('dyemix','Dye Vat Recipe','Dip in the recipe order, wrong vat muddies');
    const vats=[[-6.5,0xef5350,'RED'],[0,0xffd166,'YELLOW'],[6.5,0x42a5f5,'BLUE']].map(([x,color,name])=>{
      add(cyl(1.9,1.5,2.2,0x6d4c41),x,1.1,-5);
      add(cyl(1.65,1.65,0.35,color,{emissive:color,emissiveIntensity:0.65}),x,2.3,-5);
      ringAt(x,-1.6,2.1,color);return{x,z:-1.6,name,color}});
    const cloth=add(box(3.2,2.4,0.22,0xffffff),0,3.4,5.4);
    add(cyl(0.12,0.12,7,0x8d6e63),0,4.8,5.4);
    ringAt(0,5.4,2.5,0x69f0ae);
    let recipe=[0,2,0],step=0,round=0,last=-1,done=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      cloth.rotation.y=Math.sin(info.t*1.6)*0.25;
      let on=-1;vats.forEach((v,i)=>{if(near(hw,v.x,v.z,2.1))on=i});
      if(on>=0&&on!==last&&!done){
        if(on===recipe[step]){step++;cloth.material.color.setHex(vats[on].color);
          events.push({type:'judge',label:'DIP '+step+'/'+recipe.length+' '+vats[on].name});
          if(step===recipe.length){done=true;
            events.push({type:'judge',label:'RECIPE DONE - TO THE DRYING RING'})}}
        else{step=0;cloth.material.color.setHex(0x8d6e63);
          events.push({type:'judge',label:'WRONG VAT - CLOTH MUDDIED, START OVER'})}}
      last=on;
      if(done&&near(hw,0,5.4,2.5)&&st.cool<info.t){st.cool=info.t+8;done=false;step=0;round++;
        recipe=[[0,2,0],[1,0,2],[2,1,1],[0,1,2]][round%4];
        cloth.material.color.setHex(0xffffff);
        award(st,events,3,'CLOTH DYED TRUE, NEXT RECIPE')}};
    return st}
  function buildLoom(){
    const st=modernBase('loom','Loom Warp Pattern','Toggle threads over and under, throw the shuttle');
    add(box(13,0.8,0.8,0x6d4c41),0,6.6,-6.4);add(box(13,0.8,0.8,0x6d4c41),0,0.8,-6.4);
    const threads=[-4.8,-1.6,1.6,4.8].map((x,i)=>{
      const thread=add(cyl(0.16,0.16,5.6,0xfff3e0),x,3.7,-6.4);
      const ghost=add(sph(0.55,0xba68c8,{emissive:0x7b1fa2,emissiveIntensity:1.2}),x,7.8,-6.4);
      ringAt(x,1.5,1.9,0xff80ab);return{x,thread,ghost}});
    const shuttle=add(box(2.6,0.55,0.8,0xffd166,{emissive:0x8a6d00,emissiveIntensity:0.6}),0,1.2,6);
    ringAt(0,6,2.5,0x69f0ae);
    let row=[0,0,0,0],want=[1,0,1,0],round=0,last=-1,lastRing=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      threads.forEach((t,i)=>{t.thread.position.z=row[i]?-5.7:-7.1;
        t.thread.material.color.setHex(row[i]?0xffd166:0xfff3e0);
        t.ghost.position.z=want[i]?-5.7:-7.1;
        t.ghost.material.emissiveIntensity=row[i]===want[i]?1.8:0.5});
      shuttle.position.x=Math.sin(info.t*1.4)*3.4;
      let on=-1;threads.forEach((t,i)=>{if(near(hw,t.x,1.5,1.9))on=i});
      if(on>=0&&on!==last){row[on]=row[on]?0:1;
        events.push({type:'judge',label:'THREAD '+(on+1)+' '+(row[on]?'OVER':'UNDER')+' - ROW '+row.join('')})}
      last=on;
      const ring=near(hw,0,6,2.5);
      if(ring&&!lastRing){
        if(row.join('')===want.join('')&&st.cool<info.t){st.cool=info.t+8;round++;
          want=[[1,0,1,0],[0,1,1,0],[1,1,0,1],[0,0,1,1]][round%4];row=[0,0,0,0];
          award(st,events,3,'ROW WOVEN TRUE')}
        else events.push({type:'judge',label:'ROW '+row.join('')+' IS NOT THE PATTERN'})}
      lastRing=ring};
    return st}

  // ----- night swarm 2026-12-27 later: six more new mechanics -----
  function buildFerryhaul(){
    const st=modernBase('ferryhaul','Ferry Cable Haul','Haul gently, dock slow or bounce off the bank');
    add(box(19,0.35,7,0x1565c0,{emissive:0x0d47a1,emissiveIntensity:0.5}),0,0.2,-3);
    add(box(2.6,1.4,8,0x8d6e63),-8.6,0.7,-3);add(box(2.6,1.4,8,0x8d6e63),8.6,0.7,-3);
    add(cyl(0.09,0.09,17,0xcfd8dc),0,3.1,-3).rotation.z=Math.PI/2;
    const ferry=new THREE.Group();group.add(ferry);
    add(box(3.6,0.6,3,0xb08968),0,0.7,0,ferry);
    add(box(2.2,1.5,2,0xef5350),0,1.7,0,ferry);
    add(cone(1.9,1,0x6d4c41),0,3,0,ferry);
    const pads=[[-7,5.5,-1],[7,5.5,1]].map(([x,z,dir])=>{
      add(cyl(0.5,0.5,2.4,0x546e7a),x,1.2,z);ringAt(x,z,2.1,0xffd166);return{x,z,dir}});
    ringAt(-7.4,-3,2.2,0x69f0ae);ringAt(7.4,-3,2.2,0x69f0ae);
    let p=-0.9,v=0,target=1,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      v+=Math.sin(info.t*0.7)*0.12*info.dt;
      v*=Math.max(0,1-0.55*info.dt);p+=v*info.dt;
      ferry.position.set(p*7.4,Math.sin(info.t*2.2)*0.12,-3+Math.sin(info.t*0.9)*0.7);
      ferry.rotation.z=clamp(-v*0.25,-0.4,0.4);
      let on=-1;pads.forEach((pd,i)=>{if(near(hw,pd.x,pd.z,2.1))on=i});
      if(on>=0&&on!==last){v+=pads[on].dir*0.5;
        events.push({type:'judge',label:'HAUL '+(pads[on].dir>0?'RIGHT':'LEFT')+' - SPEED '+Math.abs(v).toFixed(2)})}
      last=on;
      if(p>=0.98||p<=-0.98){const side=p>0?1:-1;
        if(side===target&&Math.abs(v)<0.42&&st.cool<info.t){st.cool=info.t+8;
          target=-target;v=0;p=side*0.94;
          award(st,events,3,'DOCKED GENTLE - HAUL HER BACK')}
        else if(Math.abs(v)>=0.42){v=-v*0.55;p=side*0.96;
          events.push({type:'judge',label:'TOO FAST - FERRY BOUNCED OFF THE BANK'})}
        else{v=0;p=side*0.96}}};
    return st}
  function buildCurlingsweep(){
    const st=modernBase('curlingsweep','Curling Sweep Line','Sweep alternating sides, brake, stop in the house');
    add(box(7,0.3,19,0xe1f5fe,{emissive:0x81d4fa,emissiveIntensity:0.35}),0,0.15,-0.5);
    ringAt(0,-6.5,3.2,0x42a5f5);ringAt(0,-6.5,1.9,0xffffff);ringAt(0,-6.5,0.9,0xef5350);
    const stone=new THREE.Group();group.add(stone);
    add(cyl(1,1,0.7,0x90a4ae),0,0.55,0,stone);
    add(cyl(0.18,0.18,0.9,0xef5350),0,1.3,0,stone);
    const pads=[[-5.5,0,'sweep'],[5.5,0,'sweep'],[0,7.5,'brake']].map(([x,z,kind])=>{
      ringAt(x,z,2,kind==='brake'?0xef5350:0xffd166);return{x,z,kind}});
    ringAt(0,4.2,2.1,0x69f0ae);
    let sliding=false,sx=0,sz=4.2,vz=0,vx=0,friction=1.05,lastSweep=-1,last=-1,throws=0,armed=true;
    const reset=()=>{sliding=false;sx=0;sz=4.2;vx=0;vz=0;friction=1.05;lastSweep=-1};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      stone.position.set(sx,0,sz);
      let on=-1;pads.forEach((pd,i)=>{if(near(hw,pd.x,pd.z,2))on=i});
      const inLaunch=near(hw,0,4.2,2.1);
      if(!inLaunch)armed=true;
      if(!sliding&&inLaunch&&armed){sliding=true;armed=false;throws++;
        vz=-[4.6,5.4,4.9,5.7][throws%4];vx=0;friction=1.05;lastSweep=-1;
        events.push({type:'judge',label:'STONE AWAY - SWEEP OR BRAKE'})}
      if(sliding&&on>=0&&on!==last){
        if(pads[on].kind==='sweep'){
          if(on===lastSweep)events.push({type:'judge',label:'SAME SIDE - ALTERNATE THE SWEEP'});
          else{lastSweep=on;friction=Math.max(0.42,friction*0.8);
            events.push({type:'judge',label:'SWEPT - ICE POLISHED, STONE RUNS LONG'})}}
        else{friction=Math.min(2.4,friction*1.55);
          events.push({type:'judge',label:'BRAKE - ICE ROUGHENED, STONE DIES'})}}
      last=on;
      if(sliding){vx+=0.14*info.dt;sx+=vx*info.dt;sz+=vz*info.dt;
        vz+=friction*info.dt;
        if(vz>=0||sz<-9.6){const d=Math.hypot(sx,sz+6.5);
          if(d<1.6&&st.cool<info.t){st.cool=info.t+8;award(st,events,3,'STONE IN THE BUTTON')}
          else if(d<3.2&&st.cool<info.t){st.cool=info.t+8;award(st,events,2,'STONE IN THE HOUSE')}
          else events.push({type:'judge',label:sz<-9.6?'THROUGH THE HOUSE - TOO MUCH ICE':'SHORT OF THE HOUSE'});
          reset()}}};
    return st}
  function buildOrrery(){
    const st=modernBase('orrery','Orrery Conjunction','Nudge each planet, align all three, confirm');
    add(cyl(0.35,0.6,5.4,0x8d6e63),0,2.7,-2);
    add(sph(1.3,0xffd166,{emissive:0xff8f00,emissiveIntensity:1}),0,5.6,-2);
    const ghost=add(box(0.35,0.35,13.6,0xba68c8,{emissive:0x7b1fa2,emissiveIntensity:1.1}),0,5.6,-2);
    const planets=[[2.6,0x4fc3f7,0.55],[4.6,0xef5350,-0.34],[6.6,0x69f0ae,0.21]].map(([r,color,speed],i)=>{
      const ring=add(torus(r,0.06,0xb0bec5),0,5.6,-2);ring.rotation.x=Math.PI/2;
      const ball=add(sph(0.62-i*0.08,color,{emissive:color,emissiveIntensity:0.7}),r,5.6,-2);
      const x=[-6.5,0,6.5][i];ringAt(x,5.5,2,color);
      return{r,speed,ball,x,angle:i*2.1}});
    ringAt(0,8.2,2.1,0x69f0ae);
    let target=0,last=-1,lastRing=false,round=0;
    const diff=a=>{let d=(a-target)%(Math.PI*2);
      if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return Math.abs(d)};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      ghost.rotation.y=target;
      planets.forEach(pl=>{pl.angle+=pl.speed*info.dt;
        pl.ball.position.set(Math.sin(pl.angle)*pl.r,5.6,-2-Math.cos(pl.angle)*pl.r);
        pl.ball.material.emissiveIntensity=diff(pl.angle)<0.35?1.8:0.6});
      let on=-1;planets.forEach((pl,i)=>{if(near(hw,pl.x,5.5,2))on=i});
      if(on>=0&&on!==last){planets[on].angle+=Math.PI/6;
        events.push({type:'judge',label:'PLANET '+(on+1)+' NUDGED ONE NOTCH'})}
      last=on;
      const ring=near(hw,0,8.2,2.1);
      if(ring&&!lastRing){
        if(planets.every(pl=>diff(pl.angle)<0.35)&&st.cool<info.t){
          st.cool=info.t+8;round++;target=[0,1.7,3.4,5.1][round%4];
          award(st,events,3,'CONJUNCTION - THREE WORLDS, ONE LINE')}
        else events.push({type:'judge',label:'NOT ALIGNED - THE GEARS KEEP TURNING'})}
      lastRing=ring};
    return st}
  function buildSourdoughfold(){
    const st=modernBase('sourdoughfold','Sourdough Proof Fold','Fold in the ripe window, early or late ruins it');
    add(cyl(3.1,2.4,1.6,0xb08968),0,0.8,-4);
    const dough=add(sph(2.2,0xffe0b2,{emissive:0x8a6d00,emissiveIntensity:0.3}),0,2.2,-4);
    add(box(5.4,0.5,1.2,0x6d4c41),0,0.4,2.6);
    const ripe=add(box(1.6,0.7,1.3,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:0.9}),0,0.55,2.6);
    const needle=add(box(0.28,1.1,1.4,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.8}),-2.6,0.7,2.6);
    ringAt(0,6,2.5,0xffd166);
    let proof=0,folds=0,lastFold=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      proof+=info.dt/(15-folds*2.5);
      const s=0.75+proof*0.55+folds*0.12;
      dough.scale.set(s,s*0.82,s);
      dough.position.y=1.7+proof*0.8;
      needle.position.x=-2.6+clamp(proof,0,1)*5.2;
      ripe.material.emissiveIntensity=proof>=0.55&&proof<=0.85?1.8:0.5;
      if(proof>1){proof=0;folds=0;
        events.push({type:'judge',label:'OVERPROOFED - THE DOUGH COLLAPSED'})}
      const fold=near(hw,0,6,2.5);
      if(fold&&!lastFold){
        if(proof>=0.55&&proof<=0.85){folds++;proof=0;
          events.push({type:'judge',label:'RIPE FOLD '+folds+'/3'});
          if(folds>=3&&st.cool<info.t){st.cool=info.t+8;folds=0;
            award(st,events,3,'LOAF BAKED - CRUST SINGS')}}
        else if(proof<0.55){proof=0;
          events.push({type:'judge',label:'TOO EARLY - AIR KNOCKED OUT, PROOF RESTARTS'})}
        else{proof=0;folds=0;
          events.push({type:'judge',label:'TOO LATE - SLACK AND SOUR, START OVER'})}}
      lastFold=fold};
    return st}
  function buildAccordion(){
    const st=modernBase('accordion','Accordion Bellows Chord','Pump air, then play the chord in order');
    const bellows=add(box(4.6,3,2.6,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.35}),0,3,-5);
    add(box(1.4,3.6,3,0x6d4c41),-3.4,3,-5);add(box(1.4,3.6,3,0x6d4c41),3.4,3,-5);
    const airBar=add(box(5,0.55,0.8,0x4fc3f7,{emissive:0x0277bd,emissiveIntensity:0.9}),0,5.6,-5);
    const pumps=[[-7,1],[7,1]].map(([x,z])=>{ringAt(x,z,2,0xffd166);return{x,z}});
    const keys=[[-4.4,0xef5350,'DO'],[0,0xffd166,'MI'],[4.4,0x69f0ae,'SOL']].map(([x,color,name])=>{
      add(box(2,1.1,2,color,{emissive:color,emissiveIntensity:0.5}),x,0.55,6);
      ringAt(x,6,1.9,color);
      const s=textSprite(name,'#ffffff',1.5);s.position.set(x,2,6);group.add(s);
      return{x,z:6,name,color}});
    let air=0.5,chord=[0,1,2],step=0,round=0,lastPump=-1,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      air=clamp(air-info.dt*0.045,0,1);
      bellows.scale.x=0.55+air*0.9;
      airBar.scale.x=Math.max(0.05,air);
      airBar.material.emissiveIntensity=air>0.25?1.1:0.25;
      let on=-1;pumps.forEach((pd,i)=>{if(near(hw,pd.x,pd.z,2))on=i});
      if(on>=0&&on!==lastPump){
        air=clamp(air+0.3,0,1);
        events.push({type:'judge',label:'BELLOWS PUMPED - AIR '+Math.round(air*100)+'%'})}
      if(on>=0)lastPump=on;
      let key=-1;keys.forEach((k,i)=>{if(near(hw,k.x,k.z,1.9))key=i});
      if(key>=0&&key!==last){
        if(air<=0.25)events.push({type:'judge',label:'NO AIR - THE KEY WHEEZES SILENT'});
        else if(key===chord[step]){air-=0.18;step++;
          events.push({type:'judge',label:keys[key].name+' SOUNDS - NOTE '+step+'/3'});
          if(step>=3&&st.cool<info.t){st.cool=info.t+8;step=0;round++;
            chord=[[0,1,2],[2,1,0],[1,2,1],[0,2,1]][round%4];
            award(st,events,3,'CHORD TRUE - NEXT '+chord.map(i=>keys[i].name).join(' '))}}
        else{step=0;air-=0.1;
          events.push({type:'judge',label:'WRONG KEY - CHORD RESTARTS'})}}
      last=key};
    return st}
  function buildTuganchor(){
    const st=modernBase('tuganchor','Tug Anchor Brace','Brace only during the deer lunge');
    add(box(19,0.3,3.4,0x8d6e63),0,0.15,-3);
    const deer=new THREE.Group();group.add(deer);
    add(box(2.6,1.8,1.5,0x9a6a3b),0,1.8,0,deer);
    add(sph(0.75,0x9a6a3b),-1.7,2.9,0,deer);
    add(cone(0.14,1.6,0x6b4423),-2,4.1,0.4,deer);
    add(cone(0.14,1.6,0x6b4423),-2,4.1,-0.4,deer);
    add(cyl(0.22,0.22,1.9,0x795548),-0.9,0.95,0.5,deer);
    add(cyl(0.22,0.22,1.9,0x795548),0.9,0.95,-0.5,deer);
    deer.position.set(7.6,0,-3);
    const rope=add(box(15,0.22,0.22,0xffe0b2),0,1.6,-3);
    const marker=add(sph(0.85,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.9}),0,1.6,-3);
    ringAt(-6,4.5,2.7,0x69f0ae);
    add(cyl(0.4,0.7,2.6,0x546e7a),-6,1.3,4.5);
    let pos=0,lastPhase='';
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const cycle=info.t%4.6;
      const phase=cycle<2.4?'calm':cycle<3.2?'telegraph':'surge';
      deer.rotation.z=phase==='telegraph'?0.22:phase==='surge'?-0.3:Math.sin(info.t*2)*0.05;
      deer.position.x=7.6+(phase==='surge'?Math.sin(info.t*14)*0.25:0);
      const braced=near(hw,-6,4.5,2.7);
      if(phase!==lastPhase){
        if(phase==='telegraph')events.push({type:'judge',label:'DEER PAWS THE GROUND - GET TO THE ANCHOR'});
        if(phase==='surge')events.push({type:'judge',label:braced?'LUNGE - YOU HOLD THE ANCHOR':'LUNGE - NOBODY BRACING'});
        lastPhase=phase}
      if(phase==='surge')pos+=info.dt*(braced?0.34:-0.3);
      marker.position.x=pos*6.4;
      rope.scale.x=1-Math.abs(pos)*0.12;
      marker.material.emissiveIntensity=phase==='surge'?1.8:0.8;
      if(pos>=1&&st.cool<info.t){st.cool=info.t+8;pos=0;
        award(st,events,3,'ROPE PULLED HOME - DEER SITS DOWN')}
      else if(pos<=-1){pos=0;
        events.push({type:'judge',label:'DRAGGED ACROSS - ROPE RESETS'})}};
    return st}

  // ----- night swarm 2026-12-27 08:54: six more new mechanics -----
  function buildTriangulate(){
    const st=modernBase('triangulate','Cartographer Triangulation','Take three bearings, stand on the crossing');
    add(box(19,0.3,19,0xd7ccc8,{emissive:0x8d6e63,emissiveIntensity:0.25}),0,0.15,0);
    const towers=[[-7.5,-7.5],[7.5,-7.5],[0,8]].map(([x,z],i)=>{
      add(cyl(0.5,0.9,4.4,0x6d4c41),x,2.2,z);
      add(cone(1.2,1.4,0xef5350),x,5.1,z);
      ringAt(x,z,2.1,0xffd166);
      const beam=add(box(0.22,0.22,1,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:1.2}),x,3.4,z);
      beam.visible=false;
      return{x,z,beam,taken:false}});
    const spots=[[3.5,-1.5],[-4,2.5],[1.5,4.5],[-2.5,-4],[5,3]];
    let round=0,last=-1;
    const flagRing=ringAt(0,0,2.2,0x69f0ae);flagRing.visible=false;
    const flag=add(cone(0.7,1.8,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.9}),0,1.4,0);
    flag.visible=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const spot=spots[round%spots.length];
      let on=-1;towers.forEach((tw,i)=>{if(near(hw,tw.x,tw.z,2.1))on=i});
      if(on>=0&&on!==last&&!towers[on].taken){const tw=towers[on];tw.taken=true;
        const dx=spot[0]-tw.x,dz=spot[1]-tw.z,len=Math.hypot(dx,dz)*1.7;
        tw.beam.visible=true;tw.beam.scale.z=len;
        tw.beam.position.set(tw.x+dx*0.85,3.4,tw.z+dz*0.85);
        tw.beam.rotation.y=Math.atan2(dx,dz);
        const got=towers.filter(t=>t.taken).length;
        events.push({type:'judge',label:'BEARING '+got+'/3 TAKEN'});
        if(got===3){flagRing.visible=true;flag.visible=true;
          flagRing.position.set(spot[0],0.45,spot[1]);
          flag.position.set(spot[0],1.4,spot[1]);
          events.push({type:'judge',label:'TRIANGULATED - PLANT THE FLAG'})}}
      last=on;
      if(towers.every(t=>t.taken)&&near(hw,spot[0],spot[1],2.2)&&st.cool<info.t){
        st.cool=info.t+8;round++;
        towers.forEach(t=>{t.taken=false;t.beam.visible=false});
        flagRing.visible=false;flag.visible=false;
        award(st,events,3,'POINT SURVEYED - FLAG PLANTED')}};
    return st}
  function buildPintumbler(){
    const st=modernBase('pintumbler','Locksmith Pin Tumbler','Lift the binding pin exactly to the shear line');
    add(box(17,5.5,1.6,0xb08968,{emissive:0x6d4c41,emissiveIntensity:0.4}),0,3.2,-5);
    add(box(17,0.35,0.35,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:1}),0,4.4,-4.1);
    const pins=[-6,-2,2,6].map((x,i)=>{
      const pin=add(cyl(0.55,0.55,2.6,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.6}),x,2.2,-4.1);
      add(sph(0.62,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.5}),x,5.9,-4.1);
      ringAt(x,4.5,1.9,0xffd166);
      const s=textSprite(String(i+1),'#ffffff',1.4);s.position.set(x,1.8,4.5);group.add(s);
      return{x,pin,h:0}});
    let targets=[2,1,3,2],order=[0,2,1,3],step=0,round=0,last=-1;
    const reset=()=>{pins.forEach(p=>p.h=0);step=0};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const binding=order[step];
      pins.forEach((p,i)=>{p.pin.position.y=1.6+p.h*0.85;
        p.pin.material.emissiveIntensity=i===binding?1.7:0.45});
      let on=-1;pins.forEach((p,i)=>{if(near(hw,p.x,4.5,1.9))on=i});
      if(on>=0&&on!==last){
        if(on!==binding)events.push({type:'judge',label:'PIN '+(on+1)+' IS NOT BINDING - PIN '+(binding+1)+' GLOWS'});
        else{const p=pins[on];p.h++;
          if(p.h>targets[on]){p.h=0;
            events.push({type:'judge',label:'OVERSET - PIN '+(on+1)+' DROPS TO ZERO'})}
          else if(p.h===targets[on]){step++;
            events.push({type:'judge',label:'PIN '+(on+1)+' SETS AT THE SHEAR LINE - CLICK'});
            if(step>=4&&st.cool<info.t){st.cool=info.t+8;round++;
              targets=[[2,1,3,2],[1,3,2,1],[3,2,1,2],[2,3,1,3]][round%4];
              order=[[0,2,1,3],[3,1,2,0],[1,3,0,2],[2,0,3,1]][round%4];
              reset();award(st,events,3,'BOLT THROWN - LOCK OPEN')}}
          else events.push({type:'judge',label:'PIN '+(on+1)+' LIFTED '+p.h+' - FEEL FOR THE CLICK'})}}
      last=on};
    return st}
  function buildTypewriter(){
    const st=modernBase('typewriter','Typewriter Carriage','Type the word, throw the carriage return');
    add(box(15,1.4,4.5,0x37474f),0,0.7,-5);
    const sheet=add(box(6.5,5,0.25,0xfff8e1,{emissive:0x8a6d00,emissiveIntensity:0.35}),0,4.6,-6.4);
    sheet.rotation.x=-0.18;
    const carriage=add(box(9,0.8,1.1,0x90a4ae),-2.4,2.1,-5);
    ringAt(7.6,1.5,2,0x69f0ae);
    add(cyl(0.22,0.22,3.4,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:0.8}),7.6,1.7,1.5);
    const s=textSprite('RETURN','#ffffff',1.6);s.position.set(7.6,3.9,1.5);group.add(s);
    const keys=[[-5.4,'P',0xef5350],[-1.8,'A',0xffd166],[1.8,'W',0x69f0ae],[5.4,'O',0x4fc3f7]].map(([x,name,color],i)=>{
      add(cyl(1,1,0.7,color,{emissive:color,emissiveIntensity:0.55}),x,0.5,5.5);
      ringAt(x,5.5,1.9,color);
      const t=textSprite(name,'#ffffff',1.7);t.position.set(x,2,5.5);group.add(t);
      return{x,z:5.5,name}});
    const words=[[0,1,2],[3,3,3],[2,1,0],[0,3,2,1]];
    let round=0,step=0,jammed=false,last=-1,lastRet=false;
    const word=()=>words[round%words.length];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      carriage.position.x=-2.4+step*1.6;
      sheet.material.emissiveIntensity=jammed?0.05:step>=word().length?1.2:0.4;
      let key=-1;keys.forEach((k,i)=>{if(near(hw,k.x,k.z,1.9))key=i});
      if(key>=0&&key!==last){
        if(jammed)events.push({type:'judge',label:'TYPEBARS JAMMED - THROW THE RETURN LEVER'});
        else if(step>=word().length)events.push({type:'judge',label:'BELL - LINE FULL, THROW THE RETURN'});
        else if(key===word()[step]){step++;
          events.push({type:'judge',label:keys[key].name+' CLACKS - CARRIAGE STEPS '+step+'/'+word().length})}
        else{jammed=true;
          events.push({type:'judge',label:'WRONG KEY - TYPEBARS JAM'})}}
      last=key;
      const ret=near(hw,7.6,1.5,2);
      if(ret&&!lastRet){
        if(jammed){jammed=false;step=0;
          events.push({type:'judge',label:'LEVER FREES THE BARS - LINE LOST'})}
        else if(step>=word().length&&st.cool<info.t){st.cool=info.t+8;
          round++;step=0;
          award(st,events,3,'LINE BANKED - NEW SHEET, WORD '+word().map(i=>keys[i].name).join(''))}
        else events.push({type:'judge',label:'CARRIAGE RETURNS EMPTY - FINISH THE WORD'})}
      lastRet=ret};
    return st}
  function buildElevator(){
    const st=modernBase('elevator','Elevator Dispatch','Queue calls, the lift serves them in order');
    add(box(4.6,13,3.4,0x546e7a,{emissive:0x263238,emissiveIntensity:0.5}),-5.5,6.5,-4);
    const cab=add(box(3.4,2.2,2.6,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.8}),-5.5,1.4,-2.6);
    const floors=[0,1,2,3,4].map(i=>{
      const y=1.4+i*2.7;
      add(box(3.8,0.3,0.4,0xcfd8dc),-5.5,y-1.2,-2.4);
      const lamp=add(sph(0.42,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.25}),-2.6,y,-2.6);
      const x=-6.4+i*3.2;ringAt(x,5.5,1.8,0xffd166);
      const s=textSprite(String(i+1),'#ffffff',1.5);s.position.set(x,1.9,5.5);group.add(s);
      return{i,y,lamp,x}});
    let floor=0,queue=[],served=0,last=-1,wait=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;floors.forEach((f,i)=>{if(near(hw,f.x,5.5,1.8))on=i});
      if(on>=0&&on!==last){
        if(queue.includes(on))events.push({type:'judge',label:'FLOOR '+(on+1)+' ALREADY QUEUED'});
        else if(queue.length>=2)events.push({type:'judge',label:'CALL QUEUE FULL - TWO AT MOST'});
        else{queue.push(on);
          events.push({type:'judge',label:'CALL QUEUED - FLOOR '+(on+1)+' POSITION '+queue.length})}}
      last=on;
      floors.forEach(f=>f.lamp.material.emissiveIntensity=queue.includes(f.i)?1.9:0.25);
      if(queue.length&&wait<info.t){
        const target=queue[0];
        if(floor<target)floor=Math.min(target,floor+info.dt*0.55);
        else if(floor>target)floor=Math.max(target,floor-info.dt*0.55);
        if(Math.abs(floor-target)<0.02){floor=target;queue.shift();served++;
          wait=info.t+1.6;
          if(served>=2&&st.cool<info.t){st.cool=info.t+8;served=0;
            award(st,events,3,'TWO PASSENGERS DELIVERED - DOORS OPEN')}
          else events.push({type:'judge',label:'DOORS OPEN - FLOOR '+(target+1)+' SERVED'})}}
      cab.position.y=1.4+floor*2.7};
    return st}
  function buildDigbrush(){
    const st=modernBase('digbrush','Archaeology Brush Grid','Two strokes on artifact cells, never a third');
    add(box(15,0.5,15,0x8d6e63),0,0.25,-1);
    const patterns=[[0,2,4,6,8],[1,3,4,5,7],[0,1,4,7,8],[2,3,4,5,6]];
    let round=0;
    const cells=[];
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){
      const x=-4.6+c*4.6,z=-5.6+r*4.6,i=r*3+c;
      const tile=add(box(3.9,0.7,3.9,0xb08968,{emissive:0x6d4c41,emissiveIntensity:0.3}),x,0.6,z);
      cells.push({i,x,z,tile,strokes:0})}
    let inside=-1;
    const artifact=()=>patterns[round%patterns.length];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;cells.forEach(cell=>{if(near(hw,cell.x,cell.z,2.1))on=cell.i});
      if(on>=0&&on!==inside){const cell=cells[on];cell.strokes++;
        const isArt=artifact().includes(on);
        if(isArt&&cell.strokes>2){cells.forEach(c=>c.strokes=0);
          events.push({type:'judge',label:'CRACKED - THE PATTERN BURIES ITSELF AGAIN'})}
        else if(isArt&&cell.strokes===2)
          events.push({type:'judge',label:'ARTIFACT CELL REVEALED CLEAN'});
        else if(isArt)
          events.push({type:'judge',label:'SOMETHING GLOWS - ONE MORE GENTLE STROKE'});
        else events.push({type:'judge',label:'PLAIN SOIL - NOTHING HERE'});
        if(artifact().every(i=>cells[i].strokes===2)&&st.cool<info.t){
          st.cool=info.t+8;round++;cells.forEach(c=>c.strokes=0);
          award(st,events,3,'PAW PATTERN LIFTED WHOLE - NEXT DIG SITE')}}
      inside=on;
      cells.forEach(cell=>{const isArt=artifact().includes(cell.i);
        cell.tile.material.emissiveIntensity=isArt&&cell.strokes===1?1.5:
          isArt&&cell.strokes===2?2.2:cell.strokes>0?0.7:0.3;
        cell.tile.position.y=0.6-cell.strokes*0.18})};
    return st}
  function buildOrigami(){
    const st=modernBase('origami','Origami Fold Sequence','Each fold mirrors left and right');
    const sheet=add(box(11,0.3,11,0xfff8e1,{emissive:0x8a6d00,emissiveIntensity:0.4}),0,1.6,-2);
    const crane=add(cone(1.6,3.2,0xffffff,{emissive:0x90caf9,emissiveIntensity:0.8}),0,4.2,-2);
    crane.visible=false;
    const corners=[[-6,-7,'NW'],[6,-7,'NE'],[-6,4.5,'SW'],[6,4.5,'SE']].map(([x,z,name],i)=>{
      ringAt(x,z,2.1,0xffd166);
      const s=textSprite(name,'#ffffff',1.5);s.position.set(x,2,z);group.add(s);
      return{x,z,name}});
    const seqs=[[0,3,1,2],[1,2,0,3],[3,0,2,1]];
    let round=0,step=0,mirror=false,last=-1;
    const flip=i=>i^1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      sheet.rotation.y=step*0.35+(mirror?Math.PI:0);
      sheet.scale.set(1-step*0.14,1,1-step*0.14);
      let on=-1;corners.forEach((c,i)=>{if(near(hw,c.x,c.z,2.1))on=i});
      if(on>=0&&on!==last){
        const want=seqs[round%seqs.length][step];
        const physical=mirror?flip(want):want;
        if(on===physical){step++;mirror=!mirror;
          events.push({type:'judge',label:'FOLD '+step+'/4 - SHEET FLIPS, LEFT IS RIGHT NOW'});
          if(step>=4&&st.cool<info.t){st.cool=info.t+8;round++;step=0;mirror=false;
            crane.visible=true;
            award(st,events,3,'PAPER CRANE STANDS - FRESH SHEET')}}
        else{step=0;mirror=false;crane.visible=false;
          events.push({type:'judge',label:'WRONG CORNER - SHEET CRUMPLES FLAT'})}}
      last=on};
    return st}

  // ----- night swarm 2026-12-27 09:09: six more new mechanics -----
  function buildPottery(){
    const st=modernBase('pottery','Pottery Wheel Centering','Press opposite the clay lean');
    const wheel=add(cyl(3.4,3.8,0.7,0x546e7a),0,0.5,-3);
    const clay=add(cyl(1.1,1.7,2.6,0xb08968,{emissive:0x6d4c41,emissiveIntensity:0.5}),0,2.1,-3);
    const dirs=[[0,-8.5,'N'],[6.5,-3,'E'],[0,3.5,'S'],[-6.5,-3,'W']].map(([x,z,name],i)=>{
      ringAt(x,z,1.9,0xffd166);
      const s=textSprite(name,'#ffffff',1.6);s.position.set(x,1.9,z);group.add(s);
      return{x,z,name}});
    const leans=[0,2,1,3,2,0,3,1];
    let step=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      wheel.rotation.y=info.t*2.2;
      const lean=leans[step%leans.length];
      clay.position.x=[0,0.85,0,-0.85][lean];
      clay.position.z=-3+[-0.85,0,0.85,0][lean];
      clay.rotation.z=[0,-0.28,0,0.28][lean];
      let on=-1;dirs.forEach((d,i)=>{if(near(hw,d.x,d.z,1.9))on=i});
      if(on>=0&&on!==last){
        if(on===(lean+2)%4){step++;
          events.push({type:'judge',label:'CENTERED '+step+'/4 - WALLS RISE TRUE'});
          if(step>=4&&st.cool<info.t){st.cool=info.t+8;step=0;
            award(st,events,3,'POT THROWN TRUE - FRESH CLAY')}} 
        else{step=0;
          events.push({type:'judge',label:'SAME SIDE - WOBBLE WORSE, STREAK LOST'})}}
      last=on};
    return st}
  function buildGraft(){
    const st=modernBase('graft','Orchard Graft Union','Match the cut angle, then wrap');
    add(cyl(1.1,1.5,3.2,0x6d4c41),0,1.6,-5);
    const cut=add(cyl(1.15,1.15,0.35,0xd7ccc8,{emissive:0x8d6e63,emissiveIntensity:0.7}),0,3.4,-5);
    const label=textSprite('45','#ffffff',1.8);label.position.set(0,5.2,-5);group.add(label);
    const scions=[[-6.5,'30'],[-2.2,'45'],[2.2,'60'],[6.5,'75']].map(([x,angle],i)=>{
      add(cyl(0.35,0.5,2.6,0x66bb6a,{emissive:0x2e7d32,emissiveIntensity:0.5}),x,1.6,4.5);
      ringAt(x,4.5,1.8,0x69f0ae);
      const s=textSprite(angle,'#ffffff',1.5);s.position.set(x,3.6,4.5);group.add(s);
      return{x,angle:+angle}});
    ringAt(7.8,-4.5,1.9,0xffd166);
    const wrap=textSprite('WRAP','#ffffff',1.5);wrap.position.set(7.8,2,-4.5);group.add(wrap);
    const targets=[45,60,30,75];
    let round=0,done=0,held=false,last=-1,lastWrap=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      cut.rotation.z=targets[round%targets.length]*Math.PI/180*0.4;
      let on=-1;scions.forEach((s,i)=>{if(near(hw,s.x,4.5,1.8))on=i});
      if(on>=0&&on!==last){
        if(held)events.push({type:'judge',label:'SCION ALREADY SEATED - WRAP IT FIRST'});
        else if(scions[on].angle===targets[round%targets.length]){held=true;
          events.push({type:'judge',label:'CAMBIUM LINES UP - NOW WRAP THE UNION'})}
        else events.push({type:'judge',label:'ANGLE MISMATCH - SCION REJECTED'})}
      last=on;
      const w=near(hw,7.8,-4.5,1.9);
      if(w&&!lastWrap){
        if(!held)events.push({type:'judge',label:'NO SCION SEATED - WAX WASTED'});
        else{held=false;done++;round++;
          events.push({type:'judge',label:'UNION SEALED '+done+'/3 - NEXT CUT '+targets[round%targets.length]});
          if(done>=3&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'ORCHARD ROW BLOOMS - THREE GRAFTS TOOK')}}}
      lastWrap=w};
    return st}
  function buildQuench(){
    const st=modernBase('quench','Blacksmith Quench Temper','Quench only in the straw window');
    add(box(5,2.6,3.4,0x37474f),-5.5,1.3,-4);
    const coals=add(sph(1.5,0xff7043,{emissive:0xd84315,emissiveIntensity:1.4}),-5.5,3,-4);
    const blade=add(box(0.35,3.6,0.9,0x90a4ae,{emissive:0x546e7a,emissiveIntensity:0.6}),-5.5,4.6,-4);
    add(cyl(1.9,1.6,1.8,0x4fc3f7,{transparent:true,opacity:0.75,emissive:0x0277bd,emissiveIntensity:0.7}),5.5,0.9,-4);
    ringAt(5.5,2.5,2.1,0x4fc3f7);
    const s=textSprite('QUENCH','#ffffff',1.6);s.position.set(5.5,2.2,2.5);group.add(s);
    const stages=[['DULL',0x546e7a],['CHERRY',0xef5350],['STRAW',0xffd166],['BLUE',0x42a5f5],['WHITE',0xffffff]];
    let start=0,done=0,lastQ=false,shown=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const ph=((info.t-start)%14)/14;
      const stage=Math.min(4,Math.floor(ph*5));
      blade.material.emissive.setHex(stages[stage][1]);
      blade.material.emissiveIntensity=stage===2?2:1;
      coals.material.emissiveIntensity=1.1+Math.sin(info.t*7)*0.4;
      if(stage!==shown){shown=stage;
        events.push({type:'judge',label:'BLADE GLOWS '+stages[stage][0]+(stage===2?' - QUENCH NOW':'')})}
      const q=near(hw,5.5,2.5,2.1);
      if(q&&!lastQ){
        if(stage===2){done++;start=info.t;
          events.push({type:'judge',label:'STRAW QUENCH - STEAM AND A TRUE EDGE '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'PAW BLADE FINISHED - TEMPER HELD')}}
        else{start=info.t;
          events.push({type:'judge',label:stage<2?'TOO COLD - NOTHING SETS, REHEAT':'TOO HOT - EDGE CRACKS, REHEAT'})}}
      lastQ=q};
    return st}
  function buildIcecore(){
    const st=modernBase('icecore','Ice Core Drilling','Hold to sink, stop in the layer');
    const layers=[0xe1f5fe,0xb3e5fc,0x81d4fa,0x4fc3f7,0x29b6f6];
    layers.forEach((c,i)=>add(box(6,0.9,6,c,{emissive:c,emissiveIntensity:0.25}),-4,0.45+i*0.0,-4+i*0.0));
    const stack=layers.map((c,i)=>add(box(5.4,0.55,5.4,c,{emissive:c,emissiveIntensity:0.3}),-4,3.4-i*0.62,-4));
    const drill=add(cyl(0.4,0.15,3.4,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.8}),-4,5.6,-4);
    ringAt(-4,2.8,2.1,0xffd166);
    const d=textSprite('DRILL','#ffffff',1.6);d.position.set(-4,2.2,2.8);group.add(d);
    ringAt(5.5,2.8,2.1,0x69f0ae);
    const e=textSprite('EXTRACT','#ffffff',1.6);e.position.set(5.5,2.2,2.8);group.add(e);
    const targets=[2,3,1,2];
    let round=0,done=0,depth=0,stopped=false,lastE=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const target=targets[round%targets.length];
      stack.forEach((m,i)=>m.material.emissiveIntensity=i===target?1.6:0.3);
      const onDrill=near(hw,-4,2.8,2.1);
      if(onDrill&&!stopped){depth+=info.dt*0.55;
        if(depth>target+0.9){depth=0;round++;
          events.push({type:'judge',label:'DRILLED PAST - CORE CRACKS, NEW HOLE'})}}
      if(!onDrill&&depth>0&&!stopped){stopped=true;
        events.push({type:'judge',label:'STOPPED AT DEPTH '+depth.toFixed(1)+' - EXTRACT IT'})}
      drill.position.y=5.6-depth*0.62;
      const ex=near(hw,5.5,2.8,2.1);
      if(ex&&!lastE){
        if(!stopped)events.push({type:'judge',label:'NOTHING DRILLED YET'});
        else if(depth>=target-0.1&&depth<=target+0.9){done++;depth=0;stopped=false;round++;
          events.push({type:'judge',label:'CORE LIFTED WHOLE '+done+'/2 - LAYER READ'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'CLIMATE RECORD READ - TWO WHOLE CORES')}}
        else{depth=0;stopped=false;round++;
          events.push({type:'judge',label:'TOO SHALLOW - CORE CRUMBLES'})}}
      lastE=ex};
    return st}
  function buildSeismograph(){
    const st=modernBase('seismograph','Seismograph Trace Match','Redraw the five spike trace');
    add(box(13,3.6,0.5,0x263238,{emissive:0x37474f,emissiveIntensity:0.6}),0,3.4,-6);
    const needle=add(box(0.18,2.6,0.18,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.2}),-5,3.4,-5.6);
    const pads=[[-5,'LOW',0x69f0ae], [0,'MID',0xffd166], [5,'HIGH',0xef5350]].map(([x,name,color],i)=>{
      add(cyl(1.2,1.2,0.6+i*0.7,color,{emissive:color,emissiveIntensity:0.55}),x,0.5+i*0.35,4.5);
      ringAt(x,4.5,2,color);
      const s=textSprite(name,'#ffffff',1.6);s.position.set(x,2.6+i*0.7,4.5);group.add(s);
      return{x,name}});
    const traces=[[0,2,1,2,0],[1,1,2,0,2],[2,0,0,1,2]];
    let round=0,step=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const trace=traces[round%traces.length];
      needle.position.x=-5+step*2.5;
      needle.position.y=2.6+(trace[Math.min(step,4)])*0.8;
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,4.5,2))on=i});
      if(on>=0&&on!==last){
        if(on===trace[step]){step++;
          events.push({type:'judge',label:pads[on].name+' SPIKE DRAWN '+step+'/5'});
          if(step>=5&&st.cool<info.t){st.cool=info.t+8;round++;step=0;
            award(st,events,3,'TRACE MATCHED - QUAKE LOCATED')}}
        else{step=0;
          events.push({type:'judge',label:'WRONG AMPLITUDE - TRACE FLATLINES'})}}
      last=on};
    return st}
  function buildTurnstile(){
    const st=modernBase('turnstile','Turnstile Fare Gate','Token first, then three pushes');
    add(cyl(0.45,0.45,3.6,0x90a4ae),0,1.8,-3);
    const arms=new THREE.Group();group.add(arms);arms.position.set(0,2.4,-3);
    for(let i=0;i<3;i++){const a=add(box(3.2,0.28,0.28,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.7}),0,0,0,arms);
      a.rotation.y=i*Math.PI*2/3;a.position.set(Math.cos(i*Math.PI*2/3)*0,0,Math.sin(i*Math.PI*2/3)*0)}
    add(box(1.6,2.4,1.2,0x37474f),-4.5,1.2,-3);
    ringAt(-4.5,2.5,2,0xffd166);
    const t=textSprite('TOKEN','#ffffff',1.6);t.position.set(-4.5,2.2,2.5);group.add(t);
    ringAt(4.5,2.5,2,0x69f0ae);
    const p=textSprite('PUSH','#ffffff',1.6);p.position.set(4.5,2.2,2.5);group.add(p);
    let paid=false,pushes=0,done=0,lastT=false,lastP=false,turn=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      arms.rotation.y+=(turn-arms.rotation.y)*Math.min(1,info.dt*6);
      const tk=near(hw,-4.5,2.5,2);
      if(tk&&!lastT){
        if(paid)events.push({type:'judge',label:'ALREADY PAID - PUSH THROUGH'});
        else{paid=true;pushes=0;
          events.push({type:'judge',label:'TOKEN DROPS - ARMS UNLOCKED'})}}
      lastT=tk;
      const ps=near(hw,4.5,2.5,2);
      if(ps&&!lastP){
        if(!paid)events.push({type:'judge',label:'LOCKED - NO TOKEN, NO TURN'});
        else{pushes++;turn+=Math.PI/2;
          events.push({type:'judge',label:'QUARTER TURN '+pushes+'/3'});
          if(pushes>=3){paid=false;pushes=0;done++;
            events.push({type:'judge',label:'THROUGH THE GATE '+done+'/2'});
            if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
              award(st,events,3,'PLATFORM YOURS - TWO PASSENGERS THROUGH')}}}}
      lastP=ps};
    return st}

  // ----- night swarm 2026-12-27 09:39: six more new mechanics -----
  function buildGlassblow(){
    const st=modernBase('glassblow','Glassblower Breath Bubble','Hold to inflate, release in the band');
    add(cyl(1.4,1.8,2.2,0x37474f),-6,1.1,-4);
    add(sph(1.1,0xff7043,{emissive:0xd84315,emissiveIntensity:1.3}),-6,2.9,-4);
    const pipe=add(cyl(0.14,0.14,7,0x90a4ae),-1.5,3.4,-4);pipe.rotation.z=Math.PI/2;
    const bubble=add(sph(1,0xb3e5fc,{transparent:true,opacity:0.55,emissive:0x4fc3f7,emissiveIntensity:0.9}),3.4,3.4,-4);
    const band=add(torus(1.9,0.12,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:1.2}),3.4,3.4,-4);
    ringAt(0,4.5,2.2,0xffd166);
    const s=textSprite('BLOW','#ffffff',1.7);s.position.set(0,2.2,4.5);group.add(s);
    const bands=[[1.5,2.1],[1.9,2.5],[1.3,1.8]];
    let size=0.5,done=0,wasOn=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const target=bands[done%bands.length];
      band.scale.setScalar((target[0]+target[1])/2/1.9);
      const on=near(hw,0,4.5,2.2);
      if(on){size+=info.dt*0.75;
        if(size>2.9){size=0.5;wasOn=false;
          events.push({type:'judge',label:'POP - BUBBLE BURST, FRESH GATHER'})}}
      else if(wasOn){
        if(size>=target[0]&&size<=target[1]){done++;size=0.5;
          events.push({type:'judge',label:'RELEASED IN THE BAND - VESSEL SETS '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'TWO VESSELS BLOWN TRUE')}}
        else{events.push({type:'judge',label:size<target[0]?'TOO SMALL - IT SLUMPS BACK':'TOO BIG - WALLS TOO THIN, START OVER'});size=0.5}}
      wasOn=on;
      bubble.scale.setScalar(size);
      bubble.material.emissiveIntensity=size>=target[0]&&size<=target[1]?2:0.9};
    return st}
  function buildCentrifuge(){
    const st=modernBase('centrifuge','Honey Centrifuge Spin','Alternate LEFT and RIGHT, brake in the band');
    const drum=add(cyl(2.6,2.6,3.4,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.5}),0,2.2,-4);
    for(let i=0;i<4;i++){const f=add(box(0.3,2.8,1.6,0xfff8e1),0,2.2,-4,group);
      f.position.x=Math.cos(i*Math.PI/2)*2.1;f.position.z=-4+Math.sin(i*Math.PI/2)*2.1;f.rotation.y=-i*Math.PI/2}
    const needle=add(box(0.22,2.4,0.22,0xef5350,{emissive:0xb71c1c,emissiveIntensity:1.2}),5.8,2.4,-4);
    add(box(0.5,0.9,0.5,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:1}),5.8,3.4,-4);
    const pads=[[-5.5,'LEFT',0x4fc3f7],[5.5,'RIGHT',0xf48fb1]].map(([x,name,color],i)=>{
      ringAt(x,4.5,2,color);
      const t=textSprite(name,'#ffffff',1.6);t.position.set(x,2.1,4.5);group.add(t);
      return{x,name}});
    ringAt(0,1.2,1.9,0xef5350);
    const b=textSprite('BRAKE','#ffffff',1.6);b.position.set(0,2,1.2);group.add(b);
    let rpm=0,lastSide=-1,done=0,last=-1,lastBrake=false,angle=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      rpm=Math.max(0,rpm-info.dt*0.35);
      angle+=rpm*info.dt*2.4;drum.rotation.y=angle;
      needle.position.y=0.8+rpm*0.42;
      needle.material.emissiveIntensity=rpm>=4&&rpm<=6?2.2:1;
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,4.5,2))on=i});
      if(on>=0&&on!==last){
        if(on===lastSide){rpm=Math.max(0,rpm-1.6);
          events.push({type:'judge',label:'SAME SIDE - DRUM BRAKES ITSELF'})}
        else{rpm+=1.15;lastSide=on;
          events.push({type:'judge',label:pads[on].name+' - SPEED '+rpm.toFixed(1)+(rpm>=4&&rpm<=6?' IN THE BAND, BRAKE':'')});
          if(rpm>7.4){rpm=0;lastSide=-1;
            events.push({type:'judge',label:'RED LINE - FRAMES SHAKE LOOSE, RELOAD'})}}}
      last=on;
      const br=near(hw,0,1.2,1.9);
      if(br&&!lastBrake){
        if(rpm>=4&&rpm<=6){done++;rpm=0;lastSide=-1;
          events.push({type:'judge',label:'BRAKED IN THE BAND - HONEY DRAINS '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'TWO LOADS SPUN DRY - JARS FULL')}}
        else if(rpm>0){events.push({type:'judge',label:'BRAKED SLOW - HONEY STAYS IN THE COMB'});rpm=0;lastSide=-1}
        else events.push({type:'judge',label:'DRUM IS STILL - ALTERNATE LEFT AND RIGHT'})}
      lastBrake=br};
    return st}
  function buildBookbinder(){
    const st=modernBase('bookbinder','Bookbinder Stitch Signature','Sew across, then back the other way');
    add(box(14,0.7,8,0xfff8e1,{emissive:0x8a6d00,emissiveIntensity:0.35}),0,0.6,-1);
    add(box(14.6,0.4,8.6,0x6d4c41),0,0.25,-1);
    const holes=[];
    for(let r=0;r<2;r++)for(let c=0;c<4;c++){
      const x=-5.4+c*3.6,z=-3.2+r*4.6,i=r*4+c;
      const ring=ringAt(x,z,1.55,0xffd166);
      add(cyl(0.42,0.42,1.1,0x37474f),x,1,z);
      const t=textSprite(r===0?'IN':'OUT','#ffffff',1.25);t.position.set(x,2.3,z);group.add(t);
      holes.push({i,x,z,ring})}
    const path=[0,1,2,3,7,6,5,4];
    let step=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      holes.forEach(h=>h.ring.material.emissiveIntensity=h.i===path[step]?2.4:0.5);
      let on=-1;holes.forEach(h=>{if(near(hw,h.x,h.z,1.55))on=h.i});
      if(on>=0&&on!==last){
        if(on===path[step]){step++;
          events.push({type:'judge',label:'STITCH '+step+'/8'+(step===4?' - ROW END, REVERSE DIRECTION':'')});
          if(step>=8&&st.cool<info.t){st.cool=info.t+8;step=0;
            award(st,events,3,'SIGNATURE BOUND - BOOK CLOSES FLAT')}}
        else{step=0;
          events.push({type:'judge',label:'WRONG HOLE - THREAD TANGLES, UNPICKED'})}}
      last=on};
    return st}
  function buildChoir(){
    const st=modernBase('choir','Choir Chord Stack','Root, third, fifth - any order, no trap');
    const notes=[[-6.6,'ROOT',0x69f0ae],[-2.2,'THIRD',0xffd166],[2.2,'FIFTH',0x4fc3f7],[6.6,'TRAP',0xef5350]].map(([x,name,color],i)=>{
      add(cyl(0.55,0.8,2.6+i*0.5,color,{emissive:color,emissiveIntensity:0.55}),x,1.6+i*0.25,-4.5);
      ringAt(x,4.5,1.8,color);
      const t=textSprite(name,'#ffffff',1.45);t.position.set(x,2.1,4.5);group.add(t);
      return{x,name}});
    ringAt(0,0.6,2,0xffffff);
    const r=textSprite('RESOLVE','#ffffff',1.6);r.position.set(0,2.1,0.6);group.add(r);
    let held=new Set(),done=0,last=-1,lastR=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;notes.forEach((n,i)=>{if(near(hw,n.x,4.5,1.8))on=i});
      if(on>=0&&on!==last){
        if(on===3){held.clear();
          events.push({type:'judge',label:'DISSONANT TRAP - CHOIR SCATTERS'})}
        else if(held.has(on))events.push({type:'judge',label:notes[on].name+' ALREADY SOUNDING'});
        else{held.add(on);
          events.push({type:'judge',label:notes[on].name+' JOINS - '+held.size+'/3 VOICES'+(held.size===3?', RESOLVE IT':'')})}}
      last=on;
      const rs=near(hw,0,0.6,2);
      if(rs&&!lastR){
        if(held.size===3){done++;held.clear();
          events.push({type:'judge',label:'CHORD RESOLVES CLEAN '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'CHOIR LANDS BOTH CHORDS')}}
        else events.push({type:'judge',label:'NOT A CHORD YET - '+held.size+'/3 VOICES HELD'})}
      lastR=rs};
    return st}
  function buildAuction(){
    const st=modernBase('auction','Auction Bidding War','Outbid the deer under 20, drop the hammer');
    add(box(5,1,3,0x6d4c41),0,0.8,-4.5);
    const lot=add(sph(1.3,0xffd166,{emissive:0xff8f00,emissiveIntensity:1}),0,2.6,-4.5);
    const deer=new THREE.Group();group.add(deer);
    add(box(2.2,1.6,1.3,0x9a6a3b),0,1.6,0,deer);
    add(sph(0.65,0x9a6a3b),-1.4,2.6,0,deer);
    add(cone(0.12,1.4,0x6b4423),-1.7,3.7,0.35,deer);
    add(cone(0.12,1.4,0x6b4423),-1.7,3.7,-0.35,deer);
    deer.position.set(7,0,-4.5);
    const bids=[[-6.6,'+1',1],[-2.2,'+3',3],[2.2,'+5',5]].map(([x,name,amt])=>{
      ringAt(x,4.5,1.8,0xffd166);
      const t=textSprite(name,'#ffffff',1.7);t.position.set(x,2.1,4.5);group.add(t);
      return{x,name,amt}});
    ringAt(6.6,4.5,1.8,0xef5350);
    const h=textSprite('HAMMER','#ffffff',1.5);h.position.set(6.6,2.1,4.5);group.add(h);
    const ceilings=[13,17,10,15];
    let lotNo=0,bid=0,leading=false,won=0,last=-1,lastH=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      lot.rotation.y=info.t*1.4;
      deer.rotation.z=leading?0.16:Math.sin(info.t*3)*0.05;
      let on=-1;bids.forEach((b,i)=>{if(near(hw,b.x,4.5,1.8))on=i});
      if(on>=0&&on!==last){
        bid+=bids[on].amt;
        if(bid>20){bid=0;leading=false;lotNo++;
          events.push({type:'judge',label:'OVER YOUR PURSE OF 20 - THROWN OUT, NEXT LOT'})}
        else if(bid<ceilings[lotNo%ceilings.length]){bid+=1;leading=false;
          events.push({type:'judge',label:'DEER OUTBIDS YOU - BID NOW '+bid})}
        else{leading=true;
          events.push({type:'judge',label:'DEER FALLS SILENT - YOU LEAD AT '+bid+', HAMMER IT'})}}
      last=on;
      const hm=near(hw,6.6,4.5,1.8);
      if(hm&&!lastH){
        if(leading){won++;bid=0;leading=false;lotNo++;
          events.push({type:'judge',label:'SOLD TO THE SNAKE '+won+'/2 - NEXT LOT'});
          if(won>=2&&st.cool<info.t){st.cool=info.t+8;won=0;
            award(st,events,3,'TWO LOTS WON UNDER BUDGET')}}
        else if(bid>0){bid=0;lotNo++;
          events.push({type:'judge',label:'HAMMERED WHILE THE DEER LED - LOT LOST'})}
        else events.push({type:'judge',label:'NO BIDS YET - RAISE A PADDLE FIRST'})}
      lastH=hm};
    return st}
  function buildFirebreak(){
    const st=modernBase('firebreak','Wildfire Firebreak Backburn','Light the windward line before the front');
    add(box(18,0.3,18,0x33691e),0,0.15,0);
    const village=add(box(6,2.4,2.6,0xffe0b2,{emissive:0x8d6e63,emissiveIntensity:0.5}),-4,1.5,8);
    add(cone(2.6,1.8,0xb71c1c),-4,3.6,8);
    const lines=[-3,1.5,6].map((z,i)=>{
      const strip=add(box(17,0.45,1.1,0x8d6e63),0,0.4,z);
      ringAt(7,z,1.9,0xffd166);
      const t=textSprite('LINE '+(i+1),'#ffffff',1.4);t.position.set(7,2,z);group.add(t);
      return{z,strip}});
    const front=add(box(17,2.2,1.4,0xff7043,{emissive:0xd84315,emissiveIntensity:1.6}),0,1.4,-8.5);
    const winds=[1,2,0,1];
    let round=0,done=0,z=-8.5,lit=-1,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const target=winds[round%winds.length];
      lines.forEach((l,i)=>{l.strip.material.emissive=new THREE.Color(i===target?0x2e7d32:0x000000);
        l.strip.material.emissiveIntensity=i===target?1.4:0});
      z+=info.dt*0.85;front.position.z=z;
      front.material.emissiveIntensity=1.3+Math.sin(info.t*9)*0.5;
      let on=-1;lines.forEach((l,i)=>{if(near(hw,7,l.z,1.9))on=i});
      if(on>=0&&on!==last){
        if(on===target&&z<lines[target].z){lit=on;done++;round++;z=-8.5;
          events.push({type:'judge',label:'BACKBURN LIT - FRONT STARVES AT LINE '+(on+1)+' '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'VILLAGE SAVED - TWO FRONTS HELD')}}
        else events.push({type:'judge',label:'WRONG LINE - WIND SAYS LINE '+(target+1)+', FRONT KEEPS CRAWLING'})}
      last=on;
      if(z>=lines[target].z){round++;z=-8.5;
        events.push({type:'judge',label:'FRONT CROSSED THE WINDWARD LINE - WIND SHIFTS'})}};
    return st}

  // ----- night swarm 2026-12-27 09:54: six more new mechanics -----
  function buildSheepdog(){
    const st=modernBase('sheepdog','Sheepdog Pen Herd','Come from behind, sheep flee into the pen');
    add(box(18,0.3,18,0x2e7d32),0,0.15,0);
    for(let i=-3;i<=3;i++)add(box(0.28,1.5,0.28,0x8d6e63),i*2.2,0.9,-7.6);
    add(box(13.4,0.28,0.28,0x8d6e63),0,1.5,-7.6);
    ringAt(0,-6.2,3.1,0xffd166);
    const t=textSprite('PEN','#ffffff',1.7);t.position.set(0,2.4,-6.2);group.add(t);
    const starts=[[-5,3],[4.5,5],[0,1]];
    const sheep=starts.map(([x,z])=>{
      const g=new THREE.Group();group.add(g);
      add(sph(0.95,0xf5f5f5),0,1,0,g);add(sph(0.42,0x37474f),0.95,1.15,0,g);
      add(cyl(0.12,0.12,0.8,0x37474f),-0.5,0.4,0.4,g);add(cyl(0.12,0.12,0.8,0x37474f),0.5,0.4,-0.4,g);
      g.position.set(x,0,z);return{g,x,z,penned:false}});
    let done=0,coolMsg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      sheep.forEach(s=>{
        if(!s.penned){
          const dx=s.x-hw.x,dz=s.z-hw.z,d=Math.hypot(dx,dz);
          if(d<3.4&&d>0.01){s.x+=dx/d*info.dt*3.1;s.z+=dz/d*info.dt*3.1}
          s.x=clamp(s.x,-8.4,8.4);s.z=clamp(s.z,-8.4,8.4);
          if(Math.hypot(s.x,s.z+6.2)<2.9){s.penned=true;
            const n=sheep.filter(q=>q.penned).length;
            events.push({type:'judge',label:'SHEEP PENNED '+n+'/3'});
            if(n>=3&&st.cool<info.t){st.cool=info.t+8;done++;
              award(st,events,3,'WHOLE FLOCK PENNED');
              sheep.forEach((q,i)=>{q.penned=false;q.x=starts[i][0]*-1;q.z=starts[i][1]+1})}}}
        s.g.position.set(s.x,Math.abs(Math.sin(info.t*6+s.x))*0.08,s.z);
        s.g.rotation.y=Math.atan2(hw.x-s.x,hw.z-s.z)});
      if(info.t>coolMsg){coolMsg=info.t+6;
        const left=sheep.filter(q=>!q.penned).length;
        if(left)events.push({type:'judge',label:left+' SHEEP OUT - APPROACH FROM THE SOUTH'})}};
    return st}
  function buildAvalanche(){
    const st=modernBase('avalanche','Avalanche Probe Search','Probe, read the distance, dig exact');
    add(box(17,0.5,17,0xeceff1),0,0.25,0);
    const cells=[];
    for(let r=0;r<4;r++)for(let c=0;c<4;c++){
      const x=-6+c*4,z=-6+r*4;
      const ring=ringAt(x,z,1.7,0x4fc3f7);
      add(cone(1,1.4,0xffffff),x,1,z);
      cells.push({c,r,x,z,ring})}
    const digT=textSprite('PROBE','#ffffff',1.6);digT.position.set(0,2.6,8.6);group.add(digT);
    const spots=[[2,1],[0,3],[3,0],[1,2]];
    let round=0,found=0,last=-1,lastDist=null;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const [bc,br]=spots[round%spots.length];
      let on=-1;cells.forEach((cell,i)=>{if(near(hw,cell.x,cell.z,1.7))on=i});
      cells.forEach((cell,i)=>cell.ring.material.emissiveIntensity=i===on?2.4:0.6);
      if(on>=0&&on!==last){
        const cell=cells[on],dist=Math.abs(cell.c-bc)+Math.abs(cell.r-br);
        if(dist===0){found++;round++;lastDist=null;
          events.push({type:'judge',label:'BEACON DUG OUT '+found+'/2'});
          if(found>=2&&st.cool<info.t){st.cool=info.t+8;found=0;
            award(st,events,3,'BOTH BEACONS RECOVERED')}}
        else{
          const trend=lastDist===null?'':dist<lastDist?' - WARMER':dist>lastDist?' - COLDER':' - SAME RING';
          lastDist=dist;
          events.push({type:'judge',label:'PROBE: DISTANCE '+dist+trend})}}
      last=on};
    return st}
  function buildPianotune(){
    const st=modernBase('pianotune','Piano Tuner Beat Null','Nudge sharp or flat, lock at silence');
    add(box(13,1,5,0x212121),0,1,-4.5);
    for(let i=0;i<9;i++)add(box(0.9,0.35,3.4,i%2?0x212121:0xfff8e1),-5.2+i*1.3,1.7,-4.5);
    const string=add(cyl(0.07,0.07,11,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.4}),0,2.8,-4.5);
    string.rotation.z=Math.PI/2;
    const beat=add(sph(0.75,0xef5350,{emissive:0xb71c1c,emissiveIntensity:1.6}),6.8,3,-4.5);
    const pads=[[-5.5,'FLAT',-4,0x4fc3f7],[0,'LOCK',0,0x69f0ae],[5.5,'SHARP',4,0xf48fb1]].map(([x,name,amt,color])=>{
      ringAt(x,4.5,1.9,color);
      const t=textSprite(name,'#ffffff',1.6);t.position.set(x,2.1,4.5);group.add(t);
      return{x,name,amt}});
    const starts=[26,-34,18,-22];
    let round=0,cents=starts[0],done=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const rate=Math.abs(cents)/6;
      beat.scale.setScalar(0.7+Math.abs(Math.sin(info.t*rate*3.14))*0.8);
      beat.material.emissiveIntensity=Math.abs(cents)<=4?0.4:1.8;
      string.position.y=2.8+Math.sin(info.t*(4+rate*6))*0.12;
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,4.5,1.9))on=i});
      if(on>=0&&on!==last){
        const p=pads[on];
        if(p.amt!==0){cents+=p.amt;
          events.push({type:'judge',label:p.name+' - BEATS '+(Math.abs(cents)<=4?'CRAWLING, LOCK IT':Math.abs(cents)<=12?'SLOWING':'RACING')})}
        else if(Math.abs(cents)<=4){done++;round++;cents=starts[round%starts.length];
          events.push({type:'judge',label:'BEATS DEAD - STRING TRUE '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'PIANO TUNED TRUE')}}
        else{cents+=cents>0?8:-8;
          events.push({type:'judge',label:'LOCKED WHILE BEATS RACED - PIN SLIPS'})}}
      last=on};
    return st}
  function buildRoundabout(){
    const st=modernBase('roundabout','Roundabout Gap Yield','Yield, take the gap, exit north');
    const ring=add(torus(5.4,1.5,0x455a64),0,0.35,0);ring.rotation.x=Math.PI/2;
    add(cyl(3.4,3.4,0.7,0x2e7d32),0,0.5,0);
    add(cone(1.1,2.6,0x1b5e20),0,2,0);
    ringAt(0,7.8,1.9,0xffd166);ringAt(0,0,2,0x69f0ae);ringAt(0,-7.8,1.9,0x4fc3f7);
    [['YIELD',7.8],['ISLAND',0],['EXIT',-7.8]].forEach(([name,z])=>{
      const t=textSprite(name,'#ffffff',1.5);t.position.set(2.8,2,z);group.add(t)});
    const cars=[0,2.2,4.2].map((a,i)=>{
      const g=new THREE.Group();group.add(g);
      add(box(2,0.8,1.1,[0xef5350,0xffd166,0x4fc3f7][i]),0,0.8,0,g);
      add(box(1,0.7,1,0x263238),0,1.5,0,g);
      return{g,a}});
    let stage=0,done=0,lastStage=-1,armed=true;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      cars.forEach(car=>{car.a+=info.dt*0.85;
        car.g.position.set(Math.cos(car.a)*5.4,0,Math.sin(car.a)*5.4);
        car.g.rotation.y=-car.a});
      const carNearEntry=cars.some(car=>Math.hypot(Math.cos(car.a)*5.4-0,Math.sin(car.a)*5.4-5.4)<3.2);
      const atYield=near(hw,0,7.8,1.9),atIsland=near(hw,0,0,2),atExit=near(hw,0,-7.8,1.9);
      if(atYield&&stage===0&&armed){armed=false;
        events.push({type:'judge',label:carNearEntry?'CAR BEARING DOWN - HOLD AT YIELD':'GAP - GO FOR THE ISLAND'})}
      if(!atYield)armed=true;
      if(atIsland&&stage===0){
        if(carNearEntry){stage=0;
          events.push({type:'judge',label:'CUT A CAR OFF - BACK TO YIELD, TRAFFIC DENSER'});
          cars.forEach(car=>car.a+=0.7)}
        else{stage=1;events.push({type:'judge',label:'ON THE ISLAND - NOW EXIT NORTH'})}}
      if(atExit&&stage===1){stage=0;done++;
        events.push({type:'judge',label:'CLEAN CROSSING '+done+'/2'});
        if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
          award(st,events,3,'TWO GAPS JUDGED PERFECT')}}
      else if(atExit&&stage===0&&lastStage!==2){
        events.push({type:'judge',label:'EXIT WITHOUT THE ISLAND DOES NOT COUNT'})}
      lastStage=atExit?2:stage};
    return st}
  function buildTidalbore(){
    const st=modernBase('tidalbore','Tidal Bore Crest Ride','Stay on the moving crest band');
    add(box(9,0.4,18,0x0277bd),0,0.2,0);
    add(box(4,0.7,18,0x8d6e63),-6.5,0.35,0);add(box(4,0.7,18,0x8d6e63),6.5,0.35,0);
    const crest=add(box(8.6,1.5,2.2,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:1.3}),0,1.1,-8);
    const foam=add(box(8.6,0.5,0.7,0xffffff,{emissive:0x90caf9,emissiveIntensity:1}),0,2,-8);
    let z=-8,ride=0,done=0,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      z+=info.dt*2.1;if(z>9){z=-8;
        events.push({type:'judge',label:'BORE RESETS AT THE MOUTH - CATCH IT AGAIN'})}
      crest.position.z=z;foam.position.z=z-0.8;
      crest.material.emissiveIntensity=1.1+Math.sin(info.t*7)*0.4;
      const on=Math.abs(hw.z-z)<1.5&&Math.abs(hw.x)<4.4;
      if(on){ride+=info.dt;
        if(info.t>msg){msg=info.t+2;
          events.push({type:'judge',label:'RIDING THE CREST '+ride.toFixed(1)+'/6 s'})}
        if(ride>=6&&st.cool<info.t){st.cool=info.t+8;ride=0;done++;
          award(st,events,3,'FULL BORE RIDDEN UPRIVER')}}
      else if(ride>0.5&&info.t>msg){msg=info.t+3;
        events.push({type:'judge',label:hw.z>z?'BEACHED AHEAD OF THE CREST':'LEFT IN SLACK WATER'})}};
    return st}
  function buildBonsai(){
    const st=modernBase('bonsai','Bonsai Prune Window','Snip each tip inside its green window');
    add(cyl(2.2,1.6,1.2,0x6d4c41),0,0.8,-2);
    add(cyl(0.5,0.8,3.4,0x4e342e),0,2.6,-2);
    const branches=[[-6,4.5,0.16],[-2,5.5,0.23],[2,5.5,0.19],[6,4.5,0.27]].map(([x,z,rate],i)=>{
      const limb=add(cyl(0.16,0.26,4.6,0x4e342e),x/2,4.2,(z-2)/2);
      limb.rotation.z=x>0?-0.9:0.9;limb.rotation.x=0.5;
      const tip=add(sph(0.8,0x66bb6a,{emissive:0x2e7d32,emissiveIntensity:0.7}),x,3.4,z);
      ringAt(x,z,1.7,0xffd166);
      const t=textSprite('SNIP','#ffffff',1.3);t.position.set(x,2,z);group.add(t);
      return{x,z,rate,tip,growth:i*0.18,shaped:false}});
    let done=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      branches.forEach(b=>{if(!b.shaped)b.growth+=info.dt*b.rate;
        const inWin=b.growth>=0.55&&b.growth<=0.85;
        b.tip.scale.setScalar(b.shaped?1:0.55+b.growth*0.9);
        b.tip.material.emissiveIntensity=b.shaped?1.6:inWin?2.4:0.6;
        b.tip.material.color.set(b.shaped?0xa5d6a7:b.growth>0.85?0x8d6e63:0x66bb6a)});
      let on=-1;branches.forEach((b,i)=>{if(near(hw,b.x,b.z,1.7))on=i});
      if(on>=0&&on!==last){const b=branches[on];
        if(b.shaped)events.push({type:'judge',label:'ALREADY SHAPED - LEAVE IT'});
        else if(b.growth<0.55){b.growth=0;
          events.push({type:'judge',label:'CUT A BUD - BRANCH SULKS, REGROWS'})}
        else if(b.growth>0.85){b.growth=0.2;
          events.push({type:'judge',label:'TOO WOODY - HARD CUTBACK, START AGAIN'})}
        else{b.shaped=true;done++;
          events.push({type:'judge',label:'BRANCH SET IN SHAPE '+done+'/4'});
          if(done>=4&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'BONSAI SHAPED TRUE');
            branches.forEach((q,i)=>{q.shaped=false;q.growth=i*0.15})}}}
      last=on};
    return st}


  // ----- night swarm 2026-12-27 10:24: six more new mechanics -----
  function buildBoomerang(){
    const st=modernBase('boomerang','Boomerang Return Arc','Set angle and spin, be in the ring at return');
    add(box(17,0.3,17,0x558b2f),0,0.15,0);
    const pads=[[-6,'ANGLE',0x4fc3f7],[0,'THROW',0xffd166],[6,'SPIN',0xf48fb1]].map(([x,name,color])=>{
      ringAt(x,6.5,1.9,color);
      const t=textSprite(name,'#ffffff',1.5);t.position.set(x,2,6.5);group.add(t);
      return{x,name}});
    const rang=add(box(1.7,0.22,0.45,0xd7a86e,{emissive:0x8d6e63,emissiveIntensity:0.6}),0,1.4,6.5);
    const catchRing=ringAt(0,-4,2,0x69f0ae);catchRing.visible=false;
    const catchT=textSprite('CATCH','#ffffff',1.5);catchT.position.set(0,2,-4);catchT.visible=false;group.add(catchT);
    let angle=0,spin=1,flying=false,ft=0,caught=0,last=-1,waited=0;
    const bearing=()=>angle*Math.PI/4;
    const catchPos=()=>({x:Math.sin(bearing())*(3+spin*1.6),z:-Math.cos(bearing())*(3+spin*1.6)});
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.5,1.9))on=i});
      if(on>=0&&on!==last&&!flying){
        if(on===0){angle=(angle+1)%8;
          events.push({type:'judge',label:'ANGLE '+(angle*45)+' DEG'})}
        else if(on===2){spin=spin%3+1;
          events.push({type:'judge',label:'SPIN '+['','LAZY','STEADY','FIERCE'][spin]})}
        else{flying=true;ft=0;waited=0;
          const cp=catchPos();
          catchRing.position.set(cp.x,0.45,cp.z);catchRing.visible=true;
          catchT.position.set(cp.x,2,cp.z);catchT.visible=true;
          events.push({type:'judge',label:'THROWN - BE IN THE RING AT RETURN, NOT BEFORE'})}}
      last=on;
      if(flying){ft+=info.dt;const dur=4+spin;
        const cp=catchPos(),ph=ft/dur*Math.PI*2;
        const cx=cp.x/2,cz=(6.5+cp.z)/2,rx=Math.max(2,Math.abs(cp.x)/2+2),rz=Math.max(2,Math.abs(6.5-cp.z)/2+1);
        rang.position.set(cx+Math.sin(ph)*rx,1.4+Math.sin(ft*9)*0.3,cz-Math.cos(ph)*rz+rz- (6.5-cz));
        rang.rotation.y=ft*14;
        const inRing=near(hw,cp.x,cp.z,2);
        if(inRing&&ft<dur-1)waited+=info.dt;
        if(ft>=dur){flying=false;catchRing.visible=false;catchT.visible=false;
          rang.position.set(0,1.4,6.5);
          if(inRing&&waited<1.2){caught++;
            events.push({type:'judge',label:'CLEAN CATCH '+caught+'/2'});
            if(caught>=2&&st.cool<info.t){st.cool=info.t+8;caught=0;
              award(st,events,3,'BOOMERANG RETURNS TRUE')}}
          else events.push({type:'judge',label:waited>=1.2?'WAITED IN THE RING - SPIN BLED OFF, FELL SHORT':'MISSED THE CATCH RING'})}}
      else rang.rotation.y=Math.sin(info.t*2)*0.4};
    return st}
  function buildWaggle(){
    const st=modernBase('waggle','Waggle Dance Decode','Angle is bearing, waggles are distance');
    add(cyl(3,3.4,0.8,0xffb300),0,0.6,0);
    const sun=add(sph(0.8,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.8}),0,3.4,-7.5);
    const sunT=textSprite('SUN','#ffffff',1.4);sunT.position.set(0,4.8,-7.5);group.add(sunT);
    const bee=new THREE.Group();group.add(bee);
    add(sph(0.55,0xffd166),0,1.5,0,bee);add(sph(0.34,0x212121),0.55,1.6,0,bee);
    add(box(0.2,0.7,0.7,0x212121),-0.15,1.5,0,bee);
    const flowers=[];
    for(let i=0;i<6;i++){const a=i*Math.PI/3+0.5,r=i%2?7.6:5.2;
      const x=Math.sin(a)*r,z=-Math.cos(a)*r;
      ringAt(x,z,1.7,0xf48fb1);
      add(cyl(0.12,0.12,1.6,0x2e7d32),x,1,z);
      const head=add(sph(0.62,[0xef5350,0xab47bc,0x42a5f5,0xffa726,0xec407a,0x66bb6a][i],
        {emissive:0x880e4f,emissiveIntensity:0.5}),x,2,z);
      flowers.push({x,z,head,bearing:i,band:i%2})}
    const dances=[[1,1],[4,0],[2,1],[5,0]];
    let round=0,solved=0,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const [bearing,band]=dances[round%dances.length];
      const waggles=band?5:2;
      const danceA=bearing*Math.PI/3+0.5;
      const run=Math.sin(info.t*1.6);
      bee.position.set(Math.sin(danceA)*run*1.6+Math.sin(info.t*22)*0.14,0,
        -Math.cos(danceA)*run*1.6);
      bee.rotation.y=danceA;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BEE: BEARING '+(bearing*60)+' DEG FROM SUN, '+waggles+' WAGGLES ('+(band?'FAR':'NEAR')+')'})}
      let on=-1;flowers.forEach((f,i)=>{if(near(hw,f.x,f.z,1.7))on=i});
      flowers.forEach((f,i)=>f.head.material.emissiveIntensity=i===on?2:0.5);
      if(on>=0&&on!==last){const f=flowers[on];
        if(f.bearing===bearing&&f.band===band){solved++;round++;msg=0;
          events.push({type:'judge',label:'RIGHT FLOWER - POLLEN BURST '+solved+'/2'});
          if(solved>=2&&st.cool<info.t){st.cool=info.t+8;solved=0;
            award(st,events,3,'WAGGLE CODE READ TRUE')}}
        else events.push({type:'judge',label:f.bearing!==bearing?'WRONG BEARING - NO NECTAR':'RIGHT BEARING, WRONG DISTANCE BAND'})}
      last=on};
    return st}
  function buildTightrope(){
    const st=modernBase('tightrope','Tightrope Lean Balance','Counter the lean, cross checkpoints balanced');
    for(const sx of[-1,1]){add(box(1.2,6,1.2,0x6d4c41),sx*8,3,0);
      add(box(3,0.4,3,0x8d6e63),sx*8,6.2,0)}
    const rope=add(cyl(0.07,0.07,16,0xfff8e1,{emissive:0xffd166,emissiveIntensity:0.8}),0,6,0);
    rope.rotation.z=Math.PI/2;
    const walker=add(sph(0.7,0xf48fb1,{emissive:0xad1457,emissiveIntensity:0.9}),0,6.9,0);
    const pole=add(cyl(0.06,0.06,5,0x4fc3f7),0,6.9,0);pole.rotation.x=Math.PI/2;
    const checks=[-4.5,0,4.5].map(x=>({x,ring:ringAt(x,0,1.9,0xffd166),done:false}));
    const pads=[[-6,'LEFT',-1,0x4fc3f7],[6,'RIGHT',1,0xf48fb1]].map(([x,name,dir,color])=>{
      ringAt(x,6,2,color);
      const t=textSprite(name,'#ffffff',1.5);t.position.set(x,2,6);group.add(t);
      return{x,dir}});
    let lean=0.2,vel=0.12,stage=0,done=0,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      vel+=lean*info.dt*0.55+Math.sin(info.t*0.7)*info.dt*0.05;
      lean+=vel*info.dt;
      if(Math.abs(lean)>1){lean=0;vel=0;
        checks.forEach(c=>c.done=false);stage=0;
        events.push({type:'judge',label:'LEAN RAN AWAY - WALKER RESETS TO THE TOWER'})}
      walker.position.x=clamp(hw.x,-8,8);
      walker.position.z=lean*2.2;pole.position.set(walker.position.x,6.9,lean*2.2);
      pole.rotation.z=lean*0.7;
      walker.material.emissiveIntensity=Math.abs(lean)<0.35?1.8:0.7;
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,2))on=i});
      if(on>=0&&on!==last){vel+=pads[on].dir*0.55;
        events.push({type:'judge',label:'COUNTERWEIGHT '+(pads[on].dir<0?'LEFT':'RIGHT')+' - LEAN '+(Math.abs(lean)<0.35?'IN THE GREEN':'STILL OFF')})}
      last=on;
      if(stage<3&&near(hw,checks[stage].x,0,1.9)){
        if(Math.abs(lean)<0.35){checks[stage].done=true;stage++;
          events.push({type:'judge',label:'CHECKPOINT CROSSED BALANCED '+stage+'/3'});
          if(stage>=3){stage=0;done++;checks.forEach(c=>c.done=false);
            lean=0.3;vel=0.2;
            if(st.cool<info.t){st.cool=info.t+8;
              award(st,events,3,'ROPE CROSSED TRUE')}}}
        else if(info.t>msg){msg=info.t+3;
          events.push({type:'judge',label:'AT CHECKPOINT BUT LEANING '+(lean>0?'RIGHT':'LEFT')+' - COUNTER IT FIRST'})}}
      checks.forEach((c,i)=>c.ring.material.emissiveIntensity=c.done?2.2:i===stage?1.6:0.5)};
    return st}
  function buildEchomoth(){
    const st=modernBase('echomoth','Echo Moth Ping','Ping, memorise the flash, intercept in the dark');
    add(box(17,0.3,17,0x1a237e),0,0.15,0);
    for(let i=0;i<7;i++)add(cone(0.7,2.6,0x283593),-7.5+i*2.5,1.4,i%2?7.6:-7.6);
    ringAt(0,6.5,2,0x4fc3f7);
    const pingT=textSprite('PING','#ffffff',1.6);pingT.position.set(0,2,6.5);group.add(pingT);
    const moth=new THREE.Group();group.add(moth);
    const body=add(sph(0.5,0xfff8e1,{emissive:0xffd166,emissiveIntensity:0}),0,1.6,0,moth);
    const wingL=add(box(1.3,0.12,0.8,0xb39ddb,{emissive:0x7e57c2,emissiveIntensity:0}),-0.8,1.7,0,moth);
    const wingR=add(box(1.3,0.12,0.8,0xb39ddb,{emissive:0x7e57c2,emissiveIntensity:0}),0.8,1.7,0,moth);
    const ring=add(torus(1,0.08,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:1.6,transparent:true,opacity:0.9}),0,0.6,6.5);
    ring.rotation.x=Math.PI/2;ring.visible=false;
    const spots=[[-5.5,-4],[5,-5.5],[-4,1.5],[6,2],[0,-6.5]];
    let round=0,caught=0,pingAt=-99,flashUntil=-99,glowUntil=-99,lastPing=false;
    const spot=()=>spots[round%spots.length];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const [mx,mz]=spot();moth.position.set(mx,0,mz);
      wingL.rotation.z=Math.sin(info.t*16)*0.6;wingR.rotation.z=-Math.sin(info.t*16)*0.6;
      const onPing=near(hw,0,6.5,2);
      if(onPing&&!lastPing){
        if(info.t<glowUntil){round++;
          events.push({type:'judge',label:'PINGED AGAIN - MOTH STARTLES TO A NEW PERCH'})}
        pingAt=info.t;ring.visible=true;
        const dist=Math.hypot(mx,mz-6.5);
        flashUntil=info.t+dist/5;glowUntil=flashUntil+6;
        events.push({type:'judge',label:'PING SENT - WATCH FOR THE FLASH'})}
      lastPing=onPing;
      const ringR=(info.t-pingAt)*5;
      if(ring.visible){ring.scale.setScalar(Math.max(0.1,ringR));
        if(ringR>16)ring.visible=false}
      const flashing=Math.abs(info.t-flashUntil)<0.35;
      const glowing=info.t<glowUntil&&info.t>flashUntil;
      body.material.emissiveIntensity=flashing?3:glowing?Math.max(0,(glowUntil-info.t)/6)*1.4:0;
      wingL.material.emissiveIntensity=wingR.material.emissiveIntensity=body.material.emissiveIntensity;
      if(near(hw,mx,mz,1.8)&&info.t>flashUntil&&info.t<glowUntil){
        caught++;round++;glowUntil=-99;flashUntil=-99;
        events.push({type:'judge',label:'MOTH INTERCEPTED FROM MEMORY '+caught+'/2'});
        if(caught>=2&&st.cool<info.t){st.cool=info.t+8;caught=0;
          award(st,events,3,'ECHO HUNT TRUE')}}
      else if(near(hw,mx,mz,1.8)&&info.t>=glowUntil&&pingAt>0&&info.t-pingAt>1&&st.cool<info.t){
        st.cool=info.t+4;
        events.push({type:'judge',label:'AFTERGLOW DEAD - PING AGAIN, IT WILL MOVE'})}};
    return st}
  function buildLevee(){
    const st=modernBase('levee','Levee Sandbag Plug','Plug each leak before its ring empties');
    const river=add(box(17,1.2,4.5,0x0277bd,{emissive:0x01579b,emissiveIntensity:0.7}),0,0.8,-6.8);
    add(box(17,2.6,1.2,0x8d6e63),0,1.5,-4.2);
    add(box(17,0.3,9,0x33691e),0,0.15,2.5);
    const leaks=[-6.5,-3.2,0,3.2,6.5,-1.6].map((x,i)=>{
      const jet=add(cyl(0.16,0.3,2.2,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:1.6}),x,1.6,-3.4);
      jet.rotation.x=0.7;jet.visible=false;
      const ring=ringAt(x,-1.8,1.8,0xffd166);ring.visible=false;
      const t=textSprite('LEAK','#ffffff',1.3);t.position.set(x,2.6,-1.8);t.visible=false;group.add(t);
      return{x,jet,ring,t}});
    let idx=0,plugged=0,bursts=0,deadline=0,level=0,msg=0;
    const arm=t=>{deadline=t+Math.max(5,9-bursts*1.2);
      leaks.forEach((l,i)=>{const on=i===idx%leaks.length;
        l.jet.visible=on;l.ring.visible=on;l.t.visible=on})};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(!deadline){arm(info.t);
        events.push({type:'judge',label:'FIRST LEAK SPRINGS - SANDBAG IT'})}
      river.position.y=0.8+level*0.35;
      river.material.emissiveIntensity=0.6+Math.sin(info.t*5)*0.25;
      const leak=leaks[idx%leaks.length];
      const left=deadline-info.t;
      leak.ring.scale.setScalar(clamp(left/9,0.25,1));
      leak.ring.material.emissiveIntensity=left<3?2.6:1.2;
      leak.jet.scale.y=1+Math.sin(info.t*18)*0.25;
      if(near(hw,leak.x,-1.8,1.8)){plugged++;idx++;
        events.push({type:'judge',label:'LEAK SANDBAGGED '+plugged+'/6'});
        if(plugged>=6&&st.cool<info.t){st.cool=info.t+8;plugged=0;level=0;
          award(st,events,3,'LEVEE HELD AGAINST THE RIVER')}
        arm(info.t)}
      else if(left<=0){bursts++;level++;idx++;
        events.push({type:'judge',label:'LEAK BURST - RIVER RISES, NEXT LEAK FASTER'});
        if(level>=3){level=0;bursts=0;plugged=0;
          events.push({type:'judge',label:'RIVER TOPPED THE WALL - CREW RESETS THE LEVEE'})}
        arm(info.t)}
      else if(info.t>msg){msg=info.t+4;
        events.push({type:'judge',label:'LEAK '+(idx%leaks.length+1)+' - '+Math.ceil(left)+' s BEFORE IT BURSTS'})}};
    return st}
  function buildAnttrail(){
    const st=modernBase('anttrail','Ant Trail Scent Graph','Strongest scent at each fork is the true trail');
    add(box(17,0.3,17,0x4e342e),0,0.15,0);
    add(cone(1.8,2.2,0x6d4c41),0,1.2,7.4);
    const nestT=textSprite('NEST','#ffffff',1.4);nestT.position.set(0,3,7.4);group.add(nestT);
    const food=add(sph(0.9,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.5}),0,1.2,-7.4);
    const foodT=textSprite('FOOD','#ffffff',1.4);foodT.position.set(0,2.8,-7.4);group.add(foodT);
    const rows=[4.2,1.4,-1.4,-4.2];
    const nodes=[];
    rows.forEach((z,r)=>{for(let c=0;c<3;c++){const x=-5+c*5;
      const ring=ringAt(x,z,1.7,0xffab91);
      add(sph(0.32,0x212121),x,0.8,z);
      nodes.push({x,z,r,c,ring})}});
    const trails=[[1,2,0,1],[2,0,1,2]];
    let walk=0,step=0,done=0,dim=0,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const trail=trails[walk%trails.length];
      nodes.forEach(n=>{
        const active=n.r===step;
        const strength=active?(n.c===trail[step]?1:0.45):0.15;
        n.ring.material.emissiveIntensity=Math.max(0.08,(strength-dim)*1.9);
        n.ring.scale.setScalar(active?0.7+strength*0.55:0.6)});
      food.scale.setScalar(1+Math.sin(info.t*4)*0.12);
      if(info.t>msg){msg=info.t+8;
        events.push({type:'judge',label:'FORK '+(step+1)+'/4 - FOLLOW THE BRIGHTEST SCENT'})}
      let on=-1;nodes.forEach((n,i)=>{if(n.r===step&&near(hw,n.x,n.z,1.7))on=i});
      if(on>=0&&on!==last){const n=nodes[on];
        if(n.c===trail[step]){step++;dim=0;msg=0;
          events.push({type:'judge',label:'FRESH SCENT - TRAIL HOLDS '+step+'/4'});
          if(step>=4){step=0;walk++;done++;
            events.push({type:'judge',label:'FOOD REACHED - TRAIL RE-ROUTED '+done+'/2'});
            if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
              award(st,events,3,'PHEROMONE TRAIL WALKED TRUE')}}}
        else{dim=Math.min(0.35,dim+0.12);
          events.push({type:'judge',label:'FADED SIDE TRAIL - SCENT EVAPORATES, BACK TO THE FORK'})}}
      last=on};
    return st}

  // ----- night swarm 2026-12-27 11:24: six more new mechanics -----
  function buildDominotopple(){
    const st=modernBase('dominotopple','Domino Chain Topple','Slide the stray back in line, then nudge');
    add(box(17,0.3,17,0x37474f),0,0.15,0);
    const doms=[];
    for(let i=0;i<8;i++){const x=-7+i*2,z=Math.sin(i/7*Math.PI)*-2.5+1;
      const d=add(box(0.45,2.6,1.3,[0xef5350,0xffa726,0xffd166,0x66bb6a,0x42a5f5,0xab47bc,0xec407a,0x26a69a][i],
        {emissive:0x263238,emissiveIntensity:0.5}),x,1.5,z);
      doms.push({x,z,mesh:d})}
    const stray=doms[4];
    const fixRing=ringAt(stray.x,stray.z+3.4,1.8,0xffd166);
    const fixT=textSprite('FIX GAP','#ffffff',1.4);fixT.position.set(stray.x,2.4,stray.z+3.4);group.add(fixT);
    ringAt(-7,6.5,1.9,0x69f0ae);
    const nudgeT=textSprite('NUDGE','#ffffff',1.5);nudgeT.position.set(-7,2,6.5);group.add(nudgeT);
    let aligned=false,toppling=-1,falls=0,lastFix=false,lastNudge=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      stray.mesh.position.z=stray.z+(aligned?0:3.4);
      stray.mesh.rotation.y=aligned?0:0.9;
      fixRing.material.emissiveIntensity=aligned?0.2:1.8;
      const onFix=near(hw,stray.x,stray.z+3.4,1.8);
      if(onFix&&!lastFix&&toppling<0){aligned=!aligned;
        events.push({type:'judge',label:aligned?'STRAY SLID BACK - ARC COMPLETE':'STRAY KNOCKED OUT OF LINE AGAIN'})}
      lastFix=onFix;
      const onNudge=near(hw,-7,6.5,1.9);
      if(onNudge&&!lastNudge&&toppling<0){toppling=0;
        events.push({type:'judge',label:'FIRST DOMINO TIPS - CHAIN RUNS'})}
      lastNudge=onNudge;
      if(toppling>=0){toppling+=info.dt*2.2;
        const reach=aligned?8:4;
        doms.forEach((d,i)=>{const p=clamp(toppling-i,0,1);
          d.mesh.rotation.z=i<reach?-p*1.35:0});
        if(toppling>reach+1.2){toppling=-1;
          doms.forEach(d=>d.mesh.rotation.z=0);
          if(aligned){falls++;aligned=false;
            events.push({type:'judge',label:'WHOLE ARC DOWN '+falls+'/2'});
            if(falls>=2&&st.cool<info.t){st.cool=info.t+8;falls=0;
              award(st,events,3,'DOMINO CHAIN RAN TRUE')}}
          else events.push({type:'judge',label:'CHAIN DIED AT THE GAP - FIX IT FIRST'})}}};
    return st}
  function buildIkebana(){
    const st=modernBase('ikebana','Ikebana Stem Triangle','Lean all three stems to the ghost triangle');
    add(box(17,0.3,17,0xd7ccc8),0,0.15,0);
    add(cyl(2.2,2.6,1.1,0x4e342e),0,0.7,-2);
    const names=['HEAVEN','HUMAN','EARTH'],heights=[5.2,3.8,2.6];
    const colors=[0xec407a,0xffa726,0x66bb6a];
    const stems=names.map((name,i)=>{const x=-2+i*2;
      const g=new THREE.Group();g.position.set(x,1.2,-2);group.add(g);
      const stem=add(cyl(0.09,0.13,heights[i],0x2e7d32),0,heights[i]/2,0,g);
      add(sph(0.55,colors[i],{emissive:colors[i],emissiveIntensity:0.7}),0,heights[i]+0.3,0,g);
      const px=-5+i*5;ringAt(px,5.5,1.9,colors[i]);
      const t=textSprite(name,'#ffffff',1.3);t.position.set(px,2,5.5);group.add(t);
      return{g,px}});
    const targets=[[1,2,0],[3,1,2],[2,3,1]];
    let round=0,done=0,last=-1,msg=0;
    const leans=[0,0,0];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const target=targets[round%targets.length];
      stems.forEach((s,i)=>{s.g.rotation.z=(leans[i]-1.5)*0.28;
        s.g.rotation.x=Math.sin(info.t*1.3+i)*0.03});
      if(info.t>msg){msg=info.t+8;
        events.push({type:'judge',label:'GHOST TRIANGLE LEANS '+target.join('-')+' NOW '+leans.join('-')})}
      let on=-1;stems.forEach((s,i)=>{if(near(hw,s.px,5.5,1.9))on=i});
      if(on>=0&&on!==last){leans[on]=(leans[on]+1)%4;msg=0;
        events.push({type:'judge',label:names[on]+' LEAN '+leans[on]+' OF '+target[on]});
        if(leans.every((v,i)=>v===target[i])){done++;round++;
          events.push({type:'judge',label:'TRIANGLE COMPOSED '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'IKEBANA IN BALANCE')}}}
      last=on};
    return st}
  function buildClepsydra(){
    const st=modernBase('clepsydra','Clepsydra Drip Rate','Match the drip rate, hold it while it fills');
    add(box(17,0.3,17,0x8d6e63),0,0.15,0);
    add(cyl(2.4,1.4,2.6,0xb87333,{emissive:0x6d4c41,emissiveIntensity:0.6}),0,5.2,-3);
    const lower=add(cyl(2.6,2.6,0.4,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:1.2}),0,0.8,-3);
    add(cyl(2.8,2.8,3.2,0x90a4ae,{transparent:true,opacity:0.35}),0,2.2,-3);
    const drip=add(sph(0.28,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:2}),0,3.6,-3);
    const pads=[[-5,'CLOSE',-1,0xef5350],[5,'OPEN',1,0x69f0ae]].map(([x,name,dir,color])=>{
      ringAt(x,5.5,2,color);
      const t=textSprite(name,'#ffffff',1.5);t.position.set(x,2,5.5);group.add(t);
      return{x,dir}});
    const hours=[2,3,1,4];
    let valve=1,fill=0,round=0,done=0,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const target=hours[round%hours.length];
      drip.position.y=3.6-((info.t*(0.4+valve*0.45))%1)*1.8;
      drip.scale.setScalar(valve===0?0.2:1);
      lower.scale.y=0.3+fill*2.4;lower.position.y=0.8+fill*0.9;
      lower.material.emissiveIntensity=valve===target?2:0.8;
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'HOUR WANTS RATE '+target+' VALVE AT '+valve+' FILL '+Math.round(fill*100)+'%'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,5.5,2))on=i});
      if(on>=0&&on!==last){valve=clamp(valve+pads[on].dir,0,4);msg=0;
        events.push({type:'judge',label:'VALVE RATE '+valve+(valve===target?' - MATCHED, HOLD IT':'')})}
      last=on;
      if(valve===target)fill+=info.dt*0.22;
      else fill=Math.max(0,fill-info.dt*0.1);
      if(fill>=1){fill=0;done++;round++;msg=0;
        events.push({type:'judge',label:'HOUR MARK REACHED '+done+'/2'});
        if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
          award(st,events,3,'WATER CLOCK KEEPS TIME')}}};
    return st}
  function buildPressedflower(){
    const st=modernBase('pressedflower','Pressed Flower Press','Stack in order, hold pressure in the band');
    add(box(17,0.3,17,0xa1887f),0,0.15,0);
    add(box(6,0.7,6,0x6d4c41),0,0.6,-2.5);
    const plate=add(box(5.4,0.6,5.4,0x8d6e63),0,2.6,-2.5);
    const bloom=add(sph(0.9,0xec407a,{emissive:0xad1457,emissiveIntensity:0.8}),0,1.3,-2.5);
    const sheet=add(box(4.4,0.16,4.4,0xfff8e1),0,1.05,-2.5);sheet.visible=false;
    const weight=add(box(3,1.1,3,0x546e7a),0,3.6,-2.5);weight.visible=false;
    const steps=[['FLOWER',-6,0xec407a],['PAPER',0,0xfff8e1],['WEIGHT',6,0x90a4ae]];
    steps.forEach(([name,x,color])=>{ringAt(x,5.5,1.9,color);
      const t=textSprite(name,'#ffffff',1.3);t.position.set(x,2,5.5);group.add(t)});
    ringAt(0,-2.5,3.1,0x69f0ae);
    const pressT=textSprite('PRESS','#ffffff',1.4);pressT.position.set(0,4.8,-2.5);group.add(pressT);
    let stage=0,pressure=0,dry=0,done=0,last=-1,msg=0;
    const reset=()=>{stage=0;pressure=0;dry=0;sheet.visible=false;weight.visible=false;
      bloom.scale.setScalar(1)};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      plate.position.y=2.6-pressure*1.1;
      bloom.scale.setScalar(1-dry*0.35);
      bloom.material.emissiveIntensity=pressure>0.4&&pressure<0.85?1.8:0.7;
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:stage<3?'STACK NEXT: '+steps[stage][0]:
          'PRESSURE '+Math.round(pressure*100)+'% BAND 40-85 DRY '+Math.round(dry*100)+'%'})}
      let on=-1;steps.forEach((s,i)=>{if(near(hw,s[1],5.5,1.9))on=i});
      if(on>=0&&on!==last&&stage<3){
        if(on===stage){stage++;msg=0;
          if(stage===2)sheet.visible=true;
          if(stage===3)weight.visible=true;
          events.push({type:'judge',label:steps[on][0]+' LAID '+(stage<3?'NEXT '+steps[stage][0]:'NOW WORK THE PRESS RING')})}
        else{events.push({type:'judge',label:'WRONG ORDER - SPECIMEN RUINED, RESTACK'});reset()}}
      last=on;
      if(stage>=3){
        if(near(hw,0,-2.5,3.1))pressure=Math.min(1.15,pressure+info.dt*0.3);
        else pressure=Math.max(0,pressure-info.dt*0.22);
        if(pressure>0.4&&pressure<0.85)dry+=info.dt*0.2;
        if(pressure>=1.1){events.push({type:'judge',label:'CRUSHED - PETALS RUINED, RESTACK'});reset()}
        else if(dry>=1){done++;reset();msg=0;
          events.push({type:'judge',label:'SPECIMEN DRY AND FLAT '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'HERBARIUM PAGE TRUE')}}}};
    return st}
  function buildDivingbell(){
    const st=modernBase('divingbell','Diving Bell Air','Pearls are deep, air is not - surface to refill');
    const sea=add(box(17,0.5,17,0x0277bd,{emissive:0x01579b,emissiveIntensity:0.7,transparent:true,opacity:0.85}),0,0.4,0);
    add(box(1,6,1,0x6d4c41),-7.5,3,-6);add(box(8,0.7,1,0x8d6e63),-3.5,6.2,-6);
    const bell=add(cyl(1.5,2.1,2.6,0xb87333,{emissive:0x6d4c41,emissiveIntensity:0.7}),0,3.4,-2);
    const rope=add(cyl(0.08,0.08,3,0xfff8e1),0,5.6,-2);
    const pearlDepths=[3,6,9];
    const pearls=pearlDepths.map((d,i)=>{const x=-4.5+i*4.5;
      const p=add(sph(0.55,0xfff8e1,{emissive:0xffd166,emissiveIntensity:1.6}),x,0.9,2.5);
      ringAt(x,2.5,1.7,0xffd166);
      const t=textSprite('PEARL '+(i+1),'#ffffff',1.2);t.position.set(x,2.2,2.5);group.add(t);
      return{x,mesh:p,got:false}});
    const pads=[[-5.5,'UP',-1,0x69f0ae],[5.5,'DOWN',1,0xef5350]].map(([x,name,dir,color])=>{
      ringAt(x,6.5,2,color);
      const t=textSprite(name,'#ffffff',1.5);t.position.set(x,2,6.5);group.add(t);
      return{x,dir}});
    ringAt(0,-2,2.6,0x4fc3f7);
    let depth=0,air=100,done=0,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      pads.forEach(p=>{if(near(hw,p.x,6.5,2))depth=clamp(depth+p.dir*info.dt*2.2,0,10)});
      if(depth<0.4)air=Math.min(100,air+info.dt*45);
      else air-=(2.5+depth*0.85)*info.dt;
      bell.position.y=3.4-depth*0.24;rope.scale.y=1+depth*0.22;rope.position.y=5.6-depth*0.1;
      sea.material.emissiveIntensity=0.6+Math.sin(info.t*3)*0.2;
      pearls.forEach((p,i)=>{p.mesh.visible=!p.got;
        p.mesh.material.emissiveIntensity=Math.abs(depth-pearlDepths[i])<1.1?2.6:1.1});
      if(info.t>msg){msg=info.t+5;
        events.push({type:'judge',label:'DEPTH '+depth.toFixed(1)+' AIR '+Math.max(0,Math.round(air))+'% PEARLS AT 3 6 9'})}
      pearls.forEach((p,i)=>{
        if(!p.got&&Math.abs(depth-pearlDepths[i])<1.1&&near(hw,p.x,2.5,1.7)){
          p.got=true;done++;msg=0;
          events.push({type:'judge',label:'PEARL '+(i+1)+' GATHERED AT DEPTH '+pearlDepths[i]+' '+done+'/3'});
          if(done>=3){pearls.forEach(q=>q.got=false);done=0;
            if(st.cool<info.t){st.cool=info.t+8;
              award(st,events,3,'BELL CREW RICH AND BREATHING')}}}});
      if(air<=0){air=55;depth=0;msg=0;
        events.push({type:'judge',label:'AIR SPENT - EMERGENCY HAUL TO THE SURFACE'})}};
    return st}
  function buildDreamcatcher(){
    const st=modernBase('dreamcatcher','Dreamcatcher Weave','Weave spoke by spoke in angular order');
    add(box(17,0.3,17,0x311b92),0,0.15,0);
    const hoop=add(torus(4.6,0.22,0x8d6e63,{emissive:0xffd166,emissiveIntensity:0.6}),0,5,-3);
    const web=add(torus(3.4,0.07,0xe1bee7,{emissive:0xba68c8,emissiveIntensity:1.2}),0,5,-3);
    const spokes=[];
    for(let i=0;i<8;i++){const a=i*Math.PI/4;
      const x=Math.sin(a)*6.2,z=Math.cos(a)*6.2-0.5;
      const ring=ringAt(x,z,1.55,0xba68c8);
      add(sph(0.34,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.9}),x,0.9,z);
      spokes.push({x,z,ring})}
    let next=0,ringNo=0,done=0,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hoop.rotation.z=Math.sin(info.t*0.8)*0.05;
      web.scale.setScalar(1-ringNo*0.3-next*0.02);
      spokes.forEach((s,i)=>s.ring.material.emissiveIntensity=
        i===next?2.6:i<next?1.2:0.45);
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'RING '+(ringNo+1)+' WEAVE SPOKE '+(next+1)+'/8 - FOLLOW THE BRIGHT RING'})}
      let on=-1;spokes.forEach((s,i)=>{if(near(hw,s.x,s.z,1.55))on=i});
      if(on>=0&&on!==last){
        if(on===next){next++;msg=0;
          events.push({type:'judge',label:'STITCH '+(next)+'/8 ON RING '+(ringNo+1)});
          if(next>=8){next=0;ringNo++;
            events.push({type:'judge',label:'WEB RING '+(ringNo)+'/2 CLOSED'});
            if(ringNo>=2){ringNo=0;done++;
              if(st.cool<info.t){st.cool=info.t+8;
                award(st,events,3,'DREAMCATCHER WOVEN TRUE')}}}}
        else{next=Math.max(0,next-1);msg=0;
          events.push({type:'judge',label:'TANGLED - LAST STITCH UNRAVELS'})}}
      last=on};
    return st}

  // ----- night swarm 2026-12-27 12:24: six more new mechanics -----
  function buildDocking(){
    const st=modernBase('docking','Satellite Docking RCS','Null speed and offset, then capture soft');
    add(box(17,0.3,17,0x0d1b2a),0,0.15,0);
    add(cyl(1.6,1.6,4.5,0x90a4ae,{emissive:0x546e7a,emissiveIntensity:0.6}),5.5,3.2,-3).rotation.z=Math.PI/2;
    add(box(0.3,3.4,5.5,0x1565c0,{emissive:0x0d47a1,emissiveIntensity:0.8}),5.5,3.2,-6.5);
    const capture=add(torus(1.5,0.16,0x69f0ae,{emissive:0x00c853,emissiveIntensity:1.4}),2.8,3.2,-3);
    capture.rotation.y=Math.PI/2;
    const capsule=new THREE.Group();group.add(capsule);
    add(cone(0.9,1.8,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.7}),0,0,0,capsule).rotation.z=-Math.PI/2;
    add(cyl(0.75,0.75,1.4,0xeceff1),-1.2,0,0,capsule).rotation.z=Math.PI/2;
    const pads=[[-5.5,'THRUST',0x69f0ae],[0,'BRAKE',0xef5350],[5.5,'NUDGE',0x4fc3f7]].map(([x,name,color])=>{
      ringAt(x,5.5,1.9,color);
      const t=textSprite(name,'#ffffff',1.3);t.position.set(x,2,5.5);group.add(t);
      return{x,name}});
    let range=9,speed=0.4,offset=2.2,done=0,msg=0,last=-1;
    const reset=()=>{range=9;speed=0.4;offset=(done%2? -2.4:2.2)};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,5.5,1.9))on=i});
      if(on===0)speed=Math.min(3,speed+info.dt*1.6);
      if(on===1)speed=Math.max(-0.6,speed-info.dt*1.8);
      if(on===2)offset+= (offset>0?-1:1)*info.dt*1.7;
      if(on>=0&&on!==last)events.push({type:'judge',label:pads[on].name+' PULSE'});
      last=on;
      range-=speed*info.dt;
      offset+=Math.sin(info.t*0.7)*info.dt*0.12;
      capsule.position.set(2.8-range*0.95,3.2+offset*0.55,-3+offset*0.4);
      capsule.rotation.x=offset*0.12;
      capture.material.emissiveIntensity=(Math.abs(offset)<0.6&&speed>0.3&&speed<1.2)?2.6:1.1;
      if(info.t>msg){msg=info.t+5;
        events.push({type:'judge',label:'RANGE '+range.toFixed(1)+' SPEED '+speed.toFixed(2)+' OFFSET '+offset.toFixed(1)+' SOFT: SPEED 0.3-1.2 OFFSET UNDER 0.6'})}
      if(range<=0.2){
        if(speed>=0.3&&speed<=1.2&&Math.abs(offset)<0.6){done++;msg=0;
          events.push({type:'judge',label:'SOFT CAPTURE '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'DOCKED SOFT AND TRUE')}}
        else events.push({type:'judge',label:speed>1.2?'TOO FAST - BOUNCED OFF THE RING':'LATCHES MISSED - OFFSET OR SPEED WRONG'});
        reset()}
      if(range>11){events.push({type:'judge',label:'DRIFTED AWAY - STATION KEEPING RESET'});reset()}};
    return st}
  function buildGelbands(){
    const st=modernBase('gelbands','Gel Electrophoresis Bands','Separate by size, stop the target in the gate');
    add(box(17,0.3,17,0x263238),0,0.15,0);
    add(box(11,0.5,7,0xb2ebf2,{transparent:true,opacity:0.55,emissive:0x4fc3f7,emissiveIntensity:0.5}),0,0.8,-2.5);
    const sizes=[1,2,3,5],colors=[0x69f0ae,0xffd166,0xec407a,0xba68c8];
    const bands=sizes.map((s,i)=>{const x=-4.5+i*3;
      add(box(1.6,0.35,0.7,0x37474f),x,1.15,-5.4);
      const b=add(box(1.7,0.45,0.55,colors[i],{emissive:colors[i],emissiveIntensity:1.5}),x,1.25,-5);
      const t=textSprite(s+'kb','#ffffff',1.1);t.position.set(x,2.2,-5.6);group.add(t);
      return{x,mesh:b,speed:1.5/s}});
    add(box(11,0.25,0.5,0x69f0ae,{emissive:0x00c853,emissiveIntensity:1.8}),0,1.2,1.2);
    const gateT=textSprite('GATE','#ffffff',1.3);gateT.position.set(0,2.4,1.2);group.add(gateT);
    const pads=[[-5,'VOLT+',0x69f0ae],[0,'STOP',0xef5350],[5,'VOLT-',0xffd166]].map(([x,name,color])=>{
      ringAt(x,5.5,1.9,color);
      const t=textSprite(name,'#ffffff',1.3);t.position.set(x,2,5.5);group.add(t);
      return{x,name}});
    let volt=0,run=0,done=0,last=-1,msg=0;
    const reset=()=>{volt=0;run=0};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,5.5,1.9))on=i});
      if(on>=0&&on!==last){
        if(on===0)volt=Math.min(4,volt+1);
        if(on===2)volt=Math.max(0,volt-1);
        if(on===1){const tz=-5+bands[1].speed*run;
          if(tz>0.3&&tz<2.1){done++;
            events.push({type:'judge',label:'TARGET BAND IN THE GATE '+done+'/2'});
            if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
              award(st,events,3,'GEL READ CLEAN')}}
          else events.push({type:'judge',label:tz<=0.3?'STOPPED EARLY - BANDS NOT SEPARATED':'TARGET OVERRAN THE GATE'});
          reset()}
        else events.push({type:'judge',label:'FIELD AT '+volt});
        msg=0}
      last=on;
      run+=volt*info.dt*0.55;
      bands.forEach(b=>{b.mesh.position.z=Math.min(2.2,-5+b.speed*run);
        b.mesh.material.emissiveIntensity=volt>0?2.2:1.2});
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'VOLT '+volt+' TARGET 2kb AT '+(-5+bands[1].speed*run).toFixed(1)+' GATE 0.3 TO 2.1'})}
      if(-5+bands[1].speed*run>3.4){events.push({type:'judge',label:'TARGET RAN OFF THE GEL - SAMPLE LOST'});reset()}};
    return st}
  function buildPcrcycle(){
    const st=modernBase('pcrcycle','PCR Thermocycle Stages','95 denature, 55 anneal, 72 extend, hold each');
    add(box(17,0.3,17,0x37474f),0,0.15,0);
    const block=add(box(6,1.6,4.5,0x78909c,{emissive:0x455a64,emissiveIntensity:0.7}),0,1.2,-3);
    const tubes=[];
    for(let i=0;i<6;i++){const t=add(cyl(0.32,0.22,1.3,0xb2ebf2,{emissive:0x4fc3f7,emissiveIntensity:0.8}),-2.2+i*0.9,2.5,-3);tubes.push(t)}
    const stages=[['95 DENATURE',-5.5,0xef5350],['55 ANNEAL',0,0x4fc3f7],['72 EXTEND',5.5,0xffa726]];
    stages.forEach(([name,x,color])=>{ringAt(x,5,1.9,color);
      const t=textSprite(name,'#ffffff',1.15);t.position.set(x,2,5);group.add(t)});
    let stage=0,hold=0,cycles=0,copies=1,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      let on=-1;stages.forEach((s,i)=>{if(near(hw,s[1],5,1.9))on=i});
      block.material.emissive.setHex(stages[stage][2]);
      block.material.emissiveIntensity=0.6+hold*1.6;
      tubes.forEach((t,i)=>{t.material.emissiveIntensity=0.5+Math.min(2,copies/8)+Math.sin(info.t*3+i)*0.15});
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'NEXT '+stages[stage][0]+' HOLD '+Math.round(hold*100)+'% COPIES x'+copies+' CYCLES '+cycles+'/3'})}
      if(on>=0&&on!==stage&&on!==last){hold=0;msg=0;
        events.push({type:'judge',label:'WRONG TEMPERATURE - PRIMERS WASTED, HOLD RESET'})}
      last=on;
      if(on===stage){hold+=info.dt*0.45;
        if(hold>=1){hold=0;stage++;msg=0;
          if(stage>=3){stage=0;cycles++;copies*=2;
            events.push({type:'judge',label:'CYCLE '+cycles+'/3 DONE - COPIES DOUBLED TO x'+copies});
            if(cycles>=3){cycles=0;copies=1;
              if(st.cool<info.t){st.cool=info.t+8;
                award(st,events,3,'AMPLIFIED ENOUGH COPIES')}}}
          else events.push({type:'judge',label:'STAGE HELD - NEXT '+stages[stage][0]})}}
      else hold=Math.max(0,hold-info.dt*0.25)};
    return st}
  function buildPacketttl(){
    const st=modernBase('packetttl','Packet Routing TTL','Reach the destination before TTL hits zero');
    add(box(17,0.3,17,0x1a237e),0,0.15,0);
    const nodes=[[-6,4,'SRC'],[-3,0,'A'],[0,4,'B'],[0,-1,'C'],[3,1,'D'],[6,-3,'DST'],[-3,-5,'E'],[3,-5,'F']];
    const links=[[0,1],[0,2],[1,3],[2,3],[2,4],[3,4],[3,6],[4,5],[6,7],[7,5],[1,6]];
    links.forEach(([a,b])=>{const A=nodes[a],B=nodes[b];
      const len=Math.hypot(B[0]-A[0],B[1]-A[1]);
      const m=add(box(len,0.14,0.22,0x5c6bc0,{emissive:0x3949ab,emissiveIntensity:0.9}),(A[0]+B[0])/2,0.7,(A[1]+B[1])/2);
      m.rotation.y=-Math.atan2(B[1]-A[1],B[0]-A[0])});
    const meshes=nodes.map(([x,z,name],i)=>{
      const ring=ringAt(x,z,1.55,i===0?0x69f0ae:i===5?0xffd166:0x4fc3f7);
      add(sph(0.5,0xe3f2fd,{emissive:0x4fc3f7,emissiveIntensity:1.2}),x,1.5,z);
      const t=textSprite(name,'#ffffff',1.15);t.position.set(x,2.6,z);group.add(t);
      return ring});
    const packet=add(box(0.8,0.8,0.8,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.8}),-6,2.6,4);
    let at=0,ttl=5,done=0,last=-1,msg=0;
    const reset=()=>{at=0;ttl=Math.max(3,5-done)};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      packet.position.set(nodes[at][0],2.6+Math.sin(info.t*4)*0.18,nodes[at][1]);
      packet.rotation.y=info.t*2;
      meshes.forEach((r,i)=>r.material.emissiveIntensity=i===at?2.6:0.7);
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'PACKET AT '+nodes[at][2]+' TTL '+ttl+' REACH DST, EACH HOP COSTS 1'})}
      let on=-1;nodes.forEach((n,i)=>{if(near(hw,n[0],n[1],1.55))on=i});
      if(on>=0&&on!==last&&on!==at){
        if(links.some(([a,b])=>(a===at&&b===on)||(b===at&&a===on))){
          at=on;ttl--;msg=0;
          if(at===5&&ttl>=0){done++;
            events.push({type:'judge',label:'PACKET DELIVERED WITH TTL '+ttl+' LEFT '+done+'/2'});
            if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
              award(st,events,3,'ROUTED INSIDE THE HOP BUDGET')}
            reset()}
          else if(ttl<0){events.push({type:'judge',label:'TTL EXPIRED - PACKET DROPPED, RETRANSMIT'});reset()}
          else events.push({type:'judge',label:'HOP TO '+nodes[at][2]+' TTL '+ttl})}
        else events.push({type:'judge',label:'NO LINK FROM '+nodes[at][2]+' TO '+nodes[on][2]})}
      last=on};
    return st}
  function buildPlanetarium(){
    const st=modernBase('planetarium','Planetarium Dome Align','Azimuth and tilt until the stars lock');
    add(box(17,0.3,17,0x12082b),0,0.15,0);
    const dome=add(sph(7.5,0x283593,{transparent:true,opacity:0.32,emissive:0x1a237e,emissiveIntensity:0.7,side:THREE.DoubleSide}),0,1,-2);
    dome.scale.y=0.72;
    const proj=new THREE.Group();proj.position.set(0,1,-2);group.add(proj);
    add(cyl(0.9,1.2,1.4,0x546e7a),0,0.7,0,proj);
    const ball=add(sph(1.05,0x37474f,{emissive:0xffd166,emissiveIntensity:0.8}),0,2,0,proj);
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2;
      add(sph(0.13,0xfff8e1,{emissive:0xffd166,emissiveIntensity:2}),Math.cos(a)*1.05,2+Math.sin(i*2.3)*0.7,Math.sin(a)*1.05,proj)}
    const ghost=new THREE.Group();group.add(ghost);
    const starOff=[[-1.4,0.6],[0,1.3],[1.3,0.4],[0.5,-0.9],[-0.9,-0.7]];
    const ghostStars=starOff.map(([dx,dy])=>add(sph(0.34,0xba68c8,{emissive:0x7b1fa2,emissiveIntensity:1.4}),dx,dy,0,ghost));
    const throwStars=starOff.map(([dx,dy])=>add(sph(0.26,0xfff8e1,{emissive:0xffd166,emissiveIntensity:2}),dx,dy,0.4,ghost));
    const pads=[[-5,'AZIMUTH',0x4fc3f7],[5,'TILT',0xffa726]].map(([x,name,color])=>{
      ringAt(x,6,2,color);
      const t=textSprite(name,'#ffffff',1.35);t.position.set(x,2,6);group.add(t);
      return{x,name}});
    const targets=[[2,1],[-3,2],[1,-2],[-2,-1]];
    let az=0,tilt=0,round=0,done=0,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const target=targets[round%targets.length];
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,2))on=i});
      if(on>=0&&on!==last){
        if(on===0)az=az>=4?-4:az+1;else tilt=tilt>=3?-3:tilt+1;
        msg=0;
        events.push({type:'judge',label:pads[on].name+' NOW '+(on===0?az:tilt)});
        if(az===target[0]&&tilt===target[1]){done++;round++;
          events.push({type:'judge',label:'CONSTELLATION LOCKED '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'DOME SHOW IN REGISTER')}}}
      last=on;
      proj.rotation.y=az*0.35;ball.rotation.x=tilt*0.3;
      ghost.position.set(target[0]*1.15,4.6+target[1]*0.85,-6.4);
      throwStars.forEach((s,i)=>{s.position.x=starOff[i][0]+(az-target[0])*0.55;
        s.position.y=starOff[i][1]+(tilt-target[1])*0.5;
        s.material.emissiveIntensity=(az===target[0]&&tilt===target[1])?3:1.6});
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'AZ ERROR '+(target[0]-az)+' TILT ERROR '+(target[1]-tilt)+' PADS STEP AND WRAP'})}};
    return st}
  function buildRopebridge(){
    const st=modernBase('ropebridge','Rope Bridge Tension','Keep the sag in band while the deer crosses');
    add(box(17,0.3,17,0x33691e),0,0.15,0);
    add(box(15,0.4,4.5,0x0277bd,{emissive:0x01579b,emissiveIntensity:0.8}),0,0.35,0);
    add(box(2.5,3.2,6,0x6d4c41),-7,1.8,0);add(box(2.5,3.2,6,0x6d4c41),7,1.8,0);
    const planks=[];
    for(let i=0;i<11;i++){const x=-6+i*1.2;
      planks.push({x,mesh:add(box(1.05,0.22,2.6,0xa1887f),x,3.4,0)})}
    const deer=new THREE.Group();group.add(deer);
    add(box(1.5,0.85,0.7,0x8d6e63),0,0.9,0,deer);
    add(box(0.55,0.55,0.5,0xa1887f),0.95,1.45,0,deer);
    add(cyl(0.06,0.1,1.1,0xd7ccc8),1.05,2.2,0.25,deer).rotation.z=-0.5;
    add(cyl(0.06,0.1,1.1,0xd7ccc8),1.05,2.2,-0.25,deer).rotation.z=-0.5;
    [[-0.55,0.25],[0.55,0.25],[-0.55,-0.25],[0.55,-0.25]].forEach(([x,z])=>
      add(cyl(0.11,0.11,0.95,0x6d4c41),x,0.2,z,deer));
    const pads=[[-5,'LEFT',0x69f0ae],[5,'RIGHT',0xffa726]].map(([x,name,color])=>{
      ringAt(x,6,2,color);
      const t=textSprite(name,'#ffffff',1.4);t.position.set(x,2,6);group.add(t);
      return{x,name}});
    let pos=0,left=0.5,right=0.5,done=0,msg=0,heavy=1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      pads.forEach((p,i)=>{if(near(hw,p.x,6,2)){
        if(i===0)left=Math.min(1,left+info.dt*0.55);
        else right=Math.min(1,right+info.dt*0.55)}});
      left=Math.max(0,left-info.dt*0.06);right=Math.max(0,right-info.dt*0.06);
      pos+=info.dt*0.055;
      const load=Math.sin(Math.min(1,pos)*Math.PI)*heavy;
      const sag=load*1.5-(left+right)*0.85+0.35;
      const tilt=(right-left)*0.9;
      planks.forEach(p=>{const k=1-Math.pow(p.x/6.5,2);
        p.mesh.position.y=3.4-sag*k+tilt*(p.x/6);
        p.mesh.rotation.z=tilt*0.22});
      const dx=-6+pos*12;
      deer.position.set(dx,3.55-sag*(1-Math.pow(dx/6.5,2))+tilt*(dx/6),0);
      deer.rotation.z=tilt*0.2;
      if(info.t>msg){msg=info.t+5;
        events.push({type:'judge',label:'SAG '+sag.toFixed(2)+' BAND -0.1 TO 0.55 LEFT '+Math.round(left*100)+'% RIGHT '+Math.round(right*100)+'%'})}
      if(sag>1.15||sag<-0.75){pos=0;left=0.5;right=0.5;msg=0;
        events.push({type:'judge',label:sag>1.15?'DECK DIPPED TO THE RIVER - CROSSING RESTARTS':'ROPES OVER-TIGHT - PLANKS FLIPPED, RESTART'})}
      if(pos>=1){pos=0;done++;heavy=1.35;msg=0;
        events.push({type:'judge',label:'DEER CROSSED '+done+'/2'});
        if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;heavy=1;
          award(st,events,3,'BRIDGE HELD BOTH CROSSINGS')}}};
    return st}

  // ----- night swarm 2026-12-27 13:16: six more new mechanics -----
  function buildCalligraphy(){
    const st=modernBase('calligraphy','Calligraphy Stroke Order','Stroke start to end, in order, no smears');
    add(box(17,0.3,17,0xf5eeda),0,0.15,0);
    add(box(13,0.22,11,0xfffaf0),0,0.42,-1.5);
    const pts=[[-5,-5.5],[5,-5.5],[-4,-2.5],[4,-2.5],[0,-6],[0,1],[-4.5,2.5],[4.5,2.5]];
    const bars=[];
    for(let i=0;i<4;i++){const A=pts[i*2],B=pts[i*2+1];
      const len=Math.hypot(B[0]-A[0],B[1]-A[1]);
      const m=add(box(len,0.5,0.85,0x37474f,{emissive:0x111111,emissiveIntensity:0.4}),(A[0]+B[0])/2,0.85,(A[1]+B[1])/2);
      m.rotation.y=-Math.atan2(B[1]-A[1],B[0]-A[0]);bars.push(m)}
    const rings=pts.map(([x,z],i)=>{const r=ringAt(x,z,1.35,i%2?0xef5350:0x69f0ae);
      const t=textSprite((Math.floor(i/2)+1)+(i%2?'E':'S'),'#263238',1.15);t.position.set(x,2,z);group.add(t);return r});
    const brush=add(cone(0.55,2.4,0x263238,{emissive:0x000000,emissiveIntensity:0.3}),0,2.4,5.5);
    brush.rotation.x=Math.PI;
    let idx=0,done=0,last=-1,msg=0;
    const order=()=>[0,1,2,3,4,5,6,7].map(i=>done%2?7-i:i);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      brush.position.x=hw.x;brush.position.z=hw.z;
      rings.forEach((r,i)=>r.material.emissiveIntensity=i===order()[idx]?2.8:0.6);
      bars.forEach((b,i)=>{const painted=order().slice(0,idx).includes(i*2)&&order().slice(0,idx).includes(i*2+1);
        b.material.emissive.setHex(painted?0x263238:0x111111);
        b.material.emissiveIntensity=painted?1.6:0.35;b.scale.y=painted?1.5:0.7});
      if(info.t>msg){msg=info.t+6;const n=order()[idx];
        events.push({type:'judge',label:'NEXT PAD '+(Math.floor(n/2)+1)+(n%2?' END':' START')+' CHARACTER '+(done+1)+'/2'+(done%2?' REVERSE ORDER':'')})}
      let on=-1;pts.forEach((p,i)=>{if(near(hw,p[0],p[1],1.35))on=i});
      if(on>=0&&on!==last){
        if(on===order()[idx]){idx++;msg=0;
          events.push({type:'judge',label:'STROKE PAD '+idx+'/8 INKED'});
          if(idx>=8){idx=0;done++;
            events.push({type:'judge',label:'CHARACTER CLEAN '+done+'/2'});
            if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
              award(st,events,3,'STROKE ORDER PERFECT')}}}
        else if(idx>0){idx=on===order()[0]?1:0;msg=0;
          events.push({type:'judge',label:'OUT OF ORDER - CHARACTER SMEARED, BLANK PAPER'})}}
      last=on};
    return st}
  function buildHeadway(){
    const st=modernBase('headway','Subway Headway Dispatch','Hold fast trains, even the gaps');
    add(box(17,0.3,17,0x263238),0,0.15,0);
    add(torus(6.2,0.32,0x90a4ae,{emissive:0x546e7a,emissiveIntensity:0.7}),0,0.7,-1).rotation.x=Math.PI/2;
    add(torus(6.2,0.14,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.9}),0,1.05,-1).rotation.x=Math.PI/2;
    const colors=[0x69f0ae,0xffd166,0x4fc3f7];
    const trains=colors.map((c,i)=>{const g=new THREE.Group();group.add(g);
      add(box(2.6,1.1,1.2,c,{emissive:c,emissiveIntensity:0.55}),0,0,0,g);
      add(box(2.2,0.55,1.0,0xeceff1),0,0.8,0,g);
      const t=textSprite('T'+(i+1),'#ffffff',1.2);t.position.set(0,2,0);g.add(t);
      return g});
    const pads=colors.map((c,i)=>{const x=-5.5+i*5.5;ringAt(x,6.2,1.8,c);
      const t=textSprite('HOLD '+(i+1),'#ffffff',1.2);t.position.set(x,2,6.2);group.add(t);return x});
    let ang=[0,2.1,4.2],speed=[0.34,0.26,0.2],even=0,done=0,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      pads.forEach((x,i)=>{if(!near(hw,x,6.2,1.8))ang[i]=(ang[i]+speed[i]*info.dt)%(Math.PI*2)});
      trains.forEach((g,i)=>{g.position.set(Math.cos(ang[i])*6.2,1.45,-1+Math.sin(ang[i])*6.2);
        g.rotation.y=-ang[i]});
      const sorted=[...ang].sort((a,b)=>a-b);
      const gaps=[sorted[1]-sorted[0],sorted[2]-sorted[1],sorted[0]+Math.PI*2-sorted[2]];
      const spread=Math.max(...gaps)-Math.min(...gaps);
      if(spread<0.55){even+=info.dt;
        if(even>=5){even=0;done++;msg=0;
          events.push({type:'judge',label:'EVEN HEADWAYS HELD '+done+'/2'});
          if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;
            award(st,events,3,'LINE RUNNING EVEN')}}}
      else even=Math.max(0,even-info.dt*0.7);
      if(info.t>msg){msg=info.t+5;
        events.push({type:'judge',label:'GAPS '+gaps.map(g=>(g*3).toFixed(0)+'s').join(' ')+' EVEN '+(even*20).toFixed(0)+'% HOLD THE FAST TRAIN'})}};
    return st}
  function buildChangering(){
    const st=modernBase('changering','Bell Change Ringing','Neighbour swaps only, ring the target order');
    add(box(17,0.3,17,0x3e2723),0,0.15,0);
    add(box(15,0.8,1,0x6d4c41),0,6.4,-3);
    const colors=[0xffd166,0x69f0ae,0x4fc3f7,0xec407a];
    const bells=colors.map((c,i)=>{const g=new THREE.Group();group.add(g);
      add(cyl(0.12,0.12,2.6,0xd7ccc8),0,1.6,0,g);
      add(cone(1.05,1.7,c,{emissive:c,emissiveIntensity:0.65}),0,-0.2,0,g);
      add(sph(0.34,0xfff8e1,{emissive:0xffd166,emissiveIntensity:1.2}),0,-1.25,0,g);
      const t=textSprite(String(i+1),'#ffffff',1.3);t.position.set(0,0.9,0.9);g.add(t);
      return g});
    const pads=[[-4.5,'SWAP 1-2'],[0,'SWAP 2-3'],[4.5,'SWAP 3-4']].map(([x,name])=>{
      ringAt(x,5.5,1.9,0xffd166);
      const t=textSprite(name,'#ffffff',1.2);t.position.set(x,2,5.5);group.add(t);return{x,name}});
    const targets=[[1,3,0,2],[2,0,3,1]];
    let order=[0,1,2,3],round=0,swaps=0,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      order.forEach((bell,pos)=>{bells[bell].position.set(-5.4+pos*3.6,4.9+Math.sin(info.t*2.2+pos)*0.14,-3);
        bells[bell].rotation.z=Math.sin(info.t*2.2+pos)*0.18});
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'ORDER '+order.map(b=>b+1).join('-')+' TARGET '+targets[round%2].map(b=>b+1).join('-')+' SWAPS '+swaps})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,5.5,1.9))on=i});
      if(on>=0&&on!==last){const a=order[on];order[on]=order[on+1];order[on+1]=a;swaps++;msg=0;
        events.push({type:'judge',label:'ROW '+order.map(b=>b+1).join('-')});
        if(order.join()===targets[round%2].join()){round++;swaps=0;
          events.push({type:'judge',label:'TARGET ORDER RUNG '+round+'/2'});
          if(round>=2&&st.cool<info.t){st.cool=info.t+8;round=0;order=[0,1,2,3];
            award(st,events,3,'CHANGES RUNG TRUE')}}}
      last=on};
    return st}
  function buildLifostack(){
    const st=modernBase('lifostack','LIFO Crate Bay','Pop aside, take the buried crate, push back');
    add(box(17,0.3,17,0x37474f),0,0.15,0);
    add(box(3.4,0.4,3.4,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.6}),-4,0.5,-2.5);
    add(box(3.4,0.4,3.4,0x4fc3f7,{emissive:0x0277bd,emissiveIntensity:0.6}),2.5,0.5,-2.5);
    const bayT=textSprite('BAY','#ffffff',1.4);bayT.position.set(-4,2.2,-5.4);group.add(bayT);
    const sideT=textSprite('SIDE','#ffffff',1.4);sideT.position.set(2.5,2.2,-5.4);group.add(sideT);
    const colors=[0xef5350,0xffa726,0x69f0ae,0xba68c8];
    const crates=colors.map((c,i)=>{const g=new THREE.Group();group.add(g);
      add(box(2.2,1.5,2.2,c,{emissive:c,emissiveIntensity:0.45}),0,0,0,g);
      const t=textSprite('ABCD'[i],'#ffffff',1.5);t.position.set(0,0,1.3);g.add(t);
      return g});
    const pads=[[-5.5,'POP',0xffd166],[0,'TAKE',0x69f0ae],[5.5,'PUSH',0x4fc3f7]].map(([x,name,color])=>{
      ringAt(x,5.5,1.9,color);
      const t=textSprite(name,'#ffffff',1.3);t.position.set(x,2,5.5);group.add(t);return{x,name}});
    const tickets=[1,2];
    let bay=[0,1,2,3],side=[],done=0,last=-1,msg=0;
    const place=()=>{bay.forEach((c,i)=>crates[c].position.set(-4,1.45+i*1.55,-2.5));
      side.forEach((c,i)=>crates[c].position.set(2.5,1.45+i*1.55,-2.5))};
    place();
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const want=tickets[done%2];
      crates.forEach((g,i)=>g.children[0].material.emissiveIntensity=i===want?1.7:0.45);
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'TICKET WANTS CRATE '+'ABCD'[want]+' BAY TOP '+(bay.length?'ABCD'[bay[bay.length-1]]:'EMPTY')+' SIDE '+side.length})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,5.5,1.9))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(bay.length){side.push(bay.pop());
            events.push({type:'judge',label:'POPPED TO SIDE PILE'})}
          else events.push({type:'judge',label:'BAY EMPTY - NOTHING TO POP'})}
        if(on===2){if(side.length){bay.push(side.pop());
            events.push({type:'judge',label:'PUSHED BACK ONTO BAY'})}
          else events.push({type:'judge',label:'SIDE PILE EMPTY'})}
        if(on===1){
          if(bay.length&&bay[bay.length-1]===want){bay.pop();crates[want].position.set(6.8,1.2,-4+done*2.6);done++;
            events.push({type:'judge',label:'CRATE '+'ABCD'[want]+' SHIPPED '+done+'/2 PUSH THE SIDE PILE BACK'});
            if(done>=2&&st.cool<info.t){st.cool=info.t+8;done=0;bay=[0,1,2,3];side=[];
              award(st,events,3,'BAY RESTORED IN ORDER')}}
          else events.push({type:'judge',label:'WANTED CRATE IS BURIED - POP FIRST'})}
        place()}
      last=on};
    return st}
  function buildMorsekey(){
    const st=modernBase('morsekey','Morse Telegraph Key','Short dwell dot, long dwell dash');
    add(box(17,0.3,17,0x263238),0,0.15,0);
    add(box(8,1,4.5,0x6d4c41),0,0.9,-3.5);
    const lever=new THREE.Group();lever.position.set(0,1.7,-3.5);group.add(lever);
    add(box(4.6,0.35,0.8,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.7}),0,0.3,0,lever);
    add(cyl(0.75,0.9,0.55,0x37474f),-2,0.75,0,lever);
    const lamp=add(sph(0.85,0xfff8e1,{emissive:0xffd166,emissiveIntensity:0.5}),5.5,3,-3.5);
    add(cyl(0.16,0.22,2.4,0x546e7a),5.5,1.4,-3.5);
    ringAt(0,4.5,2.6,0xffd166);
    const keyT=textSprite('KEY','#ffffff',1.6);keyT.position.set(0,2,4.5);group.add(keyT);
    const letters=[['S','...'],['O','---'],['A','.-'],['R','.-.']];
    let round=0,keyed='',pressAt=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const on=near(hw,0,4.5,2.6);
      lever.rotation.z=on?-0.14:0.05;
      lamp.material.emissiveIntensity=on?3:0.5;
      if(info.t>msg){msg=info.t+6;const L=letters[round%letters.length];
        events.push({type:'judge',label:'SEND '+L[0]+' = '+L[1]+' KEYED '+(keyed||'-')+' SHORT DOT LONG DASH'})}
      if(on&&pressAt<0)pressAt=info.t;
      if(!on&&pressAt>=0){const dur=info.t-pressAt;pressAt=-1;msg=0;
        keyed+=dur<0.45?'.':'-';
        const L=letters[round%letters.length];
        if(!L[1].startsWith(keyed)){keyed='';
          events.push({type:'judge',label:'GARBLED - WIRE ASKS FOR '+L[0]+' AGAIN'})}
        else if(keyed===L[1]){keyed='';round++;
          events.push({type:'judge',label:'LETTER '+L[0]+' RECEIVED '+Math.min(round,3)+'/3'});
          if(round>=3&&st.cool<info.t){st.cool=info.t+8;round=0;
            award(st,events,3,'MESSAGE KEYED CLEAN')}}
        else events.push({type:'judge',label:'KEYED '+keyed+' OF '+L[1]})}};
    return st}
  function buildTacking(){
    const st=modernBase('tacking','Sail Tacking Upwind','Tack through gates, trim to the wind');
    add(box(17,0.3,17,0x0277bd,{emissive:0x01579b,emissiveIntensity:0.55}),0,0.15,0);
    add(box(0.7,0.9,17,0xd7ccc8),-8,0.7,0);add(box(0.7,0.9,17,0xd7ccc8),8,0.7,0);
    for(let i=0;i<5;i++){const a=add(cone(0.5,1.6,0xe1f5fe,{emissive:0x4fc3f7,emissiveIntensity:0.8}),-6+i*3,2.2,-7.4);
      a.rotation.x=Math.PI/2}
    const windT=textSprite('WIND','#ffffff',1.4);windT.position.set(0,3.6,-7.4);group.add(windT);
    const gate=ringAt(-3,2,2,0x69f0ae);
    const boat=new THREE.Group();group.add(boat);
    add(box(1.1,0.6,3,0x8d6e63),0,0.5,0,boat);
    add(cyl(0.09,0.09,3.4,0xd7ccc8),0,2.1,0,boat);
    const sail=add(cone(1.35,2.9,0xfff8e1,{emissive:0xffd166,emissiveIntensity:0.45}),0,2.2,0.35,boat);
    sail.scale.z=0.18;
    const pads=[[-4.5,'TACK',0x69f0ae],[4.5,'TRIM',0xffa726]].map(([x,name,color])=>{
      ringAt(x,6.4,1.9,color);
      const t=textSprite(name,'#ffffff',1.4);t.position.set(x,2,6.4);group.add(t);return{x,name}});
    const gates=[[-3,2],[3,-4],[0,-7.6]];
    let pos={x:0,z:5},board=1,trim=0,gateIdx=0,last=-1,msg=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const wind=Math.floor(info.t/14)%3;
      const speed=trim===wind?1.55:0.75;
      pos.x+=board*0.72*speed*info.dt;pos.z-=0.72*speed*info.dt;
      if(pos.x>7.2||pos.x<-7.2){pos.x=Math.max(-7.2,Math.min(7.2,pos.x));
        if(info.t>msg){msg=info.t+4;
          events.push({type:'judge',label:'SHALLOWS - TACK NOW'})}}
      if(pos.z<-8.2){pos={x:0,z:5};gateIdx=0;msg=0;
        events.push({type:'judge',label:'MISSED THE COURSE - BACK TO THE START'})}
      boat.position.set(pos.x,0.55+Math.sin(info.t*2.4)*0.12,pos.z);
      boat.rotation.y=board*0.78;boat.rotation.z=board*0.16;
      sail.rotation.y=board*(0.25+trim*0.3);
      const g=gates[gateIdx];
      gate.position.set(g[0],0.45,g[1]);
      gate.material.emissiveIntensity=1.8+Math.sin(info.t*5)*0.7;
      if(Math.hypot(pos.x-g[0],pos.z-g[1])<2.1){gateIdx++;msg=0;
        events.push({type:'judge',label:'GATE '+gateIdx+'/3 CLEARED'});
        if(gateIdx>=3){gateIdx=0;pos={x:0,z:5};
          if(st.cool<info.t){st.cool=info.t+8;
            award(st,events,3,'BEAT UPWIND CLEAN')}}}
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'WIND '+wind+' TRIM '+trim+(trim===wind?' MATCHED FULL SPEED':' WALLOWING')+' GATE '+(gateIdx+1)+' AT '+(g[0]<0?'LEFT':g[0]>0?'RIGHT':'CENTRE')})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.4,1.9))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){board*=-1;events.push({type:'judge',label:'TACKED TO '+(board>0?'STARBOARD':'PORT')})}
        else{trim=(trim+1)%3;events.push({type:'judge',label:'TRIM NOW '+trim})}}
      last=on};
    return st}

  // ----- hourly swarm 2026-12-27 14:13: six more new mechanics -----
  function buildFoucault(){
    const st=modernBase('foucault','Foucault Pendulum Pegs','Precess the plane, knock pegs at full swing');
    add(cyl(8,8.4,0.35,0x37474f,{emissive:0x263238,emissiveIntensity:0.5}),0,0.18,0);
    add(torus(6.6,0.12,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.8}),0,0.5,0).rotation.x=Math.PI/2;
    add(cyl(0.14,0.14,7.5,0xd7ccc8),0,7.6,0);
    const bob=add(sph(0.85,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.9}),0,2,0);
    const rod=add(cyl(0.05,0.05,6.4,0xeceff1),0,5,0);
    const pegs=[];
    for(let i=0;i<8;i++){const a=i*Math.PI/4;
      const p=add(cone(0.42,1.7,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:0.7}),Math.cos(a)*6.6,1.2,Math.sin(a)*6.6);
      pegs.push({a,mesh:p,down:false})}
    const pads=[[-4.5,'PUSH',0x69f0ae],[4.5,'HOLD',0x4fc3f7]].map(([x,name,c])=>{
      ringAt(x,7.6,1.7,c);const t=textSprite(name,'#ffffff',1.25);t.position.set(x,2,7.6);group.add(t);return{x}});
    let theta=0.3,rate=0.07,target=0,knocked=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      theta=(theta+rate*info.dt)%(Math.PI*2);
      const swing=Math.sin(info.t*1.9),r=swing*6.4;
      bob.position.set(Math.cos(theta)*r,2.1+Math.abs(swing)*0.7,Math.sin(theta)*r);
      rod.position.set(bob.position.x/2,5.6,bob.position.z/2);
      rod.rotation.z=Math.cos(theta)*swing*0.55;rod.rotation.x=-Math.sin(theta)*swing*0.55;
      pegs.forEach((p,i)=>{p.mesh.rotation.z=p.down?1.35:0;
        p.mesh.material.emissiveIntensity=i===target?2.2:0.6});
      const tp=pegs[target];
      let d=Math.abs(((theta-tp.a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);
      d=Math.min(d,Math.abs(d-Math.PI));
      if(d<0.14&&Math.abs(swing)>0.92&&!tp.down){tp.down=true;knocked++;msg=0;
        events.push({type:'judge',label:'PEG '+(target+1)+' KNOCKED '+knocked+'/4'});
        target=(target+1)%8;
        if(knocked>=4){knocked=0;pegs.forEach(p=>p.down=false);
          if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'EARTH TURNED TRUE')}}}
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'PLANE TO PEG '+(target+1)+' RATE '+(rate>0.2?'PUSHED':rate<0.03?'HELD':'DRIFTING')})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,7.6,1.7))on=i});
      if(on>=0&&on!==last){rate=on===0?0.34:0.012;msg=0;
        events.push({type:'judge',label:on===0?'PRECESSION PUSHED':'PRECESSION HELD'})}
      last=on};
    return st}
  function buildBraille(){
    const st=modernBase('braille','Braille Cell Read','Read the six dots, stand on the letter');
    add(box(17,0.3,17,0x263238),0,0.15,0);
    add(box(6.5,0.5,9,0xf5eeda),0,0.45,-2.5);
    const dots=[];
    for(let c=0;c<2;c++)for(let r=0;r<3;r++){
      const d=add(sph(0.95,0x90a4ae,{emissive:0x546e7a,emissiveIntensity:0.4}),-1.6+c*3.2,1.1,-5.6+r*3.1);
      dots.push(d)}
    // dot order: left col top..bottom (1,2,3), right col top..bottom (4,5,6)
    const LETTERS={A:[1,0,0,0,0,0],B:[1,1,0,0,0,0],C:[1,0,0,1,0,0],D:[1,0,0,1,1,0],
      E:[1,0,0,0,1,0],F:[1,1,0,1,0,0],G:[1,1,0,1,1,0],H:[1,1,0,0,1,0],
      K:[1,0,1,0,0,0],L:[1,1,1,0,0,0],M:[1,0,1,1,0,0],P:[1,1,1,1,0,0],R:[1,1,1,0,1,0]};
    const rounds=[['C','G','D'],['P','F','R'],['K','A','M']];
    const pads=[-5,0,5].map(x=>{ringAt(x,6.2,1.9,0xffd166);
      const t=textSprite('?','#ffffff',1.6);t.position.set(x,2.2,6.2);group.add(t);return{x,t}});
    let round=0,msg=0,last=-1,shown=-1;
    const answer=()=>rounds[round%3][0];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(shown!==round){shown=round;
        LETTERS[answer()].forEach((v,i)=>{dots[i].scale.setScalar(v?1.25:0.55);
          dots[i].position.y=v?1.5:0.75;
          dots[i].material.emissive.setHex(v?0xffd166:0x546e7a);
          dots[i].material.emissiveIntensity=v?1.6:0.3});
        const order=[...rounds[round%3]].sort((a,b)=>(a.charCodeAt(0)*7+round)%3-(b.charCodeAt(0)*7+round)%3);
        pads.forEach((p,i)=>{p.letter=order[i];
          const t=textSprite(order[i],'#ffffff',1.6);t.position.set(p.x,2.2,6.2);group.add(t);p.t.visible=false;p.t=t})}
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'READ THE CELL - LEFT COLUMN THEN RIGHT, CELL '+(round+1)+'/3'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,1.9))on=i});
      if(on>=0&&on!==last){msg=0;
        if(pads[on].letter===answer()){round++;
          events.push({type:'judge',label:'CELL READ TRUE '+round+'/3'});
          if(round>=3){round=0;shown=-1;
            if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'READ BY TOUCH')}}}
        else events.push({type:'judge',label:'ONE DOT OFF - FEEL AGAIN'})}
      last=on};
    return st}
  function buildKnitting(){
    const st=modernBase('knitting','Knitting Stitch Pattern','Knit and purl the chart, turn the work');
    add(box(17,0.3,17,0x4a2c3a),0,0.15,0);
    const cells=[];
    for(let i=0;i<8;i++){const c=add(box(1.7,0.5,1.7,0x8d6e63,{emissive:0x4e342e,emissiveIntensity:0.5}),-6.1+i*1.75,0.6,-3.5);
      const t=textSprite('?','#ffffff',1.1);t.position.set(-6.1+i*1.75,2,-3.5);group.add(t);
      cells.push({mesh:c,t})}
    const fabric=[];
    for(let i=0;i<8;i++)fabric.push(add(sph(0.62,0xec407a,{emissive:0xad1457,emissiveIntensity:0.5}),-6.1+i*1.75,0.8,0.5));
    const yarn=add(sph(1.1,0xec407a,{emissive:0xad1457,emissiveIntensity:0.7}),6.8,1.2,3.5);
    const pads=[[-4,'KNIT',0x69f0ae],[4,'PURL',0xffa726]].map(([x,name,c])=>{
      ringAt(x,6.2,2,c);const t=textSprite(name,'#ffffff',1.35);t.position.set(x,2,6.2);group.add(t);return{x}});
    const chart=['K','K','P','K','P','P','K','P'];
    let row=0,idx=0,msg=0,last=-1,shown=-1;
    const want=()=>row===0?chart[idx]:(chart[7-idx]==='K'?'P':'K');
    st.update=(info,events)=>{const hw=headWorld(info.head);
      yarn.rotation.y=info.t*0.8;
      if(shown!==row){shown=row;
        cells.forEach((c,i)=>{const ch=row===0?chart[i]:chart[7-i];
          const t=textSprite(ch,'#ffffff',1.15);t.position.set(-6.1+i*1.75,2,-3.5);group.add(t);
          c.t.visible=false;c.t=t})}
      cells.forEach((c,i)=>c.mesh.material.emissiveIntensity=i===idx?2:0.5);
      fabric.forEach((f,i)=>{f.scale.set(1,i<idx?1.25:0.45,1);
        f.position.y=i<idx?1.05:0.65});
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'ROW '+(row+1)+(row?' TURNED - READ BACK, FACES SWAP':'')+' STITCH '+(idx+1)+'/8 NEXT '+(row===0?chart[idx]:chart[7-idx])})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,2))on=i});
      if(on>=0&&on!==last){msg=0;const stitch=on===0?'K':'P';
        if(stitch===want()){idx++;
          events.push({type:'judge',label:'STITCH '+idx+'/8 WORKED'});
          if(idx>=8){idx=0;row++;
            events.push({type:'judge',label:'ROW DONE - TURN THE WORK'});
            if(row>=2){row=0;shown=-1;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TWO ROWS CLEAN')}}}}
        else{idx=0;events.push({type:'judge',label:'DROPPED STITCH - UNRAVEL THE ROW'})}}
      last=on};
    return st}
  function buildOrganstops(){
    const st=modernBase('organstops','Organ Stop Registration','Draw exactly the asked stops, then play');
    add(box(17,0.3,17,0x3e2723),0,0.15,0);
    const names=['PRINCIPAL','FLUTE','STRING','TRUMPET'];
    const colors=[0xffd166,0x4fc3f7,0x69f0ae,0xec407a];
    const pipes=names.map((name,i)=>{const x=-6+i*4;
      const pipe=add(cyl(0.75,0.95,4.5+i*0.7,colors[i],{emissive:colors[i],emissiveIntensity:0.35}),x,3,-5.5);
      const knob=add(sph(0.62,colors[i],{emissive:colors[i],emissiveIntensity:0.5}),x,1.1,1.5);
      ringAt(x,1.5,1.55,colors[i]);
      const t=textSprite(name,'#ffffff',1.05);t.position.set(x,2.6,1.5);group.add(t);
      return{x,pipe,knob}});
    ringAt(0,6.4,2,0xfff8e1);
    const pt=textSprite('PLAY','#ffffff',1.4);pt.position.set(0,2,6.4);group.add(pt);
    const regs=[[0,1],[3],[0,2,3]];
    let drawn=[false,false,false,false],round=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      pipes.forEach((p,i)=>{p.knob.position.y=drawn[i]?1.75:1.1;
        p.knob.material.emissiveIntensity=drawn[i]?2.2:0.5;
        p.pipe.material.emissiveIntensity=drawn[i]?1.5+Math.sin(info.t*6+i)*0.4:0.3});
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'REGISTRATION: '+regs[round%3].map(i=>names[i]).join(' + ')+' THEN PLAY'})}
      let on=-1;pipes.forEach((p,i)=>{if(near(hw,p.x,1.5,1.55))on=i});
      if(near(hw,0,6.4,2))on=4;
      if(on>=0&&on!==last){msg=0;
        if(on<4){drawn[on]=!drawn[on];
          events.push({type:'judge',label:names[on]+(drawn[on]?' DRAWN':' PUSHED IN')})}
        else{const want=regs[round%3];
          const exact=drawn.every((v,i)=>v===want.includes(i));
          if(exact){round++;drawn=[false,false,false,false];
            events.push({type:'judge',label:'REGISTRATION TRUE '+round+'/3'});
            if(round>=3){round=0;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FULL ORGAN')}}}
          else{const missing=want.filter(i=>!drawn[i]).length;
            const extra=drawn.filter((v,i)=>v&&!want.includes(i)).length;
            events.push({type:'judge',label:'MUDDY - '+missing+' MISSING, '+extra+' EXTRA'})}}}
      last=on};
    return st}
  function buildGreenwave(){
    const st=modernBase('greenwave','Green Wave Traffic','Offset signals 2 and 3, catch every green');
    add(box(17,0.3,17,0x263238),0,0.15,0);
    add(box(15,0.22,3.4,0x37474f),0,0.4,-2);
    for(let i=0;i<7;i++)add(box(1.2,0.1,0.28,0xfff8e1),-6.6+i*2.2,0.56,-2);
    const lightX=[-5,0,5];
    const lamps=lightX.map((x,i)=>{
      add(cyl(0.14,0.14,3.6,0x90a4ae),x,2.2,-4.6);
      add(box(0.95,2.3,0.7,0x212121),x,4.4,-4.6);
      const cols=[0xef5350,0xffa726,0x69f0ae];
      const bulbs=cols.map((c,j)=>add(sph(0.3,c,{emissive:c,emissiveIntensity:0.25}),x,5.15-j*0.75,-4.15));
      const t=textSprite('L'+(i+1),'#ffffff',1.15);t.position.set(x,6.3,-4.6);group.add(t);
      return bulbs});
    const car=new THREE.Group();group.add(car);
    add(box(2.4,0.75,1.3,0xec407a,{emissive:0xad1457,emissiveIntensity:0.6}),0,0.75,0,car);
    add(box(1.3,0.65,1.15,0xfce4ec),-0.1,1.4,0,car);
    const pads=[[0,'SHIFT 2'],[5,'SHIFT 3']].map(([x,name])=>{
      ringAt(x,5.8,1.9,0x69f0ae);const t=textSprite(name,'#ffffff',1.2);t.position.set(x,2,5.8);group.add(t);return{x}});
    const PERIOD=8,GREEN=4.4;
    let offsets=[0,2,5],carX=-8.5,speed=2.1,runs=0,msg=0,last=-1,stopped=0;
    const phase=(i,t)=>((t+offsets[i])%PERIOD+PERIOD)%PERIOD;
    const isGreen=(i,t)=>phase(i,t)<GREEN;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      lamps.forEach((bulbs,i)=>{const ph=phase(i,info.t);
        const lit=ph<GREEN?2:ph<GREEN+0.8?1:0;
        bulbs.forEach((b,j)=>b.material.emissiveIntensity=j===lit?2.6:0.2)});
      let blocked=false;
      lightX.forEach((x,i)=>{if(Math.abs(carX-(x-1.7))<0.35&&!isGreen(i,info.t))blocked=true});
      if(blocked){if(stopped===0){msg=0;
          events.push({type:'judge',label:'RED LIGHT - WAVE BROKEN, SHIFT THE OFFSETS'})}
        stopped+=info.dt;
        if(stopped>2.2){stopped=0;carX=-8.5}}
      else{stopped=0;carX+=speed*info.dt;
        if(carX>8.6){carX=-8.5;runs++;speed=runs%2?2.9:2.1;msg=0;
          events.push({type:'judge',label:'GREEN WAVE RUN '+runs+'/2 NO STOPS'});
          if(runs>=2){runs=0;
            if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GREEN WAVE MASTER')}}}}
      car.position.set(carX,0.55,-2);
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'OFFSETS L2 '+offsets[1]+' L3 '+offsets[2]+' SPEED '+(speed>2.5?'FAST':'SLOW')+' ARRIVE ON GREEN'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,5.8,1.9))on=i});
      if(on>=0&&on!==last){offsets[on+1]=(offsets[on+1]+1)%PERIOD;msg=0;
        events.push({type:'judge',label:'LIGHT '+(on+2)+' OFFSET NOW '+offsets[on+1]})}
      last=on};
    return st}
  function buildHarmonics(){
    const st=modernBase('harmonics','Harmonic Overtone Stack','Touch the node, ring the asked overtone');
    add(box(17,0.3,17,0x2a1f33),0,0.15,0);
    add(box(1,2.6,1.6,0x6d4c41),-7,1.6,-2);add(box(1,2.6,1.6,0x6d4c41),7,1.6,-2);
    const string=add(cyl(0.06,0.06,14,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.1}),0,2.9,-2);
    string.rotation.z=Math.PI/2;
    const nodes=[{frac:'1/2',name:'OCTAVE',x:0},{frac:'1/3',name:'FIFTH',x:-7+14/3},
      {frac:'1/4',name:'DBL OCT',x:-3.5},{frac:'1/5',name:'THIRD',x:-7+14/5}];
    nodes.forEach(nd=>{ringAt(nd.x,2.8,1.55,0xffd166);
      add(sph(0.34,0xfff8e1,{emissive:0xffd166,emissiveIntensity:1.4}),nd.x,2.9,-2);
      const t=textSprite(nd.frac+' '+nd.name,'#ffffff',1.05);t.position.set(nd.x,2,2.8);group.add(t)});
    const seqs=[[0,1,2],[3,1,0]];
    let round=0,idx=0,msg=0,last=-1,ring=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      ring=Math.max(0,ring-info.dt);
      string.position.y=2.9+Math.sin(info.t*(ring>0?46:7))*(ring>0?0.16:0.03);
      string.material.emissiveIntensity=ring>0?2.4:1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'RING '+seqs[round%2].map(i=>nodes[i].name).join(' THEN ')+' - NEXT '+nodes[seqs[round%2][idx]].name})}
      let on=-1;nodes.forEach((nd,i)=>{if(near(hw,nd.x,2.8,1.55))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===seqs[round%2][idx]){idx++;ring=1.2;
          events.push({type:'judge',label:nodes[on].name+' RINGING '+idx+'/3'});
          if(idx>=3){idx=0;round++;
            events.push({type:'judge',label:'OVERTONE STACK CLEAN '+round+'/2'});
            if(round>=2){round=0;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HARMONICS TRUE')}}}}
        else{idx=0;events.push({type:'judge',label:'WRONG NODE - STRING BUZZES DEAD'})}}
      last=on};
    return st}

  // ----- night swarm 2026-12-27 14:55: six more new mechanics -----
  function pads2(names,colors,z=6.2){
    return names.map((name,i)=>{const x=i===0?-4:4;ringAt(x,z,2,colors[i]);
      const t=textSprite(name,'#ffffff',1.3);t.position.set(x,2,z);group.add(t);return{x}})}
  function buildAstrolabe(){
    const st=modernBase('astrolabe','Astrolabe Star Altitude','Sight at the ring, turn the rete to the hour');
    add(box(17,0.3,17,0x1a233a),0,0.15,0);
    const disc=add(cyl(4.6,4.6,0.35,0xc9a227,{emissive:0x8d6e00,emissiveIntensity:0.6}),0,2.6,-2);
    disc.rotation.x=Math.PI/2.4;
    const rete=add(torus(3.4,0.14,0xffe082,{emissive:0xffc107,emissiveIntensity:1}),0,2.9,-1.2);
    const star=add(sph(0.55,0xfff8e1,{emissive:0xffd166,emissiveIntensity:2}),-7,3,-5);
    const pads=pads2(['SIGHT','TURN'],[0x69f0ae,0x4fc3f7]);
    let stage=0,round=0,angle=0,msg=0,last=-1;
    const targets=[2.2,4.0];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const ph=(info.t%14)/14,alt=Math.sin(ph*Math.PI);
      star.position.set(-7+14*ph,2.2+alt*4.6,-5);
      rete.rotation.z=angle;
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:stage===0?'SIGHT WHEN STAR CROSSES ALTITUDE RING':'TURN RETE TO HOUR LINE '+(round+1)+' ANGLE '+angle.toFixed(1)})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,2))on=i});
      if(on>=0&&on!==last){msg=0;
        if(stage===0&&on===0){
          if(alt>0.72){stage=1;events.push({type:'judge',label:'ALTITUDE READ TRUE - NOW TURN'})}
          else events.push({type:'judge',label:ph<0.5?'TOO EARLY - STAR STILL LOW':'TOO LATE - STAR FALLING'})}
        else if(stage===1&&on===1){angle=(angle+0.55)%(Math.PI*2);
          let d=Math.abs(angle-targets[round%2]);d=Math.min(d,Math.PI*2-d);
          if(d<0.3){stage=0;round++;angle=0;
            events.push({type:'judge',label:'HOUR LINE FOUND '+round+'/2'});
            if(round>=2){round=0;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ASTROLABE TRUE')}}}
          else events.push({type:'judge',label:'RETE TURNED - NOT THE HOUR YET'})}}
      last=on};
    return st}
  function buildMycelium(){
    const st=modernBase('mycelium','Mycelium Nutrient Trade','Sugar to shade, phosphorus to sapling');
    add(box(17,0.3,17,0x2e2418),0,0.15,0);
    const trees=[[-6,-4,'SUN',0xffd166],[6,-4,'SHADE',0x4fc3f7],[0,1,'SAPLING',0x69f0ae],[-6,3,'STUMP',0xbcaaa4]];
    trees.forEach(([x,z,name,c])=>{add(cyl(0.45,0.65,3.4,0x5d4037),x,1.9,z);
      add(sph(1.7,c,{emissive:c,emissiveIntensity:0.45}),x,4.4,z);
      ringAt(x,z+2.6,1.7,c);
      const t=textSprite(name,'#ffffff',1.05);t.position.set(x,2.2,z+2.6);group.add(t)});
    for(let i=0;i<14;i++)add(sph(0.32,0xf5eeda,{emissive:0xd7ccc8,emissiveIntensity:0.7}),-6+i*0.92,0.55,-1+Math.sin(i)*1.4);
    let carry=0,step=0,round=0,msg=0,last=-1;
    const route=[0,1,3,2];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:['TAKE SUGAR AT SUN','DELIVER SUGAR TO SHADE','TAKE PHOSPHORUS AT STUMP','DELIVER TO SAPLING'][step]+' EXCHANGE '+(round+1)+'/2'})}
      let on=-1;trees.forEach((t,i)=>{if(near(hw,t[0],t[1]+2.6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===route[step]){carry=step%2===0?1:0;step++;
          events.push({type:'judge',label:step%2?'CARRYING - WALK THE THREAD':'DELIVERED - NETWORK ACCEPTS'});
          if(step>=4){step=0;round++;
            if(round>=2){round=0;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FOREST FED BOTH WAYS')}}}}
        else events.push({type:'judge',label:'WRONG TREE - FUNGUS REJECTS'})}
      last=on};
    return st}
  function buildBrewery(){
    const st=modernBase('brewery','Brewery Gravity Ferment','Sample sparingly, rack in the band');
    add(box(17,0.3,17,0x33241a),0,0.15,0);
    add(cyl(3.2,3.2,6,0xb0bec5,{transparent:true,opacity:0.55,emissive:0x78909c,emissiveIntensity:0.4}),0,3.4,-2.5);
    const beer=add(cyl(2.9,2.9,4.6,0xffa726,{emissive:0xef6c00,emissiveIntensity:0.55}),0,2.7,-2.5);
    const bubbles=[];
    for(let i=0;i<12;i++)bubbles.push(add(sph(0.22,0xfff8e1,{emissive:0xffe082,emissiveIntensity:1}),Math.sin(i*2.4)*2,1+(i%5),-2.5+Math.cos(i*2.4)*2));
    const pads=pads2(['SAMPLE','RACK'],[0x4fc3f7,0x69f0ae]);
    let grav=1060,round=0,samples=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      grav=Math.max(1008,grav-info.dt*(round?2.6:1.7));
      beer.material.emissiveIntensity=0.35+(grav-1008)/140;
      bubbles.forEach((b,i)=>{b.position.y=1+((info.t*(0.7+i*0.06)+i)%4.4)});
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'GRAVITY FALLING FROM 1060 - TARGET 1018-1026, SAMPLES '+samples})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,2))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){samples++;grav=Math.min(1060,grav+3);
          events.push({type:'judge',label:'HYDROMETER READS '+Math.round(grav)+' - TANK COOLED'})}
        else if(grav>=1018&&grav<=1026){round++;grav=1060;samples=0;
          events.push({type:'judge',label:'RACKED IN THE BAND '+round+'/2'});
          if(round>=2){round=0;
            if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BREW TRUE')}}}
        else events.push({type:'judge',label:grav>1026?'TOO EARLY - STILL SWEET':'TOO LATE - DRY AND THIN'})}
      last=on};
    return st}
  function buildFalconry(){
    const st=modernBase('falconry','Falconry Lure Recall','Widen the lure, call on the low pass');
    add(box(17,0.3,17,0x24351f),0,0.15,0);
    const falcon=add(cone(0.7,2,0x8d6e63,{emissive:0x5d4037,emissiveIntensity:0.6}),6,7,-3);
    const lure=add(sph(0.5,0xef5350,{emissive:0xc62828,emissiveIntensity:1.1}),2,1.4,2);
    add(cyl(0.35,0.5,2.2,0x6d4c41),0,1.3,4.5);
    const pads=pads2(['SWING','CALL'],[0xffd166,0x69f0ae]);
    let radius=2.2,height=7,recalls=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const a=info.t*1.7;
      lure.position.set(Math.cos(a)*radius,1.3+Math.abs(Math.sin(a))*0.7,2+Math.sin(a)*radius*0.55);
      height=Math.min(8.5,height+info.dt*0.22);
      falcon.position.set(Math.cos(a*0.62)*6.4,height,-3+Math.sin(a*0.62)*2.4);
      falcon.rotation.z=Math.cos(a*0.62)*0.7;
      const lowPass=Math.sin(a)>0.82&&radius>4.2;
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'LURE RADIUS '+radius.toFixed(1)+' FALCON '+(height<5.4?'LOW':'HIGH')+' RECALLS '+recalls+'/3'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,2))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){radius=Math.min(5.6,radius+0.85);height=Math.max(4.6,height-1.15);
          events.push({type:'judge',label:'LURE WIDER - FALCON DROPS'})}
        else if(lowPass&&height<5.6){recalls++;radius=2.2;height=7.4;
          events.push({type:'judge',label:'FALCON ON THE GLOVE '+recalls+'/3'});
          if(recalls>=3){recalls=0;
            if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'RECALL TRUE')}}}
        else{height=Math.min(8.5,height+1.4);
          events.push({type:'judge',label:'CALLED TOO HIGH - IT CLIMBS AWAY'})}}
      last=on};
    return st}
  function buildResurfacer(){
    const st=modernBase('resurfacer','Ice Resurfacer Overlap','Overlap a little, waste no water');
    add(box(17,0.3,17,0x37474f),0,0.15,0);
    const lanes=[];
    for(let i=0;i<6;i++){const m=add(box(15,0.22,2.15,0x90a4ae,{emissive:0x546e7a,emissiveIntensity:0.35}),0,0.42,-6.4+i*2.45);
      lanes.push(m)}
    const machine=add(box(3.4,1.8,2.4,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.5}),-6,1.3,-6.4);
    const pads=pads2(['LANE+','INSPECT'],[0x4fc3f7,0x69f0ae],7.4);
    let lane=0,water=100,round=0,msg=0,last=-1,overlap=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      machine.position.x=-6+((info.t*1.5)%12);
      machine.position.z=-6.4+lane*2.45;
      lanes.forEach((m,i)=>{m.material.emissive.setHex(i<lane?0xb3e5fc:0x546e7a);
        m.material.emissiveIntensity=i<lane?1.15:0.35});
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'LANE '+(lane+1)+'/6 WATER '+Math.round(water)+' OVERLAP '+(overlap?'SET':'NONE')})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,7.4,2))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){overlap=overlap?0:1;water-=overlap?7:13;
          events.push({type:'judge',label:overlap?'SMALL OVERLAP - LANE LAID':'WIDE OVERLAP - WATER SPENT'});
          lane=Math.min(6,lane+1)}
        else if(lane>=6&&water>18){round++;lane=0;water=100;overlap=0;
          events.push({type:'judge',label:'SHEET PASSES INSPECTION '+round+'/2'});
          if(round>=2){round=0;
            if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GLASS ICE')}}}
        else events.push({type:'judge',label:lane<6?'ROUGH STRIPS REMAIN':'TANK TOO DRY - RESTART SHEET'})}
      last=on};
    return st}
  function buildGoko(){
    const st=modernBase('goko','Go Ko Capture','Capture, play a threat, then recapture');
    add(box(13,0.5,13,0xd7a86a),0,0.4,-1);
    for(let i=0;i<5;i++){add(box(11,0.12,0.16,0x4e342e),0,0.72,-5.4+i*2.2);
      add(box(0.16,0.12,11,0x4e342e),-4.4+i*2.2,0.72,-1)}
    const white=add(sph(0.85,0xf5f5f5,{emissive:0xbdbdbd,emissiveIntensity:0.5}),0,1.15,-1);
    const black=add(sph(0.85,0x212121,{emissive:0x000000,emissiveIntensity:0.2}),2.2,1.15,-1);
    const threat=add(sph(0.7,0x212121,{emissive:0x424242,emissiveIntensity:0.6}),-4.4,1.1,3.4);
    threat.visible=false;
    const pads=[[-5,'CAPTURE'],[0,'THREAT'],[5,'RECAPTURE']].map(([x,name])=>{
      ringAt(x,6.4,1.8,0xffd166);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6.4);group.add(t);return{x}});
    let stage=0,round=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      white.visible=stage!==1;black.position.x=stage===0?2.2:0;
      threat.visible=stage===2;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:['WHITE IN ATARI - CAPTURE IT','KO BAN - NO IMMEDIATE RECAPTURE, PLAY A THREAT','THREAT PLAYED - NOW RECAPTURE'][stage]+' FIGHT '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.4,1.8))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:['STONE CAPTURED - KO RULE BINDS','THREAT ELSEWHERE PLAYED','KO WON CLEAN'][on]});
          if(stage>=3){stage=0;round++;
            if(round>=2){round=0;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KO MASTER')}}}}
        else events.push({type:'judge',label:on===2&&stage===1?'REFUSED - KO BAN, PLAY ELSEWHERE FIRST':'NOT THAT MOVE YET'})}
      last=on};
    return st}

  // ----- swarm 2026-12-27 15:15: six more new mechanics -----
  function buildFresnel(){
    const st=modernBase('fresnel','Fresnel Lens Rotation','Nudge the lens, beam through the gap');
    add(box(17,0.3,17,0x10222e),0,0.15,0);
    add(cyl(1.1,1.5,5.4,0xf5f0e6),-6,2.7,-4);add(cyl(1.15,1.15,0.7,0xef5350),-6,4.4,-4);
    const lens=add(torus(1.5,0.42,0xffe082,{emissive:0xffc107,emissiveIntensity:1.2}),-6,5.9,-4);
    const beam=add(cone(1.5,11,0xfff59d,{transparent:true,opacity:0.4,emissive:0xffeb3b,emissiveIntensity:1.4}),0,5.9,-4);
    beam.rotation.z=Math.PI/2;
    [[3,-6.5],[6.5,-1.5]].forEach(([x,z])=>{add(cone(1.6,3.2,0x546e7a),x,1.6,z);add(cone(1.1,2.2,0x78909c),x+1.4,1.1,z+0.8)});
    const boat=new THREE.Group();group.add(boat);
    add(box(2.6,0.7,1.2,0xec407a,{emissive:0xad1457,emissiveIntensity:0.6}),0,0.7,0,boat);
    add(box(0.18,2,0.18,0xfff8e1),0,1.8,0,boat);add(box(1.1,1.3,0.1,0xfff8e1),0.55,2,0,boat);
    const pads=pads2(['LENS-','LENS+'],[0x4fc3f7,0xffd166]);
    let angle=0,round=0,msg=0,last=-1,boatZ=-7;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      boatZ+=info.dt*(round?2.2:1.6);if(boatZ>3)boatZ=-7;
      boat.position.set(5,0.3,boatZ);
      lens.rotation.y=angle;
      const beamZ=-4+Math.tan(angle)*11;
      beam.position.set(-0.5,5.9,-4+Math.tan(angle)*5.5);beam.rotation.y=-angle;
      const inGap=boatZ>-4.6&&boatZ<-3.4;
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'BEAM AT '+beamZ.toFixed(1)+' GAP -4 BOAT '+(inGap?'IN GAP NOW':'CROSSING')+' '+round+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,2))on=i});
      if(on>=0&&on!==last){msg=0;angle+=on?0.09:-0.09;angle=clamp(angle,-0.45,0.45);
        if(inGap&&Math.abs(beamZ+4)<0.9){round++;boatZ=-7;
          events.push({type:'judge',label:'BOAT THROUGH THE GAP '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'REEF LIT TRUE')}}}
        else events.push({type:'judge',label:Math.abs(beamZ+4)<0.9?'BEAM TRUE - WAIT FOR THE BOAT':'LENS NUDGED - BEAM OFF GAP'})}
      last=on};
    return st}
  function buildLockstitch(){
    const st=modernBase('lockstitch','Lockstitch Bobbin Tension','Balance the dials, knot inside cloth');
    add(box(17,0.3,17,0x33202a),0,0.15,0);
    add(box(15,0.25,6,0xf8bbd0,{emissive:0x880e4f,emissiveIntensity:0.35}),0,0.45,-2);
    for(let i=0;i<10;i++)add(box(0.9,0.16,0.3,0xffffff,{emissive:0xffffff,emissiveIntensity:0.7}),-6.3+i*1.4,0.68,-2);
    add(box(4.6,2.2,2.4,0xb0bec5),-4.5,1.6,-5.6);add(box(1.2,3,1.2,0x90a4ae),-2.6,2,-5.6);
    const knot=add(sph(0.55,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.3}),3,0.9,-2);
    const pads=[[-6,'TOP+'],[-2,'TOP-'],[2,'BOB+'],[6,'BOB-']].map(([x,name])=>{
      ringAt(x,5.6,1.7,0xffd166);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,5.6);group.add(t);return{x}});
    let top=5,bob=3,round=0,msg=0,last=-1;
    const target=()=>round?1:-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const diff=top-bob-target();
      knot.position.y=0.9+clamp(diff,-3,3)*0.55;
      knot.material.emissiveIntensity=Math.abs(diff)<=0?2:0.8;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'TOP '+top+' BOBBIN '+bob+' CLOTH '+(round?'THICK':'THIN')+' KNOT '+(diff>0?'LOOPS ON TOP':diff<0?'LOOPS UNDER':'HIDDEN')+' SEW '+round+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,5.6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0)top=clamp(top+1,0,9);else if(on===1)top=clamp(top-1,0,9);
        else if(on===2)bob=clamp(bob+1,0,9);else bob=clamp(bob-1,0,9);
        if(top-bob===target()){round++;top=round?3:5;bob=6;
          events.push({type:'judge',label:'SEAM CLEAN, KNOT INSIDE '+round+'/2'});
          if(round>=2){round=0;top=5;bob=3;
            if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'LOCKSTITCH TRUE')}}}
        else events.push({type:'judge',label:'DIAL TURNED - KNOT STILL SHOWS'})}
      last=on};
    return st}
  function buildHiveframe(){
    const st=modernBase('hiveframe','Hive Frame Queen Search','Outside in, smoke little, find her');
    add(box(17,0.3,17,0x2e2a16),0,0.15,0);
    add(box(14,1,4.6,0x8d6e00),0,0.8,-3);
    const frames=[];
    for(let i=0;i<6;i++){const x=-6.25+i*2.5;
      const fr=add(box(2,4.4,0.35,0xffd54f,{emissive:0xff8f00,emissiveIntensity:0.5}),x,3.4,-3);
      ringAt(x,2.2,1.55,0xffd166);
      const t=textSprite('F'+(i+1),'#ffffff',1.05);t.position.set(x,1.8,2.2);group.add(t);
      frames.push({x,fr})}
    const queen=add(sph(0.62,0xffffff,{emissive:0xffffff,emissiveIntensity:1.8}),0,3.6,-2.4);
    queen.visible=false;
    const bees=[];for(let i=0;i<10;i++)bees.push(add(sph(0.22,0xffeb3b,{emissive:0xf9a825,emissiveIntensity:1}),0,4,0));
    const pads=pads2(['SMOKE','LIFT'],[0xb0bec5,0x69f0ae],6.6);
    let queenAt=4,order=[0,5,1,4,2,3],step=0,smoke=0,agit=0,round=0,msg=0,last=-1,sel=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      agit=Math.min(100,agit+info.dt*(round?2.4:1.7));
      bees.forEach((b,i)=>{const a=info.t*(1+agit/40)+i*2.4;
        b.position.set(Math.cos(a)*(3+agit/25),4.4+Math.sin(a*2)*0.8,-1+Math.sin(a)*2)});
      frames.forEach((f,i)=>{f.fr.position.y=i===sel?4.1:3.4;
        f.fr.material.emissiveIntensity=i===sel?1.4:0.5});
      queen.position.x=frames[queenAt].x;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'NEXT FRAME F'+(order[step]+1)+' AGITATION '+Math.round(agit)+' SMOKE '+smoke+'/3 HIVE '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.6,2))on=i});
      let onF=-1;frames.forEach((f,i)=>{if(near(hw,f.x,2.2,1.55))onF=i});
      if(onF>=0)sel=onF;
      if(on>=0&&on!==last){msg=0;
        if(on===0){smoke++;agit=Math.max(0,agit-28);
          if(smoke>=3){queenAt=clamp(queenAt+(queenAt<3?1:-1),0,5);smoke=0;
            events.push({type:'judge',label:'TOO MUCH SMOKE - QUEEN MOVED DEEPER'})}
          else events.push({type:'judge',label:'PUFF - BEES CALM, SMOKE '+smoke+'/3'})}
        else if(sel!==order[step]){agit=Math.min(100,agit+18);
          events.push({type:'judge',label:'WRONG ORDER - HIVE BOILS'})}
        else{step++;agit=Math.min(100,agit+10);
          if(sel===queenAt){queen.visible=true;round++;step=0;smoke=0;agit=0;
            queenAt=round?2:4;
            events.push({type:'judge',label:'QUEEN FOUND, MARKED WHITE '+round+'/2'});
            if(round>=2){round=0;queen.visible=false;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'QUEEN FOUND TWICE')}}}
          else if(step>=6){step=0;events.push({type:'judge',label:'ALL FRAMES, NO QUEEN - SHE SLIPPED'})}
          else events.push({type:'judge',label:'FRAME CLEAR - NEXT F'+(order[step]+1)})}}
      last=on};
    return st}
  function buildFunicular(){
    const st=modernBase('funicular','Funicular Counterbalance','Ballast the low car, then release');
    add(box(17,0.3,17,0x22301f),0,0.15,0);
    const slope=add(box(16,0.4,4,0x6d4c41),0,2.6,-2);slope.rotation.z=0.32;
    const carA=new THREE.Group(),carB=new THREE.Group();group.add(carA,carB);
    add(box(2.8,1.8,2.2,0xef5350,{emissive:0xb71c1c,emissiveIntensity:0.55}),0,1.2,0,carA);
    add(box(2.8,1.8,2.2,0x4fc3f7,{emissive:0x0277bd,emissiveIntensity:0.55}),0,1.2,0,carB);
    const tank=add(cyl(0.8,0.8,1.6,0x29b6f6,{transparent:true,opacity:0.75,emissive:0x0288d1,emissiveIntensity:0.8}),0,2.6,0,carB);
    const pads=[[-6,'FILL'],[-2,'DRAIN'],[3,'RELEASE']].map(([x,name])=>{
      ringAt(x,5.8,1.8,0x69f0ae);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,5.8);group.add(t);return{x}});
    let water=3,load=6,round=0,msg=0,last=-1,run=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      tank.scale.y=0.25+water/10;
      let p=0.18;
      if(run>=0){run+=info.dt*0.22;p=Math.min(0.82,0.18+run);
        if(p>=0.82){run=-1;round++;load=round?4:6;water=2;
          events.push({type:'judge',label:'CARS PASS SMOOTH '+round+'/2'});
          if(round>=2){round=0;load=6;
            if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BALANCED BOTH WAYS')}}}}
      carA.position.set(-7+14*p,1.2+4.4*p,-2);
      carB.position.set(7-14*p,5.6-4.4*p,-2);
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PASSENGERS '+(load>5?'HEAVY':load<5?'LIGHT':'MEDIUM')+' WATER '+water+' RUN '+(round+1)+'/2'})}
      let on=-1;pads.forEach((q,i)=>{if(near(hw,q.x,5.8,1.8))on=i});
      if(on>=0&&on!==last&&run<0){msg=0;
        if(on===0)water=clamp(water+1,0,10);
        else if(on===1)water=clamp(water-1,0,10);
        else if(Math.abs(water-load)<=1){run=0;
          events.push({type:'judge',label:'RELEASED - CABLE SINGS EVEN'})}
        else events.push({type:'judge',label:water<load?'TOO LIGHT - WOULD STALL':'TOO HEAVY - WOULD RUN AWAY'});
        if(on<2)events.push({type:'judge',label:'WATER NOW '+water})}
      last=on};
    return st}
  function buildDarkroom(){
    const st=modernBase('darkroom','Darkroom Enlarger Exposure','Expose, dodge the corner, stop in time');
    add(box(17,0.3,17,0x1c1214),0,0.15,0);
    add(cyl(0.25,0.25,6.4,0x90a4ae),-5,3.2,-4);
    add(box(2.6,1.6,2.6,0x37474f),-5,6,-4);
    const lamp=add(sph(0.7,0xffccbc,{emissive:0xff5722,emissiveIntensity:0.4}),-5,5,-4);
    const paper=add(box(7,0.25,5,0xf5f5f5,{emissive:0xffffff,emissiveIntensity:0.25}),1,0.55,-2);
    const corner=add(box(2.2,0.3,1.8,0xffffff,{emissive:0xffffff,emissiveIntensity:0.9}),3.4,0.62,-3.4);
    const card=add(box(2.4,0.18,2,0x212121),3.4,2.2,-3.4);card.visible=false;
    const pads=[[-6,'EXPOSE'],[-2,'DODGE'],[3,'STOP']].map(([x,name])=>{
      ringAt(x,5.8,1.8,0xffab91);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,5.8);group.add(t);return{x}});
    let dose=0,dodged=0,dodging=false,exposing=false,round=0,msg=0,last=-1;
    const need=()=>round?13:10;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(exposing){dose+=info.dt;if(dodging)dodged+=info.dt}
      lamp.material.emissiveIntensity=exposing?2.4:0.4;
      card.visible=dodging;
      paper.material.emissiveIntensity=0.25+clamp(dose/need(),0,1.4)*0.75;
      corner.material.emissiveIntensity=0.9-clamp(dodged/3,0,1)*0.6;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DOSE '+dose.toFixed(1)+'/'+need()+' DODGED '+dodged.toFixed(1)+'/3 PRINT '+(round+1)+'/2'})}
      let on=-1;pads.forEach((q,i)=>{if(near(hw,q.x,5.8,1.8))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){exposing=!exposing;
          events.push({type:'judge',label:exposing?'ENLARGER ON':'ENLARGER PAUSED'})}
        else if(on===1){dodging=!dodging;
          events.push({type:'judge',label:dodging?'DODGING THE BRIGHT CORNER':'CARD AWAY'})}
        else{exposing=false;
          if(Math.abs(dose-need())<=1.4&&dodged>=2.2&&dodged<=4.2){
            round++;dose=0;dodged=0;dodging=false;
            events.push({type:'judge',label:'PRINT TRUE, CORNER SAVED '+round+'/2'});
            if(round>=2){round=0;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DARKROOM TRUE')}}}
          else events.push({type:'judge',label:dose<need()-1.4?'TOO GREY - EXPOSE LONGER':dose>need()+1.4?'BURNT SHADOWS - NEW SHEET':'CORNER WRONG - DODGE 2-4S'});
          if(Math.abs(dose-need())>1.4){dose=0;dodged=0}}}
      last=on};
    return st}
  function buildCablestay(){
    const st=modernBase('cablestay','Cable Stay Tension Tuning','Tune the fan, neighbours shift');
    add(box(17,0.3,17,0x1d2733),0,0.15,0);
    add(box(16,0.5,3.4,0x546e7a),0,1.1,-2);
    add(box(0.9,9,0.9,0xcfd8dc),0,5.4,-2);
    const stays=[];
    for(let i=0;i<4;i++){const x=-6.4+i*4.25+(i>1?0.0:0);
      const sx=i<2?-6.4+i*3.2:3.2+(i-2)*3.2;
      const cable=add(cyl(0.09,0.09,8.6,0xffe082,{emissive:0xffc107,emissiveIntensity:0.9}),sx/2,5.6,-2);
      cable.rotation.z=Math.atan2(sx,7.6);
      ringAt(sx,3.4,1.6,0xffd166);
      const t=textSprite('S'+(i+1),'#ffffff',1.05);t.position.set(sx,1.8,3.4);group.add(t);
      stays.push({x:sx,cable})}
    const pads=pads2(['SLACK','TIGHT'],[0x4fc3f7,0x69f0ae],7);
    let tension=[3,7,4,8],round=0,msg=0,last=-1,sel=0;
    const goal=()=>round?6:5;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      stays.forEach((s,i)=>{const sag=clamp(goal()-tension[i],-3,3);
        s.cable.position.y=5.6-sag*0.28;
        s.cable.material.emissiveIntensity=tension[i]===goal()?2.2:i===sel?1.5:0.7});
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STAYS '+tension.join(' ')+' TARGET '+goal()+' SELECTED S'+(sel+1)+' FAN '+(round+1)+'/2'})}
      stays.forEach((s,i)=>{if(near(hw,s.x,3.4,1.6))sel=i});
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,7,2))on=i});
      if(on>=0&&on!==last){msg=0;
        const delta=on?1:-1;
        tension[sel]=clamp(tension[sel]+delta,0,10);
        [sel-1,sel+1].forEach(j=>{if(j>=0&&j<4)tension[j]=clamp(tension[j]-delta,0,10)});
        events.push({type:'judge',label:'S'+(sel+1)+' NOW '+tension[sel]+(tension[sel]===goal()?' - PITCH TRUE':'')});
        if(tension.every(v=>v===goal())){round++;tension=round?[8,3,9,4]:[3,7,4,8];
          events.push({type:'judge',label:'FAN TUNED, DECK LEVEL '+round+'/2'});
          if(round>=2){round=0;tension=[3,7,4,8];
            if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'STAYS SING TRUE')}}}}
      last=on};
    return st}

  // ----- swarm 2026-12-27 15:29: six more new mechanics -----
  function buildEspresso(){
    const st=modernBase('espresso','Espresso Extraction Dial-In','Grind, dose, brew to 36g in window');
    add(box(17,0.3,17,0x2a1c14),0,0.15,0);
    add(box(6,4.4,3.4,0xb0bec5),-3.5,2.6,-4);add(box(2.2,1.2,2.2,0x6d4c41),-3.5,5.4,-4);
    const stream=add(cyl(0.14,0.2,2.6,0x8d5524,{emissive:0x5d4037,emissiveIntensity:1}),-3.5,2.2,-2);
    stream.visible=false;
    const cup=add(cyl(1,0.8,1.3,0xf5f5f5),-3.5,0.95,-2);
    const fill=add(cyl(0.88,0.72,1,0x4e2a12,{emissive:0x3e2723,emissiveIntensity:0.8}),-3.5,0.7,-2);
    const gauge=add(torus(1.2,0.16,0xffd166,{emissive:0xff8f00,emissiveIntensity:1}),2.5,4.2,-4);
    const needle=add(box(0.14,1.6,0.14,0xef5350,{emissive:0xb71c1c,emissiveIntensity:1.2}),2.5,4.2,-3.8);
    const pads=[[-6,'GRIND-'],[-2,'GRIND+'],[2,'DOSE+'],[6,'BREW']].map(([x,name])=>{
      ringAt(x,5.8,1.7,0xffd166);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,5.8);group.add(t);return{x}});
    let grind=5,dose=18,yieldG=0,pump=0,brewing=false,round=0,msg=0,last=-1;
    const flow=()=>clamp(2.6-(grind-5)*0.45-(dose-18)*0.3+(round?0.55:0),0.35,4.2);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(brewing){pump+=info.dt;yieldG+=flow()*info.dt}
      stream.visible=brewing;stream.scale.x=stream.scale.z=clamp(flow()/1.4,0.4,2.2);
      fill.scale.y=clamp(yieldG/40,0.05,1);fill.position.y=0.45+fill.scale.y*0.45;
      needle.rotation.z=clamp((flow()-1.35)*1.1,-1.2,1.2);
      gauge.material.emissiveIntensity=flow()>0.9&&flow()<1.8?2:0.8;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'GRIND '+grind+' DOSE '+dose+'G FLOW '+flow().toFixed(2)+' YIELD '+yieldG.toFixed(0)+'/36G PUMP '+pump.toFixed(0)+'S BEAN '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,5.8,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0)grind=clamp(grind-1,1,10);
        else if(on===1)grind=clamp(grind+1,1,10);
        else if(on===2)dose=dose>=21?16:dose+1;
        else if(!brewing){brewing=true;yieldG=0;pump=0;
          events.push({type:'judge',label:'PUMP ON - WATCH THE STREAM'})}
        else{brewing=false;
          if(yieldG>=32&&yieldG<=40&&pump>=22&&pump<=35){round++;
            events.push({type:'judge',label:'SHOT SWEET, CREMA TIGERED '+round+'/2'});
            if(round>=2){round=0;grind=5;dose=18;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DIALED IN TRUE')}}}
          else events.push({type:'judge',label:yieldG<32?'SOUR AND THIN - GRIND FINER OR BREW LONGER':yieldG>40?'BITTER FLOOD - STOP EARLIER':pump<22?'GUSHER - GRIND FINER':'CHOKED DRIP - GRIND COARSER'});
          yieldG=0;pump=0}
        if(on<3)events.push({type:'judge',label:'GRIND '+grind+' DOSE '+dose+'G FLOW '+flow().toFixed(2)})}
      last=on};
    return st}
  function buildCanopyflare(){
    const st=modernBase('canopyflare','Parachute Canopy Flare','Into wind, flare once low');
    add(box(17,0.3,17,0x1d3320),0,0.15,0);
    const disc=add(cyl(1.7,1.7,0.22,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.1}),0,0.42,-1);
    ringAt(0,-1,2.6,0x69f0ae);
    const wing=new THREE.Group();group.add(wing);
    const canopy=add(box(5.4,0.5,1.9,0xec407a,{emissive:0xad1457,emissiveIntensity:0.7}),0,2.2,0,wing);
    canopy.rotation.x=0.18;
    [-2.2,-0.8,0.8,2.2].forEach(x=>{const line=add(cyl(0.045,0.045,2.4,0xffffff),x*0.8,1,0,wing);
      line.rotation.z=x*0.14});
    add(sph(0.55,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.9}),0,-0.2,0,wing);
    const sock=add(cone(0.5,2.4,0xff9800,{emissive:0xe65100,emissiveIntensity:0.8}),6.4,3.4,-5);
    add(cyl(0.09,0.09,3.4,0xcfd8dc),6.4,1.7,-5);
    const pads=[[-6,'LEFT'],[-2,'RIGHT'],[3,'FLARE']].map(([x,name])=>{
      ringAt(x,6,1.8,0x4fc3f7);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let alt=9,x=5.5,heading=2.6,speed=3.2,flared=false,round=0,msg=0,last=-1;
    const wind=()=>round?1.5:0.9;
    const reset=()=>{alt=9;x=round?-6:5.5;heading=round?0.5:2.6;speed=3.2;flared=false};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const sink=flared?(speed>1.4?0.55:2.6):1.55;
      alt-=sink*info.dt;
      speed=Math.max(0.7,speed-(flared?1.15:0.05)*info.dt);
      x+=(Math.cos(heading)*speed+wind())*info.dt;
      x=clamp(x,-8,8);
      wing.position.set(x,0.6+alt*0.62,-1);
      wing.rotation.y=-heading;wing.rotation.z=flared?-0.28:Math.sin(info.t*1.6)*0.07;
      sock.rotation.z=Math.PI/2.25;sock.rotation.y=info.t*0.2;
      disc.material.emissiveIntensity=Math.abs(x)<1.7?2.2:1;
      if(alt<=0){const soft=flared&&speed<2.1&&sink<1.4;
        if(soft&&Math.abs(x)<=2.2){round++;
          events.push({type:'judge',label:'STAND-UP LANDING ON THE DISC '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FLARED TRUE')}}}
        else events.push({type:'judge',label:!flared?'POUNDED IN - FLARE LOW':sink>1.4?'FLARED HIGH, STALLED AND DROPPED':Math.abs(x)>2.2?'SOFT BUT OFF DISC - TURN INTO WIND':'TOO FAST - FACE THE WIND'});
        reset();msg=0}
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'ALT '+Math.max(0,alt).toFixed(1)+' SPEED '+speed.toFixed(1)+' DRIFT X '+x.toFixed(1)+' WIND '+wind()+' JUMP '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.8))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){heading+=0.42;events.push({type:'judge',label:'LEFT TOGGLE - TURNING'})}
        else if(on===1){heading-=0.42;events.push({type:'judge',label:'RIGHT TOGGLE - TURNING'})}
        else if(!flared){flared=true;
          events.push({type:'judge',label:alt>3.2?'FLARE HIGH - WING WILL STALL':'FLARE - HOLD IT OFF'})}
        else events.push({type:'judge',label:'ALREADY FLARED - NO SECOND FLARE'})}
      last=on};
    return st}
  function buildTurbineyaw(){
    const st=modernBase('turbineyaw','Wind Turbine Yaw Pitch','Yaw early, feather the gust');
    add(box(17,0.3,17,0x17301f),0,0.15,0);
    add(cyl(0.42,0.62,7.4,0xeceff1),0,3.7,-3);
    const nacelle=new THREE.Group();nacelle.position.set(0,7.6,-3);group.add(nacelle);
    add(box(1.1,1.1,2.6,0xcfd8dc),0,0,0,nacelle);
    const rotor=new THREE.Group();rotor.position.set(0,0,1.6);nacelle.add(rotor);
    add(sph(0.55,0xffffff),0,0,0,rotor);
    const blades=[];
    for(let i=0;i<3;i++){const bg=new THREE.Group();bg.rotation.z=i*Math.PI*2/3;rotor.add(bg);
      const bl=add(box(0.42,3.6,0.16,0xf5f5f5,{emissive:0x90a4ae,emissiveIntensity:0.45}),0,2,0,bg);
      blades.push(bl)}
    const arrow=add(cone(0.55,2.2,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:1.2}),-6,2.2,2);
    const pads=[[-6,'YAW-'],[-2,'YAW+'],[2,'FINE'],[6,'FEATHER']].map(([x,name])=>{
      ringAt(x,6,1.7,0x69f0ae);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let yaw=0,pitch=1,rpm=8,energy=0,round=0,msg=0,last=-1,lock=0;
    const windDir=()=>round?-1.15:1.15;
    const windSpd=t=>{const ph=(t%26)/26;return 7+Math.max(0,Math.sin(ph*Math.PI*2-1.2))*11};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const ws=windSpd(info.t),align=Math.max(0,Math.cos(yaw-windDir()));
      const target=lock>info.t?0:ws*align*(pitch?0.52:1.18);
      rpm+=(target-rpm)*Math.min(1,info.dt*0.75);
      if(rpm>19&&lock<=info.t){lock=info.t+6;energy=Math.max(0,energy-25);
        events.push({type:'judge',label:'OVERSPEED BRAKE - LOCKED OUT, FEATHER EARLIER'})}
      if(lock<=info.t&&rpm>6&&rpm<17)energy+=rpm*align*info.dt*0.55;
      nacelle.rotation.y=yaw;rotor.rotation.z+=rpm*info.dt*0.55;
      blades.forEach(b=>{b.rotation.y=pitch?0.85:0.08});
      arrow.rotation.z=Math.PI/2;arrow.rotation.y=-windDir();
      arrow.scale.setScalar(0.7+ws/16);
      if(energy>=100){round++;energy=0;yaw=round?1.4:-1.4;pitch=0;
        events.push({type:'judge',label:'FRONT HARVESTED CLEAN '+round+'/2'});
        if(round>=2){round=0;yaw=0;pitch=1;
          if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TURBINE TRUE')}}}
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'WIND '+ws.toFixed(0)+' DIR '+(windDir()>0?'VEERED RIGHT':'VEERED LEFT')+' ALIGN '+Math.round(align*100)+'% RPM '+rpm.toFixed(0)+' PITCH '+(pitch?'FEATHER':'FINE')+' ENERGY '+Math.round(energy)+'/100'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0)yaw=clamp(yaw-0.32,-2.4,2.4);
        else if(on===1)yaw=clamp(yaw+0.32,-2.4,2.4);
        else pitch=on===3?1:0;
        events.push({type:'judge',label:on<2?'YAWING SLOW - PLAN AHEAD':pitch?'FEATHERED - SPILLING GUST':'FINE PITCH - CATCHING AIR'})}
      last=on};
    return st}
  function buildPushback(){
    const st=modernBase('pushback','Airport Pushback Towbar','Small corrections, watch the angle');
    add(box(17,0.3,17,0x263238),0,0.15,0);
    add(box(1.1,0.14,15,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.7}),2.5,0.42,0);
    for(let i=0;i<6;i++)add(box(3.6,0.12,0.5,0xeceff1),-4,0.4,-6.5+i*2.6);
    const jet=new THREE.Group();group.add(jet);
    const body=add(cyl(1.05,1.05,7.6,0xeceff1,{emissive:0x90a4ae,emissiveIntensity:0.35}),0,1.9,0,jet);
    body.rotation.x=Math.PI/2;
    add(cone(1.05,1.9,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:0.7}),0,1.9,4.7,jet).rotation.x=Math.PI/2;
    add(box(8.6,0.28,1.5,0xb0bec5),0,1.7,-0.4,jet);
    add(box(0.3,2.2,1.5,0xec407a,{emissive:0xad1457,emissiveIntensity:0.7}),0,3.4,-3.7,jet);
    const tug=new THREE.Group();group.add(tug);
    add(box(2,1,2.8,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.55}),0,0.85,0,tug);
    add(box(1.5,0.9,1.3,0x37474f),0,1.75,-0.2,tug);
    const bar=add(cyl(0.11,0.11,3.4,0xef5350,{emissive:0xb71c1c,emissiveIntensity:1}),0,0.7,0);
    const pads=[[-6,'STEER-'],[-2,'STEER+'],[3,'PUSH']].map(([x,name])=>{
      ringAt(x,6.4,1.8,0xffd166);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6.4);group.add(t);return{x}});
    let dist=0,angle=0,gear=0,pushing=false,round=0,msg=0,last=-1;
    const limit=()=>round?0.62:0.78;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(pushing){dist+=info.dt*(round?0.62:0.8);
        gear+=(angle-gear)*info.dt*(round?0.55:0.9);
        angle+=gear*info.dt*0.55}
      const jx=-4+dist*0.72,jz=-3.6+dist*0.52;
      jet.position.set(jx,0,jz);jet.rotation.y=gear*0.85;
      tug.position.set(jx-3.4*Math.sin(gear),0,jz+4.4);
      tug.rotation.y=angle;
      bar.position.set(jx-1.7*Math.sin(gear),0.7,jz+2.2);
      bar.rotation.x=Math.PI/2;bar.rotation.y=angle*0.7;
      bar.material.emissiveIntensity=Math.abs(angle)>limit()*0.8?2.4:1;
      if(Math.abs(angle)>limit()){pushing=false;dist=0;angle=0;gear=0;msg=0;
        events.push({type:'judge',label:'SHEAR PIN SNAPPED - TOWBAR JACKKNIFED, RESTART PUSH'})}
      else if(dist>=9){pushing=false;
        if(Math.abs(angle)<0.34){round++;dist=0;angle=0;gear=0;
          events.push({type:'judge',label:'ON CENTRELINE, BRAKES SET '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PUSHBACK TRUE')}}}
        else{dist=0;angle=0;gear=0;
          events.push({type:'judge',label:'STOPPED CROOKED - CORRECT EARLIER AND SMALLER'})}
        msg=0}
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'PUSH '+dist.toFixed(1)+'/9 TOWBAR '+Math.round(Math.abs(angle)/limit()*100)+'% OF LIMIT JET '+(round?'HEAVY':'LIGHT')+' '+(pushing?'ROLLING':'STOPPED')})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.4,1.8))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0)angle=clamp(angle-0.16,-1,1);
        else if(on===1)angle=clamp(angle+0.16,-1,1);
        else{pushing=!pushing;
          events.push({type:'judge',label:pushing?'PUSHING - NOSE GEAR WILL LAG':'HOLDING BRAKES'})}
        if(on<2)events.push({type:'judge',label:'TOWBAR '+Math.round(Math.abs(angle)/limit()*100)+'% - SMALL INPUTS'})}
      last=on};
    return st}
  function buildCoxswain(){
    const st=modernBase('coxswain','Rowing Coxswain Stroke','Catch on the run, release together');
    add(box(17,0.3,17,0x10303e),0,0.15,0);
    for(let i=0;i<5;i++)add(sph(0.34,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.8}),-6.5,0.55,-6+i*3);
    const boat=new THREE.Group();group.add(boat);
    const hull=add(box(1.15,0.55,13,0xf5f5f5,{emissive:0x90a4ae,emissiveIntensity:0.4}),0,0.75,0,boat);
    const oars=[];
    for(let i=0;i<8;i++){const z=-4.6+i*1.3,side=i%2?1:-1;
      add(sph(0.42,i%2?0x4fc3f7:0xec407a,{emissive:0x37474f,emissiveIntensity:0.5}),0,1.25,z,boat);
      const oar=add(cyl(0.06,0.06,3.6,0xffe082,{emissive:0xffc107,emissiveIntensity:0.7}),side*1.9,1.05,z,boat);
      oar.rotation.z=Math.PI/2;oars.push(oar)}
    const rival=add(box(1,0.5,11,0x78909c),5.6,0.7,-1);
    const pads=pads2(['CATCH','FINISH'],[0x69f0ae,0xffd166],6.6);
    let phase=0,rate=30,run=0,dist=0,round=0,msg=0,last=-1,caught=false;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      phase+=info.dt*rate/60;
      const drive=phase%1<0.42;
      const speed=(drive?3.4:2.1)*(round?0.88:1)*(0.75+run/90);
      dist+=speed*info.dt;
      boat.position.z=clamp(-5+dist*0.16,-5,4.5);
      boat.position.y=Math.sin(info.t*3)*0.07;
      rival.position.z=clamp(-5+dist*0.145,-5,4.2);
      oars.forEach((o,i)=>{o.rotation.y=drive?-0.55:0.55;
        o.position.y=drive?0.82:1.22});
      if(phase>=1){phase-=1;caught=false;
        run=clamp(run-4,0,100)}
      if(dist>=58){round++;dist=0;run=35;rate=30;
        events.push({type:'judge',label:'PIECE WON, BOW BALL FIRST '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'COXED TRUE')}}
        msg=0}
      if(info.t>msg){msg=info.t+6;
        events.push({type:'judge',label:'RATE '+rate+' RUN '+Math.round(run)+'% '+(drive?'DRIVE':'RECOVERY - BLADES OUT')+' DIST '+Math.round(dist)+'/58 '+(round?'HEADWIND':'FLAT')})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.6,2))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0&&!caught){caught=true;
          const sweet=phase>0.82||phase<0.1;
          run=clamp(run+(sweet?17:-13),0,100);
          if(sweet&&run>62)rate=clamp(rate+2,26,40);
          events.push({type:'judge',label:sweet?'CATCH TOGETHER - BOAT RUNS':'LATE CATCH - BOAT CHECKS DOWN'})}
        else if(on===1){const sweet=phase>0.34&&phase<0.55;
          run=clamp(run+(sweet?10:-9),0,100);
          events.push({type:'judge',label:sweet?'CLEAN RELEASE, HANDS AWAY':'WASHED OUT AT THE FINISH'})}
        else events.push({type:'judge',label:'ALREADY CAUGHT THIS STROKE'})}
      last=on};
    return st}
  function buildFirstlayer(){
    const st=modernBase('firstlayer','Printer First Layer Bed Mesh','Level plane, then offset once');
    add(box(17,0.3,17,0x201a26),0,0.15,0);
    add(box(11,0.5,11,0x37474f),0,1,-2);
    const sheet=add(box(10.4,0.18,10.4,0x263238,{emissive:0x102027,emissiveIntensity:0.6}),0,1.34,-2);
    const corners=[[-4.4,-6.4],[4.4,-6.4],[4.4,2.4],[-4.4,2.4]];
    const screws=corners.map(([x,z],i)=>{
      ringAt(x,z,1.45,0xffd166);
      const t=textSprite('C'+(i+1),'#ffffff',1.05);t.position.set(x,2.1,z);group.add(t);
      return{x,z,knob:add(cyl(0.55,0.55,0.7,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.8}),x,0.65,z)}});
    add(box(0.5,6.4,0.5,0x90a4ae),-5.8,4,-2);add(box(0.5,6.4,0.5,0x90a4ae),5.8,4,-2);
    add(box(12.1,0.55,0.7,0xb0bec5),0,7,-2);
    const head=add(cone(0.62,1.3,0xff9800,{emissive:0xe65100,emissiveIntensity:1.2}),0,5.6,-2);
    head.rotation.x=Math.PI;
    const lines=[];
    for(let i=0;i<7;i++)lines.push(add(box(8.6,0.14,0.72,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:0.9}),0,1.52,-5.6+i*1.2));
    const pads=[[-6,'SCREW-'],[-2,'SCREW+'],[2,'Z OFF'],[6,'PRINT']].map(([x,name])=>{
      ringAt(x,6.2,1.7,0x69f0ae);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6.2);group.add(t);return{x}});
    let tilt=[-2,1,2,-1],zoff=2,mesh=false,round=0,msg=0,last=-1,sel=0,order=[0,2,1,3],step=0;
    const warp=()=>round&&!mesh?2:0;
    const gap=i=>tilt[i]+zoff+warp();
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const ph=(info.t%9)/9;
      head.position.x=-4.4+8.8*Math.abs(ph*2-1);
      head.position.y=5.2+Math.sin(info.t*2.2)*0.18;
      screws.forEach((s,i)=>{s.knob.rotation.y=tilt[i]*0.7;
        s.knob.material.emissiveIntensity=i===sel?2.2:0.8;
        if(near(hw,s.x,s.z,1.45))sel=i});
      lines.forEach((l,i)=>{const g=gap(i%4);
        l.scale.z=g>1?0.45:g<-1?1.35:1;
        l.material.emissiveIntensity=Math.abs(g)<=1?1.7:0.55});
      sheet.rotation.z=(tilt[1]-tilt[0])*0.012;
      sheet.rotation.x=(tilt[3]-tilt[0])*0.012;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CORNERS '+tilt.join(' ')+' ZOFF '+zoff+(round?' WARP '+(mesh?'MESH ON':'NO MESH'):'')+' NEXT C'+(order[step]+1)+' PLATE '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on<2){if(sel!==order[step])events.push({type:'judge',label:'STAR PATTERN - NEXT IS C'+(order[step]+1)});
          else{tilt[sel]=clamp(tilt[sel]+(on?1:-1),-4,4);step=(step+1)%4;
            events.push({type:'judge',label:'C'+(sel+1)+' NOW '+tilt[sel]+' - NEXT C'+(order[step]+1)})}}
        else if(on===2){if(round&&tilt.every(v=>Math.abs(v)<=1)&&!mesh){mesh=true;
            events.push({type:'judge',label:'MESH COMPENSATION ON - WARP MAPPED'})}
          else{zoff=zoff>=3?-3:zoff+1;
            events.push({type:'judge',label:'Z OFFSET '+zoff+' - GLOBAL, NOT A CORNER'})}}
        else{const ok=tilt.every(v=>Math.abs(v)<=1)&&Math.abs(zoff)<=1&&(!round||mesh);
          if(ok){round++;tilt=[2,-2,-1,1];zoff=-2;mesh=false;step=0;
            events.push({type:'judge',label:'FIRST LAYER SQUISHED TRUE '+round+'/2'});
            if(round>=2){round=0;tilt=[-2,1,2,-1];zoff=2;
              if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BED TRUE')}}}
          else events.push({type:'judge',label:tilt.some(v=>Math.abs(v)>1)?'PLANE TILTED - LEVEL CORNERS FIRST':Math.abs(zoff)>1?(zoff>0?'LINES ROUND AND LOOSE - LOWER Z':'PLOUGHING RIDGES - RAISE Z'):'CENTRE HIGH - ENABLE MESH'})}}
      last=on};
    return st}

  // ----- swarm 2026-12-27 15:54: six more new mechanics -----
  function buildArcherywind(){
    const st=modernBase('archerywind','Archery Windage Holdover','Aim off for wind, hold over for drop');
    add(box(17,0.3,17,0x22301f),0,0.15,0);
    const target=new THREE.Group();target.position.set(0,2.6,-5.5);group.add(target);
    [[2.2,0xf5f5f5],[1.65,0x212121],[1.1,0x4fc3f7],[0.62,0xef5350],[0.3,0xffd166]].forEach(([r,c])=>{
      const ring=add(cyl(r,r,0.22,c,{emissive:c,emissiveIntensity:0.35}),0,0,0,target);
      ring.rotation.x=Math.PI/2});
    add(box(0.35,2.4,0.35,0x6d4c41),-1.4,0.6,-5.5);add(box(0.35,2.4,0.35,0x6d4c41),1.4,0.6,-5.5);
    const bow=add(torus(1.7,0.11,0x8d5524,{emissive:0x5d4037,emissiveIntensity:0.8}),-4.5,2.2,3.4);
    bow.rotation.y=0.5;
    const arrow=add(cyl(0.05,0.05,2.6,0xffe082,{emissive:0xffc107,emissiveIntensity:1}),-4.5,2.2,3.4);
    arrow.rotation.x=Math.PI/2;arrow.visible=false;
    const flag=add(cone(0.45,2,0xec407a,{emissive:0xad1457,emissiveIntensity:0.9}),5.8,3.6,-4);
    add(cyl(0.07,0.07,3.8,0xcfd8dc),5.8,1.9,-4);
    const pads=[[-6,'AIM-'],[-2,'AIM+'],[2,'HOLD'],[6,'LOOSE']].map(([x,name])=>{
      ringAt(x,6.2,1.7,0xffd166);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6.2);group.add(t);return{x}});
    let aim=0,hold=0,round=0,msg=0,last=-1,flight=-1,hitX=0,hitY=0;
    const wind=()=>round?-3:2,drop=()=>round?3:2;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      flag.rotation.z=wind()>0?-Math.PI/2:Math.PI/2;
      flag.scale.setScalar(0.8+Math.abs(wind())*0.18);
      bow.position.x=-4.5+aim*0.35;bow.position.y=2.2+hold*0.3;
      if(flight>=0){flight+=info.dt*1.6;arrow.visible=true;
        arrow.position.set(-4.5+(hitX+4.5)*flight,2.2+(2.6+hitY-2.2)*flight+Math.sin(flight*Math.PI)*0.7,3.4-8.9*flight);
        if(flight>=1){flight=-1;arrow.visible=false;
          if(Math.abs(hitX)<=0.8&&Math.abs(hitY)<=0.8){round++;aim=0;hold=0;
            events.push({type:'judge',label:'GOLD - BOTH ERRORS SOLVED '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WINDAGE TRUE')}}}
          else events.push({type:'judge',label:(hitX>0.8?'DRIFTED DOWNWIND - AIM FURTHER INTO IT':hitX<-0.8?'OVERCOMPENSATED - AIM BACK':hitY<-0.8?'LOW - HOLD OVER MORE':'HIGH - HOLD LESS')});
          msg=0}}
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'WIND '+(wind()>0?'FROM LEFT':'FROM RIGHT')+' '+Math.abs(wind())+' AIM '+aim+' HOLD '+hold+' DROP '+drop()+' END '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,1.7))on=i});
      if(on>=0&&on!==last&&flight<0){msg=0;
        if(on===0)aim=clamp(aim-1,-5,5);
        else if(on===1)aim=clamp(aim+1,-5,5);
        else if(on===2)hold=hold>=5?0:hold+1;
        else{hitX=aim+wind();hitY=hold-drop();flight=0;
          events.push({type:'judge',label:'LOOSED - ARROW AWAY'})}
        if(on<3)events.push({type:'judge',label:'AIM '+aim+' HOLD '+hold})}
      last=on};
    return st}
  function buildDeadreckon(){
    const st=modernBase('deadreckon','Dead Reckoning Bearing Paces','Declination off, paces shortened by slope');
    add(box(17,0.3,17,0x2c3320),0,0.15,0);
    const hill=add(cone(4.6,3.2,0x546e4a,{emissive:0x2e4028,emissiveIntensity:0.5}),3.4,1.6,-3.6);
    const cache=add(box(1.1,0.8,1.1,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.1}),3.4,3.5,-3.6);
    ringAt(3.4,-3.6,1.7,0xffd166);
    const dial=add(cyl(1.5,1.5,0.24,0xeceff1),-4.8,0.55,-3.4);
    const needle=add(box(0.16,0.2,2.4,0xef5350,{emissive:0xb71c1c,emissiveIntensity:1.2}),-4.8,0.85,-3.4);
    const walker=add(sph(0.55,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:1}),-5,0.8,2.5);
    for(let i=0;i<6;i++)add(sph(0.22,0xffffff),-5+i*1.7,0.45,2.5-i*1.2);
    const pads=[[-6,'BEAR-'],[-2,'BEAR+'],[2,'PACE'],[6,'WALK']].map(([x,name])=>{
      ringAt(x,6.2,1.7,0x69f0ae);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6.2);group.add(t);return{x}});
    let bearing=40,paces=60,round=0,msg=0,last=-1,walk=-1,endX=0,endZ=0;
    const decl=()=>round?-8:6,trueB=()=>round?52:46,needP=()=>round?84:72;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      needle.rotation.y=-(bearing+decl())*Math.PI/180;
      cache.rotation.y=info.t*1.4;
      if(walk>=0){walk+=info.dt*0.8;
        walker.position.set(-5+(endX+5)*Math.min(1,walk),0.8+Math.min(1,walk)*2.2,2.5+(endZ-2.5)*Math.min(1,walk));
        if(walk>=1){walk=-1;
          const err=Math.hypot(endX-3.4,endZ+3.6);
          if(err<=1.5){round++;bearing=40;paces=60;
            events.push({type:'judge',label:'CACHE FOUND BLIND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'RECKONED TRUE')}}}
          else events.push({type:'judge',label:bearing+decl()!==trueB()?'BEARING OFF - DECLINATION SIGN?':paces<needP()?'SHORT - UPHILL PACES SHRINK':'OVERSHOT - TOO MANY PACES'});
          walker.position.set(-5,0.8,2.5);msg=0}}
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'MAP BEARING '+trueB()+' DECL '+(decl()>0?'+':'')+decl()+' COMPASS '+bearing+' PACES '+paces+' SLOPE '+(round?'STEEP':'GENTLE')+' LEG '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6.2,1.7))on=i});
      if(on>=0&&on!==last&&walk<0){msg=0;
        if(on===0)bearing=clamp(bearing-2,0,90);
        else if(on===1)bearing=clamp(bearing+2,0,90);
        else if(on===2)paces=paces>=110?40:paces+6;
        else{const a=(bearing+decl())*Math.PI/180,d=paces/needP()*10.2;
          endX=-5+Math.sin(a)*d;endZ=2.5-Math.cos(a)*d;walk=0;
          events.push({type:'judge',label:'WALKING IT BLIND'})}
        if(on<3)events.push({type:'judge',label:'COMPASS '+bearing+' PACES '+paces})}
      last=on};
    return st}
  function buildZdrag(){
    const st=modernBase('zdrag','Pulley Z-Drag Rescue Haul','Haul, reset, share the anchor');
    add(box(17,0.3,17,0x263238),0,0.15,0);
    const cliff=add(box(15,3.4,2.4,0x546e7a),0,1.7,-5.6);
    add(cyl(0.34,0.34,4.6,0x6d4c41),-5.6,2.3,-2.6);
    const litter=add(box(3.6,0.7,1.5,0xec407a,{emissive:0xad1457,emissiveIntensity:0.7}),2.8,0.8,-4.2);
    add(sph(0.5,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.8}),2.8,1.5,-4.2);
    const pulleys=[-3.4,0.2,3.4].map(x=>add(torus(0.52,0.14,0xffd166,{emissive:0xff8f00,emissiveIntensity:1}),x,3.4,-3.2));
    const rope=add(cyl(0.07,0.07,11,0xffffff),-0.6,3.4,-3.2);rope.rotation.z=Math.PI/2;
    const anchor2=add(box(0.9,1.4,0.9,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:0.4}),-6.8,0.7,-0.6);
    const pads=[[-6,'HAUL'],[-2,'RESET'],[3,'ANCHOR']].map(([x,name])=>{
      ringAt(x,6,1.8,0xffd166);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let prog=0,stroke=3,shared=false,round=0,msg=0,last=-1;
    const load=()=>round?150:110,goal=()=>round?12:9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      litter.position.x=2.8-prog*0.55;litter.position.y=0.8+prog*0.16;
      pulleys.forEach((p,i)=>{p.rotation.z=prog*(1+i*0.4)});
      anchor2.material.emissiveIntensity=shared?1.8:0.4;
      rope.scale.y=1-prog*0.02;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'LOAD '+load()+'KG PROGRESS '+prog+'/'+goal()+' STROKE LEFT '+stroke+' ANCHOR '+(shared?'SHARED':'SINGLE')+' HAUL '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.8))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(stroke<=0){prog=Math.max(0,prog-2);
            events.push({type:'judge',label:'OUT OF TRAVEL - LOAD SLIPPED, RESET FIRST'})}
          else if(!shared&&round){prog=Math.max(0,prog-1);stroke--;
            events.push({type:'judge',label:'ANCHOR CREAKING - SHARE IT BEFORE HAULING HEAVY'})}
          else{stroke--;prog++;
            events.push({type:'judge',label:'HAULED - 3:1 MINUS FRICTION, PROGRESS '+prog+'/'+goal()});
            if(prog>=goal()){round++;prog=0;stroke=3;shared=false;
              events.push({type:'judge',label:'LITTER OVER THE EDGE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'Z-DRAG TRUE')}}}}}
        else if(on===1){stroke=3;
          events.push({type:'judge',label:'PRUSIK RESET - FULL STROKE AGAIN'})}
        else{shared=!shared;
          events.push({type:'judge',label:shared?'SECOND ANCHOR EQUALISED':'BACK TO SINGLE ANCHOR'})}}
      last=on};
    return st}
  function buildSiphonhead(){
    const st=modernBase('siphonhead','Siphon Crest Prime Flow','Prime it, crest low, head drives flow');
    add(box(17,0.3,17,0x17303e),0,0.15,0);
    add(box(4.4,3.6,3.6,0x90a4ae),-4.6,1.8,-3);
    const src=add(box(3.8,2.6,3,0x29b6f6,{transparent:true,opacity:0.8,emissive:0x0288d1,emissiveIntensity:0.8}),-4.6,2.2,-3);
    add(box(4.4,1.8,3.6,0x78909c),4.8,0.9,-3);
    const dst=add(box(3.8,1.2,3,0x29b6f6,{transparent:true,opacity:0.8,emissive:0x0288d1,emissiveIntensity:0.8}),4.8,0.8,-3);
    const crest=add(torus(2.9,0.24,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.9}),0,3.4,-3);
    const stream=add(cyl(0.16,0.2,2.4,0x4fc3f7,{emissive:0x0288d1,emissiveIntensity:1.2}),3.2,2.4,-3);
    stream.visible=false;
    const pads=[[-6,'PRIME'],[-2,'CREST-'],[2,'CREST+'],[6,'OPEN']].map(([x,name])=>{
      ringAt(x,6,1.7,0x4fc3f7);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let primed=false,crestH=6,open=false,level=100,round=0,msg=0,last=-1;
    const limit=()=>round?5:7,head=()=>round?1.6:2.6;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      crest.position.y=1.4+crestH*0.42;
      const flowing=open&&primed&&crestH<=limit();
      if(flowing)level-=head()*info.dt*7;
      if(open&&primed&&crestH>limit()){primed=false;open=false;msg=0;
        events.push({type:'judge',label:'COLUMN BROKE AT THE CREST - REPRIME LOWER'})}
      stream.visible=flowing;
      src.scale.y=0.25+level/100*0.75;src.position.y=0.9+src.scale.y*1.1;
      dst.scale.y=1.6-level/100*0.9;
      crest.material.emissiveIntensity=crestH>limit()?2.2:primed?1.6:0.7;
      if(level<=12){round++;level=100;primed=false;open=false;crestH=6;
        events.push({type:'judge',label:'TANK DRAINED BY HEAD ALONE '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SIPHON TRUE')}}
        msg=0}
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'LEVEL '+Math.round(level)+'% CREST '+crestH+' HEAD '+head()+' '+(primed?'PRIMED':'AIR IN TUBE')+' TANK '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){primed=true;events.push({type:'judge',label:'TUBE FULL, NO AIR - PRIMED'})}
        else if(on===1)crestH=clamp(crestH-1,2,10);
        else if(on===2)crestH=clamp(crestH+1,2,10);
        else if(!primed)events.push({type:'judge',label:'NOTHING - AIR LOCK, PRIME FIRST'});
        else{open=!open;events.push({type:'judge',label:open?'OUTLET OPEN - HEAD DRIVES IT':'OUTLET CLOSED'})}
        if(on===1||on===2)events.push({type:'judge',label:'CREST NOW '+crestH})}
      last=on};
    return st}
  function buildSeedstrat(){
    const st=modernBase('seedstrat','Seed Stratification Chill Warm','Chill first, moisture in window, then warm');
    add(box(17,0.3,17,0x2a2118),0,0.15,0);
    add(box(8.6,0.7,4.6,0x6d4c41),0,0.7,-3);
    const sprouts=[];
    for(let i=0;i<6;i++){const x=-3.4+i*1.36;
      add(sph(0.42,0x8d5524),x,1.25,-3);
      const sp=add(cone(0.3,1.5,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:1}),x,1.6,-3);
      sp.visible=false;sprouts.push(sp)}
    const fridge=add(box(3,4.6,3,0xb3e5fc,{transparent:true,opacity:0.55,emissive:0x4fc3f7,emissiveIntensity:0.6}),-6,2.3,-3.4);
    const sun=add(sph(0.9,0xffd166,{emissive:0xff8f00,emissiveIntensity:1.4}),6,4.6,-3.4);
    const pads=[[-6,'CHILL'],[-2,'MIST'],[2,'WARM'],[6,'SOW']].map(([x,name])=>{
      ringAt(x,6,1.7,0x69f0ae);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let chill=0,moist=4,warm=false,round=0,msg=0,last=-1,sproutT=-1;
    const need=()=>round?9:6,moistOk=()=>round?(moist>=3&&moist<=6):(moist>=4&&moist<=8);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      fridge.material.emissiveIntensity=warm?0.2:1.1;
      sun.material.emissiveIntensity=warm?2.2:0.7;
      sprouts.forEach((s,i)=>{s.visible=sproutT>=0;
        if(s.visible)s.scale.y=clamp(sproutT-i*0.12,0.1,1.4)});
      if(sproutT>=0){sproutT+=info.dt;
        if(sproutT>2.2){sproutT=-1;round++;chill=0;moist=4;warm=false;
          events.push({type:'judge',label:'EVEN GERMINATION, WINTER COUNTED '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'STRATIFIED TRUE')}}
          msg=0}}
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CHILL '+chill+'/'+need()+' WEEKS MOISTURE '+moist+' '+(warm?'WARM':'COLD')+' SPECIES '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last&&sproutT<0){msg=0;
        if(on===0){if(warm)events.push({type:'judge',label:'ALREADY WARMED - CHILL NO LONGER COUNTS'});
          else if(!moistOk())events.push({type:'judge',label:moist<4?'TOO DRY - CHILL DOES NOT REGISTER':'SODDEN - MOULD, NOT DORMANCY'});
          else{chill++;events.push({type:'judge',label:'COLD MOIST WEEK '+chill+'/'+need()})}}
        else if(on===1){moist=moist>=10?0:moist+2;
          events.push({type:'judge',label:'MOISTURE NOW '+moist})}
        else if(on===2){warm=true;
          events.push({type:'judge',label:chill>=need()?'WARMTH AFTER WINTER - ROOTS WAKE':'WARMED EARLY - DORMANCY STILL LOCKED'})}
        else if(chill>=need()&&warm&&moistOk()){sproutT=0;
          events.push({type:'judge',label:'SOWN - WATCH THEM COME UP EVEN'})}
        else events.push({type:'judge',label:chill<need()?'SOWN DORMANT - NOTHING COMES UP':!warm?'STILL COLD - WARM BEFORE SOWING':'MOISTURE WRONG - FIX THE BED'})}
      last=on};
    return st}
  function buildAffinage(){
    const st=modernBase('affinage','Cheese Cave Affinage Rind','Wash, turn, vent to maturity');
    add(box(17,0.3,17,0x2b241c),0,0.15,0);
    add(box(13,0.4,4.6,0x8d6e63),0,1.1,-3.4);
    const wheel=add(cyl(2.3,2.3,1.15,0xf2c14e,{emissive:0xb8860b,emissiveIntensity:0.45}),0,2,-3.4);
    const rind=add(torus(2.3,0.3,0xe07b39,{emissive:0xa34d12,emissiveIntensity:0.7}),0,2.45,-3.4);
    rind.rotation.x=Math.PI/2;
    for(let i=0;i<4;i++)add(cyl(1.1,1.1,0.7,0xe8d8a8),-5.4+i*3.6,1.7,-6.2);
    const vent=add(box(2.4,2.4,0.4,0x90a4ae),6.2,4.4,-5.6);
    const pads=[[-6,'WASH'],[-2,'TURN'],[2,'VENT'],[6,'TASTE']].map(([x,name])=>{
      ringAt(x,6,1.7,0xffd166);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let mature=0,ammonia=2,uneven=0,round=0,msg=0,last=-1,turns=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      ammonia=clamp(ammonia+info.dt*(round?0.34:0.22),0,12);
      uneven=clamp(uneven+info.dt*0.3,0,10);
      wheel.rotation.y=turns*Math.PI/2;
      rind.material.emissiveIntensity=0.4+mature/14;
      vent.rotation.z=Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'MATURITY '+mature+'/10 AMMONIA '+ammonia.toFixed(0)+' UNEVEN '+uneven.toFixed(0)+' WHEEL '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(ammonia>8)events.push({type:'judge',label:'CAVE CHOKING - VENT BEFORE WASHING MORE'});
          else{mature++;ammonia=clamp(ammonia+1.2,0,12);
            events.push({type:'judge',label:'BRINE WASH - RIND FEEDS, MATURITY '+mature+'/10'})}}
        else if(on===1){turns++;uneven=0;
          events.push({type:'judge',label:'TURNED - NO SOGGY FACE'})}
        else if(on===2){ammonia=clamp(ammonia-4,0,12);
          events.push({type:'judge',label:'VENTED - AMMONIA DUMPED, RIND BREATHES'})}
        else if(mature>=10&&ammonia<=7&&uneven<=4){round++;
          mature=0;ammonia=2;uneven=0;
          events.push({type:'judge',label:'PASTE SUPPLE, RIND TRUE '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'AFFINAGE TRUE')}}}
        else events.push({type:'judge',label:mature<10?'CHALKY CORE - KEEP WASHING':ammonia>7?'AMMONIA BITE - VENT THE CAVE':'ONE FACE SOGGY - TURN IT'})}
      last=on};
    return st}

  function buildTidegauge(){
    const st=modernBase('tidegauge','Tide Gauge Stilling Well','Damp the swell, read the mean');
    add(box(17,0.3,17,0x12303e),0,0.15,0);
    add(box(7,1.2,5,0x1565c0,{transparent:true,opacity:0.75,emissive:0x0288d1,emissiveIntensity:0.7}),-4.4,1.1,-3.4);
    const well=add(cyl(1.15,1.15,5.4,0x90a4ae,{transparent:true,opacity:0.55}),2.8,2.7,-3.4);
    const float=add(cyl(0.85,0.85,0.5,0xffd166,{emissive:0xff8f00,emissiveIntensity:1}),2.8,2.2,-3.4);
    const chart=add(box(3.4,4.2,0.3,0xfff8e1),6.6,2.6,-3.4);
    const pads=[[-6,'ZERO'],[-2,'ORIFICE'],[2,'SETTLE'],[6,'LOG']].map(([x,name])=>{
      ringAt(x,6,1.7,0x4fc3f7);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let zeroed=false,orifice=3,settled=0,round=0,msg=0,last=-1;
    const ideal=()=>round?2:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const swell=Math.sin(info.t*3.1)*(round?0.85:0.6);
      const damp=orifice===ideal()?0.12:orifice<ideal()?0.05:0.75;
      float.position.y=2.2+round*0.5+swell*damp;
      chart.rotation.z=swell*damp*0.2;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'ORIFICE '+orifice+' '+(zeroed?'ZEROED':'NOT ZEROED')+' SETTLED '+settled+'/3 TIDE '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){zeroed=true;events.push({type:'judge',label:'ZEROED TO BENCHMARK'})}
        else if(on===1){orifice=orifice>=5?1:orifice+1;settled=0;
          events.push({type:'judge',label:'ORIFICE NOW '+orifice})}
        else if(on===2){if(!zeroed)events.push({type:'judge',label:'FLOAT BOUNCES - ZERO FIRST'});
          else if(orifice!==ideal())events.push({type:'judge',label:orifice<ideal()?'WELL LAGS THE TIDE - OPEN ORIFICE':'CHOP IN THE WELL - NARROW ORIFICE'});
          else{settled++;events.push({type:'judge',label:'MEAN HELD STEADY '+settled+'/3'})}}
        else if(zeroed&&orifice===ideal()&&settled>=3){round++;
          zeroed=false;orifice=4;settled=0;
          events.push({type:'judge',label:'MEAN SEA LEVEL LOGGED '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TIDE GAUGE TRUE')}}}
        else events.push({type:'judge',label:!zeroed?'DATUM UNKNOWN - ZERO IT':orifice!==ideal()?'READING IS NOISE OR LAG':'LET IT SETTLE THREE READS'})}
      last=on};
    return st}
  function buildAnnealing(){
    const st=modernBase('annealing','Glass Annealing Lehr','Soak, then cool slowly');
    add(box(17,0.3,17,0x2b1a12),0,0.15,0);
    add(box(11,4.6,4.6,0x6d4c41),0,2.3,-3.6);
    const piece=add(sph(1.5,0xffab40,{transparent:true,opacity:0.85,emissive:0xff6d00,emissiveIntensity:1.4}),0,2.4,-3.2);
    add(box(12,0.4,2.6,0x37474f),0,0.9,-3.2);
    const pads=[[-6,'LOAD'],[-2,'SOAK'],[2,'RAMP'],[6,'CHECK']].map(([x,name])=>{
      ringAt(x,6,1.7,0xffab40);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let loaded=false,soak=0,ramp=0,stress=0,round=0,msg=0,last=-1;
    const needSoak=()=>round?5:3,needRamp=()=>round?6:4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      piece.material.emissiveIntensity=loaded?Math.max(0.25,1.6-ramp*0.2):0.5;
      piece.position.x=-3+ramp*1.1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SOAK '+soak+'/'+needSoak()+' RAMP '+ramp+'/'+needRamp()+' STRESS '+stress+' PIECE '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){loaded=true;soak=0;ramp=0;stress=0;
          events.push({type:'judge',label:'PIECE IN THE LEHR, STILL GLOWING'})}
        else if(on===1){if(!loaded)events.push({type:'judge',label:'EMPTY LEHR - LOAD FIRST'});
          else if(ramp>0)events.push({type:'judge',label:'ALREADY COOLING - SOAK WINDOW GONE'});
          else{soak++;events.push({type:'judge',label:'STRESS RELAXING '+soak+'/'+needSoak()})}}
        else if(on===2){if(!loaded)events.push({type:'judge',label:'NOTHING TO COOL'});
          else{ramp++;if(soak<needSoak())stress+=2;
            events.push({type:'judge',label:soak<needSoak()?'RAMPED UNSOAKED - STRESS LOCKED IN':'SLOW RAMP STEP '+ramp+'/'+needRamp()})}}
        else if(loaded&&soak>=needSoak()&&ramp>=needRamp()&&stress===0){round++;
          loaded=false;soak=0;ramp=0;
          events.push({type:'judge',label:'POLARISCOPE CLEAN, NO STRAIN '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ANNEALED TRUE')}}}
        else events.push({type:'judge',label:!loaded?'LOAD A PIECE FIRST':stress>0?'CRACKED UNDER THE SCOPE - RELOAD AND SOAK':soak<needSoak()?'STILL STRESSED - SOAK LONGER':'STILL HOT - FINISH THE RAMP'})}
      last=on};
    return st}
  function buildLunardistance(){
    const st=modernBase('lunardistance','Lunar Distance Sight','Moon to star gives Greenwich time');
    add(box(17,0.3,17,0x10162e),0,0.15,0);
    const moon=add(sph(1.6,0xf5f3ce,{emissive:0xfff9c4,emissiveIntensity:1.2}),-4.6,5.2,-4);
    const star=add(sph(0.55,0xffffff,{emissive:0xffffff,emissiveIntensity:2}),4.8,5.8,-4);
    add(cyl(0.12,0.12,9.6,0xffd166,{emissive:0xff8f00,emissiveIntensity:0.8}),0,5.5,-4).rotation.z=Math.PI/2;
    add(box(6,1,3,0x37474f),0,0.8,-3.4);
    const pads=[[-6,'SIGHT'],[-2,'LIMB'],[2,'CLEAR'],[6,'FIX']].map(([x,name])=>{
      ringAt(x,6,1.7,0xfff9c4);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let sight=false,limb=false,cleared=false,round=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      moon.position.y=5.2+Math.sin(info.t*0.8)*0.25;
      star.material.emissiveIntensity=1.4+Math.sin(info.t*5)*0.7;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:(sight?'ANGLE READ':'NO SIGHT')+' '+(limb?'LIMB CORRECTED':'LIMB RAW')+' '+(cleared?'CLEARED':'UNCLEARED')+' SIGHT '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){sight=true;events.push({type:'judge',label:'SEXTANT ANGLE READ, MOON TO STAR'})}
        else if(on===1){if(!sight)events.push({type:'judge',label:'NO ANGLE TO CORRECT'});
          else{limb=true;events.push({type:'judge',label:'SEMIDIAMETER ADDED, CENTRE FOUND'})}}
        else if(on===2){if(!limb)events.push({type:'judge',label:'CLEAR THE CENTRE, NOT THE LIMB'});
          else{cleared=true;events.push({type:'judge',label:'PARALLAX AND REFRACTION CLEARED'})}}
        else if(sight&&limb&&cleared){round++;
          sight=false;limb=false;cleared=false;
          events.push({type:'judge',label:'GREENWICH TIME FROM THE MOON '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'LUNAR FIX TRUE')}}}
        else events.push({type:'judge',label:!sight?'TAKE THE SIGHT FIRST':!limb?'HALF A DEGREE OFF - LIMB':'MOON IS CLOSE - CLEAR PARALLAX'})}
      last=on};
    return st}
  function buildReefing(){
    const st=modernBase('reefing','Sail Reefing Gust Front','Shorten sail before the gust');
    add(box(17,0.3,17,0x0e2a3a),0,0.15,0);
    add(box(7,0.8,2.6,0x8d6e63),0,1,-3);
    add(cyl(0.16,0.16,7.6,0xd7ccc8),-0.8,4.6,-3);
    const sail=add(box(0.25,5.6,4.6,0xfff8e1,{emissive:0xffe082,emissiveIntensity:0.35}),0.9,4.6,-3);
    const front=add(box(2.2,5,13,0x263238,{transparent:true,opacity:0.7}),-7,2.8,0);
    const pads=[[-6,'EASE'],[-2,'DROP'],[2,'TIE'],[6,'SHAKE']].map(([x,name])=>{
      ringAt(x,6,1.7,0xfff8e1);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let eased=false,dropped=false,tied=false,gust=0,round=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      gust=clamp(gust+info.dt*(round?0.11:0.08),0,1);
      front.position.x=-7+gust*11;
      sail.scale.y=dropped?0.55:1;sail.position.y=dropped?3.4:4.6;
      sail.rotation.z=gust>0.75&&!tied?Math.sin(info.t*6)*0.14:Math.sin(info.t*2)*0.03;
      if(gust>=1){gust=0;
        if(tied){events.push({type:'judge',label:'GUST HIT, REEF HELD, BOAT FLAT'})}
        else{eased=false;dropped=false;
          events.push({type:'judge',label:'ROUNDED UP IN THE GUST - REEF EARLIER'})}
        tied=false;msg=0}
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'GUST '+Math.round(gust*100)+'% '+(eased?'EASED':'SHEET ON')+' '+(dropped?'REEFED':'FULL SAIL')+' '+(tied?'TIED':'UNTIED')+' FRONT '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){eased=true;events.push({type:'judge',label:'SHEET EASED, SAIL SPILLS WIND'})}
        else if(on===1){if(!eased)events.push({type:'judge',label:'HALYARD LOADED - EASE FIRST'});
          else{dropped=true;events.push({type:'judge',label:'DOWN TO THE REEF POINT'})}}
        else if(on===2){if(!dropped)events.push({type:'judge',label:'NOTHING TO TIE - DROP FIRST'});
          else{tied=true;events.push({type:'judge',label:'REEF TIED, OUTHAUL TENSIONED'})}}
        else if(tied&&gust>0.8){round++;gust=0;eased=false;dropped=false;tied=false;
          events.push({type:'judge',label:'SHAKEN OUT AFTER THE FRONT '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'REEFED TRUE')}}}
        else events.push({type:'judge',label:!tied?'GUST STILL COMING - FINISH THE REEF':'FRONT NOT HERE YET - HOLD THE REEF'})}
      last=on};
    return st}
  function buildMarbling(){
    const st=modernBase('marbling','Paper Marbling Bath','Float, comb, lift once');
    add(box(17,0.3,17,0x241a2e),0,0.15,0);
    add(box(10,1,6.4,0x37474f),0,0.8,-3.2);
    const bath=add(box(9.2,0.35,5.6,0x4a148c,{emissive:0x6a1b9a,emissiveIntensity:0.7}),0,1.45,-3.2);
    const rings=[0xef5350,0xffd166,0x4fc3f7,0x69f0ae].map((c,i)=>{
      const r=add(torus(0.7+i*0.45,0.13,c,{emissive:c,emissiveIntensity:1}),-2.6+i*1.7,1.75,-3.2);
      r.rotation.x=Math.PI/2;r.visible=false;return r});
    const pads=[[-6,'SIZE'],[-2,'DROP'],[2,'COMB'],[6,'LIFT']].map(([x,name])=>{
      ringAt(x,6,1.7,0xba68c8);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let sized=false,drops=0,combed=0,round=0,msg=0,last=-1;
    const needDrops=()=>round?5:4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      rings.forEach((r,i)=>{r.visible=drops>i;r.scale.setScalar(1+combed*0.25+Math.sin(info.t*2+i)*0.04)});
      bath.material.emissiveIntensity=sized?0.9:0.35;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:(sized?'BATH SIZED':'BATH THIN')+' DROPS '+drops+'/'+needDrops()+' COMB '+combed+'/2 BATH '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){sized=true;drops=0;combed=0;
          events.push({type:'judge',label:'SIZE FLOATED, SURFACE HOLDS'})}
        else if(on===1){if(!sized)events.push({type:'judge',label:'PIGMENT SANK - SIZE THE BATH'});
          else if(combed>0)events.push({type:'judge',label:'PATTERN COMBED - DROPS TEAR IT'});
          else{drops++;events.push({type:'judge',label:'PIGMENT RING FLOATS '+drops+'/'+needDrops()})}}
        else if(on===2){if(drops<needDrops())events.push({type:'judge',label:'TOO LITTLE PIGMENT TO COMB'});
          else if(combed>=2)events.push({type:'judge',label:'FEATHERS TEARING - STOP COMBING'});
          else{combed++;events.push({type:'judge',label:'COMB PASS '+combed+'/2, FEATHERS FORM'})}}
        else if(sized&&drops>=needDrops()&&combed>=1){round++;
          sized=false;drops=0;combed=0;
          events.push({type:'judge',label:'PRINT LIFTED CLEAN '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MARBLED TRUE')}}}
        else events.push({type:'judge',label:!sized?'SIZE THE BATH FIRST':drops<needDrops()?'MORE PIGMENT RINGS':'COMB BEFORE YOU LIFT'})}
      last=on};
    return st}
  function buildElectroplate(){
    const st=modernBase('electroplate','Copper Electroplating Bath','Current density plates, excess burns');
    add(box(17,0.3,17,0x1a2332),0,0.15,0);
    add(box(10,2.2,5.6,0x1565c0,{transparent:true,opacity:0.65,emissive:0x0288d1,emissiveIntensity:0.6}),0,1.4,-3.4);
    const anode=add(box(0.5,3.6,3.6,0xb87333,{emissive:0x8d5524,emissiveIntensity:0.8}),-3.6,2.6,-3.4);
    const work=add(box(0.5,3.2,3,0x90a4ae,{emissive:0xb87333,emissiveIntensity:0.1}),3.6,2.6,-3.4);
    const pads=[[-6,'CLEAN'],[-2,'CURRENT'],[2,'AGITATE'],[6,'PLATE']].map(([x,name])=>{
      ringAt(x,6,1.7,0xffab40);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let clean=false,current=2,agitated=false,thick=0,round=0,msg=0,last=-1;
    const ideal=()=>round?3:4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      work.material.emissiveIntensity=0.1+thick*0.22;
      anode.position.x=-2.2-current*0.35;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CURRENT '+current+' '+(clean?'CLEAN':'GREASY')+' '+(agitated?'AGITATED':'STILL')+' COAT '+thick+'/4 PART '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){clean=true;thick=0;agitated=false;
          events.push({type:'judge',label:'WORK DEGREASED, COPPER WILL STICK'})}
        else if(on===1){current=current>=7?1:current+1;
          events.push({type:'judge',label:'CURRENT DENSITY NOW '+current})}
        else if(on===2){agitated=true;
          events.push({type:'judge',label:'BATH AGITATED, IONS FED TO RECESSES'})}
        else if(!clean)events.push({type:'judge',label:'PLATE PEELED OFF GREASE - CLEAN FIRST'});
        else if(current>ideal()+1){thick=0;clean=false;
          events.push({type:'judge',label:'BURNT BLACK AND POWDERY - LOWER CURRENT'})}
        else if(current<ideal()-1)events.push({type:'judge',label:'PATCHY AND THIN - RAISE CURRENT'});
        else if(round&&!agitated)events.push({type:'judge',label:'RECESSES STARVED - AGITATE'});
        else{thick++;
          events.push({type:'judge',label:'EVEN COPPER LAYER '+thick+'/4'});
          if(thick>=4){round++;clean=false;current=2;agitated=false;thick=0;
            events.push({type:'judge',label:'THICKNESS TRUE, EDGES CLEAN '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PLATED TRUE')}}}}}
      last=on};
    return st}


  function buildCompostheat(){
    const st=modernBase('compostheat','Compost Thermophilic Turn','Greens, browns, water, oxygen, heat');
    add(box(17,0.3,17,0x26351c),0,0.15,0);
    const pile=add(cone(4.6,4.2,0x5d4037,{emissive:0xff6d00,emissiveIntensity:0.15}),0,2.1,-3.4);
    add(box(0.35,4.4,0.35,0x90a4ae),3.4,2.6,-3.4);
    const steam=[0,1,2].map(i=>add(cyl(0.5+i*0.25,0.5+i*0.25,1.6,0xeceff1,{transparent:true,opacity:0.55}),-1+i,5+i*0.9,-3.4));
    const pads=[[-6,'GREENS'],[-2,'BROWNS'],[2,'TURN'],[6,'CURE']].map(([x,name])=>{
      ringAt(x,6,1.7,0xaed581);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let greens=0,browns=0,turns=0,heat=20,round=0,msg=0,last=-1;
    const ratio=()=>greens===0?99:browns/greens;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const fed=greens>0&&ratio()>=2&&ratio()<=4;
      heat=clamp(heat+info.dt*(fed?2.2:-0.8),18,72);
      pile.material.emissiveIntensity=0.1+Math.max(0,heat-35)*0.02;
      steam.forEach((s,i)=>{s.visible=heat>45;s.position.y=5+i*0.9+Math.sin(info.t*2+i)*0.2});
      if(heat>=70){heat=45;greens=0;
        events.push({type:'judge',label:'CORE COOKED DRY - GREENS BURNT OFF, REBUILD'})}
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CORE '+Math.round(heat)+'C GREENS '+greens+' BROWNS '+browns+' TURNS '+turns+'/2 PILE '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){greens++;events.push({type:'judge',label:'GREENS IN, NITROGEN FOR THE MICROBES '+greens})}
        else if(on===1){browns++;events.push({type:'judge',label:'BROWNS IN, CARBON AND AIR POCKETS '+browns})}
        else if(greens===0)events.push({type:'judge',label:'NOTHING TO TURN - FEED GREENS FIRST'});
        else if(ratio()<2)events.push({type:'judge',label:'SLIMY AND SOUR - MORE BROWNS THAN GREENS'});
        else if(ratio()>4)events.push({type:'judge',label:'ALL CARBON, NO FUEL - ADD GREENS'});
        else if(heat<45)events.push({type:'judge',label:'PILE STILL COLD - LET IT HEAT BEFORE TURNING'});
        else{turns++;heat=Math.max(40,heat-9);
          events.push({type:'judge',label:'TURNED, OXYGEN BACK IN, HEAT DUMPED '+turns+'/2'})}
        if(on===3){
          if(turns<2)events.push({type:'judge',label:!greens?'BUILD THE PILE FIRST':ratio()<2?'SOUR PILE WILL NOT CURE':ratio()>4?'UNCOOKED BROWNS WILL NOT CURE':'TURN TWICE BEFORE CURING'});
          else{round++;greens=0;browns=0;turns=0;heat=20;
            events.push({type:'judge',label:'DARK, EARTHY, FINISHED COMPOST '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'COMPOST TRUE')}}}}}
      last=on};
    return st}
  function buildChocolatetemper(){
    const st=modernBase('chocolatetemper','Chocolate Temper Crystal Curve','Melt, cool, seed, rewarm, snap');
    add(box(17,0.3,17,0x2b1a12),0,0.15,0);
    add(cyl(3.6,3.6,2.2,0x8d6e63),-3,1.4,-3.4);
    const choc=add(cyl(3.1,3.1,0.5,0x4e2a1a,{emissive:0x6d3b22,emissiveIntensity:0.5}),-3,2.6,-3.4);
    const bar=add(box(4.6,0.5,3,0x5d3420,{emissive:0x8a5a33,emissiveIntensity:0.15}),3.6,1.2,-3.4);
    const pads=[[-6,'MELT'],[-2,'COOL'],[2,'SEED'],[6,'MOULD']].map(([x,name])=>{
      ringAt(x,6,1.7,0xd7a86e);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let temp=20,melted=false,seeded=false,round=0,msg=0,last=-1;
    const work=()=>round?[30,32]:[31,33];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      choc.material.emissiveIntensity=0.2+clamp(temp-20,0,30)*0.03;
      bar.material.emissiveIntensity=seeded?0.75:0.15;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CHOCOLATE '+temp+'C '+(melted?'CRYSTALS OUT':'OLD CRYSTALS IN')+' '+(seeded?'FORM V SEEDED':'UNSEEDED')+' WORK '+work()[0]+'-'+work()[1]+'C BATCH '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){temp=temp>=50?20:temp+10;if(temp>=45){melted=true;seeded=false}
          events.push({type:'judge',label:'BATH NOW '+temp+'C'+(melted?', EVERY CRYSTAL MELTED OUT':'')})}
        else if(on===1){if(!melted)events.push({type:'judge',label:'OLD CRYSTALS SURVIVE - MELT FULLY FIRST'});
          else{temp=Math.max(24,temp-4);
            events.push({type:'judge',label:'COOLING TO '+temp+'C, SEED CRYSTALS GROW'})}}
        else if(on===2){if(!melted)events.push({type:'judge',label:'SEED IN UNMELTED CHOCOLATE IS JUST LUMPS'});
          else if(temp>30)events.push({type:'judge',label:'TOO WARM, SEED MELTS ON CONTACT - COOL MORE'});
          else if(temp<26)events.push({type:'judge',label:'TOO COLD, UNSTABLE FORMS FLOOD IN - REWARM'});
          else{seeded=true;temp=work()[0]+1;
            events.push({type:'judge',label:'FORM V SEEDED, REWARMED TO '+temp+'C'})}}
        else if(!seeded)events.push({type:'judge',label:!melted?'GREY BLOOM GUARANTEED - MELT FIRST':'NO FORM V, NO SNAP - SEED IT'});
        else if(temp<work()[0]||temp>work()[1])events.push({type:'judge',label:'OUT OF WORKING WINDOW - THICK OR BLOOMED'});
        else{round++;temp=20;melted=false;seeded=false;
          events.push({type:'judge',label:'GLOSSY BAR, CLEAN SNAP '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TEMPER TRUE')}}}}
      last=on};
    return st}
  function buildAquaponics(){
    const st=modernBase('aquaponics','Aquaponics Nitrogen Cycle','Feed, bacteria, plants, clear water');
    add(box(17,0.3,17,0x10262b),0,0.15,0);
    add(box(8.4,2.6,4.6,0x0288d1,{transparent:true,opacity:0.6,emissive:0x0277bd,emissiveIntensity:0.6}),-3.4,1.6,-3.4);
    const fish=add(cone(0.8,2.4,0xffab40,{emissive:0xff8f00,emissiveIntensity:0.7}),-3.4,1.8,-3.4);
    fish.rotation.z=Math.PI/2;
    add(box(6.4,1,4.4,0x33691e),4.2,2.8,-3.4);
    const greens=[-1,0,1].map(i=>add(cone(0.9,2.2,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:0.6}),4.2+i*1.9,4.3,-3.4));
    const pads=[[-6,'FEED'],[-2,'BACTERIA'],[2,'PLANTS'],[6,'TEST']].map(([x,name])=>{
      ringAt(x,6,1.7,0x4fc3f7);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let ammonia=0,nitrite=0,nitrate=0,plants=0,round=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      fish.position.x=-3.4+Math.sin(info.t*1.4)*2.2;
      fish.rotation.y=Math.cos(info.t*1.4)>0?0:Math.PI;
      greens.forEach((g,i)=>{g.visible=plants>i;g.scale.setScalar(0.8+nitrate*0.12)});
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'AMMONIA '+ammonia+' NITRITE '+nitrite+' NITRATE '+nitrate+' PLANTS '+plants+'/3 SYSTEM '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){ammonia++;
          events.push({type:'judge',label:ammonia>3?'OVERFED, AMMONIA SPIKING, FISH GASP':'FISH FED, AMMONIA '+ammonia})}
        else if(on===1){if(ammonia===0&&nitrite===0)events.push({type:'judge',label:'BACTERIA STARVE WITHOUT WASTE - FEED FIRST'});
          else if(ammonia>0){ammonia--;nitrite++;
            events.push({type:'judge',label:'AMMONIA BACTERIA WORK, NITRITE '+nitrite})}
          else{nitrite--;nitrate++;
            events.push({type:'judge',label:'NITRITE BACTERIA WORK, NITRATE '+nitrate})}}
        else if(on===2){if(plants>=3)events.push({type:'judge',label:'BED FULL, HARVEST BEFORE MORE SEEDLINGS'});
          else{plants++;events.push({type:'judge',label:'SEEDLING IN, ROOTS IN THE FLOW '+plants+'/3'})}}
        else if(ammonia>0)events.push({type:'judge',label:'AMMONIA PRESENT - BACTERIA NOT CAUGHT UP'});
        else if(nitrite>0)events.push({type:'judge',label:'NITRITE PRESENT - SECOND COLONY LAGGING'});
        else if(plants<3)events.push({type:'judge',label:'NITRATE HAS NOWHERE TO GO - PLANT THE BED'});
        else if(nitrate<2)events.push({type:'judge',label:'PLANTS HUNGRY - FEED THE LOOP MORE'});
        else{round++;ammonia=0;nitrite=0;nitrate=0;plants=0;
          events.push({type:'judge',label:'CLEAR WATER, FED PLANTS, CALM FISH '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CYCLE TRUE')}}}}
      last=on};
    return st}
  function buildSolderreflow(){
    const st=modernBase('solderreflow','Solder Reflow Profile','Ramp, soak, peak, cool in order');
    add(box(17,0.3,17,0x1c2420),0,0.15,0);
    add(box(13,3.2,5.4,0x546e7a),0,2.2,-3.6);
    const glow=add(box(12.2,0.5,4.6,0xff6d00,{emissive:0xff6d00,emissiveIntensity:0.2}),0,1.1,-3.6);
    const board=add(box(4.2,0.35,3,0x1b5e20,{emissive:0x69f0ae,emissiveIntensity:0.35}),-4.5,1.55,-3.6);
    const pads=[[-6,'RAMP'],[-2,'SOAK'],[2,'PEAK'],[6,'COOL']].map(([x,name])=>{
      ringAt(x,6,1.7,0xffab40);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let temp=25,stage=0,round=0,msg=0,last=-1;
    const peak=()=>round?245:220;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      glow.material.emissiveIntensity=0.15+clamp(temp-25,0,230)*0.004;
      board.position.x=-4.5+stage*3;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BOARD '+temp+'C STAGE '+['RAMP','SOAK','PEAK','COOL','DONE'][stage]+' PEAK TARGET '+peak()+'C BOARD '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(stage>0)events.push({type:'judge',label:'ALREADY PAST RAMP - PROFILE ONLY GOES FORWARD'});
          else{temp+=35;
            if(temp>150){temp=25;events.push({type:'judge',label:'RAMPED TOO FAST, PARTS TOMBSTONED - RESTART'})}
            else events.push({type:'judge',label:'RAMPING GENTLY, BOARD '+temp+'C'})}}
        else if(on===1){if(stage>1)events.push({type:'judge',label:'SOAK IS BEHIND YOU - KEEP THE PROFILE MOVING'});
          else if(temp<120)events.push({type:'judge',label:'TOO COLD TO SOAK - RAMP FIRST'});
          else{stage=2;temp=160;
            events.push({type:'judge',label:'SOAKED, FLUX ACTIVE, BOARD EVEN AT 160C'})}}
        else if(on===2){if(stage<2)events.push({type:'judge',label:'PEAK WITHOUT SOAK - FLUX NEVER WOKE'});
          else if(stage>2)events.push({type:'judge',label:'PEAK ALREADY HELD - COOL IT NOW'});
          else{temp+=30;
            if(temp>peak()+25){temp=25;stage=0;
              events.push({type:'judge',label:'COOKED THE BOARD - PROFILE RESTARTS'})}
            else if(temp>=peak()){stage=3;
              events.push({type:'judge',label:'LIQUIDUS REACHED, JOINTS WET AND SHINE'})}
            else events.push({type:'judge',label:'CLIMBING TO PEAK, BOARD '+temp+'C'})}}
        else if(stage<3)events.push({type:'judge',label:stage<1?'COLD BOARD, NOTHING TO COOL':stage<2?'COOLING MID RAMP CRACKS JOINTS':'SOLDER NEVER MELTED - PEAK FIRST'});
        else{round++;temp=25;stage=0;
          events.push({type:'judge',label:'FINE GRAIN, BRIGHT JOINTS, BOARD DONE '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'REFLOW TRUE')}}}}
      last=on};
    return st}
  function buildSnowmaking(){
    const st=modernBase('snowmaking','Snowmaking Wet-Bulb Window','Wet bulb, water, hang time, snow');
    add(box(17,0.3,17,0x16232e),0,0.15,0);
    add(cyl(0.35,0.35,5.6,0x90a4ae),-5,2.8,-3.4);
    const gun=add(cyl(0.9,1.2,3.4,0xffd166,{emissive:0xffb300,emissiveIntensity:0.5}),-4,5.6,-3.4);
    gun.rotation.z=1.1;
    const plume=add(cone(2.6,9,0xe1f5fe,{transparent:true,opacity:0.55,emissive:0xb3e5fc,emissiveIntensity:0.6}),2.5,4.4,-3.4);
    plume.rotation.z=1.85;
    const pile=add(cone(3.6,2.6,0xffffff,{emissive:0xe1f5fe,emissiveIntensity:0.35}),5,1.3,-3.4);
    const pads=[[-6,'WETBULB'],[-2,'WATER'],[2,'AIM'],[6,'GROOM']].map(([x,name])=>{
      ringAt(x,6,1.7,0xb3e5fc);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let wetbulb=-6,water=2,aimed=false,snow=0,round=0,msg=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      wetbulb=clamp(wetbulb+info.dt*(round?0.09:0.05),-10,0);
      plume.visible=aimed;plume.scale.setScalar(0.6+water*0.16);
      pile.scale.setScalar(0.5+snow*0.16);
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'WET BULB '+wetbulb.toFixed(1)+'C WATER '+water+' '+(aimed?'PLUME FLYING':'GUN PARKED')+' SNOW '+snow+'/4 NIGHT '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){events.push({type:'judge',label:wetbulb<=-4?'WET BULB '+wetbulb.toFixed(1)+'C, DROPLETS WILL FREEZE':'WET BULB '+wetbulb.toFixed(1)+'C, MARGINAL AIR, EASE WATER'})}
        else if(on===1){water=water>=6?1:water+1;
          events.push({type:'judge',label:'WATER FLOW NOW '+water})}
        else if(wetbulb>-2)events.push({type:'judge',label:'WET BULB TOO WARM - THAT IS RAIN, NOT SNOW'});
        else if(water>Math.abs(wetbulb)+1){snow=Math.max(0,snow-1);aimed=false;
          events.push({type:'judge',label:'TOO MUCH WATER FOR THIS AIR - SLUSH PILE'});
        }
        else{aimed=true;snow++;
          events.push({type:'judge',label:'DROPLETS FROZE IN FLIGHT, SNOW '+snow+'/4'})}
        if(on===3){
          if(snow<4)events.push({type:'judge',label:!aimed?'NO SNOW TO GROOM - AIM THE GUN':'PILE TOO THIN TO GROOM, MAKE MORE'});
          else{round++;wetbulb=-6;water=2;aimed=false;snow=0;
            events.push({type:'judge',label:'CORDUROY GROOMED BEFORE DAWN '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SNOW TRUE')}}}}}
      last=on};
    return st}
  function buildSilkreeling(){
    const st=modernBase('silkreeling','Silk Reeling Cocoon Bath','Soften, find ends, reel even thread');
    add(box(17,0.3,17,0x2a2118),0,0.15,0);
    add(cyl(3.8,3.8,2,0x8d6e63),-3.4,1.2,-3.4);
    const bath=add(cyl(3.3,3.3,0.45,0xffecb3,{emissive:0xffd166,emissiveIntensity:0.45}),-3.4,2.3,-3.4);
    const cocoons=[0,1,2,3,4].map(i=>add(cyl(0.55,0.55,1.3,0xfff8e1,{emissive:0xffe082,emissiveIntensity:0.5}),-5+i*0.95,2.8,-3.4));
    const reel=add(cyl(1.9,1.9,0.6,0xd7a86e,{emissive:0xffd166,emissiveIntensity:0.4}),4,3,-3.4);
    reel.rotation.x=Math.PI/2;
    const pads=[[-6,'BATH'],[-2,'BRUSH'],[2,'JOIN'],[6,'REEL']].map(([x,name])=>{
      ringAt(x,6,1.7,0xffe082);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let temp=60,ends=0,joined=0,length=0,round=0,msg=0,last=-1;
    const want=()=>round?4:6;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      bath.material.emissiveIntensity=0.25+clamp(temp-50,0,45)*0.012;
      cocoons.forEach((c,i)=>{c.visible=joined>i;c.position.y=2.8+Math.sin(info.t*2.4+i)*0.12});
      reel.rotation.y=info.t*(joined?1.6:0.2);
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BATH '+temp+'C ENDS '+ends+' FILAMENTS '+joined+'/'+want()+' REELED '+length+'/4 BATCH '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){temp=temp>=95?55:temp+10;
          events.push({type:'judge',label:'BATH NOW '+temp+'C'+(temp>90?', SERICIN COOKING OFF TOO FAST':'')})}
        else if(temp<70)events.push({type:'judge',label:'SERICIN STILL GLUED SHUT - WARM THE BATH'});
        else if(temp>90){ends=0;joined=0;
          events.push({type:'judge',label:'FILAMENTS BROKE IN HOT BATH - COOL AND REBRUSH'})}
        else if(on===1){ends++;
          events.push({type:'judge',label:'TRUE END FOUND BY BRUSHING '+ends})}
        else if(on===2){if(ends<=joined)events.push({type:'judge',label:'NO FREE END TO JOIN - BRUSH MORE COCOONS'});
          else if(joined>=want())events.push({type:'judge',label:'THREAD ALREADY AT COUNT - REEL IT'});
          else{joined++;
            events.push({type:'judge',label:'FILAMENT JOINED, THREAD NOW '+joined+'/'+want()})}}
        else if(joined<want())events.push({type:'judge',label:joined===0?'NOTHING ON THE REEL - JOIN FILAMENTS':'THREAD TOO THIN, COCOON DROPPED - JOIN MORE'});
        else{length++;if(length<4)joined=Math.max(0,joined-2);
          events.push({type:'judge',label:'EVEN THREAD REELED '+length+'/4'+(length<4?', COCOONS SPENT, REPLACE THEM':'')});
          if(length>=4){round++;temp=60;ends=0;joined=0;length=0;
            events.push({type:'judge',label:'LUSTROUS SKEIN OFF THE REEL '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SILK TRUE')}}}}}
      last=on};
    return st}

  function buildBellfounding(){
    const st=modernBase('bellfounding','Bell Founding Mould Pour','Dry mould, one pour, five partials');
    add(box(17,0.3,17,0x241c14),0,0.15,0);
    add(cyl(3.4,4.2,4.6,0x8d6e63),-3.6,2.3,-3.4);
    const bell=add(cone(2.6,3.8,0xb08d57,{emissive:0xffb300,emissiveIntensity:0.25}),3.8,2.6,-3.4);
    const pads=[[-6,'BAKE'],[-2,'MELT'],[2,'POUR'],[6,'TUNE']].map(([x,name])=>{
      ringAt(x,6,1.7,0xffd166);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let dry=0,temp=900,poured=false,partials=0,round=0,msg=0,last=-1;
    const wantDry=()=>round?4:3, pourTemp=()=>round?1120:1080;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      bell.material.emissiveIntensity=poured?0.2+partials*0.16:0.25;
      bell.rotation.y=info.t*(poured?0.5:0.05);
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'MOULD DRY '+dry+'/'+wantDry()+' BRONZE '+temp+'C '+(poured?'CAST, PARTIALS TRUE '+partials+'/5':'UNPOURED')+' BELL '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(poured)events.push({type:'judge',label:'MOULD IS SPENT - THIS BELL IS ALREADY CAST'});
          else{dry++;events.push({type:'judge',label:'LOAM BAKING DRY '+dry+'/'+wantDry()})}}
        else if(on===1){if(poured)events.push({type:'judge',label:'FURNACE EMPTY - THE BRONZE IS IN THE MOULD'});
          else{temp=temp>=1180?900:temp+60;
            events.push({type:'judge',label:'BRONZE NOW '+temp+'C, POUR AT '+pourTemp()+'C'})}}
        else if(on===2){if(poured)events.push({type:'judge',label:'ALREADY POURED - A SECOND STREAM IS A COLD SHUT'});
          else if(dry<wantDry()){dry=0;events.push({type:'judge',label:'STEAM BLEW THE MOULD APART - BAKE IT DRY'})}
          else if(temp<pourTemp()-40)events.push({type:'judge',label:'BRONZE TOO COLD, IT WILL FREEZE MID WALL'});
          else if(temp>pourTemp()+60)events.push({type:'judge',label:'BRONZE TOO HOT, IT EATS THE MOULD FACE'});
          else{poured=true;events.push({type:'judge',label:'ONE UNBROKEN STREAM, THE BELL IS CAST'})}}
        else if(!poured)events.push({type:'judge',label:'NO BELL TO TUNE - POUR FIRST'});
        else{partials++;
          events.push({type:'judge',label:'PARTIAL SHAVED TRUE '+partials+'/5'});
          if(partials>=5){round++;dry=0;temp=900;poured=false;partials=0;
            events.push({type:'judge',label:'HUM PRIME TIERCE QUINT NOMINAL ALL TRUE '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BELL TRUE')}}}}}
      last=on};
    return st}
  function buildFishweir(){
    const st=modernBase('fishweir','Tidal Fish Weir Ebb','Flood in over the fence, ebb to the trap');
    add(box(17,0.3,17,0x14303a),0,0.15,0);
    const water=add(box(16,0.5,7,0x0288d1,{transparent:true,opacity:0.6,emissive:0x0277bd,emissiveIntensity:0.5}),0,0.6,-4.5);
    for(let i=0;i<7;i++){add(cyl(0.14,0.14,3.4,0xd7a86e),-6+i*1.1,1.7,-1.5+i*0.55);
      add(cyl(0.14,0.14,3.4,0xd7a86e),6-i*1.1,1.7,-1.5+i*0.55)}
    const trap=add(box(2.4,1.6,2.4,0x8d6e63,{emissive:0xffd166,emissiveIntensity:0.3}),0,1,2.4);
    const pads=[[-6,'FENCE'],[-2,'FLOOD'],[2,'EBB'],[6,'EMPTY']].map(([x,name])=>{
      ringAt(x,6,1.7,0x4fc3f7);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let fence=0,inside=0,trapped=0,round=0,msg=0,last=-1;
    const tide=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      water.position.y=0.4+inside*0.35+Math.sin(info.t*1.2)*0.12;
      trap.material.emissiveIntensity=0.3+trapped*0.2;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'FENCE '+fence+' TIDE '+tide()+' FISH INSIDE '+inside+' TRAPPED '+trapped+'/3 TIDE '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){fence=fence>=5?1:fence+1;
          events.push({type:'judge',label:'FENCE HEIGHT NOW '+fence+', TIDE PEAKS AT '+tide()})}
        else if(on===1){if(inside>0)events.push({type:'judge',label:'FISH ALREADY INSIDE - LET THE EBB WORK'});
          else if(fence===0)events.push({type:'judge',label:'NO FENCE, NO WEIR - WEAVE THE ARMS'});
          else if(fence>tide())events.push({type:'judge',label:'FENCE STANDS ABOVE THE FLOOD - FISH CANNOT ENTER'});
          else{inside=3;events.push({type:'judge',label:'FLOOD CARRIED FISH OVER THE FENCE TOPS'})}}
        else if(on===2){if(inside===0)events.push({type:'judge',label:'NOTHING TO GUIDE - WAIT FOR THE FLOOD'});
          else if(fence<tide()-1){inside=0;events.push({type:'judge',label:'FENCE TOO LOW, FISH ESCAPED OVER IT ON THE EBB'})}
          else{trapped+=inside;inside=0;
            events.push({type:'judge',label:'EBB GUIDED THEM TO THE TRAP '+trapped+'/3'})}}
        else if(trapped<3)events.push({type:'judge',label:inside?'FISH STILL SWIMMING - EBB FIRST':'TRAP NOT FULL - ANOTHER TIDE'});
        else{round++;fence=0;inside=0;trapped=0;
          events.push({type:'judge',label:'TRAP EMPTIED BEFORE THE FLOOD '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WEIR TRUE')}}}}
      last=on};
    return st}
  function buildSeedvaultgerm(){
    const st=modernBase('seedvaultgerm','Seed Vault Germination Test','Sample, sprout, count, decide');
    add(box(17,0.3,17,0x1c2b1c),0,0.15,0);
    add(box(7,3.4,4.6,0x90a4ae),-3.8,1.9,-3.4);
    const tray=add(box(5.6,0.5,3.6,0xeceff1,{emissive:0x69f0ae,emissiveIntensity:0.2}),3.8,1.2,-3.4);
    const sprouts=[0,1,2,3].map(i=>add(cone(0.55,1.8,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:0.7}),2+i*1.2,2.3,-3.4));
    const pads=[[-6,'SAMPLE'],[-2,'WET'],[2,'SPROUT'],[6,'COUNT']].map(([x,name])=>{
      ringAt(x,6,1.7,0xaed581);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let sampled=false,wet=0,days=0,round=0,msg=0,last=-1;
    const viability=()=>round?72:88, line=85;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      sprouts.forEach((s,i)=>{s.visible=days>i;s.scale.setScalar(0.6+days*0.18)});
      tray.material.emissiveIntensity=0.15+wet*0.15;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:(sampled?'SAMPLE DRAWN':'NO SAMPLE')+' PAPER WET '+wet+'/3 DAYS '+days+'/4 LINE '+line+'% ACCESSION '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(sampled)events.push({type:'judge',label:'SAMPLE ALREADY COUNTED OUT - DO NOT MIX LOTS'});
          else{sampled=true;events.push({type:'judge',label:'ONE HUNDRED SEEDS COUNTED FROM THE ACCESSION'})}}
        else if(on===1){if(!sampled)events.push({type:'judge',label:'WET PAPER, NO SEEDS - SAMPLE FIRST'});
          else if(wet>=3){wet=0;days=0;events.push({type:'judge',label:'DROWNED SAMPLE, SEEDS ROTTED - START OVER'})}
          else{wet++;events.push({type:'judge',label:'PAPER WETNESS '+wet+'/3'})}}
        else if(on===2){if(!sampled)events.push({type:'judge',label:'NOTHING TO SPROUT - SAMPLE FIRST'});
          else if(wet===0)events.push({type:'judge',label:'DRY SEEDS SLEEP ON - WET THE PAPER'});
          else if(days>=4)events.push({type:'judge',label:'FULLY SPROUTED WINDOW - COUNT THEM'});
          else{days++;events.push({type:'judge',label:'GERMINATION DAY '+days+'/4'})}}
        else if(!sampled)events.push({type:'judge',label:'NO SAMPLE, NO NUMBER - DRAW ONE'});
        else if(days<4)events.push({type:'judge',label:'COUNTED TOO EARLY, SLOW SEEDS READ AS DEAD'});
        else{const v=viability();
          events.push({type:'judge',label:v>=line?'VIABILITY '+v+'% ABOVE LINE - SLEEPS ON IN THE COLD':'VIABILITY '+v+'% BELOW LINE - REGENERATE THIS ACCESSION'});
          round++;sampled=false;wet=0;days=0;
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'VAULT TRUE')}}}}
      last=on};
    return st}
  function buildFrescogiornata(){
    const st=modernBase('frescogiornata','Fresco Giornata Wet Plaster','One day, one patch, pigment in wet lime');
    add(box(17,0.3,17,0x2b2118),0,0.15,0);
    add(box(11,7.4,0.8,0xd7ccc8),0,3.9,-5.2);
    const patch=add(box(5,4.6,0.35,0xfff8e1,{emissive:0xffd166,emissiveIntensity:0.5}),-2.6,4,-4.7);
    const painted=add(box(5,4.6,0.4,0x8e5aa8,{emissive:0xba68c8,emissiveIntensity:0.15}),2.8,4,-4.7);
    const pads=[[-6,'PLASTER'],[-2,'SIZE'],[2,'PAINT'],[6,'SEAM']].map(([x,name])=>{
      ringAt(x,6,1.7,0xffcc80);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let size=0,wet=0,strokes=0,round=0,msg=0,last=-1;
    const dryRate=()=>round?1.5:1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(wet>0)wet=Math.max(0,wet-info.dt*dryRate());
      patch.material.emissiveIntensity=0.15+wet*0.05;
      patch.scale.x=Math.max(0.2,size/3);
      painted.material.emissiveIntensity=0.15+strokes*0.18;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'GIORNATA SIZE '+size+' WET '+Math.ceil(wet)+' STROKES '+strokes+'/'+(size*2)+' WALL '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(size===0)events.push({type:'judge',label:'SIZE THE GIORNATA BEFORE MIXING PLASTER'});
          else if(wet>0)events.push({type:'judge',label:'PLASTER STILL WET - PAINT, DO NOT RELAY'});
          else{wet=14-size*2;strokes=0;
            events.push({type:'judge',label:'INTONACO LAID, WET WINDOW '+wet+' SECONDS'})}}
        else if(on===1){if(wet>0)events.push({type:'judge',label:'PATCH ALREADY LAID - SIZE TOMORROW INSTEAD'});
          else{size=size>=3?1:size+1;
            events.push({type:'judge',label:'GIORNATA SIZED '+size+', NEEDS '+(size*2)+' STROKES'})}}
        else if(on===2){if(wet<=0){strokes=0;events.push({type:'judge',label:'DRY PLASTER, PIGMENT FLAKES OFF - RELAY THE PATCH'})}
          else{strokes++;events.push({type:'judge',label:'PIGMENT LOCKING INTO LIME '+strokes+'/'+(size*2)})}}
        else if(size===0)events.push({type:'judge',label:'NO GIORNATA, NO SEAM - SIZE A PATCH'});
        else if(strokes<size*2)events.push({type:'judge',label:wet>0?'UNPAINTED LIME LEFT - FINISH THE PATCH':'PATCH DRIED UNPAINTED - RELAY IT SMALLER'});
        else{round++;size=0;wet=0;strokes=0;
          events.push({type:'judge',label:'SEAM CUT AT THE CONTOUR, COLOUR IN STONE '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FRESCO TRUE')}}}}
      last=on};
    return st}
  function buildRopewalklay(){
    const st=modernBase('ropewalklay','Ropewalk Strand Lay','Opposed twists, torque cancels');
    add(box(17,0.3,17,0x26201a),0,0.15,0);
    add(box(13,0.7,2.6,0x8d6e63),0,0.7,-3.6);
    const strands=[0,1,2].map(i=>add(cyl(0.22,0.22,11,0xd7a86e,{emissive:0xffd166,emissiveIntensity:0.35}),0,2.2,-4.4+i*0.8));
    strands.forEach(s=>{s.rotation.z=Math.PI/2});
    const pads=[[-6,'TWIST'],[-2,'HOOK'],[2,'WALK'],[6,'SERVE']].map(([x,name])=>{
      ringAt(x,6,1.7,0xd7a86e);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let twist=0,hooked=false,lay=0,round=0,msg=0,last=-1;
    const wantLay=()=>round?5:4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      strands.forEach((s,i)=>{s.position.y=2.2+Math.sin(info.t*3+i*2.1)*(hooked?0.3:0.06)});
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STRAND TWIST '+twist+'/3 '+(hooked?'HOOKED TO TOP':'UNHOOKED')+' LAY '+lay+'/'+wantLay()+' ROPE '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(hooked)events.push({type:'judge',label:'STRANDS HOOKED - TWIST IS LOCKED IN'});
          else if(twist>=3){twist=0;events.push({type:'judge',label:'OVER-TWISTED, STRANDS KINKED AND SNARLED'})}
          else{twist++;events.push({type:'judge',label:'STRAND TWIST '+twist+'/3'})}}
        else if(on===1){if(twist<3)events.push({type:'judge',label:'SOFT STRANDS UNLAY UNDER LOAD - TWIST MORE'});
          else if(hooked)events.push({type:'judge',label:'ALREADY HOOKED - WALK THE CARRIAGE'});
          else{hooked=true;events.push({type:'judge',label:'THREE STRANDS HOOKED TO THE TOP'})}}
        else if(on===2){if(!hooked)events.push({type:'judge',label:'NOTHING HOOKED, CARRIAGE WALKS ALONE'});
          else{lay++;events.push({type:'judge',label:'LAYING AGAINST THE TWIST '+lay+'/'+wantLay()})}}
        else if(!hooked)events.push({type:'judge',label:'NO ROPE TO SERVE - HOOK THE STRANDS'});
        else if(lay<wantLay())events.push({type:'judge',label:'LAY TOO LONG AND SOFT - WALK MORE'});
        else if(lay>wantLay()+1){lay=0;events.push({type:'judge',label:'LAY CHOKED TIGHT AND SHORT - RELAY IT'})}
        else{round++;twist=0;hooked=false;lay=0;
          events.push({type:'judge',label:'TORQUE CANCELLED, ROPE LIES DEAD STRAIGHT '+round+'/2'});
          if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ROPE TRUE')}}}}
      last=on};
    return st}
  function buildReedthatching(){
    const st=modernBase('reedthatching','Reed Thatching Ligger Spar','Stems down the pitch, spars hold the course');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const roof=add(box(12,0.7,8,0xb08968,{emissive:0xd7a86e,emissiveIntensity:0.2}),0,4.6,-3.6);
    roof.rotation.x=0.72;
    const liggers=[0,1,2].map(i=>add(cyl(0.16,0.16,11.4,0x6d4c41),0,3.2+i*1.7,-1.6-i*1.55));
    liggers.forEach(l=>{l.rotation.z=Math.PI/2});
    const pads=[[-6,'YEALM'],[-2,'COURSE'],[2,'DRESS'],[6,'SPAR']].map(([x,name])=>{
      ringAt(x,6,1.7,0xd7a86e);const t=textSprite(name,'#ffffff',1.05);
      t.position.set(x,2,6);group.add(t);return{x}});
    let yealms=0,courses=0,dressed=false,spars=0,round=0,msg=0,last=-1;
    const wantCourses=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      roof.material.emissiveIntensity=0.15+courses*0.13;
      liggers.forEach((l,i)=>{l.visible=spars>i});
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'YEALMS '+yealms+' COURSES '+courses+'/'+wantCourses()+' '+(dressed?'DRESSED EVEN':'UNDRESSED')+' SPARS '+spars+' ROOF '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){yealms++;events.push({type:'judge',label:'REED SORTED INTO YEALMS '+yealms})}
        else if(on===1){if(yealms===0)events.push({type:'judge',label:'NO YEALMS READY - SORT REED FIRST'});
          else if(courses>=wantCourses())events.push({type:'judge',label:'COURSES FULL TO THE RIDGE - DRESS AND SPAR'});
          else{yealms--;courses++;dressed=false;
            events.push({type:'judge',label:'COURSE LAID, STEMS DOWN THE PITCH '+courses+'/'+wantCourses()})}}
        else if(on===2){if(courses===0)events.push({type:'judge',label:'NOTHING TO DRESS - LAY A COURSE'});
          else{dressed=true;events.push({type:'judge',label:'BUTTS DRESSED EVEN WITH THE LEGGET'})}}
        else if(courses<wantCourses())events.push({type:'judge',label:'SPARRING EARLY PINS AIR - FINISH THE COURSES'});
        else if(!dressed){courses=Math.max(0,courses-1);
          events.push({type:'judge',label:'UNEVEN BUTTS, WATER FINDS THE STEPS - COURSE SLIPPED'})}
        else{spars++;
          events.push({type:'judge',label:'LIGGER PINNED WITH TWISTED SPARS '+spars+'/3'});
          if(spars>=3){round++;yealms=0;courses=0;dressed=false;spars=0;
            events.push({type:'judge',label:'RAIN RUNS STEM TO STEM OFF THE EAVES '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'THATCH TRUE')}}}}}
      last=on};
    return st}

  function buildDrystone(){
    const st=modernBase('drystone','Dry Stone Walling Batter Through','Batter both faces, heart the middle, through-stones tie the wall.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x9e9e9e,{emissive:0xffd166,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd166),-5+i*2.5,4.6,-4.2);
    const pads=["TRENCH", "FACE", "HEART", "THROUGH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd166);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.09+cycles*0.05;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STAGE '+stage+'/4 CYCLES '+cycles+'/'+want()+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:'FOUNDATION DUG TO FIRM GROUND - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'CYCLE TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DRYSTONE TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAD - NEXT IS '+["TRENCH", "FACE", "HEART", "THROUGH"][stage]})}
      last=on};
    return st}

  function buildBreastwheel(){
    const st=modernBase('breastwheel','Breastshot Waterwheel Head Gate','Water strikes the breast, shrouds hold it, the gate meters the head.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4fc3f7,{emissive:0x8d6e63,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x8d6e63),-5+i*2.5,4.6,-4.2);
    const pads=["LEAT", "BREAST", "GATE", "LOAD"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x8d6e63);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.09+cycles*0.05;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STAGE '+stage+'/4 CYCLES '+cycles+'/'+want()+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:'LEAT FULL TO THE BREAST LINE - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'CYCLE TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BREASTWHEEL TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAD - NEXT IS '+["LEAT", "BREAST", "GATE", "LOAD"][stage]})}
      last=on};
    return st}

  function buildFullingstocks(){
    const st=modernBase('fullingstocks','Wool Fulling Stocks Shrink Felt','Hammers pound, cloth shrinks, fibres lock into felt.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf48fb1,{emissive:0xffffff,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffffff),-5+i*2.5,4.6,-4.2);
    const pads=["WET", "WARM", "POUND", "TURN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffffff);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.09+cycles*0.05;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STAGE '+stage+'/4 CYCLES '+cycles+'/'+want()+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:'CLOTH SOAKED THROUGH - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'CYCLE TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FULLINGSTOCKS TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAD - NEXT IS '+["WET", "WARM", "POUND", "TURN"][stage]})}
      last=on};
    return st}

  function buildIcehouse(){
    const st=modernBase('icehouse','Icehouse Straw Layers Melt Drain','Straw between blocks, meltwater drained, winter kept till summer.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb3e5fc,{emissive:0xffd166,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd166),-5+i*2.5,4.6,-4.2);
    const pads=["BLOCKS", "STRAW", "PACK", "DRAIN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd166);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.09+cycles*0.05;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STAGE '+stage+'/4 CYCLES '+cycles+'/'+want()+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:'BLOCKS HAULED TO THE PIT - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'CYCLE TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ICEHOUSE TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAD - NEXT IS '+["BLOCKS", "STRAW", "PACK", "DRAIN"][stage]})}
      last=on};
    return st}

  function buildCiderpress(){
    const st=modernBase('ciderpress','Cider Press Pomace Cheese Layers','Pomace cheeses stacked, pressure slow, juice runs clear.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xef5350,{emissive:0xffd166,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd166),-5+i*2.5,4.6,-4.2);
    const pads=["MILL", "CHEESE", "STACK", "SCREW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd166);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.09+cycles*0.05;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STAGE '+stage+'/4 CYCLES '+cycles+'/'+want()+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:'POMACE MILLED FINE - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'CYCLE TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CIDERPRESS TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAD - NEXT IS '+["MILL", "CHEESE", "STACK", "SCREW"][stage]})}
      last=on};
    return st}

  function buildStaddlestones(){
    const st=modernBase('staddlestones','Granary Staddle Stones Rat Guards','Mushroom stones lift the granary, rats cannot climb the cap.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd7a86e,{emissive:0x8d6e63,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x8d6e63),-5+i*2.5,4.6,-4.2);
    const pads=["POSTS", "CAPS", "FRAME", "LADDER"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x8d6e63);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.09+cycles*0.05;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STAGE '+stage+'/4 CYCLES '+cycles+'/'+want()+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:'POSTS PLUMB AND FIRM - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'CYCLE TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'STADDLESTONES TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAD - NEXT IS '+["POSTS", "CAPS", "FRAME", "LADDER"][stage]})}
      last=on};
    return st}

  function buildHurdleweave(){
    const st=modernBase('hurdleweave','Osier Hurdle Weave In Out','Withies weave in and out of the sails, butt and tip alternating.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xa1887f,{emissive:0x8bc34a,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x8bc34a),-5+i*2.5,4.6,-4.2);
    const pads=["SAILS", "BUTT", "WEAVE", "TIP"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x8bc34a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1,dir=1;
    const want=()=>round?4:3, next=()=>dir>0?stage:3-stage;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.09+cycles*0.05;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'COURSE '+(dir>0?'LEFT-RIGHT':'RIGHT-LEFT')+' STEP '+stage+'/4 CYCLES '+cycles+'/'+want()+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===next()){stage++;
          events.push({type:'judge',label:'WITHY '+(dir>0?'BUTT FIRST':'TIP FIRST')+' - STEP '+stage+'/4'});
          if(stage>=4){stage=0;dir=-dir;cycles++;
            events.push({type:'judge',label:'COURSE TRUE, DIRECTION FLIPS '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HURDLEWEAVE TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG SAIL - NEXT IS '+["SAILS", "BUTT", "WEAVE", "TIP"][next()]+' THIS COURSE'})}
      last=on};
    return st}

  function buildSaltpan(){
    const st=modernBase('saltpan','Salt Pan Brine Gradient','Brine walks pan to pan, each step saltier, harvest only when it crusts.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xeceff1,{emissive:0x4fc3f7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x4fc3f7),-5+i*2.5,4.6,-4.2);
    const pads=["INTAKE", "WARM", "BRINE", "CRUST"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4fc3f7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3, sun=info=>Math.sin(info.t*0.45)>0.15;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=sun(info)?0.42:0.1;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:(sun(info)?'SUN HIGH - MOVE BRINE':'SHADE - BRINE TOO WEAK')+' STEP '+stage+'/4 CYCLES '+cycles+'/'+want()})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(!sun(info))events.push({type:'judge',label:'TOO WEAK - WAIT FOR SUN BEFORE '+["INTAKE", "WARM", "BRINE", "CRUST"][stage]});
        else if(on===stage){stage++;
          events.push({type:'judge',label:'BRINE SALTIER - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'PAN STAIRCASE TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SALTPAN TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAN - NEXT IS '+["INTAKE", "WARM", "BRINE", "CRUST"][stage]})}
      last=on};
    return st}

  function buildDovecote(){
    const st=modernBase('dovecote','Dovecote Potence Ladder','The potence ladder turns to every nest hole, squabs counted in the dark.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd7ccc8,{emissive:0xffd166,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd166),-5+i*2.5,4.6,-4.2);
    const pads=["TURN", "COUNT", "RING", "CLEAN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd166);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,held=0;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+held*0.12;
      hero.rotation.y=Math.sin(info.t*0.6)*0.25;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'HOLD '+["TURN", "COUNT", "RING", "CLEAN"][stage]+' STILL - COUNT '+held.toFixed(1)+'/1.2 STEP '+stage+'/4'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on===stage){held+=info.dt||0.016;
        if(held>=1.2){held=0;stage++;msg=0;
          events.push({type:'judge',label:'HOLE COUNTED TRUE - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'POTENCE ROUND TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DOVECOTE TRUE')}}}}}}
      else if(on>=0){if(held>0.2)events.push({type:'judge',label:'LEFT EARLY - COUNT LOST, HOLD '+["TURN", "COUNT", "RING", "CLEAN"][stage]});held=0}
      else held=Math.max(0,held-(info.dt||0.016)*0.5)};
    return st}

  function buildSawpit(){
    const st=modernBase('sawpit','Sawpit Top Dog Under Dog','Top dog steers, under dog pulls: the pit saw only cuts on the down stroke.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffab40,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab40),-5+i*2.5,4.6,-4.2);
    const pads=["TOP", "UNDER"].map((name,i)=>{const x=-3+i*6;ringAt(x,6,1.7,0xffab40);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let strokes=0,round=0,msg=0,last=-1,expect=0;
    const want=()=>round?12:8;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+strokes*0.03;
      hero.position.y=2.4+Math.sin(info.t*3)*0.18;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STROKES '+strokes+'/'+want()+' NEXT '+["TOP", "UNDER"][expect]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.9))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===expect){strokes++;expect=1-expect;
          events.push({type:'judge',label:(on?'UNDER DOG PULLS':'TOP DOG STEERS')+' - STROKE '+strokes+'/'+want()});
          if(strokes>=want()){round++;strokes=0;expect=0;
            events.push({type:'judge',label:'LOG SAWN TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SAWPIT TRUE')}}}}
        else{strokes=0;expect=0;
          events.push({type:'judge',label:'BLADE BUCKLED - SAME END TWICE, START TOP'})}}
      last=on};
    return st}

  function buildKipperhang(){
    const st=modernBase('kipperhang','Smokehouse Kipper Hang','Split herring hang head down, smoke cold and slow, never hot.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x90a4ae,{emissive:0xff8a65,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xff8a65),-5+i*2.5,4.6,-4.2);
    const pads=["SPLIT", "SALT", "HANG", "SMOKE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xff8a65);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.09;
      hero.position.y=2.4+Math.sin(info.t*1.4)*0.1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'COLD SMOKE ONLY - NEXT '+["SPLIT", "SALT", "HANG", "SMOKE"][stage]+' STEP '+stage+'/4 CYCLES '+cycles+'/'+want()})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:'HANG TRUE - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'BATCH SMOKED TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KIPPERHANG TRUE')}}}}}
        else{stage=0;
          events.push({type:'judge',label:'FIRE FLARED - BATCH BACK TO SPLIT'})}}
      last=on};
    return st}

  function buildWarrenmound(){
    const st=modernBase('warrenmound','Rabbit Warren Pillow Mound','Pillow mounds drain dry, burrows graded, ferrets work the nets.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x9ccc65,{emissive:0xffd166,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd166),-5+i*2.5,4.6,-4.2);
    const pads=["MOUND", "DRAIN", "NET", "GRADE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd166);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let seen=new Set(),cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+seen.size*0.09;
      hero.position.y=2.4+Math.sin(info.t*2)*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'NETTED '+seen.size+'/4 ANY ORDER, NEVER TWICE CYCLES '+cycles+'/'+want()})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(seen.has(on)){seen=new Set();
          events.push({type:'judge',label:'HOLE NETTED TWICE - FERRET WASTED, MOUND RESTARTS'})}
        else{seen.add(on);
          events.push({type:'judge',label:["MOUND", "DRAIN", "NET", "GRADE"][on]+' NETTED - '+seen.size+'/4'});
          if(seen.size>=4){seen=new Set();cycles++;
            events.push({type:'judge',label:'MOUND WORKED TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WARRENMOUND TRUE')}}}}}}
      last=on};
    return st}

  function buildParchmentherse(){
    const st=modernBase('parchmentherse','Parchment Herse Tension','Limed skin stretched on the herse, pegs pulled axis by axis.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd7ccc8,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["NORTH","SOUTH","EAST","WEST"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let pulls=0,round=0,msg=0,last=-1,lastAxis=-1;
    const want=()=>round?10:8;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+pulls*0.04;
      hero.position.y=2.4+Math.sin(info.t*1.6)*0.1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PULLS '+pulls+'/'+want()+' NEXT AXIS '+(lastAxis===0?'EAST-WEST':'NORTH-SOUTH')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;const axis=on<2?0:1;
        if(axis===lastAxis){pulls=0;lastAxis=-1;
          events.push({type:'judge',label:'SAME AXIS TWICE - SHEET COCKLES, PEGS SLACKEN'})}
        else{lastAxis=axis;pulls++;
          events.push({type:'judge',label:["NORTH","SOUTH","EAST","WEST"][on]+' PEG PULLED - '+pulls+'/'+want()});
          if(pulls>=want()){round++;pulls=0;lastAxis=-1;
            events.push({type:'judge',label:'SHEET FLAT TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PARCHMENTHERSE TRUE')}}}}}
      last=on};
    return st}

  function buildBesombind(){
    const st=modernBase('besombind','Besom Broom Binding','Birch twigs bound round the handle, each binding held tighter.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xa1887f,{emissive:0xaed581,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xaed581),-5+i*2.5,4.6,-4.2);
    const pads=["CUT","BUNDLE","BIND","TRIM"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xaed581);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,binds=0,round=0,msg=0,held=0;
    const need=()=>0.8+binds*0.4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+held*0.15;
      hero.rotation.z=Math.sin(info.t*2)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:stage<2?'NEXT '+["CUT","BUNDLE"][stage]:'HOLD BIND '+held.toFixed(1)+'/'+need().toFixed(1)+' BINDS '+binds+'/3 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(stage<2){if(on===stage){stage++;msg=0;
        events.push({type:'judge',label:["TWIGS CUT","BUNDLE ROUND HANDLE"][stage-1]+' - NOW HOLD BIND'})}
        else if(on>=0)events.push({type:'judge',label:'WRONG PAD - NEXT IS '+["CUT","BUNDLE"][stage]})}
      else if(on===2){held+=info.dt||0.016;
        if(held>=need()){held=0;binds++;msg=0;
          events.push({type:'judge',label:'BINDING '+binds+'/3 HELD TRUE'});
          if(binds>=3){round++;binds=0;stage=0;
            events.push({type:'judge',label:'BESOM TIGHT TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BESOMBIND TRUE')}}}}}
      else if(on>=0){if(held>0.2)events.push({type:'judge',label:'LEFT EARLY - BINDING SPRINGS LOOSE'});held=0}
      else held=Math.max(0,held-(info.dt||0.016)*0.5)};
    return st}

  function buildWheeltyre(){
    const st=modernBase('wheeltyre','Wheelwright Tyre Shrinking','Hot iron tyre dropped on the felloes, quenched before it chars.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x546e7a,{emissive:0xff7043,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xff7043),-5+i*2.5,4.6,-4.2);
    const pads=["HEAT","DROP","QUENCH","ROLL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xff7043);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3, glow=info=>Math.sin(info.t*0.7), inBand=info=>glow(info)>0.25&&glow(info)<0.9;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.1+Math.max(0,glow(info))*0.5;
      hero.position.y=2.4+Math.sin(info.t*2)*0.1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:(inBand(info)?'TYRE IN THE BAND - MOVE':'TYRE '+(glow(info)>=0.9?'WHITE HOT - WAIT':'DULL - WAIT'))+' NEXT '+["HEAT","DROP","QUENCH","ROLL"][stage]+' CYCLES '+cycles+'/'+want()})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(!inBand(info))events.push({type:'judge',label:'OUTSIDE THE BAND - TYRE STICKS HALF ON'});
        else if(on===stage){stage++;
          events.push({type:'judge',label:["HEAT","DROP","QUENCH","ROLL"][on]+' TRUE - STEP '+stage+'/4'});
          if(stage>=4){stage=0;cycles++;
            events.push({type:'judge',label:'TYRE SHRUNK TIGHT '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WHEELTYRE TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAD - NEXT IS '+["HEAT","DROP","QUENCH","ROLL"][stage]})}
      last=on};
    return st}

  function buildNetmend(){
    const st=modernBase('netmend','Net Mending Mesh Gauge','Torn meshes rebuilt knot by knot round the gauge stick.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x80cbc4,{emissive:0x4fc3f7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x4fc3f7),-5+i*2.5,4.6,-4.2);
    const pads=["MESH1","MESH2","MESH3","MESH4"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4fc3f7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let cur=0,knots=0,round=0,msg=0,last=-1,dir=1;
    const want=()=>round?10:8, next=()=>(cur+2*dir+8)%4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+knots*0.04;
      hero.position.y=2.4+Math.sin(info.t*1.8)*0.1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'KNOTS '+knots+'/'+want()+' NEXT TORN MESH IS MESH'+(next()+1)+' ROW '+(dir>0?'FORWARD':'BACK')})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===next()){cur=on;knots++;
          events.push({type:'judge',label:'MESH'+(on+1)+' KNOTTED TRUE - '+knots+'/'+want()});
          if(knots>=want()){round++;knots=0;dir=-dir;cur=dir>0?0:1;
            events.push({type:'judge',label:'ROW SQUARE TRUE, DIRECTION FLIPS ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'NETMEND TRUE')}}}}
        else{knots=0;
          events.push({type:'judge',label:'MESH BETWEEN - TWINE TANGLES, ROW RESTARTS'})}}
      last=on};
    return st}

  function buildRushlight(){
    const st=modernBase('rushlight','Rushlight Peeling Strip','Rush peeled to one green strip, dipped in tallow, never snapped.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xdce775,{emissive:0xffd54f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd54f),-5+i*2.5,4.6,-4.2);
    const pads=["PEEL","TURN","DIP"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffd54f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let step=0,cycles=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3, expect=()=>step%4===3?2:(step%2===0?0:1);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+step*0.06;
      hero.position.y=2.4+Math.sin(info.t*2.4)*0.1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'ONE STRIP LEFT - NEXT '+["PEEL","TURN","DIP"][expect()]+' STEP '+(step%4)+'/4 CYCLES '+cycles+'/'+want()})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===expect()){step++;
          events.push({type:'judge',label:["PEELED","TURNED","DIPPED IN TALLOW"][on]+' TRUE - STEP '+step+'/12'});
          if(step>=12){step=0;cycles++;
            events.push({type:'judge',label:'RUSH DRAWN TRUE '+cycles+'/'+want()});
            if(cycles>=want()){round++;cycles=0;
              events.push({type:'judge',label:'ROUND TRUE '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'RUSHLIGHT TRUE')}}}}}
        else{step=0;
          events.push({type:'judge',label:on===2?'DIPPED EARLY - RUSH SOGGY, RESTART':'STRIP TORN - PITH FALLS APART, RESTART'})}}
      last=on};
    return st}

  function buildSaddlestitch(){
    const st=modernBase('saddlestitch','Saddlery Two Needle Stitch','Two needles, one awl hole, waxed thread crossed in the leather.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["AWL","LEFT","RIGHT"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,holes=0,round=0,msg=0,last=-1;
    const want=()=>round?8:6;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+holes*0.04;
      hero.position.y=2.4+Math.sin(info.t*2)*0.1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'HOLES '+holes+'/'+want()+' NEXT '+["AWL","LEFT NEEDLE","RIGHT NEEDLE"][stage]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:["HOLE AWLED","LEFT NEEDLE THROUGH","RIGHT NEEDLE CROSSES"][on]+' - HOLE '+(holes+1)});
          if(stage>=3){stage=0;holes++;
            events.push({type:'judge',label:'STITCH CROSSED TRUE '+holes+'/'+want()});
            if(holes>=want()){round++;holes=0;
              events.push({type:'judge',label:'SEAM TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SADDLESTITCH TRUE')}}}}}
        else{stage=0;
          events.push({type:'judge',label:'SAME NEEDLE TWICE - HOLE JAMMED, STITCH PULLED OUT'})}}
      last=on};
    return st}


  function buildCooperadze(){
    const st=modernBase('cooperadze','Cooper Adze Hollowing','The adze hollows the trough inside, then trims outside, never twice the same face.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["INSIDE", "OUTSIDE", "KNOCK"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,pairs=0,round=0,msg=0,last=-1,knocked=true;
    const want=()=>round?6:4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+pairs*0.05;
      hero.rotation.y=Math.sin(info.t*1.4)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PAIRS '+pairs+'/'+want()+' NEXT '+(pairs>0&&pairs%3===0&&!knocked?'KNOCK':["INSIDE","OUTSIDE"][stage])+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===2){knocked=true;events.push({type:'judge',label:'KNOCK TRUE - WALL EVEN'})}
        else if(pairs>0&&pairs%3===0&&!knocked){pairs=0;stage=0;
          events.push({type:'judge',label:'NO KNOCK CHECK - THIN SPOT SPLITS'})}
        else if(on===stage){stage++;
          events.push({type:'judge',label:["INSIDE SCOOPED","OUTSIDE TRIMMED"][on]+' - PAIR '+(pairs+1)});
          if(stage>=2){stage=0;pairs++;if(pairs%3===0)knocked=false;
            events.push({type:'judge',label:'PAIR TRUE '+pairs+'/'+want()});
            if(pairs>=want()){round++;pairs=0;knocked=true;
              events.push({type:'judge',label:'TROUGH TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'COOPERADZE TRUE')}}}}}
        else{pairs=0;stage=0;
          events.push({type:'judge',label:'SAME FACE TWICE - GOUGED THIN'})}}
      last=on};
    return st}

  function buildFlaxretting(){
    const st=modernBase('flaxretting','Flax Retting Pond','Flax bundles sink under weights in the retting pond, lifted when the fibre slips.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x7cb342,{emissive:0xdce775,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xdce775),-5+i*2.5,4.6,-4.2);
    const pads=["SINK", "WEIGHT", "TEST", "LIFT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xdce775);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,bundles=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=["SINK","WEIGHT","TEST","LIFT"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+bundles*0.05;
      hero.position.y=2.4+Math.sin(info.t*1.2)*0.08;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BUNDLES '+bundles+'/'+want()+' NEXT '+names[stage]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:names[on]+' TRUE - STEP '+stage+'/4'});
          if(stage>=4){stage=0;bundles++;
            events.push({type:'judge',label:'FIBRE SLIPS FREE '+bundles+'/'+want()});
            if(bundles>=want()){round++;bundles=0;
              events.push({type:'judge',label:'RETTING TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FLAXRETTING TRUE')}}}}}
        else{stage=0;
          events.push({type:'judge',label:'OUT OF ORDER - FIBRE SNAPS'})}}
      last=on};
    return st}

  function buildCharcoalclamp(){
    const st=modernBase('charcoalclamp','Charcoal Clamp Burn','The earth clamp smoulders for days, vents opened and sealed to steer the burn.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0xff7043,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xff7043),-5+i*2.5,4.6,-4.2);
    const pads=["SEAL", "VENT", "RAKE"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xff7043);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,rings=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3, names=["SEAL","VENT","RAKE"], smoke=info=>Math.sin(info.t*0.55), inBand=info=>smoke(info)>0.1&&smoke(info)<0.75;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.1+Math.max(0,smoke(info))*0.45;
      hero.position.y=2.4+Math.sin(info.t*1.8)*0.06;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:(inBand(info)?'SMOKE PALE - VENT NOW':'SMOKE '+(smoke(info)>=0.75?'THICK - WAIT':'THIN - WAIT'))+' NEXT '+names[stage]+' RINGS '+rings+'/'+want()})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===1&&!inBand(info)){stage=0;
          events.push({type:'judge',label:'VENTED OUTSIDE THE WINDOW - CLAMP FLARES'})}
        else if(on===stage){stage++;
          events.push({type:'judge',label:names[on]+' TRUE - STEP '+stage+'/3'});
          if(stage>=3){stage=0;rings++;
            events.push({type:'judge',label:'RING CHARRED '+rings+'/'+want()});
            if(rings>=want()){round++;rings=0;
              events.push({type:'judge',label:'CLAMP TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CHARCOALCLAMP TRUE')}}}}}
        else events.push({type:'judge',label:'WRONG PAD - NEXT IS '+names[stage]})}
      last=on};
    return st}

  function buildThatchspar(){
    const st=modernBase('thatchspar','Thatch Spar Twisting','Hazel spars are twisted to a point and driven to pin the thatch coat.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xa1887f,{emissive:0xffd54f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd54f),-5+i*2.5,4.6,-4.2);
    const pads=["TWIST L", "TWIST R", "DRIVE"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffd54f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let twistDir=0,spars=0,round=0,msg=0,last=-1,needDrive=false;
    const want=()=>round?8:6;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+spars*0.04;
      hero.rotation.z=Math.sin(info.t*2)*0.03;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SPARS '+spars+'/'+want()+' NEXT '+(needDrive?'DRIVE':["TWIST L","TWIST R"][twistDir])+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(needDrive){if(on===2){needDrive=false;spars++;
            events.push({type:'judge',label:'SPAR DRIVEN '+spars+'/'+want()});
            if(spars>=want()){round++;spars=0;twistDir=0;
              events.push({type:'judge',label:'ROW PINNED, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'THATCHSPAR TRUE')}}}}
          else events.push({type:'judge',label:'DRIVE THIS SPAR FIRST'})}
        else if(on===twistDir){needDrive=true;twistDir=1-twistDir;
          events.push({type:'judge',label:["TWISTED LEFT","TWISTED RIGHT"][on]+' - DRIVE IT'})}
        else if(on<2){spars=0;twistDir=0;
          events.push({type:'judge',label:'SAME TWIST TWICE - ROW CREEPS'})}}
      last=on};
    return st}

  function buildLimekiln(){
    const st=modernBase('limekiln','Lime Kiln Draw','Limestone and coal charge the kiln top, quicklime drawn from the base.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb0bec5,{emissive:0xfff176,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff176),-5+i*2.5,4.6,-4.2);
    const pads=["CHARGE", "BURN", "DRAW"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xfff176);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let charges=0,burned=false,barrows=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+charges*0.12+(burned?0.2:0);
      hero.position.y=2.4+Math.sin(info.t*1.5)*0.07;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BARROWS '+barrows+'/'+want()+' CHARGES '+charges+'/2 '+(burned?'DRAW NOW':charges<2?'CHARGE':'BURN')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(charges>=2){charges=0;burned=false;
            events.push({type:'judge',label:'THIRD LAYER CHOKES THE KILN'})}
          else{charges++;events.push({type:'judge',label:'LAYER CHARGED '+charges+'/2'})}}
        else if(on===1){if(charges<2)events.push({type:'judge',label:'NOT CHARGED YET - TWO LAYERS FIRST'});
          else{burned=true;events.push({type:'judge',label:'CALCINED THROUGH - DRAW'})}}
        else{if(charges<2||!burned){charges=0;burned=false;
            events.push({type:'judge',label:'DRAWN RAW - CORE STILL STONE'})}
          else{charges=0;burned=false;barrows++;
            events.push({type:'judge',label:'QUICKLIME DRAWN '+barrows+'/'+want()});
            if(barrows>=want()){round++;barrows=0;
              events.push({type:'judge',label:'KILN TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'LIMEKILN TRUE')}}}}}}
      last=on};
    return st}

  function buildMillfurrow(){
    const st=modernBase('millfurrow','Millstone Furrow Dressing','The mill bill pecks lands and furrows, pattern repeated round the stone.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x90a4ae,{emissive:0x80cbc4,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x80cbc4),-5+i*2.5,4.6,-4.2);
    const pads=["LAND", "FURROW"].map((name,i)=>{const x=-2+i*4;ringAt(x,6,1.7,0x80cbc4);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let step=0,sweeps=0,round=0,msg=0,last=-1;
    const want=()=>round?5:4, pattern=[0,1,1], names=["LAND","FURROW","FURROW"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+sweeps*0.05;
      hero.rotation.y=Math.sin(info.t*0.9)*0.06;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SWEEPS '+sweeps+'/'+want()+' NEXT '+names[step]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===pattern[step]){step++;
          events.push({type:'judge',label:names[step-1]+' PECKED - '+step+'/3'});
          if(step>=3){step=0;sweeps++;
            events.push({type:'judge',label:'SWEEP DRESSED '+sweeps+'/'+want()});
            if(sweeps>=want()){round++;sweeps=0;
              events.push({type:'judge',label:'STONE TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MILLFURROW TRUE')}}}}}
        else{step=0;
          events.push({type:'judge',label:'WRONG PECK - SWEEP THROWN OUT'})}}
      last=on};
    return st}

  function buildTinsolder(){
    const st=modernBase('tinsolder','Tinsmith Seam Soldering','Flux, a hot iron in its window, then the seam runs bright.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb0bec5,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["FLUX", "IRON", "SEAM", "COOL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,seams=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=["FLUX","IRON","SEAM","COOL"], heat=info=>Math.sin(info.t*0.6), inBand=info=>heat(info)>0.15&&heat(info)<0.8;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.1+Math.max(0,heat(info))*0.5;
      hero.rotation.y=Math.sin(info.t*1.3)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:(inBand(info)?'IRON BRIGHT - TOUCH NOW':'IRON '+(heat(info)>=0.8?'TOO HOT - WAIT':'TOO COLD - WAIT'))+' NEXT '+names[stage]+' SEAMS '+seams+'/'+want()})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===1&&stage===1&&!inBand(info)){stage=0;
          events.push({type:'judge',label:'IRON OUTSIDE THE WINDOW - DRY JOINT'})}
        else if(on===stage){stage++;
          events.push({type:'judge',label:names[on]+' TRUE - STEP '+stage+'/4'});
          if(stage>=4){stage=0;seams++;
            events.push({type:'judge',label:'SEAM BRIGHT '+seams+'/'+want()});
            if(seams>=want()){round++;seams=0;
              events.push({type:'judge',label:'CAN TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TINSOLDER TRUE')}}}}}
        else{stage=0;
          events.push({type:'judge',label:'OUT OF ORDER - JOINT REOPENED'})}}
      last=on};
    return st}

  function buildLastpeg(){
    const st=modernBase('lastpeg','Cordwainer Last Pegging','Wooden pegs pin the sole to the last, more pegs every shoe.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["LAST", "PEG", "TRIM", "BURNISH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,pegs=0,shoes=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3, need=()=>shoes+2, names=["LAST","PEG x"+need(),"TRIM","BURNISH"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+pegs*0.06;
      hero.position.y=2.4+Math.sin(info.t*1.4)*0.07;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SHOES '+shoes+'/'+want()+' PEGS '+pegs+'/'+need()+' NEXT '+names[stage]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===1&&stage===1){pegs++;
          if(pegs>=need()){stage=2;events.push({type:'judge',label:'PEG '+pegs+'/'+need()+' - TRIM NOW'})}
          else events.push({type:'judge',label:'PEG '+pegs+'/'+need()})}
        else if(on===stage&&on!==1){stage++;
          events.push({type:'judge',label:["SOLE ON THE LAST","","TRIMMED FLUSH","BURNISHED SMOOTH"][on]});
          if(stage>=4){stage=0;pegs=0;shoes++;
            events.push({type:'judge',label:'SHOE DONE '+shoes+'/'+want()});
            if(shoes>=want()){round++;shoes=0;
              events.push({type:'judge',label:'PAIR TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'LASTPEG TRUE')}}}}}
        else{stage=0;pegs=0;
          events.push({type:'judge',label:'WRONG COUNT - SOLE SPLITS'})}}
      last=on};
    return st}

  function buildWatergild(){
    const st=modernBase('watergild','Water Gilding Leaf Laying','Gold leaf laid on wet bole, only while the air is still.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffd54f,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    const pads=["BOLE", "WET", "LEAF", "BURNISH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,leaves=0,panels=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3, names=["BOLE","WET","LEAF","BURNISH"], air=info=>Math.sin(info.t*0.5), still=info=>air(info)>0.2&&air(info)<0.85;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+leaves*0.15+(still(info)?0.12:0);
      hero.rotation.y=Math.sin(info.t*0.8)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:(still(info)?'AIR STILL - LEAF MAY FLOAT':'DRAUGHT - WAIT')+' NEXT '+names[stage]+' LEAVES '+leaves+'/2 PANELS '+panels+'/'+want()})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===2&&stage===2){if(!still(info)){stage=0;leaves=0;
            events.push({type:'judge',label:'LEAF FOLDS IN THE DRAUGHT'})}
          else{leaves++;events.push({type:'judge',label:'LEAF LAID '+leaves+'/2'});
            if(leaves>=2)stage=3}}
        else if(on===stage&&on!==2){stage++;
          events.push({type:'judge',label:["BOLE COATED","PANEL WET","","AGATE BURNISH"][on]});
          if(stage>=4){stage=0;leaves=0;panels++;
            events.push({type:'judge',label:'PANEL GILDED '+panels+'/'+want()});
            if(panels>=want()){round++;panels=0;
              events.push({type:'judge',label:'FRAME TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WATERGILD TRUE')}}}}}
        else{stage=0;leaves=0;
          events.push({type:'judge',label:'OUT OF ORDER - LEAF TEARS'})}}
      last=on};
    return st}

  function buildBoltrope(){
    const st=modernBase('boltrope','Sailmaker Boltrope Sewing','Boltrope sewn to the sail edge, three stitches then a serving.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xeceff1,{emissive:0x80d8ff,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x80d8ff),-5+i*2.5,4.6,-4.2);
    const pads=["STRETCH", "SEW", "SERVE"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0x80d8ff);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,stitches=0,stretches=0,round=0,msg=0,last=-1;
    const want=()=>round?5:4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stitches*0.07;
      hero.rotation.z=Math.sin(info.t*1.6)*0.03;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STRETCHES '+stretches+'/'+want()+' NEXT '+["STRETCH","SEW "+stitches+"/3","SERVE"][stage]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===1&&stage===1){stitches++;
          if(stitches>=3){stage=2;events.push({type:'judge',label:'THIRD STITCH - SERVE NOW'})}
          else events.push({type:'judge',label:'STITCH '+stitches+'/3'})}
        else if(on===stage&&on!==1){stage++;
          events.push({type:'judge',label:["CANVAS STRETCHED","","ROPE SERVED"][on]});
          if(stage>=3){stage=0;stitches=0;stretches++;
            events.push({type:'judge',label:'EDGE FAIR '+stretches+'/'+want()});
            if(stretches>=want()){round++;stretches=0;
              events.push({type:'judge',label:'SAIL TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BOLTROPE TRUE')}}}}}
        else{stage=0;stitches=0;
          events.push({type:'judge',label:'EDGE PUCKERS - UNPICK IT'})}}
      last=on};
    return st}

  function buildHorncomb(){
    const st=modernBase('horncomb','Horn Comb Tooth Cutting','Horn split, teeth sawn coarse then fine, polished bright.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xa1887f,{emissive:0xd7ccc8,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xd7ccc8),-5+i*2.5,4.6,-4.2);
    const pads=["SPLIT", "COARSE", "FINE", "POLISH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xd7ccc8);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,combs=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=["SPLIT","COARSE","FINE","POLISH"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.08;
      hero.position.y=2.4+Math.sin(info.t*1.1)*0.08;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'COMBS '+combs+'/'+want()+' NEXT '+names[stage]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:names[on]+' TRUE - STEP '+stage+'/4'});
          if(stage>=4){stage=0;combs++;
            events.push({type:'judge',label:'COMB GLOWS '+combs+'/'+want()});
            if(combs>=want()){round++;combs=0;
              events.push({type:'judge',label:'SET TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HORNCOMB TRUE')}}}}}
        else{stage=0;
          events.push({type:'judge',label:'TEETH SNAP - START THE BLANK AGAIN'})}}
      last=on};
    return st}

  function buildWillowsoak(){
    const st=modernBase('willowsoak','Willow Withy Soaking Bend','Withies soaked just enough to bend, never drowned slack.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x7cb342,{emissive:0xc5e1a5,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xc5e1a5),-5+i*2.5,4.6,-4.2);
    const pads=["SOAK", "BEND", "WEAVE", "TRIM"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xc5e1a5);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let soaks=0,stage=0,rows=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+soaks*0.07;
      hero.rotation.y=Math.sin(info.t*1.2)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'ROWS '+rows+'/'+want()+' SOAKS '+soaks+'/3 NEXT '+["SOAK OR BEND","WEAVE","TRIM"][stage]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0&&stage===0){soaks++;
          if(soaks>3){soaks=0;events.push({type:'judge',label:'DROWNED SLACK - FRESH WITHIES'})}
          else events.push({type:'judge',label:'SOAK '+soaks+(soaks>=2?' - MAY BEND':' - STILL STIFF')})}
        else if(on===1&&stage===0){if(soaks<2){soaks=0;
            events.push({type:'judge',label:'UNDER-SOAKED - WITHY SNAPS'})}
          else{stage=1;events.push({type:'judge',label:'BENT ROUND THE FRAME - WEAVE'})}}
        else if(on===2&&stage===1){stage=2;events.push({type:'judge',label:'ROW WOVEN - TRIM'})}
        else if(on===3&&stage===2){stage=0;soaks=0;rows++;
          events.push({type:'judge',label:'ENDS TRIMMED '+rows+'/'+want()});
          if(rows>=want()){round++;rows=0;
            events.push({type:'judge',label:'BASKET TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WILLOWSOAK TRUE')}}}}
        else{stage=0;soaks=0;
          events.push({type:'judge',label:'OUT OF ORDER - ROW UNRAVELS'})}}
      last=on};
    return st}

  function buildPewtermould(){
    const st=modernBase('pewtermould','Pewter Mould Two Pour','Close the mould, pour twice, cool, then open on a bright plate.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb0bec5,{emissive:0xffe082,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffe082),-5+i*2.5,4.6,-4.2);
    const pads=["CLOSE", "POUR", "COOL", "OPEN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffe082);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,count=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, need=()=>2, names=["CLOSE", "POUR", "COOL", "OPEN"], msgs=["MOULD CLAMPED", "PLATE COOLING", "MOULD OPEN"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+count*0.07;
      hero.rotation.y=Math.sin(info.t*1.2)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PLATES '+done+'/'+want()+' NEXT '+names[stage]+(stage===1?' '+count+'/'+need():'')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===1&&stage===1){count++;
          if(count>=need()){stage++;events.push({type:'judge',label:names[on]+' '+count+'/'+need()+' - NEXT '+names[stage]})}
          else events.push({type:'judge',label:names[on]+' '+count+'/'+need()})}
        else if(on===stage&&on!==1){stage++;
          events.push({type:'judge',label:msgs[on<1?on:on-1]});
          if(stage>=4){stage=0;count=0;done++;
            events.push({type:'judge',label:'PLATE TRUE '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'SET OF PLATES TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PEWTERMOULD TRUE')}}}}}
        else{stage=0;count=0;
          events.push({type:'judge',label:'WARPED PLATE - MOULD RESET'})}}
      last=on};
    return st}

  function buildFletcher(){
    const st=modernBase('fletcher','Fletcher Cock Feather First','Cock feather first, then both hens, bind and trim the shaft.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd7ccc8,{emissive:0x81d4fa,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x81d4fa),-5+i*2.5,4.6,-4.2);
    const pads=["COCK", "HEN", "BIND", "TRIM"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x81d4fa);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,count=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, need=()=>2, names=["COCK", "HEN", "BIND", "TRIM"], msgs=["COCK FEATHER TRUE", "QUILLS BOUND", "SHAFT TRIMMED"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+count*0.07;
      hero.rotation.y=Math.sin(info.t*1.2)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'ARROWS '+done+'/'+want()+' NEXT '+names[stage]+(stage===1?' '+count+'/'+need():'')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===1&&stage===1){count++;
          if(count>=need()){stage++;events.push({type:'judge',label:names[on]+' '+count+'/'+need()+' - NEXT '+names[stage]})}
          else events.push({type:'judge',label:names[on]+' '+count+'/'+need()})}
        else if(on===stage&&on!==1){stage++;
          events.push({type:'judge',label:msgs[on<1?on:on-1]});
          if(stage>=4){stage=0;count=0;done++;
            events.push({type:'judge',label:'ARROW TRUE '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'QUIVER TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FLETCHER TRUE')}}}}}
        else{stage=0;count=0;
          events.push({type:'judge',label:'ARROW CORKSCREWS - START OVER'})}}
      last=on};
    return st}

  function buildOakumdrive(){
    const st=modernBase('oakumdrive','Caulker Oakum Alternating Drive','Drive oakum left, right, left, right, then pay the seam with pitch.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["LEFT", "RIGHT", "PITCH"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let drives=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+drives*0.07;
      hero.position.y=2.4+Math.sin(info.t*1.3)*0.07;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SEAMS '+done+'/'+want()+' DRIVES '+drives+'/4 NEXT '+(drives>=4?'PITCH':(drives%2?'RIGHT':'LEFT'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on<2&&drives<4&&on===drives%2){drives++;
          events.push({type:'judge',label:(on?'RIGHT':'LEFT')+' DRIVEN '+drives+'/4'})}
        else if(on===2&&drives>=4){drives=0;done++;
          events.push({type:'judge',label:'SEAM WATERTIGHT '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'HULL TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'OAKUMDRIVE TRUE')}}}}
        else{drives=0;
          events.push({type:'judge',label:'OAKUM ROLLS OUT - SEAM RESET'})}}
      last=on};
    return st}

  function buildQuernstone(){
    const st=modernBase('quernstone','Quern Stone Three Turn Sift','Feed the eye, turn three times, sift the meal, feed again.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xa1887f,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    const pads=["FEED", "TURN", "SIFT"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,count=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, need=()=>3, names=["FEED", "TURN", "SIFT"], msgs=["EYE FED", "MEAL SIFTED", "FLOUR BAGGED"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+count*0.07;
      hero.rotation.y=Math.sin(info.t*1.2)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BATCHES '+done+'/'+want()+' NEXT '+names[stage]+(stage===1?' '+count+'/'+need():'')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===1&&stage===1){count++;
          if(count>=need()){stage++;events.push({type:'judge',label:names[on]+' '+count+'/'+need()+' - NEXT '+names[stage]})}
          else events.push({type:'judge',label:names[on]+' '+count+'/'+need()})}
        else if(on===stage&&on!==1){stage++;
          events.push({type:'judge',label:msgs[on<1?on:on-1]});
          if(stage>=3){stage=0;count=0;done++;
            events.push({type:'judge',label:'BATCH GROUND '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'SACK TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'QUERNSTONE TRUE')}}}}}
        else{stage=0;count=0;
          events.push({type:'judge',label:'STONES JAM - BATCH RESET'})}}
      last=on};
    return st}

  function buildMaltfloor(){
    const st=modernBase('maltfloor','Maltster Floor Turning Rows','Steep, spread, turn the rows ever oftener, then kiln the malt.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffcc80,{emissive:0xa5d6a7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xa5d6a7),-5+i*2.5,4.6,-4.2);
    const pads=["STEEP", "SPREAD", "TURN", "KILN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa5d6a7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,count=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?4:3, need=()=>done+2, names=["STEEP", "SPREAD", "TURN", "KILN"], msgs=["STEEPED", "SPREAD THIN", "KILNED SWEET"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+count*0.07;
      hero.rotation.y=Math.sin(info.t*1.2)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BATCHES '+done+'/'+want()+' NEXT '+names[stage]+(stage===2?' '+count+'/'+need():'')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===2&&stage===2){count++;
          if(count>=need()){stage++;events.push({type:'judge',label:names[on]+' '+count+'/'+need()+' - NEXT '+names[stage]})}
          else events.push({type:'judge',label:names[on]+' '+count+'/'+need()})}
        else if(on===stage&&on!==2){stage++;
          events.push({type:'judge',label:msgs[on<2?on:on-1]});
          if(stage>=4){stage=0;count=0;done++;
            events.push({type:'judge',label:'BATCH MALTED '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'FLOOR TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MALTFLOOR TRUE')}}}}}
        else{stage=0;count=0;
          events.push({type:'judge',label:'MATTED FLOOR - BATCH RESET'})}}
      last=on};
    return st}

  function buildTeaselnap(){
    const st=modernBase('teaselnap','Teasel Nap Raise Shear','Wet the cloth, raise the nap with and against, shear, press.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x7e57c2,{emissive:0xf48fb1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xf48fb1),-5+i*2.5,4.6,-4.2);
    const pads=["WET", "WITH", "AGAINST", "SHEAR", "PRESS"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xf48fb1);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=["WET", "WITH", "AGAINST", "SHEAR", "PRESS"], msgs=["CLOTH WET", "WITH THE LIE", "AGAINST THE LIE", "SHEARED LEVEL", "PRESSED TRUE"];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stage*0.07;
      hero.rotation.z=Math.sin(info.t*1.4)*0.03;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BOLTS '+done+'/'+want()+' NEXT '+names[stage]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          events.push({type:'judge',label:msgs[on]});
          if(stage>=5){stage=0;done++;
            events.push({type:'judge',label:'BOLT FINISHED '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'CLOTH TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TEASELNAP TRUE')}}}}}
        else{stage=0;
          events.push({type:'judge',label:'WEAVE CUT BARE - BOLT RESET'})}}
      last=on};
    return st}

  function buildPigmentstop(){
    const st=modernBase('pigmentstop','Limner Pigment Exact Stop','Grind pigment to the exact count, then stop. One turn over grits the colour.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8e24aa,{emissive:0xf48fb1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xf48fb1),-5+i*2.5,4.6,-4.2);
    const pads=["GRIND", "STOP"].map((name,i)=>{const x=-2+i*4;ringAt(x,6,1.7,0xf48fb1);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let count=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, target=()=>3+(done%3);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+count*0.08;
      hero.rotation.y=Math.sin(info.t*1.1)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'COLOURS '+done+'/'+want()+' GRINDS '+count+'/'+target()+' EXACT STOP ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){count++;
          if(count>target()){count=0;events.push({type:'judge',label:'ONE TURN OVER - PIGMENT GRITTY, SLAB RESET'})}
          else events.push({type:'judge',label:'GRIND '+count+'/'+target()+(count===target()?' - STOP NOW':'' )})}
        else if(count===target()){count=0;done++;
          events.push({type:'judge',label:'EXACT STOP, COLOUR TRUE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'PALETTE TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PIGMENTSTOP TRUE')}}}}
        else events.push({type:'judge',label:'TOO SOON - '+count+'/'+target()+' GRINDS'})}
      last=on};
    return st}

  function buildMadderdips(){
    const st=modernBase('madderdips','Dyer Madder Dip Lift Air','Dip, lift, air the madder wool. Three dips build the red, never two dips in a row.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb71c1c,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["DIP", "LIFT", "AIR"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stage=0,dips=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=['DIP','LIFT','AIR'];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+dips*0.1;
      hero.position.y=2.4+Math.sin(info.t*1.3)*0.07;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SKEINS '+done+'/'+want()+' DIPS '+dips+'/3 NEXT '+names[stage]+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===stage){stage++;
          if(stage>=3){stage=0;dips++;
            events.push({type:'judge',label:'DIP '+dips+'/3 AIRED, RED DEEPENS'});
            if(dips>=3){dips=0;done++;
              events.push({type:'judge',label:'SKEIN MADDER TRUE '+done+'/'+want()});
              if(done>=want()){round++;done=0;
                events.push({type:'judge',label:'VAT TRUE, ROUND '+round+'/2'});
                if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MADDERDIPS TRUE')}}}}}
          else events.push({type:'judge',label:names[on]+' DONE, NEXT '+names[stage]})}
        else{stage=0;dips=0;
          events.push({type:'judge',label:'VAT SHOCKED BROWN - SKEIN RESET'})}}
      last=on};
    return st}

  function buildGearmesh(){
    const st=modernBase('gearmesh','Millwright Gear Mesh Stride','Mesh the great wheel teeth in stride order: one, three, five, two, four.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6d4c41,{emissive:0xffe082,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffe082),-5+i*2.5,4.6,-4.2);
    const pads=["ONE", "TWO", "THREE", "FOUR", "FIVE"].map((name,i)=>{const x=-8+i*4;ringAt(x,6,1.7,0xffe082);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let step=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, order=[0,2,4,1,3], names=['ONE','TWO','THREE','FOUR','FIVE'];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+step*0.06;
      hero.rotation.z=Math.sin(info.t*0.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'WHEELS '+done+'/'+want()+' NEXT TOOTH '+names[order[step]]+' STRIDE ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===order[step]){step++;
          events.push({type:'judge',label:'TOOTH '+names[on]+' MESHES '+step+'/5'});
          if(step>=5){step=0;done++;
            events.push({type:'judge',label:'WHEEL RUNS QUIET '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'MILL TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GEARMESH TRUE')}}}}}
        else{step=0;
          events.push({type:'judge',label:'TOOTH KNOCKS - STRIDE RESTARTS AT ONE'})}}
      last=on};
    return st}

  function buildReheatwindow(){
    const st=modernBase('reheatwindow','Glass Glory Hole Reheat Window','Reheat only while the glory hole breathes hot, shape between heats.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xe65100,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["REHEAT", "SHAPE"].map((name,i)=>{const x=-2+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let heats=0,needShape=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, hot=t=>(t%8)<4.5;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=hot(info.t)?0.55:0.12;
      hero.rotation.y=Math.sin(info.t*1.2)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PIECES '+done+'/'+want()+' HEATS '+heats+'/3 '+(needShape?'SHAPE NOW':(hot(info.t)?'HOLE HOT - REHEAT':'HOLE COLD - WAIT'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0&&!needShape){
          if(hot(info.t)){heats++;needShape=true;
            events.push({type:'judge',label:'REHEAT '+heats+'/3 IN THE HOT WINDOW - SHAPE'})}
          else events.push({type:'judge',label:'HOLE DRAWING COLD - WAIT FOR THE GLOW'})}
        else if(on===1&&needShape){needShape=false;
          events.push({type:'judge',label:'SHAPED '+heats+'/3'});
          if(heats>=3){heats=0;done++;
            events.push({type:'judge',label:'PIECE TRUE '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'BENCH TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'REHEATWINDOW TRUE')}}}}}
        else events.push({type:'judge',label:needShape?'SHAPE BEFORE THE NEXT HEAT':'REHEAT BEFORE SHAPING'})}
      last=on};
    return st}

  function buildBacksplice(){
    const st=modernBase('backsplice','Rope Back Splice Reverse Tucks','Back splice tucks run against the lay: four, three, two, one, then roll.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xa1887f,{emissive:0xa5d6a7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xa5d6a7),-5+i*2.5,4.6,-4.2);
    const pads=["ONE", "TWO", "THREE", "FOUR", "ROLL"].map((name,i)=>{const x=-8+i*4;ringAt(x,6,1.7,0xa5d6a7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let step=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, order=[3,2,1,0,4], names=['ONE','TWO','THREE','FOUR','ROLL'];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+step*0.06;
      hero.position.y=2.4+Math.sin(info.t*1.4)*0.06;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SPLICES '+done+'/'+want()+' NEXT TUCK '+names[order[step]]+' REVERSE ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===order[step]){step++;
          events.push({type:'judge',label:(on===4?'ROLLED SMOOTH':'TUCK '+names[on]+' AGAINST THE LAY')+' '+step+'/5'});
          if(step>=5){step=0;done++;
            events.push({type:'judge',label:'BACK SPLICE TRUE '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'RIGGING TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BACKSPLICE TRUE')}}}}}
        else{step=0;
          events.push({type:'judge',label:'CROWN UNRAVELS - TUCK FOUR FIRST'})}}
      last=on};
    return st}

  function buildSaggarstack(){
    const st=modernBase('saggarstack','Kiln Saggar Stack And Draw','Stack three saggars, fire, then draw them back off in reverse. No fourth.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x795548,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["STACK", "DRAW", "FIRE"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let stack=0,fired=false,drawn=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+stack*0.1+(fired?0.2:0);
      hero.rotation.y=Math.sin(info.t*1.0)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'LOADS '+done+'/'+want()+' STACK '+stack+'/3 '+(fired?'DRAWN '+drawn+'/3':'NOT FIRED')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0&&!fired){stack++;
          if(stack>3){stack=0;events.push({type:'judge',label:'FOURTH SAGGAR CRUSHES THE STACK - RESET'})}
          else events.push({type:'judge',label:'SAGGAR STACKED '+stack+'/3'})}
        else if(on===2&&!fired){
          if(stack===3){fired=true;events.push({type:'judge',label:'KILN FIRED - DRAW TOP FIRST'})}
          else events.push({type:'judge',label:'STACK THREE BEFORE FIRING, NOW '+stack+'/3'})}
        else if(on===1&&fired){drawn++;stack--;
          events.push({type:'judge',label:'SAGGAR DRAWN '+drawn+'/3'});
          if(drawn>=3){drawn=0;fired=false;done++;
            events.push({type:'judge',label:'KILN LOAD TRUE '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'KILN TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SAGGARSTACK TRUE')}}}}}
        else events.push({type:'judge',label:fired?'DRAW THE FIRED SAGGARS':'NOTHING TO DRAW BEFORE FIRING'})}
      last=on};
    return st}

  function buildBlackwork(){
    const st=modernBase('blackwork','Blackwork Counted Stitch','Count blackwork stitches by twos and threes to the exact row total.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x263238,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    const pads=["PLUS2","PLUS3","UNPICK"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let count=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, target=()=>7+(done%3)*2;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+count*0.05;
      hero.rotation.y=Math.sin(info.t*1.1)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'ROWS '+done+'/'+want()+' STITCHES '+count+'/'+target()+' EXACT TOTAL ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===2){count=Math.max(0,count-1);
          events.push({type:'judge',label:'UNPICKED ONE, NOW '+count+'/'+target()})}
        else{count+=on===0?2:3;
          if(count>target()){count=0;events.push({type:'judge',label:'ONE THREAD OVER - ROW UNPICKED TO ZERO'})}
          else if(count===target()){count=0;done++;
            events.push({type:'judge',label:'ROW EXACT, PATTERN TRUE '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'SAMPLER TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BLACKWORK TRUE')}}}}
          else events.push({type:'judge',label:'STITCHES '+count+'/'+target()})}}
      last=on};
    return st}

  function buildBalancepans(){
    const st=modernBase('balancepans','Apothecary Balance Pans','Load both apothecary pans, never let one side lead by more than one.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffe082,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffe082),-5+i*2.5,4.6,-4.2);
    const pads=["LEFT","SEAL","RIGHT"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffe082);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let left=0,right=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+(left+right)*0.04;
      hero.rotation.z=(left-right)*0.06;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DOSES '+done+'/'+want()+' LEFT '+left+' RIGHT '+right+' SEAL AT 8 LEVEL ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===1){
          if(left+right===8&&left===right){left=0;right=0;done++;
            events.push({type:'judge',label:'DOSE BALANCED AND SEALED '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'DISPENSARY TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BALANCEPANS TRUE')}}}}
          else events.push({type:'judge',label:'SEAL REFUSED - '+(left+right)+'/8 WEIGHTS, BEAM '+(left===right?'LEVEL':'LOPSIDED')})}
        else{if(on===0)left++;else right++;
          if(Math.abs(left-right)>1){left=0;right=0;
            events.push({type:'judge',label:'BEAM TIPS - BOTH PANS SPILL'})}
          else events.push({type:'judge',label:'LEFT '+left+' RIGHT '+right+' OF 8'})}}
      last=on};
    return st}

  function buildWindveer(){
    const st=modernBase('windveer','Signal Station Wind Veer','Hoist the signal for the wind as it veers, north east south west.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1565c0,{emissive:0x81d4fa,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x81d4fa),-5+i*2.5,4.6,-4.2);
    const pads=["NORTH","EAST","SOUTH","WEST"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x81d4fa);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let streak=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=['NORTH','EAST','SOUTH','WEST'], wind=t=>Math.floor(t/6)%4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+streak*0.1;
      hero.rotation.y=wind(info.t)*Math.PI/2;
      if(info.t>msg){msg=info.t+5;
        events.push({type:'judge',label:'HOISTS '+done+'/'+want()+' WIND '+names[wind(info.t)]+' STREAK '+streak+'/3 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===wind(info.t)){streak++;
          events.push({type:'judge',label:names[on]+' SIGNAL TRUE, STREAK '+streak+'/3'});
          if(streak>=3){streak=0;done++;
            events.push({type:'judge',label:'COURSE SIGNALLED '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'STATION TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WINDVEER TRUE')}}}}}
        else{streak=0;
          events.push({type:'judge',label:'WRONG HOIST - WIND IS '+names[wind(info.t)]+', SIGNAL DROPPED'})}}
      last=on};
    return st}

  function buildCanalpaddles(){
    const st=modernBase('canalpaddles','Canal Paddle Pairs','Open canal paddles in opposite pairs, one with four, two with three.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x2e7d32,{emissive:0xa5d6a7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xa5d6a7),-5+i*2.5,4.6,-4.2);
    const pads=["ONE","TWO","THREE","FOUR"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa5d6a7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let open=[false,false,false,false],done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=['ONE','TWO','THREE','FOUR'], pairOf=i=>(i===0||i===3)?0:1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+open.filter(Boolean).length*0.08;
      hero.position.y=2.4+open.filter(Boolean).length*0.12;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'LOCKS '+done+'/'+want()+' OPEN '+open.map((o,i)=>o?names[i]:'-').join(' ')+' PAIRS 1+4 2+3 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(open[on])events.push({type:'judge',label:names[on]+' ALREADY OPEN'});
        else{const otherPairOpen=open.some((o,i)=>o&&pairOf(i)!==pairOf(on));
          const ownPairDone=open[3-on];
          if(otherPairOpen&&!open.some((o,i)=>o&&pairOf(i)===pairOf(on))){
            open=[false,false,false,false];
            events.push({type:'judge',label:'CROSSED PAIRS - SURGE SHUTS EVERY PADDLE'})}
          else{open[on]=true;
            events.push({type:'judge',label:names[on]+' OPEN'+(ownPairDone?', PAIR BALANCED':'')});
            if(open.every(Boolean)){open=[false,false,false,false];done++;
              events.push({type:'judge',label:'LOCK FULL AND LEVEL '+done+'/'+want()});
              if(done>=want()){round++;done=0;
                events.push({type:'judge',label:'CUT TRUE, ROUND '+round+'/2'});
                if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CANALPADDLES TRUE')}}}}}}}
      last=on};
    return st}

  function buildBarkliquor(){
    const st=modernBase('barkliquor','Tanner Bark Liquor Ladder','Climb the bark liquor strengths one step at a time, soak between.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6d4c41,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["WEAK","MID","STRONG","SOAK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let step=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, order=[0,3,1,3,2,3], names=['WEAK','MID','STRONG','SOAK'];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+step*0.06;
      hero.rotation.z=Math.sin(info.t*1.2)*0.03;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'HIDES '+done+'/'+want()+' NEXT '+names[order[step]]+' ONE STRENGTH, SOAK BETWEEN, ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===order[step]){step++;
          events.push({type:'judge',label:names[on]+' DONE '+step+'/6'});
          if(step>=6){step=0;done++;
            events.push({type:'judge',label:'HIDE TANNED TRUE '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'TANNERY TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BARKLIQUOR TRUE')}}}}}
        else{step=0;
          events.push({type:'judge',label:'GRAIN SHOCKED - HIDE BACK TO WEAK, SOAK BETWEEN'})}}
      last=on};
    return st}

  function buildDrydockpump(){
    const st=modernBase('drydockpump','Dry Dock Pump Strain','Pump the dry dock down, vent the strain, open the gate dry.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0x80deea,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x80deea),-5+i*2.5,4.6,-4.2);
    const pads=["PUMP","VENT","GATE"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0x80deea);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let water=5,strain=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+strain*0.1;
      hero.position.y=2.4+water*0.08;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SHIPS '+done+'/'+want()+' WATER '+water+'/5 STRAIN '+strain+'/4 GATE AT DRY+CALM ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(water>0){water--;strain++;
            if(strain>=4){water=5;strain=0;
              events.push({type:'judge',label:'GATE TIMBERS CRACK - DOCK FLOODS BACK'})}
            else events.push({type:'judge',label:'PUMPED, WATER '+water+'/5 STRAIN '+strain+'/4'})}
          else events.push({type:'judge',label:'DOCK ALREADY DRY - VENT, THEN GATE'})}
        else if(on===1){strain=Math.max(0,strain-2);
          events.push({type:'judge',label:'STRAIN VENTED TO '+strain+'/4'})}
        else if(water===0&&strain<=1){water=5;strain=0;done++;
          events.push({type:'judge',label:'GATE OPEN ON A DRY DOCK '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'DOCKYARD TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DRYDOCKPUMP TRUE')}}}}
        else events.push({type:'judge',label:'GATE REFUSED - WATER '+water+'/5 STRAIN '+strain+'/4'})}
      last=on};
    return st}

  function buildFretsawpierce(){
    const st=modernBase('fretsawpierce','Fret Saw Pierced Pattern','Drill the entry hole, saw the pierced pattern, turn only at relief holes.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x5d4037,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["DRILL","SAW","TURN","FREE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let step=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, order=[0,1,1,2,1,1,2,3], names=['DRILL','SAW','TURN','FREE'];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+step*0.05;
      hero.rotation.z=Math.sin(info.t*2.2)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PANELS '+done+'/'+want()+' NEXT '+names[order[step]]+' STEP '+step+'/8 WRONG PAD BACKS ONE ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===order[step]){step++;
          events.push({type:'judge',label:names[on]+' TRUE '+step+'/8'});
          if(step>=8){step=0;done++;
            events.push({type:'judge',label:'WASTE PIECE FREE, PANEL TRUE '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'FRETWORK TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FRETSAWPIERCE TRUE')}}}}}
        else{step=Math.max(0,step-1);
          events.push({type:'judge',label:'BLADE BINDS - BACK ONE STEP, NEXT '+names[order[step]]})}}
      last=on};
    return st}

  function buildChainmeasure(){
    const st=modernBase('chainmeasure','Survey Chain Sag Correction','Lay five survey chains, tension out the sag, correct the measure true.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0xb0bec5,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xb0bec5),-5+i*2.5,4.6,-4.2);
    const pads=["CHAIN","TENSION","CORRECT"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xb0bec5);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let chains=0,sag=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+sag*0.08;
      hero.rotation.z=-sag*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'LINES '+done+'/'+want()+' CHAINS '+chains+'/5 SAG '+sag+'/4 CORRECT AT 5+SAG<=1 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(chains<5){chains++;sag++;
            if(sag>=4){chains=Math.max(0,chains-1);sag=2;
              events.push({type:'judge',label:'SAG DRAGS - A CHAIN SLIPS BACK'})}
            else events.push({type:'judge',label:'CHAIN LAID '+chains+'/5 SAG '+sag+'/4'})}
          else events.push({type:'judge',label:'FIVE LAID - TENSION, THEN CORRECT'})}
        else if(on===1){if(sag===0){chains=0;
            events.push({type:'judge',label:'OVER-TENSION - CHAIN SNAPS, LINE LOST'})}
          else{sag=Math.max(0,sag-2);
            events.push({type:'judge',label:'TENSIONED, SAG '+sag+'/4'})}}
        else if(chains===5&&sag<=1){chains=0;sag=0;done++;
          events.push({type:'judge',label:'MEASURE CORRECTED TRUE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'SURVEY TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CHAINMEASURE TRUE')}}}}
        else events.push({type:'judge',label:'CORRECT REFUSED - CHAINS '+chains+'/5 SAG '+sag+'/4'})}
      last=on};
    return st}

  function buildDiviningfork(){
    const st=modernBase('diviningfork','Divining Rod Fork Dowsing','Dowse the hidden spring: the fork dips weak near, strong on the water.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x2e7d32,{emissive:0xa5d6a7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xa5d6a7),-5+i*2.5,4.6,-4.2);
    const pads=["NORTH","EAST","SOUTH","WEST"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa5d6a7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let target=1,wrong=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=['NORTH','EAST','SOUTH','WEST'], springs=[1,3,0,2,2,0,3,1];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+wrong*0.12;
      hero.rotation.x=Math.sin(info.t*1.7)*0.06;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SPRINGS '+done+'/'+want()+' WRONG '+wrong+'/3 WEAK DIP = NEIGHBOUR, STILL = OPPOSITE ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===target){wrong=0;done++;target=springs[done%8];
          events.push({type:'judge',label:'ROD PULLS DOWN - SPRING '+names[on]+' FOUND '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'FIELD DOWSED, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DIVININGFORK TRUE')}}}}
        else{wrong++;const d=(on-target+4)%4;
          events.push({type:'judge',label:d===2?'ROD STILL - WATER IS OPPOSITE '+names[on]:'ROD DIPS WEAK - WATER NEIGHBOURS '+names[on]});
          if(wrong>=3){wrong=0;target=(target+1)%4;
            events.push({type:'judge',label:'THREE WRONG - SPRING SHIFTS CLOCKWISE'})}}}
      last=on};
    return st}

  function buildSkateedges(){
    const st=modernBase('skateedges','Ice Skate Edge Figures','Skate the figure alternating feet, cross over on every fourth push.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1565c0,{emissive:0x81d4fa,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x81d4fa),-5+i*2.5,4.6,-4.2);
    const pads=["L-IN","L-OUT","R-IN","R-OUT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x81d4fa);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let pushes=0,lastFoot=-1,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3, names=['L-IN','L-OUT','R-IN','R-OUT'];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+pushes*0.05;
      hero.rotation.y=Math.sin(info.t*1.3)*0.08;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'FIGURES '+done+'/'+want()+' PUSHES '+pushes+'/8 ALTERNATE FEET, 4+8 CROSSOVER OUT ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;const foot=on<2?0:1,out=on%2===1;
        if(foot===lastFoot){pushes=0;lastFoot=-1;
          events.push({type:'judge',label:'TOE-PICK TRIP - SAME FOOT TWICE, FIGURE RESET'})}
        else if((pushes===3||pushes===7)&&!out){pushes=0;lastFoot=-1;
          events.push({type:'judge',label:'NO CROSSOVER ON PUSH '+(pushes+1)+' - FIGURE BREAKS'})}
        else{pushes++;lastFoot=foot;
          events.push({type:'judge',label:names[on]+' PUSH '+pushes+'/8'});
          if(pushes>=8){pushes=0;lastFoot=-1;done++;
            events.push({type:'judge',label:'FIGURE CLOSED CLEAN '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'ICE TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SKATEEDGES TRUE')}}}}}}
      last=on};
    return st}

  function buildHopcure(){
    const st=modernBase('hopcure','Hop Kiln Sulphur Cure','Load the hop kiln, sulphur the cones, cool before they scorch, bale dry.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x558b2f,{emissive:0xdce775,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xdce775),-5+i*2.5,4.6,-4.2);
    const pads=["LOAD","SULPHUR","COOL","BALE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xdce775);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let loaded=false,cure=0,heat=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+heat*0.09;
      hero.position.y=2.4+heat*0.1;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BALES '+done+'/'+want()+' '+(loaded?'LOADED':'EMPTY')+' CURE '+cure+'/3 HEAT '+heat+'/5 BALE AT CURE3+HEAT<=1 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(loaded)events.push({type:'judge',label:'KILN ALREADY LOADED'});
          else{loaded=true;events.push({type:'judge',label:'GREEN HOPS LOADED'})}}
        else if(on===1){if(!loaded)events.push({type:'judge',label:'SULPHUR ON AN EMPTY KILN - LOAD FIRST'});
          else{cure=Math.min(3,cure+1);heat+=2;
            if(heat>=5){loaded=false;cure=0;heat=0;
              events.push({type:'judge',label:'CONES SCORCH - LOAD BACK TO GREEN'})}
            else events.push({type:'judge',label:'SULPHUR CURE '+cure+'/3 HEAT '+heat+'/5'})}}
        else if(on===2){heat=Math.max(0,heat-2);
          events.push({type:'judge',label:'KILN COOLED, HEAT '+heat+'/5'})}
        else if(loaded&&cure>=3&&heat<=1){loaded=false;cure=0;heat=0;done++;
          events.push({type:'judge',label:'HOPS BALED DRY AND TRUE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'KILN TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HOPCURE TRUE')}}}}
        else events.push({type:'judge',label:'BALE REFUSED - CURE '+cure+'/3 HEAT '+heat+'/5'})}
      last=on};
    return st}

  function buildCandledippairs(){
    const st=modernBase('candledippairs','Beeswax Candle Dip Pairs','Dip the candle pair in turn, cool between pairs, seal at four layers each.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffe082,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffe082),-5+i*2.5,4.6,-4.2);
    const pads=["LEFT","RIGHT","COOL","SEAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffe082);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let left=0,right=0,dips=0,cooled=true,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+(left+right)*0.04;
      hero.rotation.z=(left-right)*0.05;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PAIRS '+done+'/'+want()+' LEFT '+left+'/4 RIGHT '+right+'/4 '+(cooled?'COOL':'WARM - COOL NEXT')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===2){cooled=true;dips=0;
          events.push({type:'judge',label:'WAX SET, PAIR COOL'})}
        else if(on===3){
          if(left===4&&right===4&&cooled){left=0;right=0;dips=0;done++;
            events.push({type:'judge',label:'CANDLE PAIR SEALED '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'DIP ROOM TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CANDLEDIPPAIRS TRUE')}}}}
          else events.push({type:'judge',label:'SEAL REFUSED - LEFT '+left+'/4 RIGHT '+right+'/4 '+(cooled?'COOL':'WARM')})}
        else if(!cooled)events.push({type:'judge',label:'WARM WAX RUNS OFF - COOL THE PAIR FIRST'});
        else{if(on===0)left++;else right++;dips++;
          if(Math.abs(left-right)>1){left=0;right=0;dips=0;
            events.push({type:'judge',label:'UNEVEN PAIR - FRAME TIPS, WAX LOST'})}
          else{if(dips>=2)cooled=false;
            events.push({type:'judge',label:'LAYER SET LEFT '+left+'/4 RIGHT '+right+'/4'+(cooled?'':' - COOL NOW')})}}}
      last=on};
    return st}

  function buildPeatbank(){
    const st=modernBase('peatbank','Snake Peat Bank Cutting','Cut peat turves, bail the bank water, stack only while the bank stays dry.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x5d4037,{emissive:0xd7a86c,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xd7a86c),-5+i*2.5,4.6,-4.2);
    const pads=["CUT", "BAIL", "STACK"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xd7a86c);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let peat=0,water=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+water*0.05;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STACKS '+done+'/'+want()+' TURVES '+peat+' WATER '+water+'/5 STACK 3 AT WATER<=2 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){peat++;water++;
          if(water>=5){peat=0;water=2;
            events.push({type:'judge',label:'BANK FLOODS - UNSTACKED TURVES WASH AWAY'})}
          else events.push({type:'judge',label:'TURF CUT '+peat+' WATER '+water+'/5'})}
        else if(on===1){water=Math.max(0,water-2);
          events.push({type:'judge',label:'BANK BAILED, WATER '+water+'/5'})}
        else if(peat>=3&&water<=2){peat-=3;
          done++;
          events.push({type:'judge',label:'PEAT STACK BANKED '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'PEATBANK TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PEATBANK TRUE')}}}}
        else events.push({type:'judge',label:'STACK REFUSED - TURVES '+peat+'/3 WATER '+water+'/5'})
      }
      last=on};
    return st}

  function buildIceharvest(){
    const st=modernBase('iceharvest','Snake Ice Harvest Saw Channel','Saw the channel round a block, hook it, haul twice, store it in sawdust.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1565c0,{emissive:0xb3e5fc,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xb3e5fc),-5+i*2.5,4.6,-4.2);
    const pads=["SAW", "HOOK", "HAUL", "STORE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xb3e5fc);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let cut=0,hooked=false,hauled=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+cut*0.06+(hooked?0.1:0);
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BLOCKS '+done+'/'+want()+' '+(hooked?'HOOKED HAULS '+hauled+'/2':'CUT '+cut+'/3')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(hooked)events.push({type:'judge',label:'BLOCK ALREADY HOOKED - HAUL IT'});
          else{cut=Math.min(3,cut+1);events.push({type:'judge',label:'CHANNEL SAWN '+cut+'/3'})}}
        else if(on===1){if(cut>=3&&!hooked){hooked=true;cut=0;hauled=0;
            events.push({type:'judge',label:'BLOCK HOOKED - HAUL TWICE, NO MORE'})}
          else events.push({type:'judge',label:'HOOK SLIPS - CUT '+cut+'/3 FIRST'})}
        else if(on===2){if(!hooked)events.push({type:'judge',label:'NOTHING HOOKED TO HAUL'});
          else{hauled++;
            if(hauled>2){hooked=false;hauled=0;
              events.push({type:'judge',label:'THIRD HAUL CRACKS THE BLOCK ON THE RAMP'})}
            else events.push({type:'judge',label:'HAULED '+hauled+'/2'})}}
        else if(hooked&&hauled===2){hooked=false;hauled=0;
          done++;
          events.push({type:'judge',label:'ICE BLOCK STORED IN SAWDUST '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'ICEHARVEST TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ICEHARVEST TRUE')}}}}
        else events.push({type:'judge',label:'STORE REFUSED - '+(hooked?'HAULS '+hauled+'/2':'NO BLOCK HOOKED')})
      }
      last=on};
    return st}

  function buildFogsignal(){
    const st=modernBase('fogsignal','Snake Railway Fog Signal','Place three fog detonators and light the lamp before the train arrives.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0xffd54f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd54f),-5+i*2.5,4.6,-4.2);
    const pads=["PLACE", "LIGHT", "WAVE"].map((name,i)=>{const x=-4+i*4;ringAt(x,6,1.7,0xffd54f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let placed=0,lit=false,dist=8,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+(8-dist)*0.03;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'TRAINS '+done+'/'+want()+' DETONATORS '+placed+'/3 '+(lit?'LAMP LIT':'LAMP DARK')+' TRAIN '+dist+' AWAY ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        dist--;
        if(on===0){placed=Math.min(3,placed+1);
          events.push({type:'judge',label:'DETONATOR PLACED '+placed+'/3 TRAIN '+dist+' AWAY'})}
        else if(on===1){lit=true;
          events.push({type:'judge',label:'HAND LAMP LIT, TRAIN '+dist+' AWAY'})}
        else if(placed>=3&&lit&&dist>0){placed=0;lit=false;dist=8;
          done++;
          events.push({type:'judge',label:'DRIVER WARNED, TRAIN BRAKES IN FOG '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'FOGSIGNAL TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FOGSIGNAL TRUE')}}}}
        else events.push({type:'judge',label:'WAVE UNSEEN - DETONATORS '+placed+'/3 '+(lit?'LIT':'DARK')});
        if(dist<=0){placed=0;lit=false;dist=8;
          events.push({type:'judge',label:'TRAIN PASSES UNPROTECTED - LAY THE WARNING AGAIN'})}
      }
      last=on};
    return st}

  function buildWoolcard(){
    const st=modernBase('woolcard','Snake Wool Carding Rolag','Card the tangles out, draft the rolag, spin three twists, ply it true.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xfff8e1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff8e1),-5+i*2.5,4.6,-4.2);
    const pads=["CARD", "DRAFT", "SPIN", "PLY"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xfff8e1);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let align=0,tangle=3,drafted=false,twist=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+align*0.05;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SKEINS '+done+'/'+want()+' ALIGN '+align+'/3 TANGLES '+tangle+' TWIST '+twist+'/4 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){align=Math.min(3,align+1);tangle=Math.max(0,tangle-1);
          events.push({type:'judge',label:'CARDED ALIGN '+align+'/3 TANGLES '+tangle})}
        else if(on===1){if(align>=3){drafted=true;
            events.push({type:'judge',label:'ROLAG DRAFTED OFF THE TEETH'})}
          else{tangle=Math.min(3,tangle+1);
            events.push({type:'judge',label:'DRAFTED TOO SOON - TANGLES BACK TO '+tangle})}}
        else if(on===2){if(!drafted)events.push({type:'judge',label:'NOTHING DRAFTED TO SPIN'});
          else{twist++;
            if(twist>4){align=0;tangle=3;drafted=false;twist=0;
              events.push({type:'judge',label:'OVERTWIST SNAPS THE YARN'})}
            else events.push({type:'judge',label:'TWIST SPUN '+twist+'/4'})}}
        else if(drafted&&twist>=3&&tangle===0){align=0;tangle=3;drafted=false;twist=0;
          done++;
          events.push({type:'judge',label:'SKEIN PLIED TRUE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'WOOLCARD TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WOOLCARD TRUE')}}}}
        else events.push({type:'judge',label:'PLY REFUSED - TWIST '+twist+'/3 TANGLES '+tangle})
      }
      last=on};
    return st}

  function buildFrisketpress(){
    const st=modernBase('frisketpress','Snake Printing Press Frisket','Ink the forme twice, lay the sheet, pull once, peel the clean proof.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x263238,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["INK", "LAY", "PULL", "PEEL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let ink=0,sheet=false,pulled=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+ink*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PROOFS '+done+'/'+want()+' INK '+ink+'/2 '+(pulled?'PULLED - PEEL IT':sheet?'SHEET LAID':'NO SHEET')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){ink++;
          if(ink>2){ink=0;events.push({type:'judge',label:'OVER-INKED - FORME CLEANED BACK TO ZERO'})}
          else events.push({type:'judge',label:'FORME INKED '+ink+'/2'})}
        else if(on===1){sheet=true;
          events.push({type:'judge',label:'DAMP SHEET LAID ON THE TYMPAN'})}
        else if(on===2){if(sheet&&ink===2){pulled=true;
            events.push({type:'judge',label:'BAR PULLED - PEEL THE PROOF'})}
          else if(sheet){sheet=false;ink=0;
            events.push({type:'judge',label:'DRY PULL SMUDGES - SHEET WASTED'})}
          else events.push({type:'judge',label:'NO SHEET ON THE TYMPAN'})}
        else if(pulled){ink=0;sheet=false;pulled=false;
          done++;
          events.push({type:'judge',label:'CLEAN PROOF PEELED '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'FRISKETPRESS TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FRISKETPRESS TRUE')}}}}
        else events.push({type:'judge',label:'PEEL REFUSED - NOTHING PULLED YET'})
      }
      last=on};
    return st}

  function buildButterchurn(){
    const st=modernBase('butterchurn','Snake Butter Churn Dash','Dash the churn, rest the splash, wash the grains, salt the butter.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf9a825,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    const pads=["CHURN", "REST", "WASH", "SALT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let grains=0,splash=0,washed=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+grains*0.05;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BUTTER '+done+'/'+want()+' GRAINS '+grains+'/4 SPLASH '+splash+'/4 '+(washed?'WASHED':'UNWASHED')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){grains++;splash++;
          if(splash>=4){splash=0;grains=Math.max(0,grains-1);
            events.push({type:'judge',label:'SPLASH THROWS A GRAIN BACK INTO THE CREAM'})}
          else events.push({type:'judge',label:'GRAINS GATHER '+grains+'/4 SPLASH '+splash+'/4'})}
        else if(on===1){splash=Math.max(0,splash-2);
          events.push({type:'judge',label:'CHURN RESTED, SPLASH '+splash+'/4'})}
        else if(on===2){if(grains>=4){washed=true;splash=0;
            events.push({type:'judge',label:'BUTTERMILK WASHED FROM THE GRAINS'})}
          else events.push({type:'judge',label:'WASH REFUSED - GRAINS '+grains+'/4'})}
        else if(washed&&splash<=1){grains=0;splash=0;washed=false;
          done++;
          events.push({type:'judge',label:'BUTTER SALTED AND BANKED '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'BUTTERCHURN TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BUTTERCHURN TRUE')}}}}
        else events.push({type:'judge',label:'SALT REFUSED - '+(washed?'SPLASH '+splash+'/4':'WASH FIRST')})
      }
      last=on};
    return st}

  function buildEtchbite(){
    const st=modernBase('etchbite','Snake Copperplate Etching Bite','Draw through the ground, bite in acid, stop out, print only at depth two or three.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb87333,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["DRAW", "BITE", "STOPOUT", "PRINT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let lines=0,depth=0,stop=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+depth*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PRINTS '+done+'/'+want()+' LINES '+lines+' DEPTH '+depth+'/3 '+(stop?'STOPPED OUT':'OPEN')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){lines=Math.min(4,lines+1);events.push({type:'judge',label:'LINE DRAWN THROUGH GROUND '+lines})}
        else if(on===1){if(stop){stop=false;events.push({type:'judge',label:'STOP-OUT EATS THE BITE, DEPTH HOLDS '+depth})}
          else{depth++;if(depth>3){lines=0;depth=0;events.push({type:'judge',label:'FOURTH BITE FOULS THE PLATE - LINES MERGE'})}
            else events.push({type:'judge',label:'ACID BITES TO DEPTH '+depth+'/3'})}}
        else if(on===2){stop=true;events.push({type:'judge',label:'STOP-OUT VARNISH PAINTED ON'})}
        else if(lines>=2&&depth>=2){lines=0;depth=0;stop=false;done++;
          events.push({type:'judge',label:'PRINT PULLED CLEAN '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'ETCHBITE TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ETCHBITE TRUE')}}}}
        else events.push({type:'judge',label:'PRINT REFUSED - LINES '+lines+'/2 DEPTH '+depth+' (NEED 2-3)'})
      }
      last=on};
    return st}

  function buildSpawnrun(){
    const st=modernBase('spawnrun','Snake Mushroom Spawn Run','Pasteurize the straw, inoculate, mist for humidity, harvest before contamination.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xd7ccc8,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xd7ccc8),-5+i*2.5,4.6,-4.2);
    const pads=["PASTEURIZE", "INOCULATE", "MIST", "HARVEST"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xd7ccc8);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let heat=0,spawn=false,run=0,mist=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+run*0.06;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'FLUSHES '+done+'/'+want()+' '+(spawn?'COLONISED '+run+'/3 MIST '+mist+'/2':'HEAT '+heat+'/2')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(spawn)events.push({type:'judge',label:'ALREADY INOCULATED - MIST IT'});
          else{heat=Math.min(2,heat+1);events.push({type:'judge',label:'STRAW PASTEURIZED '+heat+'/2'})}}
        else if(on===1){if(heat>=2&&!spawn){spawn=true;run=0;mist=0;events.push({type:'judge',label:'SPAWN INOCULATED - MIST TWICE, NO MORE'})}
          else events.push({type:'judge',label:'INOCULATE REFUSED - HEAT '+heat+'/2'})}
        else if(on===2){if(!spawn)events.push({type:'judge',label:'NOTHING TO MIST YET'});
          else{mist++;run=Math.min(3,run+1);
            if(mist>2){spawn=false;heat=0;run=0;mist=0;events.push({type:'judge',label:'GREEN CONTAMINATION TAKES THE BALE'})}
            else events.push({type:'judge',label:'MISTED, MYCELIUM RUNS '+run+'/3'})}}
        else if(spawn&&run>=3){spawn=false;heat=0;run=0;mist=0;done++;
          events.push({type:'judge',label:'MUSHROOM FLUSH HARVESTED '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'SPAWNRUN TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SPAWNRUN TRUE')}}}}
        else events.push({type:'judge',label:'HARVEST REFUSED - COLONISED '+run+'/3'})
      }
      last=on};
    return st}

  function buildShearing(){
    const st=modernBase('shearing','Snake Sheep Shearing Tally','Catch, belly first, long blows, release a whole fleece with no second cuts.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf5f5f5,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    const pads=["CATCH", "BELLY", "LONG", "RELEASE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let caught=false,belly=false,blows=0,cuts=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+blows*0.05;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'FLEECES '+done+'/'+want()+' '+(caught?('BLOWS '+blows+'/4 '+(belly?'BELLY CLEAR':'BELLY FIRST')+' SECOND CUTS '+cuts):'CATCH A SHEEP')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(caught)events.push({type:'judge',label:'SHEEP ALREADY CAUGHT'});
          else{caught=true;belly=false;blows=0;cuts=0;events.push({type:'judge',label:'SHEEP CAUGHT - BELLY FIRST'})}}
        else if(on===1){if(!caught)events.push({type:'judge',label:'NO SHEEP ON THE BOARD'});
          else{belly=true;events.push({type:'judge',label:'BELLY WOOL CLEARED'})}}
        else if(on===2){if(!caught)events.push({type:'judge',label:'NO SHEEP ON THE BOARD'});
          else if(!belly){cuts++;events.push({type:'judge',label:'SECOND CUT! BELLY WAS NOT CLEAR ('+cuts+')'})}
          else{blows=Math.min(4,blows+1);events.push({type:'judge',label:'LONG BLOW '+blows+'/4'})}}
        else if(caught&&blows>=4&&cuts===0){caught=false;done++;
          events.push({type:'judge',label:'WHOLE FLEECE RELEASED CLEAN '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'SHEARING TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SHEARING TRUE')}}}}
        else if(caught){caught=false;events.push({type:'judge',label:'SHEEP KICKS FREE - BLOWS '+blows+'/4 CUTS '+cuts})}
        else events.push({type:'judge',label:'NOTHING TO RELEASE'})
      }
      last=on};
    return st}

  function buildQuillvoice(){
    const st=modernBase('quillvoice','Snake Harpsichord Quill Voicing','Cut the quill, damp the string, set the register, play only a voiced note.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0xffd54f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd54f),-5+i*2.5,4.6,-4.2);
    const pads=["CUT", "DAMP", "REGISTER", "PLAY"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd54f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let cuts=0,damped=false,register=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+cuts*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'NOTES '+done+'/'+want()+' QUILL CUTS '+cuts+'/2 '+(damped?'DAMPED':'UNDAMPED')+' '+(register?'REGISTER SET':'NO REGISTER')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){cuts++;if(cuts>2){cuts=0;damped=false;register=false;events.push({type:'judge',label:'THIRD CUT - QUILL TOO SHORT TO PLUCK'})}
          else events.push({type:'judge',label:'QUILL CUT '+cuts+'/2'})}
        else if(on===1){damped=true;events.push({type:'judge',label:'DAMPER FELT FITTED'})}
        else if(on===2){if(!damped)events.push({type:'judge',label:'REGISTER REFUSED - DAMP FIRST'});
          else{register=true;events.push({type:'judge',label:'REGISTER STOP SET'})}}
        else if(cuts===2&&damped&&register){cuts=0;damped=false;register=false;done++;
          events.push({type:'judge',label:'NOTE VOICED TRUE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'QUILLVOICE TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'QUILLVOICE TRUE')}}}}
        else events.push({type:'judge',label:'PLAY BUZZES - CUTS '+cuts+'/2 '+(damped?'DAMPED':'UNDAMPED')+' '+(register?'REGISTER':'NO REGISTER')})
      }
      last=on};
    return st}

  function buildPouncecartoon(){
    const st=modernBase('pouncecartoon','Snake Tapestry Cartoon Pounce','Prick the cartoon, pounce the charcoal, weave two rows, beat them home.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0xce93d8,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xce93d8),-5+i*2.5,4.6,-4.2);
    const pads=["PRICK", "POUNCE", "WEAVE", "BEAT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xce93d8);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let holes=0,pounced=false,rows=0,beaten=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+beaten*0.04;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PANELS '+done+'/'+want()+' '+(pounced?('ROWS '+rows+'/2 BEATEN '+beaten+'/6'):('PRICKED '+holes+'/3'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(pounced)events.push({type:'judge',label:'CARTOON ALREADY TRANSFERRED'});
          else{holes=Math.min(3,holes+1);events.push({type:'judge',label:'CARTOON PRICKED '+holes+'/3'})}}
        else if(on===1){if(holes>=3&&!pounced){pounced=true;rows=0;beaten=0;events.push({type:'judge',label:'CHARCOAL POUNCED THROUGH - WEAVE TWO, BEAT'})}
          else events.push({type:'judge',label:'POUNCE REFUSED - PRICKED '+holes+'/3'})}
        else if(on===2){if(!pounced)events.push({type:'judge',label:'NO CARTOON ON THE WARP'});
          else{rows++;if(rows>2){rows=1;events.push({type:'judge',label:'THIRD ROW GAPS THE WEAVE - ROW LOST'})}
            else events.push({type:'judge',label:'WEFT ROW '+rows+'/2'})}}
        else if(pounced&&rows===2){rows=0;beaten+=2;
          events.push({type:'judge',label:'ROWS BEATEN HOME '+beaten+'/6'});
          if(beaten>=6){pounced=false;holes=0;beaten=0;done++;
            events.push({type:'judge',label:'TAPESTRY PANEL FINISHED '+done+'/'+want()});
            if(done>=want()){round++;done=0;
              events.push({type:'judge',label:'POUNCECARTOON TRUE, ROUND '+round+'/2'});
              if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'POUNCECARTOON TRUE')}}}}}
        else events.push({type:'judge',label:'BEAT REFUSED - ROWS '+rows+'/2'})
      }
      last=on};
    return st}

  function buildWindpump(){
    const st=modernBase('windpump','Snake Windpump Sucker Rod','Prime the pump, stroke with the wind, mind the tank, draw before it spills.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x607d8b,{emissive:0xb3e5fc,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xb3e5fc),-5+i*2.5,4.6,-4.2);
    const pads=["PRIME", "STROKE", "TANK", "DRAW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xb3e5fc);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let prime=0,level=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+level*0.05;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'TANKS '+done+'/'+want()+' LEVEL '+level+'/5 PRIME '+prime+'/3 DRAW AT 3+ ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){prime=3;events.push({type:'judge',label:'LEATHERS PRIMED - THREE STROKES IN THEM'})}
        else if(on===1){if(prime<=0)events.push({type:'judge',label:'UNPRIMED STROKE LIFTS NOTHING'});
          else{prime--;level++;
            if(level>=5){level=0;events.push({type:'judge',label:'TANK SPILLS - THE WHOLE LIFT IS WASTED'})}
            else events.push({type:'judge',label:'WATER LIFTED, LEVEL '+level+'/5 PRIME '+prime})}}
        else if(on===2){events.push({type:'judge',label:'TANK GAUGE READS '+level+'/5 - DRAW AT 3, SPILL AT 5'})}
        else if(level>=3){level=0;done++;
          events.push({type:'judge',label:'WATER DRAWN FOR THE STOCK '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'WINDPUMP TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WINDPUMP TRUE')}}}}
        else events.push({type:'judge',label:'DRAW REFUSED - LEVEL '+level+'/3'})
      }
      last=on};
    return st}

  function buildOilpress(){
    const st=modernBase('oilpress','Snake Linseed Oil Press','Crush the seed, warm the meal once or twice, press it, settle the oil clear.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffd54f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd54f),-5+i*2.5,4.6,-4.2);
    const pads=["CRUSH", "HEAT", "PRESS", "SETTLE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd54f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let meal=0,heat=0,pressed=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+heat*0.08;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BOTTLES '+done+'/'+want()+' MEAL '+meal+' HEAT '+heat+'/2 '+(pressed?'PRESSED, SETTLE IT':'UNPRESSED')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(pressed)events.push({type:'judge',label:'PRESS FULL - SETTLE FIRST'});
          else{meal=Math.min(4,meal+1);events.push({type:'judge',label:'SEED CRUSHED TO MEAL '+meal})}}
        else if(on===1){heat++;if(heat>2){meal=0;heat=0;pressed=false;events.push({type:'judge',label:'THIRD HEAT SCORCHES THE MEAL'})}
          else events.push({type:'judge',label:'MEAL WARMED '+heat+'/2'})}
        else if(on===2){if(meal>=2&&heat>=1&&!pressed){pressed=true;events.push({type:'judge',label:'CAKE PRESSED, OIL RUNS CLOUDY'})}
          else events.push({type:'judge',label:'PRESS REFUSED - MEAL '+meal+'/2 HEAT '+heat+'/1'})}
        else if(pressed){meal=0;heat=0;pressed=false;done++;
          events.push({type:'judge',label:'OIL SETTLED CLEAR '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'OILPRESS TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'OILPRESS TRUE')}}}}
        else events.push({type:'judge',label:'NOTHING TO SETTLE YET'})
      }
      last=on};
    return st}

  function buildTomatostring(){
    const st=modernBase('tomatostring','Snake Tomato String Twist','Plant the cordon, twine it up the string, twist as it grows, pick the ripe truss.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x2e7d32,{emissive:0xff8a65,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xff8a65),-5+i*2.5,4.6,-4.2);
    const pads=["PLANT", "TWINE", "TWIST", "PICK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xff8a65);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let planted=false,twined=false,twists=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+twists*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'TRUSSES '+done+'/'+want()+' '+(planted?('TWISTS '+twists+'/3 '+(twined?'ON THE STRING':'NO TWINE')):'PLANT A CORDON')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(planted)events.push({type:'judge',label:'CORDON ALREADY PLANTED'});
          else{planted=true;twined=false;twists=0;events.push({type:'judge',label:'CORDON PLANTED - TIE THE STRING'})}}
        else if(on===1){if(!planted)events.push({type:'judge',label:'NOTHING TO TIE'});
          else{twined=true;events.push({type:'judge',label:'TWINE TIED TO THE WIRE'})}}
        else if(on===2){if(!twined)events.push({type:'judge',label:'NO STRING TO TWIST ROUND'});
          else{twists++;if(twists>3){planted=false;twined=false;twists=0;events.push({type:'judge',label:'FOURTH TWIST SNAPS THE STEM'})}
            else events.push({type:'judge',label:'STEM TWISTED '+twists+'/3'})}}
        else if(planted&&twists===3){planted=false;twined=false;twists=0;done++;
          events.push({type:'judge',label:'RIPE TRUSS PICKED '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'TOMATOSTRING TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TOMATOSTRING TRUE')}}}}
        else events.push({type:'judge',label:'PICK REFUSED - TWISTS '+twists+'/3'})
      }
      last=on};
    return st}

  function buildSlatesplit(){
    const st=modernBase('slatesplit','Snake Slate Quarry Split','Drive two wedges, tap the grain, split the block, dress the slate true.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x455a64,{emissive:0xb0bec5,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xb0bec5),-5+i*2.5,4.6,-4.2);
    const pads=["WEDGE", "TAP", "SPLIT", "DRESS"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xb0bec5);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let wedges=0,taps=0,split=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+taps*0.08;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SLATES '+done+'/'+want()+' WEDGES '+wedges+'/2 TAPS '+taps+'/2 '+(split?'SPLIT, DRESS IT':'UNSPLIT')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(split)events.push({type:'judge',label:'BLOCK ALREADY SPLIT'});
          else{wedges=Math.min(2,wedges+1);events.push({type:'judge',label:'WEDGE DRIVEN ON THE GRAIN '+wedges+'/2'})}}
        else if(on===1){taps++;if(taps>2){wedges=0;taps=0;split=false;events.push({type:'judge',label:'THIRD TAP SHATTERS THE BLOCK'})}
          else events.push({type:'judge',label:'GRAIN TAPPED '+taps+'/2'})}
        else if(on===2){if(wedges>=2&&taps>=1&&!split){split=true;events.push({type:'judge',label:'BLOCK SPLITS ALONG THE GRAIN'})}
          else events.push({type:'judge',label:'SPLIT REFUSED - WEDGES '+wedges+'/2 TAPS '+taps+'/1'})}
        else if(split){wedges=0;taps=0;split=false;done++;
          events.push({type:'judge',label:'SLATE DRESSED TRUE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'SLATESPLIT TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SLATESPLIT TRUE')}}}}
        else events.push({type:'judge',label:'NOTHING TO DRESS YET'})
      }
      last=on};
    return st}

  function buildPotatoridge(){
    const st=modernBase('potatoridge','Snake Potato Ridge Lift','Plant the sets, earth up twice, wait for the haulms, lift the ridge clean.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6d4c41,{emissive:0xa1887f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xa1887f),-5+i*2.5,4.6,-4.2);
    const pads=["PLANT", "EARTH", "HAULM", "LIFT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa1887f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let planted=false,earth=0,haulm=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+earth*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'Ridges '.toUpperCase()+done+'/'+want()+' '+(planted?('EARTHED '+earth+'/2 '+(haulm?'HAULMS DOWN':'HAULMS GREEN')):'PLANT THE SETS')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(planted)events.push({type:'judge',label:'ROW ALREADY PLANTED'});
          else{planted=true;earth=0;haulm=false;events.push({type:'judge',label:'SETS PLANTED IN THE RIDGE'})}}
        else if(on===1){if(!planted)events.push({type:'judge',label:'NO ROW TO EARTH UP'});
          else{earth++;if(earth>2){planted=false;earth=0;haulm=false;events.push({type:'judge',label:'THIRD EARTHING BURIES THE SHOOTS'})}
            else events.push({type:'judge',label:'RIDGE EARTHED UP '+earth+'/2'})}}
        else if(on===2){if(planted&&earth>=2){haulm=true;events.push({type:'judge',label:'HAULMS DIE BACK, SKINS SET'})}
          else events.push({type:'judge',label:'HAULMS STILL GREEN - EARTHED '+earth+'/2'})}
        else if(planted&&haulm){planted=false;earth=0;haulm=false;done++;
          events.push({type:'judge',label:'RIDGE LIFTED CLEAN '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'POTATORIDGE TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'POTATORIDGE TRUE')}}}}
        else if(planted){planted=false;earth=0;events.push({type:'judge',label:'LIFTED GREEN - TUBERS WASTED'})}
        else events.push({type:'judge',label:'NOTHING TO LIFT'})
      }
      last=on};
    return st}

  function buildBellmethod(){
    const st=modernBase('bellmethod','Snake Bell Ringing Method','Hunt, dodge, place, in that order every lead, then ring rounds clean.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x5d4037,{emissive:0xffe082,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffe082),-5+i*2.5,4.6,-4.2);
    const pads=["HUNT", "DODGE", "PLACE", "ROUNDS"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffe082);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let step=0,leads=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const names=['HUNT','DODGE','PLACE'];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+leads*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'METHODS '+done+'/'+want()+' LEADS '+leads+'/3 NEXT '+(leads>=3?'ROUNDS':names[step])+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on<3){if(leads>=3)events.push({type:'judge',label:'METHOD COMPLETE - RING ROUNDS'});
          else if(on===step){step++;events.push({type:'judge',label:names[on]+' RUNG TRUE'});
            if(step>=3){step=0;leads++;events.push({type:'judge',label:'LEAD CLEAN '+leads+'/3'})}}
          else{step=0;events.push({type:'judge',label:'METHOD BROKEN - WANTED '+names[step]+', LEAD RESTARTS'})}}
        else if(leads>=3){leads=0;step=0;done++;
          events.push({type:'judge',label:'ROUNDS STRUCK CLEAN '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'BELLMETHOD TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BELLMETHOD TRUE')}}}}
        else events.push({type:'judge',label:'ROUNDS REFUSED - LEADS '+leads+'/3'})
      }
      last=on};
    return st}

  function buildGrindstone(){
    const st=modernBase('grindstone','Snake Grindstone Treadle Edge','Wet the stone, treadle it up to speed, grind twice, strop the edge keen.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x616161,{emissive:0x90caf9,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x90caf9),-5+i*2.5,4.6,-4.2);
    const pads=["WET", "TREADLE", "GRIND", "STROP"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x90caf9);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let wet=false,speed=0,grinds=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+speed*0.06;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'EDGES '+done+'/'+want()+' '+(wet?'STONE WET':'STONE DRY')+' SPEED '+speed+'/3 GRINDS '+grinds+'/2 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){wet=true;events.push({type:'judge',label:'TROUGH FILLED, STONE WET'})}
        else if(on===1){speed++;if(speed>3){speed=0;grinds=0;events.push({type:'judge',label:'FOURTH TREADLE THROWS THE BLADE'})}
          else events.push({type:'judge',label:'STONE TREADLED TO SPEED '+speed+'/3'})}
        else if(on===2){if(wet&&speed>=2){grinds=Math.min(2,grinds+1);speed--;events.push({type:'judge',label:'EDGE GROUND '+grinds+'/2'})}
          else events.push({type:'judge',label:'GRIND REFUSED - '+(wet?'SPEED '+speed+'/2':'DRY STONE BURNS TEMPER')})}
        else if(grinds>=2){wet=false;speed=0;grinds=0;done++;
          events.push({type:'judge',label:'EDGE STROPPED KEEN '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'GRINDSTONE TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GRINDSTONE TRUE')}}}}
        else events.push({type:'judge',label:'STROP REFUSED - GRINDS '+grinds+'/2'})
      }
      last=on};
    return st}

  function buildCoraclepitch(){
    const st=modernBase('coraclepitch','Snake Coracle Pitch Seal','Weave the willow frame, stretch the hide, pitch it twice, launch it dry.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6d4c41,{emissive:0x80cbc4,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x80cbc4),-5+i*2.5,4.6,-4.2);
    const pads=["WEAVE", "STRETCH", "PITCH", "LAUNCH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x80cbc4);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let woven=false,stretched=false,pitches=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+pitches*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CORACLES '+done+'/'+want()+' '+(woven?('PITCH '+pitches+'/2 '+(stretched?'HIDE ON':'NO HIDE')):'WEAVE THE FRAME')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(woven)events.push({type:'judge',label:'FRAME ALREADY WOVEN'});
          else{woven=true;stretched=false;pitches=0;events.push({type:'judge',label:'WILLOW FRAME WOVEN'})}}
        else if(on===1){if(!woven)events.push({type:'judge',label:'NO FRAME TO STRETCH OVER'});
          else{stretched=true;events.push({type:'judge',label:'HIDE STRETCHED TIGHT'})}}
        else if(on===2){if(!stretched)events.push({type:'judge',label:'PITCH REFUSED - HIDE NOT STRETCHED'});
          else{pitches++;if(pitches>2){woven=false;stretched=false;pitches=0;events.push({type:'judge',label:'THIRD COAT CRACKS THE HULL'})}
            else events.push({type:'judge',label:'SEAMS PITCHED '+pitches+'/2'})}}
        else if(pitches>=2){woven=false;stretched=false;pitches=0;done++;
          events.push({type:'judge',label:'CORACLE LAUNCHED DRY '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'CORACLEPITCH TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CORACLEPITCH TRUE')}}}}
        else events.push({type:'judge',label:'LAUNCH REFUSED - PITCH '+pitches+'/2'})
      }
      last=on};
    return st}

  function buildOysterrelay(){
    const st=modernBase('oysterrelay','Snake Oyster Relay Bed','Lay the cultch, set the spat, relay twice to clean water, dredge the market oysters.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x546e7a,{emissive:0xcfd8dc,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xcfd8dc),-5+i*2.5,4.6,-4.2);
    const pads=["CULTCH", "SPAT", "RELAY", "DREDGE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xcfd8dc);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let cultch=false,spat=false,relays=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+relays*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DREDGES '+done+'/'+want()+' '+(cultch?('RELAYS '+relays+'/2 '+(spat?'SPAT SET':'NO SPAT')):'LAY THE CULTCH')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(cultch)events.push({type:'judge',label:'CULTCH ALREADY LAID'});
          else{cultch=true;spat=false;relays=0;events.push({type:'judge',label:'CLEAN CULTCH LAID'})}}
        else if(on===1){if(!cultch)events.push({type:'judge',label:'NO CULTCH FOR SPAT TO SET ON'});
          else{spat=true;events.push({type:'judge',label:'SPAT SET ON THE SHELL'})}}
        else if(on===2){if(!spat)events.push({type:'judge',label:'NO STOCK TO RELAY'});
          else{relays++;if(relays>2){cultch=false;spat=false;relays=0;events.push({type:'judge',label:'THIRD RELAY STRESSES THE STOCK DEAD'})}
            else events.push({type:'judge',label:'STOCK RELAYED TO CLEAN WATER '+relays+'/2'})}}
        else if(relays>=2){cultch=false;spat=false;relays=0;done++;
          events.push({type:'judge',label:'MARKET OYSTERS DREDGED '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'OYSTERRELAY TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'OYSTERRELAY TRUE')}}}}
        else events.push({type:'judge',label:'DREDGE REFUSED - RELAYS '+relays+'/2'})
      }
      last=on};
    return st}

  function buildFlintknap(){
    const st=modernBase('flintknap','Snake Flint Knapping Core','Prepare the platform, strike three blades, retouch the edge, haft it fast.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["PLATFORM", "STRIKE", "RETOUCH", "HAFT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let platform=false,blades=0,retouched=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+blades*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'KNIVES '+done+'/'+want()+' '+(platform?('BLADES '+blades+'/3 '+(retouched?'RETOUCHED':'RAW EDGE')):'PREPARE THE PLATFORM')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(platform)events.push({type:'judge',label:'PLATFORM ALREADY PREPARED'});
          else{platform=true;blades=0;retouched=false;events.push({type:'judge',label:'STRIKING PLATFORM PREPARED'})}}
        else if(on===1){if(!platform)events.push({type:'judge',label:'NO PLATFORM TO STRIKE FROM'});
          else{blades++;if(blades>3){platform=false;blades=0;retouched=false;events.push({type:'judge',label:'FOURTH STRIKE SHATTERS THE CORE'})}
            else events.push({type:'judge',label:'BLADE STRUCK CLEAN '+blades+'/3'})}}
        else if(on===2){if(blades>=2){retouched=true;events.push({type:'judge',label:'EDGE RETOUCHED WITH PRESSURE FLAKES'})}
          else events.push({type:'judge',label:'RETOUCH REFUSED - BLADES '+blades+'/2'})}
        else if(blades>=3&&retouched){platform=false;blades=0;retouched=false;done++;
          events.push({type:'judge',label:'BLADE HAFTED FAST '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'FLINTKNAP TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FLINTKNAP TRUE')}}}}
        else events.push({type:'judge',label:'HAFT REFUSED - BLADES '+blades+'/3 '+(retouched?'RETOUCHED':'NO RETOUCH')})
      }
      last=on};
    return st}

  function buildKelpash(){
    const st=modernBase('kelpash','Snake Kelp Ash Leach','Gather the kelp, dry it twice, burn it to ash, leach the lye clear.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x33691e,{emissive:0xaed581,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xaed581),-5+i*2.5,4.6,-4.2);
    const pads=["GATHER", "DRY", "BURN", "LEACH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xaed581);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let loads=0,dried=0,burned=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+dried*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'LYE POTS '+done+'/'+want()+' LOADS '+loads+' DRIED '+dried+'/2 '+(burned?'ASH READY':'UNBURNED')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(burned)events.push({type:'judge',label:'ASH PIT FULL - LEACH FIRST'});
          else{loads=Math.min(4,loads+1);events.push({type:'judge',label:'KELP LOAD GATHERED '+loads})}}
        else if(on===1){if(loads<1)events.push({type:'judge',label:'NO KELP ON THE RACKS'});
          else{dried++;if(dried>2){loads=0;dried=0;burned=false;events.push({type:'judge',label:'THIRD DRYING CRUMBLES THE KELP'})}
            else events.push({type:'judge',label:'KELP DRIED '+dried+'/2'})}}
        else if(on===2){if(loads>=2&&dried>=2&&!burned){burned=true;events.push({type:'judge',label:'KELP BURNED DOWN TO ASH'})}
          else events.push({type:'judge',label:'BURN REFUSED - LOADS '+loads+'/2 DRIED '+dried+'/2'})}
        else if(burned){loads=0;dried=0;burned=false;done++;
          events.push({type:'judge',label:'LYE LEACHED CLEAR '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'KELPASH TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KELPASH TRUE')}}}}
        else events.push({type:'judge',label:'NOTHING TO LEACH YET'})
      }
      last=on};
    return st}

  function buildLeadcame(){
    const st=modernBase('leadcame','Snake Lead Came Glazing','Cut the quarrels, stretch the came, solder two joints, putty the panel.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0x90caf9,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x90caf9),-5+i*2.5,4.6,-4.2);
    const pads=["CUT", "STRETCH", "SOLDER", "PUTTY"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x90caf9);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let quarrels=0,stretched=false,joints=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+joints*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PANELS '+done+'/'+want()+' QUARRELS '+quarrels+' JOINTS '+joints+'/2 '+(stretched?'CAME STRAIGHT':'CAME COILED')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(joints>0)events.push({type:'judge',label:'PANEL UNDER WAY - SOLDER OR PUTTY'});
          else{quarrels=Math.min(4,quarrels+1);events.push({type:'judge',label:'QUARREL CUT '+quarrels})}}
        else if(on===1){if(quarrels<2)events.push({type:'judge',label:'STRETCH REFUSED - QUARRELS '+quarrels+'/2'});
          else{stretched=true;events.push({type:'judge',label:'CAME STRETCHED STRAIGHT'})}}
        else if(on===2){if(!stretched)events.push({type:'judge',label:'CAME NOT STRETCHED YET'});
          else{joints++;if(joints>2){quarrels=0;stretched=false;joints=0;events.push({type:'judge',label:'THIRD SOLDER MELTS THE CAME THROUGH'})}
            else events.push({type:'judge',label:'JOINT SOLDERED '+joints+'/2'})}}
        else if(joints>=2){quarrels=0;stretched=false;joints=0;done++;
          events.push({type:'judge',label:'PANEL PUTTIED WEATHER-TIGHT '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'LEADCAME TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'LEADCAME TRUE')}}}}
        else events.push({type:'judge',label:'PUTTY REFUSED - JOINTS '+joints+'/2'})
      }
      last=on};
    return st}

  function buildSundialalign(){
    const st=modernBase('sundialalign','Snake Sundial Gnomon Align','Level the plate, set the gnomon, turn it north twice, read the shadow true.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x5d4037,{emissive:0xffe082,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffe082),-5+i*2.5,4.6,-4.2);
    const pads=["LEVEL", "GNOMON", "NORTH", "READ"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffe082);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let level=false,gnomon=false,turns=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+turns*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DIALS '+done+'/'+want()+' '+(level?('TURNS '+turns+'/2 '+(gnomon?'GNOMON SET':'NO GNOMON')):'LEVEL THE PLATE')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(level)events.push({type:'judge',label:'PLATE ALREADY LEVEL'});
          else{level=true;gnomon=false;turns=0;events.push({type:'judge',label:'PLATE BEDDED LEVEL'})}}
        else if(on===1){if(!level)events.push({type:'judge',label:'GNOMON REFUSED - PLATE NOT LEVEL'});
          else{gnomon=true;events.push({type:'judge',label:'GNOMON SET AT LATITUDE ANGLE'})}}
        else if(on===2){if(!gnomon)events.push({type:'judge',label:'NO GNOMON TO ALIGN'});
          else{turns++;if(turns>2){turns=0;events.push({type:'judge',label:'THIRD TURN OVERSHOOTS NORTH'})}
            else events.push({type:'judge',label:'PLATE TURNED NORTH '+turns+'/2'})}}
        else if(gnomon&&turns>=2){level=false;gnomon=false;turns=0;done++;
          events.push({type:'judge',label:'SHADOW READ TRUE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'SUNDIALALIGN TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SUNDIALALIGN TRUE')}}}}
        else events.push({type:'judge',label:'READ REFUSED - TURNS '+turns+'/2'})
      }
      last=on};
    return st}
  function buildAeolianharp(){
    const st=modernBase('aeolianharp','Snake Aeolian Harp Wind Song','Frame the harp, tension the strings, let the wind sing twice, listen it home.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4a148c,{emissive:0xce93d8,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xce93d8),-5+i*2.5,4.6,-4.2);
    const pads=["FRAME", "STRING", "WIND", "LISTEN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xce93d8);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let framed=false,tension=0,songs=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+tension*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SONGS '+done+'/'+want()+' '+(framed?('TENSION '+tension+'/3 GUSTS '+songs+'/2'):'FRAME THE HARP')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(framed)events.push({type:'judge',label:'HARP ALREADY FRAMED'});
          else{framed=true;tension=0;songs=0;events.push({type:'judge',label:'HARP FRAME RAISED ON THE RIDGE'})}}
        else if(on===1){if(!framed)events.push({type:'judge',label:'NO FRAME TO STRING'});
          else{tension++;if(tension>3){framed=false;tension=0;songs=0;events.push({type:'judge',label:'FOURTH TURN SNAPS THE STRING'})}
            else events.push({type:'judge',label:'STRING TENSIONED '+tension+'/3'})}}
        else if(on===2){if(tension>=2){songs++;tension--;events.push({type:'judge',label:'WIND SINGS, STRING SLACKENS, GUSTS '+songs+'/2'})}
          else events.push({type:'judge',label:'WIND FINDS NO SONG - TENSION '+tension+'/2'})}
        else if(songs>=2){framed=false;tension=0;songs=0;done++;
          events.push({type:'judge',label:'SONG HEARD HOME '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'AEOLIANHARP TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'AEOLIANHARP TRUE')}}}}
        else events.push({type:'judge',label:'LISTEN REFUSED - GUSTS '+songs+'/2'})
      }
      last=on};
    return st}

  function buildSnowbridge(){
    const st=modernBase('snowbridge','Snake Snow Bridge Probe Cross','Anchor the rope, probe the bridge thrice, mark the line, cross it once.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0xb3e5fc,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xb3e5fc),-5+i*2.5,4.6,-4.2);
    const pads=["ANCHOR", "PROBE", "MARK", "CROSS"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xb3e5fc);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let anchored=false,probes=0,marked=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+probes*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CROSSINGS '+done+'/'+want()+' '+(anchored?('PROBES '+probes+'/3 '+(marked?'LINE MARKED':'UNMARKED')):'ANCHOR THE ROPE')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(anchored)events.push({type:'judge',label:'ROPE ALREADY ANCHORED'});
          else{anchored=true;probes=0;marked=false;events.push({type:'judge',label:'ROPE ANCHORED TO THE DEADMAN'})}}
        else if(on===1){if(!anchored)events.push({type:'judge',label:'PROBE UNROPED - ANCHOR FIRST'});
          else{probes++;if(probes>3){probes=0;marked=false;events.push({type:'judge',label:'FOURTH PROBE PUNCHES THROUGH'})}
            else events.push({type:'judge',label:'BRIDGE SOUNDED '+probes+'/3'})}}
        else if(on===2){if(probes>=2){marked=true;events.push({type:'judge',label:'SAFE LINE FLAGGED'})}
          else events.push({type:'judge',label:'MARK REFUSED - PROBES '+probes+'/2'})}
        else if(anchored&&probes>=3&&marked){anchored=false;probes=0;marked=false;done++;
          events.push({type:'judge',label:'BRIDGE CROSSED ON THE LINE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'SNOWBRIDGE TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SNOWBRIDGE TRUE')}}}}
        else events.push({type:'judge',label:'CROSS REFUSED - PROBES '+probes+'/3 '+(marked?'MARKED':'NO LINE')})
      }
      last=on};
    return st}

  function buildRaingarden(){
    const st=modernBase('raingarden','Snake Rain Garden Swale Storm','Dig the swale twice, berm the edge, plant the sedges, ride the storm.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1b5e20,{emissive:0xa5d6a7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xa5d6a7),-5+i*2.5,4.6,-4.2);
    const pads=["DIG", "BERM", "PLANT", "STORM"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa5d6a7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let depth=0,berm=false,planted=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+depth*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STORMS HELD '+done+'/'+want()+' DEPTH '+depth+'/2 '+(planted?'SEDGES IN':berm?'BERM UP':'NO BERM')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(planted)events.push({type:'judge',label:'SEDGES IN - NO MORE DIGGING'});
          else{depth++;if(depth>2){depth=0;berm=false;events.push({type:'judge',label:'THIRD DIG HITS CLAY, SWALE SLOPS'})}
            else events.push({type:'judge',label:'SWALE DUG '+depth+'/2'})}}
        else if(on===1){if(depth<1)events.push({type:'judge',label:'BERM NEEDS DUG GROUND'});
          else{berm=true;events.push({type:'judge',label:'DOWNHILL BERM RAISED'})}}
        else if(on===2){if(!berm)events.push({type:'judge',label:'PLANT REFUSED - NO BERM TO HOLD SOIL'});
          else{planted=true;events.push({type:'judge',label:'SEDGES PLANTED IN THE SWALE'})}}
        else if(planted&&depth>=2){depth=0;berm=false;planted=false;done++;
          events.push({type:'judge',label:'STORM HELD IN THE GARDEN '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'RAINGARDEN TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'RAINGARDEN TRUE')}}}}
        else if(berm&&!planted){berm=false;events.push({type:'judge',label:'STORM WASHES THE BARE BERM AWAY'})}
        else events.push({type:'judge',label:'STORM RUNS OFF - DEPTH '+depth+'/2 '+(planted?'PLANTED':'UNPLANTED')})
      }
      last=on};
    return st}

  function buildTheodolite(){
    const st=modernBase('theodolite','Snake Theodolite Traverse Close','Level the theodolite, take the backsight, two foresights, close the loop.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x3e2723,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["LEVEL", "BACKSIGHT", "FORESIGHT", "CLOSE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let level=false,back=false,fores=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+fores*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'LOOPS '+done+'/'+want()+' '+(level?('FORESIGHTS '+fores+'/2 '+(back?'BACKSIGHT IN':'NO BACKSIGHT')):'LEVEL THE INSTRUMENT')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(level)events.push({type:'judge',label:'INSTRUMENT ALREADY LEVEL'});
          else{level=true;back=false;fores=0;events.push({type:'judge',label:'THEODOLITE LEVELLED OVER THE PEG'})}}
        else if(on===1){if(!level)events.push({type:'judge',label:'BACKSIGHT REFUSED - NOT LEVEL'});
          else{back=true;events.push({type:'judge',label:'BACKSIGHT ON THE BENCHMARK'})}}
        else if(on===2){if(!back)events.push({type:'judge',label:'FORESIGHT NEEDS A BACKSIGHT'});
          else{fores++;if(fores>2){fores=0;events.push({type:'judge',label:'THIRD FORESIGHT MISCLOSES THE LOOP'})}
            else events.push({type:'judge',label:'FORESIGHT TURNED '+fores+'/2'})}}
        else if(back&&fores>=2){level=false;back=false;fores=0;done++;
          events.push({type:'judge',label:'TRAVERSE CLOSED TRUE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'THEODOLITE TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'THEODOLITE TRUE')}}}}
        else events.push({type:'judge',label:'CLOSE REFUSED - FORESIGHTS '+fores+'/2'})
      }
      last=on};
    return st}

  function buildOnggi(){
    const st=modernBase('onggi','Snake Onggi Crock Burial Seal','Salt the cabbage, pack three layers, seal the onggi, bury it cool.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["SALT", "PACK", "SEAL", "BURY"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let salted=false,layers=0,sealed=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+layers*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CROCKS '+done+'/'+want()+' '+(salted?('LAYERS '+layers+'/3 '+(sealed?'SEALED':'OPEN')):'SALT THE CABBAGE')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(salted)events.push({type:'judge',label:'CABBAGE ALREADY SALTED'});
          else{salted=true;layers=0;sealed=false;events.push({type:'judge',label:'CABBAGE WILTED IN SALT'})}}
        else if(on===1){if(!salted)events.push({type:'judge',label:'PACK REFUSED - UNSALTED CABBAGE'});
          else{layers++;if(layers>3){salted=false;layers=0;sealed=false;events.push({type:'judge',label:'FOURTH LAYER OVERFLOWS THE RIM'})}
            else events.push({type:'judge',label:'LAYER PACKED TIGHT '+layers+'/3'})}}
        else if(on===2){if(layers>=3){sealed=true;events.push({type:'judge',label:'ONGGI LID SEALED'})}
          else events.push({type:'judge',label:'SEAL REFUSED - LAYERS '+layers+'/3'})}
        else if(sealed){salted=false;layers=0;sealed=false;done++;
          events.push({type:'judge',label:'ONGGI BURIED COOL '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'ONGGI TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ONGGI TRUE')}}}}
        else events.push({type:'judge',label:'BURY REFUSED - CROCK UNSEALED'})
      }
      last=on};
    return st}

  function buildTidemill(){
    const st=modernBase('tidemill','Snake Tide Mill Pond Gate','Flood the pond, shut the gate, grind twice on stored tide, drain it.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x01579b,{emissive:0x81d4fa,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x81d4fa),-5+i*2.5,4.6,-4.2);
    const pads=["FLOOD", "GATE", "GRIND", "DRAIN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x81d4fa);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let level=0,gate=false,grinds=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+level*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'TIDES '+done+'/'+want()+' POND '+level+'/3 GRINDS '+grinds+'/2 '+(gate?'GATE SHUT':'GATE OPEN')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(gate)events.push({type:'judge',label:'GATE SHUT - POND STORED'});
          else{level++;if(level>3){level=0;grinds=0;events.push({type:'judge',label:'FOURTH FLOOD OVERTOPS THE BANK'})}
            else events.push({type:'judge',label:'POND FLOODED '+level+'/3'})}}
        else if(on===1){if(level>=2){gate=true;events.push({type:'judge',label:'GATE SHUT, TIDE STORED'})}
          else events.push({type:'judge',label:'GATE REFUSED - POND '+level+'/2'})}
        else if(on===2){if(gate&&level>=1){level--;grinds++;events.push({type:'judge',label:'GRAIN GROUND ON STORED TIDE '+grinds+'/2'})}
          else events.push({type:'judge',label:'GRIND REFUSED - '+(gate?'POND EMPTY':'GATE OPEN, TIDE ESCAPES')})}
        else if(grinds>=2){level=0;gate=false;grinds=0;done++;
          events.push({type:'judge',label:'POND DRAINED FOR NEXT TIDE '+done+'/'+want()});
          if(done>=want()){round++;done=0;
            events.push({type:'judge',label:'TIDEMILL TRUE, ROUND '+round+'/2'});
            if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TIDEMILL TRUE')}}}}
        else events.push({type:'judge',label:'DRAIN REFUSED - GRINDS '+grinds+'/2'})
      }
      last=on};
    return st}

  function buildSolarstill(){
    const st=modernBase('solarstill','Snake Solar Still Condensate','Fill the brine tray, cover the still, let the sun drip twice, collect it.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xbf360c,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["BRINE", "COVER", "SUN", "COLLECT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let brine=0,covered=false,drips=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+brine*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'STILLS '+done+'/'+want()+' BRINE '+brine+'/3 DRIPS '+drips+'/2 '+(covered?'COVERED':'OPEN')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(covered)events.push({type:'judge',label:'COVER ON - TRAY SEALED'});else{brine++;if(brine>3){brine=0;events.push({type:'judge',label:'FOURTH MEASURE SLOSHES OVER THE TRAY'})}else events.push({type:'judge',label:'BRINE TRAY FILLED '+brine+'/3'})}}
        else if(on===1){if(brine>=2){covered=true;events.push({type:'judge',label:'GLASS COVER SEALED OVER THE TRAY'})}else events.push({type:'judge',label:'COVER REFUSED - BRINE '+brine+'/2'})}
        else if(on===2){if(!covered)events.push({type:'judge',label:'SUN WARMS AN OPEN TRAY - NO DRIPS'});else if(brine<1){covered=false;events.push({type:'judge',label:'DRY STILL CRACKS ITS COVER'})}else{brine--;drips++;events.push({type:'judge',label:'CONDENSATE DRIPS DOWN THE GLASS '+drips+'/2'})}}
        else {if(drips>=2){brine=0;covered=false;drips=0;done++;events.push({type:'judge',label:'CONDENSATE COLLECTED CLEAR '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'SOLARSTILL TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SOLARSTILL TRUE')}}}}else events.push({type:'judge',label:'COLLECT REFUSED - DRIPS '+drips+'/2'})}
      }
      last=on};
    return st}

  function buildVermibin(){
    const st=modernBase('vermibin','Snake Vermicompost Worm Bin','Lay the bedding, feed the worms twice, moisten the bin, harvest castings.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x33691e,{emissive:0xc5e1a5,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xc5e1a5),-5+i*2.5,4.6,-4.2);
    const pads=["BEDDING", "FEED", "MOISTEN", "HARVEST"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xc5e1a5);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let bedding=false,feeds=0,moist=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+feeds*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'HARVESTS '+done+'/'+want()+' FEEDS '+feeds+'/2 '+(moist?'MOIST':'DRY')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(bedding)events.push({type:'judge',label:'BEDDING ALREADY LAID'});else{bedding=true;feeds=0;moist=false;events.push({type:'judge',label:'SHREDDED BEDDING FLUFFED IN THE BIN'})}}
        else if(on===1){if(!bedding)events.push({type:'judge',label:'FEED REFUSED - NO BEDDING FOR THE WORMS'});else{feeds++;if(feeds>2){feeds=0;moist=false;events.push({type:'judge',label:'THIRD FEEDING BREEDS MITES - SCRAPS OUT'})}else events.push({type:'judge',label:'SCRAPS BURIED FOR THE WORMS '+feeds+'/2'})}}
        else if(on===2){if(feeds<1)events.push({type:'judge',label:'MOISTEN REFUSED - NOTHING TO DAMPEN'});else{moist=true;events.push({type:'judge',label:'BIN MISTED TO A WRUNG SPONGE'})}}
        else {if(feeds>=2&&moist){bedding=false;feeds=0;moist=false;done++;events.push({type:'judge',label:'CASTINGS HARVESTED DARK AND CRUMBLY '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'VERMIBIN TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'VERMIBIN TRUE')}}}}else events.push({type:'judge',label:'HARVEST REFUSED - FEEDS '+feeds+'/2 '+(moist?'MOIST':'DRY')})}
      }
      last=on};
    return st}

  function buildRainbarrel(){
    const st=modernBase('rainbarrel','Snake Rain Barrel First Flush','Arm the diverter, flush the roof, fill the barrel, draw twice, seal it.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x01579b,{emissive:0x81d4fa,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x81d4fa),-5+i*2.5,4.6,-4.2);
    const pads=["DIVERTER", "RAIN", "TAP", "SEAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x81d4fa);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let armed=false,clean=false,level=0,draws=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+level*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BARRELS '+done+'/'+want()+' LEVEL '+level+'/3 DRAWS '+draws+'/2 '+(clean?'ROOF CLEAN':armed?'DIVERTER ARMED':'DIVERTER OFF')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(armed)events.push({type:'judge',label:'DIVERTER ALREADY ARMED'});else{armed=true;clean=false;level=0;draws=0;events.push({type:'judge',label:'FIRST FLUSH DIVERTER ARMED'})}}
        else if(on===1){if(!armed){level=0;events.push({type:'judge',label:'UNARMED RAIN FOULS THE BARREL WITH GRIT'})}else if(!clean){clean=true;events.push({type:'judge',label:'FIRST FLUSH WASHES THE ROOF - BARREL STILL EMPTY'})}else{level++;if(level>3){level=1;events.push({type:'judge',label:'FOURTH MEASURE OVERFLOWS THE RIM'})}else events.push({type:'judge',label:'CLEAN RAIN FILLS THE BARREL '+level+'/3'})}}
        else if(on===2){if(level<1)events.push({type:'judge',label:'TAP RUNS DRY - LEVEL 0/3'});else{level--;draws++;events.push({type:'judge',label:'WATERING CAN DRAWN '+draws+'/2'})}}
        else {if(draws>=2){armed=false;clean=false;level=0;draws=0;done++;events.push({type:'judge',label:'BARREL SEALED FOR THE DRY WEEK '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'RAINBARREL TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'RAINBARREL TRUE')}}}}else events.push({type:'judge',label:'SEAL REFUSED - DRAWS '+draws+'/2'})}
      }
      last=on};
    return st}

  function buildMycebrick(){
    const st=modernBase('mycebrick','Snake Mycelium Brick Mould','Inoculate the straw, pack the mould thrice, incubate twice, demould it.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0xd7ccc8,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xd7ccc8),-5+i*2.5,4.6,-4.2);
    const pads=["INOCULATE", "PACK", "INCUBATE", "DEMOULD"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xd7ccc8);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let inoc=false,layers=0,growth=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+layers*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BRICKS '+done+'/'+want()+' LAYERS '+layers+'/3 GROWTH '+growth+'/2 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(inoc)events.push({type:'judge',label:'STRAW ALREADY INOCULATED'});else{inoc=true;layers=0;growth=0;events.push({type:'judge',label:'STRAW INOCULATED WITH MYCELIUM'})}}
        else if(on===1){if(!inoc)events.push({type:'judge',label:'PACK REFUSED - PLAIN STRAW BINDS NOTHING'});else{layers++;if(layers>3){inoc=false;layers=0;growth=0;events.push({type:'judge',label:'FOURTH LAYER BURSTS THE MOULD SEAMS'})}else events.push({type:'judge',label:'LAYER PACKED FIRM '+layers+'/3'})}}
        else if(on===2){if(layers<3)events.push({type:'judge',label:'INCUBATE REFUSED - LAYERS '+layers+'/3'});else{growth++;if(growth>2){growth=0;events.push({type:'judge',label:'THIRD INCUBATION OVERGROWS FUZZY - CUT BACK'})}else events.push({type:'judge',label:'WHITE THREADS BIND THE BLOCK '+growth+'/2'})}}
        else {if(growth>=2){inoc=false;layers=0;growth=0;done++;events.push({type:'judge',label:'MYCELIUM BRICK DEMOULDED WHOLE '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'MYCEBRICK TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MYCEBRICK TRUE')}}}}else events.push({type:'judge',label:'DEMOULD REFUSED - GROWTH '+growth+'/2, IT WOULD CRUMBLE'})}
      }
      last=on};
    return st}

  function buildSaffron(){
    const st=modernBase('saffron','Snake Saffron Crocus Harvest','Chill the corms, sprout them twice, bloom the crocus, pick threads twice.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0xce93d8,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xce93d8),-5+i*2.5,4.6,-4.2);
    const pads=["CHILL", "SPROUT", "BLOOM", "PICK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xce93d8);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let chilled=false,shoots=0,bloom=false,picks=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+shoots*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'HARVESTS '+done+'/'+want()+' SHOOTS '+shoots+'/2 PICKS '+picks+'/2 '+(bloom?'IN BLOOM':'NO BLOOM')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(chilled)events.push({type:'judge',label:'CORMS ALREADY CHILLED'});else{chilled=true;shoots=0;bloom=false;picks=0;events.push({type:'judge',label:'CORMS CHILLED UNDER THE FIRST FROST'})}}
        else if(on===1){if(!chilled)events.push({type:'judge',label:'SPROUT REFUSED - CORMS NEVER CHILLED'});else{shoots++;if(shoots>2){shoots=0;events.push({type:'judge',label:'THIRD SHOOT FLOPS THE LEAVES FLAT'})}else events.push({type:'judge',label:'GREEN SHOOT STANDING '+shoots+'/2'})}}
        else if(on===2){if(shoots>=2){bloom=true;events.push({type:'judge',label:'CROCUS OPENS AT DAWN'})}else events.push({type:'judge',label:'BLOOM REFUSED - SHOOTS '+shoots+'/2'})}
        else {if(!bloom)events.push({type:'judge',label:'PICK REFUSED - CLOSED BUD, NO THREADS'});else{picks++;if(picks>=2){chilled=false;shoots=0;bloom=false;picks=0;done++;events.push({type:'judge',label:'SAFFRON THREADS PICKED AT DAWN '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'SAFFRON TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SAFFRON TRUE')}}}}else events.push({type:'judge',label:'FIRST THREADS PICKED '+picks+'/2 - ONCE MORE, GENTLY'})}}
      }
      last=on};
    return st}

  function buildEspalier(){
    const st=modernBase('espalier','Snake Espalier Fruit Wall','Train the pear, tie three arms, prune one tie away, fruit on the wall.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x827717,{emissive:0xdce775,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xdce775),-5+i*2.5,4.6,-4.2);
    const pads=["TRAIN", "TIE", "PRUNE", "FRUIT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xdce775);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let trained=false,ties=0,pruned=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+ties*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'WALLS '+done+'/'+want()+' TIES '+ties+'/3 '+(pruned?'PRUNED':'UNPRUNED')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(trained)events.push({type:'judge',label:'LEADER ALREADY TRAINED'});else{trained=true;ties=0;pruned=false;events.push({type:'judge',label:'PEAR LEADER TRAINED ALONG THE WIRES'})}}
        else if(on===1){if(!trained)events.push({type:'judge',label:'TIE REFUSED - LEADER NOT TRAINED'});else{ties++;if(ties>3){ties=0;pruned=false;events.push({type:'judge',label:'FOURTH TIE GIRDLES THE BARK - ALL REDONE'})}else events.push({type:'judge',label:'ARM TIED TO THE WIRE '+ties+'/3'})}}
        else if(on===2){if(ties<2)events.push({type:'judge',label:'PRUNE REFUSED - TIES '+ties+'/2'});else{ties--;pruned=true;events.push({type:'judge',label:'SPARE SHOOT PRUNED, ONE TIE CUT AWAY, TIES '+ties+'/3'})}}
        else {if(pruned&&ties>=2){trained=false;ties=0;pruned=false;done++;events.push({type:'judge',label:'PEARS FRUIT FLAT ON THE WARM WALL '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'ESPALIER TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ESPALIER TRUE')}}}}else events.push({type:'judge',label:'FRUIT REFUSED - '+(pruned?'ONLY '+ties+' TIES HOLD THE ARM':'TREE UNPRUNED')})}
      }
      last=on};
    return st}

  function buildHugelmound(){
    const st=modernBase('hugelmound','Snake Hugelkultur Log Mound','Dig the trench, stack three logs, mound the soil, soak and plant.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0xa1887f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xa1887f),-5+i*2.5,4.6,-4.2);
    const pads=["TRENCH","LOGS","MOUND","PLANT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa1887f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let dug=false,logs=0,soaked=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+logs*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'MOUNDS '+done+'/'+want()+' LOGS '+logs+'/3 '+(soaked?'SOAKED':'DRY')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(dug)events.push({type:'judge',label:'TRENCH ALREADY DUG'});else{dug=true;logs=0;soaked=false;events.push({type:'judge',label:'TRENCH DUG FOR THE LOG CORE'})}}
        else if(on===1){if(!dug)events.push({type:'judge',label:'LOGS REFUSED - NO TRENCH TO STACK IN'});else{logs++;if(logs>3){logs=0;soaked=false;events.push({type:'judge',label:'FOURTH LOG ROLLS OFF AND SCATTERS THE STACK'})}else events.push({type:'judge',label:'ROTTING LOG STACKED '+logs+'/3'})}}
        else if(on===2){if(logs>=2){soaked=true;events.push({type:'judge',label:'SOIL MOUNDED OVER LOGS AND SOAKED'})}else events.push({type:'judge',label:'MOUND REFUSED - LOGS '+logs+'/2'})}
        else {if(soaked&&logs>=2){dug=false;logs=0;soaked=false;done++;events.push({type:'judge',label:'MOUND PLANTED, LOGS HOLD THE WATER '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'HUGELMOUND TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HUGELMOUND TRUE')}}}}else events.push({type:'judge',label:'PLANT REFUSED - '+(soaked?'LOGS '+logs+'/2':'MOUND NEVER SOAKED')})}
      }
      last=on};
    return st}

  function buildWickbed(){
    const st=modernBase('wickbed','Snake Wicking Bed Reservoir','Line the bed, lay two gravel courses, fill the reservoir, plant above.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x00695c,{emissive:0x80cbc4,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x80cbc4),-5+i*2.5,4.6,-4.2);
    const pads=["LINER","GRAVEL","FILL","PLANT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x80cbc4);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let lined=false,courses=0,level=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+level*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BEDS '+done+'/'+want()+' COURSES '+courses+'/2 LEVEL '+level+'/3 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(lined)events.push({type:'judge',label:'LINER ALREADY LAID'});else{lined=true;courses=0;level=0;events.push({type:'judge',label:'LINER LAID WITHOUT A CREASE'})}}
        else if(on===1){if(!lined)events.push({type:'judge',label:'GRAVEL REFUSED - NO LINER UNDER IT'});else{courses++;if(courses>2){lined=false;courses=0;level=0;events.push({type:'judge',label:'THIRD COURSE PUNCTURES THE LINER - RESERVOIR LEAKS'})}else events.push({type:'judge',label:'GRAVEL COURSE LEVELLED '+courses+'/2'})}}
        else if(on===2){if(courses<2)events.push({type:'judge',label:'FILL REFUSED - COURSES '+courses+'/2'});else{level++;if(level>3){level=1;events.push({type:'judge',label:'FOURTH MEASURE FLOODS THE SOIL SURFACE'})}else events.push({type:'judge',label:'RESERVOIR FILLED BELOW THE SOIL '+level+'/3'})}}
        else {if(courses>=2&&level>=2){lined=false;courses=0;level=0;done++;events.push({type:'judge',label:'BED PLANTED, WATER WICKS UP TO ROOTS '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'WICKBED TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WICKBED TRUE')}}}}else events.push({type:'judge',label:'PLANT REFUSED - LEVEL '+level+'/2 UNDER THE SOIL'})}
      }
      last=on};
    return st}

  function buildSeedtape(){
    const st=modernBase('seedtape','Snake Seed Tape Sowing','Dot the paste thrice, press two seeds, fold the tape, sow the row.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x827717,{emissive:0xe6ee9c,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xe6ee9c),-5+i*2.5,4.6,-4.2);
    const pads=["PASTE","SEED","FOLD","SOW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xe6ee9c);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let dots=0,seeds=0,folded=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+dots*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'ROWS '+done+'/'+want()+' DOTS '+dots+'/3 SEEDS '+seeds+'/2 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(folded)events.push({type:'judge',label:'TAPE FOLDED - NO MORE PASTE'});else{dots++;if(dots>3){dots=0;seeds=0;events.push({type:'judge',label:'FOURTH DOT SMEARS THE WHOLE TAPE'})}else events.push({type:'judge',label:'PASTE DOT LAID EVENLY '+dots+'/3'})}}
        else if(on===1){if(dots<2)events.push({type:'judge',label:'SEED REFUSED - DOTS '+dots+'/2'});else if(seeds>=2)events.push({type:'judge',label:'BOTH SEEDS ALREADY PRESSED'});else{seeds++;events.push({type:'judge',label:'SEED PRESSED INTO THE PASTE '+seeds+'/2'})}}
        else if(on===2){if(seeds>=2){folded=true;events.push({type:'judge',label:'TAPE FOLDED SHUT OVER THE SEEDS'})}else events.push({type:'judge',label:'FOLD REFUSED - SEEDS '+seeds+'/2'})}
        else {if(folded){dots=0;seeds=0;folded=false;done++;events.push({type:'judge',label:'TAPE SOWN, SEEDLINGS EVENLY SPACED '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'SEEDTAPE TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SEEDTAPE TRUE')}}}}else events.push({type:'judge',label:'SOW REFUSED - TAPE STILL OPEN'})}
      }
      last=on};
    return st}

  function buildColdframe(){
    const st=modernBase('coldframe','Snake Cold Frame Hardening','Sow the frame, cover it, vent the heat twice, harden seedlings off.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0xb0bec5,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xb0bec5),-5+i*2.5,4.6,-4.2);
    const pads=["SOW","COVER","VENT","HARDEN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xb0bec5);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let sown=false,covered=false,vents=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+vents*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'FRAMES '+done+'/'+want()+' VENTS '+vents+'/2 '+(covered?'LID ON':'LID OFF')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(sown)events.push({type:'judge',label:'ROWS ALREADY SOWN'});else{sown=true;covered=false;vents=0;events.push({type:'judge',label:'SEED ROWS SOWN IN THE FRAME'})}}
        else if(on===1){if(!sown)events.push({type:'judge',label:'COVER REFUSED - NOTHING SOWN UNDER GLASS'});else{covered=true;events.push({type:'judge',label:'GLASS LID CLOSED, WARMTH TRAPPED'})}}
        else if(on===2){if(!covered)events.push({type:'judge',label:'VENT REFUSED - LID IS OFF'});else{vents++;if(vents>2){vents=0;covered=false;events.push({type:'judge',label:'THIRD VENT CHILLS THE ROWS FLAT'})}else events.push({type:'judge',label:'LID PROPPED, EXCESS HEAT ESCAPES '+vents+'/2'})}}
        else {if(covered&&vents>=2){sown=false;covered=false;vents=0;done++;events.push({type:'judge',label:'SEEDLINGS HARDENED FOR OPEN WEATHER '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'COLDFRAME TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'COLDFRAME TRUE')}}}}else events.push({type:'judge',label:'HARDEN REFUSED - VENTS '+vents+'/2'})}
      }
      last=on};
    return st}

  function buildOlla(){
    const st=modernBase('olla','Snake Olla Clay Irrigation','Bury the olla, fill it thrice, cap the neck, let roots drink twice.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xbf360c,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["BURY","FILL","CAP","DRINK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let buried=false,level=0,capped=false,drinks=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+level*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'OLLAS '+done+'/'+want()+' LEVEL '+level+'/3 DRINKS '+drinks+'/2 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(buried)events.push({type:'judge',label:'OLLA ALREADY BURIED NECK-UP'});else{buried=true;level=0;capped=false;drinks=0;events.push({type:'judge',label:'CLAY POT BURIED NECK-UP AMONG ROOTS'})}}
        else if(on===1){if(!buried)events.push({type:'judge',label:'FILL REFUSED - POT NOT BURIED'});else if(capped)events.push({type:'judge',label:'CAP ON - NECK SEALED'});else{level++;if(level>3){level=0;events.push({type:'judge',label:'FOURTH MEASURE OVERFLOWS THE NECK'})}else events.push({type:'judge',label:'OLLA FILLED THROUGH THE NECK '+level+'/3'})}}
        else if(on===2){if(level>=2){capped=true;events.push({type:'judge',label:'NECK CAPPED AGAINST EVAPORATION'})}else events.push({type:'judge',label:'CAP REFUSED - LEVEL '+level+'/2'})}
        else {if(!capped)events.push({type:'judge',label:'DRINK REFUSED - NECK UNCAPPED, WATER ESCAPES UP'});else if(level<1)events.push({type:'judge',label:'DRINK REFUSED - POT EMPTY'});else{level--;drinks++;if(drinks>=2){buried=false;level=0;capped=false;drinks=0;done++;events.push({type:'judge',label:'ROOTS DRANK THROUGH THE CLAY WALLS '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'OLLA TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'OLLA TRUE')}}}}else events.push({type:'judge',label:'WATER SEEPS TO THE ROOTS '+drinks+'/2'})}}
      }
      last=on};
    return st}

  function buildBokashi(){
    const st=modernBase('bokashi','Snake Bokashi Bran Ferment','Layer scraps twice, dust the bran, press and seal, drain the tea.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b4d,{emissive:0xf48fb1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xf48fb1),-5+i*2.5,4.6,-4.2);
    const pads=["SCRAPS","BRAN","SEAL","DRAIN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xf48fb1);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let layers=0,bran=false,sealed=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+layers*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BUCKETS '+done+'/'+want()+' LAYERS '+layers+'/2 '+(sealed?'SEALED':bran?'BRAN DUSTED':'NO BRAN')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(sealed)events.push({type:'judge',label:'BUCKET SEALED - NO AIR, NO SCRAPS'});else{layers++;if(layers>2){layers=0;bran=false;events.push({type:'judge',label:'THIRD LAYER SOURS THE BUCKET - EMPTIED'})}else events.push({type:'judge',label:'SCRAP LAYER PRESSED FLAT '+layers+'/2'})}}
        else if(on===1){if(layers<1)events.push({type:'judge',label:'BRAN REFUSED - NO SCRAPS TO INOCULATE'});else{bran=true;events.push({type:'judge',label:'INOCULATED BRAN DUSTED OVER SCRAPS'})}}
        else if(on===2){if(layers>=2&&bran){sealed=true;events.push({type:'judge',label:'BUCKET PRESSED AND SEALED AIRTIGHT'})}else events.push({type:'judge',label:'SEAL REFUSED - LAYERS '+layers+'/2 '+(bran?'BRAN OK':'NO BRAN')})}
        else {if(sealed){layers=0;bran=false;sealed=false;done++;events.push({type:'judge',label:'BOKASHI TEA DRAINED FROM THE TAP '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'BOKASHI TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BOKASHI TRUE')}}}}else events.push({type:'judge',label:'DRAIN REFUSED - FERMENT NOT SEALED'})}
      }
      last=on};
    return st}

  function buildShibori(){
    const st=modernBase('shibori','Snake Shibori Resist Dye','Fold the cloth, bind it twice, dip the indigo twice, unbind the pattern.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1a237e,{emissive:0x8c9eff,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x8c9eff),-5+i*2.5,4.6,-4.2);
    const pads=["FOLD", "BIND", "DYE", "UNBIND"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x8c9eff);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let folded=false,binds=0,dips=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+binds*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CLOTHS '+done+'/'+want()+' BINDS '+binds+'/2 DIPS '+dips+'/2 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(folded)events.push({type:'judge',label:'CLOTH ALREADY FOLDED'});else{folded=true;binds=0;dips=0;events.push({type:'judge',label:'CLOTH FOLDED IN EVEN PLEATS'})}}
        else if(on===1){if(!folded)events.push({type:'judge',label:'BIND REFUSED - CLOTH STILL FLAT'});else{binds++;if(binds>2){folded=false;binds=0;dips=0;events.push({type:'judge',label:'THIRD BIND SNAPS THE STRING - FOLDS SPRING OPEN'})}else events.push({type:'judge',label:'STRING BOUND TIGHT OVER THE FOLDS '+binds+'/2'})}}
        else if(on===2){if(binds<2)events.push({type:'judge',label:'DYE REFUSED - BINDS '+binds+'/2, PATTERN WOULD WASH FLAT'});else if(dips>=2)events.push({type:'judge',label:'INDIGO DEEP ENOUGH - UNBIND IT'});else{dips++;events.push({type:'judge',label:'CLOTH DIPPED IN INDIGO '+dips+'/2'})}}
        else {if(dips>=2){folded=false;binds=0;dips=0;done++;events.push({type:'judge',label:'UNBOUND - PALE PATTERN ON DEEP BLUE '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'SHIBORI TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SHIBORI TRUE')}}}}else events.push({type:'judge',label:'UNBIND REFUSED - DIPS '+dips+'/2'})}
      }
      last=on};
    return st}

  function buildKintsugi(){
    const st=modernBase('kintsugi','Snake Kintsugi Gold Seam','Join the shards twice, lacquer the seam, dust the gold, cure the bowl.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0xffd54f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd54f),-5+i*2.5,4.6,-4.2);
    const pads=["JOIN", "LACQUER", "GOLD", "CURE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd54f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let joins=0,lacquer=false,gold=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+joins*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BOWLS '+done+'/'+want()+' JOINS '+joins+'/2 '+(gold?'GILDED':lacquer?'LACQUER WET':'DRY SEAM')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(lacquer)events.push({type:'judge',label:'SEAM LACQUERED - NO MORE JOINING'});else{joins++;if(joins>2){joins=0;events.push({type:'judge',label:'THIRD JOIN MISALIGNS EVERY SHARD'})}else events.push({type:'judge',label:'SHARD FITTED TO THE BREAK '+joins+'/2'})}}
        else if(on===1){if(joins<2)events.push({type:'judge',label:'LACQUER REFUSED - JOINS '+joins+'/2'});else if(gold){gold=false;events.push({type:'judge',label:'FRESH LACQUER BURIES THE GOLD'})}else{lacquer=true;events.push({type:'judge',label:'URUSHI BRUSHED ALONG THE SEAM'})}}
        else if(on===2){if(!lacquer)events.push({type:'judge',label:'GOLD REFUSED - NO WET LACQUER TO HOLD IT'});else if(gold)events.push({type:'judge',label:'SEAM ALREADY GILDED'});else{gold=true;events.push({type:'judge',label:'GOLD DUST PRESSED INTO THE SEAM'})}}
        else {if(gold){joins=0;lacquer=false;gold=false;done++;events.push({type:'judge',label:'CURED - THE CRACKS SHINE GOLD '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'KINTSUGI TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KINTSUGI TRUE')}}}}else events.push({type:'judge',label:'CURE REFUSED - SEAM NOT GILDED'})}
      }
      last=on};
    return st}

  function buildHeliograph(){
    const st=modernBase('heliograph','Snake Heliograph Mirror Flash','Align the mirror, flash twice, shade the gap, flash once, await reply.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    const pads=["ALIGN", "FLASH", "SHADE", "REPLY"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let aligned=false,flashes=0,gap=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+flashes*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'GROUPS '+done+'/'+want()+' FLASHES '+flashes+'/3 '+(gap?'GAP SHADED':'NO GAP')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(aligned)events.push({type:'judge',label:'MIRROR ALREADY ON THE FAR STATION'});else{aligned=true;flashes=0;gap=false;events.push({type:'judge',label:'MIRROR ALIGNED - SUN SPOT ON TARGET'})}}
        else if(on===1){if(!aligned)events.push({type:'judge',label:'FLASH REFUSED - MIRROR NOT ALIGNED'});else if(!gap&&flashes>=2){flashes=0;events.push({type:'judge',label:'THIRD FLASH BEFORE THE GAP GARBLES THE GROUP'})}else if(flashes>=3)events.push({type:'judge',label:'GROUP COMPLETE - AWAIT REPLY'});else{flashes++;events.push({type:'judge',label:'SUN FLASH SENT ACROSS THE VALLEY '+flashes+'/3'})}}
        else if(on===2){if(flashes<2)events.push({type:'judge',label:'SHADE REFUSED - FLASHES '+flashes+'/2 BEFORE THE GAP'});else if(gap)events.push({type:'judge',label:'GAP ALREADY SHADED'});else{gap=true;events.push({type:'judge',label:'SHUTTER SHADES THE LONG GAP'})}}
        else {if(aligned&&gap&&flashes>=3){aligned=false;flashes=0;gap=false;done++;events.push({type:'judge',label:'FAR STATION REPLIES IN FLASHES '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'HELIOGRAPH TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HELIOGRAPH TRUE')}}}}else events.push({type:'judge',label:'NO REPLY - FLASHES '+flashes+'/3 '+(gap?'GAP OK':'NO GAP')})}
      }
      last=on};
    return st}

  function buildCyanotype(){
    const st=modernBase('cyanotype','Snake Cyanotype Sun Print','Coat the paper, lay two leaves, expose in sun, wash the blue print.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd47a1,{emissive:0x82b1ff,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x82b1ff),-5+i*2.5,4.6,-4.2);
    const pads=["COAT", "LAY", "EXPOSE", "WASH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x82b1ff);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let coated=false,leaves=0,exposed=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+leaves*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PRINTS '+done+'/'+want()+' LEAVES '+leaves+'/2 '+(exposed?'EXPOSED':'IN SHADE')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(coated)events.push({type:'judge',label:'PAPER ALREADY COATED'});else{coated=true;leaves=0;exposed=false;events.push({type:'judge',label:'IRON SALTS COATED EVENLY'})}}
        else if(on===1){if(!coated)events.push({type:'judge',label:'LAY REFUSED - PAPER UNCOATED'});else if(exposed)events.push({type:'judge',label:'PRINT EXPOSED - LEAVES STAY PUT'});else{leaves++;if(leaves>2){leaves=0;events.push({type:'judge',label:'THIRD LEAF OVERLAPS THE PRINT INTO MUSH'})}else events.push({type:'judge',label:'LEAF LAID FLAT ON THE COATING '+leaves+'/2'})}}
        else if(on===2){if(leaves<2)events.push({type:'judge',label:'EXPOSE REFUSED - LEAVES '+leaves+'/2'});else if(exposed){coated=false;leaves=0;exposed=false;events.push({type:'judge',label:'SECOND EXPOSURE BURNS THE PRINT WHITE'})}else{exposed=true;events.push({type:'judge',label:'SUN TURNS THE BARE PAPER DEEP BLUE'})}}
        else {if(exposed){coated=false;leaves=0;exposed=false;done++;events.push({type:'judge',label:'WASHED - PALE LEAVES ON PRUSSIAN BLUE '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'CYANOTYPE TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CYANOTYPE TRUE')}}}}else events.push({type:'judge',label:'WASH REFUSED - PRINT NEVER EXPOSED'})}
      }
      last=on};
    return st}

  function buildSashiko(){
    const st=modernBase('sashiko','Snake Sashiko Running Stitch','Mark the grid, stitch three even rows, hem the mended cloth.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x283593,{emissive:0xe8eaf6,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xe8eaf6),-5+i*2.5,4.6,-4.2);
    const pads=["MARK", "STITCH", "EVEN", "HEM"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xe8eaf6);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let marked=false,rows=0,evened=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+rows*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CLOTHS '+done+'/'+want()+' ROWS '+rows+'/3 '+(evened?'EVENED':'UNEVEN')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(rows>0){rows=0;evened=false;events.push({type:'judge',label:'RE-MARKING SMUDGES THE FINISHED ROWS'})}else if(marked)events.push({type:'judge',label:'GRID ALREADY MARKED'});else{marked=true;events.push({type:'judge',label:'CHALK GRID MARKED ON THE CLOTH'})}}
        else if(on===1){if(!marked)events.push({type:'judge',label:'STITCH REFUSED - NO GRID, ROWS WOULD WANDER'});else{rows++;evened=false;if(rows>3){rows=0;events.push({type:'judge',label:'FOURTH ROW PUCKERS THE CLOTH'})}else events.push({type:'judge',label:'RUNNING STITCH ROW SEWN '+rows+'/3'})}}
        else if(on===2){if(rows<2)events.push({type:'judge',label:'EVEN REFUSED - ROWS '+rows+'/2 TO COMPARE'});else{evened=true;events.push({type:'judge',label:'STITCHES EASED TO EVEN LENGTHS'})}}
        else {if(rows>=3&&evened){marked=false;rows=0;evened=false;done++;events.push({type:'judge',label:'HEMMED - WHITE ROWS ON INDIGO '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'SASHIKO TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SASHIKO TRUE')}}}}else events.push({type:'judge',label:'HEM REFUSED - ROWS '+rows+'/3 '+(evened?'EVEN OK':'ROWS UNEVEN')})}
      }
      last=on};
    return st}

  function buildTatting(){
    const st=modernBase('tatting','Snake Tatting Lace Ring','Loop the thread, knot twice, raise a picot, close the lace ring.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b4d,{emissive:0xf8bbd0,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xf8bbd0),-5+i*2.5,4.6,-4.2);
    const pads=["LOOP", "KNOT", "PICOT", "CLOSE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xf8bbd0);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let looped=false,knots=0,picot=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+knots*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'RINGS '+done+'/'+want()+' KNOTS '+knots+'/2 '+(picot?'PICOT UP':'NO PICOT')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(knots>0){knots=0;picot=false;events.push({type:'judge',label:'FRESH LOOP MID-RING TANGLES EVERY KNOT'})}else if(looped)events.push({type:'judge',label:'THREAD ALREADY LOOPED'});else{looped=true;events.push({type:'judge',label:'THREAD LOOPED AROUND THE HAND'})}}
        else if(on===1){if(!looped)events.push({type:'judge',label:'KNOT REFUSED - NO LOOP TO FLIP ONTO'});else if(picot)events.push({type:'judge',label:'PICOT UP - CLOSE THE RING'});else{knots++;if(knots>2){knots=0;events.push({type:'judge',label:'THIRD KNOT JAMS THE RING SHUT'})}else events.push({type:'judge',label:'DOUBLE KNOT FLIPPED ONTO THE LOOP '+knots+'/2'})}}
        else if(on===2){if(knots<2)events.push({type:'judge',label:'PICOT REFUSED - KNOTS '+knots+'/2'});else if(picot)events.push({type:'judge',label:'PICOT ALREADY RAISED'});else{picot=true;events.push({type:'judge',label:'PICOT LOOP RAISED FOR THE JOIN'})}}
        else {if(picot){looped=false;knots=0;picot=false;done++;events.push({type:'judge',label:'RING PULLED CLOSED, LACE HOLDS '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'TATTING TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TATTING TRUE')}}}}else events.push({type:'judge',label:'CLOSE REFUSED - NO PICOT TO JOIN BY'})}
      }
      last=on};
    return st}

  function buildKumihimo(){
    const st=modernBase('kumihimo','Snake Kumihimo Braid Stand','Wind two bobbins, cross the cords, tighten the braid, take the cord.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4a148c,{emissive:0xea80fc,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xea80fc),-5+i*2.5,4.6,-4.2);
    const pads=["WIND", "CROSS", "TIGHTEN", "TAKE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xea80fc);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let wound=0,crossed=false,tight=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+wound*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'CORDS '+done+'/'+want()+' BOBBINS '+wound+'/2 '+(tight?'TIGHT':crossed?'CROSSED':'LOOSE')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(crossed)events.push({type:'judge',label:'CORDS CROSSED - NO MORE WINDING'});else{wound++;if(wound>2){wound=0;events.push({type:'judge',label:'THIRD BOBBIN TANGLES EVERY CORD'})}else events.push({type:'judge',label:'BOBBIN WOUND AND HUNG '+wound+'/2'})}}
        else if(on===1){if(wound<2)events.push({type:'judge',label:'CROSS REFUSED - BOBBINS '+wound+'/2'});else if(crossed){crossed=false;tight=false;events.push({type:'judge',label:'SECOND CROSS UNDOES THE BRAID'})}else{crossed=true;events.push({type:'judge',label:'CORDS CROSSED OVER THE MIRROR'})}}
        else if(on===2){if(!crossed){if(wound>0)wound--;events.push({type:'judge',label:'TIGHTENING EARLY SLACKENS A BOBBIN '+wound+'/2'})}else if(tight)events.push({type:'judge',label:'BRAID ALREADY TIGHT'});else{tight=true;events.push({type:'judge',label:'BRAID PULLED TIGHT DOWN THE CENTRE'})}}
        else {if(tight){wound=0;crossed=false;tight=false;done++;events.push({type:'judge',label:'BRAID TAKEN OFF THE STAND, CORD HOLDS '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'KUMIHIMO TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KUMIHIMO TRUE')}}}}else events.push({type:'judge',label:'TAKE REFUSED - BRAID NOT TIGHT'})}
      }
      last=on};
    return st}

  function buildWashi(){
    const st=modernBase('washi','Snake Washi Sheet Forming','Beat the bark three times, scoop the vat, shake twice, couch the sheet.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xefebe9,{emissive:0xbcaaa4,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xbcaaa4),-5+i*2.5,4.6,-4.2);
    const pads=["BEAT", "SCOOP", "SHAKE", "COUCH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xbcaaa4);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let beats=0,scooped=false,shakes=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+beats*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SHEETS '+done+'/'+want()+' BEATS '+beats+'/3 SHAKES '+shakes+'/2 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(scooped)events.push({type:'judge',label:'SHEET FORMED - STOP BEATING'});else{beats++;if(beats>3){beats=0;events.push({type:'judge',label:'FOURTH BEATING SHREDS THE FIBRE'})}else events.push({type:'judge',label:'KOZO BARK BEATEN TO FIBRE '+beats+'/3'})}}
        else if(on===1){if(beats<3)events.push({type:'judge',label:'SCOOP REFUSED - BEATS '+beats+'/3, SHEET WOULD HOLE'});else if(scooped)events.push({type:'judge',label:'SCREEN ALREADY LOADED'});else{scooped=true;events.push({type:'judge',label:'SCREEN SCOOPED THROUGH THE VAT'})}}
        else if(on===2){if(!scooped)events.push({type:'judge',label:'SHAKE REFUSED - NO SHEET ON THE SCREEN'});else{shakes++;if(shakes>2){scooped=false;shakes=0;beats=0;events.push({type:'judge',label:'THIRD SHAKE TEARS THE SHEET'})}else events.push({type:'judge',label:'FIBRES KNIT AS THE SCREEN SHAKES '+shakes+'/2'})}}
        else {if(shakes>=2){beats=0;scooped=false;shakes=0;done++;events.push({type:'judge',label:'SHEET COUCHED ONTO THE STACK '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'WASHI TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WASHI TRUE')}}}}else events.push({type:'judge',label:'COUCH REFUSED - SHAKES '+shakes+'/2'})}
      }
      last=on};
    return st}

  function buildGyotaku(){
    const st=modernBase('gyotaku','Snake Gyotaku Fish Print','Ink the fish twice, lay the paper, rub three times, peel the print.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x01579b,{emissive:0x4fc3f7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x4fc3f7),-5+i*2.5,4.6,-4.2);
    const pads=["INK", "LAY", "RUB", "PEEL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4fc3f7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let ink=0,laid=false,rubs=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+ink*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PRINTS '+done+'/'+want()+' INK '+ink+'/2 RUBS '+rubs+'/3 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(laid)events.push({type:'judge',label:'PAPER DOWN - NO MORE INK'});else{ink++;if(ink>2){ink=0;events.push({type:'judge',label:'THIRD INKING FLOODS THE SCALES'})}else events.push({type:'judge',label:'INK DABBED OVER THE SCALES '+ink+'/2'})}}
        else if(on===1){if(ink<2)events.push({type:'judge',label:'LAY REFUSED - INK '+ink+'/2, PRINT WOULD GHOST'});else if(laid)events.push({type:'judge',label:'PAPER ALREADY LAID'});else{laid=true;events.push({type:'judge',label:'PAPER LAID OVER THE FISH'})}}
        else if(on===2){if(!laid){ink=0;events.push({type:'judge',label:'RUBBING BARE AIR INKS YOUR HEAD - INK GONE'})}else{rubs++;if(rubs>3){laid=false;rubs=0;ink=0;events.push({type:'judge',label:'FOURTH RUB SMEARS THE PRINT'})}else events.push({type:'judge',label:'FINS AND SCALES PRINT THROUGH '+rubs+'/3'})}}
        else {if(rubs>=3){ink=0;laid=false;rubs=0;done++;events.push({type:'judge',label:'PEELED - THE FISH PRINTS ITSELF '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'GYOTAKU TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GYOTAKU TRUE')}}}}else events.push({type:'judge',label:'PEEL REFUSED - RUBS '+rubs+'/3'})}
      }
      last=on};
    return st}

  function buildMokuhanga(){
    const st=modernBase('mokuhanga','Snake Mokuhanga Woodblock','Carve the block twice, ink the ridge, register the sheet, press the print.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x3e2723,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    const pads=["CARVE", "INK", "REGISTER", "PRESS"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let cuts=0,inked=false,aligned=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+cuts*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'PRINTS '+done+'/'+want()+' CUTS '+cuts+'/2 '+(aligned?'REGISTERED':inked?'INKED':'DRY BLOCK')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(inked)events.push({type:'judge',label:'RIDGE INKED - KNIFE AWAY'});else{cuts++;if(cuts>2){cuts=0;events.push({type:'judge',label:'THIRD CUT GOES THROUGH THE RIDGE'})}else events.push({type:'judge',label:'LINE CARVED AS A RIDGE '+cuts+'/2'})}}
        else if(on===1){if(cuts<2){cuts=0;events.push({type:'judge',label:'EARLY INK FILLS THE GRAIN - CARVE AGAIN'})}else if(inked)events.push({type:'judge',label:'RIDGE ALREADY INKED'});else{inked=true;events.push({type:'judge',label:'PIGMENT BRUSHED ON THE RIDGE'})}}
        else if(on===2){if(!inked)events.push({type:'judge',label:'REGISTER REFUSED - BLOCK STILL DRY'});else if(aligned)events.push({type:'judge',label:'SHEET ALREADY IN THE KENTO MARKS'});else{aligned=true;events.push({type:'judge',label:'SHEET SEATED IN THE KENTO MARKS'})}}
        else {if(aligned){cuts=0;inked=false;aligned=false;done++;events.push({type:'judge',label:'BAREN PRESS - COLOUR LIFTS CLEAN '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'MOKUHANGA TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MOKUHANGA TRUE')}}}}else if(inked){inked=false;events.push({type:'judge',label:'OFF REGISTER - MISPRINT WASTES THE PIGMENT'})}else events.push({type:'judge',label:'PRESS REFUSED - BLOCK DRY AND UNREGISTERED'})}
      }
      last=on};
    return st}

  function buildNerikomi(){
    const st=modernBase('nerikomi','Snake Nerikomi Clay Pattern','Stack three clay layers, slice the loaf, press the slab, reveal the pattern.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x880e4f,{emissive:0xf48fb1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xf48fb1),-5+i*2.5,4.6,-4.2);
    const pads=["STACK", "SLICE", "PRESS", "REVEAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xf48fb1);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let layers=0,sliced=false,pressed=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+layers*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'SLABS '+done+'/'+want()+' LAYERS '+layers+'/3 '+(pressed?'PRESSED':sliced?'SLICED':'WHOLE LOAF')+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(sliced)events.push({type:'judge',label:'LOAF SLICED - NO MORE STACKING'});else{layers++;if(layers>3){layers=0;events.push({type:'judge',label:'FOURTH LAYER MUDDIES EVERY COLOUR'})}else events.push({type:'judge',label:'COLOURED LAYER STACKED '+layers+'/3'})}}
        else if(on===1){if(layers<3){if(layers>0)layers--;events.push({type:'judge',label:'EARLY SLICE MIXES THE LAYERS '+layers+'/3'})}else if(sliced)events.push({type:'judge',label:'LOAF ALREADY SLICED'});else{sliced=true;events.push({type:'judge',label:'SLICE SHOWS THE PATTERN IN SECTION'})}}
        else if(on===2){if(!sliced)events.push({type:'judge',label:'PRESS REFUSED - WHOLE LOAF WOULD CRACK'});else if(pressed)events.push({type:'judge',label:'SLAB ALREADY PRESSED FLAT'});else{pressed=true;events.push({type:'judge',label:'SLAB PRESSED FLAT, PATTERN HOLDS'})}}
        else {if(pressed){layers=0;sliced=false;pressed=false;done++;events.push({type:'judge',label:'PATTERN REVEALED THROUGH THE CLAY '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'NERIKOMI TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'NERIKOMI TRUE')}}}}else events.push({type:'judge',label:'REVEAL REFUSED - SLAB NOT PRESSED'})}
      }
      last=on};
    return st}

  function buildTemari(){
    const st=modernBase('temari','Snake Temari Thread Ball','Wrap the core three times, mark the poles, stitch twice, tuck the ends.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1b5e20,{emissive:0xa5d6a7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xa5d6a7),-5+i*2.5,4.6,-4.2);
    const pads=["WRAP", "MARK", "STITCH", "TUCK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa5d6a7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let wraps=0,marked=false,stitches=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.14+wraps*0.07;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'BALLS '+done+'/'+want()+' WRAPS '+wraps+'/3 STITCHES '+stitches+'/2 ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(marked)events.push({type:'judge',label:'POLES MARKED - STOP WRAPPING'});else{wraps++;if(wraps>3){wraps=0;events.push({type:'judge',label:'FOURTH WRAP LUMPS THE BALL'})}else events.push({type:'judge',label:'THREAD WRAPPED ROUND THE CORE '+wraps+'/3'})}}
        else if(on===1){if(wraps<3)events.push({type:'judge',label:'MARK REFUSED - WRAPS '+wraps+'/3, CORE NOT ROUND'});else if(stitches>0){stitches=0;events.push({type:'judge',label:'RE-MARKING SMUDGES THE POLES'})}else if(marked)events.push({type:'judge',label:'POLES ALREADY MARKED'});else{marked=true;events.push({type:'judge',label:'POLES PINNED FOR THE PATTERN'})}}
        else if(on===2){if(!marked){if(wraps>0)wraps--;events.push({type:'judge',label:'STITCHING UNMARKED TANGLES THE WRAP '+wraps+'/3'})}else{stitches++;if(stitches>2){stitches=0;events.push({type:'judge',label:'THIRD BAND CROWDS THE PATTERN'})}else events.push({type:'judge',label:'STITCH BAND WORKED ROUND '+stitches+'/2'})}}
        else {if(stitches>=2){wraps=0;marked=false;stitches=0;done++;events.push({type:'judge',label:'ENDS TUCKED, BALL IS A JEWEL '+done+'/'+want()});if(done>=want()){round++;done=0;events.push({type:'judge',label:'TEMARI TRUE, ROUND '+round+'/2'});if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TEMARI TRUE')}}}}else events.push({type:'judge',label:'TUCK REFUSED - STITCHES '+stitches+'/2'})}
      }
      last=on};
    return st}

  function buildUrushi(){
    const st=modernBase('urushi','Snake Urushi Lacquer Coats','Coat thin, cure in the damp box, sand flat, polish only a three-coat skin.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x3e2723,{emissive:0xff5252,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xff5252),-5+i*2.5,4.6,-4.2);
    const pads=["COAT", "CURE", "SAND", "POLISH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xff5252);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let coats=0,wet=false,sanded=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'URUSHI TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'URUSHI TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('COATS '+coats+'/3 '+(wet?'WET - CURE IT':sanded?'SANDED':'DRY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(wet){coats=Math.max(0,coats-1);wet=false;events.push({type:'judge',label:'COAT ON WET LACQUER SAGS - LAYER LOST'})}else if(coats>=3){events.push({type:'judge',label:'THREE COATS IS ENOUGH - SAND IT'})}else{coats++;wet=true;sanded=false;events.push({type:'judge',label:'THIN COAT LAID '+coats+'/3 - CURE IT'})}}
        else if(on===1){if(wet){wet=false;events.push({type:'judge',label:'COAT CURED IN THE DAMP BOX'})}else events.push({type:'judge',label:'NOTHING WET TO CURE'})}
        else if(on===2){if(!wet&&coats>=2){sanded=true;events.push({type:'judge',label:'SKIN SANDED FLAT'})}else events.push({type:'judge',label:'SAND REFUSED - COATS '+coats+'/2 '+(wet?'STILL WET':'')})}
        else if(on===3){if(sanded&&coats>=3&&!wet){coats=0;sanded=false;events.push({type:'judge',label:'URUSHI POLISHED DEEP'});finish()}else events.push({type:'judge',label:'POLISH REFUSED - COATS '+coats+'/3 '+(sanded?'SANDED':'UNSANDed'.toUpperCase())})}
      }
      last=on};
    return st}

  function buildCloisonne(){
    const st=modernBase('cloisonne','Snake Cloisonne Wire Cells','Bend the wire cells, solder them down, fill the enamel, fire it glassy.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1565c0,{emissive:0x82b1ff,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x82b1ff),-5+i*2.5,4.6,-4.2);
    const pads=["BEND", "SOLDER", "FILL", "FIRE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x82b1ff);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let cells=0,soldered=false,fills=0,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CLOISONNE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CLOISONNE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CELLS '+cells+'/3 '+(soldered?'SOLDERED FILLS '+fills+'/2':'UNSOLDERED'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(soldered)events.push({type:'judge',label:'WALLS ALREADY SOLDERED'});else{cells=Math.min(3,cells+1);events.push({type:'judge',label:'WIRE CELL BENT '+cells+'/3'})}}
        else if(on===1){if(cells>=3){soldered=true;events.push({type:'judge',label:'CELL WALLS SOLDERED DOWN'})}else events.push({type:'judge',label:'SOLDER REFUSED - CELLS '+cells+'/3'})}
        else if(on===2){if(!soldered){events.push({type:'judge',label:'PASTE SLUMPS OUT OF UNSOLDERED CELLS'})}else{fills=Math.min(2,fills+1);events.push({type:'judge',label:'ENAMEL PASTE FILLED '+fills+'/2'})}}
        else if(on===3){if(soldered&&fills>=2){cells=0;soldered=false;fills=0;events.push({type:'judge',label:'CLOISONNE FIRED GLASSY'});finish()}else events.push({type:'judge',label:'FIRE REFUSED - FILLS '+fills+'/2'})}
      }
      last=on};
    return st}

  function buildMarquetry(){
    const st=modernBase('marquetry','Snake Marquetry Veneer Picture','Cut each veneer, fit it to the picture, glue the packet, press it flat.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["CUT", "FIT", "GLUE", "PRESS"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let fitted=0,loose=false,glued=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MARQUETRY TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MARQUETRY TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FITTED '+fitted+'/3 '+(loose?'LOOSE PIECE - FIT IT':glued?'GLUED':''))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(loose){loose=false;events.push({type:'judge',label:'SECOND LOOSE CUT CURLS AWAY - FIT FIRST'})}else if(fitted>=3)events.push({type:'judge',label:'PICTURE COMPLETE - GLUE IT'});else{loose=true;events.push({type:'judge',label:'VENEER PIECE CUT - FIT IT NOW'})}}
        else if(on===1){if(loose){loose=false;fitted++;events.push({type:'judge',label:'PIECE FITTED '+fitted+'/3'})}else events.push({type:'judge',label:'NOTHING CUT TO FIT'})}
        else if(on===2){if(fitted>=3&&!loose){glued=true;events.push({type:'judge',label:'PACKET GLUED'})}else events.push({type:'judge',label:'GLUE REFUSED - FITTED '+fitted+'/3'})}
        else if(on===3){if(glued){fitted=0;glued=false;events.push({type:'judge',label:'MARQUETRY PRESSED FLAT'});finish()}else events.push({type:'judge',label:'PRESS SHIFTS UNGLUED SEAMS - GLUE FIRST'})}
      }
      last=on};
    return st}

  function buildScrimshaw(){
    const st=modernBase('scrimshaw','Snake Scrimshaw Dot Shading','Outline the ship, prick the shading dots, ink them, wipe the surface clean.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xefebe9,{emissive:0x37474f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x37474f),-5+i*2.5,4.6,-4.2);
    const pads=["OUTLINE", "DOT", "INK", "WIPE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x37474f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let outlined=false,dots=0,inked=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SCRIMSHAW TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SCRIMSHAW TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('DOTS '+dots+'/3 '+(outlined?(inked?'INKED':'OUTLINED'):'NO OUTLINE'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){outlined=true;events.push({type:'judge',label:'SHIP OUTLINED ON BONE'})}
        else if(on===1){if(!outlined)events.push({type:'judge',label:'DOTS WITHOUT AN OUTLINE WANDER OFF'});else{dots=Math.min(3,dots+1);events.push({type:'judge',label:'SHADING DOTS PRICKED '+dots+'/3'})}}
        else if(on===2){if(dots>=2){inked=true;events.push({type:'judge',label:'INK RUBBED INTO THE PRICKS'})}else{dots=0;events.push({type:'judge',label:'INK FLOODS A BARE PLAQUE - DOTS CLEARED'})}}
        else if(on===3){if(inked){outlined=false;dots=0;inked=false;events.push({type:'judge',label:'SCRIMSHAW WIPED CLEAN, DOTS STAY DARK'});finish()}else{dots=0;events.push({type:'judge',label:'WIPING UNINKED WORK RUBS THE DOTS AWAY'})}}
      }
      last=on};
    return st}

  function buildMokume(){
    const st=modernBase('mokume','Snake Mokume Gane Billet','Stack the metal layers, weld the billet, twist the pattern, etch it open.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb87333,{emissive:0xcfd8dc,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xcfd8dc),-5+i*2.5,4.6,-4.2);
    const pads=["STACK", "WELD", "TWIST", "ETCH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xcfd8dc);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let layers=0,welded=false,twisted=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MOKUME TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MOKUME TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LAYERS '+layers+'/3 '+(welded?(twisted?'TWISTED':'WELDED'):'LOOSE'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(welded)events.push({type:'judge',label:'BILLET ALREADY WELDED'});else{layers=Math.min(3,layers+1);events.push({type:'judge',label:'METAL LAYER STACKED '+layers+'/3'})}}
        else if(on===1){if(layers>=3){welded=true;events.push({type:'judge',label:'BILLET WELDED SOLID'})}else events.push({type:'judge',label:'WELD REFUSED - LAYERS '+layers+'/3'})}
        else if(on===2){if(welded){twisted=true;events.push({type:'judge',label:'BILLET TWISTED INTO WOOD GRAIN'})}else{layers=0;events.push({type:'judge',label:'TWISTING LOOSE LAYERS DELAMINATES THE STACK'})}}
        else if(on===3){if(twisted){layers=0;welded=false;twisted=false;events.push({type:'judge',label:'MOKUME ETCHED OPEN'});finish()}else events.push({type:'judge',label:'ETCH SHOWS PLAIN STRIPES - TWIST FIRST'})}
      }
      last=on};
    return st}

  function buildGranulation(){
    const st=modernBase('granulation','Snake Granulation Gold Beads','Make the gold beads, place them one by one, fuse without solder, quench.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffd54f,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    const pads=["MAKE", "PLACE", "FUSE", "QUENCH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let made=0,placed=0,fused=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'GRANULATION TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GRANULATION TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('MADE '+made+' PLACED '+placed+'/3 '+(fused?'FUSED':'UNFUSED'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){made=Math.min(3,made+1);events.push({type:'judge',label:'GOLD BEAD ROLLED '+made})}
        else if(on===1){if(made>0&&placed<3){made--;placed++;events.push({type:'judge',label:'BEAD PLACED '+placed+'/3'})}else events.push({type:'judge',label:'PLACE REFUSED - MADE '+made+' PLACED '+placed+'/3'})}
        else if(on===2){if(placed>=3){fused=true;events.push({type:'judge',label:'BEADS FUSED WITHOUT SOLDER'})}else{placed=0;events.push({type:'judge',label:'TOO FEW BEADS MELT INTO ONE BLOB - LOST'})}}
        else if(on===3){if(fused){made=0;placed=0;fused=false;events.push({type:'judge',label:'GRANULATION QUENCHED BRIGHT'});finish()}else{placed=0;events.push({type:'judge',label:'QUENCH CRACKS UNFUSED BEADS OFF'})}}
      }
      last=on};
    return st}

  function buildFiligree(){
    const st=modernBase('filigree','Snake Filigree Wire Scrolls','Draw the wire, curl three scrolls, solder the frame, pickle bright.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffd54f,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    const pads=["DRAW", "CURL", "SOLDER", "PICKLE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let drawn=0,curled=0,soldered=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'FILIGREE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FILIGREE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('DRAWN '+drawn+' CURLED '+curled+'/3 '+(soldered?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){drawn=Math.min(3,drawn+1);events.push({type:'judge',label:'WIRE DRAWN THIN '+drawn})}
        else if(on===1){if(drawn>0&&curled<3){drawn--;curled++;events.push({type:'judge',label:'SCROLL CURLED '+curled+'/3'})}else events.push({type:'judge',label:'CURL REFUSED - DRAWN '+drawn+' DONE '+curled+'/3'})}
        else if(on===2){if(curled>=3){soldered=true;events.push({type:'judge',label:'FRAME SOLDERED'})}else{curled=0;events.push({type:'judge',label:'SOLDER FLOODS OPENWORK - SCROLLS LOST'})}}
        else if(on===3){if(soldered){drawn=0;curled=0;soldered=false;events.push({type:'judge',label:'FILIGREE PICKLED BRIGHT'});finish()}else{curled=0;events.push({type:'judge',label:'PICKLE SPRINGS UNSOLDERED SCROLLS LOOSE'})}}
      }
      last=on};
    return st}

  function buildNiello(){
    const st=modernBase('niello','Snake Niello Black Inlay','Engrave the silver, fill with niello, fire it black, scrape it flush.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb0bec5,{emissive:0xeceff1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xeceff1),-5+i*2.5,4.6,-4.2);
    const pads=["ENGRAVE", "FILL", "FIRE", "SCRAPE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xeceff1);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let engraved=0,filled=0,fired=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'NIELLO TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'NIELLO TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ENGRAVED '+engraved+' FILLED '+filled+'/3 '+(fired?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){engraved=Math.min(3,engraved+1);events.push({type:'judge',label:'GROOVE ENGRAVED '+engraved})}
        else if(on===1){if(engraved>0&&filled<3){engraved--;filled++;events.push({type:'judge',label:'GROOVE FILLED BLACK '+filled+'/3'})}else events.push({type:'judge',label:'FILL REFUSED - ENGRAVED '+engraved+' DONE '+filled+'/3'})}
        else if(on===2){if(filled>=3){fired=true;events.push({type:'judge',label:'NIELLO FIRED INTO THE CUTS'})}else{filled=0;events.push({type:'judge',label:'FIRE SEALS UNFILLED GROOVES SHUT - LOST'})}}
        else if(on===3){if(fired){engraved=0;filled=0;fired=false;events.push({type:'judge',label:'NIELLO SCRAPED FLUSH'});finish()}else{filled=0;events.push({type:'judge',label:'SCRAPE WIPES UNFIRED POWDER AWAY'})}}
      }
      last=on};
    return st}

  function buildRepousse(){
    const st=modernBase('repousse','Snake Repousse Pitch Bowl','Warm the pitch, sink the bowl, chase the rim, lift it free.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb87333,{emissive:0xffcc80,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffcc80),-5+i*2.5,4.6,-4.2);
    const pads=["WARM", "SINK", "CHASE", "LIFT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffcc80);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let warmed=0,sunk=0,chased=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'REPOUSSE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'REPOUSSE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WARMED '+warmed+' SUNK '+sunk+'/3 '+(chased?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){warmed=Math.min(3,warmed+1);events.push({type:'judge',label:'PITCH WARMED SOFT '+warmed})}
        else if(on===1){if(warmed>0&&sunk<3){warmed--;sunk++;events.push({type:'judge',label:'BOWL SUNK FROM BEHIND '+sunk+'/3'})}else events.push({type:'judge',label:'SINK REFUSED - WARM THE PITCH FIRST '+warmed+' DONE '+sunk+'/3'})}
        else if(on===2){if(sunk>=3){chased=true;events.push({type:'judge',label:'RIM CHASED FROM THE FRONT'})}else{sunk=0;events.push({type:'judge',label:'CHASE DENTS FLAT SHEET - SINK FIRST'})}}
        else if(on===3){if(chased){warmed=0;sunk=0;chased=false;events.push({type:'judge',label:'REPOUSSE LIFTED FREE'});finish()}else{sunk=0;events.push({type:'judge',label:'LIFT WARPS THE UNCHASED RIM OVAL'})}}
      }
      last=on};
    return st}

  function buildTarkashi(){
    const st=modernBase('tarkashi','Snake Tarkashi Wire Inlay','Score the wood, press brass wire in, sand it level, oil the grain.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d6e63,{emissive:0xffd54f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd54f),-5+i*2.5,4.6,-4.2);
    const pads=["SCORE", "PRESS", "SAND", "OIL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd54f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let scored=0,pressed=0,sanded=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TARKASHI TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TARKASHI TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SCORED '+scored+' PRESSED '+pressed+'/3 '+(sanded?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){scored=Math.min(3,scored+1);events.push({type:'judge',label:'CHANNEL SCORED '+scored})}
        else if(on===1){if(scored>0&&pressed<3){scored--;pressed++;events.push({type:'judge',label:'BRASS WIRE PRESSED IN '+pressed+'/3'})}else events.push({type:'judge',label:'PRESS REFUSED - SCORED '+scored+' DONE '+pressed+'/3'})}
        else if(on===2){if(pressed>=3){sanded=true;events.push({type:'judge',label:'INLAY SANDED LEVEL'})}else{pressed=0;events.push({type:'judge',label:'SAND ROUNDS LOOSE WIRE ENDS - LOST'})}}
        else if(on===3){if(sanded){scored=0;pressed=0;sanded=false;events.push({type:'judge',label:'TARKASHI OILED, GRAIN DARK'});finish()}else{pressed=0;events.push({type:'judge',label:'OIL RAISES FUZZ OVER UNSANDED INLAY'})}}
      }
      last=on};
    return st}

  function buildPietradura(){
    const st=modernBase('pietradura','Snake Pietra Dura Stone Picture','Cut the stones, fit the picture, glue the slate, polish the seams.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x5e35b1,{emissive:0xb39ddb,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xb39ddb),-5+i*2.5,4.6,-4.2);
    const pads=["CUT", "FIT", "GLUE", "POLISH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xb39ddb);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let cut=0,fitted=0,glued=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PIETRADURA TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PIETRADURA TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CUT '+cut+' FITTED '+fitted+'/3 '+(glued?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){cut=Math.min(3,cut+1);events.push({type:'judge',label:'STONE PIECE CUT '+cut})}
        else if(on===1){if(cut>0&&fitted<3){cut--;fitted++;events.push({type:'judge',label:'PIECE FITTED NO GAP '+fitted+'/3'})}else events.push({type:'judge',label:'FIT REFUSED - CUT '+cut+' DONE '+fitted+'/3'})}
        else if(on===2){if(fitted>=3){glued=true;events.push({type:'judge',label:'PICTURE GLUED TO SLATE'})}else{fitted=0;events.push({type:'judge',label:'GLUE LOCKS THE GAPS FOREVER - LOST'})}}
        else if(on===3){if(glued){cut=0;fitted=0;glued=false;events.push({type:'judge',label:'PIETRA DURA POLISHED, SEAMS GONE'});finish()}else{fitted=0;events.push({type:'judge',label:'POLISH SCATTERS UNGLUED STONES'})}}
      }
      last=on};
    return st}

  function buildScagliola(){
    const st=modernBase('scagliola','Snake Scagliola Marble Column','Mix the plaster, vein the column, hone it smooth, wax the shine.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xefebe9,{emissive:0xd7ccc8,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xd7ccc8),-5+i*2.5,4.6,-4.2);
    const pads=["MIX", "VEIN", "HONE", "WAX"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xd7ccc8);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let mixed=0,veined=0,honed=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SCAGLIOLA TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SCAGLIOLA TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('MIXED '+mixed+' VEINED '+veined+'/3 '+(honed?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){mixed=Math.min(3,mixed+1);events.push({type:'judge',label:'COLOUR BATCH MIXED '+mixed})}
        else if(on===1){if(mixed>0&&veined<3){mixed--;veined++;events.push({type:'judge',label:'VEIN MARBLED THROUGH '+veined+'/3'})}else events.push({type:'judge',label:'VEIN REFUSED - MIXED '+mixed+' DONE '+veined+'/3'})}
        else if(on===2){if(veined>=3){honed=true;events.push({type:'judge',label:'COLUMN HONED SMOOTH'})}else{veined=0;events.push({type:'judge',label:'HONE SMEARS FLAT COLOUR - VEIN THREE BATCHES'})}}
        else if(on===3){if(honed){mixed=0;veined=0;honed=false;events.push({type:'judge',label:'SCAGLIOLA WAXED TO A SHINE'});finish()}else{veined=0;events.push({type:'judge',label:'WAX SEALS GRIT INTO UNHONED PLASTER'})}}
      }
      last=on};
    return st}

  function buildGuilloche(){
    const st=modernBase('guilloche','Snake Guilloche Engine Turning','Chuck the dial, set the rosette, cut the wave, enamel over it.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb0bec5,{emissive:0x90caf9,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x90caf9),-5+i*2.5,4.6,-4.2);
    for(let i=0;i<3;i++) add(cyl(1.1-i*.25,1.1-i*.25,.35,0x90caf9),-4+i*4,4.9,-4.2);
    const pads=["CHUCK","ROSETTE","CUT","ENAMEL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x90caf9);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'GUILLOCHE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GUILLOCHE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('DIAL '+first+' PHASE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'DIAL CHUCKED TRUE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'ROSETTE PHASE SET '+second+'/3'})}else events.push({type:'judge',label:'ROSETTE REFUSED - NO DIAL CHUCKED - DIAL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WAVE CUT OVER THE LAST'})}else{second=0;events.push({type:'judge',label:'CUT DOUBLES THE WAVE - SET THREE PHASES'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'GUILLOCHE UNDER ENAMEL, ALIVE'});finish()}else{second=0;events.push({type:'judge',label:'ENAMEL DROWNS A SINGLE PASS FLAT'})}}
      }
      last=on};
    return st}

  function buildChampleve(){
    const st=modernBase('champleve','Snake Champleve Enamel Wells','Carve the wells, wash the powder, fill level, stone it back.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb87333,{emissive:0x4fc3f7,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0x4fc3f7),-5+i*2.5,4.6,-4.2);
    for(let i=0;i<4;i++) add(box(1.6,.5,1.6,[0x1565c0,0xc62828,0x2e7d32,0xffd54f][i]),-6+i*4,4.1,-4.2);
    const pads=["CARVE","WASH","FILL","STONE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4fc3f7);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CHAMPLEVE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CHAMPLEVE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WELL '+first+' COLOUR '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WELL CARVED IN COPPER '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'POWDER WASHED CLEAN '+second+'/3'})}else events.push({type:'judge',label:'WASH REFUSED - CARVE A WELL FIRST - WELL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WELL FILLED A HAIR PROUD'})}else{second=0;events.push({type:'judge',label:'UNWASHED POWDER FIRES CLOUDY - LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'CHAMPLEVE STONED LEVEL, WALLS BRIGHT'});finish()}else{second=0;events.push({type:'judge',label:'STONE GRINDS UNFIRED WALLS AWAY'})}}
      }
      last=on};
    return st}

  function buildPliqueajour(){
    const st=modernBase('pliqueajour','Snake Plique a Jour Windows','Saw the frame, back it with mica, fill the cells, free the light.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffd54f,{emissive:0xfff59d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xfff59d),-5+i*2.5,4.6,-4.2);
    for(let i=0;i<3;i++) add(box(2.2,2.2,.25,[0xef5350,0x42a5f5,0x66bb6a][i]),-4+i*4,5.2,-4.2);
    const pads=["SAW","BACK","FILL","PEEL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xfff59d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PLIQUEAJOUR TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PLIQUEAJOUR TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CELL '+first+' SHEET '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'CELL SAWN OPEN '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'MICA BACKING LAID '+second+'/3'})}else events.push({type:'judge',label:'BACK REFUSED - SAW A CELL FIRST - CELL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'CELL FILLED THIN AS GLASS'})}else{second=0;events.push({type:'judge',label:'ENAMEL FALLS THROUGH UNBACKED CELLS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PLIQUE A JOUR HOLDS THE LIGHT'});finish()}else{second=0;events.push({type:'judge',label:'PEEL TEARS UNFIRED CELLS OPEN'})}}
      }
      last=on};
    return st}

  function buildIntaglio(){
    const st=modernBase('intaglio','Snake Intaglio Seal Carving','Sketch it reversed, cut it deep, proof in wax, polish the stone.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xc62828,{emissive:0xffab91,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffab91),-5+i*2.5,4.6,-4.2);
    for(let i=0;i<3;i++) add(cyl(.9,.9,.4,0xffab91),-4+i*4,4.4,-4.2);
    const pads=["SKETCH","CUT","PROOF","POLISH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffab91);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'INTAGLIO TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'INTAGLIO TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LINE '+first+' DEPTH '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'LINE SKETCHED REVERSED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'DEPTH CUT INTO CARNELIAN '+second+'/3'})}else events.push({type:'judge',label:'CUT REFUSED - SKETCH REVERSED FIRST - LINE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WAX PROOF READS TRUE'})}else{second=0;events.push({type:'judge',label:'SHALLOW CUT PROOFS BLANK - LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'INTAGLIO POLISHED, PRINTS SHARP'});finish()}else{second=0;events.push({type:'judge',label:'POLISH ROUNDS UNPROOFED LETTERS'})}}
      }
      last=on};
    return st}

  function buildCameo(){
    const st=modernBase('cameo','Snake Cameo Layered Shell','Pick the shell, block the profile, undercut the hair, matte the ground.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf5f0e1,{emissive:0xffccbc,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffccbc),-5+i*2.5,4.6,-4.2);
    for(let i=0;i<3;i++){const o=add(cyl(1.2,1.2,.35,0x8d6e63),-4+i*4,4.6,-4.2);add(cyl(.85,.85,.4,0xf5f0e1),-4+i*4,4.9,-4.2)}
    const pads=["PICK","BLOCK","UNDERCUT","MATTE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffccbc);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CAMEO TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CAMEO TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SHELL '+first+' PASSAGE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'EVEN SHELL PICKED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'PROFILE PASSAGE BLOCKED '+second+'/3'})}else events.push({type:'judge',label:'BLOCK REFUSED - PICK A SHELL FIRST - SHELL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'HAIR UNDERCUT, FIGURE LIFTS'})}else{second=0;events.push({type:'judge',label:'THIN LAYER COLLAPSES THE FIGURE'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'CAMEO GLOWS OVER MATTE GROUND'});finish()}else{second=0;events.push({type:'judge',label:'MATTE DULLS THE UNFINISHED WHITE'})}}
      }
      last=on};
    return st}

  function buildDamascene(){
    const st=modernBase('damascene','Snake Damascene Gold On Steel','Crosshatch the steel, lay the gold wire, hammer it home, blue the ground.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0xffd54f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++) add(cyl(0.32,0.32,3.6,0xffd54f),-5+i*2.5,4.6,-4.2);
    for(let i=0;i<5;i++) add(box(2.6,.18,.3,0xffd54f),-5+i*2.5,4.2,-4.2);
    const pads=["HATCH","LAY","HAMMER","BLUE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xffd54f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'DAMASCENE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DAMASCENE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FIELD '+first+' PASSAGE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'FIELD CROSSHATCHED WITH TEETH '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'GOLD PASSAGE LAID '+second+'/3'})}else events.push({type:'judge',label:'LAY REFUSED - HATCH TEETH FIRST - FIELD '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'GOLD HAMMERED HOME, TEETH BITE'})}else{second=0;events.push({type:'judge',label:'GOLD SHEDS OFF SMOOTH STEEL'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'DAMASCENE GOLD ON BLUE STEEL'});finish()}else{second=0;events.push({type:'judge',label:'BLUE SCALES OVER LOOSE WIRE'})}}
      }
      last=on};
    return st}

  function buildIkat(){
    const st=modernBase('ikat','Snake Ikat Warp Resist Dye','Bind the warp bundles, dye the exposed thread, unbind, weave the blur true.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xe8eaf6,{emissive:0x5e35b1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<6;i++){ add(box(.45,4.6,.45,i%2?0xe8eaf6:0x5e35b1),-6.25+i*2.5,3.4,-4.2); add(box(1.1,.35,.8,0xffd54f),-6.25+i*2.5,4.6,-4.2); }
    const pads=["BIND", "DYE", "UNBIND", "WEAVE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x5e35b1);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'IKAT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'IKAT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BUNDLE '+first+' DYED '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WARP BUNDLE BOUND TIGHT '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'EXPOSED THREAD DYED '+second+'/3'})}else events.push({type:'judge',label:'DYE REFUSED - BIND A BUNDLE FIRST - BUNDLE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'BINDINGS CUT, MOTIF SHOWS'})}else{second=0;events.push({type:'judge',label:'DYE FLOODS THE UNBOUND MOTIF'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'IKAT MOTIF WOVEN TRUE'});finish()}else{second=0;events.push({type:'judge',label:'WEAVE TANGLES THE STILL BOUND WARP'})}}
      }
      last=on};
    return st}

  function buildBatik(){
    const st=modernBase('batik','Snake Batik Wax Resist Crackle','Draw the wax line, dye the cloth, crackle the wax, boil it clean.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfce4ec,{emissive:0xad1457,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ add(cyl(.5,.5,3.4,[0xad1457,0x6a1b9a,0x1565c0,0xef6c00,0x2e7d32][i]),-5+i*2.5,4.4,-4.2); add(box(1.7,.22,.5,0xfff3e0),-5+i*2.5,3.1,-4.2); }
    const pads=["WAX", "DYE", "CRACKLE", "BOIL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xad1457);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'BATIK TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BATIK TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LINE '+first+' DIP '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WAX LINE DRAWN HOT '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'CLOTH DIPPED, RESIST HOLDS '+second+'/3'})}else events.push({type:'judge',label:'DYE REFUSED - DRAW WAX FIRST - LINE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WAX CRACKLED INTO VEINS'})}else{second=0;events.push({type:'judge',label:'VEINS FLOOD THE BARE CLOTH'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BATIK BOILED CLEAN'});finish()}else{second=0;events.push({type:'judge',label:'BOIL STRIPS UNCRACKLED WAX'})}}
      }
      last=on};
    return st}

  function buildLostwax(){
    const st=modernBase('lostwax','Snake Lost Wax Bronze Casting','Model the wax, invest the mould, burn the wax out, pour the bronze.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfff8e1,{emissive:0xbf8f00,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(cyl(1.05-i*.14,1.25-i*.14,3.2,0xd7ccc8),-4.5+i*3,4.3,-4.2); add(cyl(.22,.22,1.6,0xbf8f00),-4.5+i*3,6.4,-4.2); }
    const pads=["MODEL", "INVEST", "BURNOUT", "POUR"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xbf8f00);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CASTING TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CASTING TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FIGURE '+first+' COAT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WAX FIGURE MODELLED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'CERAMIC SHELL INVESTED '+second+'/3'})}else events.push({type:'judge',label:'INVEST REFUSED - MODEL WAX FIRST - FIGURE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WAX BURNT OUT, MOULD HOLLOW'})}else{second=0;events.push({type:'judge',label:'SHELL CRACKS WITH NOTHING INSIDE'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BRONZE POURED INTO THE VOID'});finish()}else{second=0;events.push({type:'judge',label:'STEAM CRACKS THE WAX FILLED SHELL'})}}
      }
      last=on};
    return st}

  function buildPolelathe(){
    const st=modernBase('polelathe','Snake Pole Lathe Treadle Turning','Treadle the pole, cut on the forward stroke, caliper, part it off.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd7ccc8,{emissive:0x6d4c41,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(12,.45,.45,0x8d6e63),0,6.1,-4.2); for(let i=0;i<5;i++){ add(cyl(.34,.34,3.8,0xd7ccc8),-5+i*2.5,4.2,-4.2); add(box(.18,2.2,.18,0x37474f),-5+i*2.5,5.2,-4.2); }
    const pads=["TREADLE", "GOUGE", "CALIPER", "PART"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x6d4c41);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TURNING TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TURNING TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('STROKE '+first+' CUT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'TREADLE STROKE, POLE BENDS '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'GOUGE CUTS THE FORWARD STROKE '+second+'/3'})}else events.push({type:'judge',label:'GOUGE REFUSED - TREADLE FIRST - STROKE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'CALIPER READS THE DIAMETER TRUE'})}else{second=0;events.push({type:'judge',label:'RETURN STROKE TEARS THE GRAIN'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TURNED PIECE PARTED OFF'});finish()}else{second=0;events.push({type:'judge',label:'PARTING SNAPS THE UNMEASURED CLUB'})}}
      }
      last=on};
    return st}

  function buildSgraffito(){
    const st=modernBase('sgraffito','Snake Sgraffito Plaster Scratch','Lay the dark coat, cover it pale, scratch the design, seal the wall.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfff3e0,{emissive:0xc62828,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.5,4.4,.35,i%2?0xfff3e0:0xc62828),-4.5+i*3,4.2,-4.2); add(box(1.8,.28,.2,0x37474f),-4.5+i*3,3.2+i*.5,-3.9); }
    const pads=["LAY", "COVER", "SCRATCH", "SEAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xc62828);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SGRAFFITO TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SGRAFFITO TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BASE '+first+' COVER '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'DARK BASE COAT LAID '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'PALE TOPCOAT COVERS WET '+second+'/3'})}else events.push({type:'judge',label:'COVER REFUSED - LAY THE BASE FIRST - BASE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'DESIGN SCRATCHED THROUGH PALE'})}else{second=0;events.push({type:'judge',label:'SCRATCH TEARS BARE BRICK'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SGRAFFITO WALL SEALED'});finish()}else{second=0;events.push({type:'judge',label:'SEAL BURIES THE UNSCRATCHED DESIGN'})}}
      }
      last=on};
    return st}

  function buildEncaustic(){
    const st=modernBase('encaustic','Snake Encaustic Wax Fuse Painting','Melt the wax, lay the pigment, fuse the layers, scrape it back.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffe0b2,{emissive:0xef6c00,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<6;i++){ add(cyl(.78,.78,.7,[0xef6c00,0xc62828,0x1565c0,0x2e7d32,0x6a1b9a,0xffd54f][i]),-6.25+i*2.5,3.6,-4.2); add(box(.24,2.4,.24,0x8d6e63),-6.25+i*2.5,5,-4.2); }
    const pads=["MELT", "PIGMENT", "FUSE", "SCRAPE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xef6c00);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'ENCAUSTIC TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ENCAUSTIC TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('MEASURE '+first+' LAYER '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WAX MEASURE MELTED CLEAR '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'PIGMENT LAYER LAID WARM '+second+'/3'})}else events.push({type:'judge',label:'PIGMENT REFUSED - MELT WAX FIRST - MEASURE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'LAYERS FUSED INTO ONE SKIN'})}else{second=0;events.push({type:'judge',label:'HEAT BLISTERS THE THIN PANEL'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'ENCAUSTIC SCRAPED TO THE GLOW'});finish()}else{second=0;events.push({type:'judge',label:'SCRAPE TEARS UNFUSED SHEETS'})}}
      }
      last=on};
    return st}

  function buildMillefiori(){
    const st=modernBase('millefiori','Snake Millefiori Cane Bundle','Pull the cane, bundle the flowers, fuse the slice, polish the bloom.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf3e5f5,{emissive:0x6a1b9a,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<6;i++){ add(cyl(.62,.62,3.6,[0xc62828,0xffd54f,0x1565c0,0x2e7d32,0xef6c00,0xf5f5f5][i]),-6.25+i*2.5,4.2,-4.2); add(cyl(.3,.3,.5,0xffffff),-6.25+i*2.5,6.2,-4.2); }
    const pads=["PULL", "BUNDLE", "FUSE", "POLISH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x6a1b9a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MILLEFIORI TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MILLEFIORI TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CANE '+first+' FLOWER '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'CANE PULLED THIN AND TRUE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'FLOWER CANE BUNDLED '+second+'/3'})}else events.push({type:'judge',label:'BUNDLE REFUSED - PULL A CANE FIRST - CANE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SLICES FUSED INTO ONE BLOOM'})}else{second=0;events.push({type:'judge',label:'BUNDLE SHATTERS UNFUSED'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'MILLEFIORI POLISHED BRIGHT'});finish()}else{second=0;events.push({type:'judge',label:'POLISH GRINDS LOOSE FLOWERS'})}}
      }
      last=on};
    return st}

  function buildLampwork(){
    const st=modernBase('lampwork','Snake Lampwork Bead Flame','Wind the bead, dot the colour, rake the dots, anneal it slow.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xe0f7fa,{emissive:0x00838f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ add(cyl(.16,.16,4.4,0x90a4ae),-5+i*2.5,4.4,-4.2); add(cyl(.72,.72,1.1,[0x00838f,0xc62828,0xffd54f,0x6a1b9a,0x2e7d32][i]),-5+i*2.5,5.4,-4.2); } add(cyl(.5,1.1,2.2,0xff7043),0,3,-4.2);
    const pads=["WIND", "DOT", "RAKE", "ANNEAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x00838f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'LAMPWORK TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'LAMPWORK TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WRAP '+first+' DOT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'GLASS WOUND ROUND THE MANDREL '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'COLOUR DOT MELTED IN '+second+'/3'})}else events.push({type:'judge',label:'DOT REFUSED - WIND A BEAD FIRST - WRAP '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'DOTS RAKED INTO FEATHERS'})}else{second=0;events.push({type:'judge',label:'RAKE TEARS BARE GLASS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BEAD ANNEALED, NO CRACK'});finish()}else{second=0;events.push({type:'judge',label:'COLD BEAD CRACKS ON THE MANDREL'})}}
      }
      last=on};
    return st}

  function buildHedgelaying(){
    const st=modernBase('hedgelaying','Snake Hedgelaying Pleach','Cut the pleach, lay the stem, stake the line, bind the top.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xdcedc8,{emissive:0x33691e,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<6;i++){ const s=add(box(.4,4.6,.4,0x558b2f),-6.25+i*2.5,4,-4.2); s.rotation.z=.5; add(cyl(.55,.7,1.2,0x33691e),-6.25+i*2.5,2.6,-4.2); } add(box(13,.35,.35,0x8d6e63),0,5.6,-4.2);
    const pads=["PLEACH", "LAY", "STAKE", "BIND"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x33691e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'HEDGELAYING TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HEDGELAYING TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CUT '+first+' STEM '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'PLEACH CUT, HINGE ALIVE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'STEM LAID ALONG THE LINE '+second+'/3'})}else events.push({type:'judge',label:'LAY REFUSED - CUT A PLEACH FIRST - CUT '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'STAKES DRIVEN, HEDGE STANDS'})}else{second=0;events.push({type:'judge',label:'STAKE SPLITS UNLAID STEMS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TOP BOUND WITH HAZEL'});finish()}else{second=0;events.push({type:'judge',label:'BINDING SNAPS LOOSE PLEACHES'})}}
      }
      last=on};
    return st}

  function buildCoppice(){
    const st=modernBase('coppice','Snake Coppice Stool Rotation','Cut the coupe, stack the rods, fence the stool, let it shoot.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xefebe9,{emissive:0x4e342e,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ add(cyl(1,1.2,.8,0x6d4c41),-5+i*2.5,2.8,-4.2); for(let j=0;j<3;j++){ const s=add(cyl(.14,.14,3.2,0x7cb342),-5.5+i*2.5+j*.5,4.6,-4.2); s.rotation.z=(j-1)*.22; } }
    const pads=["CUT", "STACK", "FENCE", "SHOOT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4e342e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'COPPICE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'COPPICE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ROD '+first+' STACK '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'ROD CUT AT THE STOOL '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'RODS STACKED IN THE COUPE '+second+'/3'})}else events.push({type:'judge',label:'STACK REFUSED - CUT RODS FIRST - ROD '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'DEER FENCE ROUND THE STOOL'})}else{second=0;events.push({type:'judge',label:'FENCE SHADES UNCUT STOOLS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'NEW SHOOTS, ROTATION TURNS'});finish()}else{second=0;events.push({type:'judge',label:'DEER BROWSE THE UNFENCED SHOOTS'})}}
      }
      last=on};
    return st}

  function buildBasketry(){
    const st=modernBase('basketry','Snake Wicker Basketry Weave','Soak the willow, stake the base, weave the sides, border the rim.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfff3e0,{emissive:0x8d6e63,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(cyl(1.5-i*.18,1.1-i*.14,1.5,0xd7a86e),-4.5+i*3,3.4,-4.2); add(cyl(1.55-i*.18,1.55-i*.18,.3,0x8d6e63),-4.5+i*3,4.2,-4.2); } for(let i=0;i<6;i++) add(cyl(.12,.12,3.4,0xa1887f),-6.25+i*2.5,5.4,-4.2);
    const pads=["SOAK", "STAKE", "WEAVE", "BORDER"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x8d6e63);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'BASKETRY TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BASKETRY TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ROD '+first+' STAKE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WILLOW SOAKED PLIANT '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'BASE STAKE SET UPRIGHT '+second+'/3'})}else events.push({type:'judge',label:'STAKE REFUSED - SOAK WILLOW FIRST - ROD '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SIDES WOVEN IN AND OUT'})}else{second=0;events.push({type:'judge',label:'WEAVE SNAPS DRY STAKES'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'RIM BORDERED, BASKET TRUE'});finish()}else{second=0;events.push({type:'judge',label:'BORDER UNRAVELS LOOSE WEAVE'})}}
      }
      last=on};
    return st}

  function buildPatedeverre(){
    const st=modernBase('patedeverre','Snake Pate De Verre Kiln','Grind the frit, pack the mould, fire it low, devest the cast.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xede7f6,{emissive:0x4527a0,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ add(box(1.8,2.2,1.8,0xd7ccc8),-5+i*2.5,3.6,-4.2); add(cyl(.65,.85,.7,[0x7e57c2,0x26a69a,0xffca28,0xef5350,0x42a5f5][i]),-5+i*2.5,5,-4.2); } add(box(12,.4,2.4,0x37474f),0,2.3,-4.2);
    const pads=["GRIND", "PACK", "FIRE", "DEVEST"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4527a0);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PATEDEVERRE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PATEDEVERRE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FRIT '+first+' LAYER '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'FRIT GROUND TO SUGAR '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'MOULD PACKED WITH FRIT '+second+'/3'})}else events.push({type:'judge',label:'PACK REFUSED - GRIND FRIT FIRST - FRIT '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'KILN FIRED LOW AND SLOW'})}else{second=0;events.push({type:'judge',label:'FIRING SLUMPS EMPTY MOULDS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'CAST DEVESTED, SUGAR GLOW'});finish()}else{second=0;events.push({type:'judge',label:'DEVESTING CRUMBLES UNFIRED FRIT'})}}
      }
      last=on};
    return st}

  function buildBrickmould(){
    const st=modernBase('brickmould','Snake Brick Mould Clamp','Temper the clay, strike the mould, hack the greens, fire the clamp.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfbe9e7,{emissive:0xb71c1c,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ add(box(2,1,1.2,0xb71c1c),-5+i*2.5,3.4,-4.2); add(box(2,1,1.2,0xd84315),-5+i*2.5,4.6,-4.2); } add(box(12,.4,2.4,0x6d4c41),0,2.6,-4.2);
    const pads=["TEMPER", "STRIKE", "HACK", "FIRE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xb71c1c);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'BRICKMOULD TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BRICKMOULD TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CLAY '+first+' BRICK '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'CLAY TEMPERED, LEAVES THE HAND CLEAN '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'BRICK STRUCK AND LEVELLED '+second+'/3'})}else events.push({type:'judge',label:'STRIKE REFUSED - TEMPER CLAY FIRST - CLAY '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'GREENS HACKED TO DRY'})}else{second=0;events.push({type:'judge',label:'HACKING SLUMPS SOFT GREENS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'CLAMP FIRED, BRICKS RING TRUE'});finish()}else{second=0;events.push({type:'judge',label:'FIRING BURSTS WET GREENS'})}}
      }
      last=on};
    return st}

  function buildCorkstrip(){
    const st=modernBase('corkstrip','Snake Cork Oak Strip','Score the bark, peel the plank, stack it flat, let the tree heal.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xefebe9,{emissive:0x6d4c41,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(cyl(.9,1.1,4.6,0x8d6e63),-4.5+i*3,4.4,-4.2); add(cyl(.95,.95,1.4,0xd7ccc8),-4.5+i*3,3.2,-4.2); } add(box(11,.5,2.2,0xa1887f),0,2.4,-4.2);
    const pads=["SCORE", "PEEL", "STACK", "HEAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x6d4c41);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CORKSTRIP TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CORKSTRIP TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LINE '+first+' PLANK '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'GUIDE LINE SCORED ROUND THE TRUNK '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'CORK PLANK PEELED IN ONE SHEET '+second+'/3'})}else events.push({type:'judge',label:'PEEL REFUSED - SCORE THE BARK FIRST - LINE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'PLANKS STACKED FLAT TO SEASON'})}else{second=0;events.push({type:'judge',label:'STACKING CURLS THIN PLANKS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TRUNK HEALING, CORK SEASONED'});finish()}else{second=0;events.push({type:'judge',label:'HEALING TEARS THE CAMBIUM'})}}
      }
      last=on};
    return st}

  function buildFeltroll(){
    const st=modernBase('feltroll','Snake Wet Felt Roll','Lay the batt, wet it down, roll it tight, full it hard.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfce4ec,{emissive:0xad1457,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ add(cyl(1,1,.7,[0xf8bbd0,0xce93d8,0x90caf9,0xa5d6a7,0xffe082][i]),-5+i*2.5,3.6,-4.2); add(cyl(.5,.5,1.6,0x6d4c41),-5+i*2.5,4.8,-4.2); } add(box(12,.4,2.6,0x8d6e63),0,2.9,-4.2);
    const pads=["LAY", "WET", "ROLL", "FULL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xad1457);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'FELTROLL TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FELTROLL TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BATT '+first+' LAYER '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WOOL BATT LAID CROSSWISE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'BATT WET WITH SOAPY WATER '+second+'/3'})}else events.push({type:'judge',label:'WET REFUSED - LAY A BATT FIRST - BATT '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'ROLL TIGHT, FIBRES LOCKING'})}else{second=0;events.push({type:'judge',label:'ROLLING SCATTERS DRY FIBRES'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'FELT FULLED FIRM AND WARM'});finish()}else{second=0;events.push({type:'judge',label:'FULLING TEARS THE LOOSE SHEET'})}}
      }
      last=on};
    return st}

  function buildGoldpan(){
    const st=modernBase('goldpan','Snake Gold Pan Swirl','Dig the gravel, wash the heavies, swirl it down, pick the colour.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfff8e1,{emissive:0xf9a825,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(cyl(1.5,1.1,.6,0x37474f),-4.5+i*3,3.4,-4.2); add(cyl(.8,.8,.35,0xffd54f),-4.5+i*3,3.85,-4.2); } add(box(12,.5,3,0x1565c0),0,2.6,-4.2);
    const pads=["DIG", "WASH", "SWIRL", "PICK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xf9a825);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'GOLDPAN TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GOLDPAN TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('PAN '+first+' HEAVY '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'GRAVEL DUG BEHIND THE BOULDER '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'CLAY AND PEBBLES WASHED OUT '+second+'/3'})}else events.push({type:'judge',label:'WASH REFUSED - DIG A PAN FIRST - PAN '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'BLACK SAND CRESCENT SETTLES'})}else{second=0;events.push({type:'judge',label:'SWIRL THROWS HEAVIES OVER THE LIP'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'GOLD COLOUR PICKED CLEAN'});finish()}else{second=0;events.push({type:'judge',label:'PICKING LOSES COLOUR IN THE SAND'})}}
      }
      last=on};
    return st}

  function buildMapletap(){
    const st=modernBase('mapletap','Snake Maple Sap Tap','Tap the maple, hang the bucket, boil it down, filter the syrup.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfff3e0,{emissive:0xe65100,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(cyl(.55,.75,4.8,0x6d4c41),-4.5+i*3,4.6,-4.2); add(cyl(.7,.55,1,0x90a4ae),-4.2+i*3,3.4,-3.4); } add(box(7,1,3,0x37474f),0,2.8,-4.2);
    const pads=["TAP", "HANG", "BOIL", "FILTER"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xe65100);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MAPLETAP TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MAPLETAP TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SPILE '+first+' BUCKET '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'SPILE SET ON THE SUNNY SIDE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'BUCKET HUNG, SAP DRIPPING '+second+'/3'})}else events.push({type:'judge',label:'HANG REFUSED - TAP A MAPLE FIRST - SPILE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SAP BOILING DOWN AMBER'})}else{second=0;events.push({type:'judge',label:'BOILING SCORCHES A THIN PAN'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SYRUP FILTERED HOT AND CLEAR'});finish()}else{second=0;events.push({type:'judge',label:'FILTERING BOTTLES SWEET WATER'})}}
      }
      last=on};
    return st}

  function buildSoapcure(){
    const st=modernBase('soapcure','Snake Cold Process Soap','Melt the oils, trace the batter, mould the loaf, cure it slow.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xe8f5e9,{emissive:0x2e7d32,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ add(box(1.7,1.1,1.1,[0xa5d6a7,0xfff59d,0xf8bbd0,0xb39ddb,0x90caf9][i]),-5+i*2.5,3.6,-4.2); add(box(1.7,.35,1.1,0xf5f5f5),-5+i*2.5,4.35,-4.2); } add(box(12,.4,2.4,0x8d6e63),0,2.9,-4.2);
    const pads=["MELT", "TRACE", "MOULD", "CURE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2e7d32);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SOAPCURE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SOAPCURE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('OIL '+first+' TRACE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'OILS MELTED CLEAR AND WARM '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'BATTER TRACES LIKE CUSTARD '+second+'/3'})}else events.push({type:'judge',label:'TRACE REFUSED - MELT OILS FIRST - OIL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'LOAF POURED INTO THE MOULD'})}else{second=0;events.push({type:'judge',label:'MOULDING SEPARATES THIN BATTER'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BARS CURED MILD AND HARD'});finish()}else{second=0;events.push({type:'judge',label:'RAW SOAP BITES WITH LYE'})}}
      }
      last=on};
    return st}

  function buildIndigovat(){
    const st=modernBase('indigovat','Snake Indigo Vat Dip','Scour the cloth, dip it green, let air turn it blue, rinse it clear.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xe8eaf6,{emissive:0x283593,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(cyl(1.3,1.1,1.6,0x37474f),-4.5+i*3,3.4,-4.2); add(cyl(1.15,1.15,.3,0x1a237e),-4.5+i*3,4.3,-4.2); add(box(1.4,1.8,.2,[0x9fa8da,0x5c6bc0,0x3949ab,0x1a237e][i]),-4.5+i*3,5.6,-4.2); } add(box(12,.4,.5,0x6d4c41),0,6.6,-4.2);
    const pads=["SCOUR", "DIP", "OXIDISE", "RINSE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x283593);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'INDIGOVAT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'INDIGOVAT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CLOTH '+first+' DIP '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'CLOTH SCOURED, GREASE GONE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'CLOTH DIPPED GREEN FROM THE VAT '+second+'/3'})}else events.push({type:'judge',label:'DIP REFUSED - SCOUR CLOTH FIRST - CLOTH '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'AIR TURNS GREEN TO INDIGO BLUE'})}else{second=0;events.push({type:'judge',label:'OXIDISING BARE CLOTH STAYS PALE'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BLUE FAST, RINSE RUNS CLEAR'});finish()}else{second=0;events.push({type:'judge',label:'RINSING GREEN WASHES COLOUR OUT'})}}
      }
      last=on};
    return st}

  function buildBobbinlace(){
    const st=modernBase('bobbinlace','Snake Bobbin Lace Pillow','Prick the pattern, cross the pairs, twist them back, pin the picots.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf3e5f5,{emissive:0x6a1b9a,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<6;i++){ add(cyl(.32,.32,2.2,0xd7a86e),-5.5+i*2.2,3.6,-4.2); add(cyl(.5,.5,.5,[0xba68c8,0xf48fb1,0x90caf9,0xa5d6a7,0xffe082,0xffab91][i]),-5.5+i*2.2,4.9,-4.2); } add(box(12,.5,3.4,0x4a148c),0,2.7,-4.2);
    const pads=["PRICK", "CROSS", "TWIST", "PIN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x6a1b9a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'BOBBINLACE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BOBBINLACE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CARD '+first+' PAIR '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'PATTERN CARD PRICKED TRUE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'BOBBIN PAIRS CROSSED OVER '+second+'/3'})}else events.push({type:'judge',label:'CROSS REFUSED - PRICK A CARD FIRST - CARD '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'PAIRS TWISTED, MESH HOLDS'})}else{second=0;events.push({type:'judge',label:'TWISTING LOOSE PAIRS TANGLES THREAD'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PICOT EDGE PINNED AND LACE LIFTS'});finish()}else{second=0;events.push({type:'judge',label:'PINNING LOOSE MESH TEARS HOLES'})}}
      }
      last=on};
    return st}

  function buildBirchtar(){
    const st=modernBase('birchtar','Snake Birch Tar Still','Peel the bark, pack the retort, fire it slow, draw the black tar.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xefebe9,{emissive:0x3e2723,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(cyl(.9,1.1,3.2,0xf5f5f5),-4.5+i*3,4,-4.2); add(box(.5,3.2,.3,0x263238),-4.5+i*3,4,-3.2); } add(cyl(1.8,2.2,2,0x212121),5.5,3.4,-4.2); add(box(12,.4,2.4,0x6d4c41),0,2.4,-4.2);
    const pads=["PEEL", "PACK", "FIRE", "DRAW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3e2723);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'BIRCHTAR TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BIRCHTAR TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BARK '+first+' RETORT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'BARK SHEET PEELED CLEAN '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'RETORT PACKED AIRTIGHT '+second+'/3'})}else events.push({type:'judge',label:'PACK REFUSED - PEEL BARK FIRST - BARK '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SLOW FIRE SWEATS THE BARK'})}else{second=0;events.push({type:'judge',label:'FIRING LOOSE BARK MAKES ASH'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BLACK TAR DRAWN THICK'});finish()}else{second=0;events.push({type:'judge',label:'DRAWING EARLY SPILLS SOUR WATER'})}}
      }
      last=on};
    return st}

  function buildRushseat(){
    const st=modernBase('rushseat','Snake Rush Seat Weave','Soak the rushes, twist them tight, weave the seat, beat it level.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf1f8e9,{emissive:0x558b2f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ add(box(2,1.6,2.6,[0xaed581,0x9ccc65,0x8bc34a,0x7cb342,0x689f38][i]),-5+i*2.5,3.6,-4.2); } add(box(12,.5,.6,0x6d4c41),0,4.7,-5.4); add(box(12,.5,.6,0x6d4c41),0,4.7,-3); add(box(.6,.5,3,0x6d4c41),-5.7,4.7,-4.2); add(box(.6,.5,3,0x6d4c41),5.7,4.7,-4.2);
    const pads=["SOAK", "TWIST", "WEAVE", "BEAT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x558b2f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'RUSHSEAT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'RUSHSEAT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('RUSH '+first+' STRAND '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'RUSH BUNDLE SOAKED SUPPLE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'STRAND TWISTED TIGHT '+second+'/3'})}else events.push({type:'judge',label:'TWIST REFUSED - SOAK RUSH FIRST - RUSH '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'STRANDS WOVEN ROUND THE RAILS'})}else{second=0;events.push({type:'judge',label:'WEAVING SHORT STRANDS GAPS CORNERS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SEAT BEATEN LEVEL AND FIRM'});finish()}else{second=0;events.push({type:'judge',label:'BEATING OPEN WEAVE SPLITS RUSH'})}}
      }
      last=on};
    return st}

  function buildScythepeen(){
    const st=modernBase('scythepeen','Snake Scythe Peening Anvil','Wet the blade, peen the edge thin, hone it keen, mow the swath.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xeceff1,{emissive:0x546e7a,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<3;i++){ add(box(4.6,.35,1,0xb0bec5),-4+i*4,4.6,-4.2); add(box(.4,2.6,.4,0x6d4c41),-5.6+i*4,3.2,-4.2); } add(cyl(.7,.9,1.8,0x37474f),0,3.2,-4.2); add(box(12,.4,2.4,0x8d6e63),0,2.4,-4.2);
    const pads=["WET", "PEEN", "HONE", "MOW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x546e7a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SCYTHEPEEN TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SCYTHEPEEN TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BLADE '+first+' EDGE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'BLADE SECTION WETTED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'EDGE PEENED THIN AND EVEN '+second+'/3'})}else events.push({type:'judge',label:'PEEN REFUSED - WET THE BLADE FIRST - BLADE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WIRE EDGE HONED AWAY'})}else{second=0;events.push({type:'judge',label:'HONING BLUNT STEEL ONLY SHINES IT'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SWATH MOWN CLEAN AND FLAT'});finish()}else{second=0;events.push({type:'judge',label:'MOWING DULL TEARS THE GRASS'})}}
      }
      last=on};
    return st}

  function buildHornbook(){
    const st=modernBase('hornbook','Snake Hornbook Primer Press','Print the alphabet, paste it on oak, cover it with horn, tack it fast.');
    add(box(17,0.3,17,0x232b1c),0,0.15,0);
    const hero=add(box(11,2.6,5,0xfff8e1,{emissive:0x8d6e63,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xf5f0e1),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0xd7a86e),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x6d4c41),0,2.3,-4.2);
    const pads=["PRINT", "PASTE", "HORN", "TACK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x8d6e63);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'HORNBOOK TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HORNBOOK TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SHEET '+first+' BOARD '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'ALPHABET SHEET PRINTED SHARP '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'SHEET PASTED FLAT ON OAK '+second+'/3'})}else events.push({type:'judge',label:'PASTE REFUSED - PRINT A SHEET FIRST - SHEET '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'HORN COVER LAID CLEAR'})}else{second=0;events.push({type:'judge',label:'HORN OVER LOOSE SHEET WRINKLES LETTERS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PRIMER TACKED, READY FOR SCHOOL'});finish()}else{second=0;events.push({type:'judge',label:'TACKING BARE PAPER SPLITS IT'})}}
      }
      last=on};
    return st}

  function buildWaxtablet(){
    const st=modernBase('waxtablet','Snake Wax Tablet Stylus','Smooth the wax, scratch the note, read it back, erase it flat.');
    add(box(17,0.3,17,0x2b2118),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf2c14e,{emissive:0x5d4037,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xf2c14e),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x8d6e63),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x5d4037),0,2.3,-4.2);
    const pads=["SMOOTH", "WRITE", "READ", "ERASE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x8d6e63);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'WAXTABLET TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WAXTABLET TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('TABLET '+first+' WAX '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'TABLET SMOOTHED LEVEL '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'NOTE SCRATCHED IN WAX '+second+'/3'})}else events.push({type:'judge',label:'SMOOTH REFUSED - SMOOTH A TABLET FIRST - TABLET '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WAX READ BACK CLEAR'})}else{second=0;events.push({type:'judge',label:'READING BLANK WAX FINDS NOTHING'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TABLET ERASED, READY AGAIN'});finish()}else{second=0;events.push({type:'judge',label:'ERASING UNREAD WAX LOSES THE NOTE'})}}
      }
      last=on};
    return st}

  function buildSprangframe(){
    const st=modernBase('sprangframe','Snake Sprang Frame Twist','Warp the frame, interlink the threads, work to the middle, lock the shed.');
    add(box(17,0.3,17,0x1c2b1a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xa5d6a7,{emissive:0x558b2f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xa5d6a7),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x33691e),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x558b2f),0,2.3,-4.2);
    const pads=["WARP", "LINK", "MIDDLE", "LOCK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x33691e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SPRANG TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SPRANG TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FRAME '+first+' WARP '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'FRAME WARPED TAUT '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'ROW INTERLINKED '+second+'/3'})}else events.push({type:'judge',label:'LINK REFUSED - WARP A FRAME FIRST - FRAME '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'MIDDLE REACHED, BOTH ENDS MEET'})}else{second=0;events.push({type:'judge',label:'MIDDLE TOO SOON, LOOPS LADDER LOOSE'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SHED LOCKED, BAND STRETCHES'});finish()}else{second=0;events.push({type:'judge',label:'LOCKING AN OPEN SHED TANGLES IT'})}}
      }
      last=on};
    return st}

  function buildNalbinding(){
    const st=modernBase('nalbinding','Snake Nalbinding Needle Loop','Thread the needle, loop the thumb, join the yarn, felt the seam.');
    add(box(17,0.3,17,0x2b1a2e),0,0.15,0);
    const hero=add(box(11,2.6,5,0xce93d8,{emissive:0x8e24aa,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xce93d8),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x6a1b9a),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x8e24aa),0,2.3,-4.2);
    const pads=["THREAD", "LOOP", "JOIN", "FELT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x6a1b9a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'NALBINDING TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'NALBINDING TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('NEEDLE '+first+' LOOP '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'NEEDLE THREADED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'THUMB LOOP WORKED '+second+'/3'})}else events.push({type:'judge',label:'LOOP REFUSED - THREAD A NEEDLE FIRST - NEEDLE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'NEW LENGTH JOINED CLEAN'})}else{second=0;events.push({type:'judge',label:'JOINING WITH NO LOOP KNOTS YARN'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SEAM FELTED, MITTEN DONE'});finish()}else{second=0;events.push({type:'judge',label:'FELTING AN OPEN SEAM MATS ENDS'})}}
      }
      last=on};
    return st}

  function buildTabletweave(){
    const st=modernBase('tabletweave','Snake Tablet Weave Cards','Thread the cards, turn them forward, beat the weft, reverse the twist.');
    add(box(17,0.3,17,0x14202b),0,0.15,0);
    const hero=add(box(11,2.6,5,0x81d4fa,{emissive:0x0288d1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0x81d4fa),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x01579b),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x0288d1),0,2.3,-4.2);
    const pads=["THREAD", "TURN", "BEAT", "REVERSE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x01579b);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TABLETWEAVE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TABLETWEAVE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('PACK '+first+' SHED '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'CARDS THREADED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'PACK TURNED, SHED OPEN '+second+'/3'})}else events.push({type:'judge',label:'TURN REFUSED - THREAD A PACK FIRST - PACK '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WEFT BEATEN HOME'})}else{second=0;events.push({type:'judge',label:'BEATING A CLOSED SHED PACKS CROOKED'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TWIST REVERSED, PATTERN TURNS'});finish()}else{second=0;events.push({type:'judge',label:'TURNING ONE WAY ROPES THE WARP'})}}
      }
      last=on};
    return st}

  function buildDropspindle(){
    const st=modernBase('dropspindle','Snake Drop Spindle Spin','Draft the fibres, flick the whorl, wind the cop, ply it back.');
    add(box(17,0.3,17,0x2e2414),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffd54f,{emissive:0x6d4c41,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xffd54f),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0xff8f00),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x6d4c41),0,2.3,-4.2);
    const pads=["DRAFT", "FLICK", "WIND", "PLY"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xff8f00);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'DROPSPINDLE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DROPSPINDLE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('TUFT '+first+' COP '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'TUFT DRAFTED FINE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'WHORL FLICKED, SINGLE SPUN '+second+'/3'})}else events.push({type:'judge',label:'FLICK REFUSED - DRAFT A TUFT FIRST - TUFT '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'COP WOUND ON THE SHAFT'})}else{second=0;events.push({type:'judge',label:'WINDING UNSPUN FLUFF WRAPS A CLOUD'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PLIED BACK, YARN BALANCED'});finish()}else{second=0;events.push({type:'judge',label:'PLYING THE SPIN WAY UNMAKES YARN'})}}
      }
      last=on};
    return st}

  function buildPlysplit(){
    const st=modernBase('plysplit','Snake Ply Split Braid','Twist the cords, split the ply, pass it through, snug the braid.');
    add(box(17,0.3,17,0x26160f),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffab91,{emissive:0xd84315,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xffab91),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0xbf360c),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0xd84315),0,2.3,-4.2);
    const pads=["TWIST", "SPLIT", "PASS", "SNUG"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xbf360c);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PLYSPLIT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PLYSPLIT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CORD '+first+' PLY '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'CORD TWISTED HARD '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'PLY SPLIT OPEN '+second+'/3'})}else events.push({type:'judge',label:'SPLIT REFUSED - TWIST A CORD FIRST - CORD '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'CORD PASSED THROUGH THE PLY'})}else{second=0;events.push({type:'judge',label:'PASSING AN UNSPLIT CORD SHOVES IT'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BRAID SNUGGED, GIRTH DONE'});finish()}else{second=0;events.push({type:'judge',label:'SNUGGLING LOOSE LOCKS SLACK IN'})}}
      }
      last=on};
    return st}

function buildIntarsia(){
    const st=modernBase('intarsia','Snake Intarsia Wood Inlay','Saw the veneer, dry-fit the picture, glue it down, scrape it flush.');
    add(box(17,0.3,17,0x241a10),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd7a86e,{emissive:0x8d6e63,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xd7a86e),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x5d4037),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x6d4c41),0,2.3,-4.2);
    const pads=["SAW", "FIT", "GLUE", "SCRAPE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x5d4037);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'INTARSIA TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'INTARSIA TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('VENEER '+first+' FIT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'VENEER PIECE SAWN TRUE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'PIECE DRY-FITTED EDGE TO EDGE '+second+'/3'})}else events.push({type:'judge',label:'SAW REFUSED - SAW A PIECE FIRST - VENEER '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'GLUE DOWN, PICTURE SET'})}else{second=0;events.push({type:'judge',label:'GLUE DOWN TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SCRAPED FLUSH, PICTURE READS'});finish()}else{second=0;events.push({type:'judge',label:'SCRAPING WET GLUE TEARS GRAIN'})}}
      }
      last=on};
    return st}

  function buildMicromosaic(){
    const st=modernBase('micromosaic','Snake Micromosaic Tesserae Tray','Pull the enamel cane, nip the tesserae, set the picture, polish the tray.');
    add(box(17,0.3,17,0x141c26),0,0.15,0);
    const hero=add(box(11,2.6,5,0x90caf9,{emissive:0x1565c0,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0x90caf9),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x0d47a1),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x0288d1),0,2.3,-4.2);
    const pads=["PULL", "NIP", "SET", "POLISH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x0d47a1);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MICROMOSAIC TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MICROMOSAIC TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CANE '+first+' TESSERA '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'ENAMEL CANE PULLED FINE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'TESSERA NIPPED TO SIZE '+second+'/3'})}else events.push({type:'judge',label:'NIP REFUSED - PULL A CANE FIRST - CANE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'ROW SET IN MASTIC'})}else{second=0;events.push({type:'judge',label:'ROW SET IN MASTIC TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'POLISHED, PICTURE SHINES'});finish()}else{second=0;events.push({type:'judge',label:'POLISHING LOOSE SCATTERS TESSERAE'})}}
      }
      last=on};
    return st}

  function buildTapacloth(){
    const st=modernBase('tapacloth','Snake Tapa Cloth Beating','Strip the bark, soak it soft, beat it wide, paint the pattern.');
    add(box(17,0.3,17,0x1e2414),0,0.15,0);
    const hero=add(box(11,2.6,5,0xc5e1a5,{emissive:0x558b2f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xc5e1a5),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x33691e),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x689f38),0,2.3,-4.2);
    const pads=["STRIP", "SOAK", "BEAT", "PAINT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x33691e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TAPACLOTH TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TAPACLOTH TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BARK '+first+' SOAK '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'BARK LENGTH STRIPPED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'STRIP SOAKED SOFT '+second+'/3'})}else events.push({type:'judge',label:'SOAK REFUSED - STRIP BARK FIRST - BARK '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SHEET BEATEN WIDE'})}else{second=0;events.push({type:'judge',label:'SHEET BEATEN WIDE TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PATTERN PAINTED, CLOTH DONE'});finish()}else{second=0;events.push({type:'judge',label:'PAINTING THIN BLEEDS THROUGH'})}}
      }
      last=on};
    return st}

  function buildKatazome(){
    const st=modernBase('katazome','Snake Katazome Stencil Paste','Carve the stencil, spread the paste, dye the cloth, rinse the resist away.');
    add(box(17,0.3,17,0x101c2e),0,0.15,0);
    const hero=add(box(11,2.6,5,0x81d4fa,{emissive:0x0277bd,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0x81d4fa),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x01579b),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x039be5),0,2.3,-4.2);
    const pads=["CARVE", "PASTE", "DYE", "RINSE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x01579b);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'KATAZOME TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KATAZOME TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('STENCIL '+first+' PASTE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'STENCIL REPEAT CARVED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'PASTE MOTIF SPREAD '+second+'/3'})}else events.push({type:'judge',label:'PASTE REFUSED - CARVE A STENCIL FIRST - STENCIL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'CLOTH DYED AROUND PASTE'})}else{second=0;events.push({type:'judge',label:'CLOTH DYED AROUND PASTE TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'RINSED, PALE MOTIF SHOWS'});finish()}else{second=0;events.push({type:'judge',label:'RINSING UNSET WASHES COLOUR OUT'})}}
      }
      last=on};
    return st}

  function buildFuroshiki(){
    const st=modernBase('furoshiki','Snake Furoshiki Wrap Knot','Lay the cloth, fold the corners, knot it square, tuck the ends.');
    add(box(17,0.3,17,0x2a1420),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf48fb1,{emissive:0xad1457,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xf48fb1),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x880e4f),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0xc2185b),0,2.3,-4.2);
    const pads=["LAY", "FOLD", "KNOT", "TUCK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x880e4f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'FUROSHIKI TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FUROSHIKI TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('PARCEL '+first+' FOLD '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'PARCEL CENTRED ON CLOTH '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'CORNER FOLDED OVER '+second+'/3'})}else events.push({type:'judge',label:'FOLD REFUSED - LAY A PARCEL FIRST - PARCEL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SQUARE KNOT TIED FLAT'})}else{second=0;events.push({type:'judge',label:'SQUARE KNOT TIED FLAT TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'ENDS TUCKED, PARCEL CARRIES'});finish()}else{second=0;events.push({type:'judge',label:'TUCKING LOOSE UNDOES THE KNOT'})}}
      }
      last=on};
    return st}

  function buildKogin(){
    const st=modernBase('kogin','Snake Kogin Counted Stitch','Count the warp threads, stitch the diamond, turn the row, block it square.');
    add(box(17,0.3,17,0x12182e),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb3e5fc,{emissive:0x283593,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xb3e5fc),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x1a237e),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x3949ab),0,2.3,-4.2);
    const pads=["COUNT", "STITCH", "TURN", "BLOCK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x1a237e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'KOGIN TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KOGIN TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WARP '+first+' DIAMOND '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WARP GROUP COUNTED ODD '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'DIAMOND STITCHED TRUE '+second+'/3'})}else events.push({type:'judge',label:'STITCH REFUSED - COUNT WARP FIRST - WARP '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'ROW TURNED AT EDGE'})}else{second=0;events.push({type:'judge',label:'ROW TURNED AT EDGE TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BLOCKED SQUARE, SNOWFLAKE SHOWS'});finish()}else{second=0;events.push({type:'judge',label:'BLOCKING CROOKED SETS SKEW IN'})}}
      }
      last=on};
    return st}

  function buildKumiko(){
    const st=modernBase('kumiko','Snake Kumiko Lattice Joinery','Mark the strips, chisel the notches, lace the lattice, pin the frame.');
    add(box(17,0.3,17,0x241a10),0,0.15,0);
    const hero=add(box(11,2.6,5,0xe8c98a,{emissive:0x8d6e63,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xe8c98a),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x5d4037),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0xa1887f),0,2.3,-4.2);
    const pads=["MARK", "CHISEL", "LACE", "PIN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x5d4037);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'KUMIKO TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KUMIKO TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('STRIP '+first+' NOTCH '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'STRIP GROUP MARKED TRUE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'NOTCH ROW CHISELLED CLEAN '+second+'/3'})}else events.push({type:'judge',label:'CHISEL REFUSED - MARK STRIPS FIRST - STRIP '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'LATTICE LACED, PATTERN READS'})}else{second=0;events.push({type:'judge',label:'LATTICE LACED TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PINNED SQUARE, ASANOHA SHOWS'});finish()}else{second=0;events.push({type:'judge',label:'PINNING UN-LACED RACKS IT CROOKED'})}}
      }
      last=on};
    return st}

  function buildKeumboo(){
    const st=modernBase('keumboo','Snake Keum-Boo Gold Foil','Heat the silver, lay the gold foil, burnish it on, quench it bright.');
    add(box(17,0.3,17,0x1c1a14),0,0.15,0);
    const hero=add(box(11,2.6,5,0xffd54f,{emissive:0xf9a825,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xffd54f),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x6d4c00),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0xc0c0c0),0,2.3,-4.2);
    const pads=["HEAT", "LAY", "BURNISH", "QUENCH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x6d4c00);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'KEUMBOO TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KEUMBOO TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BLANK '+first+' FOIL '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'SILVER AT BONDING HEAT '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'FOIL LEAF LAID FLAT '+second+'/3'})}else events.push({type:'judge',label:'LAY REFUSED - HEAT SILVER FIRST - BLANK '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'BURNISHED ON, GOLD HOLDS'})}else{second=0;events.push({type:'judge',label:'BURNISHED TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'QUENCHED BRIGHT, PANEL DONE'});finish()}else{second=0;events.push({type:'judge',label:'QUENCHING UNBURNISHED LIFTS EDGES'})}}
      }
      last=on};
    return st}

  function buildSuminagashi(){
    const st=modernBase('suminagashi','Snake Suminagashi Ink Float','Float the ink, breathe it open, lay the paper, lift the rings.');
    add(box(17,0.3,17,0x101c26),0,0.15,0);
    const hero=add(box(11,2.6,5,0x81d4fa,{emissive:0x0277bd,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0x81d4fa),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x01579b),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x37474f),0,2.3,-4.2);
    const pads=["FLOAT", "BREATHE", "LAY", "LIFT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x01579b);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SUMINAGASHI TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SUMINAGASHI TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('RING '+first+' CURRENT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'INK RING FLOATING TRUE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'RINGS BREATHED OPEN '+second+'/3'})}else events.push({type:'judge',label:'BREATHE REFUSED - FLOAT INK FIRST - RING '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'PAPER LAID ON THE MARBLE'})}else{second=0;events.push({type:'judge',label:'PAPER LAID TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'LIFTED CLEAN, CURRENTS SHOW'});finish()}else{second=0;events.push({type:'judge',label:'LIFTING EARLY SMEARS THE RINGS'})}}
      }
      last=on};
    return st}

  function buildTrapunto(){
    const st=modernBase('trapunto','Snake Trapunto Quilt Relief','Stitch the motif, slit the backing, stuff it plump, seal the slit.');
    add(box(17,0.3,17,0x241426),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf48fb1,{emissive:0xad1457,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xf48fb1),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x880e4f),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0xc2185b),0,2.3,-4.2);
    const pads=["STITCH", "SLIT", "STUFF", "SEAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x880e4f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TRAPUNTO TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TRAPUNTO TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('MOTIF '+first+' CHANNEL '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'MOTIF CHANNEL STITCHED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'BACKING SLIT OPEN '+second+'/3'})}else events.push({type:'judge',label:'SLIT REFUSED - STITCH A MOTIF FIRST - MOTIF '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'STUFFED PLUMP, RELIEF RISES'})}else{second=0;events.push({type:'judge',label:'STUFFED TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SEALED, MOTIF STANDS PROUD'});finish()}else{second=0;events.push({type:'judge',label:'SEALING FLAT IRONS RELIEF OUT'})}}
      }
      last=on};
    return st}

  function buildSteambend(){
    const st=modernBase('steambend','Snake Steam-Bent Ash Hoop','Soak the ash, steam it supple, bend the hoop, set it dry.');
    add(box(17,0.3,17,0x1e2414),0,0.15,0);
    const hero=add(box(11,2.6,5,0xc5e1a5,{emissive:0x558b2f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xc5e1a5),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x33691e),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x689f38),0,2.3,-4.2);
    const pads=["SOAK", "STEAM", "BEND", "SET"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x33691e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'STEAMBEND TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'STEAMBEND TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('STAVE '+first+' HOOP '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'ASH STAVE SOAKED THROUGH '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'STEAMED SUPPLE, FIBRES SOFT '+second+'/3'})}else events.push({type:'judge',label:'STEAM REFUSED - SOAK ASH FIRST - STAVE '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'BENT ROUND, HOOP CLOSES'})}else{second=0;events.push({type:'judge',label:'BENT TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SET DRY, CURVE HOLDS'});finish()}else{second=0;events.push({type:'judge',label:'SETTING UNBENT SPRINGS IT STRAIGHT'})}}
      }
      last=on};
    return st}

  function buildHairpinlace(){
    const st=modernBase('hairpinlace','Snake Hairpin Lace Loom','Wrap the prongs, hook the centre, slip it off, join the strips.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb39ddb,{emissive:0x5e35b1,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xb39ddb),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x311b92),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x7e57c2),0,2.3,-4.2);
    const pads=["WRAP", "HOOK", "SLIP", "JOIN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x311b92);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'HAIRPINLACE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HAIRPINLACE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WRAP '+first+' STRIP '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'PRONGS WRAPPED EVEN '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'CENTRE SPINE HOOKED '+second+'/3'})}else events.push({type:'judge',label:'HOOK REFUSED - WRAP PRONGS FIRST - WRAP '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SLIPPED OFF, LOOPS HOLD'})}else{second=0;events.push({type:'judge',label:'SLIPPED TOO SOON, WORK LOST'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'JOINED, EDGING RUNS TRUE'});finish()}else{second=0;events.push({type:'judge',label:'JOINING LOOSE UNRAVELS EDGING'})}}
      }
      last=on};
    return st}

  function buildCaneweb(){
    const st=modernBase('caneweb','Snake Cane Webbing Chair Seat','Soak the cane, peg the holes, weave six ways, bind the edge.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd7a86e,{emissive:0x8d5a2b,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xd7a86e),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x8d5a2b),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x8d5a2b),0,2.3,-4.2);
    const pads=["SOAK", "PEG", "WEAVE", "BIND"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x8d5a2b);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CANEWEB TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CANEWEB TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SOAK '+first+' PEG '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'CANE SOAKED PLIABLE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'STARTER HOLES PEGGED '+second+'/3'})}else events.push({type:'judge',label:'PEG REFUSED - SOAK CANE FIRST - SOAK '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SIX-WAY WEB OPEN'})}else{second=0;events.push({type:'judge',label:'WOVEN TOO SOON, WEB COLLAPSED'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'EDGE BOUND, SEAT DRUMS'});finish()}else{second=0;events.push({type:'judge',label:'BINDING LOOSE WARPS RAILS'})}}
      }
      last=on};
    return st}

  function buildForedge(){
    const st=modernBase('foredge','Snake Fore-Edge Book Painting','Fan the pages, paint the scene, gild the edge, close the book.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf5f0e1,{emissive:0xc9a227,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xf5f0e1),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0xc9a227),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0xc9a227),0,2.3,-4.2);
    const pads=["FAN", "PAINT", "GILD", "CLOSE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xc9a227);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'FOREDGE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'FOREDGE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FAN '+first+' PAINT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'PAGES FANNED EVEN '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'SCENE BAND PAINTED '+second+'/3'})}else events.push({type:'judge',label:'PAINT REFUSED - FAN PAGES FIRST - FAN '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'GILT SEALS THE SECRET'})}else{second=0;events.push({type:'judge',label:'GILDED TOO SOON, GOLD ON BLANK'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'CLOSED, PICTURE VANISHES'});finish()}else{second=0;events.push({type:'judge',label:'CLOSING UNGILDED RUBS SCENE'})}}
      }
      last=on};
    return st}

  function buildEglomise(){
    const st=modernBase('eglomise','Snake Verre Eglomise Glass Gilding','Clean the glass, paint in reverse, gild the back, seal the panel.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xbfe3ea,{emissive:0xc9a227,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xbfe3ea),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0xc9a227),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0xc9a227),0,2.3,-4.2);
    const pads=["CLEAN", "PAINT", "GILD", "SEAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xc9a227);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'EGLOMISE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'EGLOMISE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CLEAN '+first+' PAINT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'PANE CLEANED CLEAR '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'REVERSE LAYER LAID '+second+'/3'})}else events.push({type:'judge',label:'PAINT REFUSED - CLEAN GLASS FIRST - CLEAN '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'GOLD LEAF BEHIND GLASS'})}else{second=0;events.push({type:'judge',label:'GILDED TOO SOON, LEAF ON BARE GLASS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SEALED, MIRROR BRIGHT'});finish()}else{second=0;events.push({type:'judge',label:'SEALING UNGILDED TARNISHES PAINT'})}}
      }
      last=on};
    return st}

  function buildQuilling(){
    const st=modernBase('quilling','Snake Paper Quilling Coils','Roll the strips, pinch the teardrops, glue the coils, mount the scroll.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf2a7c3,{emissive:0xad1457,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xf2a7c3),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0xad1457),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0xad1457),0,2.3,-4.2);
    const pads=["ROLL", "PINCH", "GLUE", "MOUNT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xad1457);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'QUILLING TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'QUILLING TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ROLL '+first+' PINCH '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'STRIPS ROLLED TIGHT '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'TEARDROP PINCHED '+second+'/3'})}else events.push({type:'judge',label:'PINCH REFUSED - ROLL STRIPS FIRST - ROLL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'COILS GLUED EDGE-ON'})}else{second=0;events.push({type:'judge',label:'GLUED TOO SOON, GLUE FLOODS PAPER'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'MOUNTED, SCROLLWORK HOLDS'});finish()}else{second=0;events.push({type:'judge',label:'MOUNTING UNGLUED SCATTERS COILS'})}}
      }
      last=on};
    return st}

  function buildLithostone(){
    const st=modernBase('lithostone','Snake Lithography Stone Print','Grain the stone, draw in grease, etch with gum, roll and print.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb0bec5,{emissive:0x37474f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xb0bec5),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x37474f),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x37474f),0,2.3,-4.2);
    const pads=["GRAIN", "DRAW", "ETCH", "PRINT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x37474f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'LITHOSTONE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'LITHOSTONE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('GRAIN '+first+' DRAW '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'STONE GRAINED LEVEL '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'GREASY PASSAGE DRAWN '+second+'/3'})}else events.push({type:'judge',label:'DRAW REFUSED - GRAIN STONE FIRST - GRAIN '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'GUM ETCH SET'})}else{second=0;events.push({type:'judge',label:'ETCHED TOO SOON, IMAGE WASHED'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PRINT PULLED CLEAN'});finish()}else{second=0;events.push({type:'judge',label:'PRINTING UNETCHED BLACKS SLAB'})}}
      }
      last=on};
    return st}

  function buildWoodengrave(){
    const st=modernBase('woodengrave','Snake Wood Engraving Endgrain Block','Blacken the block, engrave white lines, proof the cut, edition the print.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d5a2b,{emissive:0x3e2723,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0x8d5a2b),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x3e2723),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x3e2723),0,2.3,-4.2);
    const pads=["BLACKEN", "ENGRAVE", "PROOF", "EDITION"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3e2723);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'WOODENGRAVE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WOODENGRAVE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BLACKEN '+first+' ENGRAVE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'BLOCK BLACKENED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'WHITE LINES CUT '+second+'/3'})}else events.push({type:'judge',label:'ENGRAVE REFUSED - BLACKEN BLOCK FIRST - BLACKEN '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'PROOF READS TRUE'})}else{second=0;events.push({type:'judge',label:'PROOFED TOO SOON, BARE WOOD'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'EDITION NUMBERED'});finish()}else{second=0;events.push({type:'judge',label:'EDITIONING UNPROOFED REPEATS SLIP'})}}
      }
      last=on};
    return st}

  function buildDrypoint(){
    const st=modernBase('drypoint','Snake Drypoint Copper Plate','Bevel the plate, raise the burr, wipe the surface, pull the velvet proof.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb87333,{emissive:0x4e2a14,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xb87333),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x4e2a14),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x4e2a14),0,2.3,-4.2);
    const pads=["BEVEL", "SCRATCH", "WIPE", "PULL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4e2a14);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'DRYPOINT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DRYPOINT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BEVEL '+first+' SCRATCH '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'PLATE BEVELLED CLEAN '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'BURR RAISED ALONG LINE '+second+'/3'})}else events.push({type:'judge',label:'WIPE REFUSED - RAISE BURR FIRST - BEVEL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'BURR HOLDS THE VELVET'})}else{second=0;events.push({type:'judge',label:'WIPED TOO SOON, BURR FLATTENED'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PROOF PULLED, VELVET LINE'});finish()}else{second=0;events.push({type:'judge',label:'PULLING UNWIPED FLOODS BLACK'})}}
      }
      last=on};
    return st}

  function buildMezzotint(){
    const st=modernBase('mezzotint','Snake Mezzotint Rocker Ground','Rock the ground dark, scrape the lights, burnish the highlights, print from black.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0x11181d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0x37474f),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x11181d),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x11181d),0,2.3,-4.2);
    const pads=["ROCK", "SCRAPE", "BURNISH", "PRINT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x11181d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MEZZOTINT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MEZZOTINT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ROCK '+first+' SCRAPE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'GROUND ROCKED DARKER '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'LIGHT SCRAPED FROM BLACK '+second+'/3'})}else events.push({type:'judge',label:'SCRAPE REFUSED - ROCK GROUND FIRST - ROCK '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'HIGHLIGHTS BURNISHED BRIGHT'})}else{second=0;events.push({type:'judge',label:'BURNISHED TOO SOON, NIGHT ERASED'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PRINT RISES FROM BLACK'});finish()}else{second=0;events.push({type:'judge',label:'PRINTING UNSCRAPED IS SOLID NIGHT'})}}
      }
      last=on};
    return st}

  function buildAquatint(){
    const st=modernBase('aquatint','Snake Aquatint Rosin Box','Dust the rosin, melt the grain, stop out the whites, bite the tone in stages.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd7a86e,{emissive:0x6d4c41,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xd7a86e),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x6d4c41),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x6d4c41),0,2.3,-4.2);
    const pads=["DUST", "MELT", "STOPOUT", "BITE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x6d4c41);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'AQUATINT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'AQUATINT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('DUST '+first+' MELT '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'ROSIN CLOUD SETTLED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'GRAIN MELTED TO ISLANDS '+second+'/3'})}else events.push({type:'judge',label:'MELT REFUSED - DUST ROSIN FIRST - DUST '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WHITES STOPPED OUT SAFE'})}else{second=0;events.push({type:'judge',label:'STOPPED TOO SOON, DUST LIFTS'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TONE BITTEN IN STAGES'});finish()}else{second=0;events.push({type:'judge',label:'BITING UNSTOPPED EATS WHITES'})}}
      }
      last=on};
    return st}

  function buildSoftground(){
    const st=modernBase('softground','Snake Soft-Ground Etching','Roll the soft ground, press the texture, lift the sheet, bite the crayon line.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf5f0e1,{emissive:0x5d4037,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xf5f0e1),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x5d4037),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x5d4037),0,2.3,-4.2);
    const pads=["ROLL", "PRESS", "LIFT", "BITE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x5d4037);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SOFTGROUND TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SOFTGROUND TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ROLL '+first+' PRESS '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'SOFT GROUND ROLLED TACKY '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'TEXTURE PRESSED INTO WAX '+second+'/3'})}else events.push({type:'judge',label:'PRESS REFUSED - ROLL GROUND FIRST - ROLL '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SHEET LIFTED STRAIGHT'})}else{second=0;events.push({type:'judge',label:'LIFTED TOO SOON, BLANK PLATE'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'CRAYON LINE BITTEN SOFT'});finish()}else{second=0;events.push({type:'judge',label:'BITING UNLIFTED SEALS TEXTURE'})}}
      }
      last=on};
    return st}

  function buildCollagraph(){
    const st=modernBase('collagraph','Snake Collagraph Plate Build','Cut the board, glue the textures, seal the surface, ink and print the relief.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xa1887f,{emissive:0x3e2723,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0xa1887f),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x3e2723),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x3e2723),0,2.3,-4.2);
    const pads=["CUT", "GLUE", "SEAL", "PRINT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3e2723);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'COLLAGRAPH TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'COLLAGRAPH TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CUT '+first+' GLUE '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'BOARD SHAPE CUT TRUE '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'TEXTURE GLUED DOWN FLAT '+second+'/3'})}else events.push({type:'judge',label:'GLUE REFUSED - CUT BOARD FIRST - CUT '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'SURFACE SEALED NONTHIRSTY'})}else{second=0;events.push({type:'judge',label:'SEALED TOO SOON, GLUE STILL WET'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'RELIEF PRINT LIFTS CLEAN'});finish()}else{second=0;events.push({type:'judge',label:'PRINTING UNSEALED TEARS BOARD'})}}
      }
      last=on};
    return st}

  function buildMonotype(){
    const st=modernBase('monotype','Snake Monotype Ghost Print','Paint the plate, lay the damp sheet, crank the press, chase the ghost.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x7e57c2,{emissive:0x311b92,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3,.35,0x7e57c2),-4.5+i*3,4,-4.2); add(box(2.4,3.2,.2,0x311b92),-4.5+i*3,3.9,-4.5); add(box(.5,.5,.5,0x37474f),-4.5+i*3,5.3,-4); } add(box(12,.4,2.4,0x311b92),0,2.3,-4.2);
    const pads=["PAINT", "LAY", "CRANK", "GHOST"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x311b92);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=()=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MONOTYPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MONOTYPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('PAINT '+first+' LAY '+second+'/3 '+(ready?'READY':'NOT READY'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WET PASSAGE PAINTED '+first})}
        else if(on===1){if(first>0&&second<3){first--;second++;events.push({type:'judge',label:'DAMP SHEET LAID TRUE '+second+'/3'})}else events.push({type:'judge',label:'LAY REFUSED - PAINT PLATE FIRST - PAINT '+first+' DONE '+second+'/3'})}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'PRESS CRANKED ONE PASS'})}else{second=0;events.push({type:'judge',label:'CRANKED TOO SOON, DRY PLATE'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'GHOST PRINT FAINT AND TRUE'});finish()}else{second=0;events.push({type:'judge',label:'GHOST CHASED TOO WET, DROWNED'})}}
      }
      last=on};
    return st}

  function buildSextant(){
    const st=modernBase('sextant','Snake Sextant Sight Reduction','Swing the arc, rock the horizon, read the vernier, plot the fix.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1565c0,{emissive:0x0d2f57,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<5;i++){ const seg=add(box(2.6,.5,.4,0x1565c0),-5.2+i*2.6,2.2+Math.abs(i-2)*.9,-4.2); seg.rotation.z=(i-2)*.32; add(cyl(.16,.16,2.6,0xc9a227),-5.2+i*2.6,3.6,-4.2); } add(sph(.55,0xffd54f,{emissive:0xff8f00,emissiveIntensity:.8}),4.8,6.4,-4.2); add(box(12,.35,1.6,0x4fc3f7),0,1.5,-4.2);
    const pads=["SWING", "ROCK", "READ", "PLOT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x0d2f57);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SEXTANT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SEXTANT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SWING '+first+'/2 ROCK '+second+'/2 '+(ready?'READ':'UNREAD'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){if(first>second){first=0;second=0;events.push({type:'judge',label:'SWUNG TWICE, INDEX ERROR DRIFTS'})}else{first=Math.min(2,first+1);events.push({type:'judge',label:'INDEX ARM SWUNG '+first+'/2'})}}
        else if(on===1){if(second<first){second++;events.push({type:'judge',label:'HORIZON ROCKED TRUE '+second+'/2'})}else events.push({type:'judge',label:'ROCK REFUSED - SWING THE ARM FIRST'})}
        else if(on===2){if(first>=2&&second>=2){ready=true;events.push({type:'judge',label:'VERNIER READ TO THE MINUTE'})}else{second=0;events.push({type:'judge',label:'READ TOO SOON, SIGHT UNSETTLED'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'POSITION LINE PLOTTED'});finish(info,events)}else{second=0;events.push({type:'judge',label:'PLOTTED BLIND, NO FIX'})}}
      }
      last=on};
    return st}

  function buildLinotype(){
    const st=modernBase('linotype','Snake Linotype Slug Casting','Assemble matrices, cast the slug, trim the line, eject it true.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0x2a0a3e,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.2,3.4,.5,0x6a1b9a),-4.5+i*3,3.8,-4.2); for(let j=0;j<3;j++) add(box(1.7,.5,.3,0xd7ccc8),-4.5+i*3,2.8+j*.9,-3.9); } add(cyl(.7,.9,2.2,0xb87333),6.2,2.6,-4.2); add(box(12,.4,2,0x2a0a3e),0,1.9,-4.2);
    const pads=["MATRIX", "CAST", "TRIM", "EJECT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2a0a3e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'LINOTYPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'LINOTYPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('MATRIX '+first+'/3 '+(second?'CAST':'UNCAST')+' '+(ready?'TRIMMED':'UNTRIMMED'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'MATRIX DROPPED IN '+first+'/3'})}
        else if(on===1){if(first>=3&&second<1){second=1;events.push({type:'judge',label:'SLUG CAST IN ONE SHOT'})}else{first=0;events.push({type:'judge',label:'CAST SHORT, METAL SQUIRTS'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'SLUG TRIMMED SQUARE'})}else events.push({type:'judge',label:'TRIM REFUSED - NOTHING CAST'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'LINE EJECTED TO GALLEY'});finish(info,events)}else{second=0;events.push({type:'judge',label:'UNTRIMMED SLUG JAMS ELEVATOR'})}}
      }
      last=on};
    return st}

  function buildDryplate(){
    const st=modernBase('dryplate','Snake Dry Plate Emulsion Coating','Coat the glass, sensitise in silver, expose, develop the latent image.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0x10181d,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<4;i++){ add(box(2.3,3.2,.25,0xb3e5fc),-4.5+i*3,3.9,-4.2); add(box(1.9,2.7,.15,0x37474f),-4.5+i*3,3.9,-4.0); } add(cyl(1,1.2,1.6,0xc0c8cc),6.4,2.4,-4.2); add(box(12,.4,2.2,0x10181d),0,2.1,-4.2);
    const pads=["COAT", "SENSITISE", "EXPOSE", "DEVELOP"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x10181d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'DRYPLATE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DRYPLATE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('COAT '+first+'/3 '+(second?'SENSITISED':'RAW')+' '+(ready?'EXPOSED':'DARK'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'EMULSION COATED '+first+'/3'})}
        else if(on===1){if(first>=3){second=1;events.push({type:'judge',label:'SILVER BROMIDE SENSITISED'})}else events.push({type:'judge',label:'SENSITISE REFUSED - COAT IS THIN'})}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'LATENT IMAGE EXPOSED'})}else{first=0;events.push({type:'judge',label:'EXPOSED BARE GLASS, NOTHING THERE'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'NEGATIVE RISES IN TRAY'});finish(info,events)}else{second=0;events.push({type:'judge',label:'DEVELOPED BLANK, SILVER WASTED'})}}
      }
      last=on};
    return st}

  function buildPianoroll(){
    const st=modernBase('pianoroll','Snake Piano Roll Perforation Tracking','Punch the holes, track the roll, set the tempo, rewind clean.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xad1457,{emissive:0x3e0a24,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<2;i++){ const roll=add(cyl(1,1,7,0xf5f0e1),-4+i*8,3.6,-4.2); roll.rotation.z=Math.PI/2; } add(box(8,3.4,.3,0xad1457),0,3.6,-4.6); for(let i=0;i<6;i++) add(box(.5,.9,.2,0x10181d),-3.6+i*1.45,3.4+(i%2)*.7,-4.35); add(box(12,.4,2,0x3e0a24),0,1.8,-4.2);
    const pads=["PUNCH", "TRACK", "TEMPO", "REWIND"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3e0a24);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PIANOROLL TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PIANOROLL TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('PUNCH '+first+'/4 TRACK '+second+'/2 '+(ready?'TEMPO SET':'DRIFTING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(4,first+1);events.push({type:'judge',label:'NOTE HOLE PUNCHED '+first+'/4'})}
        else if(on===1){if(first>=4&&second<2){second++;events.push({type:'judge',label:'TRACKER PASS TRUE '+second+'/2'})}else events.push({type:'judge',label:'TRACK REFUSED - HOLES INCOMPLETE'})}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'TEMPO LEVER SET'})}else{second=0;events.push({type:'judge',label:'TEMPO ON DRIFTING PAPER'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'ROLL REWOUND CLEAN'});finish(info,events)}else{second=0;events.push({type:'judge',label:'MISTRACKED REWIND TEARS HOLES'})}}
      }
      last=on};
    return st}

  function buildArmillary(){
    const st=modernBase('armillary','Snake Armillary Ring Alignment','Align the meridian, tilt to latitude, spin the sphere, read the hour.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xc9a227,{emissive:0x4a3806,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(let i=0;i<3;i++){ const r=add(torus(2.2-i*.45,.14,0xc9a227),0,4.1,-4.2); r.rotation.set(i*.9,i*.6,0); } add(cyl(.14,.14,6.4,0x8d5a2b),0,4.1,-4.2).rotation.z=.6; add(sph(.5,0xffd54f,{emissive:0xff8f00,emissiveIntensity:.7}),0,4.1,-4.2); add(box(5,.5,3,0x4a3806),0,1.4,-4.2);
    const pads=["ALIGN", "TILT", "SPIN", "READ"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4a3806);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'ARMILLARY TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ARMILLARY TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ALIGN '+first+'/2 '+(second?'TILTED':'FLAT')+' '+(ready?'SPUN':'STILL'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'MERIDIAN ALIGNED '+first+'/2'})}
        else if(on===1){if(first>=2){second=1;events.push({type:'judge',label:'AXIS TILTED TO LATITUDE'})}else events.push({type:'judge',label:'TILT REFUSED - MERIDIAN OFF NORTH'})}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'SPHERE SPUN TO THE SUN'})}else{second=0;events.push({type:'judge',label:'SPUN FLAT, WRONG TOWN SKY'})}}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'HOUR READ OFF HORIZON RING'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ UNALIGNED, PURE ASTROLOGY'})}}
      }
      last=on};
    return st}

  function buildPlanimeter(){
    const st=modernBase('planimeter','Snake Planimeter Area Tracing','Anchor the pole, trace the boundary, roll the wheel, read the area.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x2e7d32,{emissive:0x0f3313,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(.5,.7,1.8,0x37474f),-5,2.6,-4.2); const arm=add(box(8,.35,.5,0xc9a227),-1,3.6,-4.2); arm.rotation.z=-.12; const wh=add(cyl(1.1,1.1,.45,0x2e7d32),2.6,2.7,-4.2); wh.rotation.x=Math.PI/2; add(box(11,.3,4.4,0xf5f0e1),0,1.7,-4.2); for(let i=0;i<4;i++) add(box(1.8,.18,.3,0x2e7d32),-3.6+i*2.4,1.95,-4.2+(i%2)*1.4);
    const pads=["ANCHOR", "TRACE", "WHEEL", "AREA"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x0f3313);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PLANIMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PLANIMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ANCHOR '+(first?'SET':'LOOSE')+' TRACE '+second+'/3 '+(ready?'CLOSED':'OPEN'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=1;events.push({type:'judge',label:'POLE ANCHORED ON SHEET'})}
        else if(on===1){if(first>=1&&second<3){second++;events.push({type:'judge',label:'BOUNDARY WALKED '+second+'/3'})}else{second=0;events.push({type:'judge',label:'TRACED UNANCHORED, OFF THE SHEET'})}}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'WHEEL ROLLED TRUE'})}else events.push({type:'judge',label:'WHEEL REFUSED - SHAPE STILL OPEN'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'AREA READ OFF VERNIER'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ AN OPEN SHAPE'})}}
      }
      last=on};
    return st}

  function buildPantograph(){
    const st=modernBase('pantograph','Snake Pantograph Scaling Copy','Pin the fulcrum, set the ratio, trace the original, draw the copy.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d5a2b,{emissive:0x3e2723,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(.45,.6,1.6,0x37474f),-5,2.6,-4.2); for(let i=0;i<4;i++){const b=add(box(6.4,.28,.4,0x8d5a2b),-1.6+(i%2)*1.8,3.5,-5.2+Math.floor(i/2)*2); b.rotation.y=(i%2?.5:-.5);} add(cyl(.16,.16,2.2,0xc9a227),2.8,3,-4.2); add(box(4.6,.3,3.6,0xf5f0e1),3.2,1.8,-4.2); add(box(2.6,.3,2.2,0xf5f0e1),-3.8,1.8,-4.2);
    const pads=["RATIO", "TRACE", "PEN", "LIFT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3e2723);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PANTOGRAPH TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PANTOGRAPH TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('RATIO '+first+'/2 TRACE '+second+'/3 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'RATIO PIVOT SET '+first+'/2'})}
        else if(on===1){if(first>=2&&second<3){second++;events.push({type:'judge',label:'ORIGINAL TRACED '+second+'/3'})}else{second=0;events.push({type:'judge',label:'TRACED BEFORE RATIO, WRONG SCALE'})}}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'PEN DREW THE SCALED COPY'})}else events.push({type:'judge',label:'PEN REFUSED - ORIGINAL UNTRACED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'COPY LIFTED CLEAN'});finish(info,events)}else{second=0;events.push({type:'judge',label:'LIFTED MID-LINE, COPY OPEN'})}}
      }
      last=on};
    return st}

  function buildHarmonograph(){
    const st=modernBase('harmonograph','Snake Harmonograph Pendulum Drawing','Tune both pendulums, swing the table, ink the spiral, lift the pen.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x283593,{emissive:0x10163f,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(const x of[-4,3.4]){add(cyl(.18,.18,5.4,0x37474f),x,4.2,-4.2); add(sph(.85,0xc9a227),x,1.9,-4.2);} add(box(5.4,.3,4,0xf5f0e1),-.4,2.2,-4.2); for(let i=0;i<3;i++) add(torus(1.5-i*.4,.07,0x283593),-.4,2.45,-4.2).rotation.x=Math.PI/2; add(box(6,.35,.5,0x283593),1.4,4.6,-4.2).rotation.z=.18;
    const pads=["TUNE", "SWING", "INK", "LIFT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x10163f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'HARMONOGRAPH TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HARMONOGRAPH TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('TUNE '+first+'/1 SWING '+second+'/3 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'BOTH PENDULUMS TUNED '+first+'/1'})}
        else if(on===1){if(first>=1&&second<3){second++;events.push({type:'judge',label:'TABLE SWUNG TRUE '+second+'/3'})}else{second=0;events.push({type:'judge',label:'SWUNG UNTUNED, PURE SCRIBBLE'})}}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'PEN INKED THE SPIRAL'})}else events.push({type:'judge',label:'INK REFUSED - TABLE STILL'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SPIRAL LIFTED CLEAN'});finish(info,events)}else{second=0;events.push({type:'judge',label:'LIFTED OFF A BLOT'})}}
      }
      last=on};
    return st}

  function buildKaleidoscope(){
    const st=modernBase('kaleidoscope','Snake Kaleidoscope Mirror Chamber','Load the shards, turn the tube, catch the light, view the mandala.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0x2a0a3f,emissiveIntensity:0.18}),0,2.4,-4.2);
    const tube=add(cyl(1.15,1.15,8.4,0x6a1b9a),0,3.4,-4.2); tube.rotation.z=Math.PI/2; const cell=add(cyl(1.5,1.5,1.1,0xf9a825,{emissive:0x6d4c00,emissiveIntensity:.5}),4.6,3.4,-4.2); cell.rotation.z=Math.PI/2; for(let i=0;i<5;i++) add(box(.55,.55,.2,[0xe53935,0x1e88e5,0x43a047,0xfdd835,0x8e24aa][i]),4.6,2.7+(i%3)*.7,-4.9+Math.floor(i/3)*1.3); add(cyl(.9,.9,.5,0x212121),-4.5,3.4,-4.2).rotation.z=Math.PI/2;
    const pads=["LOAD", "TURN", "LIGHT", "VIEW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2a0a3f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'KALEIDOSCOPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'KALEIDOSCOPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LOAD '+first+'/3 TURN '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'SHARDS LOADED '+first+'/3'})}
        else if(on===1){if(first>=3&&second<2){second++;events.push({type:'judge',label:'TUBE TURNED, SHARDS SETTLED '+second+'/2'})}else{second=0;events.push({type:'judge',label:'TURNED AN EMPTY CELL'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'CELL HELD TO THE LIGHT'})}else events.push({type:'judge',label:'LIGHT REFUSED - SHARDS STILL FLYING'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'MANDALA VIEWED'});finish(info,events)}else{second=0;events.push({type:'judge',label:'VIEWED IN THE DARK, GREY GLASS'})}}
      }
      last=on};
    return st}

  function buildSliderule(){
    const st=modernBase('sliderule','Snake Slide Rule Logarithm Scales','Set the slide, align the cursor, read the product, check the decade.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xef6c00,{emissive:0x4e2600,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(11,.55,1.5,0xf5f0e1),0,3.9,-5.1); add(box(9.4,.5,1.3,0xffe0b2),-.6,3.25,-4.2); add(box(11,.55,1.5,0xf5f0e1),0,2.6,-3.3); for(let i=0;i<9;i++) add(box(.14,.2,1.1,0x212121),-4.8+i*1.2,4.25,-5.1); const cur=add(box(.35,2.6,3.4,0x90caf9,{emissive:0x1565c0,emissiveIntensity:.35}),1.8,3.25,-4.2);
    const pads=["SLIDE", "CURSOR", "READ", "DECADE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4e2600);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SLIDERULE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SLIDERULE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SLIDE '+first+'/2 CURSOR '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'SLIDE SET ON FACTOR '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'CURSOR HAIRLINE ALIGNED '+second+'/1'})}else{second=0;events.push({type:'judge',label:'CURSOR ON UNSET SCALES'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'PRODUCT READ OFF SCALES'})}else events.push({type:'judge',label:'READ REFUSED - HAIRLINE OFF THE MARK'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'DECADE CHECKED, POINT PLACED'});finish(info,events)}else{second=0;events.push({type:'judge',label:'POINT MISPLACED BY TEN'})}}
      }
      last=on};
    return st}

  function buildStereoscope(){
    const st=modernBase('stereoscope','Snake Stereoscope Twin Cards','Mount the left card, mount the right, focus the lenses, fuse the depth.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0x211310,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(10.6,.4,3.8,0x4e342e),0,1.9,-4.2); for(const x of[-2.7,2.7]){add(box(4.4,.25,3.2,0xf5f0e1),x,2.5,-4.2); add(box(2.6,.3,1.9,0x90a4ae),x,2.7,-4.2);} for(const x of[-1.6,1.6]){const l=add(cyl(.95,.95,.4,0x90caf9,{emissive:0x1565c0,emissiveIntensity:.4}),x,4.3,-4.2); l.rotation.x=Math.PI/2;} add(box(4.6,.4,.5,0x4e342e),0,4.3,-4.2);
    const pads=["LEFT", "RIGHT", "FOCUS", "FUSE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x211310);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'STEREOSCOPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'STEREOSCOPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LEFT '+first+'/1 RIGHT '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'LEFT CARD MOUNTED '+first+'/1'})}
        else if(on===1){if(first>=1&&second<1){second++;events.push({type:'judge',label:'RIGHT CARD MOUNTED '+second+'/1'})}else{second=0;events.push({type:'judge',label:'RIGHT CARD BEFORE LEFT, SWAPPED'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'LENSES FOCUSED SHARP'})}else events.push({type:'judge',label:'FOCUS REFUSED - HOLDER EMPTY'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'DEPTH FUSED, SCENE STANDS UP'});finish(info,events)}else{second=0;events.push({type:'judge',label:'FUSED SWAPPED, DEPTH INVERTED'})}}
      }
      last=on};
    return st}

  function buildZoetrope(){
    const st=modernBase('zoetrope','Snake Zoetrope Drum Animation','Draw the frames, slot the drum, spin it steady, watch through the slits.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0x10181d,emissiveIntensity:0.18}),0,2.4,-4.2);
    const drum=add(cyl(3.1,3.1,3.4,0x212121),0,3.6,-4.2); add(cyl(3.3,3.3,.35,0x37474f),0,1.95,-4.2); for(let i=0;i<8;i++){const a=i/8*Math.PI*2; const s=add(box(.32,1.5,.18,0xfdd835,{emissive:0x8d6e00,emissiveIntensity:.45}),Math.cos(a)*3.12,4.4,-4.2+Math.sin(a)*3.12); s.rotation.y=-a; const f=add(box(.9,1.1,.14,0xf5f0e1),Math.cos(a+.4)*3.05,2.9,-4.2+Math.sin(a+.4)*3.05); f.rotation.y=-a-.4;}
    const pads=["DRAW", "SLOT", "SPIN", "WATCH"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x10181d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'ZOETROPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ZOETROPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('DRAW '+first+'/4 SLOT '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(4,first+1);events.push({type:'judge',label:'FRAME DRAWN ON STRIP '+first+'/4'})}
        else if(on===1){if(first>=4&&second<1){second++;events.push({type:'judge',label:'STRIP SEATED IN DRUM '+second+'/1'})}else{second=0;events.push({type:'judge',label:'SLOTTED AN UNFINISHED STRIP'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'DRUM SPUN STEADY'})}else events.push({type:'judge',label:'SPIN REFUSED - STRIP UNSEATED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'MOTION SEEN THROUGH SLITS'});finish(info,events)}else{second=0;events.push({type:'judge',label:'WATCHED A STILL DRUM'})}}
      }
      last=on};
    return st}

  function buildThaumatrope(){
    const st=modernBase('thaumatrope','Snake Thaumatrope Two-Sided Disc','Draw the bird, draw the cage, string the disc, spin the pair into one.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xad1457,{emissive:0x4a0e2e,emissiveIntensity:0.18}),0,2.4,-4.2);
    const disc=add(cyl(2.2,2.2,.22,0xf5f0e1),0,3.8,-4.2); disc.rotation.x=Math.PI/2; add(box(1.2,1.2,.3,0xe53935),0,3.8,-4.05); for(const x of[-4.4,4.4]){add(cyl(.07,.07,4.6,0xc9a227),x,3.8,-4.2).rotation.z=Math.PI/2; add(sph(.32,0x8d5a2b),x*1.25,3.8,-4.2);} add(box(3.4,.3,2.4,0x90caf9),0,1.9,-4.2);
    const pads=["FRONT", "BACK", "STRING", "SPIN"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4a0e2e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'THAUMATROPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'THAUMATROPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FRONT '+first+'/1 BACK '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'FRONT PICTURE DRAWN '+first+'/1'})}
        else if(on===1){if(first>=1&&second<1){second++;events.push({type:'judge',label:'BACK PICTURE DRAWN '+second+'/1'})}else{second=0;events.push({type:'judge',label:'BACK BEFORE FRONT, FLIP MISALIGNED'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'STRINGS WOUND EVEN'})}else events.push({type:'judge',label:'STRING REFUSED - A SIDE IS BLANK'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BIRD SEEN IN THE CAGE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'SPUN UNWOUND, TWO PICTURES'})}}
      }
      last=on};
    return st}

  function buildPhenakistoscope(){
    const st=modernBase('phenakistoscope','Snake Phenakistoscope Mirror Disc','Paint the ring of frames, cut the slits, face the mirror, spin and watch.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x283593,{emissive:0x10163f,emissiveIntensity:0.18}),0,2.4,-4.2);
    const disc=add(cyl(3,3,.25,0x283593),-2.2,3.9,-4.2); disc.rotation.x=Math.PI/2; for(let i=0;i<8;i++){const a=i/8*Math.PI*2; add(box(.7,.9,.3,[0xe53935,0xfdd835,0x43a047,0xf5f0e1][i%4]),-2.2+Math.cos(a)*2.1,3.9+Math.sin(a)*2.1,-4.05); add(box(.16,.8,.32,0x10163f),-2.2+Math.cos(a+.39)*2.75,3.9+Math.sin(a+.39)*2.75,-4.05);} add(box(3.6,4.6,.3,0x90caf9,{emissive:0x1565c0,emissiveIntensity:.4}),3.6,3.9,-4.2); add(cyl(.18,.18,3,0x8d5a2b),-2.2,1.6,-4.2);
    const pads=["PAINT", "SLIT", "MIRROR", "VIEW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x10163f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PHENAKISTOSCOPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PHENAKISTOSCOPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('PAINT '+first+'/4 SLIT '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(4,first+1);events.push({type:'judge',label:'FRAME PAINTED ON RING '+first+'/4'})}
        else if(on===1){if(first>=4&&second<2){second++;events.push({type:'judge',label:'SLITS CUT TRUE '+second+'/2'})}else{second=0;events.push({type:'judge',label:'SLITS IN AN UNPAINTED RING'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'DISC FACED TO MIRROR'})}else events.push({type:'judge',label:'MIRROR REFUSED - DISC UNFINISHED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'FIGURE DANCES IN GLASS'});finish(info,events)}else{second=0;events.push({type:'judge',label:'VIEWED THE DISC, ONLY BLUR'})}}
      }
      last=on};
    return st}

  function buildPraxinoscope(){
    const st=modernBase('praxinoscope','Snake Praxinoscope Mirror Drum','Lay the picture strip, build the mirror prism, spin the drum, watch it move.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x00695c,{emissive:0x0b2e2a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(3.4,3.4,.4,0x4e342e),0,2,-4.2); for(let i=0;i<8;i++){const a=i/8*Math.PI*2; const f=add(box(1.1,1.4,.16,0xf5f0e1),Math.cos(a)*3.15,3.4,-4.2+Math.sin(a)*3.15); f.rotation.y=-a; const m=add(box(1,.9,.12,0x90caf9,{emissive:0x1565c0,emissiveIntensity:.45}),Math.cos(a+.39)*1.25,3.4,-4.2+Math.sin(a+.39)*1.25); m.rotation.y=-a-.39;} add(cyl(.3,.3,2.6,0xc9a227),0,3.2,-4.2);
    const pads=["STRIP", "PRISM", "SPIN", "VIEW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x0b2e2a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PRAXINOSCOPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PRAXINOSCOPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('STRIP '+first+'/3 PRISM '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'PICTURE STRIP LAID '+first+'/3'})}
        else if(on===1){if(first>=3&&second<2){second++;events.push({type:'judge',label:'MIRROR FACETS SET '+second+'/2'})}else{second=0;events.push({type:'judge',label:'MIRRORS OVER AN EMPTY DRUM'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'DRUM SPUN SMOOTH'})}else events.push({type:'judge',label:'SPIN REFUSED - STRIP UNMATCHED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'REFLECTION MOVES BRIGHT'});finish(info,events)}else{second=0;events.push({type:'judge',label:'VIEWED A STILL DRUM'})}}
      }
      last=on};
    return st}

  function buildCameraobscura(){
    const st=modernBase('cameraobscura','Snake Camera Obscura Dark Room','Darken the room, open the pinhole, catch the picture, trace it true.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0x10181d,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(8,5,.4,0x212121),-3.4,3.9,-4.2); add(sph(.34,0xfdd835,{emissive:0x8d6e00,emissiveIntensity:.8}),-3.4,4.2,-3.9); add(box(5.6,.18,3.4,0xf5f0e1),2.8,2.6,-4.2); add(box(2.2,1.6,.3,0x43a047),2.8,3.6,-5.4); add(cyl(.5,.5,1.4,0x90caf9),2.8,4.8,-3.4); for(let i=0;i<3;i++){const r=add(box(5.4,.09,.09,0xfdd835,{emissive:0x8d6e00,emissiveIntensity:.5}),-.4,3.4+i*.7,-4.2); r.rotation.z=.22-i*.22;}
    const pads=["DARKEN", "PINHOLE", "SCREEN", "TRACE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x10181d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CAMERAOBSCURA TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CAMERAOBSCURA TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('DARKEN '+first+'/2 PINHOLE '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'ROOM SEALED DARK '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'PINHOLE OPENED SMALL '+second+'/1'})}else{second=0;events.push({type:'judge',label:'HOLE IN A LIT ROOM, PICTURE WASHED'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'SCENE PAINTED INVERTED'})}else events.push({type:'judge',label:'SCREEN REFUSED - ROOM UNSEALED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TRACED TRUE, FLIP REMEMBERED'});finish(info,events)}else{second=0;events.push({type:'judge',label:'TRACED FROM MEMORY, WRONG WAY'})}}
      }
      last=on};
    return st}

  function buildMagiclantern(){
    const st=modernBase('magiclantern','Snake Magic Lantern Slide Show','Paint the glass slide, light the lamp, focus the lens, throw the picture.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0x2a0a3f,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(3.2,3.4,3.2,0x212121),-3.2,3.6,-4.2); add(sph(.7,0xffb300,{emissive:0x8d5a00,emissiveIntensity:.8}),-3.2,3.6,-4.2); const tube=add(cyl(.85,1.05,3.2,0xc9a227),-.2,3.6,-4.2); tube.rotation.z=Math.PI/2; add(box(1.6,2,.18,0x90caf9,{emissive:0x1565c0,emissiveIntensity:.35}),-1.7,3.6,-4.2); add(box(.3,4.8,4.6,0xf5f0e1),4.4,3.8,-4.2); add(box(.34,2.4,2.6,0xe53935),4.35,3.8,-4.2);
    const pads=["SLIDE", "LAMP", "FOCUS", "SHOW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2a0a3f);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MAGICLANTERN TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MAGICLANTERN TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SLIDE '+first+'/2 LAMP '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'GLASS SLIDE PAINTED '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'LAMP BURNING STEADY '+second+'/1'})}else{second=0;events.push({type:'judge',label:'LIT AN EMPTY LANTERN'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'LENS TUBE SHARP'})}else events.push({type:'judge',label:'FOCUS REFUSED - LAMP DARK'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PICTURE THROWN ON WALL'});finish(info,events)}else{second=0;events.push({type:'judge',label:'SHOWED A SMEAR'})}}
      }
      last=on};
    return st}

  function buildDiorama(){
    const st=modernBase('diorama','Snake Diorama Layered Scene','Paint the backdrop, stand the layers, shift the light, watch it change.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x2e7d32,{emissive:0x12351a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(.3,5,7.4,0x90caf9,{emissive:0x1565c0,emissiveIntensity:.3}),-4.6,3.9,-4.2); add(box(.25,3.4,5.6,0x43a047),-2.4,3.1,-4.2); add(box(.25,2.4,4.2,0x8d5a2b),-.4,2.6,-4.2); add(box(.25,1.6,2.8,0xe53935),1.6,2.2,-4.2); add(sph(.55,0xfdd835,{emissive:0x8d6e00,emissiveIntensity:.7}),-5.6,5.6,-4.2); add(box(9,.35,8,0x4e342e),-.6,1.35,-4.2);
    const pads=["BACKDROP", "LAYERS", "LIGHT", "VIEW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x12351a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'DIORAMA TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DIORAMA TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BACKDROP '+first+'/1 LAYERS '+second+'/3 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'BACKDROP PAINTED '+first+'/1'})}
        else if(on===1){if(first>=1&&second<3){second++;events.push({type:'judge',label:'CUT-OUT LAYER STOOD '+second+'/3'})}else{second=0;events.push({type:'judge',label:'LAYERS WITH NO BACKDROP'})}}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'LIGHT MOVED BEHIND CLOTH'})}else events.push({type:'judge',label:'LIGHT REFUSED - SCENE INCOMPLETE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'DAY TURNED TO NIGHT'});finish(info,events)}else{second=0;events.push({type:'judge',label:'VIEWED HALF THE TRICK'})}}
      }
      last=on};
    return st}

  function buildQuipu(){
    const st=modernBase('quipu','Snake Quipu Knot Tally','Hang the main cord, tie the digit knots, leave the zero gap, read the tally.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x8d5a2b,{emissive:0x2a1a08,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(.14,.14,11,0x8d5a2b),0,5.6,-4.2).rotation.z=Math.PI/2; for(let i=0;i<6;i++){const x=-4.5+i*1.8; add(cyl(.06,.06,4.2,[0xe53935,0xfdd835,0x43a047,0x1e88e5,0x8e24aa,0xfb8c00][i]),x,3.4,-4.2); for(let k=0;k<3;k++) add(sph(.2,[0xe53935,0xfdd835,0x43a047,0x1e88e5,0x8e24aa,0xfb8c00][i]),x,4.6-k*.75,-4.2);} add(box(11,.3,1.4,0x4e342e),0,1.1,-4.2);
    const pads=["CORD", "KNOTS", "GAP", "READ"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2a1a08);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'QUIPU TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'QUIPU TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CORD '+first+'/2 KNOTS '+second+'/3 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'MAIN CORD HUNG '+first+'/2'})}
        else if(on===1){if(first>=2&&second<3){second++;events.push({type:'judge',label:'KNOT CLUSTER TIED '+second+'/3'})}else{second=0;events.push({type:'judge',label:'KNOTS ON LOOSE CORDS, NO PLACE VALUE'})}}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'ZERO GAP LEFT BARE'})}else events.push({type:'judge',label:'GAP REFUSED - CLUSTERS UNTIED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TALLY READ TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ 47 FOR 407, ZERO LOST'})}}
      }
      last=on};
    return st}

  function buildBarograph(){
    const st=modernBase('barograph','Snake Barograph Pressure Trace','Wrap the chart, stack the capsules, ink the pen, trace the falling pressure.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x546e7a,{emissive:0x16222a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(1.9,1.9,3.4,0xc9a227),-3.2,3.4,-4.2); add(cyl(1.95,1.95,2.6,0xf5f0e1),-3.2,3.4,-4.2); for(let i=0;i<4;i++) add(cyl(1.15,1.15,.42,0xb87333),1.4,2+i*.55,-4.2); const arm=add(box(4.6,.14,.14,0x37474f),-.4,4.6,-4.2); arm.rotation.z=-.18; add(sph(.3,0x212121),-2.6,5,-4.2); add(box(10,.3,3.4,0x4e342e),0,1.1,-4.2);
    const pads=["CHART", "CAPSULE", "PEN", "TRACE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x16222a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'BAROGRAPH TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BAROGRAPH TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CHART '+first+'/2 CAPSULE '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'CHART WRAPPED ON DRUM '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'ANEROID CAPSULES STACKED '+second+'/1'})}else{second=0;events.push({type:'judge',label:'CAPSULES WITH NO CHART TO WRITE ON'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'PEN TOUCHES PAPER'})}else events.push({type:'judge',label:'PEN REFUSED - DRUM STILL'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PRESSURE FALL TRACED'});finish(info,events)}else{second=0;events.push({type:'judge',label:'TRACED A FLAT LIE'})}}
      }
      last=on};
    return st}

  function buildGalvanometer(){
    const st=modernBase('galvanometer','Snake Galvanometer Mirror Spot','Wind the coil, hang the mirror, shunt the excess, read the light spot.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0x20083a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(1.5,1.5,2.2,0xb87333),-3.4,3.2,-4.2); for(let i=0;i<5;i++){const t=add(cyl(1.62,1.62,.18,0x8d5a2b),-3.4,2.4+i*.42,-4.2);} add(cyl(.05,.05,2.6,0xf5f0e1),-.6,4.6,-4.2); const mir=add(box(.12,1.3,1.3,0x90caf9,{emissive:0x1565c0,emissiveIntensity:.6}),-.6,3.2,-4.2); mir.rotation.y=.5; add(sph(.4,0xfdd835,{emissive:0x8d6e00,emissiveIntensity:.8}),-5.4,5.4,-4.2); add(box(.25,2.6,6.4,0xf5f0e1),4.6,3.4,-4.2); add(sph(.34,0xe53935,{emissive:0x7f0000,emissiveIntensity:.7}),4.4,3.9,-5.2);
    const pads=["COIL", "MIRROR", "SHUNT", "READ"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x20083a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'GALVANOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GALVANOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('COIL '+first+'/2 MIRROR '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'COIL TURNS WOUND '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'MIRROR HUNG ON FIBRE '+second+'/1'})}else{second=0;events.push({type:'judge',label:'MIRROR OVER AN EMPTY COIL'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'SHUNT DIVERTS EXCESS'})}else events.push({type:'judge',label:'SHUNT REFUSED - NOTHING SUSPENDED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'LIGHT SPOT READ TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'SPOT SLAMMED OFF SCALE'})}}
      }
      last=on};
    return st}

  function buildOdometer(){
    const st=modernBase('odometer','Snake Odometer Wheel Counter','Fit the road wheel, mesh the gear train, watch the carry, read the miles.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x37474f,{emissive:0x10181d,emissiveIntensity:0.18}),0,2.4,-4.2);
    const wh=add(cyl(1.9,1.9,.5,0x37474f),-4,3,-4.2); wh.rotation.x=Math.PI/2; for(let i=0;i<8;i++){const a=i/8*Math.PI*2; add(box(.24,1.7,.56,0x90a4ae),-4+Math.cos(a)*1.15,3+Math.sin(a)*1.15,-4.2);} for(let i=0;i<4;i++){const d=add(cyl(.95,.95,.8,0xc9a227),-.6+i*1.75,3.6,-4.2); d.rotation.z=Math.PI/2; add(box(.84,.5,.2,0x212121),-.6+i*1.75,4.45,-4.2);} add(box(11,.3,3.2,0x263238),0,1.05,-4.2);
    const pads=["WHEEL", "GEARS", "CARRY", "COUNT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x10181d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'ODOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ODOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WHEEL '+first+'/1 GEARS '+second+'/3 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'ROAD WHEEL FITTED '+first+'/1'})}
        else if(on===1){if(first>=1&&second<3){second++;events.push({type:'judge',label:'NUMBER DRUM MESHED '+second+'/3'})}else{second=0;events.push({type:'judge',label:'DRUMS MESHED TO NO WHEEL'})}}
        else if(on===2){if(second>=3){ready=true;events.push({type:'judge',label:'CARRY ROLLED 9 TO 0'})}else events.push({type:'judge',label:'CARRY REFUSED - TRAIN UNMESHED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'MILES READ TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'COUNTED WITHOUT THE HUNDREDS'})}}
      }
      last=on};
    return st}

  function buildShaduf(){
    const st=modernBase('shaduf','Snake Shaduf Counterweight Lift','Raise the frame, hang the clay weight, dip the bucket, pour the channel.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x2e7d32,{emissive:0x12351a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(.4,4.6,.4,0x8d5a2b),-1.6,3.2,-4.2); add(box(.4,4.6,.4,0x8d5a2b),1.6,3.2,-4.2); const pole=add(cyl(.13,.13,11,0xa1887f),0,5.2,-4.2); pole.rotation.z=Math.PI/2-.16; add(sph(.95,0x6d4c41),-4.9,4.4,-4.2); add(cyl(.06,.06,2.2,0x4e342e),4.9,3.6,-4.2); add(cyl(.8,.55,1.1,0x1e88e5),4.9,2,-4.2); add(box(6,.25,3,0x1565c0,{emissive:0x0d2c54,emissiveIntensity:.4}),3.6,1,-4.2);
    const pads=["FRAME", "WEIGHT", "BUCKET", "POUR"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x12351a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SHADUF TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SHADUF TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FRAME '+first+'/2 WEIGHT '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'PIVOT FRAME RAISED '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'CLAY WEIGHT HUNG '+second+'/1'})}else{second=0;events.push({type:'judge',label:'WEIGHT WITH NO FRAME TO HANG FROM'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'BUCKET DIPPED FULL'})}else events.push({type:'judge',label:'BUCKET REFUSED - POLE UNBALANCED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'CHANNEL POURED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'POURED AIR, CHANNEL DRY'})}}
      }
      last=on};
    return st}

  function buildCapstan(){
    const st=modernBase('capstan','Snake Capstan Rope Heave','Wrap the drum, set the pawl, heave the bars, hold the load fast.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xad1457,{emissive:0x33071c,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(1.6,1.9,3.6,0x6d4c41),0,3,-4.2); for(let i=0;i<3;i++){const t=add(cyl(1.78,1.78,.34,0xd7ccc8),0,2+i*.75,-4.2);} for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.4; const b=add(cyl(.11,.11,4.6,0x8d5a2b),Math.cos(a)*2.6,4.6,-4.2+Math.sin(a)*2.6); b.rotation.z=Math.PI/2; b.rotation.y=-a;} add(cyl(2.3,2.3,.35,0x37474f),0,1.15,-4.2); add(box(.5,.8,.3,0xc9a227),2.2,1.6,-4.2);
    const pads=["WRAP", "PAWL", "HEAVE", "HOLD"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x33071c);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CAPSTAN TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CAPSTAN TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WRAP '+first+'/3 PAWL '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'ROPE TURN WRAPPED '+first+'/3'})}
        else if(on===1){if(first>=3&&second<1){second++;events.push({type:'judge',label:'PAWL IN THE RATCHET '+second+'/1'})}else{second=0;events.push({type:'judge',label:'PAWL LOCKED AN EMPTY DRUM'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'BARS HEAVED ROUND'})}else events.push({type:'judge',label:'HEAVE REFUSED - ROPE SLIPS'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'LOAD HELD FAST'});finish(info,events)}else{second=0;events.push({type:'judge',label:'LOAD RAN BACK DOWN'})}}
      }
      last=on};
    return st}

  function buildHygrometer(){
    const st=modernBase('hygrometer','Snake Hygrometer Hair Stretch','Degrease the hair, tension the bundle, calibrate the dial, read the damp.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x00838f,{emissive:0x06333a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(.35,4.4,.35,0x6d4c41),-3.6,3,-4.2); add(box(.35,4.4,.35,0x6d4c41),3.6,3,-4.2); add(box(7.6,.35,.35,0x8d5a2b),0,5.1,-4.2); for(let i=0;i<7;i++){add(cyl(.035,.035,3.6,0xd7ccc8),-2.4+i*.8,3.2,-4.2);} const dial=add(cyl(1.25,1.25,.28,0xf3e5cf),4.6,2.2,-4.2); dial.rotation.x=Math.PI/2; const needle=add(box(.12,1.5,.12,0xb71c1c),4.6,2.5,-3.95); needle.rotation.z=-.7; add(sph(.42,0xc9a227),0,1.25,-4.2); add(box(8,.25,2.6,0x37474f),0,.95,-4.2);
    const pads=["HAIR", "TENSION", "CALIBRATE", "READ"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x06333a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'HYGROMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HYGROMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('HAIR '+first+'/2 TENSION '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'HAIR STRAND DEGREASED '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'COUNTERWEIGHT HUNG '+second+'/1'})}else{second=0;events.push({type:'judge',label:'TENSIONED GREASY HAIR'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'DIAL SET AT FULL DAMP'})}else events.push({type:'judge',label:'CALIBRATE REFUSED - HAIR SLACK'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'DAMPNESS READ TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ THE OIL, NOT THE AIR'})}}
      }
      last=on};
    return st}

  function buildManometer(){
    const st=modernBase('manometer','Snake Manometer Liquid Column','Fill the U tube, zero the meniscus, open the tap, read the height.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1565c0,{emissive:0x0a2a52,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(const sx of[-1,1]){add(cyl(.42,.42,4.6,0xb3e5fc,{transparent:true,opacity:.55}),sx*1.7,3.1,-4.2); add(cyl(.34,.34,sx<0?2.1:3.1,0x1e88e5,{emissive:0x0d47a1,emissiveIntensity:.35}),sx*1.7,sx<0?1.85:2.35,-4.2);} const bend=add(torus(1.7,.42,0xb3e5fc,{transparent:true,opacity:.55}),0,.95,-4.2); bend.rotation.z=Math.PI; add(box(.3,4.8,.3,0xc9a227),0,3.1,-4.7); for(let i=0;i<6;i++){add(box(1.1,.09,.09,0xf3e5cf),0,1.3+i*.72,-4.45);} const tap=add(cyl(.16,.16,2.4,0x8d5a2b),-3.4,5,-4.2); tap.rotation.z=Math.PI/2; add(sph(.34,0xb71c1c),-4.7,5,-4.2);
    const pads=["FILL", "ZERO", "TAP", "READ"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x0a2a52);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MANOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MANOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FILL '+first+'/1 ZERO '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'U TUBE FILLED '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'MENISCUS LEVELLED '+second+'/2'})}else{second=0;events.push({type:'judge',label:'ZEROED AN EMPTY TUBE'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'TAP OPEN, COLUMN MOVING'})}else events.push({type:'judge',label:'TAP REFUSED - NO ZERO'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'HEIGHT DIFFERENCE READ'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ A COLUMN AT REST'})}}
      }
      last=on};
    return st}

  function buildGyroscope(){
    const st=modernBase('gyroscope','Snake Gyroscope Gimbal Precession','Spin the rotor, free the gimbals, tilt the frame, watch it precess.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0x2a0a3d,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(.28,.5,1.8,0x37474f),0,1.6,-4.2); const outer=add(torus(2.15,.17,0xc9a227),0,3.7,-4.2); const inner=add(torus(1.72,.15,0x90a4ae),0,3.7,-4.2); inner.rotation.y=Math.PI/2.6; const rotor=add(cyl(1.35,1.35,.55,0x6a1b9a,{emissive:0x2a0a3d,emissiveIntensity:.45}),0,3.7,-4.2); rotor.rotation.x=Math.PI/2.4; const axle=add(cyl(.11,.11,4.4,0xd7ccc8),0,3.7,-4.2); axle.rotation.z=Math.PI/2.25; add(sph(.3,0xb71c1c),2.05,4.55,-4.2); add(box(6.4,.3,3,0x263238),0,.85,-4.2);
    const pads=["SPIN", "GIMBAL", "TILT", "PRECESS"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2a0a3d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'GYROSCOPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'GYROSCOPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SPIN '+first+'/3 GIMBAL '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'ROTOR SPUN UP '+first+'/3'})}
        else if(on===1){if(first>=3&&second<1){second++;events.push({type:'judge',label:'GIMBAL RINGS FREED '+second+'/1'})}else{second=0;events.push({type:'judge',label:'FREED A DEAD WHEEL'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'FRAME TORQUED SIDEWAYS'})}else events.push({type:'judge',label:'TILT REFUSED - ROTOR SLOW'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PRECESSION TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'TOPPLED LIKE A TOP'})}}
      }
      last=on};
    return st}

  function buildCottongin(){
    const st=modernBase('cottongin','Snake Cotton Gin Seed Comb','Feed the bolls, turn the saw drum, brush the lint, drop the seed.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xef6c00,{emissive:0x3d1e02,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(5.6,1.7,2.6,0x8d5a2b),-2.6,4.9,-4.2); for(let i=0;i<5;i++){add(sph(.48,0xf5f5f5),-4.4+i*.95,5.95,-4.2);} const drum=add(cyl(1.45,1.45,4.6,0x90a4ae),.4,3,-4.2); drum.rotation.z=Math.PI/2; for(let i=0;i<10;i++){const a=i/10*Math.PI*2; add(box(4.7,.16,.16,0x546e7a),.4,3+Math.cos(a)*1.5,-4.2+Math.sin(a)*1.5);} const brush=add(cyl(.8,.8,4.4,0xc9a227),3.1,4.3,-4.2); brush.rotation.z=Math.PI/2; add(box(3.4,.9,2.4,0x4e342e),.4,1.15,-4.2); for(let i=0;i<6;i++){add(sph(.17,0x3e2723),-.9+i*.5,1.75,-4.2);}
    const pads=["FEED", "SAWS", "BRUSH", "SEED"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3d1e02);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'COTTONGIN TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'COTTONGIN TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FEED '+first+'/2 SAWS '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'HOPPER LOADED '+first+'/2'})}
        else if(on===1){if(first>=2&&second<2){second++;events.push({type:'judge',label:'SAW DRUM TURNING '+second+'/2'})}else{second=0;events.push({type:'judge',label:'SAWS BIT EMPTY AIR'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'BRUSH STRIPPED THE LINT'})}else events.push({type:'judge',label:'BRUSH REFUSED - SAWS STILL'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SEED DROPPED CLEAN'});finish(info,events)}else{second=0;events.push({type:'judge',label:'SEED BALED BACK IN'})}}
      }
      last=on};
    return st}

  function buildWinnowing(){
    const st=modernBase('winnowing','Snake Winnowing Fan Chaff Toss','Thresh the sheaves, toss the grain, fan the chaff, sack the clean seed.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x9e9d24,{emissive:0x33350a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(9,.28,5.4,0xd7ccc8),0,.95,-4.2); for(let i=0;i<7;i++){const a=-.5+i*.17; const stalk=add(cyl(.05,.07,2.6,0xc9a227),-3.6,2.4,-5.4+i*.4); stalk.rotation.z=a; add(cone(.24,.85,0xe6c34a),-3.6-Math.sin(a)*1.35,3.75,-5.4+i*.4);} for(let i=0;i<14;i++){add(sph(.13,0xe6c34a),-.6+(i%5)*.55,2.2+((i*7)%4)*.55,-5.2+(i%3)*.9);} for(let i=0;i<8;i++){add(box(.55,.07,.14,0xf3e5cf),2.2+i*.42,2.6+((i*5)%3)*.5,-5+(i%4)*.7);} const sack=add(cyl(.95,1.2,2.1,0x8d5a2b),4.3,2,-3.4); add(torus(.95,.14,0x6d4c41),4.3,3.05,-3.4);
    const pads=["THRESH", "TOSS", "FAN", "SACK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x33350a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'WINNOWING TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'WINNOWING TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('THRESH '+first+'/2 TOSS '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'SHEAVES THRESHED '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'GRAIN TOSSED HIGH '+second+'/1'})}else{second=0;events.push({type:'judge',label:'TOSSED WHOLE EARS'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'CHAFF BLOWN DOWNWIND'})}else events.push({type:'judge',label:'FAN REFUSED - GRAIN GROUNDED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'CLEAN SEED SACKED'});finish(info,events)}else{second=0;events.push({type:'judge',label:'SACKED THE CHAFF TOO'})}}
      }
      last=on};
    return st}

  function buildTreadwheel(){
    const st=modernBase('treadwheel','Snake Treadwheel Crane Lift','Climb the wheel, wind the axle, dog the pawl, lower the stone.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0x1d100b,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(const sx of[-1,1]){const rim=add(torus(2.35,.2,0x8d5a2b),sx*1.55,3.5,-4.2); rim.rotation.y=Math.PI/2; for(let i=0;i<6;i++){const a=i/6*Math.PI*2; const spoke=add(cyl(.09,.09,4.5,0xa1887f),sx*1.55,3.5,-4.2); spoke.rotation.x=a;}} for(let i=0;i<8;i++){const a=i/8*Math.PI*2; add(box(3.1,.22,.5,0x6d4c41),0,3.5+Math.cos(a)*2.35,-4.2+Math.sin(a)*2.35);} const axle2=add(cyl(.42,.42,5.6,0x546e7a),0,3.5,-4.2); axle2.rotation.z=Math.PI/2; add(cyl(.06,.06,2.6,0xd7ccc8),3.6,2.6,-4.2); add(box(1.5,1.1,1.5,0x9e9e9e),3.6,1.15,-4.2); add(box(.5,.7,.3,0xc9a227),2.5,4.6,-4.2);
    const pads=["TREAD", "WIND", "PAWL", "LOWER"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x1d100b);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TREADWHEEL TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TREADWHEEL TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('TREAD '+first+'/3 WIND '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'WHEEL TURNING UNDERFOOT '+first+'/3'})}
        else if(on===1){if(first>=3&&second<1){second++;events.push({type:'judge',label:'HOIST ROPE WOUND '+second+'/1'})}else{second=0;events.push({type:'judge',label:'WOUND ONLY SLACK'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'PAWL DOGGED FAST'})}else events.push({type:'judge',label:'PAWL REFUSED - AXLE BARE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'STONE LOWERED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'STONE RAN AWAY DOWN'})}}
      }
      last=on};
    return st}

  function buildAnemometer(){
    const st=modernBase('anemometer','Snake Anemometer Cup Rotor','Free the cups, face the vane, time the turns, read the wind.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x00838f,{emissive:0x06333a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(.14,.2,3.4,0x546e7a),0,2.6,-4.2); for(let i=0;i<3;i++){const a=i/3*Math.PI*2; const arm=add(cyl(.06,.06,2.2,0x90a4ae),Math.cos(a)*1.1,4.35,-4.2+Math.sin(a)*1.1); arm.rotation.z=Math.PI/2; arm.rotation.y=-a; const cup=add(sph(.62,0xef5350),Math.cos(a)*2.2,4.35,-4.2+Math.sin(a)*2.2); cup.scale.set(1,.85,.7);} add(box(2.6,.12,.7,0xc9a227),-2.8,3.2,-4.2); add(box(.12,1.1,1.4,0x26a69a),-4,3.2,-4.2); add(cyl(.5,.7,.8,0x37474f),0,.9,-4.2);
    const pads=["CUPS", "VANE", "TIME", "READ"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x06333a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'ANEMOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'ANEMOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CUPS '+first+'/2 VANE '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'CUP OILED AND FREE '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'VANE SWUNG TRUE '+second+'/1'})}else{second=0;events.push({type:'judge',label:'VANE ACROSS THE WIND'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'COUNTING WINDOW OPEN'})}else events.push({type:'judge',label:'TIME REFUSED - ROTOR SEIZED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'WIND SPEED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ A GUESS, NOT A COUNT'})}}
      }
      last=on};
    return st}

  function buildPluviometer(){
    const st=modernBase('pluviometer','Snake Pluviometer Rain Gauge','Level the funnel, empty the bottle, catch the rain, measure the depth.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1565c0,{emissive:0x0a2a52,emissiveIntensity:0.18}),0,2.4,-4.2);
    const fun=add(cyl(2.1,.55,1.5,0x90a4ae),0,4.6,-4.2); add(torus(2.1,.09,0xc9a227),0,5.35,-4.2).rotation.x=Math.PI/2; add(cyl(.5,.5,2.2,0xb3e5fc,{transparent:true,opacity:.55}),0,2.6,-4.2); add(cyl(.4,.4,1.3,0x1e88e5,{emissive:0x0d47a1,emissiveIntensity:.35}),0,2.15,-4.2); for(let i=0;i<5;i++){add(box(.8,.08,.08,0xf3e5cf),.75,1.7+i*.45,-4.2);} for(const sx of[-1,1]){add(cyl(.09,.09,3.2,0x6d4c41),sx*1.9,2.4,-4.2);} add(box(5,.3,2.4,0x37474f),0,.85,-4.2);
    const pads=["LEVEL", "EMPTY", "CATCH", "MEASURE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x0a2a52);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PLUVIOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PLUVIOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LEVEL '+first+'/2 EMPTY '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'RIM LEVELLED TRUE '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'BOTTLE DRAINED DRY '+second+'/1'})}else{second=0;events.push({type:'judge',label:'EMPTIED A TILTED GAUGE'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'SHOWER CAUGHT CLEAN'})}else events.push({type:'judge',label:'CATCH REFUSED - BOTTLE FULL'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'RAINFALL DEPTH TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'MEASURED YESTERDAY TWICE'})}}
      }
      last=on};
    return st}

  function buildHeliostat(){
    const st=modernBase('heliostat','Snake Heliostat Sun Mirror','Polish the mirror, bisect the angle, track the sun, hold the beam.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xf9a825,{emissive:0x4a3200,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(.3,.5,2,0x37474f),-1.6,1.8,-4.2); const mir=add(box(3.2,2.4,.16,0xeceff1,{emissive:0xfff59d,emissiveIntensity:.5}),-1.6,3.9,-4.2); mir.rotation.z=.5; mir.rotation.y=-.4; add(box(3.5,2.7,.1,0xc9a227),-1.75,3.9,-4.35).rotation.z=.5; const beam=add(cyl(.16,.3,5.4,0xffee58,{transparent:true,opacity:.65,emissive:0xf9a825,emissiveIntensity:.8}),1.4,3.4,-4.2); beam.rotation.z=1.25; add(sph(.85,0xffd54f,{emissive:0xf9a825,emissiveIntensity:.9}),-4.4,5.6,-4.2); add(box(1.6,1.6,.2,0xb71c1c),3.9,2.2,-4.2); add(cyl(.55,.55,.18,0xf3e5cf),3.9,2.2,-4.05).rotation.x=Math.PI/2;
    const pads=["POLISH", "BISECT", "TRACK", "BEAM"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4a3200);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'HELIOSTAT TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'HELIOSTAT TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('POLISH '+first+'/1 BISECT '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'MIRROR FACE CLEAR '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'HALF ANGLE SET '+second+'/2'})}else{second=0;events.push({type:'judge',label:'BISECTED A DULL MIRROR'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'CLOCKWORK TURNING HALF RATE'})}else events.push({type:'judge',label:'TRACK REFUSED - ANGLE WHOLE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BEAM HELD TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'BEAM WALKED OFF TARGET'})}}
      }
      last=on};
    return st}

  function buildPeriscope(){
    const st=modernBase('periscope','Snake Periscope Mirror Tube','Align the top mirror, align the bottom, raise the tube, see over.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x455a64,{emissive:0x16232a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(1.1,4.6,1.1,0x546e7a),0,3.4,-4.2); add(box(2.2,1.1,1.1,0x37474f),.55,5.9,-4.2); add(box(2.2,1.1,1.1,0x37474f),-.55,1.15,-4.2); const m1=add(box(1.5,.1,1,0xeceff1,{emissive:0x90caf9,emissiveIntensity:.5}),.55,5.9,-4.2); m1.rotation.z=.78; const m2=add(box(1.5,.1,1,0xeceff1,{emissive:0x90caf9,emissiveIntensity:.5}),-.55,1.15,-4.2); m2.rotation.z=.78; add(box(7,1.8,.6,0x8d5a2b),0,1.7,-6.4); for(let i=0;i<6;i++){add(box(.9,.7,.65,0xa1887f),-3+i*1.2,2.95,-6.4);} add(sph(.4,0x66bb6a),3.4,4.6,-6.4);
    const pads=["TOP", "BOTTOM", "RAISE", "SEE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x16232a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PERISCOPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PERISCOPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('TOP '+first+'/1 BOTTOM '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'TOP MIRROR AT FORTY FIVE '+first+'/1'})}
        else if(on===1){if(first>=1&&second<1){second++;events.push({type:'judge',label:'MIRRORS PAIRED PARALLEL '+second+'/1'})}else{second=0;events.push({type:'judge',label:'BOTTOM PAIRED TO NOTHING'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'TUBE OVER THE PARAPET'})}else events.push({type:'judge',label:'RAISE REFUSED - VIEW TILTED'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'VIEW OVER TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'STARED AT THE WALL'})}}
      }
      last=on};
    return st}

  function buildMetronome(){
    const st=modernBase('metronome','Snake Metronome Pendulum Beat','Wind the spring, slide the weight, release the rod, hold the tempo.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0x2a0a3d,emissiveIntensity:0.18}),0,2.4,-4.2);
    const body=add(cyl(.4,2.1,4.4,0x6d4c41),0,3,-4.2); body.scale.z=.72; add(box(2.4,3.6,.18,0xf3e5cf),0,3.1,-3.35); const rod=add(cyl(.07,.07,3.6,0xc9a227),.5,3.6,-3.2); rod.rotation.z=-.32; add(box(.55,.8,.3,0xb71c1c),.95,4.6,-3.2).rotation.z=-.32; add(cyl(.3,.3,.25,0x37474f),0,1.5,-3.2).rotation.x=Math.PI/2; for(let i=0;i<5;i++){add(box(.7,.07,.07,0x4e342e),-.55,2.2+i*.65,-3.22);} add(box(4.6,.35,3,0x4e342e),0,.8,-4.2);
    const pads=["WIND", "WEIGHT", "RELEASE", "TEMPO"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2a0a3d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'METRONOME TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'METRONOME TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WIND '+first+'/3 WEIGHT '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(3,first+1);events.push({type:'judge',label:'SPRING TURN WOUND '+first+'/3'})}
        else if(on===1){if(first>=3&&second<1){second++;events.push({type:'judge',label:'WEIGHT AT THE MARK '+second+'/1'})}else{second=0;events.push({type:'judge',label:'WEIGHT SLID ON A DEAD ROD'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'ROD SWINGING EVEN'})}else events.push({type:'judge',label:'RELEASE REFUSED - NO SPRING'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TEMPO HELD TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'COUNTED SILENCE AS TEMPO'})}}
      }
      last=on};
    return st}

  function buildTuningfork(){
    const st=modernBase('tuningfork','Snake Tuning Fork Resonance Box','Strike the fork, seat it on the box, match the string, hear it ring.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xad1457,{emissive:0x3d0a24,emissiveIntensity:0.18}),0,2.4,-4.2);
    for(const sx of[-1,1]){add(cyl(.17,.17,2.9,0x90a4ae),sx*.55,4.4,-4.2); add(sph(.24,0xb0bec5),sx*.55,5.9,-4.2);} add(torus(.55,.17,0x90a4ae),0,2.95,-4.2).rotation.z=Math.PI; add(cyl(.14,.2,1.1,0x546e7a),0,2.3,-4.2); add(box(3.6,1.5,2.2,0x8d5a2b),0,1.35,-4.2); add(cyl(.62,.62,.16,0x263238),0,1.35,-3.05).rotation.x=Math.PI/2; const str=add(cyl(.035,.035,4.6,0xf3e5cf),3.1,3.4,-4.2); add(cyl(.3,.3,.8,0xc9a227),3.1,1.3,-4.2); add(sph(.34,0xef5350),-3.2,2.2,-4.2);
    const pads=["STRIKE", "BOX", "STRING", "RING"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3d0a24);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TUNINGFORK TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TUNINGFORK TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('STRIKE '+first+'/1 BOX '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'FORK RINGING CLEAN '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'BOX SINGING WITH IT '+second+'/2'})}else{second=0;events.push({type:'judge',label:'SEATED A SILENT FORK'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'STRING CREPT TO PITCH'})}else events.push({type:'judge',label:'STRING REFUSED - NO REFERENCE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'PITCH MATCHED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'TUNED TO A GUESS'})}}
      }
      last=on};
    return st}

  function buildTheremin(){
    const st=modernBase('theremin','Snake Theremin Antenna Field','Warm the tubes, raise the pitch hand, close the volume loop, sing untouched.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x5e35b1,{emissive:0x1e0a3d,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(4.8,1.5,2.4,0x6d4c41),0,1.3,-4.2); add(cyl(.07,.07,3.8,0xc9a227),2.1,3.9,-4.2); add(sph(.2,0xffd54f,{emissive:0xf9a825,emissiveIntensity:.7}),2.1,5.9,-4.2); const loop=add(torus(.95,.09,0xc9a227),-2.6,3.4,-4.2); loop.rotation.y=Math.PI/2; for(let i=0;i<3;i++){add(cyl(.3,.36,.9,0xff8a65,{emissive:0xbf360c,emissiveIntensity:.55}),-1+i,2.4,-4.2);} add(box(6.4,.3,3,0x37474f),0,.65,-4.2);
    const pads=["WARM", "PITCH", "VOLUME", "SING"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x1e0a3d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'THEREMIN TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'THEREMIN TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WARM '+first+'/2 PITCH '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'TUBES GLOWING STEADY '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'PITCH HAND FOUND '+second+'/1'})}else{second=0;events.push({type:'judge',label:'WARM REFUSED - COLD TUBES DRIFT'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'VOLUME LOOP OPEN'})}else events.push({type:'judge',label:'TOUCHED THE ROD AND KILLED IT'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'NOTE SUNG UNTOUCHED'});finish(info,events)}else{second=0;events.push({type:'judge',label:'VOLUME BEFORE PITCH IS A HUM'})}}
      }
      last=on};
    return st}

  function buildOscilloscope(){
    const st=modernBase('oscilloscope','Snake Oscilloscope Trace Graticule','Focus the beam, set the volts, lock the trigger, read the wave.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x2e7d32,{emissive:0x0a2a12,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(5.6,3.4,2.6,0x37474f),0,2.9,-4.2); add(box(3.6,2.6,.18,0x0d2818,{emissive:0x1b5e20,emissiveIntensity:.5}),-.7,3.1,-2.82); for(let i=0;i<5;i++){add(box(3.4,.05,.05,0x66bb6a),-.7,2.1+i*.5,-2.7); add(box(.05,2.4,.05,0x66bb6a),-2.2+i*.75,3.1,-2.7);} for(let i=0;i<9;i++){const w=add(box(.42,.09,.09,0xa5d6a7,{emissive:0x2e7d32,emissiveIntensity:.9}),-2.25+i*.4,3.1+Math.sin(i*1.1)*.75,-2.68); w.rotation.z=Math.cos(i*1.1)*.8;} for(let i=0;i<3;i++){add(cyl(.34,.34,.3,0xc9a227),1.9,4-i*1.05,-2.85).rotation.x=Math.PI/2;} add(box(6.6,.3,3.2,0x263238),0,.9,-4.2);
    const pads=["FOCUS", "VOLTS", "TRIGGER", "READ"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x0a2a12);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'OSCILLOSCOPE TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'OSCILLOSCOPE TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FOCUS '+first+'/1 VOLTS '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'BEAM SHARP ON THE GLASS '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'VOLTS PER DIVISION SET '+second+'/2'})}else{second=0;events.push({type:'judge',label:'FOCUS REFUSED - NO BEAM YET'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'TRIGGER LOCKED STILL'})}else events.push({type:'judge',label:'DIVISIONS COUNTED OFF A BLUR'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'WAVEFORM READ TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ A WALKING TRACE'})}}
      }
      last=on};
    return st}

  function buildSpectrometer(){
    const st=modernBase('spectrometer','Snake Spectrometer Prism Bench','Light the slit, collimate the beam, turn the prism, name the lines.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x0277bd,{emissive:0x062a3d,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(.9,1.1,1.6,0x37474f),-3.6,2.2,-4.2); add(sph(.42,0xffee58,{emissive:0xf9a825,emissiveIntensity:.9}),-3.6,3.3,-4.2); const col=add(cyl(.34,.5,2.6,0x546e7a),-1.7,3.1,-4.2); col.rotation.z=Math.PI/2; const pr=add(cyl(.05,1.15,1.9,0xb3e5fc,{transparent:true,opacity:.75,emissive:0x0277bd,emissiveIntensity:.35}),.4,3.1,-4.2); pr.rotation.y=.6; const cols=[0xef5350,0xffa726,0xffee58,0x66bb6a,0x42a5f5,0xab47bc]; cols.forEach((c,i)=>{const b=add(box(2.9,.13,.13,c,{emissive:c,emissiveIntensity:.7}),2.6,3.7-i*.24,-4.2); b.rotation.z=-.12-i*.05;}); add(box(8.6,.3,2.8,0x263238),0,1.1,-4.2);
    const pads=["SLIT", "COLLIM", "PRISM", "LINES"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x062a3d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'SPECTROMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'SPECTROMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SLIT '+first+'/1 COLLIM '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'SLIT LIT EVEN '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'BEAM PARALLEL AND TRUE '+second+'/2'})}else{second=0;events.push({type:'judge',label:'SLIT REFUSED - LAMP COLD'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'MINIMUM DEVIATION FOUND'})}else events.push({type:'judge',label:'PRISM TURNED ON A FAN OF LIGHT'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'ELEMENT NAMED BY ITS LINES'});finish(info,events)}else{second=0;events.push({type:'judge',label:'NAMED LINES THAT WERE NOT THERE'})}}
      }
      last=on};
    return st}

  function buildRefractometer(){
    const st=modernBase('refractometer','Snake Refractometer Prism Drop','Clean the prism, lay the drop, close the lid, read the shadow line.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x00838f,{emissive:0x06333a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(3.2,1.1,2.4,0x546e7a),-.8,1.5,-4.2); const lid=add(box(2.6,.28,1.9,0x90a4ae),-.8,2.9,-4.2); lid.rotation.z=.38; add(box(2.2,.16,1.6,0xb3e5fc,{transparent:true,opacity:.7,emissive:0x0277bd,emissiveIntensity:.3}),-.8,2.12,-4.2); add(sph(.4,0xffa726,{emissive:0xe65100,emissiveIntensity:.5}),-.8,2.35,-4.2); const eye=add(cyl(.42,.55,2.2,0x37474f),2.2,2.5,-4.2); eye.rotation.z=1.1; add(cyl(.5,.5,.22,0x263238),3.1,3.1,-4.2).rotation.z=1.1; add(box(6.8,.3,3,0x263238),0,.8,-4.2);
    const pads=["CLEAN", "DROP", "LID", "SHADOW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x06333a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'REFRACTOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'REFRACTOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('CLEAN '+first+'/2 DROP '+second+'/1 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(2,first+1);events.push({type:'judge',label:'PRISM FACE CLEAN '+first+'/2'})}
        else if(on===1){if(first>=2&&second<1){second++;events.push({type:'judge',label:'DROP SPREAD WITHOUT BUBBLES '+second+'/1'})}else{second=0;events.push({type:'judge',label:'CLEAN REFUSED - OLD SAMPLE DRY'})}}
        else if(on===2){if(second>=1){ready=true;events.push({type:'judge',label:'LID CLOSED EVEN'})}else events.push({type:'judge',label:'LID CLOSED ON A BUBBLE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SHADOW LINE READ TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ THE BUBBLE AS SUGAR'})}}
      }
      last=on};
    return st}

  function buildPyrometer(){
    const st=modernBase('pyrometer','Snake Pyrometer Filament Match','Sight the furnace, dim the filament, match the glow, read the heat.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xd84315,{emissive:0x3d1406,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(3.4,3.2,2.6,0x4e342e),-3.2,2.6,-4.2); add(cyl(.85,.85,.3,0xff7043,{emissive:0xd84315,emissiveIntensity:.95}),-3.2,2.9,-2.85).rotation.x=Math.PI/2; const tube=add(cyl(.5,.68,3.4,0x37474f),.9,3,-4.2); tube.rotation.z=Math.PI/2; add(torus(.55,.08,0xc9a227),2.7,3,-4.2).rotation.y=Math.PI/2; const fil=add(torus(.3,.05,0xffee58,{emissive:0xf9a825,emissiveIntensity:.9}),-.6,3,-3.55); add(box(1.8,1.2,1.6,0x546e7a),3.6,1.6,-4.2); add(box(9,.3,3,0x263238),0,.75,-4.2);
    const pads=["SIGHT", "DIM", "MATCH", "HEAT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3d1406);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'PYROMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'PYROMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SIGHT '+first+'/1 DIM '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'FURNACE IN THE SIGHTS '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'FILAMENT DIMMED TO THE GLOW '+second+'/2'})}else{second=0;events.push({type:'judge',label:'SIGHT REFUSED - LENS SMOKED'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'FILAMENT VANISHED TRUE'})}else events.push({type:'judge',label:'MATCHED A FILAMENT STILL BRIGHT'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TEMPERATURE READ HONEST'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ THE LAMP, NOT THE FURNACE'})}}
      }
      last=on};
    return st}

  function buildTachometer(){
    const st=modernBase('tachometer','Snake Tachometer Strobe Disc','Mark the shaft, flash the strobe, freeze the mark, count the speed.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0x2a0a3d,emissiveIntensity:0.18}),0,2.4,-4.2);
    const disc=add(cyl(1.9,1.9,.35,0x546e7a),-1.8,3.4,-4.2); disc.rotation.x=Math.PI/2; add(box(.45,1.5,.42,0xf5f5f5),-1.8,4.15,-4.2); add(cyl(.4,.4,.6,0xc9a227),-1.8,3.4,-4.2).rotation.x=Math.PI/2; add(box(1,2.6,1,0x37474f),-1.8,1.5,-4.2); add(box(2.2,1.6,1.8,0x263238),2.6,2.4,-4.2); add(sph(.55,0xfff9c4,{emissive:0xf9a825,emissiveIntensity:.85}),2.6,3.6,-4.2); for(let i=0;i<3;i++){add(cyl(.3,.3,.25,0xc9a227),1.9+i*.7,2,-3.25).rotation.x=Math.PI/2;} add(box(8.4,.3,3,0x263238),0,.7,-4.2);
    const pads=["MARK", "FLASH", "FREEZE", "SPEED"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2a0a3d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TACHOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TACHOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('MARK '+first+'/1 FLASH '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'SHAFT MARKED WHITE '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'STROBE FLASHING EVEN '+second+'/2'})}else{second=0;events.push({type:'judge',label:'MARK REFUSED - SHAFT GREASY'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'MARK FROZEN STILL'})}else events.push({type:'judge',label:'FREEZE CLAIMED ON A BLUR'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'TRUE SPEED COUNTED'});finish(info,events)}else{second=0;events.push({type:'judge',label:'COUNTED A MULTIPLE AS THE SPEED'})}}
      }
      last=on};
    return st}

  function buildPolarimeter(){
    const st=modernBase('polarimeter','Snake Polarimeter Sugar Tube','Fill the tube, turn the analyzer, find extinction, read the sugar.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x1565c0,{emissive:0xa2a4d,emissiveIntensity:0.18}),0,2.4,-4.2);
    const tube=add(cyl(.55,.55,6.4,0x81d4fa),0,3.1,-4.2); tube.rotation.z=Math.PI/2; add(cyl(.9,.9,.4,0xc9a227),-3.6,3.1,-4.2).rotation.z=Math.PI/2; add(cyl(.9,.9,.4,0x37474f),3.6,3.1,-4.2).rotation.z=Math.PI/2; add(sph(.6,0xfff9c4,{emissive:0xf9a825,emissiveIntensity:.8}),-4.6,3.1,-4.2); for(const x of[-2,2])add(box(.5,2.2,.5,0x263238),x,1.4,-4.2); add(box(9,.3,3,0x263238),0,.7,-4.2);
    const pads=["FILL", "TURN", "DARK", "SUGAR"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa2a4d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'POLARIMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'POLARIMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FILL '+first+'/1 TURN '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'TUBE FILLED NO BUBBLES '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'ANALYZER TURNED TO EXTINCTION '+second+'/2'})}else{second=0;events.push({type:'judge',label:'FILL REFUSED - BUBBLE IN THE TUBE'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'FIELD DARK TRUE'})}else events.push({type:'judge',label:'DARK CLAIMED IN BRIGHT FIELD'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SUGAR ANGLE READ HONEST'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ THE LAMP ANGLE, NOT SUGAR'})}}
      }
      last=on};
    return st}

  function buildViscometer(){
    const st=modernBase('viscometer','Snake Viscometer Falling Ball','Drop the ball, time the fall, mark the lines, name the thickness.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6d4c41,{emissive:0x2d1a10,emissiveIntensity:0.18}),0,2.4,-4.2);
    const tube=add(cyl(1.1,1.1,5.6,0xffcc80),0,3.4,-4.2); add(sph(.55,0x90a4ae),0,5.2,-4.2); for(const y of[4.4,2.6])add(torus(1.15,.07,0xc62828),0,y,-4.2).rotation.x=Math.PI/2; add(box(2.6,.5,2.6,0x37474f),0,.9,-4.2); add(cyl(.35,.35,1.4,0xc9a227),3.2,2.2,-4.2); add(box(8.4,.3,3,0x263238),0,.7,-4.2);
    const pads=["DROP", "TIME", "MARK", "THICK"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x2d1a10);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'VISCOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'VISCOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('DROP '+first+'/1 TIME '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'BALL DROPPED CENTRED '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'FALL TIMED BETWEEN MARKS '+second+'/2'})}else{second=0;events.push({type:'judge',label:'DROP REFUSED - BALL ON THE WALL'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'LOWER MARK CROSSED'})}else events.push({type:'judge',label:'MARK CLAIMED ABOVE THE LINE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'THICKNESS NAMED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'TIMED THE SPLASH, NOT THE FALL'})}}
      }
      last=on};
    return st}

  function buildCalorimeter(){
    const st=modernBase('calorimeter','Snake Calorimeter Bomb Vessel','Seal the bomb, fire the wire, watch the rise, count the heat.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xb71c1c,{emissive:0x3d0606,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(2,2,3.4,0x546e7a),0,2.8,-4.2); add(cyl(2.3,2.3,.5,0x37474f),0,4.7,-4.2); add(cyl(.3,.3,1.6,0xc9a227),0,5.6,-4.2); add(box(5.6,1.4,4.6,0x4fc3f7),0,1.1,-4.2); add(cyl(.18,.18,3,0xfff9c4,{emissive:0xf9a825,emissiveIntensity:.6}),3.4,3.4,-4.2); add(box(9,.3,3,0x263238),0,.7,-4.2);
    const pads=["SEAL", "FIRE", "RISE", "HEAT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3d0606);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'CALORIMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'CALORIMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SEAL '+first+'/1 FIRE '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'BOMB SEALED, NO LEAK '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'WIRE FIRED CLEAN '+second+'/2'})}else{second=0;events.push({type:'judge',label:'SEAL REFUSED - THREAD CROSSED'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'WATER RISE STEADY'})}else events.push({type:'judge',label:'RISE CLAIMED BEFORE FIRING'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'HEAT COUNTED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'COUNTED THE WIRE AS SAMPLE'})}}
      }
      last=on};
    return st}

  function buildMagnetometer(){
    const st=modernBase('magnetometer','Snake Magnetometer Torsion Fibre','Zero the fibre, twist the head, let it swing, read the field.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4527a0,{emissive:0x1a0f3d,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(.4,5.4,.4,0x37474f),-2.6,3.4,-4.2); add(box(.4,5.4,.4,0x37474f),2.6,3.4,-4.2); add(box(5.6,.4,.6,0x263238),0,6.1,-4.2); add(cyl(.06,.06,3.4,0xf5f5f5),0,4.3,-4.2); const mag=add(box(2.6,.45,.7,0xc62828),0,2.5,-4.2); add(box(1.3,.47,.72,0xf5f5f5),-.65,2.5,-4.2); add(cyl(.8,.8,.35,0xc9a227),0,6.5,-4.2); add(box(8.4,.3,3,0x263238),0,.7,-4.2);
    const pads=["ZERO", "TWIST", "SETTLE", "FIELD"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x1a0f3d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'MAGNETOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'MAGNETOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('ZERO '+first+'/1 TWIST '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'FIBRE ZEROED STILL '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'HEAD TWISTED TO THE MARK '+second+'/2'})}else{second=0;events.push({type:'judge',label:'ZERO REFUSED - IRON NEARBY'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'SWING SETTLED DOWN'})}else events.push({type:'judge',label:'SETTLE CLAIMED WHILE SWINGING'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'FIELD READ TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ THE TWIST BACKWARDS'})}}
      }
      last=on};
    return st}

  function buildNephelometer(){
    const st=modernBase('nephelometer','Snake Nephelometer Cloud Scatter','Darken the box, send the beam, catch the scatter, judge the haze.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x695c,{emissive:0x62d26,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(7,3.6,4.4,0x263238),0,2.9,-4.2); add(sph(.55,0xfff9c4,{emissive:0xf9a825,emissiveIntensity:.9}),-3,3.2,-4.2); const beam=add(cyl(.16,.3,5.6,0xfff59d,{emissive:0xf9a825,emissiveIntensity:.7}),0,3.2,-4.2); beam.rotation.z=Math.PI/2; add(cyl(.7,.9,1.2,0x37474f),.6,5.2,-4.2); for(let i=0;i<5;i++)add(sph(.22,0xb2dfdb),-1.6+i*.8,3.9-(i%2)*.7,-4.2); add(box(9,.3,3,0x1b2a30),0,.7,-4.2);
    const pads=["DARK", "BEAM", "SCATTER", "HAZE"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x62d26);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'NEPHELOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'NEPHELOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('DARK '+first+'/1 BEAM '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'BOX DARK AND SEALED '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'BEAM SENT STRAIGHT '+second+'/2'})}else{second=0;events.push({type:'judge',label:'DARK REFUSED - LID AJAR'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'SCATTER CAUGHT SIDEWAYS'})}else events.push({type:'judge',label:'SCATTER CLAIMED IN ROOM LIGHT'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'HAZE JUDGED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'JUDGED THE WINDOW, NOT THE AIR'})}}
      }
      last=on};
    return st}

  function buildBolometer(){
    const st=modernBase('bolometer','Snake Bolometer Heat Strip','Shade the strip, warm it gently, watch the drift, trust the signal.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xad1457,{emissive:0x38081e,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(4.6,2.8,3.4,0x37474f),0,2.6,-4.2); add(box(.18,1.8,1.4,0x212121),-1.2,2.8,-4.2); add(box(.18,1.8,1.4,0xf5f5f5),.4,2.8,-4.2); add(cyl(1,1,.35,0xc9a227),3.4,3,-4.2).rotation.z=Math.PI/2; add(sph(.6,0xffcc80,{emissive:0xef6c00,emissiveIntensity:.85}),4.6,3,-4.2); add(box(9,.3,3,0x263238),0,.7,-4.2);
    const pads=["SHADE", "WARM", "DRIFT", "SIGNAL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x38081e);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'BOLOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'BOLOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('SHADE '+first+'/1 WARM '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'STRIP SHADED TO ZERO '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'STRIP WARMING GENTLY '+second+'/2'})}else{second=0;events.push({type:'judge',label:'SHADE REFUSED - SUN ON THE CASE'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'DRIFT WATCHED PATIENT'})}else events.push({type:'judge',label:'DRIFT CLAIMED AS SIGNAL'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SIGNAL TRUSTED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'TRUSTED A HAND, NOT THE HEAT'})}}
      }
      last=on};
    return st}

  function buildDensimeter(){
    const st=modernBase('densimeter','Snake Densimeter Float Stem','Float the stem, settle the meniscus, read the scale, name the density.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x277bd,{emissive:0xa2e42,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(1.6,1.6,4.6,0x81d4fa),0,2.9,-4.2); add(cyl(.28,.28,4.2,0xf5f5f5),0,5.4,-4.2); add(sph(.85,0xc9a227),0,2.2,-4.2); for(let i=0;i<5;i++)add(box(.7,.09,.1,0x263238),0,4.2+i*.55,-3.85); add(box(8.4,.3,3,0x263238),0,.7,-4.2);
    const pads=["FLOAT", "SETTLE", "MENISCUS", "DENSITY"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xa2e42);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'DENSIMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DENSIMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FLOAT '+first+'/1 SETTLE '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'STEM FLOATING FREE '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'MENISCUS SETTLING STILL '+second+'/2'})}else{second=0;events.push({type:'judge',label:'FLOAT REFUSED - STEM TOUCHING GLASS'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'SCALE LINE TRUE'})}else events.push({type:'judge',label:'MENISCUS CLAIMED WHILE BOBBING'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'DENSITY NAMED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ THE BUBBLES, NOT THE LIQUID'})}}
      }
      last=on};
    return st}

  function buildEbulliometer(){
    const st=modernBase('ebulliometer','Snake Ebulliometer Boiling Point','Boil it steady, shield the thermometer, hold the plateau, read the point.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0xef6c00,{emissive:0x3d1c04,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(sph(1.9,0xffcc80),0,2.4,-4.2); add(cyl(.5,.5,3.6,0x81d4fa),0,5,-4.2); add(cyl(.14,.14,3,0xc62828),.9,4.6,-4.2); add(cyl(1.3,1.6,1,0x37474f),0,.9,-4.2); add(sph(.5,0xff7043,{emissive:0xef6c00,emissiveIntensity:.8}),0,1.6,-4.2); add(box(8.4,.3,3,0x263238),0,.55,-4.2);
    const pads=["BOIL", "REFLUX", "PLATEAU", "POINT"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x3d1c04);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'EBULLIOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'EBULLIOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('BOIL '+first+'/1 REFLUX '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'BOIL STEADY, NO BUMPING '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'REFLUX RING CLIMBING '+second+'/2'})}else{second=0;events.push({type:'judge',label:'BOIL REFUSED - CHIPS SPENT'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'PLATEAU HOLDING TRUE'})}else events.push({type:'judge',label:'PLATEAU CLAIMED ON A SPIKE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'BOILING POINT READ TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'READ THE BUMP, NOT THE BOIL'})}}
      }
      last=on};
    return st}

  function buildOsmometer(){
    const st=modernBase('osmometer','Snake Osmometer Membrane Cell','Fill the cell, stretch the membrane, watch the column, judge the pull.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x838f,{emissive:0x4323a,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(box(4.4,3,3.4,0x4fc3f7),-1.4,2.6,-4.2); add(box(.22,2.6,3,0xfff9c4),.9,2.6,-4.2); add(box(2.6,2,3.4,0x81d4fa),2.4,2.1,-4.2); add(cyl(.22,.22,4.4,0xf5f5f5),2.4,4.6,-4.2); add(cyl(.3,.3,1.6,0x1565c0),2.4,3.6,-4.2); add(box(9,.3,3,0x263238),0,.7,-4.2);
    const pads=["FILL", "MEMBRANE", "COLUMN", "PULL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x4323a);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'OSMOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'OSMOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('FILL '+first+'/1 MEMBRANE '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'CELL FILLED NO AIR '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'MEMBRANE STRETCHED TIGHT '+second+'/2'})}else{second=0;events.push({type:'judge',label:'FILL REFUSED - AIR IN THE CELL'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'COLUMN CLIMBING STEADY'})}else events.push({type:'judge',label:'COLUMN CLAIMED THROUGH A LEAK'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'OSMOTIC PULL JUDGED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'JUDGED THE LEAK, NOT THE PULL'})}}
      }
      last=on};
    return st}

  function buildTensiometer(){
    const st=modernBase('tensiometer','Snake Tensiometer Ring Pull','Level the ring, touch the surface, pull it slow, break the film.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x6a1b9a,{emissive:0x27083d,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(2.6,2.6,1.6,0x81d4fa),0,1.6,-4.2); const rg=add(torus(1.5,.09,0xf5f5f5),0,3.1,-4.2); rg.rotation.x=Math.PI/2; add(cyl(.06,.06,2.6,0xc9a227),0,4.6,-4.2); add(box(3.4,.5,1,0x37474f),0,6,-4.2); for(const x of[-1.4,1.4])add(box(.3,4.6,.3,0x263238),x,3.4,-4.2); add(box(8.4,.3,3,0x263238),0,.6,-4.2);
    const pads=["LEVEL", "TOUCH", "PULL", "FILM"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x27083d);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'TENSIOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'TENSIOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LEVEL '+first+'/1 TOUCH '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'RING LEVELLED TRUE '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'SURFACE TOUCHED GENTLE '+second+'/2'})}else{second=0;events.push({type:'judge',label:'LEVEL REFUSED - RING TILTED'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'FILM STRETCHING EVEN'})}else events.push({type:'judge',label:'FILM CLAIMED ON ONE SIDE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SURFACE TENSION WEIGHED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'WEIGHED THE TILT, NOT THE FILM'})}}
      }
      last=on};
    return st}

  function buildDilatometer(){
    const st=modernBase('dilatometer','Snake Dilatometer Expansion Bulb','Warm the bulb, chase the bubble, mark the thread, count the swell.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x2e7d32,{emissive:0xd3011,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(sph(1.7,0xa5d6a7),0,2.3,-4.2); add(cyl(.3,.3,4.6,0xf5f5f5),0,5.2,-4.2); add(cyl(.36,.36,1.8,0xc62828),0,4.4,-4.2); add(box(5.4,2.2,4,0x4fc3f7),0,1.6,-4.2); for(let i=0;i<4;i++)add(box(.8,.09,.1,0x263238),0,4.6+i*.6,-3.85); add(box(8.4,.3,3,0x263238),0,.55,-4.2);
    const pads=["WARM", "BUBBLE", "THREAD", "SWELL"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0xd3011);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'DILATOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'DILATOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('WARM '+first+'/1 BUBBLE '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'BULB WARMING EVEN '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'BUBBLE CHASED OUT '+second+'/2'})}else{second=0;events.push({type:'judge',label:'WARM REFUSED - BATH UNSTIRRED'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'THREAD MARKED TRUE'})}else events.push({type:'judge',label:'THREAD CLAIMED ON AIR'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'SWELL COUNTED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'COUNTED THE AIR, NOT THE SAMPLE'})}}
      }
      last=on};
    return st}

  function buildRheometer(){
    const st=modernBase('rheometer','Snake Rheometer Shear Plate','Load the plate, spin it slow, feel the drag, name the flow.');
    add(box(17,0.3,17,0x14202a),0,0.15,0);
    const hero=add(box(11,2.6,5,0x4e342e,{emissive:0x211009,emissiveIntensity:0.18}),0,2.4,-4.2);
    add(cyl(2.7,2.7,.5,0x90a4ae),0,1.5,-4.2); add(cyl(2.4,2.4,.45,0xffcc80),0,2.1,-4.2); add(cyl(2.7,2.7,.5,0x546e7a),0,2.7,-4.2); add(cyl(.35,.35,2.6,0xc9a227),0,4.2,-4.2); add(box(4.6,1.2,2.4,0x37474f),0,5.8,-4.2); add(box(8.4,.3,3,0x263238),0,.7,-4.2);
    const pads=["LOAD", "SPIN", "DRAG", "FLOW"].map((name,i)=>{const x=-6+i*4;ringAt(x,6,1.7,0x211009);
      const t=textSprite(name,'#ffffff',1.0);t.position.set(x,2,6);group.add(t);return{x}});
    let first=0,second=0,ready=false,done=0,round=0,msg=0,last=-1;
    const want=()=>round?5:3;
    const finish=(info,events)=>{done++;
      if(done>=want()){round++;done=0;
        events.push({type:'judge',label:'RHEOMETER TRUE, ROUND '+round+'/2'});
        if(round>=2){round=0;if(st.cool<info.t){st.cool=info.t+8;award(st,events,3,'RHEOMETER TRUE')}}}};
    st.update=(info,events)=>{const hw=headWorld(info.head);
      hero.material.emissiveIntensity=0.2;
      hero.rotation.z=Math.sin(info.t*1.9)*0.04;
      if(info.t>msg){msg=info.t+7;
        events.push({type:'judge',label:'DONE '+done+'/'+want()+' '+('LOAD '+first+'/1 SPIN '+second+'/2 '+(ready?'READY':'WAITING'))+' ROUND '+(round+1)+'/2'})}
      let on=-1;pads.forEach((p,i)=>{if(near(hw,p.x,6,1.7))on=i});
      if(on>=0&&on!==last){msg=0;
        if(on===0){first=Math.min(1,first+1);events.push({type:'judge',label:'PLATE LOADED EVEN '+first+'/1'})}
        else if(on===1){if(first>=1&&second<2){second++;events.push({type:'judge',label:'PLATE SPINNING SLOW '+second+'/2'})}else{second=0;events.push({type:'judge',label:'LOAD REFUSED - EDGE OVERFILLED'})}}
        else if(on===2){if(second>=2){ready=true;events.push({type:'judge',label:'DRAG FELT STEADY'})}else events.push({type:'judge',label:'DRAG CLAIMED PAST FRACTURE'})}
        else if(on===3){if(ready){first=0;second=0;ready=false;events.push({type:'judge',label:'FLOW NAMED TRUE'});finish(info,events)}else{second=0;events.push({type:'judge',label:'NAMED THE SPILL, NOT THE FLOW'})}}
      }
      last=on};
    return st}

  const builders={chess:buildChess,pong:buildPong,maze:buildMaze,
    falling:buildFalling,dice:buildDice,taiko:buildTaiko,
    breakout:buildBreakout,sokoban:buildSokoban,mines:buildMines,



    pinball:buildPinball,tower:buildTower,timeloop:buildTimeloop,pocket:buildPocket,joker:buildJoker,possess:buildPossess,bomb:buildBomb,stretch:buildStretch,audio:buildAudio,deck:buildDeck,bullet:buildBullet,portalboss:buildPortalBoss,perspective:buildPerspective,impossible:buildImpossible,mathkey:buildMathKey,slingshot:buildSlingshot,sonar:buildSonar,current:buildCurrent,escapement:buildEscapement,magnet:buildMagnet,vine:buildVine,floe:buildFloe,pollinate:buildPollinate,beam:buildBeam,switchyard:buildSwitchyard,vent:buildVent,shadow:buildShadow,sluice:buildSluice,constellation:buildConstellation,oven:buildOven,crevasse:buildCrevasse,sorting:buildSorting,pressure:buildPressure,kite:buildKite,smoker:buildSmoker,canallock:buildCanalLock,spotlight:buildSpotlight,irrigation:buildIrrigation,comet:buildComet,windmill:buildWindmill,mistvents:buildMistvents,domeslit:buildDomeslit,kilncones:buildKilncones,marketscale:buildMarketscale,seeddrill:buildSeeddrill,fireflyjar:buildFireflyjar,calving:buildCalving,marionette:buildMarionette,ladderheights:buildLadderheights,geargap:buildGeargap,ballast:buildBallast,abacus:buildAbacus,semaphore:buildSemaphore,fallow:buildFallow,trebuchet:buildTrebuchet,dyemix:buildDyemix,loom:buildLoom,ferryhaul:buildFerryhaul,curlingsweep:buildCurlingsweep,orrery:buildOrrery,sourdoughfold:buildSourdoughfold,accordion:buildAccordion,tuganchor:buildTuganchor,triangulate:buildTriangulate,pintumbler:buildPintumbler,typewriter:buildTypewriter,elevator:buildElevator,digbrush:buildDigbrush,origami:buildOrigami,pottery:buildPottery,graft:buildGraft,quench:buildQuench,icecore:buildIcecore,seismograph:buildSeismograph,turnstile:buildTurnstile,glassblow:buildGlassblow,centrifuge:buildCentrifuge,bookbinder:buildBookbinder,choir:buildChoir,auction:buildAuction,firebreak:buildFirebreak,sheepdog:buildSheepdog,avalanche:buildAvalanche,pianotune:buildPianotune,roundabout:buildRoundabout,tidalbore:buildTidalbore,bonsai:buildBonsai,boomerang:buildBoomerang,waggle:buildWaggle,tightrope:buildTightrope,echomoth:buildEchomoth,levee:buildLevee,anttrail:buildAnttrail,dominotopple:buildDominotopple,ikebana:buildIkebana,clepsydra:buildClepsydra,pressedflower:buildPressedflower,divingbell:buildDivingbell,dreamcatcher:buildDreamcatcher,docking:buildDocking,gelbands:buildGelbands,pcrcycle:buildPcrcycle,packetttl:buildPacketttl,planetarium:buildPlanetarium,ropebridge:buildRopebridge,calligraphy:buildCalligraphy, headway:buildHeadway, changering:buildChangering, lifostack:buildLifostack, morsekey:buildMorsekey, tacking:buildTacking, foucault:buildFoucault, braille:buildBraille, knitting:buildKnitting, organstops:buildOrganstops, greenwave:buildGreenwave, harmonics:buildHarmonics, astrolabe:buildAstrolabe, mycelium:buildMycelium, brewery:buildBrewery, falconry:buildFalconry, resurfacer:buildResurfacer, goko:buildGoko, fresnel:buildFresnel, lockstitch:buildLockstitch, hiveframe:buildHiveframe, funicular:buildFunicular, darkroom:buildDarkroom, cablestay:buildCablestay, espresso:buildEspresso, canopyflare:buildCanopyflare, turbineyaw:buildTurbineyaw, pushback:buildPushback, coxswain:buildCoxswain, firstlayer:buildFirstlayer, archerywind:buildArcherywind, deadreckon:buildDeadreckon, zdrag:buildZdrag, siphonhead:buildSiphonhead, seedstrat:buildSeedstrat, affinage:buildAffinage, tidegauge:buildTidegauge, annealing:buildAnnealing, lunardistance:buildLunardistance, reefing:buildReefing, marbling:buildMarbling, electroplate:buildElectroplate, compostheat:buildCompostheat, chocolatetemper:buildChocolatetemper, aquaponics:buildAquaponics, solderreflow:buildSolderreflow, snowmaking:buildSnowmaking, silkreeling:buildSilkreeling, bellfounding:buildBellfounding, fishweir:buildFishweir, seedvaultgerm:buildSeedvaultgerm, frescogiornata:buildFrescogiornata, ropewalklay:buildRopewalklay, reedthatching:buildReedthatching,drystone:buildDrystone, breastwheel:buildBreastwheel, fullingstocks:buildFullingstocks, icehouse:buildIcehouse, ciderpress:buildCiderpress, staddlestones:buildStaddlestones,hurdleweave:buildHurdleweave, saltpan:buildSaltpan, dovecote:buildDovecote, sawpit:buildSawpit, kipperhang:buildKipperhang, warrenmound:buildWarrenmound, parchmentherse:buildParchmentherse, besombind:buildBesombind, wheeltyre:buildWheeltyre, netmend:buildNetmend, rushlight:buildRushlight, saddlestitch:buildSaddlestitch, cooperadze:buildCooperadze, flaxretting:buildFlaxretting, charcoalclamp:buildCharcoalclamp, thatchspar:buildThatchspar, limekiln:buildLimekiln, millfurrow:buildMillfurrow, tinsolder:buildTinsolder, lastpeg:buildLastpeg, watergild:buildWatergild, boltrope:buildBoltrope, horncomb:buildHorncomb, willowsoak:buildWillowsoak, pewtermould:buildPewtermould, fletcher:buildFletcher, oakumdrive:buildOakumdrive, quernstone:buildQuernstone, maltfloor:buildMaltfloor, teaselnap:buildTeaselnap, pigmentstop:buildPigmentstop, madderdips:buildMadderdips, gearmesh:buildGearmesh, reheatwindow:buildReheatwindow, backsplice:buildBacksplice, saggarstack:buildSaggarstack, blackwork:buildBlackwork, balancepans:buildBalancepans, windveer:buildWindveer, canalpaddles:buildCanalpaddles, barkliquor:buildBarkliquor, drydockpump:buildDrydockpump, fretsawpierce:buildFretsawpierce, chainmeasure:buildChainmeasure, diviningfork:buildDiviningfork, skateedges:buildSkateedges, hopcure:buildHopcure, candledippairs:buildCandledippairs, peatbank:buildPeatbank, iceharvest:buildIceharvest, fogsignal:buildFogsignal, woolcard:buildWoolcard, frisketpress:buildFrisketpress, butterchurn:buildButterchurn, etchbite:buildEtchbite, spawnrun:buildSpawnrun, shearing:buildShearing, quillvoice:buildQuillvoice, pouncecartoon:buildPouncecartoon, windpump:buildWindpump, oilpress:buildOilpress, tomatostring:buildTomatostring, slatesplit:buildSlatesplit, potatoridge:buildPotatoridge, bellmethod:buildBellmethod, grindstone:buildGrindstone, coraclepitch:buildCoraclepitch, oysterrelay:buildOysterrelay, flintknap:buildFlintknap, kelpash:buildKelpash, leadcame:buildLeadcame, sundialalign:buildSundialalign, aeolianharp:buildAeolianharp, snowbridge:buildSnowbridge, raingarden:buildRaingarden, theodolite:buildTheodolite, onggi:buildOnggi, tidemill:buildTidemill, solarstill:buildSolarstill, vermibin:buildVermibin, rainbarrel:buildRainbarrel, mycebrick:buildMycebrick, saffron:buildSaffron, espalier:buildEspalier, hugelmound:buildHugelmound, wickbed:buildWickbed, seedtape:buildSeedtape, coldframe:buildColdframe, olla:buildOlla, bokashi:buildBokashi, shibori:buildShibori, kintsugi:buildKintsugi, heliograph:buildHeliograph, cyanotype:buildCyanotype, sashiko:buildSashiko, tatting:buildTatting, kumihimo:buildKumihimo, washi:buildWashi, gyotaku:buildGyotaku, mokuhanga:buildMokuhanga, nerikomi:buildNerikomi, temari:buildTemari, urushi:buildUrushi, cloisonne:buildCloisonne, marquetry:buildMarquetry, scrimshaw:buildScrimshaw, mokume:buildMokume, granulation:buildGranulation, filigree:buildFiligree, niello:buildNiello, repousse:buildRepousse, tarkashi:buildTarkashi, pietradura:buildPietradura, scagliola:buildScagliola, guilloche:buildGuilloche, champleve:buildChampleve, pliqueajour:buildPliqueajour, intaglio:buildIntaglio, cameo:buildCameo, damascene:buildDamascene, ikat:buildIkat, batik:buildBatik, lostwax:buildLostwax, polelathe:buildPolelathe, sgraffito:buildSgraffito, encaustic:buildEncaustic, millefiori:buildMillefiori, lampwork:buildLampwork, hedgelaying:buildHedgelaying, coppice:buildCoppice, basketry:buildBasketry, patedeverre:buildPatedeverre, brickmould:buildBrickmould, corkstrip:buildCorkstrip, feltroll:buildFeltroll, goldpan:buildGoldpan, mapletap:buildMapletap, soapcure:buildSoapcure, indigovat:buildIndigovat, bobbinlace:buildBobbinlace, birchtar:buildBirchtar, rushseat:buildRushseat, scythepeen:buildScythepeen, hornbook:buildHornbook, waxtablet:buildWaxtablet, sprangframe:buildSprangframe, nalbinding:buildNalbinding, tabletweave:buildTabletweave, dropspindle:buildDropspindle, plysplit:buildPlysplit, intarsia:buildIntarsia, micromosaic:buildMicromosaic, tapacloth:buildTapacloth, katazome:buildKatazome, furoshiki:buildFuroshiki, kogin:buildKogin, kumiko:buildKumiko, keumboo:buildKeumboo, suminagashi:buildSuminagashi, trapunto:buildTrapunto, steambend:buildSteambend, hairpinlace:buildHairpinlace, caneweb:buildCaneweb, foredge:buildForedge, eglomise:buildEglomise, quilling:buildQuilling, lithostone:buildLithostone, woodengrave:buildWoodengrave, drypoint:buildDrypoint, mezzotint:buildMezzotint, aquatint:buildAquatint, softground:buildSoftground, collagraph:buildCollagraph, monotype:buildMonotype, sextant:buildSextant, linotype:buildLinotype, dryplate:buildDryplate, pianoroll:buildPianoroll, armillary:buildArmillary, planimeter:buildPlanimeter, pantograph:buildPantograph, harmonograph:buildHarmonograph, kaleidoscope:buildKaleidoscope, sliderule:buildSliderule, stereoscope:buildStereoscope, zoetrope:buildZoetrope, thaumatrope:buildThaumatrope, phenakistoscope:buildPhenakistoscope, praxinoscope:buildPraxinoscope, cameraobscura:buildCameraobscura, magiclantern:buildMagiclantern, diorama:buildDiorama, quipu:buildQuipu, barograph:buildBarograph, galvanometer:buildGalvanometer, odometer:buildOdometer, shaduf:buildShaduf, capstan:buildCapstan, hygrometer:buildHygrometer, manometer:buildManometer, gyroscope:buildGyroscope, cottongin:buildCottongin, winnowing:buildWinnowing, treadwheel:buildTreadwheel,anemometer:buildAnemometer,pluviometer:buildPluviometer,heliostat:buildHeliostat,periscope:buildPeriscope,metronome:buildMetronome,tuningfork:buildTuningfork,theremin:buildTheremin,oscilloscope:buildOscilloscope,spectrometer:buildSpectrometer,refractometer:buildRefractometer,pyrometer:buildPyrometer,tachometer:buildTachometer,polarimeter:buildPolarimeter,viscometer:buildViscometer,calorimeter:buildCalorimeter,magnetometer:buildMagnetometer,nephelometer:buildNephelometer,bolometer:buildBolometer,densimeter:buildDensimeter,ebulliometer:buildEbulliometer,osmometer:buildOsmometer,tensiometer:buildTensiometer,dilatometer:buildDilatometer,rheometer:buildRheometer};
  return{
    group,
    get state(){return state},
    start(mode){
      const kind=kindOf(mode);
      clear();
      if(!kind||!builders[kind]){group.visible=false;return null}
      builtKind=kind;state=builders[kind]();state.tempo=tempoOf(mode);group.visible=true;
      return state},
    stop(){clear();group.visible=false},
    setVisible(v){group.visible=!!v&&!!state},
    tap(side,head){
      const events=[];
      if(state&&state.tap)state.tap(side,head,events);
      return events},
    update(info){
      const events=[];
      if(!state)return events;
      group.visible=true;
      state.update({...info,dt:clamp((info.dt||0)*(state.tempo||1),0,.07)},events);
      return events},
  };
}
