INSERT INTO exam (year, title)
VALUES (2020, '2020 m. istorijos valstybinis brandos egzaminas');

INSERT INTO task (
    exam_id, type, task_number, display_order, max_score,
    period_year, text, context_text
)
SELECT e.id, 'TEST', q.task_number, q.position, 1,
       q.period_year, q.question_text, q.context_text
FROM exam e
CROSS JOIN (VALUES
    ('01', 1, '1990-dabar',
     'Kam pagal 1992 m. Lietuvos Respublikos Konstituciją priklauso suverenitetas?', NULL),

    ('02', 2, '1990-dabar',
     'Kuris cenzas pagal 1992 m. Lietuvos Respublikos Konstituciją yra taikomas kandidatui į Lietuvos Respublikos Prezidento pareigas?', NULL),

    ('03', 3, '1990-dabar',
     'Seimas pagal 1992 m. Lietuvos Respublikos Konstituciją:', NULL),

    ('04', 4, 'Viduramžiai',
     'Kuriuo skaičiumi žemėlapyje pažymėta Žalgirio mūšio vieta?', NULL),

    ('05', 5, 'XVI a.',
     'Kurioje iš šių valstybių neįsitvirtino protestantizmas?', NULL),

    ('06', 6, 'XVI a.',
     'Pasirinkite teisingą šių įvykių chronologinę seką.',
     $$1. Liublino unijos sudarymas.
2. Martyno Mažvydo „Katekizmo“ išleidimas.
3. Pirmojo Lietuvos Statuto išleidimas.
4. Vilniaus universiteto įsteigimas.$$),

    ('07', 7, 'XVI a.',
     'Stepono Batoro valdymo metais buvo:', NULL),

    ('08', 8, 'XVIII a.',
     'Kam valdant Prancūziją buvo priimta Žmogaus ir piliečio teisių deklaracija?', NULL),

    ('09', 9, 'XVIII a.',
     'Kuri istorinė asmenybė išplėtojo trijų valdžių atskyrimo sampratą?', NULL),

    ('10', 10, 'XVIII a.',
     'Kuris teiginys apie 1791 m. Gegužės 3-iosios konstituciją yra klaidingas?', NULL),

    ('11', 11, 'XV-XVI a.',
     'Kuri Renesanso asmenybė darbavosi inžinerijos, dailės, anatomijos, astronomijos, matematikos, kartografijos srityse?', NULL),

    ('12', 12, 'XVIII a.',
     'Jakobinams atėjus į valdžią Prancūzijoje:', NULL),

    ('13', 13, 'XIX a.',
     'Vienos kongreso metu buvo nutarta:', NULL),

    ('14', 14, 'XIX a.',
     'Otas fon Bismarkas Vokietiją suvienijo:', NULL),

    ('15', 15, 'XIX a.',
     'Kuris procesas prasidėjo pramonės perversmo metu?', NULL),

    ('16', 16, '1917-1940',
     'Kuris JAV prezidentas kėlė Tautų Sąjungos įkūrimo idėją?', NULL),

    ('17', 17, '1917-1940',
     'Kuri politinė partija palaikė 1926 m. gruodžio 17 d. perversmą Lietuvoje?', NULL),

    ('18', 18, '1917-1940',
     'Kokia yra pagrindinė 1921 m. karikatūros mintis apie Vokietijos reparacijų mokėjimą?', NULL),

    ('19', 19, '1917-1940',
     'Su kuria valstybe 1938 m. Lietuva neturėjo sienos?', NULL),

    ('20', 20, '1917-1940',
     'Antano Smetonos autoritarinio valdymo metais:', NULL),

    ('21', 21, '1917-1940',
     'Kuriuo skaičiumi žemėlapyje pažymėtoje valstybėje XX a. ketvirtąjį dešimtmetį buvo išsaugotas demokratinis valdymas?', NULL),

    ('22', 22, '1939-1945',
     'Kuriame tarptautiniame susitikime V. Čerčilis kartu su J. Stalinu ir F. Ruzveltu sprendė pasaulio ateitį po Antrojo pasaulinio karo?', NULL),

    ('23', 23, '1945-1990',
     'Kurio konflikto, vykusio Šaltojo karo metais, galimos pasekmės pavaizduotos karikatūroje „Susitikimas ledynmetį“?', NULL),

    ('24', 24, '1944-1953',
     'Kuriame dokumente yra šie žodžiai?',
     '„[...] prisidėdama prie kitų tautų pastangų sukurti pasaulyje teisingumu ir laisve pagrįstą pastovią taiką, besiremiančią pilnutiniu įgyvendinimu tikrosios demokratijos principų, išplaukiančių iš krikščioniškosios moralės supratimo ir paskelbtų Atlanto chartoje, Keturiose laisvėse, 12-oje Prezidento Trumeno punktų, Žmogaus teisių deklaracijoje ir kitose teisingumo ir laisvės deklaracijose, prašo visą demokratinį pasaulį pagalbos savo tikslams įgyvendinti“'),

    ('25', 25, '1945-1990',
     'Koks sovietinio gyvenimo aspektas pavaizduotas karikatūroje „Jogų stiliumi dirbate“?', NULL)
) AS q(task_number, position, period_year, question_text, context_text)
WHERE e.year = 2020
  AND e.title = '2020 m. istorijos valstybinis brandos egzaminas'
ORDER BY q.position;

