const LINKS = {
  patreon:    "https://www.patreon.com/marsiellia",
  tumblr:     "https://marsiellia.tumblr.com/",
  pinterest:  "https://www.pinterest.com/marsiellia",
  curseforge: "https://www.curseforge.com/members/marsiellia/projects",
  "all links": "https://linktr.ee/marsiellia"
};

const EMAIL = "marsiellia.cc@gmail.com";

const COUNTER = "https://marsiellia.goatcounter.com/count";

const MODS = [
  {
    name:    "sway hair",
    stage:   "beta",
    page:    "sway-hair.html",
    video:   "video/waves-walk-back-framed.mp4",
    still:   "video/waves-walk-back-framed-still.webp",
    text: {
      en: "A real-time hair physics mod. Hair lags behind on turns, swings with every step and streams back when your sim runs.",
      ru: "Мод на физику волос в реальном времени. Волосы отстают на поворотах, качаются на каждом шаге и летят назад, когда сим бежит.",
      es: "Un mod de física del pelo en tiempo real. El pelo se queda atrás en los giros, se balancea a cada paso y vuela hacia atrás cuando tu sim corre.",
      fr: "Un mod de physique des cheveux en temps réel. Ils prennent du retard dans les virages, se balancent à chaque pas et volent en arrière quand ton sim court.",
      de: "Eine Echtzeit-Haarphysik-Mod. Die Haare bleiben bei Drehungen zurück, schwingen bei jedem Schritt und wehen nach hinten, wenn dein Sim rennt.",
      pt: "Um mod de física de cabelo em tempo real. O cabelo fica para trás nas viradas, balança a cada passo e voa para trás quando o sim corre."
    }
  }
];

const VERSIONS = [
  {
    version: "1.0 beta",
    date:    { en: "27 December 2026", ru: "27 декабря 2026", es: "27 de diciembre de 2026", fr: "27 décembre 2026", de: "27. Dezember 2026", pt: "27 de dezembro de 2026" },
    game:    "1.130.87.1020",
    notes:   { en: "first public release", ru: "первый открытый релиз", es: "primera versión pública", fr: "première version publique", de: "erste öffentliche Version", pt: "primeira versão pública" },
    added: {
      en: ["hair that moves in Create a Sim and in live mode", "separate movement for ponytails, braids and small strands", "hair rests on the body and clothes", "wet hair that dries from the crown to the ends", "four styles, strength and bounce on keys"],
      ru: ["волосы двигаются в CAS и в режиме жизни", "своё движение у хвостов, кос и мелких прядок", "волосы ложатся на тело и одежду", "мокрые волосы, которые сохнут от макушки к концам", "четыре стиля, сила и подпрыгивание на клавишах"],
      es: ["pelo que se mueve en Crear un Sim y en el modo Vivir", "movimiento propio para coletas, trenzas y mechones", "el pelo descansa sobre el cuerpo y la ropa", "pelo mojado que se seca de la coronilla a las puntas", "cuatro estilos, intensidad y rebote con teclas"],
      fr: ["des cheveux qui bougent dans Créer un Sim et en mode Vie", "un mouvement propre aux queues de cheval, aux tresses et aux petites mèches", "les cheveux reposent sur le corps et les vêtements", "des cheveux mouillés qui sèchent du sommet de la tête aux pointes", "quatre styles, l’intensité et le rebond au clavier"],
      de: ["Haare, die sich in „Erstelle einen Sim“ und im Live-Modus bewegen", "eigene Bewegung für Pferdeschwänze, Zöpfe und kleine Strähnen", "die Haare liegen auf Körper und Kleidung", "nasse Haare, die vom Oberkopf zu den Spitzen trocknen", "vier Stile, Stärke und Wippen per Taste"],
      pt: ["cabelo que se move no Criar um Sim e no modo Ao Vivo", "movimento próprio para rabos de cavalo, tranças e mechinhas", "o cabelo repousa no corpo e na roupa", "cabelo molhado que seca do topo da cabeça até as pontas", "quatro estilos, intensidade e balanço nas teclas"]
    },
    fixed: { en: [], ru: [] },
    file:    "https://www.simfileshare.net/download/6419984/",
    mirror:  ""
  }
];
