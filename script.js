// Guía Vistas Marinas Barbate. Edita las estructuras de datos de esta zona para personalizar la guía.
// Abre Google Maps con una búsqueda: así los resultados y horarios están siempre al día.
const mapsSearch = query => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const TOURISM_URLS = {
  vejer: "https://turismovejer.es/",
  barbate: "https://www.turismobarbate.es/",
  conil: "https://www.cadizturismo.com/municipios/conil-de-la-frontera",
  tarifa: "https://turismodetarifa.com/",
  cadiz: "https://www.cadizturismo.com/es",
  medinaSidonia: "https://www.turismomedinasidonia.es/"
};

const apartmentInfo = {
  name: "Vistas Marinas Barbate",
  capacity: "Hasta 5 huéspedes",
  bedrooms: "2 habitaciones",
  bathrooms: "1 baño",
  checkIn: "Desde las 16:00, entrada autónoma con código",
  checkOutDirect: "Hasta las 12:00 si reservas en tusereno.es",
  checkOutPlatform: "Hasta las 11:00 si reservas por plataforma externa",
  // Sin planta ni puerta: la guía es pública. El huésped recibe el dato exacto en su portal.
  address: "Calle Voraz 2, edificio El Espigón, Barbate",
  mapsUrl: mapsSearch("Calle Voraz 2, 11160 Barbate"),
  parking: "Aparcamiento cercano en la zona",
  bookingUrl: "https://tusereno.es/alojamientos/vistas-marinas-en-barbate-terraza-privada-133284",
  hostEmail: "hola@tusereno.es",
  windUrl: "https://es.windfinder.com/forecast/barbate",
  // Número de registro turístico (VUT/CA/… o VFT/CA/…). Al rellenarlo aparece en el pie y en «El piso».
  registration: "",
  managedBy: "Sereno, alojamientos en Costa de la Luz"
};

const apartmentMoments = ["Desayunar en la terraza", "Bajar andando a la playa", "Comer atún rojo", "Pasear por el paseo marítimo", "Comprar producto local", "Cenar sin coger coche", "Explorar la Costa de la Luz"];

const quickLinks = [
  ["Playas", "#playas", "Arena, calas y planes familiares"], ["Dónde comer", "#gastronomia", "Atún rojo y cenas cerca"], ["Planes con niños", "#hoy", "Ideas fáciles y sin estrés"], ["Atardeceres", "#especiales", "Trafalgar, Caños y playa"], ["Rutas naturales", "#rutas", "La Breña y marismas"], ["Días de levante", "#viento", "Alternativas con viento"], ["Pueblos cercanos", "#escapadas", "Vejer, Tarifa, Cádiz"], ["Sin coche", "#sin-coche", "Todo andando desde el piso"], ["Servicios útiles", "#servicios", "Emergencias y básicos"], ["Información práctica", "#piso", "Check-in, equipamiento y normas"]
];

const plans = [
  {title:"Tengo 1 hora", tags:["sin coche","tranquilo"], text:"Paseo por el paseo marítimo, café o helado, y vuelta tranquila al piso.", tip:"Perfecto para aterrizar después del viaje."},
  {title:"Tengo una mañana", tags:["playa","familia","sin coche"], text:"Playa del Carmen o Hierbabuena, comida cerca y descanso en la terraza.", tip:"Lleva solo lo imprescindible: puedes volver al piso cuando quieras."},
  {title:"Tengo una tarde", tags:["atardecer","escapada"], text:"Caños de Meca, Faro de Trafalgar y atardecer.", tip:"Consulta viento y aparcamiento en temporada alta."},
  {title:"Tengo un día completo", tags:["escapada","gastronomía"], text:"Vejer por la mañana, comida con calma en una referencia de atún y tarde en Zahara de los Atunes.", tip:"Un día redondo de pueblo blanco, playa y buena mesa."},
  {title:"Vengo con niños", tags:["familia","sin coche","playa"], text:"Playa cómoda, paseo marítimo, helado, descanso y cena temprana cerca del alojamiento.", tip:"La cercanía al piso facilita si hay que volver a por algo."},
  {title:"Quiero comer bien", tags:["gastronomía"], text:"Elige entre El Campero, Jarana, Variopinto o La Peña del Atún según busques homenaje, paseo marítimo o cocina local.", tip:"En verano, puentes y fines de semana conviene reservar."},
  {title:"Quiero naturaleza", tags:["naturaleza","ruta"], text:"Sendero de La Breña, Torre del Tajo o marismas, evitando horas centrales de calor.", tip:"Agua, calzado y protección solar son imprescindibles."},
  {title:"Quiero evitar coche", tags:["sin coche","tranquilo"], text:"Playa, paseo marítimo, mercado, restaurantes cercanos y cena junto al alojamiento.", tip:"El plan más cómodo para disfrutar la ubicación."},
  {title:"Hace viento", tags:["viento","pueblo"], text:"Cambia playa por Vejer, Cádiz, tapas, mercado o ruta corta resguardada.", tip:"Mira la previsión antes de salir."},
  {title:"Quiero un atardecer especial", tags:["atardecer","escapada"], text:"Faro de Trafalgar, Caños de Meca o paseo final por la playa antes de cenar.", tip:"Sal con margen para aparcar y caminar sin prisa."},
  {title:"Quiero un plan tranquilo", tags:["tranquilo","sin coche"], text:"Desayuno lento en la terraza, paseo por la playa, compra local y cena en casa.", tip:"No todos los mejores planes requieren agenda."}
];

const noCarItineraries = [
  {time:"Mañana sin coche", steps:["Desayuno en la terraza", "Playa del Carmen", "Café o mercado", "Vuelta al piso para descansar"]},
  {time:"Tarde sin coche", steps:["Paseo marítimo", "Helado o merienda", "Compra básica", "Cena cerca del alojamiento"]},
  {time:"Día completo sin coche", steps:["Playa", "Mercado o producto local", "Comida de atún", "Siesta", "Paseo al puerto", "Cena tranquila"]},
  {time:"Noche sin coche", steps:["Reserva cerca", "Cena sin coche", "Paseo junto al mar", "Vuelta andando al piso"]}
];

