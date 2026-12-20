/* ============================================================
   ALPHA TRAVEL PARACAS — app.js
   SPA en JS puro: router por hash, catálogo, reserva y WhatsApp
   ============================================================ */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     1. DATOS DEL NEGOCIO
     --------------------------------------------------------- */
  const WHATSAPP_NUMBER = "51962373105";
  const CONTACT_EMAIL = "reservas@alphatravelparacas.pe";
  const USD_TO_PEN_RATE = 3.474;

  // Fallbacks de imagen (nunca quedan rotas) — fotos libres de Unsplash
  const FALLBACK = {
    ballestas: "https://images.unsplash.com/photo-1734793807355-4ceac519e366?fm=jpg&q=70&w=1200&auto=format&fit=crop",
    barco: "https://images.unsplash.com/photo-1673878391998-50a50a51977b?fm=jpg&q=70&w=1200&auto=format&fit=crop",
    dunas: "https://images.unsplash.com/photo-1448838520990-b0f959a7da46?fm=jpg&q=70&w=1200&auto=format&fit=crop"
  };

  function imgTag(localPath, fallbackKey, alt, extraAttrs) {
    return `<img src="img/${localPath}" alt="${alt}" ${extraAttrs || ""} onerror="this.onerror=null;this.src='${FALLBACK[fallbackKey]}';">`;
  }

  // Pareto: Islas Ballestas y Full Day Paracas van primero (más reservados)
  const TOURS = [
    {
      id: "islas-ballestas",
      name: "Islas Ballestas",
      badge: "Más popular",
      category: "Paracas",
      duration: "2 horas aprox.",
      schedule: "Salidas diarias: 8:00, 9:00 y 10:00 a.m.",
      priceFrom: null,
      priceCurrency: "USD",
      img: "islas-ballestas.jpg",
      fallback: "ballestas",
      short: "Navega alrededor de las islas y observa el Candelabro y la fauna marina de Paracas.",
      description: "Embárcate desde Paracas y contempla el Candelabro, los lobos marinos, los pingüinos de Humboldt y las aves marinas desde el agua. Es un recorrido panorámico: no se desembarca en las islas.",
      experienceHighlight: "Durante la navegación también podrás distinguir el Candelabro, un geoglifo trazado en una ladera de la península de Paracas. Su origen exacto no está confirmado.",
      itinerary: [
        { time: "8:00, 9:00 o 10:00 a.m.", title: "Salida en embarcación", text: "Presentación en la oficina 15 minutos antes." },
        { time: "Durante el recorrido", title: "Candelabro e Islas Ballestas", text: "Observación panorámica de las islas y su fauna desde la embarcación." },
        { time: "2 horas aprox.", title: "Regreso a Paracas", text: "Fin del recorrido en el punto de salida." }
      ],
      includes: ["Embarcación", "Guía oficial bilingüe", "Chaleco salvavidas"],
      excludes: ["Tasa de SERNANP", "Tasa de muelle", "Alimentación"]
    },
    {
      id: "full-day-paracas",
      name: "Paracas Full Day",
      badge: "Más vendido",
      category: "Paracas",
      duration: "7 horas aprox.",
      schedule: "Salidas diarias, 8:00 a.m. – 3:00 p.m.",
      priceFrom: 27,
      priceCurrency: "USD",
      img: "full-day-paracas.jpg",
      fallback: "barco",
      short: "Islas Ballestas y los principales paisajes de la Reserva Nacional en una jornada.",
      description: "Disfruta dos paisajes en una sola jornada: navega alrededor de las Islas Ballestas y continúa en bus por miradores y playas de la Reserva Nacional de Paracas. Entre ambos recorridos tendrás una pausa en El Chaco; el almuerzo y las entradas se pagan aparte.",
      experienceHighlight: "El contraste es parte del viaje: primero el litoral y su fauna marina; después, playas, acantilados y paisajes desérticos de la Reserva Nacional.",
      itinerary: [
        { time: "8:00 – 10:00 a.m.", title: "Islas Ballestas", text: "Recorrido en embarcación y observación de fauna marina." },
        { time: "10:00 – 11:00 a.m.", title: "Tiempo libre en El Chaco", text: "Pausa antes de continuar el itinerario." },
        { time: "11:00 a.m. – 3:00 p.m.", title: "Reserva Nacional de Paracas", text: "Visita en bus turístico a Playa Roja, miradores y otras paradas del recorrido." }
      ],
      includes: ["Recojo en hotel de Paracas", "Recojo en terminal de buses de Paracas", "Recojo en oficina de Paracas", "Guía oficial bilingüe", "Chaleco salvavidas"],
      excludes: ["Tasa de SERNANP", "Tasa de muelle", "Entrada a la Reserva Nacional", "Almuerzo", "Propinas"]
    },
    {
      id: "reserva-paracas",
      name: "Reserva Nacional de Paracas en bus turístico",
      badge: "Bus turístico",
      category: "Paracas",
      duration: "4 horas aprox.",
      schedule: "Servicio compartido: 11:00 a.m. – 3:00 p.m.",
      priceFrom: 15,
      priceCurrency: "USD",
      feeNote: "Tarifa SERNANP publicada: S/ 11 adultos y S/ 3 niños. Confirma el importe vigente con la agencia.",
      img: "reserva-paracas.jpg",
      fallback: "ballestas",
      short: "Recorre Playa Roja, La Catedral, La Mina y Lagunillas con guía.",
      description: "Descubre los paisajes más conocidos de la Reserva Nacional en un recorrido compartido: Playa Roja, miradores, La Mina y Lagunillas. El itinerario incluye paradas para disfrutar la costa; la entrada SERNANP y el almuerzo no están incluidos.",
      experienceHighlight: "La ruta reúne costa y desierto en un mismo recorrido. En las paradas podrás apreciar cómo cambian los colores del paisaje entre los acantilados, la arena y el mar.",
      itinerary: [
        { time: "11:00 a.m.", title: "Salida", text: "Recojo en hotel, terminal de buses u oficina de Paracas." },
        { time: "Durante el recorrido", title: "Playa Roja y miradores", text: "Paradas panorámicas en los principales atractivos de la reserva." },
        { time: "Aprox. 1 hora", title: "Playa La Mina y Lagunillas", text: "Tiempo para disfrutar la playa y almorzar por cuenta propia." },
        { time: "3:00 p.m.", title: "Retorno", text: "Fin del recorrido en Paracas." }
      ],
      includes: ["Movilidad en bus turístico", "Guía oficial bilingüe", "Recojo en hotel de Paracas", "Recojo en terminal de buses de Paracas", "Recojo en oficina de Paracas"],
      excludes: ["Entrada SERNANP", "Almuerzo"]
    },
    {
      id: "mini-buggys",
      name: "Mini Buggies Tour – Paracas",
      badge: "Aventura",
      category: "Aventura",
      duration: "2 horas",
      schedule: "Salidas diarias: 9:00, 11:00 a.m., 1:00 y 3:00 p.m.",
      priceFrom: 35,
      priceCurrency: "USD",
      feeNote: "Entrada SERNANP publicada: S/ 11 por persona. Solo mayores de 17 años pueden conducir; confirma el monto vigente.",
      img: "full-day-paracas.jpg",
      fallback: "dunas",
      short: "Conduce un minibuggy por rutas señalizadas de la Reserva Nacional de Paracas.",
      description: "Pon a prueba tu espíritu aventurero conduciendo un minibuggy por rutas señalizadas de la Reserva Nacional, con paradas en Yumaque, Playa Roja e Istmo. Cada vehículo admite hasta dos personas y solo mayores de 17 años pueden conducir.",
      experienceHighlight: "Más que dunas: el recorrido conecta varios paisajes de la reserva. Disfruta las paradas panorámicas y sigue siempre la ruta señalizada junto con tu guía.",
      itinerary: [
        { time: "9:00, 11:00 a.m., 1:00 o 3:00 p.m.", title: "Salida desde Paracas", text: "Presentación en la oficina 15 minutos antes." },
        { time: "Durante el recorrido", title: "Yumaque, Playa Roja e Istmo", text: "Paradas guiadas en los atractivos de la reserva." },
        { time: "2 horas aprox.", title: "Regreso", text: "Retorno al punto de partida en Paracas." }
      ],
      includes: ["Guía oficial bilingüe", "Atención personalizada", "Casco, rodilleras y coderas"],
      excludes: ["Entrada SERNANP", "Almuerzo", "Propinas"]
    },
    {
      id: "cuatrimotos",
      name: "ATV Tour – Paracas",
      badge: "Adrenalina",
      category: "Aventura",
      duration: "2 horas",
      schedule: "Salidas diarias: 9:00, 11:00 a.m., 1:00 y 3:00 p.m.",
      priceFrom: 30,
      priceCurrency: "USD",
      feeNote: "Entrada SERNANP publicada: S/ 11 por persona. Solo mayores de 17 años pueden conducir; confirma el monto vigente.",
      img: "reserva-paracas.jpg",
      fallback: "dunas",
      short: "Conduce una cuatrimoto individual por la Reserva Nacional de Paracas con guía.",
      description: "Explora la Reserva Nacional a bordo de una cuatrimoto individual, acompañado por un guía, y visita Yumaque, Playa Roja y el mirador del Istmo. La conducción está reservada para mayores de 17 años.",
      experienceHighlight: "En las paradas de Yumaque, Playa Roja e Istmo podrás apreciar distintos perfiles del litoral y el desierto de Paracas; la experiencia se realiza con guía.",
      itinerary: [
        { time: "9:00, 11:00 a.m., 1:00 o 3:00 p.m.", title: "Salida desde Paracas", text: "Presentación en la oficina 15 minutos antes." },
        { time: "Durante el recorrido", title: "Yumaque, Playa Roja e Istmo", text: "Ruta acompañada por guía especializado." },
        { time: "2 horas aprox.", title: "Regreso", text: "Fin del recorrido en Paracas." }
      ],
      includes: ["Guía oficial bilingüe", "Atención personalizada", "Casco, rodilleras y coderas"],
      excludes: ["Entrada SERNANP", "Almuerzo", "Propinas"]
    },
    {
      id: "huacachina",
      name: "Tubulares y sandboarding en Huacachina",
      badge: "Ica",
      category: "Ica / Huacachina",
      duration: "1 hora",
      schedule: "Cada hora, de 9:00 a.m. a 5:00 p.m.",
      priceFrom: 15,
      priceCurrency: "USD",
      feeNote: "El tubular es conducido por un operador; el pasajero no conduce. La tasa turística publicada es S/ 3.60 por persona.",
      img: "blog-fullday.jpg",
      fallback: "dunas",
      short: "Paseo compartido en tubular por las dunas y sandboarding clásico en el oasis.",
      description: "Siente la emoción de las dunas en un paseo compartido en tubular con conductor y prueba el sandboarding clásico en Huacachina. La actividad dura cerca de una hora; el traslado desde Paracas no está incluido.",
      experienceHighlight: "Huacachina combina la laguna del oasis con un amplio cinturón de dunas: en una misma salida pasas del borde del agua al paisaje desértico.",
      itinerary: [
        { time: "Cada hora, 9:00 a.m. – 5:00 p.m.", title: "Salida en tubular", text: "Conductor especializado realiza el recorrido por las dunas." },
        { time: "Durante el tour", title: "Sandboarding clásico", text: "Descenso sobre la arena sentado o echado." },
        { time: "1 hora aprox.", title: "Regreso al oasis", text: "Fin de la actividad en Huacachina." }
      ],
      includes: ["Paseo en tubular con conductor especializado", "Sandboarding clásico", "Atención personalizada"],
      excludes: ["Tasa turística", "Traslado Paracas–Ica", "Alimentación"]
    },
    {
      id: "tambo-colorado",
      name: "Tambo Colorado",
      badge: "Cultural",
      category: "Cultural",
      duration: "3 horas y 30 minutos",
      schedule: "Salidas diarias; horario por coordinar",
      priceFrom: 40,
      priceCurrency: "USD",
      feeNote: "Recojo desde el puerto San Martín: adicional publicado de US$ 15 por persona. Confirmar tarifa y modalidad.",
      img: "reserva-paracas.jpg",
      fallback: "dunas",
      short: "Visita guiada al complejo arqueológico inca de adobe, con traslado desde Paracas.",
      description: "Conoce Tambo Colorado, un antiguo asentamiento inca de adobe en el valle del río Pisco, en una excursión con traslado y guía desde Paracas. La salida puede coordinarse en modalidad privada o compartida; confirma el horario y los detalles antes de reservar.",
      experienceHighlight: "Al recorrer sus recintos de adobe podrás observar restos de color en algunos muros, un detalle que destaca en este complejo arqueológico del valle de Pisco.",
      itinerary: [
        { time: "Horario coordinado", title: "Recojo en Paracas", text: "Recojo desde el hospedaje; el recojo en el puerto San Martín tiene cargo adicional." },
        { time: "Durante el recorrido", title: "Visita a Tambo Colorado", text: "Exploración del complejo con guía oficial." },
        { time: "3 h 30 min aprox.", title: "Retorno", text: "Traslado de regreso a Paracas." }
      ],
      includes: ["Traslado de ida y vuelta", "Guía oficial bilingüe"],
      excludes: ["Almuerzo", "Propinas"]
    },
    {
      id: "oasis-costa-rica",
      name: "Oasis Costa Rica en Paracas",
      badge: "Oasis",
      category: "Paracas",
      duration: "3 horas aprox.",
      schedule: "Salidas diarias; primer horario 9:00 a.m. y último 3:00 p.m.",
      priceFrom: 40,
      priceCurrency: "USD",
      img: "full-day-paracas.jpg",
      fallback: "dunas",
      short: "Explora el desierto en tubular y disfruta de kayak, paddle, botes y sandboarding.",
      description: "Viaja en tubular desde Paracas hacia el Oasis Costa Rica entre zonas agrícolas y dunas. Al llegar podrás consultar las actividades disponibles en la laguna y el sandboarding; confirma con la agencia cuáles operan en tu fecha.",
      experienceHighlight: "La experiencia combina el paisaje desértico con una laguna. Las actividades acuáticas pueden variar, así que confirma cuáles estarán disponibles el día de tu visita.",
      itinerary: [
        { time: "9:00 a.m. – 3:00 p.m.", title: "Salida coordinada", text: "Recojo en hotel de Paracas." },
        { time: "Durante el recorrido", title: "Ruta en tubular y oasis", text: "Recorrido por el desierto y visita a la laguna." },
        { time: "3 horas aprox.", title: "Retorno a Paracas", text: "Fin del servicio en la ciudad." }
      ],
      includes: ["Tubular", "Kayak, paddle y paseo en bote", "Sandboarding", "Recojo en hotel"],
      excludes: ["Bebidas", "Alimentación", "Propinas"]
    },
    {
      id: "islas-ballestas-oasis",
      name: "Islas Ballestas y Oasis Costa Rica",
      badge: "Experiencia combinada",
      category: "Paracas",
      duration: "Día completo",
      schedule: "Ballestas: 8:00, 9:00 o 10:00 a.m. · Oasis: 11:00 a.m., 12:00, 1:00 o 3:00 p.m.",
      priceFrom: 55,
      priceCurrency: "USD",
      feeNote: "Tasas publicadas: S/ 11 de SERNANP y S/ 5 de muelle por persona. Confirma si los importes siguen vigentes.",
      img: "full-day-paracas.jpg",
      fallback: "barco",
      short: "Combina el paseo en embarcación por Ballestas con una aventura en tubular en el oasis.",
      description: "Combina una navegación panorámica por las Islas Ballestas con una travesía en tubular hasta el Oasis Costa Rica. La propuesta reúne mar, dunas y actividades en la laguna; los horarios y la disponibilidad se coordinan con la agencia.",
      experienceHighlight: "Es una jornada de contrastes: observa la costa desde el mar y luego cambia de escenario hacia las dunas y la laguna del oasis.",
      itinerary: [
        { time: "8:00, 9:00 o 10:00 a.m.", title: "Islas Ballestas", text: "Recorrido en embarcación con guía bilingüe y chaleco salvavidas." },
        { time: "11:00 a.m., 12:00, 1:00 o 3:00 p.m.", title: "Oasis Costa Rica", text: "Tubular, kayak, paddle, paseo en bote y sandboarding." }
      ],
      includes: ["Recojo en hotel de Paracas", "Recojo en terminal de buses de Paracas", "Recojo en oficina de Paracas", "Guía oficial bilingüe", "Chaleco salvavidas", "Traslado en tubular al oasis", "Actividades en la laguna", "Sandboarding"],
      excludes: ["Tasas SERNANP y muelle", "Almuerzo", "Propinas"]
    },
    {
      id: "oasis-dunas-california",
      name: "Oasis Costa Rica y Dunas de California",
      badge: "Por confirmar",
      category: "Paracas",
      duration: "Por confirmar",
      schedule: "Consultar disponibilidad por WhatsApp",
      priceFrom: null,
      priceCurrency: "USD",
      illustrative: true,
      img: "tour-dunas-california.jpg",
      fallback: "dunas",
      short: "Paquete combinado mencionado en el brief; consulta los detalles y disponibilidad con la agencia.",
      description: "¿Te gustaría combinar oasis y dunas en una misma experiencia? Este paquete aparece en el catálogo, pero la ruta, las actividades, los horarios y el precio aún deben confirmarse con Alpha Travel antes de reservar.",
      experienceHighlight: "La propuesta podría reunir una laguna desértica y dunas abiertas. Pregunta qué puntos se visitan y qué actividades están realmente incluidas en la fecha elegida.",
      itinerary: [
        { time: "Por coordinar", title: "Detalles del paquete", text: "La secuencia y las actividades se confirmarán directamente con Alpha Travel." }
      ],
      includes: ["Componentes del paquete por confirmar", "Actividades incluidas por confirmar"],
      excludes: ["Precio por confirmar", "Ruta y duración por confirmar", "Horario por confirmar", "Disponibilidad por confirmar"]
    },
    {
      id: "catamaran",
      name: "Catamarán",
      badge: "Por confirmar",
      category: "Paracas",
      duration: "Por confirmar",
      schedule: "Consultar disponibilidad por WhatsApp",
      priceFrom: null,
      priceCurrency: "USD",
      illustrative: true,
      img: "tour-catamaran.jpg",
      fallback: "barco",
      short: "Opción de navegación en catamarán; consulta los detalles directamente con la agencia.",
      description: "¿Quieres conocer Paracas desde el mar? Consulta si hay salidas en catamarán y confirma la ruta, la duración, el horario y qué incluye esta experiencia antes de elegirla.",
      experienceHighlight: "La costa se aprecia de otra manera desde el agua. La ruta y las paradas dependen de la salida disponible, por eso conviene confirmarlas antes de reservar.",
      itinerary: [
        { time: "Por coordinar", title: "Detalles del servicio", text: "Consulta la ruta y las condiciones disponibles directamente con Alpha Travel." }
      ],
      includes: ["Servicio en catamarán por confirmar", "Condiciones de salida por confirmar"],
      excludes: ["Precio por confirmar", "Ruta y duración por confirmar", "Horario por confirmar", "Disponibilidad por confirmar"]
    },
    {
      id: "parapente",
      name: "Parapente",
      badge: "Por confirmar",
      category: "Aventura",
      duration: "Por confirmar",
      schedule: "Consultar disponibilidad por WhatsApp",
      priceFrom: null,
      priceCurrency: "USD",
      illustrative: true,
      img: "tour-parapente.jpg",
      fallback: "dunas",
      short: "Experiencia de parapente; consulta disponibilidad y condiciones antes de reservar.",
      description: "Si buscas una experiencia aérea, consulta por la opción de parapente del catálogo. La ubicación, la modalidad, los requisitos, el horario y las condiciones de seguridad deben confirmarse con Alpha Travel.",
      experienceHighlight: "La vista cambia según el punto de despegue y las condiciones del viento. Confirma la zona de vuelo, los requisitos y las medidas de seguridad antes de elegir esta actividad.",
      itinerary: [
        { time: "Por coordinar", title: "Detalles del servicio", text: "Consulta la ubicación, disponibilidad y condiciones directamente con Alpha Travel." }
      ],
      includes: ["Modalidad de vuelo por confirmar", "Equipo y condiciones de seguridad por confirmar"],
      excludes: ["Precio por confirmar", "Ubicación y horario por confirmar", "Requisitos por confirmar", "Disponibilidad por confirmar"]
    },
    {
      id: "buceo-recreativo",
      name: "Buceo recreativo",
      badge: "Por confirmar",
      category: "Aventura",
      duration: "Por confirmar",
      schedule: "Consultar disponibilidad por WhatsApp",
      priceFrom: null,
      priceCurrency: "USD",
      illustrative: true,
      img: "tour-buceo.jpg",
      fallback: "ballestas",
      short: "Opción de buceo recreativo; consulta requisitos y disponibilidad con la agencia.",
      description: "Explora la posibilidad de una experiencia de buceo recreativo en la zona. La ubicación, el nivel requerido, el equipo, la duración y la disponibilidad se confirman directamente con la agencia.",
      experienceHighlight: "Cada salida submarina depende del punto de buceo, la visibilidad y la experiencia requerida. Consulta estos detalles y el equipo incluido antes de reservar.",
      itinerary: [
        { time: "Por coordinar", title: "Detalles del servicio", text: "Consulta los requisitos y condiciones directamente con Alpha Travel." }
      ],
      includes: ["Modalidad de buceo por confirmar", "Equipo incluido por confirmar"],
      excludes: ["Precio por confirmar", "Ubicación y duración por confirmar", "Requisitos por confirmar", "Disponibilidad por confirmar"]
    },
    {
      id: "canon-de-los-perdidos",
      name: "Cañón de los Perdidos",
      badge: "Por confirmar",
      category: "Ica / Huacachina",
      duration: "Por confirmar",
      schedule: "Consultar disponibilidad por WhatsApp",
      priceFrom: null,
      priceCurrency: "USD",
      illustrative: true,
      img: "tour-canon-perdidos.jpg",
      fallback: "dunas",
      short: "Excursión al Cañón de los Perdidos; consulta ruta y disponibilidad con la agencia.",
      description: "Conoce el paisaje desértico y las formaciones del Cañón de los Perdidos en una excursión por coordinar. La ruta, la duración, el horario y las condiciones se deben confirmar con Alpha Travel.",
      experienceHighlight: "El atractivo está en sus paredes y formaciones rocosas en medio del desierto. Consulta la ruta y las condiciones del camino para saber cómo será la visita.",
      itinerary: [
        { time: "Por coordinar", title: "Detalles del servicio", text: "Consulta la ruta y disponibilidad directamente con Alpha Travel." }
      ],
      includes: ["Modalidad de excursión por confirmar", "Servicios incluidos por confirmar"],
      excludes: ["Precio por confirmar", "Ruta y duración por confirmar", "Horario por confirmar", "Disponibilidad por confirmar"]
    },
    {
      id: "dunas-de-california",
      name: "Dunas de California",
      badge: "Por confirmar",
      category: "Aventura",
      duration: "Por confirmar",
      schedule: "Consultar disponibilidad por WhatsApp",
      priceFrom: null,
      priceCurrency: "USD",
      illustrative: true,
      img: "tour-dunas-california.jpg",
      fallback: "dunas",
      short: "Opción de visita a las Dunas de California; consulta actividades y disponibilidad.",
      description: "Descubre el paisaje de las Dunas de California con una salida diseñada para el desierto. Las actividades, el punto de encuentro, la duración y el precio todavía deben confirmarse con Alpha Travel.",
      experienceHighlight: "El paisaje de dunas es el protagonista; pregunta qué actividad se realizará, desde dónde parte el tour y cuánto tiempo tendrás para disfrutarlo.",
      itinerary: [
        { time: "Por coordinar", title: "Detalles del servicio", text: "Consulta las actividades y disponibilidad directamente con Alpha Travel." }
      ],
      includes: ["Actividades incluidas por confirmar", "Traslado y punto de salida por confirmar"],
      excludes: ["Precio por confirmar", "Ubicación y duración por confirmar", "Horario por confirmar", "Disponibilidad por confirmar"]
    }
  ];

  let REVIEWS = [
    { name: "Jenifer Yovera", dateLabel: "Hace 7 meses", text: "Comenta que el viaje estuvo bien organizado y que recibió acompañamiento cercano durante la experiencia.", rating: 5, source: "Resumen de una reseña pública de Google Maps" },
    { name: "Anthony X.", dateLabel: "Hace 4 meses", text: "Destaca el tour combinado de Islas Ballestas y Reserva Nacional, y la atención de los guías.", rating: 5, source: "Resumen de una reseña pública de Google Maps" },
    { name: "David Cm", dateLabel: "Hace 2 meses", text: "Cuenta que disfrutó los recorridos en buggy y en barco, y valora la atención y el trato humano del equipo.", rating: 5, source: "Resumen de una reseña pública de Google Maps" },
    { name: "Angel Montes", dateLabel: "Hace 7 meses", text: "Comparte que su familia disfrutó Ballestas y los mini buggies, y resalta la organización y la atención.", rating: 5, source: "Resumen de una reseña pública de Google Maps" },
    { name: "Clark Bernal", dateLabel: "Hace 7 meses", text: "Valora la comunicación, la profesionalidad del equipo y las recomendaciones de los guías.", rating: 5, source: "Resumen de una reseña pública de Google Maps" },
    { name: "Claudia Yuliana", dateLabel: "Hace 7 meses", text: "Resalta la puntualidad, la organización y la amabilidad y conocimiento del guía.", rating: 5, source: "Resumen de una reseña pública de Google Maps" },
    { name: "Rodrigo Garcia Castillo", dateLabel: "Hace 7 meses", text: "Destaca la atención personalizada, las respuestas a sus preguntas y la relación entre precio y servicio.", rating: 5, source: "Resumen de una reseña pública de Google Maps" }
  ];
  const REVIEWS_PER_PAGE = 3;
  let reviewCarouselCleanup = null;

  const BLOG = [
    {
      title: "Qué llevar al Full Day Paracas",
      excerpt: "La lista básica para aguantar sol, arena y mar en una sola jornada por Paracas y Oasis Costa Rica.",
      img: "blog-fullday.jpg", fallback: "barco",
      meta: "Recomendaciones · Full Day"
    },
    {
      title: "Cómo visitar Playa Roja, La Mina y Lagunillas",
      excerpt: "Los tres puntos imprescindibles de la Reserva Nacional de Paracas y qué esperar de cada uno.",
      img: "reserva-paracas.jpg", fallback: "ballestas",
      meta: "Recomendaciones · Reserva"
    },
    {
      title: "Oasis Costa Rica y las dunas de Ica",
      excerpt: "Qué diferencia hay entre Oasis Costa Rica y Huacachina, y cuál conviene según tu itinerario.",
      img: "full-day-paracas.jpg", fallback: "dunas",
      meta: "Experiencias · Desierto"
    },
    {
      title: "Una salida a las Islas Ballestas",
      excerpt: "Conoce qué puedes ver durante la navegación y cómo prepararte para disfrutar el recorrido.",
      img: "islas-ballestas.jpg", fallback: "ballestas",
      meta: "Experiencias · Islas Ballestas"
    },
    {
      title: "Cómo organizar tu visita a Paracas",
      excerpt: "Ideas sencillas para conversar con la agencia y coordinar los tours que mejor encajen con tu viaje.",
      img: "reserva-paracas.jpg", fallback: "barco",
      meta: "Recomendaciones · Planifica tu viaje"
    }
  ];

  /* ---------------------------------------------------------
     2. ESTADO DE RESERVA
     --------------------------------------------------------- */
  const bookingState = {
    selectedTours: new Set(),
    adults: 2,
    children: 0,
    recojo: "Oficina de la agencia en Paracas",
    payment: "izipay",
    fecha: "",
    demoCheckoutCompleted: false
  };
  const PAYMENT_DEMO_METHODS = {
    izipay: {
      name: "Izipay · Tarjeta",
      details: "Simulación de pasarela. No se piden datos de tarjeta ni se conecta con Izipay.",
      action: "Simular pago con tarjeta",
      preference: "Tarjeta (por coordinar con la agencia)",
      resultTitle: "Pago de demostración completado",
      resultMessage: "La interfaz mostró un pago de prueba. No se realizó ningún cobro ni se confirmó una reserva."
    },
    yape: {
      name: "Yape / Plin / Agora",
      details: "Vista demostrativa sin QR real. No abras tu billetera ni envíes dinero.",
      action: "Simular pago con billetera",
      preference: "Yape / Plin / Agora (por confirmar con la agencia)",
      resultTitle: "Pago de demostración completado",
      resultMessage: "La interfaz mostró una confirmación de prueba. No se realizó ningún cobro ni se confirmó una reserva."
    },
    transferencia: {
      name: "Transferencia bancaria",
      details: "Los datos oficiales de cuenta no están configurados. No hagas transferencias desde esta maqueta.",
      action: "Simular transferencia",
      preference: "Transferencia bancaria (por coordinar con la agencia)",
      resultTitle: "Transferencia de demostración completada",
      resultMessage: "La transferencia solo se simuló en pantalla. No se movió dinero ni se confirmó una reserva."
    },
    efectivo: {
      name: "Efectivo en agencia",
      details: "En una reserva real, el pago presencial se coordinaría directamente con Alpha Travel.",
      action: "Simular pago presencial",
      preference: "Efectivo en agencia",
      resultTitle: "Pago presencial por coordinar",
      resultMessage: "No se realizó un pago. Esta demo solo muestra que elegiste pagar en la agencia."
    },
    whatsapp: {
      name: "Coordinar por WhatsApp",
      details: "No se procesa un pago. En una reserva real, la agencia confirmaría disponibilidad y medios vigentes.",
      action: "Simular solicitud",
      preference: "Coordinar disponibilidad y forma de pago por WhatsApp",
      resultTitle: "Solicitud de demostración lista",
      resultMessage: "No se envió ninguna solicitud. Para una reserva real, contacta a Alpha Travel por WhatsApp."
    }
  };
  let modalReturnFocus = null;

  function resetDemoCheckout() {
    if (!bookingState.demoCheckoutCompleted) return;
    bookingState.demoCheckoutCompleted = false;
    const confirmButton = document.getElementById("btnConfirmarReserva");
    if (confirmButton) {
      confirmButton.disabled = false;
      confirmButton.textContent = "Continuar al pago demo";
    }
    updateStepperFromForm();
  }

  function money(n, currency) {
    const locale = currency === "USD" ? "en-US" : "es-PE";
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency || "PEN",
      currencyDisplay: currency === "USD" ? "code" : "symbol",
      minimumFractionDigits: 2
    }).format(n);
  }

  function localizedMoney(amount, currency) {
    const displayCurrency = document.documentElement.lang === "en" ? "USD" : "PEN";
    if (currency === displayCurrency) return money(amount, displayCurrency);
    const convertedAmount = currency === "USD"
      ? amount * USD_TO_PEN_RATE
      : amount / USD_TO_PEN_RATE;
    return money(convertedAmount, displayCurrency);
  }

  function getLanguage() {
    if (document.documentElement.lang === "en") return "en";
    return document.documentElement.lang === "qu-PE" ? "qu" : "es";
  }

  function localizedText(spanish, english, quechua) {
    const language = getLanguage();
    return language === "en" ? english : language === "qu" ? quechua : spanish;
  }

  function translateAppText(text) {
    return typeof window.alphaTravelTranslate === "function"
      ? window.alphaTravelTranslate(text)
      : text;
  }

  function publishedPrice(t) {
    return t.priceFrom == null ? "Solicitar tarifa actual" : "Desde " + localizedMoney(t.priceFrom, t.priceCurrency);
  }

  function tourContextLabel(t) {
    if (t.category === "Aventura") return "Aventura guiada";
    if (t.category === "Cultural") return "Historia local";
    if (t.category === "Ica / Huacachina") return "Desierto y oasis";
    return "Mar y naturaleza";
  }

  function findTour(id) {
    return TOURS.find(function (t) { return t.id === id; });
  }

  /* ---------------------------------------------------------
     3. RENDER: TARJETAS DE TOUR
     --------------------------------------------------------- */
  function tourCardHTML(t) {
    const imageAlt = t.illustrative ? "Imagen ilustrativa relacionada con " + t.name : t.name;
    return `
      <article class="tour-card" data-tour-id="${t.id}">
        <a href="#tour/${t.id}" data-link class="tour-card__media">
          ${imgTag(t.img, t.fallback, imageAlt)}
          <span class="tour-card__badge">${t.badge}</span>
          ${t.illustrative ? '<span class="tour-card__image-note">Imagen referencial</span>' : ""}
        </a>
        <div class="tour-card__body">
          <div class="tour-card__heading">
            <a href="#tour/${t.id}" data-link><h3 class="h-card" style="font-size:18px;">${t.name}</h3></a>
            <span class="tour-card__duration">${t.duration}</span>
          </div>
          <div class="tour-card__signals">
            <span class="tour-card__meta">${t.category}</span>
            <span class="tour-card__context">${tourContextLabel(t)}</span>
          </div>
          <span class="tour-card__schedule">Horario informado: ${t.schedule}</span>
          <p class="text-muted" style="font-size:14px;">${t.short}</p>
          <div class="tour-card__price"><strong>${publishedPrice(t)}</strong></div>
          <div class="tour-card__actions">
            <a href="#tour/${t.id}" data-link class="btn btn-outline btn-sm">Ver itinerario</a>
            <a href="#reserva?tour=${t.id}" data-link class="btn btn-gold btn-sm">Reservar</a>
          </div>
        </div>
      </article>`;
  }

  function renderFeaturedTours() {
    const el = document.getElementById("featuredTours");
    if (!el) return;
    el.innerHTML = TOURS.slice(0, 3).map(tourCardHTML).join("");
    initScrollReveal();
  }

  function renderToursCatalog(filter) {
    const el = document.getElementById("toursCatalog");
    const count = document.getElementById("filterCount");
    if (!el) return;
    const list = (!filter || filter === "Todos") ? TOURS : TOURS.filter(function (t) { return t.category === filter; });
    el.innerHTML = list.map(tourCardHTML).join("");
    if (count) count.textContent = list.length + (list.length === 1 ? " tour" : " tours");
    initScrollReveal();
  }

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  let scrollRevealObserver = null;

  function initScrollReveal() {
    const revealTargets = document.querySelectorAll(
      ".section, .local-promise, .view-banner, .trustbar__item, .tour-card, .experience-card, " +
      ".review-card, .split, .contact-grid, .blog-card, .team-card, .value-card"
    );
    if (!revealTargets.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealTargets.forEach(function (element) {
        element.classList.add("reveal-on-scroll", "is-revealed");
      });
      return;
    }

    if (!scrollRevealObserver) {
      scrollRevealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          scrollRevealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px" });
    }

    revealTargets.forEach(function (element, index) {
      if (element.classList.contains("reveal-on-scroll")) return;
      element.classList.add("reveal-on-scroll");
      element.style.setProperty("--reveal-delay", Math.min(index % 6, 5) * 55 + "ms");
      scrollRevealObserver.observe(element);
    });
  }

  function initScrollChrome() {
    const header = document.querySelector(".topnav");
    const progressBar = document.getElementById("scrollProgressBar");
    if (!header || !progressBar) return;

    let ticking = false;
    function updateScrollChrome() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollable) * 100)) : 0;
      header.classList.toggle("is-compact", scrollTop > 24);
      progressBar.style.width = progress + "%";
      ticking = false;
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollChrome);
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    updateScrollChrome();
  }

  function renderReviews() {
    const el = document.getElementById("reviewGrid");
    if (!el) return;
    el.innerHTML = REVIEWS.map(function (r, index) {
      const isVisible = index < REVIEWS_PER_PAGE;
      const rating = Math.max(1, Math.min(5, Number(r.rating) || 5));
      const roundedRating = Math.round(rating);
      const stars = "★".repeat(roundedRating) + "☆".repeat(5 - roundedRating);
      const reviewDate = r.dateLabel || (r.date
        ? new Date(r.date).toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric" })
        : r.place || "");
      const initials = (r.name || "AT").split(/\s+/).map(function (part) {
        return part.charAt(0);
      }).slice(0, 2).join("").toUpperCase();
      return `
        <article class="review-card${isVisible ? " is-active" : ""}" aria-hidden="${isVisible ? "false" : "true"}">
          <div class="review-card__header">
            <span class="review-card__avatar" aria-hidden="true">${escapeHTML(initials)}</span>
            <div class="review-card__identity">
              <strong>${escapeHTML(r.name || "Viajero de Google")}</strong>
              <span>${escapeHTML(reviewDate)}</span>
            </div>
            <span class="review-card__google" aria-label="Google">G</span>
          </div>
          <div class="review-card__rating" aria-label="${rating} de 5 estrellas">
            <span class="review-card__stars" aria-hidden="true">${stars}</span>
            <span class="review-card__score">${rating.toFixed(1)}</span>
          </div>
          <p class="review-card__text">${escapeHTML(r.text || "El viajero no dejó un comentario escrito.")}</p>
          <span class="review-card__source">${escapeHTML(r.source || "Reseña de Google")}</span>
        </article>`;
    }).join("");
    initScrollReveal();

    const dots = document.getElementById("reviewDots");
    if (dots) {
      const pageCount = Math.ceil(REVIEWS.length / REVIEWS_PER_PAGE);
      dots.innerHTML = Array.from({ length: pageCount }, function (_, index) {
        return `<button class="review-carousel__dot${index === 0 ? " is-active" : ""}" type="button"
          data-review-page="${index}" aria-label="Mostrar grupo ${index + 1}" aria-pressed="${index === 0 ? "true" : "false"}"></button>`;
      }).join("");
    }
  }

  function initReviewCarousel() {
    if (reviewCarouselCleanup) {
      reviewCarouselCleanup();
      reviewCarouselCleanup = null;
    }

    const grid = document.getElementById("reviewGrid");
    const previous = document.getElementById("reviewPrev");
    const next = document.getElementById("reviewNext");
    const dots = document.getElementById("reviewDots");
    const count = document.getElementById("reviewCount");
    const autoplay = document.getElementById("reviewAutoplay");
    if (!grid || !previous || !next || !dots || !count || !autoplay || REVIEWS.length === 0) return;

    const cards = Array.from(grid.children);
    const pageCount = Math.ceil(cards.length / REVIEWS_PER_PAGE);
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activePage = 0;
    let isPlaying = !reducedMotion && pageCount > 1;
    let timerId = null;

    function showPage(index) {
      activePage = (index + pageCount) % pageCount;
      const firstReview = activePage * REVIEWS_PER_PAGE;
      const lastReview = Math.min(firstReview + REVIEWS_PER_PAGE, cards.length);
      grid.classList.toggle("is-single-page", lastReview - firstReview === 1);
      cards.forEach(function (card, cardIndex) {
        const isVisible = cardIndex >= firstReview && cardIndex < lastReview;
        card.classList.toggle("is-active", isVisible);
        card.setAttribute("aria-hidden", isVisible ? "false" : "true");
      });
      Array.from(dots.children).forEach(function (dot, dotIndex) {
        const isActive = dotIndex === activePage;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      count.textContent = (firstReview + 1) + "–" + lastReview + " de " + cards.length;
    }

    function stopAutoplay() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (isPlaying && !document.hidden && pageCount > 1) {
        timerId = window.setInterval(function () {
          showPage(activePage + 1);
        }, 6500);
      }
    }

    function updateAutoplayButton() {
      autoplay.hidden = pageCount <= 1;
      autoplay.textContent = isPlaying ? "Pausar" : "Reproducir";
      autoplay.setAttribute("aria-label", isPlaying
        ? "Pausar cambio automático de reseñas"
        : "Reproducir reseñas automáticamente");
      autoplay.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    }

    function onPrevious() {
      showPage(activePage - 1);
      startAutoplay();
    }

    function onNext() {
      showPage(activePage + 1);
      startAutoplay();
    }

    const dotButtons = Array.from(dots.children);
    const dotHandlers = dotButtons.map(function (dot) {
      const handler = function () {
        showPage(Number(dot.dataset.reviewPage));
        startAutoplay();
      };
      dot.addEventListener("click", handler);
      return handler;
    });

    function onAutoplay() {
      isPlaying = !isPlaying;
      updateAutoplayButton();
      startAutoplay();
    }

    previous.addEventListener("click", onPrevious);
    next.addEventListener("click", onNext);
    autoplay.addEventListener("click", onAutoplay);
    document.addEventListener("visibilitychange", startAutoplay);

    previous.disabled = pageCount <= 1;
    next.disabled = pageCount <= 1;
    showPage(activePage);
    updateAutoplayButton();
    startAutoplay();

    reviewCarouselCleanup = function () {
      stopAutoplay();
      previous.removeEventListener("click", onPrevious);
      next.removeEventListener("click", onNext);
      autoplay.removeEventListener("click", onAutoplay);
      document.removeEventListener("visibilitychange", startAutoplay);
      dotButtons.forEach(function (dot, index) {
        dot.removeEventListener("click", dotHandlers[index]);
      });
    };
  }

  async function loadGoogleReviews() {
    const endpointMeta = document.querySelector('meta[name="google-reviews-api-url"]');
    const endpoint = endpointMeta ? endpointMeta.content.trim() : "";
    if (!endpoint) return;

    const status = document.getElementById("reviewStatus");
    if (status) {
      status.hidden = false;
      status.textContent = "Cargando reseñas de Google…";
    }

    try {
      const response = await fetch(endpoint, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Reviews API returned HTTP " + response.status);
      const payload = await response.json();
      if (!payload || !Array.isArray(payload.reviews) || payload.reviews.length === 0) {
        throw new Error("Reviews API returned no reviews");
      }

      REVIEWS = payload.reviews.map(function (review) {
        return {
          name: review.name,
          text: review.text,
          rating: review.rating,
          date: review.date,
          source: "Reseña publicada en Google"
        };
      });

      const average = document.getElementById("reviewAverage");
      const total = document.getElementById("reviewTotal");
      const stars = document.getElementById("reviewAverageStars");
      if (average && Number.isFinite(Number(payload.averageRating))) {
        average.textContent = Number(payload.averageRating).toFixed(1);
      }
      if (total && Number.isFinite(Number(payload.totalReviewCount))) {
        total.textContent = Number(payload.totalReviewCount) + " opiniones";
      }
      if (stars && average) {
        stars.setAttribute("aria-label", "Calificación promedio de " + average.textContent + " sobre 5");
      }

      renderReviews();
      initReviewCarousel();
      if (status) {
        status.hidden = true;
        status.textContent = "";
      }
    } catch (error) {
      console.error("No se pudieron cargar las reseñas oficiales de Google.", error);
      if (status) {
        status.hidden = false;
        status.textContent = "No se pudieron actualizar las reseñas de Google. Mostramos resúmenes; puedes verlas todas en Google Maps.";
      }
    }
  }

  function renderBlog() {
    const el = document.getElementById("blogGrid");
    if (!el) return;
    el.innerHTML = BLOG.map(function (b) {
      return `
        <article class="blog-card">
          <div class="blog-card__media">${imgTag(b.img, b.fallback, b.title)}</div>
          <div class="blog-card__body">
            <span class="blog-card__meta">${b.meta}</span>
            <h3 class="h-card" style="font-size:18px;">${b.title}</h3>
            <p class="text-muted" style="font-size:14px;">${b.excerpt}</p>
          </div>
        </article>`;
    }).join("");
  }

  function fillTourSelects() {
    const heroSel = document.getElementById("hs-tour");
    const ctSel = document.getElementById("ct-asunto");
    const opts = TOURS.map(function (t) { return `<option value="${t.id}">${t.name}</option>`; }).join("");
    if (heroSel) heroSel.innerHTML = opts;
    if (ctSel) ctSel.innerHTML = opts + '<option value="itinerario-personalizado">Itinerario personalizado</option>';
  }

  /* ---------------------------------------------------------
     4. RENDER: DETALLE DE TOUR
     --------------------------------------------------------- */
  function renderTourDetail(id) {
    const t = findTour(id) || TOURS[0];
    const container = document.getElementById("tourDetailContent");
    if (!container) return;
    const imageAlt = t.illustrative ? "Imagen ilustrativa relacionada con " + t.name : t.name;

    const priceBlock = t.priceFrom != null
      ? `<div class="price-card__total"><span class="price-card__label">Tarifa desde · por persona</span><span class="price-card__amount">${localizedMoney(t.priceFrom, t.priceCurrency)}</span></div>
         <p class="text-muted mt-8" style="font-size:13px;">El precio final, tasas y disponibilidad se confirman al coordinar la reserva.</p>`
      : `<div class="price-card__row"><span>Tarifa actual</span><strong>Solicitar</strong></div>
         <p class="text-muted" style="font-size:13px;">Solicita la tarifa y disponibilidad actual por WhatsApp antes de reservar.</p>`;
    const experienceHighlight = t.experienceHighlight
      ? `<aside class="tour-highlight" role="note"><strong>Un detalle para descubrir</strong><p>${escapeHTML(t.experienceHighlight)}</p></aside>`
      : "";
    const feeNote = t.feeNote
      ? `<aside class="tour-detail-note" role="note"><strong>A tener en cuenta</strong><p>${escapeHTML(t.feeNote)}</p></aside>`
      : "";
    const adventureTip = /aventura|adrenalina/i.test(t.category)
      ? "Lleva ropa cómoda, protección solar y sigue siempre las indicaciones del guía."
      : "Lleva protección solar, agua y una capa ligera para disfrutar el recorrido con comodidad.";
    const planningTip = t.priceFrom == null
      ? "La tarifa y la disponibilidad se confirman directamente con la agencia."
      : "La tarifa publicada es referencial por persona; confirma tasas, entradas y horarios antes de reservar.";

    container.innerHTML = `
      <div class="mt-16">
        <span class="tour-card__badge" style="position:static;display:inline-block;">${t.badge}</span>
        <h1 class="h-app mt-8">${t.name}</h1>
        <p class="text-muted">${t.duration} · ${t.schedule}</p>
      </div>

      <div class="gallery mt-24">
        <div class="gallery__main">${imgTag(t.img, t.fallback, imageAlt)}${t.illustrative ? '<span class="tour-card__image-note">Imagen referencial</span>' : ""}</div>
      </div>

      <div class="detail-grid">
        <div>
          <h2 class="h-section mt-24">Descubre esta experiencia</h2>
          <p class="text-body mt-8">${t.description}</p>
          ${experienceHighlight}
          <details class="didactic-details mt-24">
            <summary>Guía rápida: qué esperar de este tour</summary>
            <div class="didactic-details__grid">
              <div><strong>Duración</strong><span>${escapeHTML(t.duration)}</span></div>
              <div><strong>Salida</strong><span>${escapeHTML(t.schedule)}</span></div>
              <div><strong>Recomendación</strong><span>${adventureTip}</span></div>
              <div><strong>Antes de reservar</strong><span>${planningTip}</span></div>
            </div>
          </details>
          <aside class="custom-itinerary-note mt-16" role="note">
            <strong>¿Quieres combinar experiencias?</strong>
            <p>Cuéntanos tu presupuesto, ritmo y fecha. Podemos orientarte para armar un itinerario personalizado por Paracas e Ica.</p>
            <a href="#contacto" data-link class="text-link">Hablar con Alpha Travel →</a>
          </aside>

          <h2 class="h-section mt-24">Itinerario</h2>
          <div class="itinerary">
            ${t.itinerary.map(function (step) {
      return `<div class="itinerary__step">
                <div class="itinerary__time">${step.time}</div>
                <strong>${step.title}</strong>
                <p class="text-muted" style="font-size:14px;">${step.text}</p>
              </div>`;
    }).join("")}
          </div>

          <div class="includes-box">
            <div>
              <h3 class="h-section" style="font-size:16px;">Incluye</h3>
              <ul class="mt-8">${t.includes.map(function (i) { return `<li>${i}</li>`; }).join("")}</ul>
            </div>
            <div>
              <h3 class="h-section" style="font-size:16px;">No incluye</h3>
              <ul class="excludes-box mt-8">${t.excludes.map(function (i) { return `<li>${i}</li>`; }).join("")}</ul>
            </div>
          </div>
        </div>

        <div class="price-card">
          <h3 class="h-section">Precio y reserva</h3>
          <div class="mt-16">${priceBlock}${feeNote}</div>
          <button class="btn btn-gold btn-block mt-16" data-reservar="${t.id}">Reservar este tour</button>
          <a class="btn btn-whatsapp btn-block mt-8" target="_blank" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero solicitar la tarifa y disponibilidad del tour " + t.name)}">Solicitar tarifa por WhatsApp</a>
        </div>
      </div>`;

    container.querySelector("[data-reservar]").addEventListener("click", function () {
      bookingState.selectedTours.add(t.id);
      window.location.hash = "#reserva";
    });
  }

  /* ---------------------------------------------------------
     5. FILTROS DE TOURS
     --------------------------------------------------------- */
  function initFilters() {
    const wrap = document.getElementById("filterPills");
    if (!wrap) return;
    wrap.addEventListener("click", function (e) {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      wrap.querySelectorAll(".filter-pill").forEach(function (p) { p.classList.remove("is-active"); });
      btn.classList.add("is-active");
      wrap.querySelectorAll(".filter-pill").forEach(function (pill) {
        pill.setAttribute("aria-pressed", pill === btn ? "true" : "false");
      });
      renderToursCatalog(btn.dataset.filter);
    });
  }

  /* ---------------------------------------------------------
     6. RESERVA: CHECKLIST, CÁLCULO Y RESUMEN
     --------------------------------------------------------- */
  function renderTourChecklist() {
    const el = document.getElementById("tourChecklist");
    const addTourSelect = document.getElementById("addTourSelect");
    const addTourButton = document.getElementById("showAddTour");
    const selected = Array.from(bookingState.selectedTours)
      .map(findTour)
      .filter(Boolean);
    const available = TOURS.filter(function (tour) {
      return !bookingState.selectedTours.has(tour.id);
    });

    if (el) {
      el.innerHTML = selected.length
        ? selected.map(function (tour) {
          return `<li class="booking-tour is-entering">
            <div class="booking-tour__details">
              <strong>${escapeHTML(tour.name)}</strong>
              <span>${escapeHTML(tour.duration)} · ${escapeHTML(publishedPrice(tour))}</span>
            </div>
            <button class="booking-tour__remove" type="button" data-remove-tour="${tour.id}"
              aria-label="Quitar ${escapeHTML(tour.name)}">Quitar</button>
          </li>`;
        }).join("")
        : `<li class="booking-tour-empty">Aún no agregas tours. Elige uno en el catálogo o agrégalo aquí.</li>`;
    }

    if (addTourSelect) {
      const options = available.map(function (tour) {
        return `<option value="${tour.id}">${escapeHTML(tour.name)}</option>`;
      }).join("");
      const emptyOption = available.length
        ? '<option value="">Elige un tour del catálogo</option>'
        : '<option value="" disabled>Ya agregaste todos los tours</option>';
      addTourSelect.innerHTML = emptyOption + options;
    }
    if (addTourButton) {
      addTourButton.disabled = available.length === 0;
      addTourButton.textContent = available.length ? "+ Agregar otro tour" : "Ya agregaste todos los tours";
    }
  }

  function getBookingEstimate(selectedTours) {
    const adultsInput = document.getElementById("bk-adultos");
    const childrenInput = document.getElementById("bk-ninos");
    const adults = adultsInput ? adultsInput.valueAsNumber : bookingState.adults;
    const children = childrenInput ? childrenInput.valueAsNumber : bookingState.children;
    const passengersValid = Number.isSafeInteger(adults) && adults >= 1 &&
      Number.isSafeInteger(children) && children >= 0 &&
      (!adultsInput || adultsInput.checkValidity()) &&
      (!childrenInput || childrenInput.checkValidity());
    const passengerCount = passengersValid ? adults + children : null;
    const totalsByCurrency = {};
    let unpricedTourCount = 0;

    selectedTours.forEach(function (tour) {
      if (tour.priceFrom == null) {
        unpricedTourCount += 1;
        return;
      }

      const currency = tour.priceCurrency || "PEN";
      if (!totalsByCurrency[currency]) {
        totalsByCurrency[currency] = { perTraveler: 0, groupTotal: 0 };
      }
      totalsByCurrency[currency].perTraveler += tour.priceFrom;
      if (passengersValid) totalsByCurrency[currency].groupTotal += tour.priceFrom * passengerCount;
    });

    return {
      passengerCount: passengerCount,
      passengersValid: passengersValid,
      unpricedTourCount: unpricedTourCount,
      groups: Object.keys(totalsByCurrency).sort().map(function (currency) {
        return {
          currency: currency,
          perTraveler: totalsByCurrency[currency].perTraveler,
          groupTotal: totalsByCurrency[currency].groupTotal
        };
      })
    };
  }

  function formatBookingEstimate(estimate) {
    if (!estimate.passengersValid) {
      return localizedText(
        "Completa los pasajeros para ver el estimado",
        "Enter the number of travelers to see the estimate",
        "Puriqkunata yupay chani qhawanaykipaq"
      );
    }
    if (!estimate.groups.length) {
      return localizedText("Por confirmar con la agencia", "To be confirmed with the agency", "Agenciapi chiqanchana");
    }

    const amount = estimate.groups.map(function (group) {
      return localizedText("Desde", "From", "Qallariymanta") + " " +
        localizedMoney(group.groupTotal, group.currency);
    }).join(" + ");
    const travelerLabel = estimate.passengerCount === 1
      ? localizedText("viajero", "traveler", "puriq")
      : localizedText("viajeros", "travelers", "puriqkuna");
    const unpricedLabel = estimate.unpricedTourCount
      ? " + " + estimate.unpricedTourCount + " " +
        localizedText(
          estimate.unpricedTourCount === 1 ? "tour por cotizar" : "tours por cotizar",
          estimate.unpricedTourCount === 1 ? "tour to be quoted" : "tours to be quoted",
          estimate.unpricedTourCount === 1 ? "puriy chanin tapunapaq" : "puriykuna chanin tapunapaq"
        )
      : "";

    const travelerPhrase = localizedText(
      " para " + estimate.passengerCount + " " + travelerLabel,
      " for " + estimate.passengerCount + " " + travelerLabel,
      " (" + estimate.passengerCount + " puriqkunapaq)"
    );
    return amount + unpricedLabel + travelerPhrase;
  }

  function updateBookingSummary() {
    const summaryEl = document.getElementById("summaryTours");
    const selected = Array.from(bookingState.selectedTours);
    const selectedTours = selected.map(findTour).filter(Boolean);
    const estimate = getBookingEstimate(selectedTours);
    const rows = selected.map(function (id) {
      const t = findTour(id);
      if (!t) return "";
      if (t.priceFrom == null) {
        return `<div class="price-card__row booking-price-row"><span>${escapeHTML(t.name)}<small class="booking-price-detail">Tarifa individual por confirmar</small></span><strong>Consultar</strong></div>`;
      }
      const unitDetail = estimate.passengersValid
        ? `Desde ${localizedMoney(t.priceFrom, t.priceCurrency)} por viajero × ${estimate.passengerCount}`
        : "Ingresa cantidades válidas de pasajeros";
      const groupPrice = estimate.passengersValid
        ? "Desde " + localizedMoney(t.priceFrom * estimate.passengerCount, t.priceCurrency)
        : "—";
      return `<div class="price-card__row booking-price-row"><span>${escapeHTML(t.name)}<small class="booking-price-detail">${unitDetail}</small></span><strong>${groupPrice}</strong></div>`;
    }).join("");

    if (summaryEl) {
      summaryEl.innerHTML = rows || `<p class="text-muted" style="font-size:14px;">Aún no eliges ningún tour.</p>`;
    }

    const subtotalEl = document.getElementById("sumSubtotal");
    const impuestoEl = document.getElementById("sumImpuesto");
    const totalEl = document.getElementById("sumTotal");
    const estimateNote = document.getElementById("bookingEstimateNote");
    const perTravelerEstimate = estimate.groups.map(function (group) {
      return "Desde " + localizedMoney(group.perTraveler, group.currency);
    }).join(" + ");
    if (subtotalEl) {
      subtotalEl.textContent = selected.length
        ? (perTravelerEstimate ? perTravelerEstimate + " por viajero" : "Por confirmar")
        : "—";
    }
    if (impuestoEl) impuestoEl.textContent = selected.length ? "Por confirmar" : "—";
    if (totalEl) totalEl.textContent = selected.length ? formatBookingEstimate(estimate) : "—";
    if (estimateNote) {
      estimateNote.hidden = !selected.length;
      estimateNote.textContent = "Estimación referencial: se multiplica la tarifa publicada “desde” por viajero por adultos y niños. No incluye tasas ni entradas; la tarifa infantil y los tours sin precio pueden variar. Confirma el total con la agencia.";
    }

    updateWhatsappReservaLink();
  }

  function buildReservationMessage() {
    const tours = Array.from(bookingState.selectedTours).map(function (id) {
      const t = findTour(id);
      return t ? translateAppText(t.name) : id;
    }).join(", ") || "(sin tours elegidos aún)";
    const nombre = (document.getElementById("bk-nombre") || {}).value || "";
    const whatsapp = (document.getElementById("bk-whatsapp") || {}).value || "";
    const fecha = (document.getElementById("bk-fecha") || {}).value || bookingState.fecha || "(a coordinar)";
    const recojo = (document.getElementById("bk-recogida") || {}).value || bookingState.recojo;
    const paymentMethod = PAYMENT_DEMO_METHODS[bookingState.payment] || PAYMENT_DEMO_METHODS.whatsapp;
    const selectedTours = Array.from(bookingState.selectedTours).map(findTour).filter(Boolean);
    const estimate = getBookingEstimate(selectedTours);

    let msg = localizedText(
      `Hola, quisiera consultar disponibilidad con Alpha Travel Paracas.\n`,
      `Hello, I would like to check availability with Alpha Travel Paracas.\n`,
      `Allin p'unchay, Alpha Travel Paracaswan puriy kachkayninta tapukuyta munani.\n`
    );
    msg += `${localizedText("Tours", "Tours", "Puriykuna")}: ${tours}\n`;
    msg += `${localizedText("Fecha", "Date", "P'unchaw")}: ${fecha}\n`;
    msg += `${localizedText("Adultos", "Adults", "Hatun runakuna")}: ${bookingState.adults} · ${localizedText("Niños", "Children", "Wawakuna")}: ${bookingState.children}\n`;
    if (estimate.passengersValid && estimate.groups.length) {
      msg += `${localizedText("Estimación referencial de tours (sin tasas)", "Reference tour estimate (fees excluded)", "Puriykuna yuyay chani (mana tasakunawan)")}: ${formatBookingEstimate(estimate)}\n`;
    }
    msg += `${localizedText("Recojo", "Pickup", "Apay")}: ${recojo}\n`;
    const paymentPreference = {
      izipay: localizedText("Tarjeta (por coordinar con la agencia)", "Card (to be arranged with the agency)", "Tarjeta (agenciapi rimanakuy)"),
      yape: localizedText("Yape / Plin / Agora (por confirmar con la agencia)", "Yape / Plin / Agora (to be confirmed with the agency)", "Yape / Plin / Agora (agenciapi chiqanchay)"),
      transferencia: localizedText("Transferencia bancaria (por coordinar con la agencia)", "Bank transfer (to be arranged with the agency)", "Banco qullqi apachiy (agenciapi rimanakuy)"),
      efectivo: localizedText("Efectivo en agencia", "Cash at the agency", "Agenciapi qullqi")
    }[bookingState.payment];
    msg += `${localizedText("Preferencia de pago", "Preferred payment method", "Qullqi quykuy akllana")}: ${paymentPreference || paymentMethod.preference}\n`;
    if (nombre) msg += `${localizedText("Nombre", "Name", "Suti")}: ${nombre}\n`;
    if (whatsapp) msg += `${localizedText("Mi WhatsApp", "My WhatsApp", "WhatsAppniy")}: ${whatsapp}\n`;
    msg += `${localizedText("Autorizo el tratamiento de mis datos para gestionar esta solicitud, según el aviso de privacidad.", "I authorize the use of my data to handle this request, as described in the privacy notice.", "Kay mañakuyta ruwanapaq willakuyniyta llamk'achiyta saqini, pakay willakuyta hina.")}\n`;
    const marketingConsent = document.getElementById("bk-marketing-consent");
    if (marketingConsent && marketingConsent.checked) {
      msg += `${localizedText("También autorizo recibir promociones por WhatsApp.", "I also agree to receive promotions on WhatsApp.", "WhatsApppi musuq willaykunata chaskiyta munani.")}\n`;
    }
    msg += localizedText(
      "Nota: este sitio no procesa pagos ni confirma disponibilidad.",
      "Note: this website does not process payments or confirm availability.",
      "Kay webqa manam qullqita chaskinchu, manam puriy kachkayninta chiqanchanchu."
    );
    return msg;
  }

  function preparePaymentDemoModal() {
    const method = PAYMENT_DEMO_METHODS[bookingState.payment] || PAYMENT_DEMO_METHODS.whatsapp;
    const title = document.getElementById("reservationModalTitle");
    const icon = document.getElementById("paymentDemoIcon");
    const panel = document.querySelector(".demo-payment-panel");
    const methodName = document.getElementById("paymentDemoMethod");
    const details = document.getElementById("paymentDemoDetails");
    const amount = document.getElementById("paymentDemoAmount");
    const message = document.getElementById("paymentDemoMessage");
    const simulateButton = document.getElementById("btnSimulatePayment");
    const whatsappButton = document.getElementById("btnWhatsappModal");
    const closeButton = document.getElementById("btnCerrarModal");

    if (title) title.textContent = "Revisa tu pago de demostración";
    if (icon) {
      icon.textContent = "03";
      icon.classList.remove("is-success");
    }
    if (panel) panel.classList.remove("is-success");
    if (methodName) methodName.textContent = method.name;
    if (details) details.textContent = method.details;
    if (amount) {
      const selectedTours = Array.from(bookingState.selectedTours).map(findTour).filter(Boolean);
      amount.textContent = selectedTours.length
        ? formatBookingEstimate(getBookingEstimate(selectedTours))
        : "Por confirmar con la agencia";
    }
    if (message) {
      message.textContent = "No ingreses datos reales. Esta pantalla no se conecta a un banco ni envía información.";
      message.classList.remove("is-success");
    }
    if (simulateButton) {
      simulateButton.textContent = method.action;
      simulateButton.hidden = false;
    }
    if (whatsappButton) whatsappButton.hidden = true;
    if (closeButton) closeButton.textContent = "Volver al formulario";
  }

  function updateWhatsappReservaLink() {
    const link = document.getElementById("btnWhatsappReserva");
    if (!link) return;
    const privacyConsent = document.getElementById("bk-privacy-consent");
    const hasConsent = Boolean(privacyConsent && privacyConsent.checked);
    link.href = hasConsent
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildReservationMessage())}`
      : "#";
    link.setAttribute("aria-disabled", hasConsent ? "false" : "true");
  }

  function setConsentError(input, error, message) {
    if (!input || !error) return;
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
    error.hidden = false;
    input.focus();
  }

  function clearConsentError(input, error) {
    if (input) input.removeAttribute("aria-invalid");
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
  }

  function initPrivacyNoticeLinks() {
    document.querySelectorAll("[data-open-privacy]").forEach(function (button) {
      button.addEventListener("click", function () {
        const notice = document.getElementById(button.dataset.openPrivacy);
        if (!notice) return;
        notice.open = true;
        button.setAttribute("aria-expanded", "true");
        notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
        notice.querySelector("summary").focus();
      });
    });
  }

  function setBookingFieldError(input, error, message) {
    if (!input || !error) return;
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
    error.hidden = false;
  }

  function clearBookingFieldError(input, error) {
    if (input) input.removeAttribute("aria-invalid");
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
  }

  function flashMicroInteraction(element, className, duration) {
    if (!element) return;
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
    window.setTimeout(function () { element.classList.remove(className); }, duration || 450);
  }

  function updateFormControlState(input) {
    if (!input) return;
    if (input.type === "checkbox") {
      const option = input.closest(".consent-option");
      if (option) option.classList.toggle("is-checked", input.checked);
      return;
    }
    const hasValue = input.value.trim() !== "";
    input.classList.toggle("is-valid", hasValue && input.checkValidity());
  }

  function initFormMicroInteractions() {
    document.querySelectorAll(".field input, .field select, .field textarea, .consent-option input").forEach(function (input) {
      updateFormControlState(input);
      ["input", "change", "blur"].forEach(function (eventName) {
        input.addEventListener(eventName, function () { updateFormControlState(input); });
      });
    });
  }

  function pulseBookingSummary() {
    flashMicroInteraction(document.querySelector("#view-reserva .summary-card"), "is-updated", 450);
  }

  function isValidContactPhone(value) {
    const digits = value.replace(/\D/g, "");
    return /^\+?[\d\s().-]+$/.test(value.trim()) && digits.length >= 9 && digits.length <= 15;
  }

  function getLocalDateString() {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function initBookingForm() {
    const adultosInput = document.getElementById("bk-adultos");
    const ninosInput = document.getElementById("bk-ninos");
    const recogidaSel = document.getElementById("bk-recogida");
    const fechaInput = document.getElementById("bk-fecha");
    const nombreInput = document.getElementById("bk-nombre");
    const whatsappInput = document.getElementById("bk-whatsapp");
    const emailInput = document.getElementById("bk-correo");
    const fechaError = document.getElementById("bk-fecha-error");
    const nombreError = document.getElementById("bk-nombre-error");
    const whatsappError = document.getElementById("bk-whatsapp-error");
    const privacyConsent = document.getElementById("bk-privacy-consent");
    const marketingConsent = document.getElementById("bk-marketing-consent");
    const privacyError = document.getElementById("bk-privacy-error");
    const availabilityLink = document.getElementById("btnWhatsappReserva");
    const payWrap = document.getElementById("payOptions");
    const tourList = document.getElementById("tourChecklist");
    const showAddTour = document.getElementById("showAddTour");
    const addTourPanel = document.getElementById("addTourPanel");
    const addTourSelect = document.getElementById("addTourSelect");
    const addTourConfirm = document.getElementById("addTourConfirm");
    const cancelAddTour = document.getElementById("cancelAddTour");
    const selectionError = document.getElementById("tourSelectionError");

    function clearSelectionError() {
      if (!selectionError) return;
      selectionError.hidden = true;
      selectionError.textContent = "";
    }

    if (tourList) tourList.addEventListener("click", function (e) {
      const removeButton = e.target.closest("[data-remove-tour]");
      if (!removeButton) return;
      bookingState.selectedTours.delete(removeButton.dataset.removeTour);
      resetDemoCheckout();
      clearSelectionError();
      renderTourChecklist();
      updateBookingSummary();
      pulseBookingSummary();
      updateStepperFromForm();
      const nextRemoveButton = tourList.querySelector("[data-remove-tour]");
      if (nextRemoveButton) nextRemoveButton.focus();
      else if (showAddTour) showAddTour.focus();
    });

    if (showAddTour && addTourPanel && addTourSelect && addTourConfirm) {
      showAddTour.addEventListener("click", function () {
        addTourPanel.hidden = false;
        showAddTour.hidden = true;
        showAddTour.setAttribute("aria-expanded", "true");
        addTourSelect.focus();
      });
      addTourSelect.addEventListener("change", function () {
        addTourConfirm.disabled = !addTourSelect.value;
      });
      addTourConfirm.addEventListener("click", function () {
        const tour = findTour(addTourSelect.value);
        if (!tour || bookingState.selectedTours.has(tour.id)) return;
        bookingState.selectedTours.add(tour.id);
        resetDemoCheckout();
        clearSelectionError();
        addTourPanel.hidden = true;
        showAddTour.hidden = false;
        showAddTour.setAttribute("aria-expanded", "false");
        addTourConfirm.disabled = true;
        renderTourChecklist();
        updateBookingSummary();
        pulseBookingSummary();
        updateStepperFromForm();
        const addedTourRemoveButton = tourList && tourList.querySelector('[data-remove-tour="' + tour.id + '"]');
        if (addedTourRemoveButton) addedTourRemoveButton.focus();
      });
    }
    if (cancelAddTour && showAddTour && addTourPanel && addTourSelect && addTourConfirm) {
      cancelAddTour.addEventListener("click", function () {
        addTourPanel.hidden = true;
        showAddTour.hidden = false;
        showAddTour.setAttribute("aria-expanded", "false");
        addTourSelect.value = "";
        addTourConfirm.disabled = true;
        showAddTour.focus();
      });
    }

    if (adultosInput) {
      adultosInput.value = bookingState.adults;
      adultosInput.addEventListener("input", function () {
        bookingState.adults = Math.max(1, parseInt(adultosInput.value || "1", 10));
        resetDemoCheckout();
        updateBookingSummary();
        pulseBookingSummary();
        updateStepperFromForm();
      });
    }
    if (ninosInput) {
      ninosInput.value = bookingState.children;
      ninosInput.addEventListener("input", function () {
        bookingState.children = Math.max(0, parseInt(ninosInput.value || "0", 10));
        resetDemoCheckout();
        updateBookingSummary();
        pulseBookingSummary();
        updateStepperFromForm();
      });
    }
    if (recogidaSel) {
      recogidaSel.value = bookingState.recojo;
      recogidaSel.addEventListener("change", function () {
        bookingState.recojo = recogidaSel.value;
        resetDemoCheckout();
        updateWhatsappReservaLink();
      });
    }
    if (fechaInput) {
      fechaInput.min = getLocalDateString();
      fechaInput.value = bookingState.fecha;
      fechaInput.addEventListener("change", function () {
        bookingState.fecha = fechaInput.value;
        resetDemoCheckout();
        clearBookingFieldError(fechaInput, fechaError);
        updateWhatsappReservaLink();
        updateStepperFromForm();
      });
    }
    if (payWrap) {
      payWrap.querySelectorAll(".pay-option").forEach(function (opt) {
        opt.addEventListener("click", function () {
          payWrap.querySelectorAll(".pay-option").forEach(function (o) { o.classList.remove("is-selected"); });
          opt.classList.add("is-selected");
          opt.querySelector("input[type=radio]").checked = true;
          bookingState.payment = opt.dataset.pay;
          flashMicroInteraction(opt, "is-selected", 450);
          resetDemoCheckout();
          updateWhatsappReservaLink();
        });
      });
    }

    if (nombreInput) nombreInput.addEventListener("input", function () {
      resetDemoCheckout();
      clearBookingFieldError(nombreInput, nombreError);
      updateWhatsappReservaLink();
      updateStepperFromForm();
    });
    if (whatsappInput) whatsappInput.addEventListener("input", function () {
      resetDemoCheckout();
      clearBookingFieldError(whatsappInput, whatsappError);
      updateWhatsappReservaLink();
      updateStepperFromForm();
    });
    if (emailInput) emailInput.addEventListener("input", resetDemoCheckout);
    if (privacyConsent) privacyConsent.addEventListener("change", function () {
      clearConsentError(privacyConsent, privacyError);
      resetDemoCheckout();
      updateWhatsappReservaLink();
      updateStepperFromForm();
    });
    if (marketingConsent) marketingConsent.addEventListener("change", updateWhatsappReservaLink);
    if (availabilityLink) availabilityLink.addEventListener("click", function (event) {
      if (privacyConsent && privacyConsent.checked) return;
      event.preventDefault();
      setConsentError(
        privacyConsent,
        privacyError,
        localizedText(
          "Autoriza el uso de tus datos para continuar con la solicitud.",
          "Please authorize the use of your data to continue.",
          "Puriyniykita qatinaykipaq willakuykikunata llamk'achiyta saqiy."
        )
      );
    });

    const confirmBtn = document.getElementById("btnConfirmarReserva");
    if (confirmBtn) confirmBtn.addEventListener("click", handleConfirmarReserva);
  }

  function updateStepperFromForm() {
    const nombreInput = document.getElementById("bk-nombre");
    const whatsappInput = document.getElementById("bk-whatsapp");
    const fechaInput = document.getElementById("bk-fecha");
    const adultosInput = document.getElementById("bk-adultos");
    const ninosInput = document.getElementById("bk-ninos");
    const privacyConsent = document.getElementById("bk-privacy-consent");
    const steps = document.querySelectorAll("#bookingStepper .stepper__step");
    const lines = document.querySelectorAll("#bookingStepper .stepper__line");
    const selectedTours = bookingState.selectedTours.size > 0;
    const detailsReady = Boolean(
      selectedTours &&
      nombreInput && nombreInput.value.trim() &&
      whatsappInput && isValidContactPhone(whatsappInput.value) &&
      fechaInput && fechaInput.value && fechaInput.checkValidity() &&
      adultosInput && adultosInput.checkValidity() &&
      ninosInput && ninosInput.checkValidity()
      && privacyConsent && privacyConsent.checked
    );
    const activeStep = bookingState.demoCheckoutCompleted
      ? 4
      : selectedTours
        ? (detailsReady ? 3 : 2)
        : 1;
    const status = document.getElementById("bookingProgressStatus");
    const statusText = activeStep === 1
      ? "Paso 1 de 4: selecciona un tour del catálogo o agrega uno aquí."
      : activeStep === 2
        ? "Paso 2 de 4: completa fecha, pasajeros y datos de contacto."
        : activeStep === 3
          ? "Paso 3 de 4: revisa el método y continúa con la simulación."
          : "Paso 4 de 4: simulación finalizada; no se realizó ningún cobro.";

    steps.forEach(function (step, index) {
      step.classList.remove("is-active", "is-done");
      step.removeAttribute("aria-current");
      if (index + 1 < activeStep) step.classList.add("is-done");
      if (index + 1 === activeStep) {
        step.classList.add("is-active");
        step.setAttribute("aria-current", "step");
      }
    });
    lines.forEach(function (l) { l.classList.remove("is-done"); });
    lines.forEach(function (line, index) {
      if (index + 1 < activeStep) line.classList.add("is-done");
    });
    if (status && status.textContent !== statusText) status.textContent = statusText;
  }

  function handleConfirmarReserva() {
    const selectionError = document.getElementById("tourSelectionError");
    const nombreInput = document.getElementById("bk-nombre");
    const whatsappInput = document.getElementById("bk-whatsapp");
    const fechaInput = document.getElementById("bk-fecha");
    const adultosInput = document.getElementById("bk-adultos");
    const ninosInput = document.getElementById("bk-ninos");
    const nombreError = document.getElementById("bk-nombre-error");
    const whatsappError = document.getElementById("bk-whatsapp-error");
    const fechaError = document.getElementById("bk-fecha-error");
    const privacyConsent = document.getElementById("bk-privacy-consent");
    const privacyError = document.getElementById("bk-privacy-error");

    clearBookingFieldError(nombreInput, nombreError);
    clearBookingFieldError(whatsappInput, whatsappError);
    clearBookingFieldError(fechaInput, fechaError);
    if (selectionError) {
      selectionError.hidden = true;
      selectionError.textContent = "";
    }

    if (bookingState.selectedTours.size === 0) {
      if (selectionError) {
        selectionError.textContent = "Selecciona al menos un tour para continuar.";
        selectionError.hidden = false;
      }
      const addTourButton = document.getElementById("showAddTour");
      if (addTourButton) addTourButton.focus();
      return;
    }

    if (!fechaInput || !fechaInput.value || !fechaInput.checkValidity()) {
      setBookingFieldError(fechaInput, fechaError, "Selecciona una fecha válida, a partir de hoy.");
      if (fechaInput) fechaInput.focus();
      return;
    }
    if ((adultosInput && !adultosInput.checkValidity()) || (ninosInput && !ninosInput.checkValidity())) {
      const invalidPassengerInput = adultosInput && !adultosInput.checkValidity() ? adultosInput : ninosInput;
      if (invalidPassengerInput) invalidPassengerInput.reportValidity();
      return;
    }
    if (!nombreInput || !nombreInput.value.trim()) {
      setBookingFieldError(nombreInput, nombreError, "Escribe tu nombre para que la agencia pueda identificar la solicitud.");
      if (nombreInput) nombreInput.focus();
      return;
    }
    if (!whatsappInput || !whatsappInput.value.trim()) {
      setBookingFieldError(whatsappInput, whatsappError, "Escribe un número de WhatsApp para que la agencia pueda contactarte.");
      if (whatsappInput) whatsappInput.focus();
      return;
    }
    if (!isValidContactPhone(whatsappInput.value)) {
      setBookingFieldError(whatsappInput, whatsappError, "Revisa el número: ingresa entre 9 y 15 dígitos, con código de país si corresponde.");
      whatsappInput.focus();
      return;
    }
    const emailInput = document.getElementById("bk-correo");
    if (emailInput && emailInput.value && !emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }
    if (!privacyConsent || !privacyConsent.checked) {
      setConsentError(
        privacyConsent,
        privacyError,
        localizedText(
          "Autoriza el uso de tus datos para continuar con la reserva.",
          "Please authorize the use of your data to continue with the booking.",
          "Wakichiyta qatinaykipaq willakuykikunata llamk'achiyta saqiy."
        )
      );
      return;
    }

    const modal = document.getElementById("modalOverlay");
    const whatsappModal = document.getElementById("btnWhatsappModal");
    preparePaymentDemoModal();
    if (whatsappModal) whatsappModal.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(buildReservationMessage());
    if (modal) {
      const confirmButton = document.getElementById("btnConfirmarReserva");
      if (confirmButton) {
        confirmButton.classList.add("is-success");
        window.setTimeout(function () { confirmButton.classList.remove("is-success"); }, 700);
      }
      modalReturnFocus = document.activeElement;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      const dialog = modal.querySelector('[role="dialog"]');
      const simulateButton = document.getElementById("btnSimulatePayment");
      if (simulateButton) simulateButton.focus();
      else if (dialog) dialog.focus();
    }
    updateStepperFromForm();
  }

  function initModal() {
    const modal = document.getElementById("modalOverlay");
    const closeBtn = document.getElementById("btnCerrarModal");
    const simulateButton = document.getElementById("btnSimulatePayment");
    const whatsappButton = document.getElementById("btnWhatsappModal");
    const title = document.getElementById("reservationModalTitle");
    const icon = document.getElementById("paymentDemoIcon");
    const panel = document.querySelector(".demo-payment-panel");
    const message = document.getElementById("paymentDemoMessage");
    const confirmButton = document.getElementById("btnConfirmarReserva");
    if (!modal) return;

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      if (modalReturnFocus && typeof modalReturnFocus.focus === "function" && !modalReturnFocus.disabled) {
        modalReturnFocus.focus();
      } else {
        const contactInput = document.getElementById("bk-nombre");
        if (contactInput) contactInput.focus();
      }
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (simulateButton) simulateButton.addEventListener("click", function () {
      const method = PAYMENT_DEMO_METHODS[bookingState.payment] || PAYMENT_DEMO_METHODS.whatsapp;
      bookingState.demoCheckoutCompleted = true;
      if (title) title.textContent = method.resultTitle;
      if (icon) {
        icon.textContent = "✓";
        icon.classList.add("is-success");
      }
      if (panel) panel.classList.add("is-success");
      if (message) {
        message.textContent = method.resultMessage;
        message.classList.add("is-success");
      }
      simulateButton.hidden = true;
      if (whatsappButton) {
        whatsappButton.hidden = false;
        whatsappButton.textContent = "Consultar una reserva real por WhatsApp";
      }
      if (closeBtn) closeBtn.textContent = "Finalizar demostración";
      if (confirmButton) {
        confirmButton.disabled = true;
        confirmButton.textContent = "Demostración completada";
      }
      updateStepperFromForm();
      if (whatsappButton) whatsappButton.focus();
      else if (closeBtn) closeBtn.focus();
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (element) { return !element.hidden && element.getClientRects().length > 0; });
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------------------------------------------------------
     7. CONTACTO POR WHATSAPP
     --------------------------------------------------------- */
  function initContactForm() {
    const btn = document.getElementById("btnContactoWhatsapp");
    if (!btn) return;
    const privacyConsent = document.getElementById("ct-privacy-consent");
    const marketingConsent = document.getElementById("ct-marketing-consent");
    const privacyError = document.getElementById("ct-privacy-error");
    if (privacyConsent) privacyConsent.addEventListener("change", function () {
      clearConsentError(privacyConsent, privacyError);
    });
    btn.addEventListener("click", function () {
      if (!privacyConsent || !privacyConsent.checked) {
        setConsentError(
          privacyConsent,
          privacyError,
          localizedText(
            "Autoriza el uso de tus datos para enviar este mensaje.",
            "Please authorize the use of your data before sending this message.",
            "Kay willayta kachanaykipaq willakuykikunata llamk'achiyta saqiy."
          )
        );
        return;
      }
      const nombre = document.getElementById("ct-nombre").value || "";
      const tourSel = document.getElementById("ct-asunto");
      const tourName = tourSel && tourSel.selectedOptions[0] ? tourSel.selectedOptions[0].textContent : "";
      const mensaje = document.getElementById("ct-mensaje").value || "";
      let msg = `${localizedText("Hola, soy", "Hello, my name is", "Allin p'unchay, sutiy")} ${nombre || localizedText("un viajero", "a traveler", "huk puriq")}.\n`;
      if (tourName) msg += `${localizedText("Me interesa", "I am interested in", "Kay puriyta munani")}: ${tourName}\n`;
      if (mensaje) msg += `${localizedText("Mensaje", "Message", "Willay")}: ${mensaje}\n`;
      msg += localizedText(
        "Autorizo el tratamiento de mis datos para responder esta consulta, según el aviso de privacidad.",
        "I authorize the use of my data to respond to this inquiry, as described in the privacy notice.",
        "Kay tapukuyta kutichinapaq willakuyniyta llamk'achiyta saqini, pakay willakuyta hina."
      );
      if (marketingConsent && marketingConsent.checked) {
        msg += `\n${localizedText("También autorizo recibir promociones por WhatsApp.", "I also agree to receive promotions on WhatsApp.", "WhatsApppi musuq willaykunata chaskiyta munani.")}`;
      }
      btn.classList.add("is-loading");
      window.setTimeout(function () { btn.classList.remove("is-loading"); }, 700);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }

  function initHeroCarousel() {
    const image = document.querySelector("[data-hero-image]");
    if (!image) return;

    const slides = [
      { src: "img/hero-ballestas.jpg", alt: "Lancha turística saliendo hacia las Islas Ballestas en Paracas" },
      { src: "img/islas-ballestas.jpg", alt: "Lobos marinos y aves en las Islas Ballestas" },
      { src: "img/reserva-paracas.jpg", alt: "Playa rojiza y acantilados de la Reserva Nacional de Paracas" }
    ];
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeSlide = 0;
    let timerId = null;

    function showSlide(index) {
      activeSlide = (index + slides.length) % slides.length;
      image.src = slides[activeSlide].src;
      image.alt = slides[activeSlide].alt;
    }

    function stopAutoplay() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (!reducedMotion && !document.hidden && slides.length > 1) {
        timerId = window.setInterval(function () {
          showSlide(activeSlide + 1);
        }, 6000);
      }
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });
    startAutoplay();
  }

  function initHeroSearch() {
    const form = document.getElementById("heroSearchForm");
    if (!form) return;
    const fechaInput = document.getElementById("hs-fecha");
    if (fechaInput) fechaInput.min = getLocalDateString();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const tourId = document.getElementById("hs-tour").value;
      const fecha = fechaInput ? fechaInput.value : "";
      const paxInput = document.getElementById("hs-pax");
      if (!paxInput || !paxInput.reportValidity()) return;
      const pax = paxInput.valueAsNumber;
      if (!Number.isSafeInteger(pax) || pax < 1) return;
      resetDemoCheckout();
      bookingState.selectedTours = new Set([tourId]);
      bookingState.adults = pax;
      bookingState.fecha = fecha;
      window.location.hash = "#reserva";
      requestAnimationFrame(function () {
        const adultosInput = document.getElementById("bk-adultos");
        if (adultosInput) adultosInput.value = bookingState.adults;
        renderTourChecklist();
        updateBookingSummary();
      });
    });
  }

  /* ---------------------------------------------------------
     8. ROUTER SPA (hash-based)
     --------------------------------------------------------- */
  function showView(name) {
    document.querySelectorAll(".view").forEach(function (v) { v.classList.remove("is-active"); });
    const target = document.getElementById("view-" + name);
    if (target) target.classList.add("is-active");
    document.body.classList.toggle("has-inline-whatsapp", name === "reserva" || name === "tour-detalle");

    document.querySelectorAll(".navlinks a[data-view-link]").forEach(function (a) {
      a.classList.toggle("is-active", a.dataset.viewLink === name);
    });

    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

    const navlinks = document.getElementById("navlinks");
    if (navlinks) navlinks.classList.remove("is-open");
    const navToggle = document.getElementById("navToggle");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú");
    }
  }

  function handleRoute() {
    const hash = window.location.hash.replace("#", "") || "inicio";
    const route = hash.split("?")[0];
    const params = new URLSearchParams(hash.includes("?") ? hash.split("?")[1] : "");
    const tourParam = params.get("tour");
    if (route === "reserva" && tourParam) {
      const tour = findTour(tourParam);
      if (tour) {
        resetDemoCheckout();
        bookingState.selectedTours = new Set([tour.id]);
      }
    }
    if (hash.indexOf("tour/") === 0) {
      const id = hash.split("/")[1];
      renderTourDetail(id);
      showView("tour-detalle");
      return;
    }
    const known = ["inicio", "tours", "reserva", "nosotros", "blog", "contacto"];
    const view = known.indexOf(route) !== -1 ? route : "inicio";

    if (view === "reserva") {
      const selectionError = document.getElementById("tourSelectionError");
      const addTourPanel = document.getElementById("addTourPanel");
      const showAddTour = document.getElementById("showAddTour");
      const addTourSelect = document.getElementById("addTourSelect");
      const addTourConfirm = document.getElementById("addTourConfirm");
      clearBookingFieldError(
        document.getElementById("bk-nombre"),
        document.getElementById("bk-nombre-error")
      );
      clearBookingFieldError(
        document.getElementById("bk-whatsapp"),
        document.getElementById("bk-whatsapp-error")
      );
      clearBookingFieldError(
        document.getElementById("bk-fecha"),
        document.getElementById("bk-fecha-error")
      );
      if (selectionError) {
        selectionError.hidden = true;
        selectionError.textContent = "";
      }
      if (addTourPanel) addTourPanel.hidden = true;
      if (showAddTour) {
        showAddTour.hidden = false;
        showAddTour.setAttribute("aria-expanded", "false");
      }
      if (addTourSelect) addTourSelect.value = "";
      if (addTourConfirm) addTourConfirm.disabled = true;
      renderTourChecklist();
      updateBookingSummary();
      updateStepperFromForm();
    }
    if (view === "tours") {
      renderToursCatalog("Todos");
    }
    showView(view);
  }

  function refreshLocalizedDynamicContent() {
    renderFeaturedTours();

    const hash = window.location.hash.replace("#", "") || "inicio";
    const route = hash.split("?")[0];
    if (hash.indexOf("tour/") === 0) {
      renderTourDetail(hash.split("/")[1]);
    } else if (route === "tours") {
      const activeFilter = document.querySelector("#filterPills .filter-pill.is-active");
      renderToursCatalog(activeFilter ? activeFilter.dataset.filter : "Todos");
    } else if (route === "reserva") {
      renderTourChecklist();
      updateBookingSummary();
      updateStepperFromForm();
    }

    const modal = document.getElementById("modalOverlay");
    const amount = document.getElementById("paymentDemoAmount");
    if (modal && amount && modal.classList.contains("is-open")) {
      const selectedTours = Array.from(bookingState.selectedTours).map(findTour).filter(Boolean);
      amount.textContent = selectedTours.length
        ? formatBookingEstimate(getBookingEstimate(selectedTours))
        : localizedText("Por confirmar con la agencia", "To be confirmed with the agency", "Agenciapi chiqanchana");
    }
  }

  function initNavToggle() {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navlinks");
    if (!toggle || !links) return;
    toggle.addEventListener("click", function () {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });
    document.addEventListener("click", function (e) {
      if (!links.classList.contains("is-open")) return;
      if (!links.contains(e.target) && !toggle.contains(e.target)) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !links.classList.contains("is-open")) return;
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      toggle.focus();
    });
  }

  function initBackToTours() {
    const btn = document.getElementById("backToTours");
    if (!btn) return;
    btn.addEventListener("click", function () { window.location.hash = "#tours"; });
  }

  /* ---------------------------------------------------------
     9. INICIALIZACIÓN
     --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    fillTourSelects();
    renderFeaturedTours();
    renderReviews();
    initReviewCarousel();
    loadGoogleReviews();
    renderBlog();
    initFilters();
    initBookingForm();
    initModal();
    initContactForm();
    initFormMicroInteractions();
    initPrivacyNoticeLinks();
    initHeroCarousel();
    initHeroSearch();
    initNavToggle();
    initBackToTours();
    initScrollReveal();
    initScrollChrome();

    window.addEventListener("hashchange", handleRoute);
    document.addEventListener("site-language-change", refreshLocalizedDynamicContent);
    handleRoute();
  });
})();