INSERT INTO test_task_option (task_id, text, is_correct)
SELECT t.id, o.option_text, o.is_correct
FROM task t
JOIN exam e ON e.id = t.exam_id
JOIN (VALUES
    ('01', 1, 'Prezidentui.', FALSE),
    ('01', 2, 'Seimui.', FALSE),
    ('01', 3, 'Tautai.', TRUE),
    ('01', 4, 'Vyriausybei.', FALSE),

    ('02', 1, 'Išsilavinimo.', FALSE),
    ('02', 2, 'Lyties.', FALSE),
    ('02', 3, 'Sėslumo.', TRUE),
    ('02', 4, 'Turto.', FALSE),

    ('03', 1, 'įstatymo nustatyta tvarka teikia Lietuvos Respublikos pilietybę;', FALSE),
    ('03', 2, 'koordinuoja ministerijų ir kitų Vyriausybės įstaigų darbą;', FALSE),
    ('03', 3, 'Ministro Pirmininko teikimu skiria ir atleidžia ministrus;', FALSE),
    ('03', 4, 'sudaro Vyriausiąją rinkimų komisiją ir keičia jos sudėtį.', TRUE),

    ('04', 1, '1.', FALSE),
    ('04', 2, '2.', FALSE),
    ('04', 3, '3.', TRUE),
    ('04', 4, '4.', FALSE),

    ('05', 1, 'Anglijoje.', FALSE),
    ('05', 2, 'Ispanijoje.', TRUE),
    ('05', 3, 'Nyderlanduose.', FALSE),
    ('05', 4, 'Šveicarijoje.', FALSE),

    ('06', 1, '4, 3, 1, 2.', FALSE),
    ('06', 2, '3, 2, 1, 4.', TRUE),
    ('06', 3, '2, 3, 4, 1.', FALSE),
    ('06', 4, '1, 4, 2, 3.', FALSE),

    ('07', 1, 'pabaigtas Livonijos karas;', TRUE),
    ('07', 2, 'pasirašyta Kėdainių sutartis;', FALSE),
    ('07', 3, 'pradėta Valakų reforma;', FALSE),
    ('07', 4, 'priimtas Trečiasis Lietuvos Statutas.', FALSE),

    ('08', 1, 'Jakobinams.', FALSE),
    ('08', 2, 'Konsulatui.', FALSE),
    ('08', 3, 'Liudvikui XVI.', TRUE),
    ('08', 4, 'Napoleonui I.', FALSE),

    ('09', 1, 'Vladimiras Leninas.', FALSE),
    ('09', 2, 'Nikolo Makiavelis.', FALSE),
    ('09', 3, 'Šarlis de Monteskjė.', TRUE),
    ('09', 4, 'Maksimiljenas Robespjeras.', FALSE),

    ('10', 1, 'Atsisakyta liberum veto teisės.', FALSE),
    ('10', 2, 'Įtvirtinta konstitucinė monarchija.', FALSE),
    ('10', 3, 'Katalikybė paskelbta valstybine religija.', FALSE),
    ('10', 4, 'Panaikintos luominės privilegijos.', TRUE),

    ('11', 1, 'Johanas Gutenbergas.', FALSE),
    ('11', 2, 'Leonardas da Vinčis.', TRUE),
    ('11', 3, 'Mikalojus Kopernikas.', FALSE),
    ('11', 4, 'Nikolo Makiavelis.', FALSE),

    ('12', 1, 'atkurta konstitucinė monarchija;', FALSE),
    ('12', 2, 'įtvirtintas respublikinis valdymas;', TRUE),
    ('12', 3, 'katalikų religija paskelbta valstybine;', FALSE),
    ('12', 4, 'sustabdyti karai su užsienio valstybėmis.', FALSE),

    ('13', 1, 'atkurti Prancūzijoje respublikinį valdymą;', FALSE),
    ('13', 2, 'neleisti kilti revoliuciniam judėjimui;', TRUE),
    ('13', 3, 'pripažinti tautų apsisprendimo teisę;', FALSE),
    ('13', 4, 'skatinti demokratinį valdymą Europoje.', FALSE),

    ('14', 1, 'bendradarbiaudamas su britų imperija;', FALSE),
    ('14', 2, 'pasitelkęs Rusijos karinę pagalbą;', FALSE),
    ('14', 3, 'remdamasis Prūsijos karine galia;', TRUE),
    ('14', 4, 'susitaręs su Prancūzijos imperija.', FALSE),

    ('15', 1, 'Apšvieta.', FALSE),
    ('15', 2, 'Christianizacija.', FALSE),
    ('15', 3, 'Kontrreformacija.', FALSE),
    ('15', 4, 'Urbanizacija.', TRUE),

    ('16', 1, 'Džonas Kenedis.', FALSE),
    ('16', 2, 'Franklinas Ruzveltas.', FALSE),
    ('16', 3, 'Haris Trumenas.', FALSE),
    ('16', 4, 'Vudras Vilsonas.', TRUE),

    ('17', 1, 'Komunistų.', FALSE),
    ('17', 2, 'Krikščionių demokratų.', TRUE),
    ('17', 3, 'Socialdemokratų.', FALSE),
    ('17', 4, 'Valstiečių liaudininkų.', FALSE),

    ('18', 1, 'Nekeisti reparacijų.', FALSE),
    ('18', 2, 'Padidinti reparacijas.', FALSE),
    ('18', 3, 'Panaikinti reparacijas.', FALSE),
    ('18', 4, 'Sumažinti reparacijas.', TRUE),

    ('19', 1, 'Latvija.', FALSE),
    ('19', 2, 'Lenkija.', FALSE),
    ('19', 3, 'SSRS.', TRUE),
    ('19', 4, 'Vokietija.', FALSE),

    ('20', 1, 'įsteigtas Lietuvos universitetas;', FALSE),
    ('20', 2, 'nuteisti Klaipėdos krašto naciai;', TRUE),
    ('20', 3, 'pradėta žemės reforma;', FALSE),
    ('20', 4, 'vykdyta antisemitizmo politika.', FALSE),

    ('21', 1, '1.', FALSE),
    ('21', 2, '2.', TRUE),
    ('21', 3, '3.', FALSE),
    ('21', 4, '4.', FALSE),

    ('22', 1, 'Helsinkio konferencijoje.', FALSE),
    ('22', 2, 'Jaltos konferencijoje.', TRUE),
    ('22', 3, 'Paryžiaus taikos konferencijoje.', FALSE),
    ('22', 4, 'Vienos kongrese.', FALSE),

    ('23', 1, 'Berlyno blokados.', FALSE),
    ('23', 2, 'Karibų krizės.', TRUE),
    ('23', 3, 'Sukilimo Vengrijoje.', FALSE),
    ('23', 4, 'Vietnamo karo.', FALSE),

    ('24', 1, '1917 m. gruodžio 11-osios Lietuvos Tarybos akte.', FALSE),
    ('24', 2, '1918 m. vasario 16-osios Lietuvos Tarybos akte.', FALSE),
    ('24', 3, '1949 m. vasario 16-osios LLKS Tarybos deklaracijoje.', TRUE),
    ('24', 4, '1990 m. kovo 11-osios Aukščiausios Tarybos-Atkuriamojo Seimo akte.', FALSE),

    ('25', 1, 'Bedarbystė.', FALSE),
    ('25', 2, 'Rezistencija.', FALSE),
    ('25', 3, 'Savanorystė.', FALSE),
    ('25', 4, 'Vagiliavimas.', TRUE)
) AS o(task_number, position, option_text, is_correct)
ON o.task_number = t.task_number
WHERE e.year = 2020
AND e.title = '2020 m. istorijos valstybinis brandos egzaminas'
ORDER BY t.display_order, o.position;

INSERT INTO task_source (task_id, label, title, content)
SELECT t.id, 'Karikatūra', s.title, s.content
FROM task t
JOIN exam e ON e.id = t.exam_id
JOIN (VALUES
    ('18', '1921 m. karikatūra apie Vokietijos reparacijas',
     $$Ant vežimo krovinio užrašyta: „Neribotos reparacijos“. Ant arklio užrašyta: „Vokietija“.
       Didžiosios Britanijos ministras pirmininkas Deividas Loidas Džordžas ir Prancūzijos ministras pirmininkas Aristidas Brianas sako: „Galbūt arklys labiau pasiduotų raginamas, jeigu mes leistume jam atsistoti ant žemės.“$$),


     ('23', '„Susitikimas ledynmetį“',
          $$Ant kalno užrašyta: „Šaltasis karas“.
     Žmonės kalbasi: „Gal baikim bandyti kuokas?“$$),


     ('25', '„Jogų stiliumi dirbate“',
          'Virš durų užrašyta: „Sandėlis“.')
) AS s(task_number, title, content)
ON s.task_number = t.task_number
WHERE e.year = 2020
AND e.title = '2020 m. istorijos valstybinis brandos egzaminas';