const beaches = [
  {name:"Playa del Carmen", type:"Urbana y cómoda", tags:["playa","sin coche","familia"], distance:"A unos pasos del piso", idealFor:"Bañarse sin mover el coche, paseo marítimo y plan familiar", bestTime:"Mañana o tarde", hostTip:"La opción más sencilla si quieres playa cómoda y volver al piso en cualquier momento.", occupancy:"Alta en verano", kids:"Sí", wind:"Consultar previsión"},
  {name:"Playa de la Hierbabuena", type:"Natural junto a La Breña", tags:["playa","naturaleza","ruta"], idealFor:"Naturaleza, paseo y paisaje", bestTime:"Mañana o atardecer", hostTip:"Perfecta para combinar playa y entorno natural de La Breña.", occupancy:"Media en temporada alta", kids:"Sí, valorando condiciones del mar", wind:"Consultar previsión"},
  {name:"Caños de Meca", type:"Calas y ambiente bohemio", tags:["playa","atardecer","escapada"], idealFor:"Atardecer, calas y plan relajado", bestTime:"Tarde", hostTip:"Combina paseo, Faro de Trafalgar y cena informal.", occupancy:"Alta en verano", kids:"Depende de zona y mar", wind:"Sensible al viento"},
  {name:"Zahora", type:"Playa amplia", tags:["playa","atardecer"], idealFor:"Día de playa y puesta de sol", bestTime:"Tarde", hostTip:"Buena para bajar el ritmo y alargar hasta el atardecer.", occupancy:"Media/alta en verano", kids:"Sí, con vigilancia de mareas", wind:"Consultar previsión"},
  {name:"Zahara de los Atunes", type:"Playa larga y ambiente de verano", tags:["playa","gastronomía","escapada"], idealFor:"Comida, paseo y tarde de playa", bestTime:"Mañana o tarde", hostTip:"Funciona muy bien combinada con una reserva para comer.", occupancy:"Alta en verano", kids:"Sí", wind:"Consultar previsión"},
  {name:"Playa de los Alemanes", type:"Paisaje atlántico", tags:["playa","escapada"], idealFor:"Aguas claras y paisaje", bestTime:"Mañana", hostTip:"Lleva agua y revisa accesos/aparcamiento antes de ir.", occupancy:"Alta en temporada", kids:"Sí, según mar", wind:"Sensible al viento"},
  {name:"Bolonia", type:"Salvaje, duna y cultura", tags:["playa","naturaleza","cultura"], idealFor:"Excursión especial con ruinas romanas", bestTime:"Mañana completa", hostTip:"Una de las salidas más memorables si el viento acompaña.", occupancy:"Alta en verano", kids:"Sí", wind:"Muy sensible al viento"},
  {name:"Valdevaqueros", type:"Amplia y surfera", tags:["playa","viento","escapada"], idealFor:"Ambiente surfero y deportes de viento", bestTime:"Mañana o tarde", hostTip:"Ideal si quieres ver ambiente de Tarifa; revisa viento.", occupancy:"Alta en verano", kids:"Según condiciones", wind:"Muy dependiente del viento"},
  {name:"El Palmar", type:"Playa abierta", tags:["playa","atardecer","escapada"], idealFor:"Paseo largo, surf y atardecer", bestTime:"Tarde", hostTip:"Buen plan para combinar con merienda o cena informal.", occupancy:"Alta en temporada", kids:"Sí, según mar", wind:"Consultar previsión"}
];

const windPlans = [
  {title:"Día perfecto de playa", text:"Elige playa cómoda por la mañana, lleva sombrilla y deja la tarde para paseo o terraza."},
  {title:"Día con levante fuerte", text:"Prioriza pueblos, gastronomía, Cádiz, Vejer o rutas cortas resguardadas antes que playas abiertas."},
  {title:"Día con poniente", text:"Suele ser más amable para playa, pero confirma intensidad, oleaje y bandera antes de bañarte."},
  {title:"Día para atardecer", text:"Caños de Meca, Trafalgar, Zahora o El Palmar funcionan si el viento permite estar cómodo."},
  {title:"Día para ruta interior", text:"Medina Sidonia, Vejer o compras gastronómicas son alternativas tranquilas."},
  {title:"Día para Vejer", text:"Calles blancas, miradores y cena: casi siempre buena idea cuando la playa no apetece."},
  {title:"Día para Cádiz/Tarifa", text:"Plan urbano, cultura, paseo y comida si quieres cambiar de paisaje."}
];

const foodCategories = ["Atún rojo de almadraba", "Cocina frente al mar", "Reserva imprescindible", "Tapas y platos para compartir", "Comida informal", "Cena especial", "Producto local", "Paseo marítimo"];
const dishes = ["Atún encebollado", "Tataki de atún", "Tarantelo", "Morrillo", "Ventresca", "Mojama", "Tostas y salazones", "Tacos barbateños", "Pescado frito", "Arroces y guisos marineros"];
const restaurants = [
  {name:"El Campero", category:"Templo del atún rojo", price:"€€€", distance:"Av. Constitución, 5 · imprescindible reservar", idealFor:"Una comida o cena especial centrada en el atún rojo de almadraba.", whatToOrder:"Menú degustación, cortes de atún, guisos marineros y platos para compartir en barra o sala.", why:"Es la referencia gastronómica de Barbate para entender el atún rojo de almadraba con una experiencia más cuidada.", bookingUrl:"https://restauranteelcampero.es/barbate/reserva/", mapsUrl:"https://www.google.com/maps/search/?api=1&query=El%20Campero%20Barbate"},
  {name:"Jarana Barbate", category:"Barbate playa", price:"€€€", distance:"Av. del Atlántico, 1 · paseo marítimo", idealFor:"Comer o cenar junto al mar sin alejarte del paseo marítimo.", whatToOrder:"Atún, producto marinero y platos actuales para compartir con el mar de fondo.", why:"Encaja con huéspedes que quieren una referencia cómoda, escénica y muy conectada con la playa.", bookingUrl:"https://grupomacarena.com/jarana", mapsUrl:"https://www.google.com/maps/search/?api=1&query=Jarana%20Barbate%20Avenida%20del%20Atlantico%201"},
  {name:"Variopinto Barbate", category:"Frente al mar", price:"€€", distance:"Edificio Trafalgar · Paseo Marítimo", idealFor:"Una comida flexible frente al mar, especialmente si buscas algo cómodo desde la playa.", whatToOrder:"Platos para compartir, sabores variados y opciones informales con vistas al paseo.", why:"Aporta una referencia de paseo marítimo más desenfadada para comidas sin complicar el plan de playa.", bookingUrl:"https://www.variopintobarbate.com/", mapsUrl:"https://www.google.com/maps/search/?api=1&query=Variopinto%20Barbate%20Edificio%20Trafalgar%20Paseo%20Maritimo"},
  {name:"La Peña del Atún", category:"Clásico local", price:"€€", distance:"C/ Ancha, 39 · centro de Barbate", idealFor:"Tapear, probar cocina local y comer atún rojo con ambiente barbateño.", whatToOrder:"Salazones, tostas, guisos, tacos barbateños, pescado y especialidades de atún rojo.", why:"Funciona como contrapunto local y cercano: cocina de producto, buen precio y tradición de Barbate.", bookingUrl:"https://www.elatun.es/", mapsUrl:"https://www.google.com/maps/search/?api=1&query=La%20Pe%C3%B1a%20del%20At%C3%BAn%20Barbate%20Calle%20Ancha%2039"}
];

