
let countriesData = [];
let filteredCountries = [];


const countryContinents = {
    'Grecia': 'Europa',
    'Italia': 'Europa',
    'México': 'América',
    'España': 'Europa',
    'Portugal': 'Europa',
    'Turquía': 'Europa',
    'Indonesia': 'Asia',
    'Francia': 'Europa',
    'Japón': 'Asia',
    'China': 'Asia'
};


const countryTypes = {
    'Grecia': 'mediterranea',
    'Italia': 'mediterranea',
    'México': 'latina',
    'España': 'mediterranea',
    'Portugal': 'mediterranea',
    'Turquía': 'mediterranea',
    'Indonesia': 'asiatica',
    'Francia': 'mediterranea',
    'Japón': 'asiatica',
    'China': 'asiatica'
};

// Imágenes por país (archivos en el mismo directorio)
const countryImages = {
    'China': 'china.jpg',
    'España': 'españa.jpg',
    'Francia': 'francia.jpg',
    'Grecia': 'grecia.jpg',
    'Indonesia': 'indonesia.jpg',
    'Italia': 'italia.jpg',
    'Japón': 'japon.jpg',
    'México': 'mexico.jpg',
    'Portugal': 'portugal.jpg',
    'Turquía': 'turquia.jpg'
};

// Videos por país (YouTube IDs)
const countryVideos = {
    'Grecia': ['HCfomqHO4b8'],
    'Italia': ['hL41ab0rIds'],
    'México': ['RFcRZz1NHJI'],
    'España': ['u5HNOoi-RSA'],
    'Portugal': ['ruOUTDzF5zY'],
    'Turquía': ['L0B5n5kvHN8'],
    'Indonesia': ['hLaGkuk-cPY'],
    'Francia': ['YocZx5DwEgo'],
    'Japón': ['3O3XL6WLyGQ'],
    'China': ['UIgqTM_aBOM']
};