INSERT INTO task_image (
    task_id, task_source_id, image_path, image_type, alt_text, caption
)
SELECT t.id, s.id, i.image_path, i.image_type, i.alt_text, i.caption
FROM task t
JOIN exam e ON e.id = t.exam_id
JOIN (VALUES
    ('04', '/images/tasks/2020/task-04-map.jpg', 'MAP',
     'LDK ir aplinkinių kraštų žemėlapis su keturiomis sunumeruotomis mūšių vietomis.',
     'LDK sienos valdant Vytautui'),

    ('18', '/images/tasks/2020/task-18-cartoon.jpg', 'CARTOON',
     'Karikatūra su arkliu, vežimu ir dviem žmonėmis.',
     '1921 m. karikatūra apie Vokietijos reparacijas'),

    ('21', '/images/tasks/2020/task-21-map.jpg', 'MAP',
     'Europos žemėlapis su keturiomis sunumeruotomis valstybėmis.',
     'Europa po Pirmojo pasaulinio karo'),

    ('23', '/images/tasks/2020/task-23-cartoon.jpg', 'CARTOON',
     'Karikatūra, kurioje du žmonės kalbasi prie kalno.',
     '„Susitikimas ledynmetį“'),

    ('25', '/images/tasks/2020/task-25-cartoon.jpg', 'CARTOON',
     'Karikatūra su žmonėmis prie sandėlio tvoros.',
     '„Jogų stiliumi dirbate“')
) AS i(task_number, image_path, image_type, alt_text, caption)
ON i.task_number = t.task_number
LEFT JOIN task_source s ON s.task_id = t.id AND s.label = 'Karikatūra'
WHERE e.year = 2020
AND e.title = '2020 m. istorijos valstybinis brandos egzaminas';


INSERT INTO task (
    exam_id, type, task_number, display_order, max_score,
    period_year, text, correct_answer_text, explanation
)
SELECT e.id, 'OPEN', q.task_number, q.position, q.max_score,
       q.period_year, q.question_text, q.answer_text, q.grading