const barbateTimeline = [
  {time:"Mañana", steps:["Playa o paseo marítimo", "Café/desayuno", "Mercado o compra local"]},
  {time:"Mediodía", steps:["Reserva en El Campero, Jarana, Variopinto o La Peña del Atún", "Pide atún rojo o producto marinero para compartir"]},
  {time:"Tarde", steps:["Playa de la Hierbabuena o paseo", "Descanso en la terraza"]},
  {time:"Noche", steps:["Cena en una de las referencias gastronómicas", "Vuelta caminando si eliges paseo marítimo o centro"]}
];

const routes = [
  {name:"Parque Natural de La Breña", duration:"Consulta la ficha oficial", difficulty:"Variable según sendero", bestTime:"Mañana o tarde", idealFor:"Pinar, acantilados, marismas, senderos señalizados e información oficial", recommendation:"Revisa la Ventana del Visitante antes de salir para elegir sendero, equipamientos y avisos del espacio protegido.", webUrl:"https://www.juntadeandalucia.es/medioambiente/portal/web/ventanadelvisitante/detalle-buscador-mapa/-/asset_publisher/Jlbxh2qB3NwR/content/la-bre%C3%91a-y-marismas-del-barbate/255035", webLabel:"Ficha oficial"},
  {name:"La Breña y Marismas en Cádiz Turismo", duration:"Lectura previa rápida", difficulty:"Informativa", bestTime:"Antes de planificar la ruta", idealFor:"Inspirarte con una visión turística del parque natural", recommendation:"Úsala para completar el plan con contexto, ideas de visita y puntos de interés de la provincia.", webUrl:"https://www.cadizturismo.com/naturaleza/espacios-naturales/la-brena-y-marismas-de-barbate", webLabel:"Cádiz Turismo"},
  // Distancia, duración y dificultad: folletos oficiales de la Junta de Andalucía (Marismas: guiadecadiz.com).
  {name:"Sendero del Acantilado", duration:"5,8 km · unas 2 h (solo ida)", difficulty:"Baja", bestTime:"Mañana", idealFor:"Paisaje atlántico, fotos y llegar andando a Los Caños de Meca", recommendation:"Respeta la señalización y la distancia al borde. Lleva agua suficiente y planifica la vuelta: el sendero no es circular.", webUrl:"https://www.juntadeandalucia.es/medioambiente/portal/documents/20151/e9b8229a-fa3b-5e44-6bf0-7c3719be1777", webLabel:"Folleto oficial"},
  {name:"Torre del Tajo", duration:"2,1 km · unos 45 min (solo ida)", difficulty:"Baja", bestTime:"Atardecer con margen", idealFor:"Mirador natural", recommendation:"Consulta estado del sendero y viento.", webUrl:"https://www.juntadeandalucia.es/medioambiente/portal/documents/20151/233f1612-a6b9-69d0-f39b-7524d9d5eb48", webLabel:"Folleto oficial"},
  {name:"Marismas del Barbate", duration:"8,5 km · unas 2 h (lineal)", difficulty:"Media", bestTime:"Mañana", idealFor:"Paseo tranquilo y observación", recommendation:"Terreno llano: evita las horas de calor. Puedes hacer solo un tramo.", webUrl:"https://www.guiadecadiz.com/sites/default/files/rutas_entornos_naturales/barbate/MarismasdelBarbate.pdf", webLabel:"Folleto del sendero"},
  {name:"Breña Bikes", duration:"Según alquiler", difficulty:"A tu ritmo", bestTime:"Mañana o tarde suave", idealFor:"Alquilar bicicletas o e-bikes para moverte por el entorno de La Breña", recommendation:"Reserva con antelación en temporada alta y confirma punto de recogida, autonomía y rutas recomendadas.", webUrl:"https://brenabikes.com/", webLabel:"Alquiler de bicicletas"},
  {name:"Marine Atlantes", duration:"Según salida", difficulty:"Plan guiado", bestTime:"Días de mar tranquilo", idealFor:"Rutas en barco desde Barbate y una perspectiva diferente de la costa", recommendation:"Consulta horarios, disponibilidad y condiciones de viento o mar antes de reservar.", webUrl:"https://marineatlantes.com/", webLabel:"Rutas en barco"}
];

