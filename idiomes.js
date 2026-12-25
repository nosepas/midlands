// Traduccions: català (clau) | castellà | anglès. {} o {0} són els valors que hi posa el joc.
const T=`
Jugador {}|Jugador {}|Player {}
Per sorteig comença: {}. Prem «Mostra les cartes».|Por sorteo empieza: {}. Pulsa «Muestra las cartas».|Drawn at random to start: {}. Press “Show cards”.
O posa abans una segona via: £10 més, un carbó i un barril.|O pon antes una segunda vía: £10 más, un carbón y un barril.|Or first add a second railway: £10 more, one coal and a barrel.
Si vols posar-la com a acció nova, primer tria la carta i paga la primera.|Si quieres ponerla como acción nueva, primero elige la carta y paga la primera.|To place it as a new action, first choose the card and pay for the first one.
La segona via gasta un barril: toca la cervesera d'on el treus.|La segunda vía gasta un barril: toca la cervecería de la que lo sacas.|The second railway uses a barrel: tap the brewery you take it from.
La segona via gasta un barril: toca el de la cervesera marcada en groc.|La segunda vía gasta un barril: toca el de la cervecería marcada en amarillo.|The second railway uses a barrel: tap the one on the brewery marked in yellow.
Fitxa esgotada|Loseta agotada|Tile used up
Fitxes esgotades|Losetas agotadas|Tiles used up
Ara cobres {} cada ronda. Els punts es compten al final de l'era.|Ahora cobras {} cada ronda. Los puntos se cuentan al final de la era.|You now collect {} each round. Points are counted at the end of the era.
Ho ha gastat {}|Lo ha gastado {}|Used by {}
Carta gastada.|Carta gastada.|Card spent.
Tria la carta que gastes.|Elige la carta que gastas.|Choose the card you spend.
Destapa les teves cartes i tria la que gastes.|Destapa tus cartas y elige la que gastas.|Reveal your cards and choose the one you spend.
La partida s'ha acabat.|La partida ha terminado.|The game is over.
L'era s'ha acabat: prem «Puntuar l'era».|La era ha terminado: pulsa «Puntuar la era».|The era is over: press “Score the era”.
A la primera ronda només hi ha una acció. Prem «Acabar torn».|En la primera ronda solo hay una acción. Pulsa «Acabar turno».|There is only one action in the first round. Press “End turn”.
Ja has fet les dues accions. Prem «Acabar torn».|Ya has hecho las dos acciones. Pulsa «Acabar turno».|You have used both actions. Press “End turn”.
Has passat aquesta acció.|Has pasado esta acción.|You passed this action.
No pots explorar si ja tens un comodí.|No puedes explorar si ya tienes un comodín.|You can't scout while you hold a wild card.
Per explorar calen 3 cartes.|Para explorar hacen falta 3 cartas.|You need 3 cards to scout.
Tria les 3 cartes que descartes.|Elige las 3 cartas que descartas.|Choose the 3 cards you discard.
Aquesta carta no serveix aquí. Tria'n una de les marcades.|Esta carta no sirve aquí. Elige una de las marcadas.|That card doesn't work here. Choose one of the highlighted ones.
Has explorat: tens un comodí de ciutat i un d'indústria.|Has explorado: tienes un comodín de ciudad y uno de industria.|You scouted: you now have a wild location and a wild industry.
Tria d'on surt {}: arrossega un cub de les fitxes marcades en groc.|Elige de dónde sale {}: arrastra un cubo de las losetas marcadas en amarillo.|Choose where {} comes from: drag a cube from the tiles marked in yellow.
el carbó|el carbón|the coal
el ferro|el hierro|the iron
només es construeix a l'Era dels Canals|solo se construye en la Era de los Canales|can only be built in the Canal Era
només es construeix a l'Era del Ferrocarril|solo se construye en la Era del Ferrocarril|can only be built in the Rail Era
Primer, {} ha de vendre una fitxa per pagar £{}. Toca una de les marcades en groc.|Primero, {} tiene que vender una loseta para pagar £{}. Toca una de las marcadas en amarillo.|First, {} must sell a tile to pay £{}. Tap one marked in yellow.
Primer paga: arrossega les £{} al costat del teu personatge.|Primero paga: arrastra las £{} al lado de tu personaje.|Pay first: drag the £{} next to your character.
 Arrossega les £{} al costat del teu personatge.| Arrastra las £{} al lado de tu personaje.| Drag the £{} next to your character.
Pagat. Aquesta ronda has gastat £{}.|Pagado. Esta ronda has gastado £{}.|Paid. You have spent £{} this round.
Encara et {}. Si no la vols fer, prem Passar, al costat de les cartes.|Aún te {}. Si no la quieres hacer, pulsa Pasar, junto a las cartas.|You still have {}. If you don't want it, press Pass, next to the cards.
queden 2 accions|quedan 2 acciones|2 actions left
queda 1 acció|queda 1 acción|1 action left
Fi de la ronda {} de {}|Fin de la ronda {} de {}|End of round {} of {}
Fitxes|Losetas|Tiles
Extra|Extra|Bonus
S'ha acabat l'Era dels Canals|Ha terminado la Era de los Canales|The Canal Era is over
S'ha acabat la partida|Ha terminado la partida|The game is over
: prem «Puntuar l'era».|: pulsa «Puntuar la era».|: press “Score the era”.
comences tu|empiezas tú|you start
és el teu torn|es tu turno|it's your turn
{} no pot pagar £{}: perd {} {}. |{} no puede pagar £{}: pierde {} {}. |{} can't pay £{}: loses {} {}. 
punt|punto|point
punts|puntos|points
{} ha de pagar £{}: tria quina fitxa seva ven per la meitat del cost.|{} tiene que pagar £{}: elige qué loseta suya vende por la mitad del coste.|{} must pay £{}: choose which of your tiles to sell for half its cost.
{} ven la fitxa de {} per £{}. |{} vende la loseta de {} por £{}. |{} sells the tile in {} for £{}. 
Tria una fitxa {} de les marcades en groc.|Elige una loseta {} de las marcadas en amarillo.|Choose one of {}'s tiles marked in yellow.
la cervesera rural|la cervecería artesanal|the farm brewery
No pots demanar més préstecs: els ingressos baixarien de −10.|No puedes pedir más préstamos: los ingresos bajarían de −10.|You can't take another loan: your income would drop below −10.
Préstec de £30. Els teus ingressos passen a {} per ronda.|Préstamo de £30. Tus ingresos pasan a {} por ronda.|£30 loan. Your income is now {} per round.
La partida s'ha acabat. Per tornar a jugar: Opcions, Partida nova.|La partida ha terminado. Para volver a jugar: Opciones, Partida nueva.|The game is over. To play again: Options, New game.
Guanya {}!|¡Gana {}!|{} wins!
Empat!|¡Empate!|It's a tie!
Comença l'Era del Ferrocarril: es retiren els canals i les fitxes de nivell I.|Empieza la Era del Ferrocarril: se retiran los canales y las losetas de nivel I.|The Rail Era begins: canals and level I tiles are removed.
Falta carbó: cal un camí d'enllaços fins a una mina amb carbó o fins a un mercat (Shrewsbury, Oxford, Gloucester, Warrington o Nottingham).|Falta carbón: hace falta un camino de enlaces hasta una mina con carbón o hasta un mercado (Shrewsbury, Oxford, Gloucester, Warrington o Nottingham).|No coal: you need a chain of links to a mine with coal or to a market (Shrewsbury, Oxford, Gloucester, Warrington or Nottingham).
via|vía|railway
canal|canal|canal
Via|Vía|Railway
Canal|Canal|Canal
{} entre {} i {}.|{} entre {} y {}.|{} between {} and {}.
Aquí ja hi ha un enllaç.|Aquí ya hay un enlace.|There is already a link here.
Aquí no hi pots posar cap {}: ha de tocar la teva xarxa.|Aquí no puedes poner {}: tiene que tocar tu red.|You can't place a {} here: it must touch your network.
Ja no et queden enllaços.|Ya no te quedan enlaces.|You have no links left.
Segona via: £10 i un barril|Segunda vía: £10 y un barril|Second railway: £10 and a barrel
Acció nova: £5 i una carta|Acción nueva: £5 y una carta|New action: £5 and a card
Com la vols posar?|¿Cómo la quieres poner?|How do you want to place it?
Per a la segona via cal un barril d'una cervesera teva, o d'una d'un altre jugador que hi estigui connectada.|Para la segunda vía hace falta un barril de una cervecería tuya, o de otra de un oponente que esté conectada.|The second railway needs a barrel from your own brewery, or from an opponent's connected brewery.
Tria d'on surt el barril.|Elige de dónde sale el barril.|Choose where the barrel comes from.
No tens prou diners: costa £{} i tens £{}.|No tienes bastante dinero: cuesta £{} y tienes £{}.|Not enough money: it costs £{} and you have £{}.
En aquesta casella no hi va {}.|En esta casilla no va {}.|This space doesn't take: {}.
No et queden fitxes.|No te quedan losetas.|You have no tiles left.
Aquesta fitxa {}.|Esta loseta {}.|This tile {}.
Aquí ja hi tens una fitxa. Només la pots canviar per una de la mateixa indústria i de nivell més alt.|Aquí ya tienes una loseta. Solo la puedes cambiar por una de la misma industria y de nivel más alto.|You already have a tile here. You can only replace it with a higher level of the same industry.
Casella ocupada. Una fitxa d'un altre jugador només es pot substituir si és una mina o una fosa i no queda cap cub d'aquell recurs al tauler.|Casilla ocupada. Una loseta de otro jugador solo se puede sustituir si es una mina o una fundición y no queda ningún cubo de ese recurso en el tablero.|Space taken. An opponent's tile can only be replaced if it is a coal mine or ironworks and no cubes of that resource are left on the board.
A {} primer s'ha d'omplir la casella que només és de {}.|En {} primero hay que llenar la casilla que solo es de {}.|In {}, the space that only takes {} must be filled first.
La carta que has triat no serveix per construir {} a {}.|La carta que has elegido no sirve para construir {} en {}.|The card you chose can't be used to build {} in {}.
Cap de les teves cartes no serveix per construir {} a {}.|Ninguna de tus cartas sirve para construir {} en {}.|None of your cards lets you build {} in {}.
A l'Era dels Canals només pots tenir una fitxa a cada ciutat.|En la Era de los Canales solo puedes tener una loseta en cada ciudad.|In the Canal Era you can only have one tile per town.
Ja no pots construir en aquest torn.|Ya no puedes construir en este turno.|You can't build any more this turn.
 La pots desenvolupar.| La puedes desarrollar.| You can develop it.
Ara no la pots construir enlloc. |Ahora no la puedes construir en ningún sitio. |You can't build it anywhere right now. 
Cap de les teves cartes no serveix per a {}.|Ninguna de tus cartas sirve para {}.|None of your cards works for {}.
Fitxa construïda: {} {}, per £{}{}.|Loseta construida: {} {}, por £{}{}.|Tile built: {} {}, for £{}{}.
 més £{} de recursos| más £{} de recursos| plus £{} for resources
 Cobres £{} pels cubs venuts.| Cobras £{} por los cubos vendidos.| You receive £{} for the cubes sold.
Aquesta ceràmica no es pot desenvolupar.|Esta alfarería no se puede desarrollar.|This pottery can't be developed.
Fitxa desenvolupada gratis: {} {}.|Loseta desarrollada gratis: {} {}.|Tile developed for free: {} {}.
No tens prou diners per al ferro.|No tienes bastante dinero para el hierro.|Not enough money for the iron.
Fitxa desenvolupada: {} {}. Gastes 1 de ferro.{}{}|Loseta desarrollada: {} {}. Gastas 1 de hierro.{}{}|Tile developed: {} {}. You use 1 iron.{}{}
 En pots desenvolupar una altra amb la mateixa carta.| Puedes desarrollar otra con la misma carta.| You can develop another with the same card.
Aquesta fitxa ja està girada.|Esta loseta ya está girada.|This tile is already flipped.
Arrossega un barril fins a la fitxa que vulguis vendre.|Arrastra un barril hasta la loseta que quieras vender.|Drag a barrel onto the tile you want to sell.
{} de {}: es gasta sol quan algú en necessita.|{} de {}: se gasta solo cuando alguien lo necesita.|{} {}: used automatically when someone needs it.
carbó|carbón|coal
ferro|hierro|iron
Aquesta fitxa ja està venuda.|Esta loseta ya está vendida.|This tile is already sold.
Aquesta fitxa és {}.|Esta loseta es {}.|This tile belongs to {}.
Per vendre-la {}: arrossega'n un fins a la fitxa.|Para venderla {}: arrastra uno hasta la loseta.|To sell it {}: drag one onto the tile.
calen {} barrils|hacen falta {} barriles|you need {} barrels
cal un barril|hace falta un barril|you need one barrel
Cap mercat connectat no compra {}.|Ningún mercado conectado compra {}.|No connected market buys this: {}.
Deixa el barril a sobre d'una fitxa per vendre-la.|Deja el barril encima de una loseta para venderla.|Drop the barrel on a tile to sell it.
Aquesta fitxa no es ven.|Esta loseta no se vende.|This tile can't be sold.
Només pots vendre fitxes teves.|Solo puedes vender losetas tuyas.|You can only sell your own tiles.
Aquesta fitxa es ven sense cervesa: només cal tocar-la.|Esta loseta se vende sin cerveza: solo hay que tocarla.|This tile sells without beer: just tap it.
Aquest comerciant ja no té cervesa.|Este comerciante ya no tiene cerveza.|This merchant has no beer left.
{} no hi està connectat o no la compra.|{} no está conectado o no la compra.|{} isn't connected or doesn't buy it.
Aquesta fitxa ja està a punt per vendre's.|Esta loseta ya está lista para venderse.|This tile is already set to be sold.
Aquesta cervesera és d'un altre jugador i no hi està connectada.|Esta cervecería es de otro jugador y no está conectada.|This brewery is an opponent's and isn't connected.
Calen {} barrils i no n'hi ha prou.|Hacen falta {} barriles y no hay bastantes.|It needs {} barrels and there aren't enough.
{}{} la carta que gastes, o posa un barril a una altra fitxa per vendre-la també.|{}{} la carta que gastas, o pon un barril en otra loseta para venderla también.|{}{} the card you spend, or put a barrel on another tile to sell it too.
Tens {} vendes a punt. |Tienes {} ventas listas. |You have {} sales ready. 
Destapa les teves cartes i tria|Destapa tus cartas y elige|Reveal your cards and choose
Tria|Elige|Choose
 Shrewsbury et dona 4 punts.| Shrewsbury te da 4 puntos.| Shrewsbury gives you 4 points.
 Oxford et fa avançar 2 caselles d'ingressos.| Oxford te hace avanzar 2 casillas de ingresos.| Oxford moves you 2 spaces up the income track.
 Warrington et dona £5.| Warrington te da £5.| Warrington gives you £5.
 Nottingham et dona 3 punts.| Nottingham te da 3 puntos.| Nottingham gives you 3 points.
 Gloucester et deixa desenvolupar una fitxa gratis: arrossega-la al requadre.| Gloucester te deja desarrollar una loseta gratis: arrástrala al recuadro.| Gloucester lets you develop a tile for free: drag it to the box.
{}. Ingressos: {} per ronda.{}{}|{}. Ingresos: {} por ronda.{}{}|{}. Income: {} per round.{}{}
{} fitxes venudes: {}|{} losetas vendidas: {}|{} tiles sold: {}
Fitxa de {} venuda|Loseta de {} vendida|Tile sold: {}
 Pots vendre més fitxes amb la mateixa carta.| Puedes vender más losetas con la misma carta.| You can sell more tiles with the same card.
Les Midlands|Las Midlands|The Midlands
Manufactura|Manufactura|Manufacturer
Cotó|Algodón|Cotton
Mina de carbó|Mina de carbón|Coal mine
Fosa de ferro|Fundición de hierro|Ironworks
Cervesera|Cervecería|Brewery
Ceràmica|Alfarería|Pottery
Rebs 5 £|Recibes £5|Gain £5
3 PV|3 PV|3 VP
4 PV|4 PV|4 VP
Ingressos +2|Ingresos +2|Income +2
Desenvolupa gratis|Desarrolla gratis|Free develop
3 o 4|3 o 4|3 or 4
jugadors|jugadores|players
Deixa-la aquí|Déjala aquí|Drop it here
per|para|to
desenvolupar|desarrollar|develop
Enllaços|Enlaces|Links
Diners|Dinero|Money
Ingressos|Ingresos|Income
Punts|Puntos|Points
Carbó|Carbón|Coal
Ferro|Hierro|Iron
Buit: £|Vacío: £|Empty: £
Ordre de joc|Orden de juego|Turn order
Diners gastats|Dinero gastado|Money spent
Gastat|Gastado|Spent
Total|Total|Total
Ingressos per ronda|Ingresos por ronda|Income per round
Banc|Banco|Bank
Préstec: arrossega les £30 al teu tauler|Préstamo: arrastra las £30 a tu tablero|Loan: drag the £30 to your mat
Els ingressos baixen 3 nivells|Los ingresos bajan 3 niveles|Your income drops 3 levels
Pila|Mazo|Deck
Descart|Descarte|Discard
Canals|Canales|Canals
Tren|Tren|Rail
Res|Nada|None
Partida acabada|Partida terminada|Game over
Puntuar l'era|Puntuar la era|Score the era
Acabar torn|Acabar turno|End turn
1 dit|1 dedo|1 finger
arrossega les peces|arrastra las piezas|drags the pieces
2 dits|2 dedos|2 fingers
mouen i acosten la vista|mueven y acercan la vista|move and zoom the view
3 dits|3 dedos|3 fingers
inclinen la taula|inclinan la mesa|tilt the table
El teu torn:|Tu turno:|Your turn:
2 accions, 1 carta cadascuna|2 acciones, 1 carta cada una|2 actions, 1 card each
Construir|Construir|Build
fitxa a casella groga|loseta a casilla amarilla|tile to a yellow space
Enllaçar|Enlazar|Link
canal £3 · via £5|canal £3 · vía £5|canal £3 · rail £5
Vendre|Vender|Sell
cal cervesa|hace falta cerveza|needs beer
Desenvolupar|Desarrollar|Develop
1 canal|1 canal|1 canal
1 via|1 vía|1 railway
2 vies|2 vías|2 railways
1 ferro per fitxa|1 hierro por loseta|1 iron per tile
Préstec|Préstamo|Loan
£30, −3 nivells|£30, −3 niveles|£30, −3 levels
Explorar|Explorar|Scout
3 cartes, 2 comodins|3 cartas, 2 comodines|3 cards, 2 wilds
Passar|Pasar|Pass
gasta 1 carta|gasta 1 carta|spend 1 card
£{}: deixa-les al costat del teu personatge.|£{}: déjalas al lado de tu personaje.|£{}: drop it next to your character.
Préstec de £30: ingressos de {} a {}. Deixa'l al teu tauler.|Préstamo de £30: ingresos de {} a {}. Déjalo en tu tablero.|£30 loan: income from {} to {}. Drop it on your mat.
Deixa el barril a sobre d'una fitxa marcada en groc per vendre-la.|Deja el barril encima de una loseta marcada en amarillo para venderla.|Drop the barrel on a tile marked in yellow to sell it.
Ara mateix no pots vendre cap fitxa amb aquest barril.|Ahora mismo no puedes vender ninguna loseta con este barril.|You can't sell any tile with this barrel right now.
Canal: £3. Deixa'l en un tram groc.|Canal: £3. Déjalo en un tramo amarillo.|Canal: £3. Drop it on a yellow stretch.
Via: £5 i un carbó. Deixa-la en un tram groc.|Vía: £5 y un carbón. Déjala en un tramo amarillo.|Railway: £5 and one coal. Drop it on a yellow stretch.
{} {}: £{}. Deixa-la en una casella groga{}.|{} {}: £{}. Déjala en una casilla amarilla{}.|{} {}: £{}. Drop it on a yellow space{}.
 o al requadre de desenvolupar| o en el recuadro de desarrollar| or in the develop box
Falta un altre barril: arrossega'l d'on vulguis.|Falta otro barril: arrástralo de donde quieras.|One more barrel needed: drag it from wherever you like.
El barril torna al seu lloc.|El barril vuelve a su sitio.|The barrel goes back.
L'enllaç torna a la pila.|El enlace vuelve a la pila.|The link goes back to the stack.
Encara has de pagar £{}.|Aún tienes que pagar £{}.|You still have to pay £{}.
La fitxa torna al teu tauler.|La loseta vuelve a tu tablero.|The tile goes back to your mat.
Amb un dit s'arrosseguen les peces. Per moure la vista, fes servir dos dits.|Con un dedo se arrastran las piezas. Para mover la vista, usa dos dedos.|One finger drags pieces. Use two fingers to move the view.
Has cancel·lat l'acció.|Has cancelado la acción.|Action cancelled.
Per demanar un préstec, arrossega les £30 fins al teu tauler.|Para pedir un préstamo, arrastra las £30 hasta tu tablero.|To take a loan, drag the £30 to your mat.
Tens un enllaç a la mà. Arrossega'l o toca un tram groc.|Tienes un enlace en la mano. Arrástralo o toca un tramo amarillo.|You are holding a link. Drag it or tap a yellow stretch.
Has tornat la fitxa al seu lloc.|Has devuelto la loseta a su sitio.|You put the tile back.
Tens {} a la mà. Arrossega-la o toca una casella groga.|Tienes {} en la mano. Arrástrala o toca una casilla amarilla.|You are holding: {}. Drag it or tap a yellow space.
Has canviat la fitxa del mercat.|Has cambiado la loseta del mercado.|You changed the market tile.
{} compra {}.{}|{} compra {}.{}|{} buys {}.{}
cotó, manufactura i ceràmica|algodón, manufactura y alfarería|cotton, manufactured goods and pottery
 Si fas servir el seu barril: | Si usas su barril: | If you use its barrel: 
Aquest espai de {} no compra res.|Este espacio de {} no compra nada.|This space in {} buys nothing.
Tapa les cartes|Tapa las cartas|Hide cards
Mostra les cartes|Muestra las cartas|Show cards
{}: destapa les teves cartes|{}: destapa tus cartas|{}: reveal your cards
Qualsevol ciutat|Cualquier ciudad|Any town
Qualsevol indústria|Cualquier industria|Any industry
Comodí|Comodín|Wild
No et queden cartes.|No te quedan cartas.|You have no cards left.
Accions|Acciones|Actions
Falta pagar £{}|Falta pagar £{}|£{} to pay
Paga £{}|Paga £{}|Pay £{}
Accions: {}|Acciones: {}|Actions: {}
Cap acció pendent|Ninguna acción pendiente|No actions left
Ronda {} de {}|Ronda {} de {}|Round {} of {}
 o | o | or 
Partida copiada. Enganxa-la a Notes per guardar-la.|Partida copiada. Pégala en Notas para guardarla.|Game copied. Paste it into Notes to keep it.
Copia el text de la casella i guarda'l a Notes.|Copia el texto de la casilla y guárdalo en Notas.|Copy the text in the box and keep it in Notes.
Aquest text no és una partida vàlida.|Este texto no es una partida válida.|That text isn't a valid game.
Partida recuperada.|Partida recuperada.|Game restored.
No s'ha pogut obrir la taula 3D en aquest navegador.|No se ha podido abrir la mesa 3D en este navegador.|The 3D table couldn't be opened in this browser.
A punt per jugar sense connexió.|Listo para jugar sin conexión.|Ready to play offline.
Aquesta còpia necessita connexió.|Esta copia necesita conexión.|This copy needs a connection.
S'està parant la taula…|Preparando la mesa…|Setting the table…
Taula de joc|Mesa de juego|Game table
Taula|Mesa|Table
Mapa|Mapa|Map
El meu tauler|Mi tablero|My mat
Ajuda|Ayuda|Help
Desfer|Deshacer|Undo
Opcions|Opciones|Options
Partida nova|Partida nueva|New game
Ferrocarrils|Ferrocarriles|Railways
Llum de garatge|Luz de garaje|Garage light
Allunya|Aleja|Zoom out
Apropa|Acerca|Zoom in
Inclinació|Inclinación|Tilt
Copia la partida|Copia la partida|Copy the game
Enganxa aquí una partida|Pega aquí una partida|Paste a game here
Recupera|Recupera|Restore
Sense connexió: encara no està preparat.|Sin conexión: aún no está preparado.|Offline: not ready yet.
Idioma|Idioma|Language
Quants jugadors sou?|¿Cuántos jugadores sois?|How many players?
Com us dieu?|¿Cómo os llamáis?|What are your names?
Partida curta d'introducció, només amb l'Era dels Canals|Partida corta de introducción, solo con la Era de los Canales|Short introductory game, Canal Era only
Cancel·la|Cancela|Cancel
Comença la partida|Empieza la partida|Start the game
Com es juga amb els dits|Cómo se juega con los dedos|How to play with your fingers
Moure la vista|Mover la vista|Moving the view
Un dit|Un dedo|One finger
Arrossega peces. No mou mai la vista.|Arrastra piezas. Nunca mueve la vista.|Drags pieces. It never moves the view.
Dos dits|Dos dedos|Two fingers
Mouen la vista. Si els separes, t'hi acostes; si els ajuntes, te n'allunyes.|Mueven la vista. Si los separas, te acercas; si los juntas, te alejas.|Move the view. Spread them to zoom in; pinch to zoom out.
Tres dits|Tres dedos|Three fingers
Cap amunt o cap avall, canvien la inclinació de la taula.|Hacia arriba o hacia abajo, cambian la inclinación de la mesa.|Up or down, they change the tilt of the table.
Taula, Mapa i El meu tauler|Mesa, Mapa y Mi tablero|Table, Map and My mat
Porten la vista directament a cada lloc.|Llevan la vista directamente a cada sitio.|Take the view straight to each place.
Fer una acció|Hacer una acción|Taking an action
Arrossega una fitxa del teu tauler fins a una casella groga. En arribar al mapa, la vista s'hi acosta.|Arrastra una loseta de tu tablero hasta una casilla amarilla. Al llegar al mapa, la vista se acerca.|Drag a tile from your mat to a yellow space. The view zooms in when you reach the map.
Posar un enllaç|Poner un enlace|Placing a link
Arrossega'l de la teva pila fins a un tram groc.|Arrástralo de tu pila hasta un tramo amarillo.|Drag it from your stack to a yellow stretch.
Repensar-s'hi|Cambiar de idea|Changing your mind
Sense deixar anar la peça, torna al teu tauler o baixa fins a les cartes. La vista hi torna i la pots deixar allà.|Sin soltar la pieza, vuelve a tu tablero o baja hasta las cartas. La vista vuelve y la puedes dejar allí.|Without letting go, move back to your mat or down to the cards. The view follows and you can drop the piece there.
Arrossega un barril fins a la fàbrica. Per vendre'n més d'una, posa tots els barrils i tria la carta al final, o continua venent després amb la mateixa carta.|Arrastra un barril hasta la fábrica. Para vender más de una, pon todos los barriles y elige la carta al final, o sigue vendiendo después con la misma carta.|Drag a barrel onto the factory. To sell several, place all the barrels and choose the card at the end, or keep selling afterwards with the same card.
Arrossega la fitxa fins al requadre «Deixa-la aquí» del teu tauler.|Arrastra la loseta hasta el recuadro «Déjala aquí» de tu tablero.|Drag the tile to the “Drop it here” box on your mat.
Demanar un préstec|Pedir un préstamo|Taking a loan
Arrossega les £30 del banc fins al teu tauler.|Arrastra las £30 del banco hasta tu tablero.|Drag the £30 from the bank to your mat.
Passar o explorar|Pasar o explorar|Passing or scouting
Prem els botons que hi ha al costat de les cartes.|Pulsa los botones que hay junto a las cartas.|Press the buttons next to the cards.
Acabar la jugada|Acabar la jugada|Finishing the move
Triar la carta|Elegir la carta|Choosing the card
La peça queda marcada en vermell fins que toques la carta que gastes.|La pieza queda marcada en rojo hasta que tocas la carta que gastas.|The piece glows red until you tap the card you spend.
Pagar|Pagar|Paying
Arrossega els diners fins al costat del teu personatge, o toca'ls.|Arrastra el dinero hasta el lado de tu personaje, o tócalo.|Drag the money next to your character, or tap it.
Desfer (la fletxa)|Deshacer (la flecha)|Undo (the arrow)
Cancel·la l'acció pendent o torna una jugada enrere.|Cancela la acción pendiente o vuelve una jugada atrás.|Cancels the pending action or takes back one move.
Veure què és una cosa|Ver qué es algo|Finding out what something is
Toca una ciutat, un mercat o una fitxa i en surt l'explicació a baix.|Toca una ciudad, un mercado o una loseta y abajo sale la explicación.|Tap a town, a market or a tile and its explanation appears below.
Entesos|Entendido|Got it
`;
export const DIC={es:{},en:{}};
for(const l of T.split("\n")){if(!l)continue;const[ca,es,en]=l.split("|");DIC.es[ca]=es;DIC.en[ca]=en}