const INFO_TEXT = `Introducción

Esta guía describe las 10 mejores gastronomías del mundo (ranking de 1 a 10) según criterios internacionales (como TasteAtlas)
tasteatlas.com
. Está orientada a turistas interesados en la cultura culinaria de cada país. Para cada destino se presenta una breve introducción de su cocina, los platos representativos (con ingredientes), su historia, ciudades donde disfrutar la gastronomía local, restaurantes recomendados y opciones de alojamiento (económico, medio y lujo).

1. Grecia (1º lugar)
Introducción general

La cocina griega es una de las más típicas del Mediterráneo, influenciada por la geografía e historia del país
es.wikipedia.org
. Utiliza abundantemente ingredientes frescos como aceite de oliva, trigo, vegetales (tomate, berenjena, pimientos, pepino) y queso feta
es.wikipedia.org
. Es famosa por sus meze (entrantes compartidos) y por equilibrar sabores simples y sanos en platos caseros y festivos.

Platos representativos

Tzatziki: salsa o dip frío a base de yogur griego, pepino rallado y ajo
es.wikipedia.org
. Se suele servir como acompañamiento o entrada.

Moussaka: pastel horneado de berenjena, carne picada de cordero o vaca y salsa bechamel. Es un plato emblemático de capas alternadas de berenjena y carne.

Souvlaki: brochetas de carne (cerdo, pollo o cordero) a la parrilla, a menudo servidas en pan pita con tomate, cebolla y salsa tzatziki
es.wikipedia.org
.

Ensalada griega (horiatiki): mezcla fresca de tomate, pepino, pimiento, cebolla y queso feta, aliñada con orégano y abundante aceite de oliva.

Breve historia gastronómica

La cocina griega tiene raíces milenarias. Desde la Antigua Grecia usaban ingredientes sencillos y saludables (trigo, aceite de oliva, uvas, pescado)
iliosrestaurante.com.mx
. A lo largo de los siglos fue enriquecida por influencias romanas y otomanas
iliosrestaurante.com.mx
, pero siempre conservando su tradición mediterránea. En 2010 la dieta tradicional de la Grecia continental fue declarada Patrimonio Inmaterial por la UNESCO.

Ciudades recomendadas para explorar su cocina

Atenas: capital vibrante con numerosos mercados (como el de Varvakios) y tabernas donde probar souvlaki o moussaka
kuzinavlc.com
.

Tesalónica: ciudad famosa por su cocina regional abundante y creativa
panoramagriego.gr
; destaque el mercado de Modiano y especialidades como bougatsa (hojaldre relleno) y gyros.

Santorini: isla conocida por vinos locales, tomates cherry y restaurantes con vistas al mar.

Creta (Heraklion): región de tradición culinaria con aceite de oliva de alta calidad, quesos artesanales y platos con hierbas aromáticas
kuzinavlc.com
.

Restaurantes destacados

Arcadia (Atenas): taberna cerca de la Acrópolis que ofrece platos tradicionales griegos con toque moderno
viajeroscallejeros.com
.

To Kafeneio (Atenas, Plaka): restaurante familiar en barrio histórico, célebre por su moussaka y souvlaki caseros
cometeelmundo.net
.

Point-A Bar & Restaurant (Atenas): rooftop del hotel Herodion con vista a la Acrópolis; cocina mediterránea gourmet en un ambiente elegante
cometeelmundo.net
.

Hoteles recomendados

Económico: Acropolis View Hostel (Atenas), alojamiento simple cerca de Monastiráki.

Mediano: Athens Gate Hotel (Atenas), hotel 4★ con terraza frente al templo de Zeus.

Lujo: Hotel Grande Bretagne (Atenas), palacio 5★ histórico frente a la Plaza Sintagma
marriott.com
.

2. Italia (2º lugar)
Introducción general

La gastronomía italiana es famosa por su gran diversidad regional y tradición. Se basa en ingredientes de calidad: aceite de oliva, tomates, pasta, quesos y vinos
es.wikipedia.org
es.wikipedia.org
. Sus platos clásicos (pizza, pasta, risotto, gelato) son reconocidos mundialmente
es.wikipedia.org
. Cada región aporta recetas únicas heredadas de antiguas tradiciones campesinas y medievales (por ejemplo, la polenta en el norte y la pizza en el sur). Es también el mayor productor mundial de vino y cuenta con la mayor variedad de quesos en el mundo
es.wikipedia.org
.

Platos representativos

Pizza napolitana (Margherita): masa fina con tomate San Marzano, mozzarella (fresca o de búfala) y albahaca
es.wikipedia.org
.

Espaguetis al pomodoro o carbonara: pasta servida con salsa de tomate fresco (y albahaca) o con huevos, queso Pecorino y panceta (carbonara).

Risotto alla milanese: arroz cremoso cocinado con caldo y azafrán, típico de Milán.

Tiramisu: postre en capas de bizcocho empapado en café y crema de queso mascarpone, espolvoreado con cacao.

Breve historia gastronómica

La cocina italiana se formó con influencias antiguas: griegas y romanas aportaron el uso de cereales (pasta, polenta), mientras que la presencia islámica introdujo ingredientes como el arroz. Tras la llegada de ingredientes americanos en el siglo XVI (tomate, papa, maíz), muchos platos clásicos se redescubrieron, por ejemplo las salsas de tomate para la pasta
bonviveur.com
bonviveur.com
. En 2010 la dieta mediterránea (con raíces italianas) fue declarada Patrimonio Inmaterial de la Humanidad.

Ciudades recomendadas para explorar su cocina

Nápoles: cuna de la pizza y especialidades napolitanas (la sfogliatella dulce). Fue votada "capital gastronómica mundial" por TasteAtlas
es.italiani.it
.

Milán: capital lombarda famosa por el risotto alla milanese y la cotoletta milanesa
es.italiani.it
. También ofrece alta cocina innovadora.

Bolonia: corazón de Emilia-Romagna, conocida por su pasta fresca (tortellini, tagliatelle con ragú boloñés)
es.italiani.it
. Aquí destaca la tradición de ingredientes de calidad.

Roma: la capital ofrece especialidades como la pasta carbonara, cacio e pepe y el buen panart (pizza al taglio).

Florencia: famosa por la bistecca alla fiorentina (jugosa chuleta a la parrilla) y vinos toscanos.

Restaurantes destacados

La Pergola (Roma): restaurante 3★ Michelin en el hotel Rome Cavalieri; cocina de autor del chef Heinz Beck con vistas panorámicas
bonviveur.com
.

Enrico Bartolini al Mudec (Milán): cocina creativa en el Museo de las Culturas, a cargo del prestigioso chef Bartolini
bonviveur.com
.

Enoteca Pinchiorri (Florencia): restaurante legendario 3★, enfoque en productos toscanos y menú de alta cocina
bonviveur.com
.

Hoteles recomendados

Económico: Hotel Colombo (Roma), hospedaje sencillo en el centro histórico.

Mediano: Hotel World Traveller (Milán), 3★ cómodo en barrio céntrico.

Lujo: Rome Cavalieri, Waldorf Astoria (Roma), palacio 5★ con jardines, spa y restaurante de 3★ Michelin (La Pergola)
bonviveur.com
.

3. México (3º lugar)
Introducción general

La cocina mexicana es colorida y muy variada, resultado de siglos de historia
es.wikipedia.org
. Tiene raíces prehispánicas (maíz, chile, frijol, calabaza) enriquecidas luego por la cocina española colonial
es.wikipedia.org
es.wikipedia.org
. En 2010 fue declarada Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO. Con abundantes especias, hierbas (cilantro, epazote), chiles y productos recién llegados del Nuevo Mundo, la gastronomía mexicana destaca por su equilibrio de sabores (dulce-picante-salado) y su contexto familiar y festivo
es.wikipedia.org
.

Platos representativos

Tacos: Tortillas de maíz o harina rellenas de guisos variados (carne asada, carnitas, pollo al pastor, cochinita pibil, etc.), acompañados de salsas, cebolla, cilantro y lima
worldpackers.com
. Los tacos son el platillo más conocido de México y se encuentran desde puestos callejeros hasta restaurantes gourmet
worldpackers.com
.

Tamales: Masa de maíz sazonada, rellena (de carne, chiles, fruta o dulce) y cocida al vapor en hoja de maíz o plátano
worldpackers.com
. Hay muchas variantes regionales: tamales verdes, rojos, de dulce, etc. En Oaxaca se suele acompañar con chocolate caliente.

Mole poblano: Compleja salsa espesa típica de Puebla, hecha con una mezcla de chiles secos, especias y chocolate amargo, que suele servirse sobre pollo o pavo. Es un plato representativo de celebraciones.

Pozole: Sopa espesa de granos de maíz guisado con carne (pollo o cerdo) y acompañamientos (rábanos, lechuga, orégano, limón). Muy popular en festividades.

Breve historia gastronómica

La cocina actual proviene en gran parte de la tradición prehispánica, donde el maíz y el chile eran centrales
es.wikipedia.org
es.wikipedia.org
. Con la colonización española llegaron ingredientes (trigo, arroz, carne de cerdo, especias mediterráneas) y técnicas europeas, dando origen a platos mestizos. A lo largo de los siglos también influyeron otras cocinas (africana, asiática). En fechas clave (haciendas, mercados tradicionales) la comida mexicana integró sabores únicos que hoy enamoran a locales y visitantes.

Ciudades recomendadas para explorar su cocina

Ciudad de México: megaciudad gastronómica con mercados (La Merced, San Juan), taquerías famosas (tacos al pastor) y alta cocina mexicana (Pujol, Quintonil).

Oaxaca de Juárez: centro culinario de moles y tortillas; destaca el mole negro, quesillo, tlayudas y el mezcal artesanal. Ideal para mercados como Benito Juárez y festivales.

Puebla: cuna del mole poblano y de los chiles en nogada (chile relleno cubierto con salsa de nuez). Su centro histórico es patrimonio gastronómico.

Mérida (Yucatán): región de cochinita pibil, salbutes y sopa de lima. Bazar Lucas de Gálvez y festivales locales reflejan la fusión maya-española.

Restaurantes destacados

Pujol (CDMX): restaurante de Enrique Olvera, en la lista mundial de los mejores; reinventa platos mexicanos con creatividad (como tacos al pastor de lubina o mole madre)
elpais.com
.

Quintonil (CDMX): creado por Jorge Vallejo (ex-cocina de Pujol), ofrece cocina contemporánea mexicana con ingredientes locales (sus tortillas de espinaca o croquetas de quelite)
elpais.com
.

Contramar (CDMX): célebre por sus platillos de mariscos frescos (tostadas de atún, pescado a la talla). Ubicado en la Condesa, es ideal para comida informal de día.

Hoteles recomendados

Económico: Selina Mexico City Downtown (albergue céntrico en la Ciudad de México).

Medio: Hotel Geneve (CDMX, 4★ clásico cerca de Reforma).

Lujo: Four Seasons Hotel Mexico City (ciudad de México, 5★ con spa y restaurante).

4. España (4º lugar)
Introducción general

La gastronomía española se caracteriza por su enorme variedad regional (mar, montaña) y uso de ingredientes locales: aceite de oliva, ajo, pimentón, embutidos y jamones curados
es.wikipedia.org
. Platos como la paella, la tortilla española o el jamón ibérico reflejan tradiciones agrícolas y festivas. El uso de especias como el azafrán y el pimentón rojo le da su color distintivo
es.wikipedia.org
. La cocina española moderna también es líder mundial gracias a sus chefs de vanguardia.

Platos representativos

Paella Valenciana: plato arrocero cocido en paellera con azafrán, verduras y carnes (pollo, conejo) o mariscos
es.wikipedia.org
. Es emblemática del levante español.

Tortilla de patatas: tortilla gruesa de huevo con abundante papa (y opcionalmente cebolla), servida como tapas o plato principal.

Jamón ibérico: delicado jamón curado de cerdos ibéricos de bellota; se corta en finas lonchas para acompañar comidas o tapas.

Gazpacho andaluz: sopa fría de tomate, pepino, pimiento, aceite y ajo, refrescante en verano.

Pulpo a la gallega: pulpo cocido servido con pimentón y aceite sobre patatas cocidas (tradición de Galicia).

Breve historia gastronómica

La cocina española se nutrió de culturas prerromanas e influencias árabes (uso de especias, arroz), luego incorporó productos americanos (tomate, patata, maíz) tras el siglo XVI. Cada región desarrolló recetas propias basadas en su entorno (pescados en costa, embutidos en montañas). En 2010 la dieta mediterránea fue declarada Patrimonio Inmaterial por la UNESCO, en la que España contribuye con varios de sus ingredientes y platos tradicionales.

Ciudades recomendadas para explorar su cocina

San Sebastián: capital del pintxo y la alta cocina vasca (restaurantes premiados mundialmente). Pintxos de chuleta, anchoa o queso en bares emblemáticos.

Barcelona: combina tapas catalanas (como pa amb tomàquet) con cocina de autor; mercados como La Boqueria e itinerarios de tapas por El Born.

Madrid: mescolanza de toda España; famosos locales de cocido madrileño, bocadillos de calamares, y restaurantes de chefs famosos.

Valencia: origen de la paella; excelente huerta para verduras y naranjas, y cocina de arroces de toda clase.

Sevilla / Córdoba: exquisitos gazpachos, jamón de Jabugo (Huelva) y salmorejo; comidas al fresco en patios andaluces.

Restaurantes destacados

DiverXO (Madrid): restaurante 3★ Michelin de David Muñoz, cocina extremadamente creativa y ecléctica.

Arzak (San Sebastián): pionero de la cocina vasca de vanguardia, mantiene 3★ Michelin con la chef Elena Arzak.

Tickets (Barcelona): gastrobar de los hermanos Adrià, famoso por tapas modernas y degustaciones lúdicas.

Hoteles recomendados

Económico: Hostal Mare Nostrum (Barcelona), alojamiento básico en el centro.

Medio: Hotel Catalonia Catedral (Sevilla), 4★ con encanto tradicional andaluz.

Lujo: Hotel Ritz (Madrid), clásico palacio 5★ frente al Retiro.

5. Portugal (5º lugar)
Introducción general

La cocina portuguesa combina el legado mediterráneo con fuerte énfasis en el mar: pescados y mariscos frescos (bacalao, sardinas, almejas) están por doquier. Emplea legumbres, verduras y aceite de oliva como bases
es.wikipedia.org
. Destacan guisos sabrosos (como el cozido à portuguesa) y platos cocinados en cataplana (olla de cobre). Los postres son famosos (pasteles de nata de Belém). El resultado es una cocina sencilla pero de sabores profundos, ligada a la dieta atlántica y reflejo de su herencia romana, musulmana y colonial (especias).

Platos representativos

Bacalao a Bras: bacalao desmenuzado mezclado con patatas paja, huevo revuelto y cebolla. Platillo clásico hecho con el pescado salado favorito de Portugal.

Pastéis de nata: tartaletas de masa hojaldrada rellenas de crema pastelera, espolvoreadas con canela. Delicia originalmente de Belém, hoy símbolo nacional.

Francesinha: sándwich típico de Oporto relleno de embutidos y carnes, bañado en salsa de tomate con cerveza.

Cataplana de marisco: guiso de almejas, camarones y pescado cocidos en el recipiente de cataplana con cebolla, tomate y cilantro. Representativo del Algarve.

Breve historia gastronómica

La cocina portuguesa refleja la dieta mediterránea costera y la influencia de su imperio: de los viajes coloniales llegaron especias (pimienta, clavo), azúcar y nuevos cultivos (cacao, café). Desde siempre destacaron la conservación en salazón (como el bacalao) y la elaboración de embutidos (alheiras, chorizos). La tradición católica y el clima atlántico moldearon también festividades culinarias (p. ej., aceite de oliva de Azeitão para sopas y quesos regionales).

Ciudades recomendadas para explorar su cocina

Lisboa: capital llena de tabernas (tascas) y mercados (como el Mercado da Ribeira), donde degustar bacalao, pasteis de nata y vinos portugueses.

Oporto: ciudad del norte donde probar la francesinha y visitar bodegas de vino de Oporto. El barrio de Ribeira tiene excelentes marisquerías.

Coimbra / Tomar: famoso por el leitão à Bairrada (lechón asado) y sus restaurantes rurales.

Faro (Algarve): excelente pescados frescos a la brasa (sardinas, atún), mariscos y el uso de cítricos.

Restaurantes destacados

Belcanto (Lisboa): restaurante del chef José Avillez (2★ Michelin) que reinventa la tradición con técnicas modernas.

Ocean (Cascais, cerca de Lisboa): cocina de mar contemporánea en un elegante establecimiento 2★ Michelin con vistas al Atlántico.

Casa de Chá da Boa Nova (Leça da Palmeira): restaurante 2★ diseñado por Siza Vieira, especializado en pescado fresco.

Hoteles recomendados

Económico: Be Lisbon Hostel (Lisboa), hostal céntrico con encanto.

Medio: Hotel Ibis Lisboa Centro (Lisboa), 3★ cómodo y bien ubicado.

Lujo: Four Seasons Hotel Ritz Lisbon (Lisboa), hotel 5★ con vista a la ciudad.

6. Turquía (6º lugar)
Introducción general

La gastronomía turca es muy diversa y especiada, con un fuerte aporte de carnes (cordero, pollo) y vegetales asados. Emplea ampliamente hierbas y especias (como el comino y el pimentón) y técnicas heredadas de la cocina otomana. Verduras como berenjenas y pimientos se rellenan (dolmas) o se usan en estofados. El yogur y el aceite de oliva también son comunes. Entre las bebidas destaca el café turco y el anís (raki). Se sirve mucha variedad de meze (aperitivos fríos o calientes) para compartir.

Platos representativos

Döner kebab: carne (cordero, ternera o pollo) asada en un asador giratorio, servida en rebanadas finas (a menudo en pan pita). Es el plato turco más internacionalizado
es.wikipedia.org
.

Kebab de Adana: brocheta picante de carne picada de cordero, típica de la ciudad de Adana. Acompañada de verduras a la parrilla.

Lahmacun: especie de pizza delgada con carne picada sazonada, cebolla y limón; considerado comida rápida tradicional
es.wikipedia.org
.

Baklava: pastel de finas capas de masa filo con nueces y jarabe de miel, muy dulce.

Meze de berenjena (patlıcan salatası): crema fría de berenjena asada, ajo y pimientos, común para compartir junto con raki o el pan turco.

Breve historia gastronómica

La cocina turca proviene de la fusión de las tradiciones pastoriles y el legado del imperio otomano. El cordero fue el ingrediente principal histórico debido a la cría de ovejas en Asia Menor
es.wikipedia.org
. Con la conquista otomana se incorporaron influencias de los Balcanes, Oriente Medio y Asia central. Así, gran parte de la comida callejera y casera turca (kebabs, pilavs, dolmas) refleja esta mezcla de culturas. Las técnicas culinarias buscan equilibrio entre sabores fuerte, fresco y picante.

Ciudades recomendadas para explorar su cocina

Estambul: ciudad cosmopolita con mercados (Gran Bazar, Spice Bazaar) donde probar döner auténtico, mezes variados y postres como baklava. Zona de Sultanahmet y el barrio de Karaköy son imperdibles.

Gaziantep: reconocida por sus dulces y frutos secos; famosa por el baklava de pistacho y el künefe (postre de queso y pasta filo).

Adana: región de influencia árabe con el famoso Adana kebab picante. También destaca el çiğ köfte (bolitas de trigo con carne o veganas) y el manti (raviolis al estilo turco).

Esmirna (Izmir): costa del Egeo, donde destacan los mariscos a la parrilla, pescado fresco y el boyoz (pan especial) para desayunar.

Restaurantes destacados

Fıstık Kebap (Adana): tradicional por su auténtico Adana kebab hecho con carne picante a la brasa.

Asmalı Cavit (Estambul): taberna en Beyoğlu con extensa carta de meze y raciones clásicas turcas.

Nusr-Et Steakhouse (Estambul): restaurante conocido por su chef "Salt Bae", especializado en carnes asadas de alta calidad.

Hoteles recomendados

Económico: Cheers Hostel (Estambul, barrio turístico de Sultanahmet).

Mediano: Wyndham Grand Levent (Estambul, 5★ moderno en zona de negocios).

Lujo: Çırağan Palace Kempinski (Estambul, 5★ antiguo palacio otomano frente al Bósforo).

7. Indonesia (7º lugar)
Introducción general

La cocina indonesia refleja la diversidad de sus miles de islas y etnias
es.wikipedia.org
. Está influida por tradiciones locales, y aportes de India, China, Oriente Medio y Europa
es.wikipedia.org
. El arroz es el alimento central en casi todas las comidas, acompañado de sopas y guisos muy especiados. Se utilizan muchos condimentos autóctonos (galanga, cúrcuma, jengibre, chiles) y se come con frecuencia pollo, cerdo o pescado. Salsas a base de cacahuate, como la salsa satay, y el picante sambal son características.

Platos representativos

Nasi goreng: arroz frito condimentado con salsa de soja oscura y especias, generalmente servido con huevo frito encima. Es el plato nacional de Indonesia.

Satay (sate): brochetas de carne marinada (pollo, ternera o cabra) a la parrilla, servidas con salsa de cacahuate. Plato típico callejero para picar.

Rendang: guiso muy especiado de carne de res (curry de West Sumatra), cocido lentamente con leche de coco y chiles hasta dorarse. Es un plato ceremonial de la etnia Minangkabau
es.wikipedia.org
.

Gado-gado: ensalada de verduras hervidas (judías, repollo, brotes) y huevo duro, bañada en salsa de cacahuate dulce y picante.

Bakso: albóndigas de carne (ternera o pollo) en sopa de fideos; popular en puestos ambulantes.

Breve historia gastronómica

Indonesia fue centro del comercio especiero mundial, por lo que la cocina absorbe influencias de viajeros árabes, indios y chinos. Productos coloniales (como el azúcar y el cacao) se integraron en dulces. Cada región tiene especialidades (el ayam betutu balinés o el babi guling balinés de cerdo rostizado). La cultura musulmana explica el predominio del pollo y la ausencia de cerdo en la mayoría del país (salvo Bali y algunas regiones). La cocina de Padang (Sumatra) es famosa por servir múltiples platos picantes simultáneamente.

Ciudades recomendadas para explorar su cocina

Yakarta: capital multicultural con grandes mercados (Pasar Baru) y cadenas de warung (comida casera barata). Destacan el nasi uduk (arroz aromatizado) y el sop buntut (cola de buey).

Yogyakarta (Java): centro de la cocina javanesa; platos como sate klathak (satay especiado) y Gudeg (yaca dulce con arroz). Es famosa la comida de los palacios y mercados tradicionales.

Bali (Ubud/Dempasar): cocina balinesa con bebek betutu (pato especiado) y meongkot satay. Gran cantidad de restaurantes internacionales y opciones vegetarianas.

Medan (Sumatra del Norte): base para probar el auténtico rendang y el mie goreng estilo chino-indonesio.

Restaurantes destacados

Nasi Goreng Kambing Kebon Sirih (Yakarta): puesto callejero muy popular por su nasi goreng kambing (arroz frito con cordero).

Bebek Tepi Sawah (Ubud, Bali): restaurante famoso por su bebek betutu (pato especiado lentamente) y su ambiente sobre arrozales.

Padang Food House: cadena de restaurantes de Padang (en varias ciudades) donde se sirve comida minang en pequeñas porciones estilo buffet; el cliente paga solo lo que come de lo que se lleva a la mesa.

Hoteles recomendados

Económico: Capsule Hotels (Jakarta), económicos y modernos.

Mediano: Grand Mercure Jakarta Kemayoran (Jakarta), 4★ de cadena internacional.

Lujo: Four Seasons Resort Bali at Sayan (Ubud), complejo 5★ de jungla, premiado internacionalmente.

8. Francia (8º lugar)
Introducción general

La cocina francesa, patrimonio UNESCO en su "arte de comer bien", es una de las bases de la gastronomía occidental
estudiahosteleria.com
. Destaca por su tradición culinaria refinada (soufflés, confit, salsas) y por el uso de ingredientes de calidad: mantequilla, crema, ajo, hierbas aromáticas, vinos y quesos variados. Cada región aporta especialidades (bouillabaisse en Provenza, cassoulet en Occitania, quiche en Lorraine). La repostería francesa (croissants, macarons) es mundialmente famosa.

Platos representativos

Baguette: pan crujiente largo, elemento esencial de la mesa diaria francesa.

Coq au vin: pollo estofado en vino tinto con champiñones y tocino, típico de la campiña.

Bouillabaisse: sopa/provenzal de pescado y mariscos con hierbas, originaria de Marsella.

Quiche Lorraine: tarta salada de huevo, crema y trozos de tocino (lardons), tradicional del noreste.

Crêpes: finas tortas de trigo o trigo sarraceno, rellenas con ingredientes dulces (azúcar, mermelada, chocolate) o salados (jamón, queso).

Breve historia gastronómica

La gastronomía francesa se cimentó con el desarrollo de la alta cocina en la Edad Media y Renacimiento (gremios, cortes reales). En 2010 fue declarada Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO como "comida gastronómica de los franceses"
estudiahosteleria.com
, destacando prácticas como el servicio en mesa y el uso del aceite de oliva, queso y vino. Francia también impulsó la revolución culinaria moderna (esprit de chef, nouvelle cuisine) que ha influido mundialmente.

Ciudades recomendadas para explorar su cocina

París: capital global de la gastronomía. Mercados como el de Rue Cler, bistrós de barrio y restaurantes de autor. No perder bistrot de barrio (parrillas, creperías, charcuterías) y pastelerías emblemáticas.

Lyon: considerada capital gastronómica de Francia. Conocida por sus "bouchons" (tabernas familiares) que sirven platos tradicionales (andouillette, quenelles, tarta de Lyon) y calidad en ingredientes (carnes, quesos).

Marsella: cuna de la bouillabaisse y la cocina provenzal con hierbas. Puerto cosmopolita con mercado de pescados frescos (Vieux-Port).

Niza: Costa Azul, donde se originó la salsa pissaladière y especialidades con aceite de oliva y tomates (socca).

Restaurantes destacados

Le Jules Verne (París): restaurante gourmet en la Torre Eiffel (1★ Michelin) con cocina contemporánea y vista panorámica.

L'Ambroisie (París): 3★ Michelin en la Île Saint-Louis, famoso por sus clásicos finos (foie gras, trufa negra).

Paul Bocuse (Lyon): icónico restaurante del famoso chef Bocuse (3★), símbolo de la gastronomía de Lyon.

Hoteles recomendados

Económico: ibis Paris Bastille Opéra (París), hotel moderno 3★ céntrico.

Mediano: Hôtel Le Louis Versailles Château (Versalles), 4★ boutique en ambiente clásico.

Lujo: Le Bristol Paris (París), hotel 5★ histórico con jardín privado y restaurantes con estrellas Michelin.

9. Japón (9º lugar)
Introducción general

La cocina japonesa (washoku) fue inscrita en la UNESCO en 2013 por su práctica cultural
ich.unesco.org
. Se basa en el respeto por ingredientes locales y de temporada: pescado fresco, arroz, algas y vegetales
ich.unesco.org
. Se caracteriza por platos sencillos y presentaciones cuidadas que buscan el equilibrio de sabores y el sentido de los cinco elementos. El resultado incluye desde el sushi y sashimi (pescado crudo con arroz) hasta sopas (ramen, miso), encurtidos y tés verdes.

Platos representativos

Sushi: bolitas de arroz adobado de vinagre, acompañadas de pescado crudo (sashimi), algas nori o vegetales.

Ramen: sopa de fideos chinos en caldo concentrado (cerdo, pollo o marisco), con ingredientes como huevo, algas y cebolleta.

Tempura: mariscos y vegetales rebozados y fritos en aceite; servidos con salsa de soja ligera y daikon rallado.

Okonomiyaki: tortilla gruesa de col y huevo (y a veces carne o marisco) cocinada en plancha; típicamente de Hiroshima u Osaka.

Yakitori: brochetas de pollo y vegetales a la parrilla, sazonadas con salsa tare.

Breve historia gastronómica

La cocina japonesa tradicional se desarrolló en aislamiento (prefiriendo ingredientes autóctonos) hasta la apertura al mundo en el siglo XIX, cuando se incorporaron el arróz importado y técnicas occidentales (por ejemplo, el tonkatsu frito). Sin embargo, cultiva desde hace milenios la forma de comer en familia y estacional (washoku)
ich.unesco.org
. Se considera esencial el respeto por la naturaleza en cada plato: cada ingrediente expresa su sabor propio, y así se transmiten conocimientos culinarios de generación en generación.

Ciudades recomendadas para explorar su cocina

Tokio: capital culinaria mundial con sushi bars legendarios, mercados como Tsukiji/Jogai (pescado), y barrios de izakaya (tavernas).

Kioto: antigua capital imperial, famosa por la cocina kaiseki (alta cocina tradicional), tofu y té verde. Restaurantes con ceremonia tradicional del té.

Osaka: conocida como "la cocina de la nación", popular por la comida callejera: takoyaki (bolas de pulpo), okonomiyaki, y platos fuertes en el distrito Dotonbori.

Sapporo: en Hokkaido, renombrada por su ramen miso, mariscos (cangrejo, erizo) y festivales de comida.

Restaurantes destacados

Sukiyabashi Jiro (Tokio): pequeño local de sushi de 3★ Michelin; su chef Jiro Ono es leyenda viviente del sushi.

Narisawa (Tokio): 2★ Michelin con cocina innovadora, centrada en ingredientes naturales y sostenibles de Japón.

Kikunoi (Kioto): tradicional kaiseki ryori (alta cocina kaiseki, 3★ Michelin), que ofrece menús degustación reflejando las estaciones.

Hoteles recomendados

Económico: Khaosan Tokyo Origami (Tokio), albergue céntrico con dormitorios compartidos.

Mediano: Hotel Monterey Kyoto (Kioto), 4★ con estilo clásico japonés cerca de la estación.

Lujo: Aman Tokyo (Tokio), resort urbano 5★ con spa y panorámicas de la ciudad.

10. China (10º lugar)
Introducción general

La gastronomía china es una de las más antiguas y variadas del mundo
es.wikipedia.org
. Se distingue por su inmensa riqueza regional (sichuanesa, cantonesa, de Pekín, etc.), todas unidas por el uso del arroz (o fideos) como base
es.wikipedia.org
. Platillos emblemáticos incluyen el pato a la pekinesa, el pollo Kung Pao y dumplings rellenos de carne
es.wikipedia.org
. La cocina china se basa en equilibrar sabores (dulce, salado, ácido, picante, amargo) y texturas, sirviendo menús con múltiples platos pequeños para compartir.

Platos representativos

Pato a la pekinesa: pato rostizado servido con panqueques finos, cebollín y salsa hoisin. Es uno de los platos más famosos de Pekín.

Dim sum (xiao long bao, shanghái): variedad de bocaditos al vapor (dumplings, baos, rollitos) servidos en cestas; típicos del sur (Cantón, Shanghái).

Mapo tofu (Sichuan): guiso picante de tofu con carne de cerdo, chile y pimienta de Sichuan.

Hot Pot: olla communal de caldo hirviendo donde cada quien cocina rebanadas finas de carne, verduras y fideos al gusto. Muy popular en el norte de China.

Galletas de luna (yuebing): pastelitos rellenos de semillas o pasta de judías rojas, consumidos tradicionalmente en otoño.

Breve historia gastronómica

La cocina china se desarrolló con la filosofía del equilibrio (yin/yang) aplicado a la comida
es.wikipedia.org
. Cada dinastía aportó influencias (por ejemplo, fideos del norte, arroces del sur). En el siglo XX se clasificó en "ocho cocinas" según las provincias, reflejando ingredientes locales. Hoy en día, la cocina china es mundialmente popular por su versatilidad. En festividades, platos como sopa de aleta de tiburón o nido de golondrina se servían con fines simbólicos, aunque hoy se buscan alternativas más sustentables.

Ciudades recomendadas para explorar su cocina

Pekín (Beijing): centro imperial de la cocina nórdica china; perfecto para el pato Pekín, jiaozi (dumplings) y mercados callejeros de comida.

Shanghái: metrópolis con cocina cantonesa y local (xiao long bao, crujiente de leche). Tiene también bares de fusión y dim sum.

Chengdu (Sichuan): capital de la cocina picante china; imperdibles el mapo tofu y el hot pot de Sichuan.

Guangzhou (Cantón): donde nació el dim sum; chuanchuan y platos dulces. Sus teahouses ofrecen dim sum todo el día.

Restaurantes destacados

Da Dong Roast Duck (Beijing): famoso por su pato laqueado moderno y creativo.

Din Tai Fung (Shanghai): cadena taiwanesa de dim sum, premiada por sus xiao long bao de caldo jugoso.

Jing Yaa Tang (Beijing): restaurante de 5★ en el hotel Opposite House, recomendado por su excelente pato Pekín y cocina cantonesa.

Hoteles recomendados

Económico: Capsule Inn (Pekín), alojamiento cápsula céntrico.

Mediano: Novotel Beijing Xinqiao (Beijing, 4★, buena relación calidad-precio).

Lujo: The Peninsula Shanghai (Shanghai), hotel 5★ emblemático frente al río Huangpu.`;