const escapes = [
  {name:"Vejer de la Frontera", see:"Calles blancas, miradores, patios, tiendas bonitas y buen ambiente gastronómico.", ideal:"Tarde sin playa o día con viento", time:"Medio día", best:"Tarde", plan:"Paseo por casco histórico, mirador y cena.", mapsUrl:TOURISM_URLS.vejer},
  {name:"Zahara de los Atunes", see:"Playa amplia, restaurantes y ambiente de verano.", ideal:"Combinar tarde junto al mar después de comer en Barbate", time:"Medio día", best:"Tarde", plan:"Comida en una referencia de Barbate y paseo por la playa de Zahara.", mapsUrl:TOURISM_URLS.barbate},
  {name:"Caños de Meca", see:"Ambiente bohemio, calas y Faro de Trafalgar.", ideal:"Atardecer especial", time:"Tarde", best:"Últimas horas de luz", plan:"Calas, faro y puesta de sol.", mapsUrl:TOURISM_URLS.barbate},
  {name:"Conil", see:"Pueblo marinero, playa y ambiente", ideal:"Paseo y comida informal", time:"Medio día", best:"Mañana o tarde", plan:"Casco urbano, playa y tapas.", mapsUrl:TOURISM_URLS.conil},
  {name:"Tarifa", see:"Casco histórico, ambiente viajero y playas abiertas", ideal:"Día diferente", time:"Día completo", best:"Día con ganas de moverse", plan:"Paseo, comida y playa si el viento acompaña.", mapsUrl:TOURISM_URLS.tarifa},
  {name:"Bolonia", see:"Playa salvaje, duna, paisaje atlántico y ruinas romanas de Baelo Claudia.", ideal:"Excursión memorable", time:"Mañana larga o día", best:"Mañana", plan:"Ruinas, duna, playa y comida sencilla.", mapsUrl:TOURISM_URLS.tarifa},
  {name:"Cádiz", see:"Centro histórico, mar, cultura y tapas", ideal:"Plan urbano con historia", time:"Día completo", best:"Día con viento", plan:"Paseo por centro, mercado y atardecer urbano.", mapsUrl:TOURISM_URLS.cadiz},
  {name:"Medina Sidonia", see:"Historia, vistas y dulces", ideal:"Ruta interior tranquila", time:"Medio día", best:"Mañana", plan:"Casco histórico, miradores y merienda.", mapsUrl:TOURISM_URLS.medinaSidonia},
  {name:"El Palmar", see:"Playa abierta, surf y ambiente relajado", ideal:"Puesta de sol y paseo", time:"Tarde", best:"Atardecer", plan:"Paseo largo y cena informal.", mapsUrl:TOURISM_URLS.vejer}
];

const specialPlans = [
  {title:"Atardecer en Trafalgar", text:"Llega con luz, aparca con calma y camina hasta el faro."},
  {title:"Cena especial en Zahara", text:"Paseo por la playa antes de sentarte a la mesa. Reserva con antelación en verano."},
  {title:"Mañana en Bolonia", text:"Ruinas de Baelo Claudia primero y duna y baño después, si el viento lo permite."},
  {title:"Tarde en Vejer", text:"Piérdete por las calles blancas y quédate a cenar."},
  {title:"Ruta de La Breña", text:"Pinar y acantilado con vistas al Atlántico, a un paso de Barbate."},
  {title:"Día en Cádiz", text:"Mercado, casco antiguo y paseo junto al mar: el mejor plan urbano."},
  {title:"Compra de productos locales para cenar en la terraza", text:"Mojama, conservas y atún de Barbate, y a poner la mesa fuera."},
  {title:"Desayuno lento junto al mar", text:"Sin reloj: café en la terraza o en el paseo marítimo."},
  {title:"Día familiar sin coche", text:"Playa del Carmen, helado, siesta y cena temprana, todo andando."},
  {title:"Ruta gastronómica del atún rojo", text:"Prueba cortes distintos en varios días: tarantelo, morrillo y ventresca."}
];

const services = [
  {name:"Supermercados", mapsUrl:mapsSearch("supermercado cerca de Calle Voraz, Barbate")},
  {name:"Farmacias", mapsUrl:mapsSearch("farmacia en Barbate")},
  {name:"Centro de salud", mapsUrl:mapsSearch("Centro de Salud Barbate")},
  {name:"Aparcamientos", mapsUrl:mapsSearch("aparcamiento cerca de Calle Voraz, Barbate")},
  {name:"Playas", mapsUrl:mapsSearch("playa en Barbate")},
  {name:"Restaurantes", mapsUrl:mapsSearch("restaurante cerca de Calle Voraz, Barbate")},
  {name:"Gasolineras", mapsUrl:mapsSearch("gasolinera en Barbate")},
  {name:"Cajeros", mapsUrl:mapsSearch("cajero automático en Barbate")},
  {name:"Cafeterías", mapsUrl:mapsSearch("cafetería cerca de Calle Voraz, Barbate")},
  {name:"Mercado", mapsUrl:mapsSearch("Mercado de Abastos Barbate")},
  {name:"Puntos de interés", mapsUrl:mapsSearch("qué ver en Barbate")},
  {name:"Herpac · tiendas", mapsUrl:"https://www.herpac.com/tiendas"},
  {name:"Gadira · atún rojo", mapsUrl:"https://www.gadira.com/"}
];

// Teléfonos contrastados el 30-12-2026: turismobarbate.es (teléfonos de interés), andalucia.org y Junta de Andalucía.
const emergencyServices = [
  {name:"Emergencias generales", phones:["112"], note:"Llamada gratuita, 24 horas"},
  {name:"Urgencias sanitarias", phones:["061"], note:"Teléfono de urgencias médicas en Andalucía"},
  {name:"Centro de Salud de Barbate", phones:["600 147 539"], address:"Av. de la Mar, s/n", mapsUrl:mapsSearch("Centro de Salud Barbate")},
  {name:"Salud Responde", phones:["955 545 060"], note:"Información sanitaria y cita previa, 24 horas"},
  {name:"Policía Local", phones:["956 433 800"]},
  {name:"Guardia Civil", phones:["956 430 011"], address:"Av. de Andalucía, 53", mapsUrl:mapsSearch("Guardia Civil Barbate")},
  {name:"Bomberos y Protección Civil", phones:["956 063 607", "956 063 606"]},
  {name:"Oficina de Turismo", phones:["956 063 613"], address:"Paseo Marítimo, 5", mapsUrl:mapsSearch("Oficina de Turismo, Paseo Marítimo 5, Barbate")},
  {name:"Ayuntamiento de Barbate", phones:["956 063 600"]},
  {name:"Sereno, gestión del alojamiento", email:"hola@tusereno.es", note:"Dudas sobre tu estancia, llegada o salida"}
];

const seasons = [
  {title:"Primavera", text:"Almadraba, gastronomía, rutas y temperaturas suaves."},
  {title:"Verano", text:"Playa, chiringuitos, reservas, ambiente y más ocupación."},
  {title:"Otoño", text:"Tranquilidad, paseos, pueblos y gastronomía."},
  {title:"Invierno", text:"Desconexión, naturaleza y escapadas tranquilas."}
];

