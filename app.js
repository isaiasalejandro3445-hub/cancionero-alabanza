const notas = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const mapaBemoles = { "Db": "C#", "Eb": "D#", "Gb": "F#", "Ab": "G#", "Bb": "A#" };

const cancionesIniciales = [
   {
    "titulo": "[Rápida] A danzar",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] A Dios Dale Gloria",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] alaba 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] alaba",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] cielo abierto",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] clamo a cristo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] coritos ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] coritos 2",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] coritos 3",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] cristo eres hermoso",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] danzando en su presencia",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] danzando",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] danzare",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] danzo en el rio ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] dios de avivamiento",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] El fuego no se apaga",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] El vive",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] en el nombre de jesus",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] en tu luz",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] en tu rio",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] En un rio",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] enganchado aniversario",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] entrelazados 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] entrelazados",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] ERES FIEL",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] eres libre",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] esa es la razón 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] esa es la razón",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] fiesta en el desierto",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] Freedom",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] Glorioso dia",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] Glorioso",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] gozo(aunque lo llamen locura)",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] gozo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] gracia sublime",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] Grande y fuerte",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] hay  libertad",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] hay jubilo y danza",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] HAY VICTORIA",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] he decidido seguir a Cristo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] he decidido",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] hosanna",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] libre soy",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] llueve",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] lo que veo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] los muros caeran",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] me salvaste",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] mi gozo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] MI TESTIMONIO",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] Nadie",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] no hay de que temer",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] no puedo callar ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] Padre de luz",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] por siempre cantare",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] por siempre te alabare",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] promesas",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] quiero amarte cristo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] remolineando",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] sea la luz 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] sea la luz",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] siempre a tiempo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] Solo_de_ti_ProPresenter",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] soy perdonado",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] te doy gloria",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] toda la noche sin parar",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] toda lengua y toda nacion",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] todo lo haces bien",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] tu hijo soy",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] vamos a cantar",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] ven toma tu lugar",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] vive",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] ´por siempre cantare",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Rápida] Ábrenos los cielos",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] abba 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] acercame",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] agnus dei",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] agradecido estoy",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] al que esta sentado en el trno 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] al que esta sentado en el trno",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Aleluya",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] amamos tu presencia",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] amor sin condicion",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] anclado en la roca",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] aparto todo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] asi peleo mis batallas 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] cielo abierto",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] clamo a cristo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] como dijiste",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] como en el cielo 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] como en el cielo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] como la primera vez",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] como te amamos ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] como un fuedo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Construire mi vida en tu amor",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Construire mi vida",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] de tal manera",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] declaro el nombre de jesus",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] derramo el perfume",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] digno es el señor",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] digno(worthy)",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] dios de avivamiento",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] el fuego nunca duerme",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] en el nombre de jesus",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] en los brazos de papa",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] en tu presencia",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] enciende un fuego",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] entrelazados",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] eres libre",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ES EL ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] esa es la razón 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ESPACIO TE HARE",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] esta casa es su casa",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] esta cayendo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] fiesta en el desierto",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] fuego de tus ojos",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] fui seducido",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Glorioso dia",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] gracia sublime",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Gracias Cristo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Hay Momentos",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] hay un mover",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] hay un rey",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] he decidido",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] hermoso Dios",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] hermoso momento",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] hermoso nombre ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Jesús En El Centro - Solo hay Uno",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] la bondad de Dios 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] la bondad de dios",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] la sangre de jesus",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] la sunamita",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] llename",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] lo que necesito",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] me salvaste",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] mi gozo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] mi mirada",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] mi primer amor ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] mirenlo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] mover tu corazon",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] muestra tu gloria - la tierra canta",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] nada mas",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] No Hay Otro Nombre",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] no puedo callar ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] no soy esclavo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] no vamos a parar",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] nos rendimos de nuevo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] nuestra prioridad + se trata de ti + tumba las mesas",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] nuestra prioridad",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Océanos",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ofrenda - cristo yo te amo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] padre amado 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] padre nuestro",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] para que entre el rey",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] preciosa sangre",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] promesas",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Puro + Se trata de ti",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] que ruja el leon 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] que ruja el leon",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] que se abra el cielo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] quien mas",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Quien podra",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] quiero amarte cristo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] sannto una cosa",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] santo por siempre",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] se el primero",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] se entronado",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] sea la luz 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Si amen",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] si te tengo a ti lo tengo todo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] si tu presencia",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] siempre a tiempo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] solo hay uno",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Sublime Gracia - En el Monte Calvario",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] toda lengua y toda nacion",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] todo se trata de ti ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] toma tu lugar",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] tu amor no tiene fin 1",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] tu gracia me alcanzo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] tu hijo soy",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Tus Cuerdas de Amor",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Tú y solo tú",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] tú y sólo tú",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] Vasijas rotas",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ven a habitar",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ven espiritu ",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ven señor",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ven señorr",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] viento y Fuego",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] voy corriendo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] vuelvo a casa",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] way maker",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ya no soy esclavo",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] yawhe",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] yeshua",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] ´por siempre cantare",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },
  {
    "titulo": "[Lenta] É Tudo Sobre Você",
    "tonoBase": "C",
    "texto": "Tono: C\n\n(Escribí acá los acordes y letra)"
  },

];
let canciones = JSON.parse(localStorage.getItem("misCanciones")) || cancionesIniciales;
let indiceActual = 0;
let semitonos = 0;