FROM exam e
CROSS JOIN (VALUES
    ('26', 26, 2, 'Viduramžiai',
     'Nurodykite dvi ūkines veiklas, kuriomis galėjo užsiimti vienuoliai (A šaltinis).',
     'Galimi atsakymai: žemdirbystė, gyvulininkystė, savo rankų darbas.',
     'Po 1 balą už kiekvieną skirtingą teisingą atsakymą, daugiausia 2.'),

    ('27', 27, 2, 'Viduramžiai',
     'Remdamiesi žiniomis, nurodykite dar dvi veiklas, kuriomis, be ūkinių, viduramžiais užsiimdavo vienuolynai.',
     'Galimi atsakymai: steigė mokyklas; perrašinėjo knygas, rašė kronikas; suteikdavo prieglaudą piligrimams; šelpė vargšus ir rūpinosi ligoniais; vykdė misijas; užsiėmė praktiniais tyrimais.',
     'Po 1 balą už kiekvieną skirtingą teisingą atsakymą, daugiausia 2.'),

    ('28', 28, 2, 'Viduramžiai',
     'Kokios dvi vienuolių gyvenimo vertybės pabrėžiamos A šaltinyje?',
     'Galimi atsakymai: Dievo garbinimas, asketiškas gyvenimo būdas, darbštumas, regulos laikymasis.',
     'Po 1 balą už kiekvieną skirtingą teisingą atsakymą, daugiausia 2.'),

    ('29', 29, 2, 'Viduramžiai',
     'Kokios dvi priežastys paskatino vyskupą kreiptis į visuomenę (B šaltinis)?',
     'Galimi atsakymai: neramumai Paryžiaus universitete, abejojimas Bažnyčios tiesomis, žmonių klaidinimas.',
     'Po 1 balą už kiekvieną skirtingą teisingą atsakymą, daugiausia 2.'),

    ('30', 30, 2, 'Viduramžiai',
     'Dviem teiginiais paaiškinkite, kodėl B šaltinyje pateiktos studentų tezės prieštaravo katalikų mokymui.',
     $$1. Tezėse teigta, kad tiesa priklauso ne nuo Šventojo Rašto.
2. Tezėse nepripažintas Bažnyčios arba popiežiaus autoritetas.$$,
     'Po 1 balą už kiekvieną skirtingą teisingą teiginį, daugiausia 2.'),

    ('31', 31, 2, 'Viduramžiai',
     'Nurodykite dvi mokymo viduramžių universitetuose ypatybes.',
     'Galimi atsakymai: studijos vyko lotynų kalba; taikytas scholastinis mokymo metodas; mokymas rėmėsi religinėmis tiesomis; mokymo sistema rėmėsi triviumu ir kvadriviumu.',
     'Po 1 balą už kiekvieną skirtingą teisingą atsakymą, daugiausia 2.'),

    ('32', 32, 4, 'Viduramžiai',
     'Įvardykite architektūros stilius, kuriems priskiriamos C ir D šaltiniuose pavaizduotos bažnyčios. Palyginkite šiuos architektūros stilius, nurodydami du esminius jų skirtumus.',
     $$C šaltinis: gotika.
D šaltinis: romanika.

Galimi skirtumai:
- Romanikai būdingas masyvumas, o gotikai formų lengvumas ir kilimo į aukštį įspūdis.
- Romanikai būdingos pusiau apskritos arkos, o gotikai smailios arkos.
- Romanikai būdinga santūri puošyba (mozaika), o gotikai gausi puošyba (rozetės, skulptūros, vitražai).
- Romaninėms bažnyčioms būdinga gynybinė paskirtis, o gotikinėms ne.$$,
     'Po 1 balą už kiekvieną teisingai įvardytą stilių ir už kiekvieną iš dviejų skirtingų teisingų palyginimų. Daugiausia 4 balai.'),

    ('33', 33, 3, 'Viduramžiai',
     'Apibūdinkite vienuolynų, universitetų ir bažnytinės architektūros reikšmę viduramžių visuomenei.',
     $$Vienuolynai puoselėjo visuomenės išsilavinimą, iškėlė dvasinio gyvenimo vertę, kėlė ūkinę kultūrą.
Universitetai atgaivino antikos palikimą, padėjo pagrindus tobulesniam krašto valdymui, plėtė išsilavinusių žmonių ratą.
Bažnytinė architektūra stiprino žmonių tikėjimą ir sutelkė geriausias menininkų jėgas statybai ir puošybai.$$,
     'Po 1 balą už teisingai apibūdintą kiekvienos iš trijų sričių reikšmę. Daugiausia 3 balai.'),

    -- 34-39: Abiejų Tautų Respublika
    ('34', 34, 4, 'XVIII a.',
     'Nurodykite dvi politines ir dvi ekonomines Abiejų Tautų Respublikos problemas, apie kurias kalba A šaltinio autorius.',
     $$Politinės: Rusijos įtakos stiprėjimas; svetimos kariuomenės ir jos vadų savivalė; karaliaus valdžios silpnėjimas; Seimo neveiklumas.
Ekonominės: finansų sistemos žlugimas; valstybės lėšų švaistymas; svetimos kariuomenės išlaikymas.$$,
     'Po 1 balą už kiekvieną skirtingą teisingą problemą. Įskaitomos ne daugiau kaip dvi politinės ir dvi ekonominės problemos.'),

    ('35', 35, 4, 'XVIII a.',
     'Kokius du karinės veiklos organizavimo būdus ir du kovinės dvasios stiprinimo būdus nurodo B šaltinio autorius?',
     $$Karinės veiklos organizavimas: vadų išsirinkimas; apsirūpinimas įvairiausiais ginklais; išdavikų persekiojimas.
Kovinės dvasios stiprinimas: tikėjimo vaidmens iškėlimas; tvirtybės ir nenuolaidžiavimo skatinimas kovoje su priešais.$$,
     'Po 1 balą už kiekvieną skirtingą teisingą būdą. Įskaitomi ne daugiau kaip du būdai iš kiekvienos grupės.'),

    ('36', 36, 2, 'XVIII a.',
     'C šaltinyje esama teiginių, neatitinkančių istorinės tikrovės. Nurodykite du tokius neatitikimus.',
     'Galimi atsakymai: gyventojams nebuvo parodyta gailestingumo ir atlaidumo; nebuvo pasitikėjimo Rusijos valdžia ar kariuomene; nebuvo užtikrinta tvarka, ramybė ir saugumas.',
     'Po 1 balą už kiekvieną skirtingą teisingai nurodytą neatitikimą, daugiausia 2.'),

    ('37', 37, 4, 'XVIII a.',
     'Įvardykite valstybes, kurioms po padalijimų atiteko Abiejų Tautų Respublikos teritorijos, žemėlapyje pažymėtos skaičiais 1, 2 ir 3. Kuriai iš šių valstybių atiteko to meto Abiejų Tautų Respublikos sostinė?',
     $$Skaičius 1: Austrijai.
Skaičius 2: Prūsijai.
Skaičius 3: Rusijai.
Sostinė atiteko Prūsijai.$$,
     'Po 1 balą už kiekvieną teisingai priskirtą valstybę ir už teisingai nurodytą valstybę, kuriai atiteko sostinė. Daugiausia 4 balai.'),

    ('38', 38, 3, 'XVIII a.',
     'Nurodykite tris Abiejų Tautų Respublikos reformas, kurios turėjo sustiprinti valstybę.',
     'Galimi atsakymai: uždraustas liberum veto; įteisinta konstitucinė monarchija arba priimta konstitucija; nutarta padidinti kariuomenę; uždraustos konfederacijos; įsteigta Edukacinė komisija.',
     'Po 1 balą už kiekvieną skirtingą teisingą reformą, daugiausia 3. Konstitucijos priėmimas ir konstitucinės monarchijos įteisinimas čia yra vienas atsakymas.'),

    ('39', 39, 2, 'XVIII a.',
     'Kokios esminės priežastys lėmė Abiejų Tautų Respublikos žlugimą? Nurodykite vieną vidaus ir vieną išorės priežastį.',
     $$Vidaus: pavėluotos valstybės reformos. Galima jas detalizuoti.
Išorės: stipresnė užsienio valstybių karinė galia.$$,
     '1 balas už teisingą vidaus priežastį ir 1 balas už teisingą išorės priežastį.'),

    -- 40-45: Vietnamo karas
    ('40', 40, 3, '1945-1990',
     'Nurodykite tris A šaltinio teiginius, paaiškinančius, kodėl buvo svarbu išsaugoti laisvą Vietnamą.',
     $$1. Reikėjo stabdyti komunizmo plitimą Azijoje.
2. Vietnamo ekonomika buvo svarbi visam Pietryčių Azijos regionui.
3. Laisvas Vietnamas įkvėpė kitas tautas siekti laisvės.$$,
     'Po 1 balą už kiekvieną skirtingą teisingą teiginį, daugiausia 3.'),

    ('41', 41, 3, '1945-1990',
     'Nurodykite tris B šaltinio teiginius, paaiškinančius Šiaurės Vietnamo poziciją kare su JAV.',
     'Galimi atsakymai: remti pietiečių patriotinę kovą prieš JAV; siekti, kad pietiečiai gintų šiauriečius; tęsti kovą iki galutinės pergalės; JAV intervenciją laikyti agresija; stiprinti draugiškus santykius su JAV.',
     'Po 1 balą už kiekvieną skirtingą teisingą teiginį, daugiausia 3.'),

    ('42', 42, 2, '1945-1990',
     'Palyginkite, kuo iš esmės skyrėsi JAV ir Šiaurės Vietnamo požiūris į politinę ir ekonominę Vietnamo ateitį.',
     $$Politinė ateitis: JAV numatė demokratinį valdymą, Šiaurės Vietnamas siekė komunistinės diktatūros.
Ekonominė ateitis: JAV atstovavo rinkos ekonomikos principams, Šiaurės Vietnamas diegė planinę ekonomiką.$$,
     'Po 1 balą už teisingą politinį ir ekonominį palyginimą. Daugiausia 2 balai.'),

    ('43', 43, 4, '1945-1990',
     'Paaiškinkite karikatūroje vaizduojamų mitų (domino teorija, monolitinis komunizmas ir garbinga taika) apie Vietnamo karą prasmę. Nurodykite pagrindinę karikatūros mintį.',
     $$Domino teorija: komunizmui įsitvirtinus vienoje šalyje, jis galėjo plisti į kaimynines šalis.
Monolitinis komunizmas: manyta, kad komunizmas visame pasaulyje ir visi komunistiniai režimai vienodi.
Garbinga taika: JAV siekė, kad sudarant taiką nebūtų pabrėžtas jos pralaimėjimas.
Pagrindinė mintis: JAV susikurti mitai iškreipė realios padėties suvokimą, įklampino šalį į ilgą ir daug aukų pareikalavusį karą arba buvo naudojami karui pateisinti.$$,
     'Po 1 balą už kiekvieno iš trijų mitų teisingą paaiškinimą ir už teisingą karikatūros pagrindinę mintį. Daugiausia 4 balai.'),

    ('44', 44, 2, '1945-1990',
     'Išskirkite dvi esmines JAV nesėkmės Vietname priežastis, kurias nurodo D šaltinio autorius.',
     $$1. Sėkmingos politikos Europoje principai paraidžiui taikyti kitokių sąlygų Azijos regionui.
2. JAV tikėjo savo vertybių universalumu ir neįvertino vietnamiečių mentaliteto bei istorinių tradicijų.$$,
     'Po 1 balą už kiekvieną skirtingą teisingą priežastį, daugiausia 2.'),

    ('45', 45, 4, '1945-1990',
     'Nurodykite, kokie buvo Vietnamo karo padariniai JAV ir kokie Vietnamui. Dviem teiginiais įvertinkite šio karo įtaką tarptautinei to meto padėčiai.',
     $$JAV: suskaldyta visuomenė, milžiniškos išlaidos arba smukęs tarptautinis autoritetas.
Vietnamui: karas nuniokojo šalį arba Pietų Vietnamas neteko savarankiškumo.
Tarptautinei padėčiai: komunizmas įsitvirtino Indokinijoje, bet už jos ribų toliau nebeplito; komunizmas kaip ideologija trumpam sustiprino pozicijas pasaulyje.$$,
     '1 balas už teisingą padarinį JAV, 1 balas už padarinį Vietnamui ir po 1 balą už du skirtingus teisingus teiginius apie tarptautinę padėtį.'),

    -- 46-51: Lietuvos valstybės atkūrimas
    ('46', 46, 2, '1945-1990',
     'Pateikite du A šaltinio teiginius, rodančius, kad rezoliucijoje Lietuvos suvereniteto samprata buvo apibrėžta nevienareikšmiškai.',
     $$1. Deklaruotas savarankiškas valstybės tvarkymas.
2. Santykiai su kitomis TSRS respublikomis grindžiami lenininiais federalizmo principais.$$,
     'Po 1 balą už kiekvieną iš dviejų teisingai nurodytų teiginių.'),

    ('47', 47, 4, '1945-1990',
     'Kokius du teigiamus ir du problemiškus A. Brazausko politinės veiklos bruožus nurodo B šaltinio autorius?',
     $$Teigiami: parėmė Sąjūdžio idėjas; atstovavo Lietuvos interesams santykiuose su Maskva arba atitolino SSRS reakcinių jėgų puolimą Lietuvoje.
Problemiški: stokojo ryžtingumo arba delsė priimti sprendimus; vykdė dvilypę politiką.$$,
     'Po 1 balą už kiekvieną skirtingą teisingą bruožą, daugiausia po du iš kiekvienos grupės.'),

    ('48', 48, 4, '1945-1990',
     'Kokius du teigiamus ir du problemiškus V. Landsbergio politinės veiklos bruožus nurodo C šaltinio autorius?',
     $$Teigiami: sėkminga užsienio politika; atkaklus Lietuvos nepriklausomybės siekis.
Problemiški: kai kurie politinės raiškos būdai buvo nepriimtini daliai visuomenės; sudėtingomis politinėmis aplinkybėmis ne visada sėkmingai sprendė šalies vidaus problemas.$$,
     'Po 1 balą už kiekvieną skirtingą teisingą bruožą, daugiausia po du iš kiekvienos grupės.'),

    ('49', 49, 3, '1945-1990',
     'Remdamiesi šaltiniais ir žiniomis, nurodykite, kuo skyrėsi A. Brazausko ir V. Landsbergio požiūris į Lietuvos valstybės atkūrimą. Paaiškinkite, kodėl šie skirtingi požiūriai buvo nevienareikšmiškai vertinami visuomenėje.',
     $$A. Brazauskas laikėsi nuosaikios politikos.
V. Landsbergis laikėsi ryžtingos pozicijos.
Paaiškinimas: vieni nerimavo dėl galimų ekonominių ir socialinių sunkumų, kiti tikėjo būtinybe atkurti nepriklausomybę.$$,
     'Po 1 balą už kiekvieno politiko poziciją ir už tinkamą visuomenės vertinimų paaiškinimą. Daugiausia 3 balai.'),

    ('50', 50, 2, '1945-1990',
     'Nurodykite dvi karikatūroje atsispindinčias mintis.',
     $$1. M. Gorbačiovas atkakliai siekė įgyvendinti savo politiką.
2. Baltijos šalių siekiai stabdė M. Gorbačiovo reformų įgyvendinimą.$$,
     'Po 1 balą už kiekvieną iš dviejų teisingai nurodytų minčių.'),

    ('51', 51, 4, '1945-1990',
     'Nurodykite dvi vidaus ir dvi išorės aplinkybes, lėmusias Lietuvos valstybės atkūrimą.',
     $$Vidaus aplinkybės: žmonės palaikė nepriklausomybės siekį; stipri valstybingumo tradicija žmonių sąmonėje; Sąjūdžio įkūrimas ir aktyvi veikla; nepasitenkinimas ekonominėmis problemomis.
Išorės aplinkybės: Vakarų visuomenės parama M. Gorbačiovo reformoms; Vakarų valstybių nesitaikstymas su diktatūriniu SSRS režimu; įvykiai Rytų Europos šalyse.$$,
     'Po 1 balą už kiekvieną skirtingą teisingą aplinkybę. Įskaitomos ne daugiau kaip dvi vidaus ir dvi išorės aplinkybės.')
) AS q(task_number, position, max_score, period_year, question_text, answer_text, grading)
WHERE e.year = 2020
AND e.title = '2020 m. istorijos valstybinis brandos egzaminas'
ORDER BY q.position;