const hostTips = ["Reserva restaurantes en verano, fines de semana y puentes.", "Mira el viento antes de elegir playa.", "Madrugar mejora mucho la experiencia en verano.", "La terraza es perfecta para desayunos y cenas tranquilas.", "Para una tarde fácil sin coche, paseo marítimo y cena cerca.", "Para una escapada bonita, Vejer casi siempre funciona.", "Para un atardecer especial, Caños de Meca o Trafalgar.", "Lleva agua y protección solar a playas naturales.", "Respeta dunas, senderos y espacios protegidos.", "Evita dejar objetos visibles en el coche en playas aisladas."];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const normalize = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
// El almacenamiento puede estar bloqueado (navegación privada): la guía debe funcionar igual.
const readStore = key => { try { return localStorage.getItem(key); } catch { return null; } };
const writeStore = (key, value) => { try { localStorage.setItem(key, value); } catch { /* sin almacenamiento */ } };
const getFavorites = () => { try { const v = JSON.parse(readStore("vistasMarinasFavorites") || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
const saveFavorites = favs => writeStore("vistasMarinasFavorites", JSON.stringify(favs));
const cardId = (type, name) => `${type}:${name}`;

const SUPPORTED_LANGUAGES = ["es", "en", "de", "fr"];
let currentLanguage = getInitialLanguage();

const ui = {
  es: {
    swipe: "Desliza para ver más", email: "Escribir correo", directions: "Cómo llegar", registration: "Registro turístico", booking: "Ver ficha y disponibilidad",
    title: "Guía Vistas Marinas Barbate | Playas, gastronomía y planes",
    description: "Guía digital para huéspedes de Vistas Marinas Barbate: playas, restaurantes, atún rojo, rutas, pueblos cercanos y consejos prácticos desde el paseo marítimo.",
    navLabel: "Navegación principal", languageLabel: "Selector de idioma", skip: "Saltar al contenido", menu: "Abrir menú",
    brandSmall: "Barbate junto al mar",
    favoriteAria: name => `Guardar ${name} en favoritos`, maps: "Abrir en Google Maps", call: "Llamar/reservar", callShort: "Llamar", openMap: "Abrir mapa", copyAddress: "Copiar dirección",
    addressCopied: "Dirección copiada", copyError: "No se pudo copiar automáticamente",
    all: "todos", localTip: "Tip local", why: "Por qué funciona", contactEditable: "Contacto", backTop: "Volver arriba", tourismWeb: "Web oficial",
    labels: {type:"Tipo", distance:"Distancia", idealFor:"Ideal para", bestTime:"Mejor momento", recommendation:"Recomendación", occupancy:"Ocupación", kids:"Niños", wind:"Viento", whatToOrder:"Qué pedir", duration:"Duración", difficulty:"Dificultad", bestHour:"Mejor hora", see:"Qué ver", recommendedTime:"Tiempo recomendado", suggestedPlan:"Plan sugerido", contact:"Contacto", address:"Dirección"}
  },
  en: {
    swipe: "Swipe to see more", email: "Send an email", directions: "Get directions", registration: "Tourist registration", booking: "Details and availability",
    title: "Vistas Marinas Barbate Guide | Beaches, food and plans",
    description: "Digital guest guide for Vistas Marinas Barbate: beaches, restaurants, bluefin tuna, routes, nearby towns and practical tips from the seafront promenade.",
    navLabel: "Main navigation", languageLabel: "Language selector", skip: "Skip to content", menu: "Open menu",
    brandSmall: "Barbate by the sea",
    favoriteAria: name => `Save ${name} to favorites`, maps: "Open in Google Maps", call: "Call/book", callShort: "Call", openMap: "Open map", copyAddress: "Copy address",
    addressCopied: "Address copied", copyError: "Could not copy automatically",
    all: "all", localTip: "Local tip", why: "Why it works", contactEditable: "Contact", backTop: "Back to top", tourismWeb: "Official website",
    labels: {type:"Type", distance:"Distance", idealFor:"Best for", bestTime:"Best time", recommendation:"Recommendation", occupancy:"Crowds", kids:"Children", wind:"Wind", whatToOrder:"What to order", duration:"Duration", difficulty:"Difficulty", bestHour:"Best time", see:"What to see", recommendedTime:"Recommended time", suggestedPlan:"Suggested plan", contact:"Contact", address:"Address"}
  },
  de: {
    swipe: "Wische für mehr", email: "E-Mail schreiben", directions: "Route anzeigen", registration: "Registrierungsnummer", booking: "Details und Verfügbarkeit",
    title: "Vistas Marinas Barbate Guide | Strände, Gastronomie und Ausflüge",
    description: "Digitaler Gästeguide für Vistas Marinas Barbate: Strände, Restaurants, Roter Thunfisch, Routen, nahe Orte und praktische Tipps von der Strandpromenade.",
    navLabel: "Hauptnavigation", languageLabel: "Sprachauswahl", skip: "Zum Inhalt springen", menu: "Menü öffnen",
    brandSmall: "Barbate am Meer",
    favoriteAria: name => `${name} als Favorit speichern`, maps: "In Google Maps öffnen", call: "Anrufen/reservieren", callShort: "Anrufen", openMap: "Karte öffnen", copyAddress: "Adresse kopieren",
    addressCopied: "Adresse kopiert", copyError: "Automatisches Kopieren nicht möglich",
    all: "alle", localTip: "Lokaler Tipp", why: "Warum es passt", contactEditable: "Kontakt", backTop: "Nach oben", tourismWeb: "Offizielle Website",
    labels: {type:"Art", distance:"Entfernung", idealFor:"Ideal für", bestTime:"Beste Zeit", recommendation:"Empfehlung", occupancy:"Auslastung", kids:"Kinder", wind:"Wind", whatToOrder:"Was bestellen", duration:"Dauer", difficulty:"Schwierigkeit", bestHour:"Beste Uhrzeit", see:"Was sehen", recommendedTime:"Empfohlene Zeit", suggestedPlan:"Planvorschlag", contact:"Kontakt", address:"Adresse"}
  },
  fr: {
    swipe: "Glissez pour voir plus", email: "Écrire un e-mail", directions: "Itinéraire", registration: "Numéro d’enregistrement", booking: "Détails et disponibilités",
    title: "Guide Vistas Marinas Barbate | Plages, gastronomie et sorties",
    description: "Guide numérique pour les hôtes de Vistas Marinas Barbate : plages, restaurants, thon rouge, itinéraires, villages proches et conseils pratiques depuis la promenade maritime.",
    navLabel: "Navigation principale", languageLabel: "Sélecteur de langue", skip: "Aller au contenu", menu: "Ouvrir le menu",
    brandSmall: "Barbate au bord de la mer",
    favoriteAria: name => `Enregistrer ${name} dans les favoris`, maps: "Ouvrir dans Google Maps", call: "Appeler/réserver", callShort: "Appeler", openMap: "Ouvrir la carte", copyAddress: "Copier l’adresse",
    addressCopied: "Adresse copiée", copyError: "Copie automatique impossible",
    all: "tous", localTip: "Conseil local", why: "Pourquoi ça marche", contactEditable: "Contact", backTop: "Retour en haut", tourismWeb: "Site officiel",
    labels: {type:"Type", distance:"Distance", idealFor:"Idéal pour", bestTime:"Meilleur moment", recommendation:"Recommandation", occupancy:"Fréquentation", kids:"Enfants", wind:"Vent", whatToOrder:"Que commander", duration:"Durée", difficulty:"Difficulté", bestHour:"Meilleure heure", see:"À voir", recommendedTime:"Temps conseillé", suggestedPlan:"Plan suggéré", contact:"Contact", address:"Adresse"}
  }
};

function getInitialLanguage() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get("lang");
  const stored = readStore("vistasMarinasLanguage");
  const browser = (navigator.language || "es").slice(0, 2);
  return [fromUrl, stored, browser].find(lang => SUPPORTED_LANGUAGES.includes(lang)) || "es";
}

function t(value) {
  if (typeof value !== "string" || currentLanguage === "es") return value;
  return phraseTranslations[currentLanguage]?.[value] || value;
}

function translateItems(items = []) { return items.map(t); }
function u(key) { return ui[currentLanguage]?.[key] || ui.es[key]; }
function l(key) { return u("labels")[key] || ui.es.labels[key]; }

// Guarda el español original de index.html para poder volver a él al cambiar de idioma.
const spanishStatic = {};
function applyPageTranslation() {
  const pack = ui[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = pack.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", pack.description);
  $(".skip-link").textContent = pack.skip;
  $(".nav").setAttribute("aria-label", pack.navLabel);
  $(".language-switcher").setAttribute("aria-label", pack.languageLabel);
  $(".sr-only", $(".nav-toggle")).textContent = pack.menu;
  $(".brand small").textContent = pack.brandSmall;
  $("#siteSearch").placeholder = {es: "Ej. atún, niños, atardecer...", en: "E.g. tuna, children, sunset...", de: "Z. B. Thunfisch, Kinder...", fr: "Ex. thon, enfants, coucher..."}[currentLanguage];
  $("#backToTop").setAttribute("aria-label", pack.backTop);
  $$(".language-switcher button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === currentLanguage)));
  const selectors = new Set(Object.values(staticTranslations).flatMap(Object.keys));
  selectors.forEach(selector => {
    const node = $(selector);
    if (!node) return;
    spanishStatic[selector] ??= node.innerHTML;
    node.innerHTML = staticTranslations[currentLanguage]?.[selector] ?? spanishStatic[selector];
  });
}

const slug = text => normalize(text).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const cardAnchor = (type, name) => `card-${type}-${slug(name)}`;
const telHref = phone => `tel:${phone.replace(/\s/g, "")}`;

function htmlList(items) { return `<ul>${items.map(item => `<li>${t(item)}</li>`).join("")}</ul>`; }
function tagsHtml(tags = []) { return `<div class="card-meta">${tags.map(tag => `<span class="pill">${t(tag)}</span>`).join("")}</div>`; }
function row(label, value) { return value ? `<p><strong>${label}:</strong> ${t(value)}</p>` : ""; }
function favoriteButton(type, name) {
  const id = cardId(type, name);
  const active = getFavorites().includes(id);
  return `<button class="icon-btn favorite ${active ? "active" : ""}" type="button" data-fav-id="${id}" aria-pressed="${active}" aria-label="${u("favoriteAria")(t(name))}">${active ? "★" : "☆"}</button>`;
}
function linkButton(url, label, extraClass = "") {
  return url ? `<a class="btn ${extraClass}" href="${url}" target="_blank" rel="noopener">${label}</a>` : "";
}
function copyButton(address) {
  return address ? `<button class="btn copy-address" type="button" data-copy="${address}">${u("copyAddress")}</button><span class="copy-feedback" aria-live="polite"></span>` : "";
}

function renderStaticContent() {
  $("#apartmentMoments").innerHTML = apartmentMoments.map((text, index) => `<article class="mini-card"><span aria-hidden="true">${["☕","🌊","🐟","🚶","🧺","🍽️","🚗"][index]}</span><strong>${t(text)}</strong></article>`).join("");
  $("#quickLinks").innerHTML = quickLinks.map(([title, href, text]) => `<a class="quick-card" href="${href}"><strong>${t(title)}</strong><small>${t(text)}</small></a>`).join("");
  $("#noCarItineraries").innerHTML = noCarItineraries.map((item, i) => `<article class="timeline-item"><span>${i + 1}</span><h3>${t(item.time)}</h3>${htmlList(item.steps)}</article>`).join("");
  $("#windGrid").innerHTML = windPlans.map(item => `<article class="card"><h3>${t(item.title)}</h3><p>${t(item.text)}</p></article>`).join("");
  $("#foodCategories").innerHTML = foodCategories.map(item => `<span>${t(item)}</span>`).join("");
  $("#dishList").innerHTML = dishes.map(item => `<span>${t(item)}</span>`).join("");
  $("#barbateTimeline").innerHTML = barbateTimeline.map((item, i) => `<article class="timeline-item"><span>${i + 1}</span><h3>${t(item.time)}</h3>${htmlList(item.steps)}</article>`).join("");
  $("#specialPlans").innerHTML = specialPlans.map(item => `<article class="card" id="${cardAnchor("especial", item.title)}"><h3>${t(item.title)}</h3><p>${t(item.text)}</p><div class="card-actions">${favoriteButton("especial", item.title)}</div></article>`).join("");
  $("#seasonGrid").innerHTML = seasons.map(item => `<article class="card"><h3>${t(item.title)}</h3><p>${t(item.text)}</p></article>`).join("");
  $("#hostTips").innerHTML = hostTips.map(tip => `<div class="tip">${t(tip)}</div>`).join("");
  $("#windLink").href = apartmentInfo.windUrl;
  $("#bookingLink").href = $("#baseBooking").href = apartmentInfo.bookingUrl;
  $("#footerContact").innerHTML = `${u("contactEditable")}: <a href="mailto:${apartmentInfo.hostEmail}">${apartmentInfo.hostEmail}</a>${apartmentInfo.registration ? `<br>${u("registration")}: ${apartmentInfo.registration}` : ""}`;
}

function renderPlans() {
  const filter = $(".chip.active")?.dataset.filter || "todos";
  const query = $("#siteSearch").value.trim();
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = (...texts) => { const hay = normalize(texts.flatMap(x => x ? [x, t(x)] : []).join(" ")); return words.every(word => hay.includes(word)); };
  const filtered = plans.filter(plan => (filter === "todos" || plan.tags.includes(filter)) && matches(plan.title, plan.text, plan.tip, ...plan.tags));
  $("#plansGrid").innerHTML = filtered.map(plan => `<article class="card" id="${cardAnchor("plan", plan.title)}"><h3>${t(plan.title)}</h3>${tagsHtml(plan.tags)}<p>${t(plan.text)}</p><p><strong>${u("localTip")}:</strong> ${t(plan.tip)}</p><div class="card-actions">${favoriteButton("plan", plan.title)}</div></article>`).join("");
  $("#plansGrid").scrollLeft = 0;

  // Con texto escrito, se busca además en playas, restaurantes, rutas, escapadas, momentos y servicios.
  const found = query.length < 2 ? [] : [
    ...beaches.filter(x => matches(x.name, x.type, x.idealFor, x.hostTip, ...x.tags)).map(x => ["playa", x.name]),
    ...restaurants.filter(x => matches(x.name, x.category, x.idealFor, x.whatToOrder, x.why)).map(x => ["restaurante", x.name]),
    ...routes.filter(x => matches(x.name, x.idealFor, x.recommendation)).map(x => ["ruta", x.name]),
    ...escapes.filter(x => matches(x.name, x.see, x.ideal, x.plan)).map(x => ["escapada", x.name]),
    ...specialPlans.filter(x => matches(x.title, x.text)).map(x => ["especial", x.title]),
    ...services.filter(x => matches(x.name)).map(x => ["servicio", x.name]),
    ...emergencyServices.filter(x => matches(x.name)).map(x => ["urgencia", x.name])
  ];
  $("#searchResults").hidden = found.length === 0;
  $("#searchLinks").innerHTML = found.slice(0, 12).map(([type, name]) => `<a href="#${cardAnchor(type, name)}">${t(name)}</a>`).join("");
  $("#emptyState").hidden = filtered.length + found.length > 0;
  updateSwipeHints();
}

function renderCards() {
  $("#beachesGrid").innerHTML = beaches.map(beach => `<article class="card" id="${cardAnchor("playa", beach.name)}"><h3>${t(beach.name)}</h3>${tagsHtml(beach.tags)}${row(l("type"), beach.type)}${row(l("distance"), beach.distance)}${row(l("idealFor"), beach.idealFor)}${row(l("bestTime"), beach.bestTime)}${row(l("recommendation"), beach.hostTip)}<p><strong>${l("occupancy")}:</strong> ${t(beach.occupancy)} · <strong>${l("kids")}:</strong> ${t(beach.kids)} · <strong>${l("wind")}:</strong> ${t(beach.wind)}</p><div class="card-actions">${linkButton(mapsSearch(`${beach.name}, Cádiz`), u("openMap"))}${favoriteButton("playa", beach.name)}</div></article>`).join("");
  $("#restaurantsGrid").innerHTML = restaurants.map((rest, index) => `<article class="card restaurant-card" id="${cardAnchor("restaurante", rest.name)}"><span class="restaurant-number">${String(index + 1).padStart(2, "0")}</span><h3>${t(rest.name)}</h3>${tagsHtml([rest.category, rest.price])}${row(l("idealFor"), rest.idealFor)}${row(l("whatToOrder"), rest.whatToOrder)}${row(u("why"), rest.why)}${row(l("address"), rest.distance)}<div class="card-actions">${linkButton(rest.bookingUrl, t("Web/reservar"), "primary")}${linkButton(rest.mapsUrl, u("openMap"))}${favoriteButton("restaurante", rest.name)}</div></article>`).join("");
  $("#routesGrid").innerHTML = routes.map(route => `<article class="card" id="${cardAnchor("ruta", route.name)}"><h3>${t(route.name)}</h3>${row(l("duration"), route.duration)}${row(l("difficulty"), route.difficulty)}${row(l("bestHour"), route.bestTime)}${row(l("idealFor"), route.idealFor)}${row(l("recommendation"), route.recommendation)}<div class="card-actions">${linkButton(route.webUrl, t(route.webLabel || "Web oficial"))}${favoriteButton("ruta", route.name)}</div></article>`).join("");
  $("#escapesGrid").innerHTML = escapes.map(escape => `<article class="card" id="${cardAnchor("escapada", escape.name)}"><h3>${t(escape.name)}</h3>${row(l("see"), escape.see)}${row(l("idealFor"), escape.ideal)}${row(l("recommendedTime"), escape.time)}${row(l("bestTime"), escape.best)}${row(l("suggestedPlan"), escape.plan)}<div class="card-actions">${linkButton(escape.mapsUrl, u("tourismWeb"))}${favoriteButton("escapada", escape.name)}</div></article>`).join("");
  $("#servicesGrid").innerHTML = services.map(service => `<a class="map-button" id="${cardAnchor("servicio", service.name)}" href="${service.mapsUrl}" target="_blank" rel="noopener"><span>${t(service.name)}</span><span aria-hidden="true">↗</span></a>`).join("");
  $("#emergencyGrid").innerHTML = emergencyServices.map(service => `<article class="card emergency-card" id="${cardAnchor("urgencia", service.name)}"><h3>${t(service.name)}</h3>${service.address || service.note ? `<p>${t(service.address || service.note)}</p>` : ""}<div class="card-actions">${(service.phones || []).map(phone => `<a class="btn primary" href="${telHref(phone)}" aria-label="${u("callShort")} ${phone}"><span aria-hidden="true">📞</span> ${phone}</a>`).join("")}${service.email ? `<a class="btn primary" href="mailto:${service.email}">${service.email}</a>` : ""}${linkButton(service.mapsUrl, u("openMap"))}</div></article>`).join("");
}

function renderApartmentInfo() {
  const info = [
    ["Dirección", apartmentInfo.address], ["Aparcamiento", apartmentInfo.parking], ["Llegada autónoma", "Instrucciones a través del portal del huésped"], ["Check-in", apartmentInfo.checkIn], ["Check-out reserva directa", apartmentInfo.checkOutDirect], ["Check-out plataforma externa", apartmentInfo.checkOutPlatform], ["Capacidad", apartmentInfo.capacity], ["Habitaciones", apartmentInfo.bedrooms], ["Baño", apartmentInfo.bathrooms], ["Cocina", "Cocina equipada"], ["Climatización", "Aire acondicionado en el salón y ventiladores de techo en los dormitorios"], ["Lavadora", "Incluida"], ["Exterior", "Terraza/patio privados y balcón con vistas laterales a la playa"], ["Ropa de cama y toallas", "Incluidas"], ["Cuna", "Gratis si reservas en tusereno.es y la pides al reservar"], ["Mascotas", "Bajo consulta"], ["Gestión", apartmentInfo.managedBy]
  ];
  const cells = info.map(([label, value]) => `<div class="info-item"><strong>${t(label)}</strong><span>${t(value)}</span>${label === "Dirección" ? `<div class="card-actions">${linkButton(apartmentInfo.mapsUrl, u("directions"))}${copyButton(value)}</div>` : ""}</div>`);
  if (apartmentInfo.registration) cells.push(`<div class="info-item"><strong>${u("registration")}</strong><span>${apartmentInfo.registration}</span></div>`);
  $("#apartmentInfoGrid").innerHTML = cells.join("");
}

function renderFilterChips(activeFilter = "todos") {
  const filters = ["todos", ...new Set(plans.flatMap(plan => plan.tags))];
  $("#filterChips").innerHTML = filters.map(filter => `<button class="chip ${filter === activeFilter ? "active" : ""}" type="button" data-filter="${filter}" aria-pressed="${filter === activeFilter}">${filter === "todos" ? u("all") : t(filter)}</button>`).join("");
}

function renderFavorites() {
  const known = [
    ...plans.map(x => ["plan", x.title]), ...beaches.map(x => ["playa", x.name]), ...restaurants.map(x => ["restaurante", x.name]),
    ...routes.map(x => ["ruta", x.name]), ...escapes.map(x => ["escapada", x.name]), ...specialPlans.map(x => ["especial", x.title])
  ];
  const favorites = getFavorites();
  const saved = known.filter(([type, name]) => favorites.includes(cardId(type, name)));
  $("#favoritesPanel").hidden = saved.length === 0;
  $("#favoritesLinks").innerHTML = saved.map(([type, name]) => `<a href="#${cardAnchor(type, name)}">${t(name)}</a>`).join("");
}

// En el móvil las tarjetas se deslizan en horizontal; el aviso solo se muestra donde hay más de una.
function updateSwipeHints() {
  $$(".cards-grid:not(.stack), .timeline-grid, .mini-grid").forEach(grid => {
    let hint = grid.previousElementSibling;
    if (!hint?.classList.contains("swipe-hint")) {
      hint = document.createElement("p");
      hint.className = "swipe-hint";
      hint.setAttribute("aria-hidden", "true");
      grid.before(hint);
    }
    hint.textContent = `${u("swipe")} (${grid.children.length}) →`;
    hint.classList.toggle("off", grid.children.length < 2);
  });
}

function setupFilters() {
  $("#filterChips").addEventListener("click", event => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    $$(".chip").forEach(item => { item.classList.toggle("active", item === chip); item.setAttribute("aria-pressed", String(item === chip)); });
    renderPlans();
  });
  $("#siteSearch").addEventListener("input", renderPlans);
}

function renderAll() {
  const activeFilter = $(".chip.active")?.dataset.filter;
  applyPageTranslation();
  renderFilterChips(activeFilter);
  renderStaticContent();
  renderCards();
  renderPlans();
  renderApartmentInfo();
  renderDailyRecommendation();
  renderFavorites();
}

function setupInteractions() {
  document.addEventListener("click", event => {
    const fav = event.target.closest(".favorite");
    if (fav) {
      const id = fav.dataset.favId;
      const favorites = getFavorites();
      const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
      saveFavorites(next);
      const active = next.includes(id);
      $$(`[data-fav-id="${CSS.escape(id)}"]`).forEach(button => {
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
        button.textContent = active ? "★" : "☆";
      });
      renderFavorites();
    }

    const copy = event.target.closest(".copy-address");
    if (copy) {
      const feedback = copy.parentElement.querySelector(".copy-feedback");
      const done = text => { if (feedback) feedback.textContent = text; };
      if (!navigator.clipboard) return done(u("copyError"));
      navigator.clipboard.writeText(copy.dataset.copy).then(() => done(u("addressCopied"))).catch(() => done(u("copyError")));
    }
  });

  $(".language-switcher").addEventListener("click", event => {
    const button = event.target.closest("button[data-lang]");
    if (!button || button.dataset.lang === currentLanguage) return;
    currentLanguage = button.dataset.lang;
    writeStore("vistasMarinasLanguage", currentLanguage);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", currentLanguage);
    history.replaceState(null, "", url);
    renderAll();
  });

  const navToggle = $(".nav-toggle");
  const navLinks = $("#navLinks");
  const setMenu = open => { navLinks.classList.toggle("open", open); navToggle.setAttribute("aria-expanded", String(open)); };
  navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  document.addEventListener("click", event => { if (event.target.closest("#navLinks a") || !event.target.closest(".nav")) setMenu(false); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") setMenu(false); });

  const backToTop = $("#backToTop");
  window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 520), {passive: true});
  backToTop.addEventListener("click", () => window.scrollTo({top: 0}));
}

function renderDailyRecommendation() {
  const recommendation = plans[new Date().getDate() % plans.length];
  $("#dailyRecommendation").innerHTML = `<h3>${t(recommendation.title)}</h3><p>${t(recommendation.text)}</p><p><strong>${u("localTip")}:</strong> ${t(recommendation.tip)}</p>`;
}

function init() {
  renderAll();
  setupFilters();
  setupInteractions();
  // Las tarjetas se crean aquí, así que un enlace directo a una sección hay que resolverlo después.
  if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

document.addEventListener("DOMContentLoaded", init);