const selector = document.getElementById("selector-cancion");
const buscador = document.getElementById("buscador");
const tituloEl = document.getElementById("titulo-cancion");
const tonoEl = document.getElementById("tono-actual");
const contenidoEl = document.getElementById("contenido-cancion");
const formSection = document.getElementById("formulario-nueva");
const btnEditar = document.getElementById("btn-editar");
const cajaEdicion = document.getElementById("caja-edicion");
const editorTexto = document.getElementById("editor-texto");

function transponerNota(texto, paso) {
  return texto.replace(/\b([A-G](?:#|b)?)(?=[mM7susadddimaug24569\-\/\)\s]|$)/g, (match) => {
    let notaNormalizada = mapaBemoles[match] || match;
    let idx = notas.indexOf(notaNormalizada);
    if (idx === -1) return match;
    let nuevoIdx = (idx + paso) % 12;
    if (nuevoIdx < 0) nuevoIdx += 12;
    return notas[nuevoIdx];
  });
}

function cargarSelector(filtro = "") {
  selector.innerHTML = "";
  canciones.forEach((cancion, i) => {
    if (cancion.titulo.toLowerCase().includes(filtro.toLowerCase())) {
      const opcion = document.createElement("option");
      opcion.value = i;
      opcion.textContent = cancion.titulo;
      selector.appendChild(opcion);
    }
  });
  if (selector.options.length > 0) {
    indiceActual = Number(selector.value);
    mostrarCancion();
  }
}

function mostrarCancion() {
  const cancion = canciones[indiceActual];
  if (!cancion) return;
  tituloEl.textContent = cancion.titulo;
  tonoEl.textContent = transponerNota(cancion.tonoBase, semitonos);
  contenidoEl.textContent = transponerNota(cancion.texto, semitonos);
}

selector.addEventListener("change", (e) => {
  indiceActual = Number(e.target.value);
  semitonos = 0;
  cajaEdicion.classList.add("oculto");
  contenidoEl.classList.remove("oculto");
  mostrarCancion();
});

buscador.addEventListener("input", (e) => {
  cargarSelector(e.target.value);
});

document.getElementById("subir-tono").addEventListener("click", () => {
  semitonos++;
  mostrarCancion();
});

document.getElementById("bajar-tono").addEventListener("click", () => {
  semitonos--;
  mostrarCancion();
});

document.getElementById("btn-abrir-form").addEventListener("click", () => {
  formSection.classList.toggle("oculto");
});

document.getElementById("btn-cancelar").addEventListener("click", () => {
  formSection.classList.add("oculto");
});

document.getElementById("btn-guardar").addEventListener("click", () => {
  const titulo = document.getElementById("nuevo-titulo").value.trim();
  const tonoBase = document.getElementById("nuevo-tono").value.trim().toUpperCase() || "C";
  const texto = document.getElementById("nuevo-contenido").value;

  if (!titulo || !texto) {
    alert("Completá al menos el título y la letra con acordes.");
    return;
  }

  canciones.push({ titulo, tonoBase, texto });
  localStorage.setItem("misCanciones", JSON.stringify(canciones));

  document.getElementById("nuevo-titulo").value = "";
  document.getElementById("nuevo-tono").value = "";
  document.getElementById("nuevo-contenido").value = "";
  formSection.classList.add("oculto");

  cargarSelector();
  selector.value = canciones.length - 1;
  indiceActual = canciones.length - 1;
  semitonos = 0;
  mostrarCancion();
});

btnEditar.addEventListener("click", () => {
  editorTexto.value = canciones[indiceActual].texto;
  contenidoEl.classList.add("oculto");
  cajaEdicion.classList.remove("oculto");
});

document.getElementById("btn-cancelar-edicion").addEventListener("click", () => {
  cajaEdicion.classList.add("oculto");
  contenidoEl.classList.remove("oculto");
});

document.getElementById("btn-guardar-edicion").addEventListener("click", () => {
  canciones[indiceActual].texto = editorTexto.value;
  localStorage.setItem("misCanciones", JSON.stringify(canciones));
  cajaEdicion.classList.add("oculto");
  contenidoEl.classList.remove("oculto");
  semitonos = 0;
  mostrarCancion();
});

cargarSelector();
document.getElementById("btn-exportar").addEventListener("click", () => {
  const codigoListo = "const cancionesIniciales = " + JSON.stringify(canciones, null, 2) + ";";
  navigator.clipboard.writeText(codigoListo);
  alert("¡Listo! Ya se copió todo tu cancionero. Ahora andá a app.js en VS Code y reemplazá la lista cancionesIniciales.");
});
