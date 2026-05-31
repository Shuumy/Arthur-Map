// ============================================================
// DATA — SOURCES ARTHURIENNES
// Fichier séparé depuis l'ancien HTML monolithique.
// ============================================================

const CATS = {
  arthur:    { label: "Arthur & la Cour",           color: "#D4A820", text: "#F5D060" },
  merlin:    { label: "Merlin & la Magie",           color: "#8E44AD", text: "#BB7FDE" },
  lancelot:  { label: "Lancelot & ses Alliances",   color: "#2874A6", text: "#7DBFE0" },
  guinevere: { label: "Guinevere",                   color: "#C0185A", text: "#EF6B9E" },
  tristan:   { label: "Tristan & Iseult",            color: "#1E8449", text: "#58C87A" },
  gawain:    { label: "Gauvain & ses Aventures",     color: "#CA6F1E", text: "#F0A050" },
  grail:     { label: "Quête du Saint Graal",        color: "#D4AC0D", text: "#F0D060" },
  mordred:   { label: "Mordred & la Trahison",       color: "#922B21", text: "#E74C3C" },
  morgan:    { label: "Morgan le Fay",               color: "#148A72", text: "#45C4A5" }
};

const LOCS = [

  // ── ARTHUR ─────────────────────────────────────────────────
  { id:1, name:"Tintagel", lat:50.666, lng:-4.749, cat:"arthur",
    region:"Cornouailles, Angleterre",
    desc:"Lieu de la conception et naissance du roi Arthur. Uther Pendragon, transformé par Merlin à l'image du duc Gorlois, s'unit à Ygerne/Igraine et engendre Arthur. Le château est aussi la cour du Roi Marc dans les légendes tristaniennes.",
    chars:["Arthur","Uther Pendragon","Ygerne / Igraine","Merlin","Gorlois (duc de Cornouailles)"],
    events:["Conception magique d'Arthur (Uther / Ygerne)","Naissance d'Arthur","Remise d'Arthur à Merlin","Cour du Roi Marc (légende tristanienne)"],
    sources:["Geoffrey de Monmouth, Historia Regum Britanniae (c.1138), Livre VIII","Wace, Roman de Brut (1155)","Layamon, Brut (c.1190)","Malory, Le Morte d'Arthur (1485), Livre I"] },

  { id:2, name:"Camelot — Winchester", lat:51.063, lng:-1.308, cat:"arthur",
    region:"Hampshire, Angleterre",
    desc:"Camelot tel qu'identifié par Thomas Malory. Winchester abrite la Winchester Round Table (XIIIe s.), table ronde médiévale peinte, suspendue dans la Great Hall. Siège permanent de la Table Ronde, cœur politique et chevaleresque du royaume d'Arthur.",
    chars:["Arthur","Guinevere","Lancelot","Gawain","Perceval","Galahad","Bohort","Kay","Bedivere — tous les chevaliers"],
    events:["Siège de la Table Ronde","Tournois royaux","Départ solennel de la Quête du Graal","Retour des chevaliers",  "Accusation de Guinevere","Procès et bûcher de Guinevere"],
    sources:["Malory, Le Morte d'Arthur (1485)","Wace, Roman de Brut (1155 — 1ère mention de la Table Ronde)","Chrétien de Troyes (Yvain, Lancelot, Perceval — Camelot mentionné)","Cycle Vulgate (Lancelot-Graal)"] },

  { id:3, name:"Cadbury Castle (Camelot candidat)", lat:51.022, lng:-2.528, cat:"arthur",
    region:"Somerset, Angleterre",
    desc:"Principale candidate archéologique pour Camelot. Forteresse de l'âge du fer réoccupée aux Ve–VIe siècles. John Leland (1542) est le premier à l'identifier avec Camelot. Les fouilles de Leslie Alcock (1966–1970) ont révélé une grande salle sub-romaine et une enceinte renforcée.",
    chars:["Arthur (historique hypothétique — chef de guerre breton, Ve–VIe s.)"],
    events:["Occupation sub-romaine fortifiée (Ve–VIe s.)","Identification comme Camelot par John Leland (1542)","Fouilles archéologiques (Alcock, 1966–1970)"],
    sources:["John Leland, Itinerary (1542)","Leslie Alcock, Arthur's Britain (1971)","Geoffrey Ashe, The Discovery of King Arthur","Fouilles archéologiques modernes"] },

  { id:4, name:"Caerleon-sur-Usk", lat:51.607, lng:-2.949, cat:"arthur",
    region:"Monmouthshire, Galles du Sud",
    desc:"La 'Cité des Légions' (Isca Silurum). Principale cour royale d'Arthur selon Geoffrey de Monmouth — la plus solennelle. Arthur y tient sa grande plénière de cour avec tous les rois vassaux de Bretagne, reçoit l'hommage de Rome, et nomme ses chevaliers.",
    chars:["Arthur","Guinevere","Gawain","Kay","Bedivere","Lancelot (dans Chrétien)","Perceval (dans Chrétien)"],
    events:["Grande plénière de cour arthurienne","Couronnement solennel d'Arthur","Refus de l'ambassade romaine","Réception des rois vassaux"],
    sources:["Geoffrey de Monmouth, Historia Regum Britanniae (Livre IX)","Chrétien de Troyes, Erec et Enide (c.1170)","Chrétien de Troyes, Perceval (c.1182)","Giraldus Cambrensis, Itinerarium Kambriae"] },

  { id:5, name:"Glastonbury / Avalon", lat:51.145, lng:-2.716, cat:"arthur",
    region:"Somerset, Angleterre",
    desc:"Identifié comme l'île d'Avalon où Arthur est emmené pour guérir après Camlann. En 1191, les moines de Glastonbury prétendent découvrir la tombe avec l'inscription : 'Hic jacet sepultus inclitus rex Arthurus in insula Avalonia'. L'abbaye est aussi liée au Graal via Joseph d'Arimathie.",
    chars:["Arthur","Guinevere","Morgan le Fay","Morgause","Dame du Lac","Joseph d'Arimathie"],
    events:["Translation d'Arthur mourant vers Avalon","Découverte prétendue de la tombe (1191)","Fondation du christianisme en Bretagne insulaire par Joseph d'Arimathie","Inhumation de Guinevere"],
    sources:["Geoffrey de Monmouth, Vita Merlini (c.1150)","Giraldus Cambrensis, De Instructione Principis","Cycle Vulgate (La Queste del Saint Graal)","Malory, Le Morte d'Arthur"] },

  { id:6, name:"Londres (Londinium)", lat:51.507, lng:-0.127, cat:"arthur",
    region:"Angleterre",
    desc:"Selon Geoffrey de Monmouth, Arthur est couronné à Londres, capitale de Logres. Dans plusieurs traditions, c'est ici que se trouve l'Épée dans la Pierre ou dans l'Enclume, que seul Arthur peut tirer. La Tour de Londres est mentionnée dans les romances médiévales arthuriennes.",
    chars:["Arthur","Uther Pendragon","Merlin","Archeveque de Canterbury"],
    events:["Couronnement d'Arthur roi de Bretagne","L'Épée dans la Pierre / l'Enclume","Rassemblement des rois récalcitrants","Administration du royaume de Logres"],
    sources:["Geoffrey de Monmouth, Historia Regum Britanniae","Malory, Le Morte d'Arthur (Livre I)","Wace, Roman de Brut"] },

  { id:7, name:"Mons Badonicus — Bath", lat:51.375, lng:-2.359, cat:"arthur",
    region:"Bath / Somerset, Angleterre",
    desc:"Principale candidate pour la bataille de Badon, victoire décisive des Bretons contre les Saxons. Gildas (De Excidio, c.540) la cite sans nommer Arthur. Nennius (c.830) en attribue la victoire à Arthur, qui aurait porté seul l'image de la Vierge. Arrêt d'une génération de l'avancée saxonne.",
    chars:["Arthur (dux bellorum selon Nennius)","Saxons vaincus"],
    events:["Bataille de Mons Badonicus (c.490–516)","12e et ultime victoire d'Arthur selon Nennius","Arrêt de l'expansion saxonne pour une génération"],
    sources:["Gildas, De Excidio et Conquestu Britanniae (c.540)","Bède, Historia Ecclesiastica (731)","Nennius, Historia Brittonum (c.830)","Geoffrey de Monmouth (Kaerbadus)","Annales Cambriae"] },

  { id:8, name:"Camlann — Rivière Camel", lat:50.630, lng:-4.830, cat:"arthur",
    region:"Cornouailles, Angleterre",
    desc:"Candidate principale pour Camlann, last battle (Annales Cambriae c.950 : 'bellum Camlan' en 537). La rivière Camel (Camblan en cornique, 'coude de rivière') près de Camelford est convaincante étymologiquement. C'est ici qu'Arthur et Mordred s'affrontent pour la dernière fois.",
    chars:["Arthur","Mordred","Bedivere (jette Excalibur)","Lucan le Bouteiller"],
    events:["Bataille de Camlann / Camblan (c.537)","Mort de Mordred (tué par Arthur)","Blessure mortelle d'Arthur","Remise d'Excalibur au lac par Bedivere","Départ d'Arthur vers Avalon"],
    sources:["Annales Cambriae (c.950)","Geoffrey de Monmouth (Historia Regum Britanniae)","Triades galloises","Malory, Le Morte d'Arthur (Livre XXI)","Cycle Vulgate (La Mort le Roi Artu)"] },

  { id:9, name:"Camboglanna / Birdoswald", lat:54.987, lng:-2.602, cat:"arthur",
    region:"Cumbria, Mur d'Hadrien, Angleterre",
    desc:"Fort romain Camboglanna sur le Mur d'Hadrien, proposé par Kenneth Jackson et John Morris comme site de la bataille de Camlann. Camboglanna = 'crooked bank / coude de rivière' en brittonique. Le site montre une réoccupation sub-romaine significative au Ve–VIe s.",
    chars:["Arthur (hypothétique)","Mordred"],
    events:["Camlann (candidat alternatif) — Mur d'Hadrien","Réoccupation sub-romaine du fort"],
    sources:["Kenneth Jackson (linguistic analysis)","John Morris, The Age of Arthur (1973)","Fouilles de Birdoswald (1988–1999)"] },

  { id:10, name:"Plaine de Salisbury", lat:51.178, lng:-1.826, cat:"arthur",
    region:"Wiltshire, Angleterre",
    desc:"Dans le Cycle Vulgate et chez Malory, la bataille finale Arthur/Mordred se tient sur la plaine de Salisbury, à proximité de Stonehenge. Arthur transperce Mordred de sa lance et reçoit un coup mortel à la tête.",
    chars:["Arthur","Mordred","Bedivere","Lucan le Bouteiller","Chevaliers des deux camps"],
    events:["Bataille de la Plaine de Salisbury (=Camlann selon Malory)","Mort de Mordred","Dernière blessure d'Arthur","Remise d'Excalibur au lac"],
    sources:["Cycle Vulgate, La Mort le Roi Artu","Malory, Le Morte d'Arthur (Livre XXI)"] },

  { id:11, name:"York (Eboracum)", lat:53.960, lng:-1.087, cat:"arthur",
    region:"Yorkshire, Angleterre",
    desc:"York, capitale romaine du nord (Eboracum). Geoffrey de Monmouth y situe des conseils royaux post-victorieux d'Arthur contre les Saxons. Siège de l'archevêché du nord, lieu de réconciliation et d'administration.",
    chars:["Arthur","Lot de Lothian","Lancelot (campagne du nord)"],
    events:["Conseil royal après victoires saxonnes","Administration des royaumes du Nord","Campagnes arthuro-bretonnes"],
    sources:["Geoffrey de Monmouth, Historia Regum Britanniae"] },

  { id:12, name:"Carlisle (Luguvallium)", lat:54.895, lng:-2.938, cat:"arthur",
    region:"Cumbria, Angleterre",
    desc:"Siège fréquent de la cour d'Arthur dans les romances anglaises du nord. Lieu de Pentecôte pour Arthur dans les ballades médiévales. Le Chevalier Vert fait son entrée à la cour d'Arthur ici (non nommé mais identifié par les modernes).",
    chars:["Arthur","Guinevere","Gawain","Kay (sénéchal)","Chevalier Vert (association)"],
    events:["Cour de Pentecôte d'Arthur","Aventures du nord","Tournois et joutes"],
    sources:["Awntryrs off Arthure (c.1400)","Wedding of Sir Gawain and Dame Ragnell","Romances anglaises médiévales (XIVe–XVe s.)"] },

  { id:13, name:"Cardigan / Aberteifi", lat:52.084, lng:-4.656, cat:"arthur",
    region:"Ceredigion, Galles",
    desc:"Cour d'Arthur selon Chrétien de Troyes au début d'Érec et Énide. C'est ici que se tient la chasse au cerf blanc, déclenchant l'aventure d'Érec. Chrétien situe également ici des assemblées dans Perceval.",
    chars:["Arthur","Guinevere","Erec","Enide","Kay (sénéchal)","Yder (adversaire d'Erec)"],
    events:["Chasse au cerf blanc","Début de la quête d'Erec","Affront fait à la suivante de Guinevere","Plénières de cour"],
    sources:["Chrétien de Troyes, Erec et Enide (c.1170)","Chrétien de Troyes, Perceval (c.1182)","Perlesvaus / Haut Livre du Graal (début XIIIe s.)"] },

  { id:14, name:"Kelliwic (Cornouailles galloises)", lat:50.510, lng:-4.370, cat:"arthur",
    region:"Cornouailles, Angleterre",
    desc:"L'une des trois cours principales d'Arthur selon les Triades galloises ('Trois Cités impériales d'Arthur'). Identifiée avec Callington, Kelly Rounds (Egloshayle) ou Killibury. Cai (Kay) en est le sénéchal et Bedwyr (Bedivere) le portier dans Culhwch et Olwen.",
    chars:["Arthur","Cai / Kay","Bedwyr / Bedivere","Gwenhwyfar / Guinevere","Culhwch (neveu d'Arthur)"],
    events:["Siège principal de la cour galloise d'Arthur","Rassemblement des guerriers (Culhwch et Olwen)","La liste des guerriers d'Arthur récités"],
    sources:["Culhwch ac Olwen, Mabinogion gallois (c. XIe s.)","Triades galloises (Trioedd Ynys Prydein)","Pa gur yv y porthaur? (poème gallois)"] },

  { id:15, name:"Rome", lat:41.902, lng:12.496, cat:"arthur",
    region:"Italie",
    desc:"Arthur mène une grande expédition contre l'Empire Romain (Lucius Tiberius / Lucius Hiberius). Il défait l'armée romaine en Gaule (bataille de Saussy). Dans le Cycle Vulgate, il est même couronné Empereur de Rome. La campagne est interrompue par la trahison de Mordred.",
    chars:["Arthur","Lucius Tiberius / Hiberius (Procurateur de Rome)","Gawain (ambassadeur)","Lancelot","Lot de Lothian","Kay"],
    events:["Ultimatum romain à Arthur","Ambassade de Gawain à Rome","Bataille de Saussy / Soissons (Gaule)","Mort de Lucius Tiberius","Marche vers Rome — interrompue par la traîtrise de Mordred"],
    sources:["Geoffrey de Monmouth, Historia Regum Britanniae (Livre IX–X)","Wace, Roman de Brut","Layamon, Brut","Alliterative Morte Arthure (XIVe s.)","Malory, Le Morte d'Arthur (Livre V)"] },

  // ── MERLIN ─────────────────────────────────────────────────
  { id:16, name:"Stonehenge", lat:51.178, lng:-1.826, cat:"merlin",
    region:"Wiltshire, Angleterre",
    desc:"Geoffrey de Monmouth : Merlin transporte les pierres géantes du mont Killaraus en Irlande pour créer la 'Ronde des Géants' (Stonehenge), dotée de vertus médicinales. Le monument sert ensuite de mausolée pour Aurelius Ambrosius, puis pour Uther Pendragon.",
    chars:["Merlin","Aurelius Ambrosius","Uther Pendragon","Ygerne"],
    events:["Transposition magique des pierres depuis l'Irlande","Construction de Stonehenge","Sépulture d'Aurelius Ambrosius","Sépulture d'Uther Pendragon"],
    sources:["Geoffrey de Monmouth, Historia Regum Britanniae (Livre VIII)"] },

  { id:17, name:"Dinas Emrys", lat:53.019, lng:-4.059, cat:"merlin",
    region:"Snowdonia, Gwynedd, Galles du Nord",
    desc:"Forteresse où Vortigern tente de bâtir une tour qui s'effondre chaque nuit. Les augures prescrivent le sang d'un enfant sans père. Le jeune Merlin (Ambrosius Emrys) révèle la vraie cause : deux dragons souterrains (blanc et rouge) se battent — allégorie du conflit Bretons / Saxons. Première grande prophétie de Merlin.",
    chars:["Merlin / Ambrosius Emrys","Vortigern","Dragon rouge (Bretons / Arthur)","Dragon blanc (Saxons / Angles)"],
    events:["Tentative de construction de la tour de Vortigern","Révélation des deux dragons","Prophétie du dragon rouge sur le dragon blanc","Chute programmée du règne de Vortigern"],
    sources:["Historia Brittonum, Nennius (c.830)","Geoffrey de Monmouth, Historia Regum Britanniae (Livre VI)","Les Prophéties de Merlin (Geoffrey)","Vita Merlini (c.1150)"] },

  { id:18, name:"Carmarthen / Caerfyrddin", lat:51.859, lng:-4.311, cat:"merlin",
    region:"Carmarthenshire, Galles",
    desc:"Lieu de naissance supposé de Merlin. 'Caerfyrddin' est étymologiquement lié à Myrddin (Merlin). La tradition galloise en fait un barde visionnaire qui sombre dans la folie après la bataille d'Arfderydd (c.573). Merlin / Myrddin est fils d'un esprit incube et d'une vierge.",
    chars:["Merlin / Myrddin Wyllt","Mère de Merlin (vierge noble)"],
    events:["Naissance de Merlin","Enfance à Carmarthen","Origines du devin-prophète","Lien à la tradition galloise de Myrddin Wyllt"],
    sources:["Tradition galloise, Myrddin Wyllt (poèmes gallois, XIIe s.)","Geoffrey de Monmouth, Historia Regum Britanniae","Vita Merlini (Geoffrey, c.1150)","Robert de Boron, Merlin (c.1200)"] },

  { id:19, name:"Forêt de Brocéliande / Paimpont", lat:48.020, lng:-2.180, cat:"merlin",
    region:"Ille-et-Vilaine, Bretagne, France",
    desc:"Forêt enchantée par excellence des légendes arthuriennes françaises. Viviane y emprisonne Merlin dans une tour d'air ou dans un rocher. Le Val sans Retour de Morgan le Fay y piège les chevaliers infidèles. La fontaine de Barenton y déclenche les tempêtes. Yvain y combat le Chevalier de la Fontaine.",
    chars:["Merlin","Viviane / Nimue (Dame du Lac)","Yvain / Owain","Morgan le Fay","Laudine (dame de la fontaine)","Lancelot (éduqué au lac de Viviane)"],
    events:["Emprisonnement de Merlin par Viviane","Val sans Retour de Morgan le Fay","Combat d'Yvain à la Fontaine de Barenton","Rencontre de Lancelot et Viviane","Éducation de Lancelot par la Dame du Lac"],
    sources:["Wace, Roman de Brut (1155)","Chrétien de Troyes, Yvain ou le Chevalier au Lion (c.1177–1181)","Cycle Vulgate, Lancelot-Graal","Robert de Boron, Merlin","Prose Merlin"] },

  { id:20, name:"Fontaine de Barenton", lat:48.061, lng:-2.155, cat:"merlin",
    region:"Forêt de Paimpont, Bretagne",
    desc:"Fontaine magique dans Brocéliande : verser l'eau sur le perron déclenche une tempête et l'apparition d'un chevalier noir. Yvain tue Esclados le Roux (chevalier gardien) et épouse sa veuve Laudine. Wace (1155) écrit y être allé chercher des merveilles sans en trouver.",
    chars:["Yvain / Owain","Laudine (Dame de la Fontaine)","Lunete (suivante et messagère)","Calogrenant (cousin d'Yvain, première aventure)","Esclados le Roux (gardien tué)"],
    events:["Aventure de Calogrenant à la fontaine","Combat d'Yvain contre Esclados le Roux","Mariage d'Yvain avec Laudine","Abandon de Laudine par Yvain","Folie d'Yvain dans la forêt"],
    sources:["Wace, Roman de Brut (1155)","Chrétien de Troyes, Yvain ou le Chevalier au Lion (c.1177–1181)","Owain a Luned (Mabinogion gallois — version gallloise)"] },

  { id:21, name:"Tombeau de Merlin (Brocéliande)", lat:48.050, lng:-2.140, cat:"merlin",
    region:"Forêt de Paimpont, Bretagne",
    desc:"Viviane, à qui Merlin a enseigné tous ses secrets par amour, l'emprisonne dans un rocher invisible ou une tour d'air. Il attend endormi — non mort — le retour du roi Arthur. Lieu de pèlerinage actuel en forêt de Paimpont.",
    chars:["Merlin","Viviane / Nimue"],
    events:["Enseignement des secrets de Merlin à Viviane","Emprisonnement / ensommeillement de Merlin","Disparition définitive de Merlin de la scène arthurienne"],
    sources:["Cycle Vulgate, L'Estoire de Merlin","Post-Vulgate, Suite du Merlin","Malory, Le Morte d'Arthur (Livre IV)"] },

  // ── LANCELOT ───────────────────────────────────────────────
  { id:22, name:"Bamburgh Castle (Joyeuse Garde)", lat:55.608, lng:-1.709, cat:"lancelot",
    region:"Northumberland, Angleterre",
    desc:"Principale candidate pour Joyeuse Garde (Joyous Gard), château de Lancelot. D'abord Douloureuse Garde (Dolorous Guard), Lancelot la libère de son enchantement et la renomme. Il y emmène Guinevere après l'avoir sauvée du bûcher. Arthur en fait le siège. Lancelot y est inhumé à sa mort.",
    chars:["Lancelot","Guinevere","Arthur (siège)","Bohort","Lionel"],
    events:["Conquête de la Douloureuse Garde par Lancelot","Renommée Joyeuse Garde","Refuge de Lancelot et Guinevere (après le bûcher)","Siège de la Joyeuse Garde par Arthur","Reddition négociée de Guinevere","Inhumation de Lancelot"],
    sources:["Cycle Vulgate, Lancelot-Graal (Tome Lancelot)","Malory, Le Morte d'Arthur (Livre XI et XX)"] },

  { id:23, name:"Alnwick Castle (Joyeuse Garde alt.)", lat:55.415, lng:-1.706, cat:"lancelot",
    region:"Northumberland, Angleterre",
    desc:"Candidate alternative pour Joyeuse Garde selon certains manuscrits de Malory. Grand château médiéval des Percy, ducs de Northumberland, encore habité aujourd'hui.",
    chars:["Lancelot"],
    events:["Joyeuse Garde (candidate alternative selon certains mss. de Malory)"],
    sources:["Malory, Le Morte d'Arthur (variantes manuscrites)"] },

  { id:24, name:"Astolat — Guildford", lat:51.236, lng:-0.570, cat:"lancelot",
    region:"Surrey, Angleterre",
    desc:"Astolat (Escalot), identifié par Malory avec Guildford. Elaine d'Astolat (la Belle de Shalott) tombe éperdument amoureuse de Lancelot qui reste fidèle à Guinevere. Elle meurt de désespoir, lettre en main, et son corps est envoyé en barque sur la Tamise jusqu'à Camelot.",
    chars:["Lancelot","Elaine d'Astolat (la Belle)","Lavaine (frère)","Bernard d'Astolat (père)"],
    events:["Tournoi de Winchester","Lancelot porte le gage d'Elaine incognito","Blessure de Lancelot soignée par Elaine","Refus de Lancelot (fidèle à Guinevere)","Mort d'Elaine par amour","Voyage funèbre sur la Tamise"],
    sources:["Malory, Le Morte d'Arthur (Livre XVIII)","Alfred Lord Tennyson, The Lady of Shalott (1832/1842)","Cycle Vulgate, La Mort le Roi Artu"] },

  { id:25, name:"Benwick / Pays de Lancelot", lat:47.081, lng:2.398, cat:"lancelot",
    region:"Berry, France (hypothétique)",
    desc:"Benwick (Bénoïc), royaume du Roi Ban, père de Lancelot. Identifié avec le Berry (Bourges), la Bretagne armoricaine, ou la Bénouic bretonne. Claudas de la Terre Déserte envahit et brûle le château, causant la mort du Roi Ban. La Dame du Lac emporte l'enfant Lancelot dans son lac enchanté.",
    chars:["Lancelot","Roi Ban (père)","Reine Hélène (mère)","Viviane / Dame du Lac","Claudas de la Terre Déserte (ennemi)"],
    events:["Naissance de Lancelot","Invasion de Claudas","Mort du Roi Ban (chagrin et blessure)","Enlèvement de Lancelot par la Dame du Lac","Éducation de Lancelot au fond du lac enchanté"],
    sources:["Cycle Vulgate, Lancelot-Graal (Tome Lancelot, début)","Malory, Le Morte d'Arthur (Livre VI)"] },

  { id:26, name:"Gaunes / Pays de Bohort", lat:47.200, lng:1.000, cat:"lancelot",
    region:"Gaule / France centrale",
    desc:"Gaunes, royaume du Roi Bohort l'Ancien, frère du Roi Ban. Patrie des cousins de Lancelot : Bohort de Gaunes et Lionel. Claudas envahit Gaunes après Benwick. Bohort et Lionel sont élevés par la Dame du Lac aux côtés de Lancelot.",
    chars:["Bohort de Gaunes","Lionel","Roi Bohort l'Ancien","Claudas (envahisseur)"],
    events:["Cour du Roi Bohort l'Ancien","Invasion de Claudas","Enlèvement de Bohort et Lionel par la Dame du Lac","Origines des cousins de Lancelot"],
    sources:["Cycle Vulgate, Lancelot-Graal","Malory, Le Morte d'Arthur"] },

  // ── GUINEVERE ──────────────────────────────────────────────
  { id:27, name:"Amesbury — Couvent de Guinevere", lat:51.176, lng:-1.778, cat:"guinevere",
    region:"Wiltshire, Angleterre",
    desc:"Guinevere se retire au couvent d'Amesbury après la trahison de Mordred, la destruction de la Table Ronde et la mort d'Arthur. Elle prend le voile et finit ses jours comme abbesse. Lancelot la retrouve ici pour un adieu déchirant — elle refuse de l'embrasser. Elle meurt à Amesbury et est inhumée à Glastonbury auprès d'Arthur.",
    chars:["Guinevere","Lancelot (visite d'adieu)","Bedivere (moine, témoignage)"],
    events:["Fuite de Guinevere à Amesbury","Prise du voile","Dernière rencontre avec Lancelot","Refus du baiser d'adieu","Mort de Guinevere","Translation à Glastonbury"],
    sources:["Malory, Le Morte d'Arthur (Livre XXI)","Cycle Vulgate, La Mort le Roi Artu"] },

  // ── TRISTAN & ISEULT ──────────────────────────────────────
  { id:28, name:"Tintagel — Cour du Roi Marc", lat:50.672, lng:-4.744, cat:"tristan",
    region:"Cornouailles, Angleterre",
    desc:"Château du Roi Marc de Cornouailles. Tristan amène Iseult pour qu'elle épouse son oncle Marc. Les amants y vivent leurs amours clandestines. Marc les surprend endormis (épée entre eux dans la forêt de Morois). Tristan est finalement banni de Cornouailles.",
    chars:["Roi Marc","Tristan","Iseult la Blonde","Brangien (suivante, boit le philtre à la place)","Dinas de Lidan (ami fidèle de Tristan)","Andret (traître)","Gouvernal (tuteur de Tristan)"],
    events:["Arrivée d'Iseult en Cornouailles","Mariage de Marc et Iseult","Révélation de l'amour (philtre bu sur le bateau)","Amours secrètes à la cour","Dénonciation par les félons","Exil de Tristan"],
    sources:["Béroul, Tristan (c.1150–1200)","Thomas de Bretagne, Tristan (c.1155–1185)","Gottfried von Strassburg, Tristan (c.1210)","Malory, Le Morte d'Arthur (Tristan intégré, Livres VIII–X)","Prose Tristan (XIIIe s.)"] },

  { id:29, name:"Castle Dore — Lancien", lat:50.343, lng:-4.648, cat:"tristan",
    region:"Cornouailles (Fowey), Angleterre",
    desc:"Forteresse de l'âge du fer près de Fowey. La Pierre de Tristan (Drustanus / Drustagni) découverte à proximité porte l'inscription : 'Drustans hic iacit Cunomori filius' (Tristan, fils de Cunomorus). Cunomorus serait le Roi Marc historique. Candidate majeure pour la cour de Marc.",
    chars:["Tristan (Drust / Drustanus historique)","Roi Marc / Cunomorus","Iseult"],
    events:["Site archéologique tristanien majeur","Pierre inscrite (Ve–VIe s.)","Cour historique du Roi Marc (candidat)"],
    sources:["Pierre de Tristan (inscription latine, Ve–VIe s.)","John Leland, Itinerary (XVIe s.)","C.A. Ralegh Radford (fouilles, 1955)","O.J. Padel, Tristan in Medieval Welsh (1981)"] },

  { id:30, name:"Forêt de Morois", lat:50.450, lng:-4.500, cat:"tristan",
    region:"Cornouailles / Dartmoor (hypothétique)",
    desc:"Forêt sauvage où Tristan et Iseult se réfugient après leur bannissement. Ils y vivent trois ans, libres, chassant et s'aimant. Marc les découvre endormis, l'épée nue entre eux (symbole de chasteté respectée). L'ermite Ogrin les convainc de se réconcilier avec Marc.",
    chars:["Tristan","Iseult la Blonde","Roi Marc","Ogrin l'Ermite","Le Nain Frocin (traître)","Gouvernal"],
    events:["Exil de Tristan et Iseult dans la forêt","Vie sauvage (3 ans)","Découverte par Marc — l'épée entre eux","Rencontre avec Ogrin l'Ermite","Réconciliation et retour à la cour de Marc"],
    sources:["Béroul, Tristan (c.1150–1200)","Gottfried von Strassburg, Tristan (c.1210)"] },

  { id:31, name:"Irlande — Pays d'Iseult", lat:53.349, lng:-6.260, cat:"tristan",
    region:"Irlande",
    desc:"Patrie d'Iseult la Blonde, fille du Roi Gormond et de la Reine d'Irlande. Tristan y est soigné de la blessure empoisonnée du Morholt (qu'il a lui-même tué). Reconnu, il plaide pour Marc et emporte Iseult. La Reine prépare le philtre destiné aux époux — bu par erreur sur le bateau.",
    chars:["Iseult la Blonde","Roi d'Irlande (Gormond)","Reine d'Irlande (préparatrice du philtre)","Morholt (champion irlandais, oncle d'Iseult, tué par Tristan)","Brangien (suivante)"],
    events:["Guérison de Tristan par Iseult (blessure empoisonnée)","Combat victorieux de Tristan contre le Morholt","Révélation de l'identité de Tristan","Demande en mariage d'Iseult pour le Roi Marc","Préparation du philtre d'amour"],
    sources:["Béroul, Tristan","Thomas de Bretagne, Tristan","Gottfried von Strassburg, Tristan","Prose Tristan (XIIIe s.)"] },

  { id:32, name:"Bretagne — Mort de Tristan", lat:47.903, lng:-1.677, cat:"tristan",
    region:"Bretagne, France",
    desc:"Tristan, exilé, épouse Iseult aux Blanches Mains, fille du Roi Hoël, par ressemblance du nom. Mortellement blessé par une lance empoisonnée, il fait appeler Iseult la Blonde (voile blanche si elle vient, noire si non). Jalouse, Iseult aux Blanches Mains dit 'voile noire'. Tristan meurt. Iseult la Blonde arrive trop tard, se couche sur lui et meurt à son tour.",
    chars:["Tristan","Iseult aux Blanches Mains","Roi Hoël (Bretagne)","Kaherdin / Cariado (frère)","Iseult la Blonde (arrive trop tard)","Gouvernal"],
    events:["Mariage de Tristan avec Iseult aux Blanches Mains","Blessure mortelle de Tristan","La convention de la voile blanche ou noire","Mensonge d'Iseult aux Blanches Mains (voile noire)","Mort de Tristan","Mort d'Iseult la Blonde (de douleur)","Enterrement côte à côte — les deux plantes s'enlacent"],
    sources:["Thomas de Bretagne, Tristan (c.1155–1185)","Gottfried von Strassburg, Tristan (c.1210)","Saga norroise Tristrams saga ok Ísondar (XIIIe s.)"] },

  { id:33, name:"Lyonesse (Îles Scilly)", lat:49.920, lng:-6.300, cat:"tristan",
    region:"Mer de Cornouailles (terre mythique)",
    desc:"Lyonesse : terre légendaire engloutie entre les Cornouailles et les Îles Scilly. Patrie de Tristan et de son père Méliodas selon certaines versions. La tradition cornouaillaise médiévale (Lethowsow) évoque une vraie submersion. Tristan serait le dernier survivant de cette terre perdue.",
    chars:["Tristan","Méliodas (père de Tristan)","Roi de Lyonesse"],
    events:["Origine légendaire de Tristan","Submersion de Lyonesse","Mythe de la terre engloutie"],
    sources:["Romances tristaniennes médiévales","Tradition cornouaillaise (Lethowsow / Lyonesse)","Malory, Le Morte d'Arthur"] },

  // ── GAUVAIN / GAWAIN ──────────────────────────────────────
  { id:34, name:"Orkney (Orcanie)", lat:58.987, lng:-2.960, cat:"gawain",
    region:"Îles Orcades, Écosse",
    desc:"Royaume du Roi Lot (Loth) et de la Reine Morgause (demi-sœur d'Arthur). Patrie de : Gauvain / Gawain, Agravain, Gaheris, Gareth et Mordred (fils incestueux d'Arthur avec Morgause). C'est d'ici que sont issus les membres les plus tragiques de la Table Ronde.",
    chars:["Roi Lot / Loth","Morgause (demi-sœur d'Arthur)","Gawain / Gauvain","Agravain","Gaheris","Gareth (Beau-Mains)","Mordred"],
    events:["Naissance des fils de Lot","Cour du Roi Lot","Naissance de Mordred (fils incestueux d'Arthur et Morgause)","Tentative de noyade des enfants ordonnée par Arthur"],
    sources:["Geoffrey de Monmouth, Historia Regum Britanniae","Cycle Vulgate, La Mort le Roi Artu","Malory, Le Morte d'Arthur","Triades galloises"] },

  { id:35, name:"Lothian — Château des Pucelles", lat:55.953, lng:-3.188, cat:"gawain",
    region:"Lothian, Écosse (Édimbourg)",
    desc:"Lothian (Lothien), royaume du Roi Lot situé autour d'Édimbourg. Le 'Château des Pucelles' (Castel of Maidens) — probablement la citadelle d'Édimbourg — est un lieu de quête récurrent dans les romances arthuriennes. Gauvain y accomplit des aventures.",
    chars:["Gauvain / Gawain","Lancelot","Roi Lot","Morgause"],
    events:["Quêtes au Château des Pucelles","Campagnes d'Arthur en Écosse","Royaume de Lothian"],
    sources:["Cycle Vulgate, Lancelot-Graal","Malory, Le Morte d'Arthur","Geoffrey de Monmouth"] },

  { id:36, name:"Chapelle Verte (Lud's Church)", lat:53.187, lng:-2.002, cat:"gawain",
    region:"Staffordshire / Peak District, Angleterre",
    desc:"La Chapelle Verte où Gauvain doit se présenter à Nouvel An pour recevoir le coup de hache du Chevalier Vert. Identifiée avec Lud's Church, une gorge profonde verdoyante dans les collines du Staffordshire. Le château de Bertilak (Hautdesert) se trouve à proximité.",
    chars:["Gauvain / Gawain","Chevalier Vert (Bertilak de Hautdesert)","Dame Bertilak","Morgan le Fay (orchestre le tout en coulisses)"],
    events:["Jeu de la décapitation à la cour d'Arthur","Voyage de Gauvain vers la Chapelle Verte","Épreuve de chasteté chez Bertilak (ceinture verte)","Coup de hache — cicatrice symbolique","Révélation : Bertilak = Chevalier Vert","Révélation du rôle de Morgan le Fay"],
    sources:["Sir Gawain and the Green Knight (c.1375–1400, auteur du Cotton Nero manuscrit)"] },

  // ── QUÊTE DU GRAAL ─────────────────────────────────────────
  { id:37, name:"Corbenic / Château du Graal", lat:51.800, lng:-2.600, cat:"grail",
    region:"Bretagne insulaire (localisation symbolique)",
    desc:"Corbenic, château du Roi Pêcheur (Roi Méhaigné / Amfortas), gardien du Saint Graal. La question non posée par Perceval — 'Qui sert-on du Graal ?' / 'Quel est ton mal ?' — aurait guéri le roi blessé. Galahad y accomplit la Quête. Elaine de Corbenic y séduit Lancelot (nuit magique) — d'où naît Galahad.",
    chars:["Perceval / Parzival","Galahad","Bohort","Roi Pêcheur (Amfortas / Anfortas)","Elaine de Corbenic (mère de Galahad)","Lancelot","Joseph d'Arimathie"],
    events:["Perceval rate la question (1ère visite)","Nuit de Lancelot et Elaine (conception de Galahad)","Accomplissement de la Quête par Galahad","Guérison du Roi Pêcheur","Vision des mystères du Graal","Disparition du Graal de Bretagne"],
    sources:["Chrétien de Troyes, Perceval ou le Conte du Graal (c.1182, inachevé)","Wolfram von Eschenbach, Parzival (c.1200–1210)","Cycle Vulgate, La Queste del Saint Graal (c.1215–1220)","Robert de Boron, Joseph d'Arimathie (c.1200)","Perlesvaus / Le Haut Livre du Graal (c.1200–1210)","Malory, Le Morte d'Arthur (Livre XIII–XVII)"] },

  { id:38, name:"Galles — Enfance de Perceval", lat:52.130, lng:-3.783, cat:"grail",
    region:"Galles centrale",
    desc:"Perceval est élevé isolément en forêt galloise par sa mère veuve, à l'abri du monde guerrier qui lui a pris son père et ses frères. Sa naïveté légendaire ('Pur Fol' — le Parfait Idiot) est le ressort de son conte. La vue de chevaliers déclenche son départ vers la cour d'Arthur.",
    chars:["Perceval","La Mère veuve de Perceval","Blanchefleur (aimée de Perceval)"],
    events:["Enfance sauvage de Perceval","Première vue des chevaliers","Départ pour la cour d'Arthur"],
    sources:["Chrétien de Troyes, Perceval (c.1182)","Wolfram von Eschenbach, Parzival (c.1200)","Perlesvaus","Didot-Perceval"] },

  { id:39, name:"Sarras — Cité mystique", lat:38.110, lng:13.350, cat:"grail",
    region:"Orient mystique — positionné symboliquement en Méditerranée (réf. Jérusalem)",
    desc:"Sarras : cité céleste et mystique, situé dans les textes 'aux portes de l'Orient'. Galahad, Perceval et Bohort y conduisent le Saint Graal à son ultime destination. Galahad y est couronné roi et meurt en extase divine. Perceval y meurt ermite. Bohort seul revient témoigner en Bretagne. Placé symboliquement en Méditerranée sur cette carte — sa localisation réelle est mystique, assimilée à Jérusalem ou à une cité céleste hors du monde.",
    chars:["Galahad","Perceval","Bohort","Joseph d'Arimathie (fils, Josephé)","Ange porteur du Graal"],
    events:["Voyage maritime du Graal vers l'Orient","Couronnement de Galahad roi de Sarras","Mort mystique de Galahad (extase divine)","Mort de Perceval (ermite)","Retour solitaire de Bohort en Bretagne"],
    sources:["Cycle Vulgate, La Queste del Saint Graal (c.1215–1220)","Malory, Le Morte d'Arthur (Livre XVII)"] },

  { id:40, name:"Dinas Bran — Château du Graal gallois", lat:52.978, lng:-3.153, cat:"grail",
    region:"Denbighshire, Galles du Nord",
    desc:"Ruines spectaculaires de Dinas Bran, colline surplombant Llangollen. Proposé comme site du Graal (Corbenic) par Norma Lorre Goodrich. Dans le Mabinogion, le Roi Bran (Bendigeidfran) possède un chaudron magique de résurrection — ancêtre mythique du Graal.",
    chars:["Bran le Béni / Bendigeidfran (Roi mythique)","Perceval (association)"],
    events:["Légende du Chaudron de Bran (résurrection)","Connexion mythique galloise au Graal","Site candidat pour Corbenic"],
    sources:["Mabinogion, Branwen ferch Llŷr","Perlesvaus (connexion à Bran)","Norma Lorre Goodrich, King Arthur (1986)"] },

  // ── MORDRED ────────────────────────────────────────────────
  { id:41, name:"Dover — Retour d'Arthur", lat:51.127, lng:1.313, cat:"mordred",
    region:"Kent, Angleterre",
    desc:"Mordred attend Arthur à Dover lors de son retour de France (guerre contre Lancelot). Première bataille de la guerre civile finale. Gauvain est mortellement blessé lors du débarquement et meurt ici, dictant à Arthur une lettre de réconciliation avec Lancelot — non reçue à temps.",
    chars:["Arthur","Mordred (chef rebelle)","Gauvain (mortellement blessé ici)","Lancelot (absent, en France)"],
    events:["Bataille de Dover — premier affrontement de la guerre civile","Mort de Gauvain (blessure rouverte)","Lettre de Gauvain à Lancelot pour la paix","Mordred contraint de battre en retraite"],
    sources:["Malory, Le Morte d'Arthur (Livre XXI)","Cycle Vulgate, La Mort le Roi Artu"] },

  // ── MORGAN LE FAY ──────────────────────────────────────────
  { id:42, name:"Val sans Retour (Brocéliande)", lat:47.990, lng:-2.100, cat:"morgan",
    region:"Forêt de Paimpont, Bretagne",
    desc:"Vallée enchantée créée par Morgan le Fay dans Brocéliande pour emprisonner les chevaliers infidèles en amour. Seul Lancelot — dont l'amour absolu pour Guinevere est sans faille — peut en briser l'enchantement. Site touristique actuel en forêt de Paimpont.",
    chars:["Morgan le Fay","Lancelot (libérateur)","Chevaliers infidèles (prisonniers indéfinis)"],
    events:["Création du Val sans Retour par Morgan","Emprisonnement de chevaliers infidèles","Libération par Lancelot (amour absolu)","Colère de Morgan contre Lancelot"],
    sources:["Cycle Vulgate, Lancelot en prose","Prose Lancelot"] },

  { id:43, name:"Glastonbury Tor — Avalon de Morgan", lat:51.144, lng:-2.699, cat:"morgan",
    region:"Somerset, Angleterre",
    desc:"Le Tor de Glastonbury : pyramide mystique qui émergeait des marécages au Moyen Âge, formant une île. Dans la Vita Merlini de Geoffrey, Morgan le Fay règne ici sur neuf sœurs et soigne Arthur blessé. Lieu de pouvoir celtique préhistorique, associé à la Déesse.",
    chars:["Morgan le Fay","Ses neuf sœurs","Arthur (soigné ici)","Barinthus (pilote du bateau)","Dame du Lac"],
    events:["Règne de Morgan sur l'île d'Avalon","Soins prodigués à Arthur mourant","Attente du retour d'Arthur — Rex Quondam, Rexque Futurus"],
    sources:["Geoffrey de Monmouth, Vita Merlini (c.1150)","Giraldus Cambrensis","Tradition populaire arthurienne"] },

  { id:44, name:"Morgause — Lothian / Orkney", lat:55.940, lng:-3.200, cat:"morgan",
    region:"Lothian / Orkney, Écosse",
    desc:"Morgause (Morgause d'Orkney), demi-sœur d'Arthur et épouse du Roi Lot, est l'autre figure maternelle et tragique de la geste arthurienne. Sa nuit avec Arthur (par ignorance du lien de parenté) engendre Mordred. Elle sera tuée par son fils Gaheris qui la surprend au lit avec Lamorak.",
    chars:["Morgause","Roi Lot (époux)","Arthur (inceste involontaire)","Mordred (fils)","Gaheris (fils meurtrier)","Lamorak (amant, tué par Gaheris)"],
    events:["Nuit de Morgause et Arthur (conception de Mordred)","Règne de Lothian et Orkney","Liaison avec Lamorak","Mort de Morgause tuée par Gaheris"],
    sources:["Cycle Vulgate, La Mort le Roi Artu","Malory, Le Morte d'Arthur","Post-Vulgate, Suite du Merlin"] }
];

const INSET_IDS = new Set([15, 39]); // Rome & Sarras → encarts SVG
