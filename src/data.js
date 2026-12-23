const m=(id,icon,title,cards,quiz)=>({id,icon,title,cards,quiz})
export default [
m('pas','🦺','Protéger, alerter',[
['Protéger d’abord',['Repérez le danger (trafic, feu, gaz, électricité) avant d’approcher.','Supprimez-le sans risque, sinon balisez et restez à distance.','Courant électrique : coupez-le avant de toucher la victime.','Danger réel, immédiat, impossible à supprimer : tirez la victime à l’abri par les poignets ou les chevilles, sans vous exposer.','Maux de tête à plusieurs dans un local : pensez au monoxyde de carbone, sortez, appelez le 18.']],
['Alerter',['15 SAMU, 18 pompiers, 112 en Europe, 114 par SMS si vous ne pouvez pas entendre ou parler.','Dites où, quoi, combien de victimes, leur état.','Haut-parleur, et ne raccrochez pas avant qu’on vous le demande.']]],
[['Accident de vélo sur la route. Votre premier réflexe ?',['Relever le cycliste','Sécuriser la zone','Lui donner à boire'],1,'Un sur-accident ferait d’autres victimes, dont vous.'],
['Vous êtes plusieurs. Comment s’organiser ?',['Chacun appelle les secours','Tous entourent la victime','Confier une tâche à chaque personne désignée'],2,'« Vous, en bleu, appelez le 15 » évite que chacun attende les autres.']]),
m('sang','🩸','Saignement abondant',[
['Comprimer',['Appuyez fort sur la plaie avec un tissu, sans relâcher.','Sans matériel : main protégée par un sac plastique, ou la victime appuie elle-même.','Allongez-la, couvrez-la, appelez le 15.','Objet planté : ne le retirez pas.','Réchauffez la victime : le froid aggrave le saignement.']],
['Garrot',['Si la compression d’un membre est impossible ou inefficace.','5 à 7 cm au-dessus de la plaie, jamais sur une articulation.','Sans garrot : lien large et solide, serré avec un bâton.','Notez l’heure. Ne le desserrez jamais.']],
['Saignement de nez',['Assis, tête penchée en avant.','Se moucher, puis pincer les narines 10 minutes.']]],
[['Une plaie à la cuisse saigne à flots. Que faites-vous ?',['J’appuie dessus','Je désinfecte','Je surélève et j’attends'],0,'La compression directe est le geste prioritaire.'],
['Le garrot est posé. Après 10 minutes ?',['Je le desserre un peu','Je le laisse serré','Je le cache sous une couverture'],1,'Seuls les secours le retirent. Il doit rester visible.']]),
m('etouf','😮','Étouffement',[
['Adulte et enfant de plus d’un an',['S’il tousse : encouragez-le, ne tapez pas.','S’il ne peut plus parler, tousser ni respirer : 1 à 5 claques dans le dos, buste penché.','Puis 5 compressions abdominales. Alternez.','Femme enceinte ou ventre impossible à entourer : compressions sur la poitrine.']],
['Nourrisson de moins d’un an',['1 à 5 claques dans le dos, tête plus basse que le corps.','Puis 5 compressions avec les deux pouces, mains autour du thorax.','Jamais de compressions abdominales.','S’il perd connaissance : appelez et réanimez.']]],
[['Au restaurant, un homme tousse fort et devient rouge.',['Claques dans le dos','Je l’encourage à tousser','Un verre d’eau'],1,'La toux est le plus efficace tant qu’elle est possible.'],
['Un bébé de 8 mois s’étouffe, sans pouvoir tousser.',['Compressions abdominales','Doigt au fond de la bouche','Claques dans le dos puis compressions thoraciques'],2,'L’abdomen d’un nourrisson est trop fragile.']]),
m('pls','🛌','Inconscient qui respire',[
['Vérifier',['Il ne répond pas et ne réagit pas au toucher.','Basculez la tête en arrière, menton levé.','Regardez et écoutez la respiration, 10 secondes maximum.','Après un traumatisme ou sans cause connue : laissez sur le dos, voies aériennes libérées. Tournez seulement si vomissements.']],
['Position latérale de sécurité',['Il respire normalement : tournez-le sur le côté, bouche vers le sol.','Femme enceinte : sur le côté gauche.','Appelez le 15 et surveillez la respiration.','Bras de votre côté à angle droit, dos de l’autre main contre la joue.','Relevez le genou opposé et tirez dessus pour faire rouler.','Ouvrez la bouche sans bouger la tête.']]],
[['Il est inconscient et respire normalement.',['PLS et appel au 15','Massage cardiaque','Je l’assois'],0,'La PLS évite l’étouffement par la langue ou le vomi.']]),
m('rcp','❤️','Arrêt cardiaque',[
['Reconnaître et alerter',['Il ne réagit pas et ne respire pas, ou anormalement (râles, hoquets).','Appelez le 15 en haut-parleur. À plusieurs : un appelle et cherche un défibrillateur (DAE).']],
['Masser',['Mains au centre de la poitrine, bras tendus.','Enfoncez de 5 à 6 cm, 100 à 120 fois par minute.','Formé : 30 compressions, 2 insufflations. Sinon massez sans arrêt.','À plusieurs, relayez-vous toutes les 2 minutes.']],
['Défibrillateur',['Allumez-le et suivez la voix.','Électrodes sur la peau nue et sèche.','Personne ne touche pendant l’analyse et le choc.']],
['Insufflations, enfant et nourrisson',['Insufflation : tête basculée (neutre chez le nourrisson), 1 seconde, la poitrine doit se soulever.','Commencez par les compressions, puis 15 pour 2 insufflations.','Nourrisson : deux pouces, mains autour du thorax, environ 4 cm.','Enfant : un tiers de l’épaisseur du thorax.','Sans savoir ou pouvoir insuffler : massez en continu.']]],
[['Il ne répond pas et pousse de rares râles.',['Il respire : PLS','Arrêt cardiaque : j’appelle et je masse','J’attends'],1,'Ces râles (gasps) ne sont pas une respiration.'],
['Quel rythme de compressions ?',['60 par minute','160 par minute','100 à 120 par minute'],2,'Aidez-vous du métronome de la leçon.'],
['Le DAE arrive pendant que vous massez à deux.',['On pose les électrodes sans arrêter de masser','On finit 10 minutes d’abord','On attend les pompiers'],0,'Chaque minute compte.']]),
m('brul','🔥','Brûlures et traumatismes',[
['Brûlure',['Refroidissez à l’eau tempérée au moins 10 minutes, idéalement 20.','Retirez bijoux et vêtements non collés.','Appelez le 15 si cloques plus grandes que la moitié de la paume, visage, mains, articulations, brûlure chimique ou électrique.','Ni beurre, ni glace, ne percez pas.','Brûlure qui fait le tour du cou ou d’un membre : grave.','Électrique : coupez le courant avant de toucher, puis arrosez.','Fumées ou produit inhalé : sortez sans vous exposer, 15 ou 18.']],
['Traumatisme',['Demandez fermement de ne pas bouger la partie atteinte. Ne tenez pas la tête.','Appelez le 15, couvrez, surveillez.','Coup à la tête avec vomissements ou somnolence : 15.']]],
[['Eau bouillante sur l’avant-bras.',['Des glaçons','De l’eau tempérée qui coule','Du dentifrice'],1,'La glace aggrave la lésion.'],
['Tombé d’une échelle, il a mal au cou.',['Je l’aide à se lever','Je le mets en PLS','Je lui demande de ne pas bouger et j’appelle'],2,'Il faut protéger la colonne vertébrale.']]),
m('mal','🧠','Malaises et autres urgences',[
['Malaise',['Mettez au repos, demandez depuis quand, les traitements, les antécédents.','Douleur dans la poitrine : position demi-assise, 15 immédiatement.','Allergie grave : stylo d’adrénaline, puis 15.','Signes d’alerte : douleur à la poitrine, visage déformé, fièvre, sueurs abondantes. Au moindre doute, 15.']],
['AVC : pensez VITE',['Visage paralysé, Inertie d’un membre, Trouble de la parole : En urgence, 15.','Notez l’heure de début, même si les signes disparaissent.']],
['Convulsions, poison, chaleur, froid',['Convulsions : écartez les objets, rien dans la bouche, PLS après.','Intoxication : ne faites pas vomir, appelez le 15 ou un centre antipoison.','Coup de chaleur : refroidissez et appelez le 15.','Hypothermie : abritez, retirez le mouillé, couvrez.']]],
[['Sa bouche est déviée, puis tout redevient normal.',['J’appelle quand même le 15','Il se repose','On verra la semaine prochaine'],0,'Un AVC transitoire annonce souvent un AVC grave.'],
['Une crise convulsive commence.',['Je le maintiens','J’écarte les objets autour','Je mets une cuillère dans sa bouche'],1,'On protège sans entraver.']])
,m('plaie','🩹','Plaies et amputation',[
['Plaie simple ou grave',['Grave si profonde, étendue, avec objet planté, ou au thorax, à l’abdomen, à l’œil : 15.','Position : assis si gêne à respirer, allongé jambes fléchies pour le ventre.','Simple : lavez à l’eau et au savon, protégez, vérifiez le vaccin antitétanique.','Rougeur, chaleur ou fièvre ensuite : consultez.']],
['Partie amputée ou arrachée',['Comprimez puis posez un pansement compressif, même sans saignement.','Emballez la partie dans un tissu propre humide, dans un sac étanche.','Placez ce sac dans de la glace. Notez nom et heure.']]],
[['Un doigt est sectionné. Où le mettre ?',['Directement sur la glace','Tissu humide, sac étanche, puis sac dans la glace','Dans un verre d’eau'],1,'Le froid sans contact direct préserve le doigt.']]),
m('prev','🏠','Prévenir et se préparer',[
['Accidents du quotidien',['Chutes : dégagez les passages, éclairez, tapis fixés.','Feu : détecteur de fumée, casseroles surveillées.','Enfants : produits et médicaments hors de portée, jamais seuls au bain.']],
['Alerte aux populations',['Sirène : 3 fois 1 minute 41 qui monte et descend.','Mettez-vous à l’abri, fermez tout, écoutez la radio, suivez les consignes.','Ne téléphonez pas sans urgence. Préparez un kit : eau, lampe, radio, papiers, médicaments.']]],
[['La sirène d’alerte retentit. Que faites-vous ?',['Je vais chercher les enfants à l’école','J’appelle mes proches','Je me mets à l’abri et j’écoute la radio'],2,'Les enseignants protègent les enfants. Les lignes restent libres.']])
]