INSERT INTO task_source (task_id, label, title, content, display_order)
SELECT t.id, s.label, s.title, s.content, s.position
FROM task t
JOIN exam e ON e.id = t.exam_id
JOIN (VALUES
    (26, 33, 'A šaltinis', 'Iš Bernardinų vienuolių ordino nuostatų',
     $$Visi mūsų vienuolynai turi būti kuriami Dangaus ir Žemės karalienės garbei ir ne tik miestuose, įtvirtintose vietovėse ar kaimuose [...]. Kad visi vienuolynai būtų vieningi, pirmiausia reikia, jog visi vienodai suprastų regulą ir nė per raidę nuo jos nenukryptų.

Rūbai tebūnie paprasti ir pigūs, be kailių ir apatinių, taip, kaip nurodyta reguloje, abitas, gobtuvas ir apsiaustas neturi būti iš viršaus plaušuoti, kasdieniai batai iš jaučio odos.

Valgiai vienuolyne visur ir visados tebūnie taisomi be mėsos ir riebalų, išimtis daroma tik sunkiam ligoniui ar samdiniui.

Vienuoliai privalo gyventi iš savo rankų darbo, žemdirbystės ir gyvulininkystės. Todėl savo reikalams galima turėti vandenų, pievų, dirvų [...]. Ūkio darbams atlikti galima arčiau ar toliau nuo vienuolyno laikyti vienkiemius.

Negalima statyti akmeninių varpinių, vietoj jų tik paprastus stogo bokštelius varpui.

Visas nereikalingas puošmenas – skulptūras, pastatus, kurie pažeidžia seną ordino garbingumą ir nesiderina su neturtu, mes draudžiame, išimtis daroma tik mūsų Išganytojo paveikslui.$$, 0),

    (26, 33, 'B šaltinis', 'Iš Paryžiaus vyskupo kreipimosi į visuomenę, kilus neramumams Paryžiaus universitete XIII a.',
     $$Kai kurie Paryžiaus menų studentai, peržengdami savo fakulteto ribas, drįsta dėstyti savo samprotavimus ir diskutuoti mokyklose apie kai kurias akivaizdžias ir nepakenčiamas klaidas, netgi ne klaidas, o kliedesius ir beprotiškas kvailystes, tarsi tai būtų paprasčiausiai akademinių diskusijų temos [...]. Iš tiesų jie teigia, kad šie dalykai yra teisingi, turint galvoje filosofijos sritis, bet yra klaidingi katalikų tikėjimo požiūriu, tarsi galėtų būti dvi priešingos tiesos ir egzistuoti tiesa pagonims filosofams, prieštaraujanti Šventojo Rašto tiesai [...]. Todėl, idant neprotingi plepalai nesuklaidintų paprastų žmonelių, išklausę teologijos mokytojų ir kitų išminčių nuomonės, griežtai uždraudžiame, kad tokios diskusijos vyktų, pasmerkiame šias klaidas visas kartu, atskirdami nuo Bažnyčios visus tuos, kurie jas dėstė iš dalies ar ištisai [...].

(Studentų tezės)
Pasaulio išmintis priklauso vien tik filosofams.
Mes neturime tikėti niekuo, kas nėra savaime žinoma ar negali būti išaiškinta, remiantis žinomais principais.
Žmogus neturi tenkintis tik vienu autoritetu, kad gautų patikimų žinių kuriuo nors klausimu.$$, 1),

    (34, 39, 'A šaltinis', 'Mykolas Kleopas Oginskis apie ATR padėtį karaliaus Stanislovo Augusto Poniatovskio laikais',
     $$Nelaimių, užgriuvusių Lenkiją [ATR] į sostą sėdus karaliui Stanislovui Augustui, virtinė nuteikė prieš jį didžiąją tautos dalį. Į jį imta žiūrėti kaip į Rusijos valios vykdytoją, nes iš jos buvo gavęs karūną. Manyta, kad jis nepakankamai energingas tada, kai jo garbė, tautos šlovė ir krašto išgelbėjimas reikalavo drąsos, veiklos ir begalinio atsidavimo tėvynės labui. Lenkijoje [ATR] nuolat buvo didžiulė svetimųjų kariuomenė, kurią teko išlaikyti, tos kariuomenės vadai arogantiškai elgėsi su krašto diduomene, vyko pilietinis karas, iš pačios sostinės 1768 metais buvo pagrobti vyskupai bei senatoriai ir išvežti į Rusijos gilumą. 1773 metais Lenkiją [ATR] pasidalijo, o 1775 metais visų nekenčiamas Seimas tą padalijimą patvirtino. Rusų pasiuntiniai tvarkėsi kaip panorėję, o karalius buvo priverstas visur jiems nusileisti. Seimas buvo neveiklus nuo pat krašto padalijimo. Finansų sistema žlugo, kariuomenė nebeturėjo jokios vertės. Kaltė dėl visų bėdų buvo suversta Stanislovui Augustui. Be to, jam buvo priekaištaujama, kad pasikvietė svetimšalių ir naikino viską, kas lenkiška, ir rodė pavyzdį savo tautoms, nes pernelyg pamėgo prabangą ir buvo švaistūnas.$$, 0),

    (34, 39, 'B šaltinis', 'Jokūbo Jasinskio atsišaukimas į Lietuvos gyventojus',
     $$Gerbiamieji piliečiai!

Tėvynė reikalauja visų jūsų apgynimo. Jūsų pačių interesas visus prie jos šaukia, ir tik aklas, nematydamas savo laimės ir saugumo, galėtų prie jos vėluotis. Siunčiu jums doriausius, kraštui ištikimus ir apie savo darbą nusimanančius karininkus ir įpareigoju jus tėvynės išsaugojimo vardan įvykdyti tuojau, kas seka:

1. Kuo greičiau suvažiuokite į savo (pavieto) sostinę, išsirinkite jūsų pasitikėjimo vertą vyrą, kurį aš vyriausiojo vado man duota galia patvirtinsiu pavieto generolu.

2. Šis tegul išleidžia visam pavietui skelbimą, kad visų luomų, kondicijų, dvarų žmonės tuojau apsiginkluotų savo namuose kiek galėdami šaunamuoju ginklu, kardu, ietimi arba paprasta dalge, užmauta ant ilgo koto, ir taip apsiginklavęs tegul laukia mano įsakymo išvykti. [...]

7. Įpareigoju ir prisaikdinu dvasiškiją, kad ji dažnais savo pamokslais tikintiesiems įkvėptų santaikos ir drausmės dvasią, be kurios niekas negali būti išganytas. Atėjo laikas, kada tikėjimas privalo labiausiai padėti prislėgtiems gyventojams. Jis turi būti jų pagalba, kaip iki šiol buvo jų šviesa. Be tėvynės nebėra altorių.

8. Pagaliau įspėju jus, garbingieji piliečiai. Laikas jau mesti širdies minkštumą, kuriuo visuomet mūsų kraštas didžiavosi. Persekio­kite išdavikus, jeigu kur nors pastebėsite; teiskite ir užmušinėkite visus, kurie, neįsirašę į pavieto generolo registrą, su ginklais pasirodytų jūsų apylinkėje. Tai yra žudikai, o ne tėvynės gynėjai, nelaukite teisingumo kardo, kuris dažnai pasiekia, bet visuomet pavėluotai. Jūsų galioje išgelbėti tėvynę, jeigu tik to norėsite. Norėkite arba ir jūs žūsite, jos griuvėsių užversti.$$, 1),

    (34, 39, 'C šaltinis', 'Iš Rusijos imperatorės Jekaterinos II 1794 m. įsako Lietuvos generalgubernatoriui Nikolajui Repninui',
     $$Mes ne kaip nugalėtoja, uždedanti jungą ginklu nugalėtoms tautoms, bet kaip tvirtai savo gailestingumą įgyvendinanti monarchė dovanojame visiems tos žemės gyventojams malonę bei atlaidumą ir teikiamės, kad jie pajustų paguodą po jiems tekusios priespaudos ir kad įsiviešpatautų ten tvarka, ramybė ir saugumas. [...] O tikresniam mūsų valdžios toje žemėje įsivyravimui [reikia] visiems gyventojams primygtinai įteigti patikinimą, kad mus pasiekiančioms aimanoms nuraminti, jų laimei ir gerovei, o taip pat pasitikėjimui mūsų sienomis ir Lietuvoje esančia Rusijos kariuomene, mes maloningiausiai teikiamės priimti visų Lietuvoje gyvenančių luomų priesaiką kaip jų amžiną ištikimybę mūsų sostui, taip ir beribį paklusnumą mūsų pastatytai jiems valdžiai.$$, 2),

    (40, 45, 'A šaltinis', 'Iš Džono Kenedžio kalbos, pasakytos 1956 m.',
     $$Vietnamas yra laisvojo pasaulio Pietryčių Azijoje kertinis akmuo, pamatas, turintis atlaikyti besiplečiantį pavojų. Birma, Tailandas, Indija, Japonija, Filipinai ir, žinoma, Laosas bei Kambodža yra tos šalys, kurių saugumui gresia raudonasis komunizmo potvynis, įsiveržęs į Vietnamą. [...] Be to, laisvo Vietnamo nepriklausomybė laisvajam pasauliui yra svarbi ne tik karinėje srityje. Vietnamo ekonomika yra būtina visos Pietryčių Azijos ekonomikai; Vietnamo politinė laisvė įkvepia visus, kurie siekia gauti arba išlaikyti laisvę ne tik Azijoje, bet ir visame pasaulyje.$$, 0),

    (40, 45, 'B šaltinis', 'Iš Šiaurės Vietnamo prezidento Ho Ši Mino kalbos, pasakytos 1965 m.',
     $$Vietnamas – kraštas, kuriame vietnamiečiai yra viena tauta. Šiaurės Vietnamo sūnūs ir dukros kaip giminaičiai yra įsipareigoję nuoširdžiai remti pietiečių patriotinę kovą. Taip pat mūsų tautiečiai pietuose turi visomis jėgomis ginti šiauriečius. Noriu amerikiečiams pranešti, kad agresija, kurią JAV vyriausybė vykdo Vietname, prieštarauja pamatinėms vietnamiečių teisėms. Šis karas suterš JAV kaip Vašingtono ir Linkolno šalies gerą vardą. Visiems amerikiečiams noriu pasakyti, kad vietnamiečių tauta galutinai apsisprendė užbaigti šią agresiją ir iškovoti galutinę pergalę, tačiau esame pasirengę stiprinti draugiškus santykius su amerikiečiais.$$, 1),

    (40, 45, 'C šaltinis', '1975 m. amerikiečių karikatūra „Sveiki, visi! Pažvelkite, kas gi čia!“',
     'Užrašai iš kairės į dešinę: „Garbinga taika“, „Monolitinis komunizmas“, „Senų mitų namas“, „Šviesa tunelio gale“, „Domino teorija“, „Skerdynės“.', 2),

    (40, 45, 'D šaltinis', 'Amerikiečių politikas Henris Kisindžeris apie Vietnamo karą',
     $$Šiaip ar taip už savo avantiūrą Vietname Amerika sumokėjo kainą, nepalyginamą su jokiais galimais įgijiniais. Akivaizdu, kad tiek rizikuoti dėl netinkamai suformuluotų tikslų buvo klaida. Amerika įklimpo, visų pirma, dėl to, kad sėkmingos politikos Europoje principus paraidžiui taikė iš esmės kitokių politinių, socialinių ir ekonominių sąlygų regionui. Vilsoniškasis idealizmas nenumatė jokios kultūrinės diferenciacijos, o kolektyvinio saugumo teorija teigė, kad, saugumui esant nedalomam, visas tarptautinės tvarkos audinys suirtų, ištraukus iš jo bent vieną siūlelį.

Dėl pernelyg didelio idealizmo savo politikos negrįsdama nacionaliniais interesais, o savo strateginę doktriną pernelyg orientuodama į įprastinio karo reikalavimus, Amerika nesugebėjo susidoroti su nepažįstama strategine problema, kurioje buvo susipynę politiniai ir kariniai tikslai. Aklai tikėdama savo vertybių universaliu patrauklumu, Amerika neįvertino kliūčių, trukdžiusių demokratizuotis konfucianizmo persmelktai visuomenei, kuri dėl savo politinės tapatybės grūmėsi, puolama išorės jėgų.$$, 3),

    (46, 51, 'A šaltinis', 'Lietuvos Persitvarkymo Sąjūdžio Steigiamojo suvažiavimo rezoliucija dėl Lietuvos TSR suvereniteto sampratos',
     $$Turi būti visiškai įgyvendintas Konstitucijos garantuotas Lietuvos TSR nacionalinis ir valstybinis suverenitetas, teisė savarankiškai pasirinkti veikimo būdą tarptautiniuose santykiuose, savo visuomeninę bei politinę sistemą, spręsti kitus valstybės vidaus gyvenimo klausimus. Lietuvos TSR suverenitetas turi pasireikšti Lietuvos TSR teise savarankiškai valdyti, tvarkyti ir naudoti visą jos teritorijoje bei teritoriniuose vandenyse esančią gamtinės kilmės ir sukurtą nuosavybę, taip pat Lietuvos TSR priklausančius finansinius išteklius ir vertybes. [...]

Lietuvoje turi galioti tik Lietuvos TSR priimti arba ratifikuoti įstatymai.

Lietuvos TSR santykiai su kitomis TSRS respublikomis turi būti grindžiami lenininiais federalizmo, politiniais ir teisiniais tautų lygiateisiškumo ir apsisprendimo principais, taip pat visuotinai pripažintomis tarptautinės teisės normomis.

Lietuvos TSR pasilieka sau teisę išstoti iš TSRS. Šią teisę ji vykdo remdamasi Respublikos piliečių apsisprendimu Konstitucijoje nustatytomis formomis.$$, 0),

    (46, 51, 'B šaltinis', 'Iš Vytauto Tininio knygos „Sovietinė Lietuva ir jos veikėjai“',
     $$1988 m. spalio mėnesį A. Brazauskas dalyvavo Sąjūdžio I suvažiavime, parėmė jo programą [...]. Tačiau A. Brazauskas nenuėjo su Sąjūdžiu, o pasirinko vidurio kelią – stengėsi atstovauti Lietuvos interesams, kartu siekdamas nedidinti konfrontacijos su Maskva. Šios politikos dvilypumas turėjo ir teigiamų, ir neigiamų padarinių: toks „laviravimas“ (tvirtos pozicijos neturėjimas) švelnino ir atitolino SSRS reakcinių jėgų puolimą Lietuvoje, tačiau tuo pat metu tai didino nesutarimus su Sąjūdžiu. [...] Priešingai negu Sąjūdžio lyderis V. Landsbergis, A. Brazauskas tada nedarė ryžtingo žmogaus įspūdžio. Jam buvo būdingi atsargaus, abejojančio ir neskubančio priimti sprendimų politiko bruožai. [...] Vertinant A. Brazausko politinę veiklą paskutiniais sovietinės Lietuvos metais (1988–1990 m.), reikia pripažinti, jog jis, nepaisant kai kurių klaidų, atliko pozityvų vaidmenį lietuvių tautos kovoje dėl nepriklausomybės ir demokratijos, prisidėjo prie SSRS imperijos likvidavimo.$$, 1),

    (46, 51, 'C šaltinis', 'Leonidas Donskis apie Vytautą Landsbergį',
     $$Pakanka prisiminti, kiek būta Lietuvos moralizavimo iš didžiųjų valstybių pusės, esą jos paskelbtoji nepriklausomybė kenkia Sovietų Sąjungos liberalizavimui ir Michailo Gorbačiovo pertvarkai. Netrūko apeliavimo į Lietuvos valstybės nebrandumą, nepasirengimą tarptautiniam gyvenimui ir jo įtampoms, valstybės profesionalų korpuso neturėjimą ir panašiai. Išlaikydama savo poziciją bei gindama savo likiminį pasirinkimą, Lietuva tada davė vakarietiškumo pamoką daugeliui Vakarų valstybių. [...] V. Landsbergis savo autentišką patriotizmą visada sėkmingai derino su aukštos politinės prabos internacionalizmu ir gebėjimu kaip namie jaustis europinės politikos ir tarptautinių santykių sferoje. [...]

Akivaizdu, kad kai kurios V. Landsbergio būdo savybės jam nepadėjo pelnyti visuotinės meilės (kita vertus, jis jos ir nesiekė). V. Landsbergis – paternalistas, visada mėgęs būti pater patriae (tautos tėvu). Kurį laiką šis simbolinis autoritetas tikrai buvo pelnytas, bet ilgainiui politinė konkurencija ir nemaloni politinio gyvenimo proza (intrigos, įtampos, išdavystės, dvigubi ar net trigubi žaidimai su sąjungininkais ir oponentais) atėmė iš V. Landsbergio jo pirmykštį monumentalumą.$$, 2),

    (46, 51, 'D šaltinis', 'Karikatūra, išspausdinta 1989 m. laikraštyje „The Independent“',
     'Ant mažojo dviratininko užrašyta „Baltijos šalys“.', 3)
) AS s(from_no, to_no, label, title, content, position)
ON t.display_order BETWEEN s.from_no AND s.to_no
WHERE e.year = 2020
AND e.title = '2020 m. istorijos valstybinis brandos egzaminas'
AND t.type = 'OPEN'
ORDER BY t.display_order, s.position;