// ============================================
// PARSER DE INFO.TXT
// ============================================
function loadCountriesData() {
    countriesData = parseInfoText(INFO_TEXT);
    filteredCountries = [...countriesData];
    renderCountries();
    renderVideos();
}

function parseInfoText(text) {
    const countries = [];
    const lines = text.split('\n').map(line => line.trim()).filter(line => line);
    
    let currentCountry = null;
    let currentSection = null;
    let currentDish = null;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // Detectar inicio de país (formato: "1. Grecia (1º lugar)")
        const countryMatch = line.match(/^(\d+)\.\s+([^(]+)\s*\(/);
        if (countryMatch) {
            if (currentCountry) {
                countries.push(currentCountry);
            }
            currentCountry = {
                rank: parseInt(countryMatch[1]),
                country: countryMatch[2].trim(),
                image: '', // se completará más abajo
                intro: '',
                history: '',
                dishes: [],
                cities: [],
                restaurants: [],
                hotels: {
                    economico: [],
                    medio: [],
                    lujo: []
                }
            };
            currentSection = null;
            continue;
        }
        
        if (!currentCountry) continue;
        
        // Detectar secciones
        if (line === 'Introducción general') {
            currentSection = 'intro';
            continue;
        }
        if (line === 'Platos representativos') {
            currentSection = 'dishes';
            continue;
        }
        if (line === 'Breve historia gastronómica') {
            currentSection = 'history';
            continue;
        }
        if (line === 'Ciudades recomendadas para explorar su cocina') {
            currentSection = 'cities';
            continue;
        }
        if (line === 'Restaurantes destacados') {
            currentSection = 'restaurants';
            continue;
        }
        if (line === 'Hoteles recomendados') {
            currentSection = 'hotels';
            continue;
        }
        
        // Procesar contenido según sección
        if (currentSection === 'intro' && line && !line.match(/^(Platos|Breve|Ciudades|Restaurantes|Hoteles)/)) {
            const cleaned = cleanText(line);
            if (cleaned) {
                currentCountry.intro += (currentCountry.intro ? ' ' : '') + cleaned;
            }
        }
        else if (currentSection === 'history' && line && !line.match(/^(Platos|Ciudades|Restaurantes|Hoteles)/)) {
            const cleaned = cleanText(line);
            if (cleaned) {
                currentCountry.history += (currentCountry.history ? ' ' : '') + cleaned;
            }
        }
        else if (currentSection === 'dishes' && line) {
            // Formato: "Nombre: descripción"
            const dishMatch = line.match(/^([^:]+):\s*(.+)/);
            if (dishMatch) {
                currentCountry.dishes.push({
                    name: dishMatch[1].trim(),
                    description: cleanText(dishMatch[2])
                });
            }
        }
        else if (currentSection === 'cities' && line) {
            // Formato: "Ciudad: descripción"
            const cityMatch = line.match(/^([^:]+):\s*(.+)/);
            if (cityMatch) {
                currentCountry.cities.push({
                    name: cityMatch[1].trim(),
                    description: cleanText(cityMatch[2])
                });
            }
        }
        else if (currentSection === 'restaurants' && line) {
            // Formato: "Nombre (Ciudad): descripción"
            const restMatch = line.match(/^([^(]+)\s*\(([^)]+)\):\s*(.+)/);
            if (restMatch) {
                currentCountry.restaurants.push({
                    name: restMatch[1].trim(),
                    city: restMatch[2].trim(),
                    description: cleanText(restMatch[3])
                });
            } else {
                // Formato alternativo sin ciudad
                const restMatch2 = line.match(/^([^:]+):\s*(.+)/);
                if (restMatch2) {
                    currentCountry.restaurants.push({
                        name: restMatch2[1].trim(),
                        city: '',
                        description: cleanText(restMatch2[2])
                    });
                }
            }
        }
        else if (currentSection === 'hotels' && line) {
            // Formato: "Tipo: Nombre (Ciudad), descripción"
            const hotelMatch = line.match(/^(Económico|Mediano|Lujo):\s*(.+)/);
            if (hotelMatch) {
                const type = hotelMatch[1].toLowerCase();
                const typeKey = type === 'mediano' ? 'medio' : type;
                const rest = hotelMatch[2].trim();
                
                // Intentar extraer ciudad entre paréntesis
                const cityMatch = rest.match(/^([^(]+)\s*\(([^)]+)\)/);
                let name, city, description;
                
                if (cityMatch) {
                    name = cityMatch[1].trim();
                    city = cityMatch[2].trim();
                    // Descripción después de la coma o punto
                    const descMatch = rest.match(/\)[,\s]+(.+)/);
                    description = descMatch ? cleanText(descMatch[1]) : '';
                } else {
                    // Sin ciudad, solo nombre y posible descripción
                    const parts = rest.split(',').map(s => s.trim());
                    name = parts[0];
                    city = '';
                    description = parts.length > 1 ? cleanText(parts.slice(1).join(', ')) : '';
                }
                
                if (currentCountry.hotels[typeKey]) {
                    currentCountry.hotels[typeKey].push({
                        name: name,
                        city: city,
                        description: description
                    });
                }
            }
        }
    }
    
    // Agregar último país
    if (currentCountry) {
        countries.push(currentCountry);
    }
    
    // Enriquecer con imágenes y videos
    const enriched = countries.sort((a, b) => a.rank - b.rank).map(c => ({
        ...c,
        image: countryImages[c.country] || '',
        videos: countryVideos[c.country] || []
    }));

    return enriched;
}

