const notas = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const mapaBemoles = { "Db": "C#", "Eb": "D#", "Gb": "F#", "Ab": "G#", "Bb": "A#" };

const cancionesIniciales = [
 const cancionesIniciales = [
  {
    "titulo": "A Dios Dale Gloria",
    "tonalidad": "C",
    "texto": "A Dios Dale Gloria\nY la victoria\nÉl te dara\nCuando estaba perdido en el pecado\nAllí fue cuando vino Cristo y me rescato\nY ahora le doy todo y por siempre soy de Él\nDebemos darle la gloria a Él\nA Dios\nSatanas intenta engañarte\nEl quiere retenerte en tu caminar\nMás no te des por vencido\nPues Cristo la victoria ya te dio\nDebemos darle la gloria a Él\nDiablo la sangre de Cristo esta contra ti\nDemosle gloria\nDemosle gloria a nuestro Rey"
  },
  {
    "titulo": "A danzar",
    "tonalidad": "C",
    "texto": "A danzar\ndelante de su presencia\nsu amor es quien nos sustenta\nel es Dios el es quien resucito\nA danzar\nDa un paso al frente\nhaz algo diferente\nemos toda gloria a Jesús\nlevanta tus manos\ngrita que el es Santo\nes El gran yo soy que murió\nd en la cruz\nSi tu respiras tienes que adorar\nQue nada te impida danzar\nDelante de su presencia\nSu amor es quien nos sustenta\nél es Dios él es fiel\nd es quien resucitó\nA danzar\nA Dios vamos adorar\nSu amor hay que celebrar\nEl es Dios el es quien resucito"
  },
  {
    "titulo": "ERES FIEL",
    "tonalidad": "C",
    "texto": "Señor eres fiel\ny tu misericordia eterna\nGente de toda lengua y nación\nDe generación a generación\nTe adoramos hoy\nAleluya, aleluya\nTe adoramos hoy\nEres señor\nTe adoramos hoy\nAleluya, aleluya\nTe adoramos hoy\nEres señor\nEres fiel!\nSeñor eres fiel\ny tu misericordia eterna\nGente de toda lengua y nación\nDe generación a generación\nEres fiel, siempre fiel\nSiempre fiel, eres fiel"
  },
  {
    "titulo": "El fuego no se apaga",
    "tonalidad": "C",
    "texto": "YO SIENTO QUE LAS LLAMAS\nDE UN AVIVAMIENTO\nESTÁN AQUÍ\nYO VEO EL QUEBRANTO\nDE UN PUEBLO SANTO QUE CLAMA A TI\nEL FUEGO NUNCA MAS SE APAGARÁ\nYO VEO ESPERANZA\nY QUE LAS CENIZAS HUYEN DE MÍ\nDIOS, QUEMA LO IMPURO\nPORQUE TU AMOR ES PURO\nY NUNCA SE APAGARÁ\nTU FUEGO DIOS\nARDE EN MI ALMA\nTU FUEGO DIOS\nENCIENDE ESA LLAMA\nTU FUEGO DIOS\nYO NO QUIERO ALEJARME\nPORQUE ALGO NUEVO\nVIENE QUE NOS TRANSFORMARÁ\nDIOS, LLEGARÁ EL DÍA DONDE TE PONDREMOS\nVER Y EL FUEGO NO SE APAGARÁ\nY EL FUEGO NUNCA MÁS SE APAGARÁ\nEL FUEGO NUNCA MÁS SE APAGARÁ\nPURIFÍCAME, PURIFÍCAME\nESPÍRITU VEN, ESPÍRITU VEN"
  },
  {
    "titulo": "El vive",
    "tonalidad": "C",
    "texto": "Vive, Él vive\nPor siempre reinará\nVive, Él vive\nMi Cristo\nmi Cristo vivo está\nOh, oh, aleluya\n¿ ?Muerte dónde estás?\nDonde tu aguijón\nd\nCristo el vencedor\nEl te derrotó\nd\nEl resucitó\nBrilla como el sol\nConsumió el temor\nMe hizo vencedor\nMás que vencedor\nOh, oh, aleluya\nJesús se ha exaltado\nÉl ha resucitado\nVive, Él vive\nPor siempre reinará\nVive, Él vive\nMi Cristo\nmi Cristo vivo está\n¡ ?Aleluya!\nOh, oh, aleluya\nEl resucitó\nBrilla como el sol\nConsumió el temor\nMe hizo vencedor\nMás que vencedor\nEl mismo poder que\nal enemigo derroto\nEl mismo poder es\nel que en mi vive hoy"
  },
  {
    "titulo": "En un rio",
    "tonalidad": "C",
    "texto": "conozco un rio donde fluye paz\nes una fuente que trae sanidad\nagua que vence todo el temor\nesta creciendo tu rio\nuna corriente fluye en mi interior corre con fuerza del corazón de dios\ny desde el cielo nos viene a cubrir\nesta creciendo tu rio\nfluye, fluye de mi interior\ny lo siento hoy\ntenemos vida en tu rio\ncadenas rotas  son\ntu libertad esta aqui\nfluye tu amor\nnada nos detendrá\ndanzamos para ti\nfluye tu amor en mi"
  },
  {
    "titulo": "Freedom",
    "tonalidad": "C",
    "texto": "Abandona la tumba\nY la oscuridad\nDa un paso adelante\nNo tengas temor\nCorre a lugares abiertos\nGracia te espera\nDanza ahora eres libre\nGracia te espera\nSu Espíritu está aquí\nTú eres libre eres libre\nLas sombras atrás\nVen sin temor\nA la abundancia\nDe su amor\nPorque el Señor está aquí\nTú eres libre, tú eres libre\nPresenta tus cargas\nTodo tu dolor\nRegresa al comienzo\nA la comunión\nSu Espíritu está aquí\nTú eres libre\nEres libre\nLas sombras atrás\nVen sin temor\nA la abundancia\nDe su amor\nPorque el Señor está aquí\nTú eres libre, tú eres libre\nEn el Nombre de Jesús\nLas cadenas caerán\nEn el Nombre de Jesús\nVidas se completarán\nDanza ahora eres libre\nGracia te espera"
  },
  {
    "titulo": "Glorioso dia",
    "tonalidad": "C",
    "texto": "Mi vergü ?enza me sepultó\nYo buscaba un salvador\nMas tu perdón me liberó\nMuerto, estaba en mi interior\nMe escondía de Ti, Señor\nMas tu perdón me liberó\nTu voz me habló\nY a la muerte venció\nGlorioso día,\ntu sangre me rescató\nAhora libre soy en tu amor\nEs tu gracia la que me salvó\nMas tu perdón me liberó\nDe mi pecado, me rescataste\nEn tu gloria, cadenas se rompen\nVivía solo y sin consuelo\nAhora, soy ciudadano del cielo\nTú me sanaste, estando herido\nJesús, por tu amor, yo respiro\nTengo futuro, ahora veo\nPorque tu voz me habló"
  },
  {
    "titulo": "Glorioso",
    "tonalidad": "C",
    "texto": "¡ ?Glorioso!\nTe cantamos\n¡ ?Glorioso!\nLo gritamos\nCristo te alabaré\nTu nombre exaltaré\n¡ ?Glorioso!\nNadie como tú\nTú reinarás\nd¡ ?Por siempre y siempre!\nTú vivirás\nTu amor será\n¡ ?Por siempre y siempre!\nNo cambiarás\n¡ ?Gritaré, gritaré\nPorque bueno es Dios\nCantaré, cantaré\nBueno es el señor\nDeclararé Nadie como tú\nTu luz brillará, todos verán\nNo hay nadie como tú\n¡ ?Nadie como tú!\nd¡ ?No hay nadie como tú!"
  },
  {
    "titulo": "Grande y fuerte",
    "tonalidad": "C",
    "texto": "Grande y fuerte\nes nuestro Dios\nDESEAMOS PRESENCIAR\nTU GLORIA Y MAJESTAD\nREVELADA  AQUÍ\nPOR TI ESTAMOS AQUÍ\nPOR TI ESTAMOS CANTANDO\nÁBRENOS LOS CIELOS\nQUEREMOS VERTE\nABRE LAS COMPUERTAS\nEL RÍO GLORIoSO DE TU CORAZÓN\nLLENANDO NUESTRA ADORACIÓN\nTU GLORIA PUEDO VER\nHOY HAS RESPLANDECER\nLOS ROSTROS QUE HAY AQUÍ\nDESCIENDE A ESTE LUGAR\nY MUESTRA TU VERDAD\nMIRAMOS HACIA TI\nMUESTRA, MUESTRa TU GLORIA\nMUESTRA, MUESTRA TU FUERZA\nMUESTRA, MUESTRA TU GLORIA DIOS"
  },
  {
    "titulo": "HAY VICTORIA",
    "tonalidad": "C",
    "texto": "Hay victoria, hay victoria\nhay victoria\nen el nombre de Jesús\nNo podrá el enemigo\nvencer a nuestras almas\nPorque hay victoria,\nsi hay victoria\nporque hay victoria\nen el nombre de Jesús.\nCuando la iglesia del señor alaba a Dios, Suceden cosas maravillosas\nHay sanidad poder liberacion\nAqui se siente\nla presencia del señor\nY aqui se siente\nla presencia de Dios\nSiento el fuego\ndel espíritu santo\nSiento gozo, siento paz,\nsiento el amor que mi Dios me da\nAqui se siente la presencia de Dios"
  },
  {
    "titulo": "MI TESTIMONIO",
    "tonalidad": "C",
    "texto": "Vi caer al enemigo\nVi a la oscuridad huyendo\nPero el milagro que yo\nno comprendo\nMi nombre escrito está\nen el cielo\nCreo en señales y prodigios\nSu poder he recibido\nPero el milagro que\nyo no comprendo\nMi nombre escrito está\nd en el cielo\nEste es mi testimonio\nd de salvación\nSu amor cambió mi historia, me perdonó\nPor medio de la cruz\nme justificó\nEste es mi testimonio\nVengan ante Él sus hijos\nPor Su sangre somos limpios\nHoy cantamos al Espíritu, hijo, y Padre\nMi Dios, cumple Su palabra\nSi vivo estoy no es el final\nMayores cosas aún vendrán\nLo creeré"
  },
  {
    "titulo": "Nadie",
    "tonalidad": "C",
    "texto": "Yahweh\nYahweh\nSanto eres Tú\nY, Tu nombre, levantaré\nYahweh\nYahweh\nSanto eres Tú\nY, Tu nombre, levantaré\nNo habrá otro Dios que se compare\nNo habrá otro Dios que se compare\nNo hay nadie más alto\nNadie a Tu lado, nadie como Tú\nNo habrá otro Dios\nque se compare\nNadie, nadie, nadie\nNadie, nadie, nadie\nYahweh\nYahweh\nSanto eres Tú\nY, Tu nombre, levantaré\nYahweh\nYahweh\nSanto eres Tú\nY, Tu nombre, levantaré\nNo habrá otro Dios que se compare\nNo habrá otro Dios que se compare\nNo hay nadie más alto\nNadie a Tu lado, nadie como Tú\nNo habrá otro Dios\nque se compare\nNadie, nadie, nadie\nNadie, nadie, nadie\nQuién más nos llama, nos llama a ser libres\nQuién más nos sana de enfermedades\nQuién más camina sobre las aguas\nQuién más responde, responde con fuego\nQuién más derriba a todo gigante\nQuién más callará el rugir de leones\n¿ ?Quién más es digno de nuestra alabanza?\n¿ ?Quién más es digno\nde nuestra alabanza?\nNo hay nadie más\nNo hay nadie más\nNadie se iguala\nNadie se iguala\nNo hay nadie más\nNo hay nadie más\nNadie se iguala\nNadie se iguala\nNo hay nadie más\nNo hay nadie más\nNo habrá otro Dios que se compare\nNo habrá otro Dios que se compare\nNo hay nadie más alto\nNadie a Tu lado, nadie como Tú\nNo habrá otro Dios que se compare\nNadie, nadie, nadie"
  },
  {
    "titulo": "Padre de luz",
    "tonalidad": "C",
    "texto": "NO HAY OSCURIDAD QUE NO PUEDAS ALUMBRAR\nNO EXISTE UN LUGAR\nQUE NO PUEDAS ALCANZAR\nOH DIOS DE LUZ, CLAMAMOS: VEN\nOBRA ENTRE NOSOTROS, VEN Y LLENA ESTE LUGAR\nQUEREMOS VER TU\nROSTRO, TU GLORIA Y MAJESTAD\nOH, DIOS DE LUZ, CLAMAMOS: VEN\nILUMINAS TINIEBLAS,\nREVELAS TU AUTORIDAD\nRESPLANDECE TU REINO,\nVEN LLENA ESTE LUGAR\nPADRE DE LUZ\nCANTAMOS VEN\nSOLO A JESÚS\nQUEREMOS VER\nTE EXALTAMOS AQUÍ\nTE EXALTAMOS\nTE EXALTAMOS AQUÍ\nNUESTRO REY\nOH, LLEGÓ UN NUEVO DÍA\nUN NUEVO AMANECER\nAMANECE, QUE TU LUZ LLEGÓ"
  },
  {
    "titulo": "Solo_de_ti_ProPresenter",
    "tonalidad": "C",
    "texto": "Todos los ojos están puestos en ti\nSe trata de\nSolo de ti\nSolo de ti\nSe trata de\nSolo de ti\nLevantamos nuestras manos porque\nSe trata de\nSolo de ti\nSolo de ti\nSe trata de\nSolo de ti\nMantenme puro\nSiempre a tus pies\nMantenme puro\nComo tú eres\nMantenme puro\nSolo exclusivamente tuyo\nMantenme puro\nSiempre a tus pies\nMantenme puro\nComo tú eres\nMantenme puro\nSoy exclusivamente tuyo\nSe trata de\nSolo de ti\nSolo de ti\nSe trata de\nSolo de ti\nSolo de ti\nSolo de ti\nSe trata de\nSolo de ti\nSolo de ti\nSi te tengo a ti\nLo tengo todo\nMi amado, mi tesoro\nFuera de ti\nNada deseo\nSeñor\nSi te tengo a ti\nLo tengo todo\nMi amado, mi tesoro\nFuera de ti\nNada deseo\nSeñor\nCristo Jesús\nEres mi plenitud\nCristo Jesús\nEres mi plenitud\nCristo Jesús\nSi te tengo a ti\nLo tengo todo\nMi amado, mi tesoro\nFuera de ti\nNada deseo\nSeñor"
  },
  {
    "titulo": "alaba 1",
    "tonalidad": "C",
    "texto": "Te alabo en el valle\nTe alabo en el monte\nTe alabo en el día\nTe alabo en la noche\nTe alabo en el medio\nEstando rodeado\nPorque cuando alabo\nTú estás a mi lado\nMientras tenga aliento\nMi alma canta\nAlaba a Dios\nd Mi corazón\nTe alabo al sentirlo\nY aun cuando no\nTe alabo y sé\nQue estás en control\nEs más que un sonido\nEs adoración\nY cuando alabamos\nd Caerá Jericó\nNo me detengo\nMi Dios vivo está\n¿ ?Cómo me voy a callar?\nAlaba a Dios Mi corazón\nAlabo al que reina\nAlabo al Señor\nAlabo a aquel\nque la tumba venció\nAlabo al que es bueno\nAlabo al que es fiel\nLe alabo porque\nno hay otro como él\nQue toda la creación\nAlabe a Dios, alabe a Dios"
  },
  {
    "titulo": "alaba",
    "tonalidad": "C",
    "texto": "Te alabo en el valle\nte alabo en el monte\nTe alabo en el día\nTe alabo en la noche\nTe alabo en el medio\nEstando rodeado\nPorque cuando alabo\nTú estás a mi lado\nMientras tenga aliento\nMi alma canta\nAlaba a Dios\nMi corazón\nTe alabo al sentirlo\nY aun cuando no\nTe alabo y sé\nQue estás en control\nEs más que un sonido\nEs adoración\nY cuando alabamos\nCaerá Jericó\nAlaba a Dios\nMi corazón\nNo me detengo\nMi Dios vivo está\n¿ ?Cómo me voy a callar?\nAlabo al que reina\nAlabo al Señor\nAlabo a aquel\nque la tumba venció\nAlabo al que es bueno\nAlabo al que es fiel\nLe alabo porque\nno hay otro como él\nQue toda la creación\nAlabe a Dios, alabe a Dios"
  },
  {
    "titulo": "cielo abierto",
    "tonalidad": "C",
    "texto": "Con señales descendió\nEl Espíritu Santo\nSu presencia cayó\nCon poder de lo alto\nEspíritu de Dios, como lluvia ven\nCon tu eterno amor tú inundas mi ser\nEspíritu de Dios, arde en mi interior\nSolo a ti clamaré\nSolo a ti clamaré\nAl venir ante tus pies\nTu amor me revelas\nPuedo ver tu corazón\nContemplar tu grandeza\nEspíritu de Dios, como lluvia ven\nCon tu eterno amor tú inundas mi ser\nEspíritu de Dios, arde en mi interior\nSolo a ti clamaré ////\nJesús\nEspíritu Santo, ven como fuego\nQue consume, me consumes\nEn tu presencia a ti me rindo\nEn tu gloria, por tu gloria\nAgua viva fluye en mi ser\nMe sumerges en tu gracia\nCielo abierto inundándome\nMe restauras en tu gloria"
  },
  {
    "titulo": "clamo a cristo",
    "tonalidad": "C",
    "texto": "Tu nombre, Jesús\nCalma toda tempestad\nTu nombre, Jesús\nVida a los muertos da\nTu nombre, Jesús\nEs el que puede salvar\nY es digno de adorar\nClamo a Cristo\nClamo al hombre que sana\nReina en poder y victoria\nAlgo resucitará\nCada vez que clamo a Cristo\nClamo al hombre que salva\nDigno de toda la gloria\nAlgo resucitará\nCada vez que clamo a Él\nTengo un rey,\nQue a la muerte conquistó\nLas ganas, Él\nCon sus manos las tomó\nY con poder, oh\nLa serpiente aplastó\nResucitado ahora yo soy\nCadenas caen\nCada vez que clamo a Él\nDemonios huyen\nCada vez que clamo a Él\nTodas las cadenas caen\nCada vez que clamo a Él\nTodos los demonios huyen\nCada vez que clamo a Él\nMuerte, ya no reinas más\nTumba, hoy vacía estás ///\nLo muerto vivirá\nLo muerto vivirá\nLo muerto vivirá en tu nombre, Cristo\nTodas las cadenas caen\nCada vez que clamo a Él\nYa no soy un esclavo del temor\nsoy un hijo de Dios\nsolo se que yo soy su hijo\ny el es mi padre\ny mi padre me ama"
  },
  {
    "titulo": "coritos ",
    "tonalidad": "C",
    "texto": "Toda la noche sin parar\nCantando alabanzas al Señor\nDiciendo de su gloria y majestad\nEl es el Rey\nEl Señor es mi rey mi todo\nEl Señor es mi Luz mi rey\nEl que me hace vibrar de gozo\nEl que guía mis pasos\nEl que extiende sus brazos\nEl creador de los cielos\nCristo no está muerto\nestá vivo\nLo siento en mis manos\nLo siento en mis pies\nLo siento en todo mí ser"
  },
  {
    "titulo": "coritos 2",
    "tonalidad": "C",
    "texto": "Y de noche cantaremos celebrando su poder\ncon alegría de corazón\ncomo el que va con la flauta\nal monte del Señor\ncelebraremos su poder\nEl es el Poderoso de Israel\nsu voz se oirá nadie lo detendrá\nal poderoso de Israel\nY los ojos de los ciegos se abrirán\nellos verán\nlos oídos de los sordos\noirán\nel cojo saltará con el arpa danzará\nla lengua de los mudos cantará\nCuando pienso en lo mucho que hizo por mí\nCuando pienso en el día que me liberó\nQuiero cantar, CANTAR, CANTAR\nCuando pienso en lo mucho que hizo por mí\nCuando pienso en el día que me liberó\nQuiero saltar, SALTAR, SALTAR\nQuiero gritar, GRITAR, GRITAR"
  },
  {
    "titulo": "coritos 3",
    "tonalidad": "C",
    "texto": "HAY MUCHAS FORMAS DE ALABAR\nsU NOMBRE\nY DE EXALTARTE, OH JEHOVÁ\nHAY MUCHAS FORMAS DE GLORIFICARTE\nPERO AHORA LO HARÉ ASÍ\nSACÓ MI VIDA DEL ANONIMATO\nME DIO CORONA Y UN VESTIDO REAL\nASÍ ES JEHOVÁ, QUE EXALTA AL PEQUEÑO\nLO HARÉ ASÍ\nPOR CAUSA DE JEHOVÁ\nremolineando\ncelebraré a jehova\nLO HARÉ ASÍ\nPOR CAUSA DE JEHOVÁ\nEL FUEGO NO SE APAGA"
  },
  {
    "titulo": "cristo eres hermoso",
    "tonalidad": "C",
    "texto": "Los reinos de este mundo\nse rendirán A ti mi Cristo\nCuán irresistible es tu poder\nEl día se acerca y todo ojo te va a ver\nRey de justicia regresarás\nY tu belleza llenará toda la tierra\nComo las aguas cubren todo el mar\nY tu belleza hoy transforma mi vida\nCristo eres hermoso\nY a medianoche se escucha un clamor\nAhí viene el novio\nAhí viene el novio"
  },
  {
    "titulo": "danzando en su presencia",
    "tonalidad": "C",
    "texto": "Estoy volviendo al lugar\nDonde me hallaste\nVolviendo a tu corazón\nY hoy me entrego\nTómame, todo lo doy a ti.\nEstoy volviendo al lugar\nDonde soy libre\nHoy siento tu corazón\nLatiendo por mí\nTómame, todo lo doy a ti.\nNunca me dejarás de amar\nNo importa cuán lejos esté\nDe mí nunca desistirás\nOigo al cielo gritar\nQue un nuevo día llegó\nHoy vivo estoy y libre soy\nDanzando estoy en tu presencia"
  },
  {
    "titulo": "danzando",
    "tonalidad": "C",
    "texto": "Tu palabra dice\nQue aunque pase por el fuego\nno me quemaré\nY si paso por las aguas, no me ahogaré\nAunque haya oscuridad, con fe, caminaré\nPues Tú siempre vas conmigo\nTu palabra dice\nNo hay justo que Tú\nhayas desamparado\nEres pan para el hambriento y necesitado\nEn mi mesa nunca,\nnunca ha faltado\nTú provees\ny no has fallado\nYo no temeré\nTu promesa es fiel\nTu yugo es fácil,\nligera es Tu carga\nTe entrego mi vida\ny mi alabanza\nMi escudo, mi fuerza,\nmi seguridad\nCon Cristo camino y estoy\nDanzando en cada temporada\nDanzando en cada temporada\nTu palabra dice\nQue Tú oyes el clamor\nel quebrantado\nPor Tu llaga en la cruz, fuimos sanados\nSobre toda enfermedad, Tú has ganado\nY mi vida está en Tu mano\nTu palabra dice\nQue Tu muerte en la cruz\nfue por salvarnos\nQue perdonas y redimes del pecado\nY en las nubes, seremos arrebatados\nCara a cara,\nte veremos\nYo no temeré\nTu promesa es fiel\nTu yugo es fácil, ligera es Tu carga\nTe entrego mi vida y mi alabanza\nMi escudo, mi fuerza,\nmi seguridad\nCon Cristo camino y estoy\nDanzando en cada temporada ////\nSigo danzando, glorificando\nEn cada temporada,\nTú sigues obrando\nAunque ande en el valle de sombra\nDanzo, danzo\nNo se apaga, no se apagará este ritmo\nAunque venga contra mí, el enemigo\nTus promesas siempre van conmigo\nDanzo, danzo\nEn Ti, yo confío"
  },
  {
    "titulo": "danzare",
    "tonalidad": "C",
    "texto": "Una cosa demando a Jehová\nY esta buscaré\nEstar yo en su casa por siempre\nY contemplarlo a él\nBendeciré a Jehová en todo tiempo\nMi alabanza en de continuo estará en todo momento\nDanzaré\nEn medio de la prueba, adoraré\nPues, cuando clamo, su respuesta es\nQue aquí estarás\nDanzaré\nEn medio de la prueba, adoraré\nPues, cuando clamo, su respuesta es\nQue aquí estarás\nCanta y da tu alabanza\nY grita ¡ ?Amén!\nCambia lamento por danza\nY grita ¡ ?Amén!"
  },
  {
    "titulo": "danzo en el rio ",
    "tonalidad": "C",
    "texto": "Un estruendo, de muchas aguas, se escucha aquí\nTrae sanidad, trae libertad, gozo y salvación\nEs el río del Señor, que nace de Su corazón\nNunca se secará y esta ciudad se alegrará\nYo danzo en el río\nEn el río de Dios\nRíos de vida están brotando en mi interior\nFuente inagotable, que viene del cielo, fluye aquí\nHay vida en el\nrío de Dios\nHay gozo en el\nrío de Dios\nSoy libre, libre\nel río de Dios\nestá aquí"
  },
  {
    "titulo": "dios de avivamiento",
    "tonalidad": "C",
    "texto": "Hemos visto tu mover\nDios asombroso\nTu poder no tiene fin\nLas cosas que tú has hecho\nY aún mayores tú podrás hacer\nNo hay cárcel que\nd tu amor no venza\nMontaña que no muevas\nTodo es posible en ti\nNo hay caído que tú no levantes\nAlma que no salves\nTodo es posible en ti\nLa noche más oscura con tu luz\nPuedes encender\nios de avivamiento\nNi aún la muerte te pudo conquistar\nTú has vencido ya,\nDios de avivamiento\nY siendo vencedor estás sentado\nPor siempre en majestad\nNo tengo que temer lo que ya venciste\nSolo confiaré en ti\nDios de avivamiento\nMuévete, derrámate\nVen despierta tu pueblo y transforma naciones\nDios de avivamiento\nMuévete, derrámate\nHoy se rompen cadenas\nLas fortalezas caerán\nDios de avivamiento\nMuévete, derrámate"
  },
  {
    "titulo": "en el nombre de jesus",
    "tonalidad": "C",
    "texto": "\\*\u0001● ?;;\\*\nLucha por nosotros\na nuestro lado está\nSuya es la victoria\nha vencido ya\nNo nos detendremos\nno nos moverán\nCristo, estás aquí\nLleva nuestras cargas,\nnos libra del mal\nSuya es la victoria\nha vencido ya\nNo nos detendremos\nd no nos moverán\nViviré, no moriré\nPor el poder de su nombre\nQue vive en mí, soy libre al fin\nSolo en Jesús\nViviré, no moriré\nSu nombre hoy levantaré\nDeclaro hoy que sano soy\nSolo en Jesús\nDios es por nosotros, vence las tinieblas\nSu reino establece,\nno será movido\nEn tu nombre, Cristo, cae el enemigo\ny Yo lo gritaré, gritaré"
  },
  {
    "titulo": "en tu luz",
    "tonalidad": "C",
    "texto": "Tan consumidos por Su amor\nQue hemos perdido el sentido de\nNuestro alrededor\nYa nada nos puede deslumbrar\nNada en este mundo\nSe te puEde comparar\nNadie como tú\nNadie como tú\nJesús\nEres nuestra herencia\nMás que suficiente\nNuestro redentor\nY Rey, Jesús\nMuestra tus caminos\nY andaremos en tu luz\nA la luz de tu verdad\nEn tu luz vemos la luz"
  },
  {
    "titulo": "en tu rio",
    "tonalidad": "C",
    "texto": "Existe un río\nDonde fluye, el bien\nHay una fuente\nCubriendo mi ser\nAgua que fluye, fluye\nUna corriente\nQue agita en mi interior\nLlega y desborda\nEl corazón de Dios\nY desde el cielo\nEsta callendo aquí\nCubre, cubre todo mi ser\nSe inunda otra vez\nTenemos vida en tu rio\nTenemos vida en tu rio\nLas puertas sea abren hoy\nCautivos libre son\nFluye aquí, fluye aquí\nFluye tu vida aquí\nNada nos detendrá\nNada puede parar\nTu gozo aquí, tu gozo aquí\nTu gozo fluye aquí"
  },
  {
    "titulo": "enganchado aniversario",
    "tonalidad": "C",
    "texto": "Grande y fuerte\nes nuestro Dios\nVestido en Majestad\nCoronado con poder\nDigno de toda la adoración\nVestido en Majestad\nCoronado con poder\nToda gloria y honra sea para TI\nYo siento que las llamas\nDe un avivamiento están aquí\nYo veo el quebranto\nDe un pueblo santo\nque clama a ti\nEl fuego nunca mas\nse apagará\nTu fuego Dios, arde en mi alma\nTu fuego Dios, enciende esa llama\nTu fuego Dios\nEl fuego nunca más se apagará\nDios, quema lo impuro\nPorque tu amor es puro\nY nunca se apagará\nEl fuego nunca mas\nd se apagará\nEl cielo hoy, parece oscuro\nLos tiempos hoy, van a cambiar\nBajo mis pies, la tierra espera\nEs tiempo de, tu lluvia oh Dios\nHoy va a llover\nEs agua viva que deseamos\nVen y llénanos con fuego SantO\nLlueve,\ntodas las naciones cantan\nLlueve,\npuedes escuchar la tierra\nLlueve,\nestoy sediento pero canto\nLlueve,\nllueve hoy\nUna vez mas, mi alma espera\nPoder en ti, soñar otra vez\nSi puedo ver,\nel tiempo esta cerca\nPara danzar una vez más\nSi va a llover\nAbre hoy, abre hoy\nAbre hoy, los cielos\nHoy te doy, hoy te doy\nHoy te doy, mi ser"
  },
  {
    "titulo": "entrelazados 1",
    "tonalidad": "C",
    "texto": "Abrazados, por tu gracia y tu amor\nPerdonados, por tu obra en la cruz\nSomos libres, ya no hay condenación\nTransformados,\nd por tu infinito amor\nY no podemos escapar de ti\nSi mi corazón está\nEntrelazado a tu corazón Señor\nEn ti encuentro amor\nEn ti encuentro paz\nEn ti encuentro todo lo que\nd el mundo no me puede dar\nEn ti encuentro todo"
  },
  {
    "titulo": "entrelazados",
    "tonalidad": "C",
    "texto": "Abrazados,\npor tu gracia y tu amor\nPerdonados,\npor tu obra en la cruz\nSomos libres, ya no hay condenación\nTransformados,\nd por tu infinito amor\nY no podemos escapar de ti\nSi mi corazón está\nEntrelazado a tu corazón Señor\nEn ti encuentro amor\nEn ti encuentro paz\nEn ti encuentro todo lo que\nd el mundo no me puede dar\nEn ti encuentro todo"
  },
  {
    "titulo": "eres libre",
    "tonalidad": "C",
    "texto": "Abandona la tumba\nY la oscuridad\nDa un paso adelante\nNo tengas temor\nCorre a lugares abiertos\nGracia te espera\nDanza ahora eres libre\nGracia te espera\nSu Espíritu está aquí\nTú eres libre\nEres libre\nLas sombras atrás\nVen sin temor\nA la abundancia\nDe su amor\nPorque el Señor está aquí\nTú eres libre,\ntú eres libre\nPresenta tus cargas\nTodo tu dolor\nRegresa al comienzo\nA la comunión\nEn el Nombre de Jesús\nLas cadenas caerán\nEn el Nombre de Jesús\nVidas se completarán\nDanza ahora eres libre\nGracia te espera"
  },
  {
    "titulo": "esa es la razón 1",
    "tonalidad": "C",
    "texto": "Algunos dirán que es locura\nMi forma de a Dios exaltar\nJesús me hizo nueva criatura\nSu amor tengo que declarar\nNo puedo quedarme en silencio\nPues su provisión Él me da\nPor tantos milagros que ha hecho en mi vida\nA todos quiero anunciar\nY te diré por qué adoro con tanta pasión\nTengo razón para alabar\nA Dios con todo lo que soy\nYo tengo una gran razón\nMi gozo es inexplicable\nMe abraza la paz del Señor\nMi Cristo me cubre con sus bendiciones\nA Él sea todo el honor\nDe aplaudir y danzar y gritar mi amor\nPara Cristo Jesús, el que me salvó\nLibre soy y en su luz caminando estoy\nEsa es la razón\nEsa es la razón\nMira lo que ha hecho Dios\nMi vida Él cambió"
  },
  {
    "titulo": "esa es la razón",
    "tonalidad": "C",
    "texto": "Algunos dirán que es locura\nMi forma de a Dios exaltar\nJesús me hizo nueva criatura\nSu amor tengo que declarar\nNo puedo quedarme en silencio\nPues su provisión Él me da\nPor tantos milagros que ha hecho en mi vida\nA todos quiero anunciar\nY te diré por qué adoro con tanta pasión\nTengo razón para alabar\nA Dios con todo lo que soy\nYo tengo una gran razón\nMi gozo es inexplicable\nMe abraza la paz del Señor\nMi Cristo me cubre con sus bendiciones\nA Él sea todo el honor\nDe aplaudir y danzar y gritar mi amor\nPara Cristo Jesús, el que me salvó\nLibre soy y en su luz caminando estoy\nEsa es la razón\nEsa es la razón\nMira lo que ha hecho Dios\nMira lo que ha hecho Dios\nMi vida Él cambió"
  },
  {
    "titulo": "fiesta en el desierto",
    "tonalidad": "C",
    "texto": "En Santiago uno,\nverso dos\nEstá escrito que tenga gozo\nCuando pase por\ndiversas pruebas\nPorque de allí\nsaldré victorioso\nMi lamento,\ncambiaste por danza\nYa no hay tristeza, solo alabanza\nMi lamento, cambiaste por danza\nYa no hay tristeza\nYo danzo, danzo, danzo, danzo\nEn el proceso\nY grito, grito, grito, grito, grito\nNo moriré\nDoy vueltas, vueltas, vueltas\nNo me avergü ?enzo\nHay fiesta, fiesta, fiesta, fiesta\nFiesta en el desierto\nAunque venga la enfermedad\nMientras viva,\nTe alabaré\nAunque mis labios quieran callar\nMientras viva,\nTe alabaré\nAunque el desierto me quiera secar\nMientras viva,\nTe alabaré\nAunque la higuera no florezca\nMientras viva, Te alabaré\nDoy vueltas, vueltas, vueltas\nNo me avergü ?enzo\nHay fiesta, fiesta, fiesta, fiesta\nFiesta en el desierto"
  },
  {
    "titulo": "gozo(aunque lo llamen locura)",
    "tonalidad": "C",
    "texto": "Tengo gozo en el día,\ngozo en la noche\nSigo danzando,\ntoda la vida\nNo importa lo qué venga, me gozaré\n¿ ?Por qué no cantar en medio de pruebas y darte mi corazón?\n¿ ?Por qué no adorar\ncon todas mis fuerzas si he visto Tu gran amor?\nPerdonado soy,\nya no hay temor\nno me avergonzaré\nAunque lo llamen locura, en Tu amor yo soy libre\nNada me va a detener\nPerdonado soy,\nya no hay temor\nno me avergonzaré\nTengo gozo en el día,\ngozo en la noche\nSigo danzando,\ntoda la vida\nNo importa lo qué venga, me gozaré\nLibre yo soy,\nen Tu presencia\nanzo hasta el amanecer\nFuerte yo soy,\ncuando Te alabo\nllenas todo mi ser\nPerdonado soy,\nya no hay temor\nno me avergonzaré\nAunque lo llamen locura, en Tu amor yo soy libre\nNada me va a detener\nYo tengo gozo,\ngozo en mi corazón\nGozo, gozo en mi corazón\nAleluya\nTengo gozo en el día,\ngozo en la noche\nSigo danzando,\ntoda la vida\nNo importa lo qué venga, me gozaré\nTengo gozo en la calma, gozo en tormentas\nSigo danzando con Tu alegría\nTengo gozo en la calma, gozo en tormentas\nYo tengo gozo,\ngozo en mi corazón\nGozo, gozo en mi corazón\nAleluya"
  },
  {
    "titulo": "gozo",
    "tonalidad": "C",
    "texto": "La mesa está preparada aquí\nEl cielo y la tierra lo\npueden sentir\nHay alegría en\nd la casa del Padre\nNuestro pasado no tiene lugar\nNos redimió paratestificar\nQue hay alegría en la casa del Padre\nCambió mi tristeza por alegría\nYa amaneció, es un nuevo día\nQue el mundo conozca\nQue en tu presencia hay\ngozo, gozo\nCon brazos abiertos, recibe a sus hijos\nEspera por ti, espera por ti\nAsí como cuida de los más pequeños\nÉl cuida de ti, él cuida de ti\nÉl cuida de sus hijos\nCuida de sus hijos\nÉl cuida, él cuida de ti\nÉl cuida, él cuida de ti"
  },
  {
    "titulo": "gracia sublime",
    "tonalidad": "C",
    "texto": "¿ ?Quién rompe el poder\nDel pecado?\nSu amor es fuerte\ny poderoso\nEl Rey de gloria\nEl Rey de majestad\nConmueve el mundo\nCon su estruendo\nY nos asombra\nCon maravillas\nEl Rey de gloria\nEl Rey de majestad\nGracia sublime es\nPerfecto es su amor\nTomaste mi lugar\nCargaste tú mi cruz\nTu vida diste ahí\nY ahora libre soy\nJesús,\nte adoro por lo que hiciste en mi\nPusiste en orden\nTodo el caos\nNos adoptaste\nComo tus hijos\nEl Rey de gloria\nEl Rey de majestad\nEl que gobierna\nCon su justicia\nY resplandece\nCon su belleza\nEl Rey de gloria\nEl Rey de majestad\nDigno es el cordero de dios\nDigno es el rey que  la muerte venció\n¡ ?Digno, digno!\nComo tus hijos\nEl Rey de gloria\nEl Rey de majestad"
  },
  {
    "titulo": "hay  libertad",
    "tonalidad": "C",
    "texto": "Hoy puedo danzar con libertad\nPorque soy su hijo\nHoy puedo danzar con libertad\nPorque soy amado\nPodemos sentir tu gozo\nPodemos sentir tu río\nHay sanidad en las aguas\nQueremos danzar\nHay libertad en la casa de Dios\nHay libertad en la casa de Dios\nHay libertad\nHay libertad\nPuedo danzar en la casa de Dios\nPuedo danzar en la casa de Dios\nPuedo danzar\nY disfrutar\nQue somos libres\nSomos libres\nPor tu sangre\nLibre soy"
  },
  {
    "titulo": "hay jubilo y danza",
    "tonalidad": "C",
    "texto": "Este es el sonido de fiesta\nNo hay más lamento y tristeza\nDe muerte a vida\nAlumbras mis días\nEs tiempo de celebrar\nTus hijos regresan a casa\nSe escribe una historia de gracia\nNo somos esclavos\nMás hijos amados\nEs tiempo de celebrar\nHay júbilo y danza\nHay libertad en tu casa\nCelebración y alegría\nPues hoy es un nuevo día\nHay júbilo\nVen, ven, ven\nAún hay lugar\nVen, ven, ven\nDéjate amar\nVen, ven, ven\nEste es tu hogar\nEs tiempo de celebrar\nHay júbilo\nHay júbilo"
  },
  {
    "titulo": "he decidido seguir a Cristo",
    "tonalidad": "C",
    "texto": "He decidido seguir a Cristo\nNo vuelvo atrás, no vuelvo atrás\nSi otros vuelven, yo sigo a Cristo\nNo vuelvo atrás, no vuelvo atrás\nLa cruz delante y el mundo atrás\nNo vuelvo atrás, no vuelvo atrás"
  },
  {
    "titulo": "he decidido",
    "tonalidad": "C",
    "texto": "He decidido seguir a Cristo\nNo vuelvo atrás,\nno vuelvo atrás\nLa vida antigua\nya he dejado\nNo vuelvo atrás,\nno vuelvo atrás\nEl Rey de gloria me ha transformado\nNo vuelvo atrás,\nno vuelvo atrás"
  },
  {
    "titulo": "hosanna",
    "tonalidad": "C",
    "texto": "Levantamos un clamor\nPor sanidad y redención\nMuéstranos lo que tú ves\nLos secretos de tu corazón\nUn pueblo unido pide hoy\nTu libertad y salvación\nÁrmanos con tu valor\nLo que deseamos es revolución\nQue el cielo se parta en dos Inúndanos\nEn el desierto broten ríos\nVida sopla hoy\nHosanna al rey de salvación\nHosanna al Dios Altísimo\nHosanna\nJesucristo, Jesucristo es rey\nHosanna\nHosanna al rey\nHosanna\nJesucristo, Jesucristo es rey"
  },
  {
    "titulo": "libre soy",
    "tonalidad": "C",
    "texto": "Salvo soy\nMi alegría está en tu amor\nHoy te canto porque tu\nMe hiciste libre en una cruz\nTe exaltare\nDía y noche adorare\nPorque libre soy en ti\nEres todo mi vivir\nLas cadenas fueron rotas\nEn su nombre yo he vencido\n¡ ?Libre soy, libre soy!\nMe hiciste libre y hoy puedo danzar\nMe hiciste libre por tu gran amor\nMe hiciste libre y hoy puedo gritar que\nd¡ ?Libre soy!\n¡ ?Libre soy!"
  },
  {
    "titulo": "llueve",
    "tonalidad": "C",
    "texto": "El cielo hoy, parece oscuro\nLos vientos hoy van a cambiar\nBajo mis pies la tierra espera\nEl tiempo de tu lluvia, oh Dios\nHoy va a llover\nEs agua viva que deseamos\nVen y llénanos con fuego SantO\nLlueve\ntodas las naciones cantan\nLlueve\npuedes escuchar la tierra\nLLUEVE\nestoy sediento pero canto Llueve\nllueve hoy\nUna vez mas mi alma espera\nPoder en ti soñar otra vez\nSi puedo ver el tiempo esta cerca\nPara danzar una vez más\nSi va a llover\nAbre hoy\nLOs cielos\nHOy te doy\nmi ser"
  },
  {
    "titulo": "lo que veo",
    "tonalidad": "C",
    "texto": "Puedes ver lo que veo\nVeo rayos, oigo truenos\nAlgo aquí se está moviendo\nMuertos cobran vida otra vez\nCreo que hoy vamos a ver otra resurrección\nVeo señales y prodigios\nPuedo ver colores vivos\nDespiértate\nTú que duermes\nJesús vive\nY con Él vivimos\nAleluya Él ha ganado\nY la muerte ha derrotado\nParaíso\nEstá abierto\nJesús vive\nY con Él vivimos\nSi ves lo que veo\nLa tumba vacía\nSabemos lo mismo\nQue todo posible es\nPuedes ver lo que veo\nPuedes ver lo que veo\nVeo señales y prodigios\nPuedes ver lo que veo\nVeo rayos, oigo truenos\nPuedes ver lo que veo\nAlgo aquí se está moviendo"
  },
  {
    "titulo": "los muros caeran",
    "tonalidad": "C",
    "texto": "Cuando le canto\nLa tierra se estremece\nLos muros\nCaerán\nCuando le adoro\nSe rompen las cadenas\nLos muros\nCaerán\nLos muros caerán\nLos muros caerán\nAl sonar mi cántico\nCaerán\nLos muros caerán\nLos muros caerán\nCon gritos de júbilo\nCaerán\nCuando yo danzo\nAumenta Dios mis fuerzas\nLos muros\nCaerán\nCuando yo grito\nMis enemigos huyen\nLos muros\nCaerán\nLos muros caerán\nLos muros caerán\nAl sonar mi cántico\nCaerán\nLos muros caerán\nLos muros caerán\nCon gritos de júbilo\nCaerán\nHoy vamos a declararlo\nCaen los muros\nSaltando, saltando\nLos muros caerán\nGritando, gritando\nLos muros caerán\nLos muros caerán\nLos muros caerán\nAl sonar mi cántico\nCaerán\nLos muros caerán\nLos muros caerán\nCon gritos de júbilo\nCaerán\nEres mi fortaleza, mi sustento"
  },
  {
    "titulo": "me salvaste",
    "tonalidad": "C",
    "texto": "Difícil es hallar un amor así\nQue nunca se rinde\nque siempre persiste en mí\nTenía dudas pero ahora veo\nTe amaré mientras respire\nY ahora estoy tan enamorado\nQue ya no recuerdo mi pasado\nTú me has cautivado\nMe has salvado\nMe salvaste\nAhora nunca dejaré tu amor"
  },
  {
    "titulo": "mi gozo",
    "tonalidad": "C",
    "texto": "Quien podrá separarme de ti Dios\nSi aún cuando te fallo Aquí estás\nTu amor sobre pasa barreras\nQue aún perdido Me dices tu hijo soy\nNi lo alto ni lo profundo\nd me pueden alejar de ti\nNinguna cosa en el mundo\nd me puede separar de ti\nMejor es un día en tu casa\nQue mil años lejos de ti Dios\ntú eres mi gozo\nen ti todo es nuevo\nBorras mi pasado\nYa no hay tristeza, tú eres mi gozo\nDios, tú eres mi gozo Dios\nQuien podrá separarme de ti Dios\nSi aún cuando te fallo Aquí estás\nLevanta tus manos, mueve tus pies\nDa vueltas y vueltas Grita amén\nGrita amén"
  },
  {
    "titulo": "no hay de que temer",
    "tonalidad": "C",
    "texto": "Poderosa gracia\nque todo lo perdona\nSi a tus pies\nhoy postro mi realidad\nY tu amor me abraza,\ntus brazos me envuelven\nMi ayuda\nen tiempos de soledad\nMe das la fuerza y valentía para avanzar\nY elevo cantos solo a aquel que vida da\nNo hay de qué temer,\nd hoy camino en tu verdad\nEn ti estoy anclado,\nno importa lo que vendrá\nNo hay de qué temer\nsi a mi lado tú estás\nEres mi fortaleza,\nmi sustento\nEn la oscuridad\nEn ti confiaré\nTengo pruebas\nDe que tú eres fiel\nMis gigantes\nYo los podré vencer\nDe tu mano Dios\nno hay de que temer"
  },
  {
    "titulo": "no puedo callar ",
    "tonalidad": "C",
    "texto": "De las cenizas me has levantado\nHe vuelto a nacer\nTu gracia inundó\nMi corazón ha vuelto a latir\nMi llanto en gozo\nCambiaste Jesús\nBorraste el pasado\nHoy vivo en la Luz\nDanzamos en tu libertad\nTu vida corre en mi ser\nCantamos por tu gloria, oh Dios\nY el gozo de tu salvación\nNo puedo callar\nOh oh oh\nSobre la roca estoy\nMis ojos puestos solo en Jesús\nAnte la tempestad\nMi ancla firme está en ti\nMi llanto en gozo\nCambiaste Jesús\nBorraste el pasado\nHoy vivo en la Luz"
  },
  {
    "titulo": "por siempre cantare",
    "tonalidad": "C",
    "texto": "Traigo mi alabanza\nEs más que palabras\nEsto no es una actuación\nNo es por emociones\nPor lo que yo canto\nSolo tú eres la razón\nPor siempre cantaré\nY con todo gritaré\nSolo a ti Jesús mi Rey\nNo puedo imaginar\nCantar solo por cantar\nLo que quiero es adorar\nMi atención entera\nEs lo que deseas\nTú no buscas perfección\nUna canción no es suficiente\nToda mi vida es lo que quieres\nQuiero adorarte para siempre\nMi alabanza\nTú mereces"
  },
  {
    "titulo": "por siempre te alabare",
    "tonalidad": "C",
    "texto": "Eres Dios\nTe levantamos hoy\nCantaremos, alabaremos\nY jamás nada nos detendrá\nEres digno de toda gloria\nOh, no hay como Tú, Dios\nReinas por siempre\nSobre todo, Señor\nNadie como Tú\nNadie como Tú\nA Ti, por siempre te alabaré\nDía y noche gloria yo te daré\nPor siempre te alabaré\nAmor sin fin\nLuz antes que el Sol\nTu gloria es eterna\nSin parar, no terminara\nLa creación hoy te canta\nTe levantamos\nTe damos nuestro amor\nPor todo lo que haces, Dios\nLa gloria te daré\nVenció, Cristo venció\nVenció, al diablo en la cruz\nvencio, a toda potestad\nÉl es Jesús hijo de Dios y en él\nnadie se puede perder\nÉl dijo que él es la luz,\nes el camino, la vida y la verdad"
  },
  {
    "titulo": "promesas",
    "tonalidad": "C",
    "texto": "Dios de Abraham\nEres Dios que cumplirá\nCada paso hasta el final\nUna y otra vez\nTe has mostrado fiel\nY lo volverás hacer\nA pesar de la fuerte tempestad firme estaré\nY aprenderá este corazón a confiar en el\nGrande es tu fidelidad\nHacia mí\nDel amanecer\nAl anochecer yo te alabaré\nGrande es tu fidelidad\nhacia mí\nEl mundo pasará\nPero tu palabra permanecerá\nY tu historia\nTestificará que eres la verdad\nYo confiaré en Cristo\nAnclado estoy en él\nMi esperanza firme\nNunca me fallará\nVEN Prueba y ve cuan bueno\nes nuestro dios\nTu amor me persigue\nd no se cansa de esperar\nMe abraza y me levanta\ncuando ya no puedo más\nEs tu gracia eterna que\nme hace descansar\nviviré confiado si a mi lado Tú estás"
  },
  {
    "titulo": "quiero amarte cristo",
    "tonalidad": "C",
    "texto": "En tus ojos Hay fuego de amor por mí\nNo puedo resistirme más\nMi vida encontró su lugar\nMis ojos Están mirando tu rostro\nPor siempre Quiero amarte Cristo\nQuiero amarte Cristo\n///por toda la eternidad///\nvoy amarte hasta que tu vengas"
  },
  {
    "titulo": "remolineando",
    "tonalidad": "C",
    "texto": "Hay muchas formas de alabar tu Nombre\nY de exaltarte, oh Jehová\nHay muchas formas de magnificarte\nPero ahora lo haré así\nRemolineando, remolineando celebraré a Jehová\nlo haré así por causa de Jehová\nSacó mi vida del anonimato\nMe dio corona y vestido real\nAsí es Jehová que exalta al pequeño\nPor causa de Él, yo me haré mas vil\nNo han prevalecido\nYa ha caído el enemigo\nPorque el infierno ha sido vencido"
  },
  {
    "titulo": "sea la luz 1",
    "tonalidad": "C",
    "texto": "Cristo\nEres la luz del mundo\nEres el sol de justicia\nQue nunca deja de brillar\nCristo\nTu luz no avergü ?enza\nTu luz nunca condena\nSolo muestra tu gloria\nEsta generación se expone a tu luz\nY cada nación responde a tu voz\nSea la luz en este lugar\nSea la luz y todo se ordena\nSea la luz y hágase tu voluntad\nJesucristo\nluz del mundo\nsol de justicia\nbrilla en mi"
  },
  {
    "titulo": "sea la luz",
    "tonalidad": "C",
    "texto": "Cristo\nEres la luz del mundo\nEres el sol de justicia\nQue nunca deja de brillar\nCristo\nTu luz no avergü ?enza\nTu luz nunca condena\nSolo muestra tu gloria\nEsta generación se expone a tu luz\nY cada nación responde a tu voz\nSea la luz en este lugar\nSea la luz y todo se ordena\nSea la luz y hágase tu voluntad\nJesuscristo\nluz del mundo\nsol de justicia\nbrilla en mi"
  },
  {
    "titulo": "siempre a tiempo",
    "tonalidad": "C",
    "texto": "Yo recuerdo como llegaste\nEn medio de la oscuridad\nYo recuerdo que me abrazaste\nY me viniste a rescatar\nDe yo saber\nLo que hoy sé\nQuieto estaría\nSabiendo que eres fiel\nCristo\nAl pasar por las aguas\nTú nunca me soltaste\nSiempre a tiempo estás\nCristo\nAl pasar por el fuego\nTú nunca me dejaste\nSiempre a tiempo estás\nSiempre a tiempo\nSiempre a tiempo estás\nYo recuerdo que me cargaste\nCuando no pude caminar\nYo recuerdo que me amaste\nCuando no me pude amar\nNi una sola vez\nNi un solo minuto\nNunca me dejaste\nNi por un segundo\nNo hay un solo día\nQue Tú llegaste tarde\nte adorare"
  },
  {
    "titulo": "soy perdonado",
    "tonalidad": "C",
    "texto": "Tu amor es suficiente\nDiste todo, todo diste\ncon tus manos, me formaste\nmis pecados perdonaste\nSi caigo, yo caigo a tus pies\ny me dices\nSoy perdonado,\nhoy tengo otra oportunidad,\nno hay condenación\ntu gracia cubrio y borro mi maldad\nno hay nada como tu amor\ncomo tu amor por mi\nCon tu gracia,\nDulce gracia,\nnos acercas\nnos aceptas\nTu nos buscas\nnos encuentras\ny diriges\nnuestras sendas"
  },
  {
    "titulo": "te doy gloria",
    "tonalidad": "C",
    "texto": "Cuan hermoso eres Jesús\nSon tus palabras, es tu amor\nCuan glorioso eres Jesús\nEs tu poder, fue tu cruz\nLa que me salvó, me rescató\nUn momento ahí nos dió libertad\nTe doy gloria, gloria\nTe doy gloria, gloria\nA ti Jesús\nLa que me salvó, me rescató\nUn momento ahí nos dió libertad\nTe adoramos hoy\nAleluya, aleluya\nTe adoramos hoy\nEres señor\nEres fiel!\nSeñor eres fiel\ny tu misericordia eterna\nGente de toda lengua y nación\nDe generación a generación\nEres fiel, siempre fiel\nSiempre fiel, eres fiel\nCon una corona de espinos\nTe hiciste rey por siempre"
  },
  {
    "titulo": "toda la noche sin parar",
    "tonalidad": "C",
    "texto": "Toda la noche sin parar\nCantando alabanzas al señor\nDiciendo de su gloria y majestad\nd¡ ?Él es el rey!\nEl señor es mi rey, mi todo\nEl señor es mi luz, mi rey\nEl que me hace vibrar de gozo\nEl que guía mis pasos\nEl que extiende sus brazos\nEl creador de los cielos"
  },
  {
    "titulo": "toda lengua y toda nacion",
    "tonalidad": "C",
    "texto": "Hasta que Él venga sonará\nLa melodía del\nd clamor de tu iglesia\nJesús, regresa\nHasta que Él venga subirá\nLa adoración de los\nque anhelan tu belleza\nY mientras te esperamos\nEl fuego no se apagará\nÁbranse las puertas\nEl Rey de gloria viene ya\nY todo ojo lo verá\nToda lengua y toda nación\nAlabe tu nombre\nOh-oh\nSanto y digno es el Cordero\nQue murió Y resucitó\nGENERACION A GENERACION"
  },
  {
    "titulo": "todo lo haces bien",
    "tonalidad": "C",
    "texto": "Cuando estoy en la tormenta\nMi corazón no temerá\nCuando estoy desesperado\nTu mano no me soltará\nCuando me encuentro sin aliento\nYo sé que todo, siempre, Tú lo haces bien\nEl mar abrirás, Tu mano lo hará\nTu amor, todo lo vencerá\nYo sé que todo, siempre, Tú lo haces bien\nAl caminar por esos valles\nTú vas conmigo, Tú eres fiel\nPorque yo sé, Tú no me dejas\nTú me rodeas, no me temeré\nCuando me encuentro sin aliento\nYo sé que todo, siempre, Tú lo haces bien\nEl mar abrirás, Tu mano lo hará\nTu amor, todo lo vencerá\nYo sé que todo, siempre, Tú lo haces bien\nEn la oscuridad, a mi lado vas\nSiempre permaneces\nEn cada temor, de Tu mano voy\nSiempre me sostienes\nEl mar abrirás, Tu mano lo hará\nTu amor, todo lo vencerá\nYo sé que todo, siempre, Tú lo haces bien"
  },
  {
    "titulo": "tu hijo soy",
    "tonalidad": "C",
    "texto": "Llamado, escogido por Ti\nMarcado, yo vivo para Ti\nY aunque Te fallé mil veces\nTu amor nunca fallo\nY aunque corra muchas veces\nTú me llamas y me dices\nQue Tu hijo soy\nVuelvo a casa, a mi Casa\nd casa de Mi Padre\nYa no hay tristeza\nYa no hay vergü ?enza\nTodo lo haces nuevo\nDios te llama y te dice\nQue Tu hijo soy"
  },
  {
    "titulo": "vamos a cantar",
    "tonalidad": "C",
    "texto": "Vamos a cantar\nCon la música del cielo vamos a cantar\nAlegres porque escuchas cuando\nCantamos para exaltar tu nombre\nAmamos todo de ti\nCielo y tierra te adoran\nLos reinos se rinden\nHijo de Dios, Tú eres por quien\nTú eres por quien\nVivimos hoy\nTú eres quien nos liberta\nTú eres la luz que guía\nComo un fuego ardiente\nHijo de Dios, Tú eres por quien\nTú eres por quien\nVivimos hoy"
  },
  {
    "titulo": "ven toma tu lugar",
    "tonalidad": "C",
    "texto": "Te preparamos un lugar\nPara que vengas a reinar\nTe preparamos un lugar\nPara que puedas disfrutar\nSe apagan las luces\nQue están sobre el hombre\nSolo tú mereces brillar\nNo hay nadie más\nImportante que Jesús\nVen y toma tu lugar\nVen y toma tu lugar\nseñor jesus\nVen y toma tu lugar\nVen y toma tu lugar\nd\nPorque tú eres rey\nPor siempre\nNo dejaremos de cantar\nNo dejaremos de adorar\nHasta que tomes tu lugar\nSeñor Jesús\nHasta que tomes tu lugar\nEn esta ciudad"
  },
  {
    "titulo": "vive",
    "tonalidad": "C",
    "texto": "Vive\nÉl vive,\npor siempre reinará\nVive,\nÉl vive mi Cristo,\nmi Cristo vivo está\nOh, oh, Aleluya\nOh, oh, Aleluya\nMuerte dónde estás\nDonde tu aguijón\nCristo el Vencedor\nEl té derrotó\nEl resucitó\nBrilla como el Sol\nConsumió el temor\nMe hizo vencedor, más que vencedor\nJesús sea exaltado\nÉl ha resucitado\nVive, Él vive, por siempre reinará\nVive, Él vive, mi Cristo,\nmi Cristo vivo está\nEl mismo poder es\nEl que en mí vive hoy"
  },
  {
    "titulo": "´por siempre cantare",
    "tonalidad": "C",
    "texto": "TRAIGO MI ALABANZA\nES MÁS QUE PALABRAS\nESTO NO ES UNA ACTUACIÓN\nNO ES POR EMOCIONES\nPOR LO QUE YO CANTO\nSOLO TÚ ERES LA RAZÓN\nPOR SIEMPRE CANTARÉ\nY CON TODO GRITARÉ\nSOLO A TI JESÚS MI REY\nNo puedo imaginar\nCantar solo por cantar\nLo que quiero es adorar\nMi atención entera\nEs lo que deseas\nTú no buscas perfección\nUna canción no es suficiente\nToda mi vida es lo que quieres\nQuiero adorarte para siempre\nMi alabanza Tú mereces"
  },
  {
    "titulo": "Ábrenos los cielos",
    "tonalidad": "C",
    "texto": "NOS CONGREGAMOS HOY\nCON ANTICIPACIÓN\nCLAMÁNDOTE A TI\nDESEAMOS PRESENCIAR\nTU GLORIA Y MAJESTAD\nREVELADA  AQUÍ\nPOR TI ESTAMOS AQUÍ\nPOR TI ESTAMOS CANTANDO\nÁBRENOS LOS CIELOS\nQUEREMOS VERTE\nABRE LAS COMPUERTAS\nEL RÍO GLORIoSO DE TU CORAZÓN\nLLENANDO NUESTRA ADORACIÓN\nTU GLORIA PUEDO VER\nHOY HAS RESPLANDECER\nLOS ROSTROS QUE HAY AQUÍ\nDESCIENDE A ESTE LUGAR\nY MUESTRA TU VERDAD\nMIRAMOS HACIA TI\nMUESTRA, MUESTRa TU GLORIA\nMUESTRA, MUESTRA TU FUERZA\nMUESTRA, MUESTRA TU GLORIA DIOS"
  }
];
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