INSERT INTO task_image (
    task_id, task_source_id, image_path, image_type,
    alt_text, caption, display_order
)
SELECT t.id, s.id, i.image_path, i.image_type,
       i.alt_text, i.caption, i.position
FROM task t
JOIN exam e ON e.id = t.exam_id
JOIN (VALUES
    (26, 33, '/images/tasks/2020/source-26-33-c.jpg', 'PHOTO',
     'Bažnyčios šoninis vaizdas su bokštais ir dideliu apskritu langu.',
     'C šaltinis', 2, NULL),

    (26, 33, '/images/tasks/2020/source-26-33-d.jpg', 'PHOTO',
     'Bažnyčia su dviem aukštais bokštais ir pusapvalėmis arkomis.',
     'D šaltinis', 3, NULL),

    (34, 39, '/images/tasks/2020/source-34-39-d-map.jpg', 'MAP',
     'Abiejų Tautų Respublikos žemėlapis su trimis sunumeruotomis teritorijomis.',
     'D šaltinis: Abiejų Tautų Respublikos padalijimų žemėlapis', 3, NULL),

    (40, 45, '/images/tasks/2020/source-40-45-c-cartoon.jpg', 'CARTOON',
     'Karikatūra su veikėjais prie pastato, šalia jų stovi figūra su užrašu „Skerdynės“.',
     'C šaltinis: „Sveiki, visi! Pažvelkite, kas gi čia!“', 2, 'C šaltinis'),

    (46, 51, '/images/tasks/2020/source-46-51-d-cartoon.jpg', 'CARTOON',
     'Karikatūroje du dviratininkai važiuoja dviračiais su skirtingo dydžio ratais.',
     'D šaltinis: 1989 m. „The Independent“ karikatūra', 3, 'D šaltinis')
) AS i(from_no, to_no, image_path, image_type, alt_text, caption, position, source_label)
    ON t.display_order BETWEEN i.from_no AND i.to_no