function cleanText(text) {
    // Eliminar URLs y referencias
    return text
        .replace(/https?:\/\/[^\s]+/g, '')
        .replace(/[a-z0-9]+\.(com|org|net|mx|es|it|gr)[^\s]*/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

// ============================================
// RENDERIZADO
// ============================================
function renderCountries() {
    const grid = document.getElementById('countriesGrid');
    if (filteredCountries.length === 0) {
        grid.innerHTML = '<div class="loading">No se encontraron países que coincidan con los filtros.</div>';
        return;
    }
    
    grid.innerHTML = filteredCountries.map(country => `
        <div class="country-card" data-country="${country.country}" onclick="showCountryDetails('${country.country}')">
            <div class="country-image" style="background-image: url('${country.image || ''}');">
                <span class="country-badge">#${country.rank} • ${country.country}</span>
            </div>
            <div class="card-actions">
                <button class="btn-secondary" onclick="event.stopPropagation(); showCountryDetails('${country.country}')">Ver información</button>
                <button class="btn-secondary" onclick="event.stopPropagation(); showCountryVideos('${country.country}')">Ver videos</button>
            </div>
        </div>
    `).join('');
}

function showCountryDetails(countryName) {
    const country = countriesData.find(c => c.country === countryName);
    if (!country) return;
    
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h2 id="modalTitle">${country.country} - #${country.rank}</h2>
        
        <h3>Introducción</h3>
        <p>${country.intro}</p>
        
        <h3>Platos Representativos</h3>
        <ul>
            ${country.dishes.map(dish => `<li><strong>${dish.name}</strong>: ${dish.description}</li>`).join('')}
        </ul>
        
        <h3>Historia Gastronómica</h3>
        <p>${country.history}</p>
        
        <h3>Ciudades Recomendadas</h3>
        <ul>
            ${country.cities.map(city => `<li><strong>${city.name}</strong>: ${city.description}</li>`).join('')}
        </ul>
        
        <h3>Restaurantes Destacados</h3>
        <ul>
            ${country.restaurants.map(rest => `<li><strong>${rest.name}</strong>${rest.city ? ` (${rest.city})` : ''}: ${rest.description}</li>`).join('')}
        </ul>
    `;
    
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function showCountryVideos(countryName) {
    const ids = countryVideos[countryName] || [];
    
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    
    const cleanVideoId = (id) => {
        if (!id) return '';
        const match = id.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|embed\/)([^&\s]+)/);
        if (match) return match[1];
        return id.split('&')[0].split('?')[0];
    };
    
    modalBody.innerHTML = `
        <h2 id="modalTitle">Videos sobre ${countryName}</h2>
        <div class="videos-grid" style="margin-top: 2rem;">
            ${ids.map(id => {
                const cleanId = cleanVideoId(id);
                return `
                <div class="video-card" style="overflow:hidden">
                    <div class="video-thumbnail" style="height:auto;padding:0">
                        <iframe width="100%" height="220" src="https://www.youtube.com/embed/${cleanId}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                    </div>
                </div>`;
            }).join('')}
        </div>
    `;
    
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function renderVideos() {
    const grid = document.getElementById('videosGrid');
    const entries = Object.entries(countryVideos);
    grid.innerHTML = entries.map(([country, ids]) => ids.map(id => `
        <div class="video-card" onclick="showCountryVideos('${country}')">
            <div class="video-thumbnail">
                ▶️
            </div>
            <div class="video-info">
                <h4 class="video-title">${country} - Ver video</h4>
                <p style="color: var(--color-text-light); font-size: 0.9rem;">Abrir videos de ${country}</p>
            </div>
        </div>`).join('')).join('');
}

function showSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Ocultar intro
    document.getElementById('intro').style.display = 'none';
    
    // Mostrar la sección seleccionada
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.remove('hidden');
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Si es la sección de búsqueda, renderizar todos los países
        if (sectionId === 'busqueda') {
            // Limpiar resultados: por defecto no mostrar información
            const results = document.getElementById('searchResults');
            if (results) results.innerHTML = '';
        }
    }
}

function hideSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('hidden');
    }
    
    // Mostrar intro
    document.getElementById('intro').style.display = 'flex';
    document.getElementById('intro').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showIntro() {
    // Ocultar todas las secciones de contenido
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Mostrar intro
    document.getElementById('intro').style.display = 'flex';
    document.getElementById('intro').scrollIntoView({ behavior: 'smooth', block: 'start' });
}


function setupSearchAndFilters() {
    const searchInput = document.getElementById('searchInput');
    const continentFilter = document.getElementById('continentFilter');
    const typeFilter = document.getElementById('typeFilter');
    const searchMode = document.getElementById('searchMode');
    
    function applyFilters() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const continent = continentFilter.value;
        const type = typeFilter.value;
        const mode = searchMode ? searchMode.value : 'info';
        
        filteredCountries = countriesData.filter(country => {
            // Búsqueda por texto (más amplia para el buscador)
            const matchesSearch = !searchTerm || 
                country.country.toLowerCase().includes(searchTerm) ||
                country.intro.toLowerCase().includes(searchTerm) ||
                country.history.toLowerCase().includes(searchTerm) ||
                country.dishes.some(dish => 
                    dish.name.toLowerCase().includes(searchTerm) ||
                    dish.description.toLowerCase().includes(searchTerm)
                ) ||
                country.cities.some(city => 
                    city.name.toLowerCase().includes(searchTerm) ||
                    city.description.toLowerCase().includes(searchTerm)
                ) ||
                (mode === 'info' && country.restaurants.some(rest => 
                    rest.name.toLowerCase().includes(searchTerm) ||
                    rest.description.toLowerCase().includes(searchTerm) ||
                    rest.city.toLowerCase().includes(searchTerm)
                )) ||
                (mode === 'hoteles' && Object.values(country.hotels).flat().some(hotel =>
                    hotel.name.toLowerCase().includes(searchTerm) ||
                    hotel.city.toLowerCase().includes(searchTerm) ||
                    hotel.description.toLowerCase().includes(searchTerm)
                ));
            
            // Filtro por continente
            const matchesContinent = !continent || 
                countryContinents[country.country] === continent;
            
            // Filtro por tipo
            const matchesType = !type || 
                countryTypes[country.country] === type;
            
            return matchesSearch && matchesContinent && matchesType;
        });
        
        // Renderizar en la sección correspondiente
        const busquedaSection = document.getElementById('busqueda');
        if (busquedaSection && !busquedaSection.classList.contains('hidden')) {
            if (mode === 'hoteles') {
                renderHotelResults();
            } else {
                renderSearchResults();
            }
        } else {
            renderCountries();
        }
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
    if (continentFilter) {
        continentFilter.addEventListener('change', applyFilters);
    }
    if (typeFilter) {
        typeFilter.addEventListener('change', applyFilters);
    }
    if (searchMode) {
        searchMode.addEventListener('change', applyFilters);
    }
}

function renderSearchResults() {
    const resultsContainer = document.getElementById('searchResults');
    if (!resultsContainer) return;
    
    if (filteredCountries.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-light);">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🔍</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem; color: var(--color-text);">No se encontraron resultados</h3>
                <p>Intenta cambiar los términos de búsqueda o los filtros</p>
            </div>
        `;
        return;
    }
    
    resultsContainer.innerHTML = filteredCountries.map(country => `
        <div class="country-card" onclick="showCountryDetails('${country.country}')">
            <span class="country-rank">#${country.rank}</span>
            <h3 class="country-name">${country.country}</h3>
            <p class="country-intro">${country.intro.substring(0, 200)}${country.intro.length > 200 ? '...' : ''}</p>
            <div class="dishes-list">
                <h4>Platos representativos:</h4>
                <ul>
                    ${country.dishes.slice(0, 4).map(dish => `<li><strong>${dish.name}</strong>: ${dish.description.substring(0, 80)}${dish.description.length > 80 ? '...' : ''}</li>`).join('')}
                </ul>
            </div>
            <div class="card-actions">
                <button class="btn-secondary" onclick="event.stopPropagation(); showCountryDetails('${country.country}')">Ver detalles completos</button>
            </div>
        </div>
    `).join('');
}

function renderHotelResults() {
    const resultsContainer = document.getElementById('searchResults');
    if (!resultsContainer) return;

    // Aplanar hoteles por país
    const hotelItems = filteredCountries.flatMap(country => {
        const mapHotels = (arr, level) => arr.map(h => ({
            country: country.country,
            name: h.name,
            city: h.city,
            description: h.description,
            level
        }));
        return [
            ...mapHotels(country.hotels.economico, 'Económico'),
            ...mapHotels(country.hotels.medio, 'Medio'),
            ...mapHotels(country.hotels.lujo, 'Lujo')
        ];
    });

    if (hotelItems.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-light);">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🏨</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem; color: var(--color-text);">No se encontraron hoteles</h3>
                <p>Prueba con otros filtros o términos</p>
            </div>
        `;
        return;
    }

    resultsContainer.innerHTML = hotelItems.map(h => `
        <div class="hotel-card">
            <div class="hotel-title">${h.name}</div>
            <div class="hotel-meta">${h.city ? `${h.city} • ` : ''}${h.country}</div>
            <div class="hotel-level">${h.level}</div>
            ${h.description ? `<p class="hotel-meta" style="margin-top:0.5rem">${h.description}</p>` : ''}
        </div>
    `).join('');
}


function setupModal() {
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modalClose');
    
    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
    
    modalClose.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}


function setupDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // Cargar preferencia guardada
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeIcon.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}


function setupBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


function setupLazyLoading() {
    const observerOptions = {
        root: null,
        rootMargin: '50px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar tarjetas de países
    setTimeout(() => {
        document.querySelectorAll('.country-card, .video-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(card);
        });
    }, 100);
}


document.addEventListener('DOMContentLoaded', () => {
    loadCountriesData();
    setupSearchAndFilters();
    setupModal();
    setupDarkMode();
    setupBackToTop();
    
    // Asegurar que solo la intro sea visible inicialmente
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Renderizar hoteles en Guía
    renderHotelsGuide();
    renderGuideCities();
    
    // Lazy loading después de que se carguen los datos
    setTimeout(setupLazyLoading, 500);
});

// Funciones globales para onclick
window.showCountryDetails = showCountryDetails;
window.showCountryVideos = showCountryVideos;
window.showSection = showSection;
window.hideSection = hideSection;
window.showIntro = showIntro;


function renderHotelsGuide() {
    const container = document.getElementById('hotelsGuide');
    if (!container) return;

    container.innerHTML = countriesData.map(country => {
        const sections = [];
        const renderList = (arr, label) => arr.length ? `
            <div style="margin-bottom:1rem">
                <div class="hotel-level">${label}</div>
                <ul style="margin-top:.5rem;padding-left:1.2rem;color:var(--color-text-light)">
                    ${arr.map(h => `<li><strong>${h.name}</strong>${h.city ? ` (${h.city})` : ''}${h.description ? `: ${h.description}` : ''}</li>`).join('')}
                </ul>
            </div>` : '';
        sections.push(renderList(country.hotels.economico, 'Económico'));
        sections.push(renderList(country.hotels.medio, 'Medio'));
        sections.push(renderList(country.hotels.lujo, 'Lujo'));
        return `
            <div class="hotel-card">
                <div class="hotel-title">🏨 Hoteles en ${country.country}</div>
                ${sections.join('')}
            </div>
        `;
    }).join('');
}

const GUIDE_CITIES = [
    {
        country: 'Grecia',
        city: 'Atenas',
        intro: 'Atenas, capital de Grecia, concentra siglos de historia (Acrópolis, Partenón) y barrios típicos como Plaka y Monastiraki.',
        hotels: [
            { name: 'Sweet Home Hotel', type: 'Boutique (2*)', area: 'Plaka, Atenas', price: '~USD 90–120', score: '9.2/10' },
            { name: 'Coco-Mat Hotel Athens', type: 'Lujoso boutique (5*)', area: 'Kolonaki, Atenas', price: '~USD 200–250', score: '9.1/10' },
            { name: 'Athens Center Square', type: 'Económico (3*)', area: 'Centro (Plaka)', price: '~USD 80', score: '8.5/10' }
        ],
        attractions: [
            'Acrópolis y Partenón; Museo de la Acrópolis; Ágora Antigua (Templo de Hefesto)',
            'Barrios de Plaka y Monastiraki; Templo de Zeus Olímpico; Estadio Panatenaico',
            'Cambio de guardia en Plaza Syntagma y Odeón de Herodes Ático'
        ],
        experiences: [
            'Probar moussaka, souvlaki y mezze en tavernas con bouzouki y ouzo',
            'Café griego, dulces loukoumades y mercado de Monastiraki con cena en Plaka'
        ]
    },
    {
        country: 'Italia',
        city: 'Roma',
        intro: 'Roma, capital de Italia, ofrece patrimonio milenario: Coliseo, Foro Romano, Panteón, etc.',
        hotels: [
            { name: 'Hotel de Russie', type: 'Lujoso (5*)', area: 'Plaza del Popolo', price: '~USD 500', score: '9.1/10' },
            { name: 'Hotel Artemide', type: 'Boutique (4*)', area: 'Via Nazionale', price: '~USD 180', score: '9.2/10' },
            { name: 'Generator Rome', type: 'Económico (hostel)', area: 'Cerca de Termini', price: '~USD 50', score: '7.9/10' }
        ],
        attractions: [
            'El Vaticano (Basílica de San Pedro, Capilla Sixtina, Museos Vaticanos)',
            'Coliseo y Foro Romano; Panteón de Agripa',
            'Fontana de Trevi, Piazza Navona, Plaza de España y Villa Borghese'
        ],
        experiences: [
            'Pasta carbonara, cacio e pepe, amatriciana; pizza al taglio y gelato',
            'Espresso y vinos locales; paseo por Trastevere al atardecer'
        ]
    },
    {
        country: 'México',
        city: 'Ciudad de México',
        intro: 'Ciudad de México, capital azteca-española, combina museos, zonas históricas y gastronomía.',
        hotels: [
            { name: 'Four Seasons CDMX', type: 'Lujoso (5*)', area: 'Paseo de la Reforma', price: '~USD 350', score: '8.7/10' },
            { name: 'Downtown Mexico', type: 'Boutique de diseño (5*)', area: 'Centro Histórico', price: '~USD 200', score: '8.8/10' },
            { name: 'Hotel Catedral', type: 'Económico (4*)', area: 'Zócalo (Centro)', price: '~USD 100', score: '~9/10' }
        ],
        attractions: [
            'Zócalo con Catedral y Templo Mayor; Palacio de Bellas Artes y Torre Latino',
            'Castillo de Chapultepec; Coyoacán (Casa Azul de Frida Kahlo)',
            'Museo de Antropología; Teotihuacán y trajineras de Xochimilco'
        ],
        experiences: [
            'Tacos al pastor, tamales, mole; chocolate caliente en mercados',
            'Mercado de San Juan; tequila/mezcal en cantina y mariachi en Garibaldi'
        ]
    },
    {
        country: 'España',
        city: 'Barcelona',
        intro: 'Barcelona, ciudad cosmopolita catalana.',
        hotels: [
            { name: 'Hotel Arts Barcelona', type: 'Lujoso (5*)', area: 'Barceloneta', price: '~USD 250', score: '9.0/10' },
            { name: 'Grand Hotel Central', type: 'Boutique (4*)', area: 'Barrio Gótico', price: '~USD 180', score: '9.0/10' },
            { name: 'Generator Barcelona', type: 'Económico (hostel)', area: 'El Raval', price: '~USD 40', score: '8.5/10' }
        ],
        attractions: [
            'Sagrada Familia y obras de Gaudí (Parque Güell, Casa Batlló, La Pedrera)',
            'Barrio Gótico y Las Ramblas (La Boquería)',
            'Montjuïc, playas de Barceloneta y Camp Nou'
        ],
        experiences: [
            'Tapas, jamón ibérico, pa amb tomàquet; vermut y cava',
            'Paella y calçots; churros con chocolate, vida de terrazas en El Born'
        ]
    },
    {
        country: 'Portugal',
        city: 'Lisboa',
        intro: 'Lisboa, capital portuguesa de siete colinas.',
        hotels: [
            { name: 'Four Seasons Ritz Lisboa', type: 'Lujoso (5*)', area: 'Av. da Liberdade/Bairro Alto', price: '~USD 300', score: '9.3/10' },
            { name: 'Bairro Alto Hotel', type: 'Boutique (5*)', area: 'Barrio Alto', price: '~USD 220', score: '9.0/10' },
            { name: 'Hotel Ibis Lisboa José Malhoa', type: 'Económico (3*)', area: 'Campolide', price: '~USD 80', score: '8.0/10' }
        ],
        attractions: [
            'Torre de Belém y Monasterio de los Jerónimos',
            'Plaza del Comercio, Arco de Rua Augusta y Elevador de Santa Justa',
            'Alfama, Castillo de San Jorge; excursiones a Sintra y Cascais'
        ],
        experiences: [
            'Pastéis de nata; licor ginjinha y bacalao, sardinas, caldo verde',
            'Escuchar fado en el Bairro Alto y vinos de Oporto'
        ]
    },
    {
        country: 'Turquía',
        city: 'Estambul',
        intro: 'Estambul, ciudad que une Europa y Asia.',
        hotels: [
            { name: 'Ciragan Palace Kempinski', type: 'Lujoso (5*)', area: 'Besiktas (Bósforo)', price: '~USD 400', score: '9.5/10' },
            { name: 'Hagia Sofia Mansions', type: 'Boutique (4*)', area: 'Sultanahmet', price: '~USD 150', score: '9.4/10' },
            { name: 'Cheers Hostel Istanbul', type: 'Económico (hostel)', area: 'Sultanahmet', price: '~USD 20', score: '≈9.4/10' }
        ],
        attractions: [
            'Santa Sofía y Mezquita Azul; Palacio Topkapi y Cisterna Basílica',
            'Gran Bazar y Bazar de las Especias; crucero por el Bósforo',
            'Plaza Taksim, Istiklal y Torre de Gálata; mezquita de Süleyman'
        ],
        experiences: [
            'Hammam tradicional; meze, kebabs, lahmacun y pescado a la parrilla',
            'Baklava y té negro; ceremonia de derviches giróvagos'
        ]
    },
    {
        country: 'Indonesia',
        city: 'Bali',
        intro: 'Bali, isla volcánica con playas y cultura hinduista.',
        hotels: [
            { name: 'AYANA Resort & Spa', type: 'Lujoso (5*)', area: 'Jimbaran', price: '~USD 350', score: '9.3/10' },
            { name: 'Alila Ubud', type: 'Boutique (5*)', area: 'Ubud', price: '~USD 300', score: '9.2/10' },
            { name: 'Puri Garden Hostel', type: 'Económico (hostel)', area: 'Ubud', price: '~USD 25', score: '≈9.0/10' }
        ],
        attractions: [
            'Ubud: Palacio Real, Templo Saraswati y Bosque de los Monos',
            'Tegalalang y cascadas; templos Tirta Empul y Goa Gajah',
            'Playas de Kuta y Uluwatu; Tanah Lot; volcán Batur y Nusa Penida'
        ],
        experiences: [
            'Yoga o spa; danzas Barong/kecak; nasi goreng, mie goreng y satay',
            'Café local y té de jengibre; mercados de artesanía'
        ]
    },
    {
        country: 'Francia',
        city: 'París',
        intro: 'París, capital francesa de la cultura.',
        hotels: [
            { name: 'Four Seasons George V', type: 'Lujoso (5*)', area: 'Campos Elíseos', price: '~USD 800', score: '9.5/10' },
            { name: 'Hôtel Le A', type: 'Boutique (4*)', area: 'Opera/Le Marais', price: '~USD 220', score: '9.3/10' },
            { name: 'Generator Paris', type: 'Económico (hostel)', area: 'Barrio Latino', price: '~USD 40', score: '8.5/10' }
        ],
        attractions: [
            'Torre Eiffel; Museo del Louvre; Catedral de Notre Dame',
            'Sainte-Chapelle, Panteón y Barrio Latino; Arco del Triunfo y Campos Elíseos',
            'Sacré-Cœur en Montmartre; museos Orsay y Pompidou; paseo por el Sena'
        ],
        experiences: [
            'Bollería francesa y quesos; escargots y steak frites; crepes y macarons',
            'Vinos (Bordeaux, Champagne); cafés y salas de jazz/cabaret'
        ]
    },
    {
        country: 'Japón',
        city: 'Tokio',
        intro: 'Tokio, bulliciosa capital nipona moderna y tradicional.',
        hotels: [
            { name: 'Park Hyatt Tokyo', type: 'Lujoso (5*)', area: 'Shinjuku', price: '~USD 500', score: '9.4/10' },
            { name: 'Shinjuku Granbell', type: 'Boutique (4*)', area: 'Shinjuku', price: '~USD 150', score: '9.0/10' },
            { name: 'Khaosan Tokyo', type: 'Económico (hostel)', area: 'Asakusa/Akihabara', price: '~USD 30', score: '8.5/10' }
        ],
        attractions: [
            'Shibuya, Harajuku y Santuario Meiji; templo Senso-ji',
            'Torre de Tokio o SkyTree; Palacio Imperial (exteriores); Akihabara',
            'Parques Ueno y Shinjuku Gyoen; miradores del ayuntamiento'
        ],
        experiences: [
            'Sushi y sashimi; ramen y udon en izakayas; sake y té verde',
            'Onsen, karaoke; cocina callejera (takoyaki, okonomiyaki, crepes)'
        ]
    },
    {
        country: 'China',
        city: 'Pekín',
        intro: 'Pekín, capital imperial de China.',
        hotels: [
            { name: 'Rosewood Beijing', type: 'Lujoso (5*)', area: 'Chaoyang', price: '~USD 400', score: '9.6/10' },
            { name: 'Happy Dragon Courtyard', type: 'Económico (pensión)', area: 'Hutong (Dongcheng)', price: '~USD 60', score: '9.8/10' },
            { name: 'Motel 168 (centro)', type: 'Económico (cadena)', area: 'Wangfujing', price: '~USD 50', score: '8.0/10' }
        ],
        attractions: [
            'Plaza Tian’anmen y Ciudad Prohibida; Templo del Cielo y Templo Lama',
            'Palacio de Verano; Gran Muralla (Mutianyu/Badaling)',
            'Hutongs tradicionales y Mercado de la Seda'
        ],
        experiences: [
            'Pato pekinés y jiaozi; fideos zhajiangmian y sopas; té verde/jazmín',
            'Mercadillos de Wangfujing; ópera china o acrobacias'
        ]
    }
];

function renderGuideCities() {
    const container = document.getElementById('citiesGuide');
    if (!container) return;

    container.innerHTML = GUIDE_CITIES.map(item => `
        <div class="city-card">
            <div class="city-title">${item.country} – ${item.city}</div>
            <div class="city-subtitle">${item.intro}</div>
            <div style="overflow-x:auto">
                <table class="city-table">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Tipo</th>
                            <th>Ubicación</th>
                            <th>Precio aprox.</th>
                            <th>Puntuación</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${item.hotels.map(h => `
                            <tr>
                                <td>${h.name}</td>
                                <td>${h.type}</td>
                                <td>${h.area}</td>
                                <td>${h.price}</td>
                                <td>${h.score}</td>
                            </tr>`).join('')}
                    </tbody>
                </table>
            </div>
            <h4 style="margin-top:1rem">Principales atracciones</h4>
            <ul class="city-list">
                ${item.attractions.map(a => `<li>${a}</li>`).join('')}
            </ul>
            <h4>Experiencias culturales/gastronómicas</h4>
            <ul class="city-list">
                ${item.experiences.map(a => `<li>${a}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