LEFT JOIN task_source s
    ON s.task_id = t.id
   AND s.label = i.source_label
WHERE e.year = 2020
  AND e.title = '2020 m. istorijos valstybinis brandos egzaminas'
  AND t.type = 'OPEN'
ORDER BY t.display_order, i.position;

INSERT INTO task_answer_field (task_id, field_key, label, display_order)
SELECT t.id, f.field_key, f.label, f.position
FROM task t
JOIN exam e ON e.id = t.exam_id
JOIN (VALUES
    ('26', 'veikla_1', '1 ūkinė veikla', 1),
    ('26', 'veikla_2', '2 ūkinė veikla', 2),
    ('27', 'veikla_1', '1 veikla', 1),
    ('27', 'veikla_2', '2 veikla', 2),
    ('28', 'vertybe_1', '1 vertybė', 1),
    ('28', 'vertybe_2', '2 vertybė', 2),
    ('29', 'priezastis_1', '1 priežastis', 1),
    ('29', 'priezastis_2', '2 priežastis', 2),
    ('30', 'teiginys_1', '1 teiginys', 1),
    ('30', 'teiginys_2', '2 teiginys', 2),
    ('31', 'ypatybe_1', '1 ypatybė', 1),
    ('31', 'ypatybe_2', '2 ypatybė', 2),
    ('32', 'stilius_c', 'C šaltinio architektūros stilius', 1),
    ('32', 'stilius_d', 'D šaltinio architektūros stilius', 2),
    ('32', 'skirtumas_1', '1 skirtumas', 3),
    ('32', 'skirtumas_2', '2 skirtumas', 4),
    ('33', 'vienuolynai', 'Vienuolynai', 1),
    ('33', 'universitetai', 'Universitetai', 2),
    ('33', 'baznytine_architektura', 'Bažnytinė architektūra', 3),

    ('34', 'politine_1', '1 politinė problema', 1),
    ('34', 'politine_2', '2 politinė problema', 2),
    ('34', 'ekonomine_1', '1 ekonominė problema', 3),
    ('34', 'ekonomine_2', '2 ekonominė problema', 4),
    ('35', 'organizavimas_1', '1 karinės veiklos organizavimo būdas', 1),
    ('35', 'organizavimas_2', '2 karinės veiklos organizavimo būdas', 2),
    ('35', 'kovine_dvasia_1', '1 kovinės dvasios stiprinimo būdas', 3),
    ('35', 'kovine_dvasia_2', '2 kovinės dvasios stiprinimo būdas', 4),
    ('36', 'neatitikimas_1', '1 neatitikimas', 1),
    ('36', 'neatitikimas_2', '2 neatitikimas', 2),
    ('37', 'skaicius_1', 'Skaičius 1', 1),
    ('37', 'skaicius_2', 'Skaičius 2', 2),
    ('37', 'skaicius_3', 'Skaičius 3', 3),
    ('37', 'sostine', 'Sostinė atiteko', 4),
    ('38', 'reforma_1', '1 reforma', 1),
    ('38', 'reforma_2', '2 reforma', 2),
    ('38', 'reforma_3', '3 reforma', 3),
    ('39', 'vidaus_priezastis', 'Vidaus priežastis', 1),
    ('39', 'isores_priezastis', 'Išorės priežastis', 2),

    ('40', 'teiginys_1', '1 teiginys', 1),
    ('40', 'teiginys_2', '2 teiginys', 2),
    ('40', 'teiginys_3', '3 teiginys', 3),
    ('41', 'teiginys_1', '1 teiginys', 1),
    ('41', 'teiginys_2', '2 teiginys', 2),
    ('41', 'teiginys_3', '3 teiginys', 3),
    ('42', 'politine_ateitis', 'Politinė ateitis', 1),
    ('42', 'ekonomine_ateitis', 'Ekonominė ateitis', 2),
    ('43', 'domino_teorija', 'Domino teorija', 1),
    ('43', 'monolitinis_komunizmas', 'Monolitinis komunizmas', 2),
    ('43', 'garbinga_taika', 'Garbinga taika', 3),
    ('43', 'pagrindine_mintis', 'Pagrindinė mintis', 4),
    ('44', 'priezastis_1', '1 priežastis', 1),
    ('44', 'priezastis_2', '2 priežastis', 2),
    ('45', 'padariniai_jav', 'Padariniai JAV', 1),
    ('45', 'padariniai_vietnamui', 'Padariniai Vietnamui', 2),
    ('45', 'tarptautine_itaka_1', '1 teiginys apie tarptautinę įtaką', 3),
    ('45', 'tarptautine_itaka_2', '2 teiginys apie tarptautinę įtaką', 4),

    ('46', 'teiginys_1', '1 teiginys', 1),
    ('46', 'teiginys_2', '2 teiginys', 2),
    ('47', 'teigiamas_1', '1 teigiamas bruožas', 1),
    ('47', 'teigiamas_2', '2 teigiamas bruožas', 2),
    ('47', 'probleminis_1', '1 problemiškas bruožas', 3),
    ('47', 'probleminis_2', '2 problemiškas bruožas', 4),
    ('48', 'teigiamas_1', '1 teigiamas bruožas', 1),
    ('48', 'teigiamas_2', '2 teigiamas bruožas', 2),
    ('48', 'probleminis_1', '1 problemiškas bruožas', 3),
    ('48', 'probleminis_2', '2 problemiškas bruožas', 4),
    ('49', 'brazauskas', 'A. Brazauskas', 1),
    ('49', 'landsbergis', 'V. Landsbergis', 2),
    ('49', 'paaiskinimas', 'Paaiškinimas', 3),
    ('50', 'mintis_1', '1 mintis', 1),
    ('50', 'mintis_2', '2 mintis', 2),
    ('51', 'vidaus_1', '1 vidaus aplinkybė', 1),
    ('51', 'vidaus_2', '2 vidaus aplinkybė', 2),
    ('51', 'isores_1', '1 išorės aplinkybė', 3),
    ('51', 'isores_2', '2 išorės aplinkybė', 4)
) AS f(task_number, field_key, label, position)
    ON f.task_number = t.task_number
WHERE e.year = 2020
  AND e.title = '2020 m. istorijos valstybinis brandos egzaminas'
  AND t.type = 'OPEN'
ORDER BY t.display_order, f.position;