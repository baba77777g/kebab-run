# Kebab Run – notatki do kontynuowania w Claude Code

Pisz do mnie po polsku. Gra: HTML5 canvas, pixel art. Kapibara zbiera pomarańcze i kebaby, goni ją koty.

## Pliki
- `game_mobile.html` – wersja mobilna (dotyk, pad 8 kierunków)
- `game_desktop.html` – wersja na komputer (klawiatura)
- Oba pliki są prawie identyczne, różnią się sterowaniem i trochę układem (CSS). Każdą zmianę w logice gry rób w OBU plikach.
- Pliki ważą ok. 720 KB, bo obrazy (woda, dach, piasek, kwiaty, balony) są wbudowane jako base64 data URI. Nie generuj ich od nowa, tylko edytuj istniejące.
- Ustawienia są w bloku `const CONFIG = {...}` na górze pliku (z komentarzami po polsku).

## Repozytorium i linki
- Repozytorium: github.com/baba77777g/kebab-run, gałąź `main`. Każdy push na `main` odświeża gry na GitHub Pages (po ok. 1 min).
- Gra mobilna: https://baba77777g.github.io/kebab-run/game_mobile.html
- Gra na komputer: https://baba77777g.github.io/kebab-run/game_desktop.html
- Po każdej zmianie: commit i push na `main`, potem wyślij Julii OBA pliki i podaj oba linki.

## Zasady pracy (od Julii)
1. Nie dodawaj własnych pomysłów ani instrukcji przy edycji. Nie wymyślaj i nie sugeruj jej niczego (także w pytaniach: bez przykładów i propozycji). Mapy i bossa tworzy Julia, Claude robi tylko według jej opisu. Ocena tylko na jej prośbę.
2. Gdy coś jest niejasne albo brakuje informacji, zapytaj ją zamiast zgadywać.
3. Po każdej zmianie wyślij jej OBA pliki (gra mobilna i gra na komputer) i zaktualizuj linki do udostępnionych wersji. Bardzo się zdenerwowała, gdy pliki przestały być wysyłane.
4. Krótkie, rzeczowe podsumowanie po polsku. Napisz, czy testowałeś tylko w headless Chromium, czy na prawdziwych urządzeniach.
5. Boss i mini bossy: tylko według opisu Julii (sekcja „Opisy Julii…”), niczego nie zgaduj. Wilków nie ma.
6. Oszczędzaj tokeny (prośba Julii z 13.12.2026): jeśli się da, rób wszystko tak, żeby zużyć jak najmniej jej limitu Claude. Czytaj tylko potrzebne linie (grep, sed -n), nie czytaj od nowa całych dużych plików gry ani długich rozmów, łącz zmiany w jeden test i jeden commit, testuj i rób zrzuty ekranu tylko tyle, ile trzeba do sprawdzenia zmiany, odpowiadaj krótko i nie powtarzaj długich list.
7. NOWY CZAT (prośba Julii z 21.12.2026): zawsze mów Julii, kiedy powinna już zmienić czat, bo długa rozmowa bardzo zżera limit. Powiedz to krótko na końcu odpowiedzi, gdy rozmowa robi się długa (np. po streszczeniu kontekstu albo po skończeniu dużego zadania). Przed zmianą zapisz w CLAUDE.md, na czym skończyliśmy i na co czekamy.

## Plan wydania (decyzje Julii z 8.12.2026)
- Kolejność: najpierw 2 nowe mapy i boss na końcu, potem po bossie ekran „Ciąg dalszy wkrótce” (sam napis, kliknięcie wraca do menu), dopiero wtedy wydanie gry.
- Wydanie: link z GitHub Pages zostaje, a dodatkowo plik .zip do wrzucenia na itch.io (konto zakłada Julia).
- Gra ma się dać przejść od początku do końca, zanim zostanie wydana. Kolejne mapy z bossami powstaną po wydaniu.
- Teraz (6 map) po poziomie 26 poziom 26 powtarza się bez końca (CONFIG.maxLevel: 26), dopóki nie ma bossa.

## Cel gry (Julia, 17.12.2026: zapamiętać NA ZAWSZE)
Celem gry jest ucieczka przed kotami, które chcą pogilgotać kapibarę. Kapibara używa rzeczy kotów na ich mapach, czyli w ich „domach” (miejscach, w których koty najczęściej siedzą) – dlatego łuk, pomarańcza i inne rzeczy. Mapa 1 jest dość prosta i spokojna, bo to początek gry; później dochodzą różne rzeczy.

## Decyzje i wyjaśnienia Julii (17.12.2026)
- Gra ma być praktyczna, przyjemna, śmieszna i urocza, w klimacie starych gier pixel art (wężyk na starych telefonach, Chicken Invaders), bez frustracji. Ma być długa.
- Pomoc kotów dla gracza (zadyszka, ogłuszenie itd.) jest CELOWA: koleżanka Julii nie mogła na telefonie uciec kotom na poziomie 1. Nie traktować tego jako problemu.
- Pole na poziomach 1–4 ma sens fabularny (skąd pomarańcza spada na głowę). Kary niezwiązane z kotami są w porządku.
- Czekanie bez zadania to błąd: naprawiać na bieżąco. Ruiny: komplet 9 skrawków = od razu dalej (zrobione). Czas na mapie to czas maksymalny.
- Łapa kota na mapie 4 to tylko dodatek, wstęp do etapu mini bossów. Każdy gracz ma ją zobaczyć chociaż raz (jak to zapewnić: pytanie do Julii).
- Mapa 4, faza 3: podmuchy zmniejszone (trafienie i wygląd).
- Punkty: kapibara od początku gry zbiera punkty przeciw GŁÓWNEMU bossowi. Na mapie 4, przed mini bossami (fazy 1–2), zbiera rzeczy przeciw mini bossom.
- Pole i pomarańcza na głowie to rzecz tylko mapy 1 (dodatek tej mapy).
- Podpowiedzi zrobione (zatwierdzone): krótki napis, gdy coś pojawia się pierwszy raz, gra pamięta pokazane (`hint()`/`hintsTick()`, localStorage `kebab_hints`).
- Mapa 1: każdy poziom = poziom 1 + JEDNA własna nowość, NIE sumują się (Julia: inaczej za dużo). Skoki kotów od poziomu 2 zostają jak były. NIE wymyślać pomysłów na poziomy (Julia, 17.12): nowości mają pasować do postaci, na których oparta jest gra – wymyśla je Julia. Trudność ustawić tak, żeby całość była równa.
- Kolejność (Julia, 20.12.2026): najpierw mapy 2, 3 i 5 mają pasować do schematu map 1 i 6 (każdy poziom = poziom 1 mapy + jedna własna nowość), mini bossy później. Teraz poziomy 2–5 tych map różnią się tylko liczbą kotów i przeszkód (oraz skokami kotów od poziomu 2). Nowości wymyśla Julia – czekamy na jej opis, mapa po mapie.
- MAPA 2 ZROBIONA (Julia, 20.12.2026; moduł `// ====== MAPA 2: PTAKI, BALONY I NOWOŚCI`, `roofMode()`): ptaki płoszy (przestrasza) kapibara, gdy podbiegnie blisko – balony ich nie płoszą, są na koty. Atak zaczyna się po zebraniu 12 balonów (licznik `roofGot`, rzuty go nie cofają) albo najpóźniej po 70 s; na start ataku łańcuszek ma co najmniej 12 balonów, w ataku dochodzi nowy co 0,9 s (Julia: balonów ma starczyć, poziom ma się dać przejść). Nowości (każda z udziałem kapibary – Julia odrzuciła nowości „losowe”, bez interakcji): 7 żółty balon z helem (Julia: żółty, nie niebieski; kapibara unosi się 5 s, koty jej nie sięgają), 8 parasol (6 s, kot, który skoczy, odbija się), 9 kocimiętka (kapibara zbiera i rzuca, koty biegną i się tarzają 5 s), 10 wiatr (balony lecą z wiatrem, koty pod wiatr zwalniają). Odrzucone: gorący dach z parasolami, pranie, wąż ogrodowy.
- MAPA 3 – PODSTAWA ZROBIONA (Julia, 21.12.2026; moduł `// ====== MAPA 3: ŻAR Z LAWY NISZCZY RUINY`, `spearMode()`): przeszkody na mapie 3 to RUINY, nie drzewa (Julia). Ruiny niszczy kapibara: zbiera żar z lawy (pojawia się przy ramce z lawy, pierwszy po 20 s, potem co 3–6 s, znika po 18 s), przez 6 s świeci i ruiny, przy których przebiegnie, rozpadają się (pomarańczowe iskry, punkty); kot, który ją wtedy dopadnie, odskakuje oszołomiony. Włócznie nie niszczą już ruin, są na koty. Atak: gdy ruin nie ma albo najpóźniej po 75 s pojawia się łuk, kapibara do niego podbiega; łańcuszek ma wtedy co najmniej 12 włóczni i dochodzi nowa co 0,9 s; łuk jest przy kapibarze (nie w rogu), włócznie lecą od kapibary. Niebieskie pole (kałuże w finale) mniejsze: `puddleMax` 34 zamiast 62 (Julia: pole było za duże). Liczby to decyzje Claude'a do sprawdzenia w grze. (Opis żaru wyżej jest stary – aktualny w punkcie „OCZY I MIECZE”.)
- MAPA 3 – OCZY I MIECZE ZROBIONE (Julia, 21.12.2026; ten sam moduł MAPA 3): faza samego zbierania usunięta (`emberFirst` 3 s). Fazy poziomu: 1 kamyki z lawy – kapibara je ZJADA, przez 6 s świecą jej oczy; klik myszą/dotyk w ruinę w zasięgu (`eyeRange` 48 px ≈ 3 kratki, przerywany krąg) = promień z oczu niszczy ruinę, gdzie indziej = rzut włócznią (`sandEyeTap`); 2 atak jak był; 3 MIECZE (własne, tylko podobne do mieczy Radahna, który trzymał gwiazdy): po czasie ataku albo gdy kotów brak nowe koty nie przychodzą, z lawy przy brzegu wypływa miecz, kapibara strzela w niego z łuku, `swordHits` 3 trafienia = pęka, potem drugi z przeciwnej strony (zawsze tylko jeden naraz); finał: po 2 mieczach spadają gwiazdy (`swordStart/swordHit/drawSword`, `sw`). Grafiki zastępcze, liczby Claude'a do sprawdzenia w grze. MAPA 3 GOTOWA (Julia, 22.12.2026): poziomy 12–15 NIE dostają osobnych nowości – w poziomie jest już dużo (zbieranie + kolejne fazy), tak jest dobrze. Propozycje Claude'a (kryjówka, udko, łuk na chwilę, gwiazda) odrzucone.
- Zrobione (17.12, moduł `// ====== MAPA 1: NOWOŚCI`, ustawienia bug…/coffee…/heart…/bonus… w CONFIG): poziom 3 – czekoladowe biedronki wylatują z dużej pomarańczy, gdy urośnie; koty czasem je gonią i zjadają (wyjątek od „koty zawsze biegną do kapibary”, decyzja Julii). Poziom 4 – czasem leży kawa: przez 20 s rybka chlapie na większe pole. Poziom 5 – czasem leży żółte serduszko: po zebraniu wokół kapibary błyszczą żółte gwiazdki, koty stoją 3 s i mówią „Oooo sooo cute 🥺”. Grafiki zastępcze.
- Koty po kontakcie z wodą rozpuszczają się jak farba (czytelna animacja `drawMelt`, 1,2 s) – prośba Julii.
- Pole jest na poziomach 1–5 (cała mapa 1).
- Łapa (pomysł Julii, niepewny): gracz chociaż raz zostaje cofnięty na start poziomu i wtedy jest trudniej. Czeka na doprecyzowanie.

## NA CZYM SKOŃCZYLIŚMY (22.12.2026)
- Mapy 2 i 3 poprawione. NASTĘPNA: mapa 5 (ruiny, poziomy 17–21) do poprawienia według schematu (decyzja Julii z 20.12). Najpierw opisać Julii, co już jest na mapie 5, co można wykorzystać w schemacie i co zostaje do wymyślenia – dopiero potem czekać na jej decyzje. Niczego nie proponować bez jej prośby.
- 22.12.2026: opis mapy 5 wysłany Julii (podstawa: skrawki → 3 zwoje: pęd i znikanie ruin, teleport, włóczki → koty odlatują). CZEKAMY na jej decyzje: czy podstawa zostaje i jaka nowość na poziomach 18, 19, 20, 21. W grze nic nie zmieniono.
- 24.12.2026: pełna ocena gry (tylko headless Chromium). Znalezione BŁĘDY – NAPRAWIONE 24.12.2026 za zgodą Julii (`roofMode()` wyklucza `ruinMode()`; `loadGame()` najpierw ustawia poziom i woła `resetLevelState()`; `reset()` i `loadGame()` czyszczą `trans`; bot strzela w miecze). Po naprawie mapa 5 (48 losowań): 5,5 / 7,9 / 9,0 / 10,2 / 13,7 – dalej rośnie z każdym poziomem, tabel nie zmieniano:
  1. Mapa 5: `roofMode()` (płoszenie ptaków z mapy 2) działało też na poziomach 17–21, więc broń wbita w posadzkę znikała jak ptak.
  2. Mapa 6: „Wczytaj grę” z zapisu z poziomów 22–26 po ponownym otwarciu gry zamraża ekran.
  3. `loadGame()` nie czyści stanu poziomu tak jak `resetLevelState()` (mleko, miecz, udka, łuk, bonusy): po „Wróć do lobby” → „Wczytaj grę” mapa 6 się nie kończy, a na mapie 3 część poziomu jest pomijana.
  4. `reset()` i `loadGame()` nie czyszczą `trans`: „Nowa gra”/„Wczytaj grę” w trakcie przejścia przeskakuje poziom.
  5. Narzędzie `narzedzia/trudnosc_bot.js` nie strzela w miecze z lawy, więc nie kończy poziomów 11–15; poziomu 16 nie gra wcale.
  Do wiadomości Julii (nie zmieniać bez niej): w wersji na telefon napisy o spacji; restart po przegranej działa od razu, zanim pojawi się „KONIEC GRY”; brak samoczynnej pauzy po schowaniu gry; PROMPT_GRAFIKI.md podaje piksele 3× większe niż zatwierdzona kapibara i jest nieaktualny (brak mapy 6, nowości map 2–3); w menu nadal stara kapibara.
- 24.12.2026: Julia zapytała, jak wydać grę w Google Play. Plan wydania (GitHub Pages + itch.io) NIE został zmieniony – Julia nic nie zdecydowała. Ustalenia techniczne na wypadek Google Play: pakowanie przez Capacitor (pliki gry w aplikacji, działa offline; TWA nie pasuje do adresu github.io/kebab-run), czcionka Fredoka dołączona do aplikacji zamiast Google Fonts, wycięcia ekranu, przycisk Wstecz → pauza, `window.close()` → wyjście z aplikacji, targetSdk 36, plik AAB. Klucza podpisu NIGDY nie wrzucać do tego publicznego repozytorium. Konto osobiste: 25 USD, weryfikacja tożsamości, test zamknięty min. 12 testerów przez 14 dni.

## Opisy Julii do nowych map i bossa (szkic, NIEPEŁNY, nic nie dopowiadać)
Część 1 gry = 6 map + boss, potem „Ciąg dalszy wkrótce”. Część 2 kiedyś (2. boss: żółty kot – później).

Kolejność map po zmianie (Julia: „zamień mapkę 4 i 5, niech mini bossy będą pierwsze”):
1–3 bez zmian; 4 = NOWA mapa z mini bossami (jeden poziom z 3 fazami, własna trudność); 5 = obecna mapa ruin – przesunięta CAŁA i NIC w niej nie zmieniać (wyjątek od Julii z 17.12: bez czekania po komplecie skrawków) (Julia nazywa jej koty „brązowy i ciemnoszary”, w kodzie to ciemnozielony catG i brązowy catBr – zostają jak są); 6 = nowa, opis poda Julia; potem boss.

Mapa z mini bossami (jej opis, 8.12.2026):
- Koty na mapach (Julia, 9.12.2026): mapa 1 żółty i bordowy, mapa 2 pomarańczowy i ciemnoróżowy, mapa 3 czerwony i niebieski (ten sam niebieski kot jest potem bossem), mapa 4 tylko mini bossy (w fazach 1–3 innych kotów nie ma), mapa 5 = ruiny bez zmian.
- Stół ma długość 3 faz; kapibara cały czas biegnie w górę. Z każdą fazą widok delikatnie się oddala (buduje napięcie). Długość biegu i liczba przedmiotów dobrane tak, żeby utrata życia miała sens.
- Faza 1: bieganie w górę i zbieranie punktów – teraz płatki. DO ZAMIANY: Julia nie jest zadowolona z płatków; chce zbierać coś, czego kapibara użyje potem przeciwko skrzypcom (Julia wymyśli). Przeszkody: rozbite szklanki i sztućce (trudno je omijać; wbiegnięcie = traci 1 życie) oraz rozlane mleko, na którym kapibara się ślizga i biegnie szybciej.
- Faza 2: dalej bieganie i zbieranie punktów; omijanie literek „Z” (jak przy spaniu w bajkach/anime) – gdy podbiegnie się za blisko, spowalniają. Plansza lekko się trzęsie od chrapania kotów; idzie fala podobna do fali dźwięku – wtedy kapibara musi stanąć i zaczekać, aż przejdzie (ekran się trzęsie), potem biegnie dalej. Nie stanie = traci 1 życie.
- Faza 3: patrz niżej. Łatwa część (tylko wstęp do animacji z dronem i dalszej walki).
- Podmuch z oddechu kota: kapibara odlatuje na dół, tam gdzie zaczyna się faza 3 (nie na początek mapy). Gdy kapibara stanie między kotami → przylatuje żółty dron z babeczkami.
- Łapa kota: kapibara przegrywa – jest złapana i przytulana („miziu miziu”) i trzeba grać od nowa (jak koniec gry). Ma być rzadkie, ale na tyle, żeby gracz chociaż raz to zobaczył.
- Trafienie kaczuszką: traci 1 życie z 3, jak zawsze.
- Ile babeczek zapycha armatę: Julia zostawiła Claude'owi (dobrać do trudności całej gry i jej powiedzieć).
- Ekran/tło przesuwa się razem z kapibarą, kapibara idzie od dołu w górę. Plansza: blat stołu obiadowego z obrusem w ogrodzie (bieganie z końca na koniec ma sens). Zamiast ramki z kwiatów: podłoga z czarnych płytek, na niej potargane poduszki, max 7, duże (pole jest duże, zmieszczą się). Dotyczy TYLKO nowej mapy; mapa 2 (taras z kwiatami) bez zmian.
- Faza 3: mini bossy = kot limonkowy i kot jasnoszary (ten jaśniejszy szary; ciemniejszy był na mapie z brązowym kotem). Są 3× większe od zwykłych kotów, a jeśli nadal małe – 4×. Śpią razem na górze planszy, po całym ekranie. Za nimi jest dalsza droga. Innych kotów nie ma.
- Kapibara próbuje przejść między nimi niesłyszalnie; gracz omija podmuchy z oddechu kotów. Koty i kapibara mają dystans i swoje pole, z którego nie wychodzą (pole niezaznaczone); koty leżą i tylko ruszają łapką.
- Nagle przylatuje żółty dron, zrzuca babeczki na planszę, budzi się jeden kot, potem drugi. Koty czują babeczki i chcą je zdobyć – tu zaczyna się walka: kapibara zbiera babeczki, koty próbują ją złapać, ale są zaspane, więc nie biegają, tylko używają innych metod.
- Szary kot: ma pilot (patyczek z czerwoną kulką jak do samochodzików), steruje kartonem. Za 1. razem karton pojawia się zamknięty, otwiera się, w środku armata strzelająca kaczuszkami do kąpieli. Kapibara rzuca babeczkami w armatę, żeby ją zapchać → armata wybucha → koty od dźwięku UCIEKAJĄ (wybór Julii).
- Limonkowy kot: ma skrzypce. Wybór Julii: „melodia wabi babeczki” – kiedy kot gra, babeczki powoli suwają się w jego stronę; jak któraś do niego dojedzie, kot ją zjada; kapibara musi je zebrać pierwsza. Na końcu, przed wybuchem armaty, kapibara pozbywa się jego skrzypiec – jak, Julia wymyśli później.
- Grafiki nowej mapy: najpierw proste zastępcze kształty (żeby dało się grać i testować), potem podmiana na obrazki Julii z ComfyUI.
- Jeśli trzeba, można powiększyć widok (zmniejszyć kapibarę itd.), żeby wszystko się zmieściło – Julia się zgadza.
- Po przejściu: następna mapa (najpierw trzeba przejść ten poziom).

Mapa 6 (szkic Julii, 19.12.2026, NIEPEŁNY): koty jasnoróżowy i granatowy. Motyw: mleko i laczki (gumowe klapki z dziurami). Poziomy wg Julii: 1 – zbieranie mleka, uciekanie przed kotami; 2 – 1 + (jeszcze nie wie); 3 – 1 + tworzenie z małych laczków dużego laczka; 4 i 5 – strzelanie mlekiem, koty się topią, robi się powódź, kapibara pływa na laczku, omija koty, które po czymś skaczą, ucieka i rzuca małymi laczkami. Decyzje Julii (19–20.12.2026): plansza = wnętrze dużego zlewu w kuchni (zlew, żeby mleko się nie wylało); z ramki NIE musi pluskać woda; trzecia rzecz = bańki, ale płynu do naczyń nie pokazujemy – bańki po prostu się pojawiają; pływające kartony mleka tak, pływających laczków NIE; najpierw rozlane mleko, dopiero potem laczek staje się tratwą; laczek nie wypycha kotów; kot, który wpadnie do mleka, rozpuszcza się jak farba; sens ma być inny niż na mapie 1 (duży laczek = tratwa do przetrwania, nie broń). UKŁAD (Julia, 20.12.2026: „zróbmy jak z pomarańczą”): powódź i tratwa są częścią KAŻDEGO poziomu mapy 6, tak jak pomarańcza na mapie 1. Podstawa każdego poziomu: zbieranie mleka (20 s) → strzał mlekiem w koty (klik/dotyk, koty się rozpuszczają, rozlane mleko zostaje) → mleko się podnosi, zostaje 5 suchych wysp, koty chodzą tylko po suchym i przeskakują nad mlekiem (zły skok = kot wpada do mleka), kapibara brodzi w mleku wolniej i zbiera 8 małych laczków na wyspach → duży laczek → zlew pełny: kapibara płynie na dużym laczku (25 s), koty przypływają na kartonach mleka i skaczą na tratwę, kapibara rzuca małymi laczkami. Poziom 2 mapy (23) = podstawa + bańki (kot w bańce odlatuje, bańka pęka, kot spada; do mleka = rozpuszcza się). Poziomy 3–5 mapy (24–26): na razie sama podstawa, nowości wymyśla Julia. Kapibara brodząca w mleku i liczby (20 s, 8 laczków, 5 wysp, 25 s) to decyzje Claude'a do sprawdzenia w grze.

Boss na końcu części 1 (jej słowa): duży niebieski kot, tworzy kraty; kapibara musi omijać pole, na które spadają kraty; kot rzuca blokadami. Żeby go pokonać, kapibara zbiera 3 wskazówki ZEGARA i ustawia na zegarze północ, „ale nie ustawia zwyczajnie” – jak, poda Julia. NIE sugerować.

Pomysł na kiedyś (NIE podawać Julii, dopóki sama nie zapyta): kot strzelający z pistoletów na wodę (nie niebieski). Wilków ma nie być.

## Grafiki z ComfyUI (folder `grafiki/`)
- Prompt do czatu z grafikami (Julia, 18.12.2026): plik `PROMPT_GRAFIKI.md`. Grafiki robi się PO KOLEI, jeden element naraz, kolejny dopiero po jej „zatwierdzam”, nic nie pomijać. W kolejnych rozmowach dokładnie opisywać i pamiętać, co ustalono (styl, paleta, rozmiary, zrobione elementy) – zapisywać to tutaj.
- Julia robi grafiki sama na swoim komputerze w ComfyUI. Claude nie ma dostępu do ComfyUI.
- Najprościej: Julia wysyła obrazek w rozmowie (jako plik), a Claude sam zapisuje go w `grafiki/`, podłącza, robi commit i push. Julia nie musi sama nic wrzucać na GitHub.
- Gdy napisze, jak się nazywa plik i gdzie ma być w grze: dopisz go do `const GRAFIKI = {...}` (zaraz pod CONFIG, w OBU plikach) i w miejscu rysowania użyj `gfx("nazwa")`, a gdy zwraca null, rysuj dotychczasową wbudowaną grafikę.
- Przy podłączaniu grafik niczego innego w grze nie zmieniaj. Gdy czegoś nie wiesz albo coś się nie zgadza (rozmiar, miejsce, wygląd), zapytaj Julię, zamiast zgadywać.
- Grafiki z folderu działają pod linkami GitHub Pages. Pojedynczy plik .html pobrany bez folderu `grafiki/` pokazuje wbudowaną grafikę.
- KAPIBARA GOTOWA (zatwierdzona przez Julię 19.12.2026) – wzór stylu dla wszystkich kolejnych grafik: `grafiki/kapibara.png`, pola 60×60, 1 piksel obrazka = 1 piksel płótna (960×672), wiersze: bok / przód / tył, kolumny: 0–1 stoi i oddycha, 2–9 chodzi; lewo = odbicie. Paleta: kontur #000000, futro #C5804A, cień #8E4B25, pyszczek #8A5342, ciemne szczegóły #4B2118 i #633128, jasny nos #BD806B. Kod: `drawCapySprite`/`capyFrame`/`capyTurn` pod GRAFIKI. Kierunek patrzenia (`player.face`) to tylko wygląd, zasady gry bez zmian. Menu (kapibara z kebabem) i reszta póz jeszcze stare albo bez osobnej grafiki.
- KAPIBARA RZUCA (zatwierdzone przez Julię 19.12.2026): `grafiki/kapibara_rzut.png`, 5 pól 60×68, bokiem, łapy na wysokości 64 (zamach, rzut, opadanie, niżej, ugięcie), razem 0,42 s; w biegu krócej. Kod: pozy jednorazowe w tabeli `CAPY_ACT` pod GRAFIKI (`capyDo("rzut", kierunek)`, `capyActFrame`, `drawCapyAct`); następne pozy dopisywać tam. Działa przy balonach (mapa 2), włóczniach (mapa 3 przed atakiem) i babeczkach (mapa 4); strzał z łuku jeszcze bez osobnej pozy. To tylko wygląd: pociski lecą jak wcześniej. ZASADA Julii dla każdej pozy kapibary: głowa jest PŁASKA i taka sama co do piksela jak w stojącej (nie obracać jej, nie opuszczać uszu, tylko przesuwać całą), buzia zamknięta.
- KAPIBARA TRACI SERCE (zatwierdzone przez Julię 19.12.2026): `grafiki/kapibara_serce.png`, 4 pola 68×68, bokiem, łapy na wysokości 64 (kuli się, podskok w tył, lądowanie, powrót), razem 0,42 s; w biegu tylko kuli się i skacze. Włącza się razem z `lives--` (`capyDo("serce", kierunek)`). Najpierw widać cały podskok, potem kapibara miga jak wcześniej (`capyVisible`); czas nietykalności bez zmian. Pomarańcza na głowie rusza się razem z głową (`head` w `CAPY_ACT`).
- KAPIBARA ŚLIZGA SIĘ NA MLEKU (zatwierdzone przez Julię 19.12.2026, mapa 4): `grafiki/kapibara_mleko.png`, pola 68×68, 3 wiersze (bok, przód, tył), 4 klatki w kółko po 0,12 s, łapy na wysokości 64. Widać ją, dopóki trwa ślizganie (`tb.slipT`) i kapibara się przesuwa (`capySlips`); rzut i utrata serca mają pierwszeństwo. Każda łapka musi się ruszać. Samo ślizganie (prędkość, czas) bez zmian.
- KAPIBARA ODLATUJE OD PODMUCHU (zatwierdzone przez Julię 19.12.2026, mapa 4, faza 3): `grafiki/kapibara_podmuch.png`, 9 pól 68×68 w jednym wierszu, łapy na wysokości 64 (0–5 lot, 6–8 lądowanie tyłem, bokiem, przodem). Kręci się jak bączek dwa razy w kółko (`CAPY_SPIN`, `drawCapyBlow`), głowa się nie przechyla, brzuszek w powietrzu gładki i okrągły; zaczyna i kończy w tę stronę, w którą stała. Czas lotu (0,7 s) i miejsce lądowania bez zmian.

## Płótno i mapy
- Płótno 960×672, współczynnik GS=3, logiczne 320×224 (kafelek T=16, plansza W=20 × H=14). Ramka każdej mapy ma dokładnie 16 pikseli logicznych.
- Tła mają 1 blok źródłowy ≈ 1 piksel logiczny (bez rozciągania). Julii się to podoba, nie zmieniaj skali ani rozmiaru rzeki, piasku, tarasu.
- Mapy: 1 = poziomy 1–5 (trawa), 2 = 6–10 (taras, balony, kwiaty), 3 = 11–15 (piasek, lawa/krew, włócznie), 4 = poziom 16 (stół z mini bossami, `CONFIG.tableLevel`), 5 = 17–21 (ruiny zamku, `CONFIG.ruinFromLevel` 17, trudność od 21.12.2026 wg zasady Julii z sekcji „Poziomy i trudność”), 6 = 22–26 (zlew z mlekiem, `CONFIG.milkFromLevel` 22, moduł `// ====== MAPA 6`, `milkMode()`; `ruinMode`/`spearMode`/`balloonMode` kończą się przed 22). Stare zapisy z poziomem ≥16 są przy wczytaniu przesuwane o 1 (`mapsV`).
- Mapa 4 (stół) jest w tym samym polu co inne mapy (ramka 16 px z czarnych płytek i 7 poduszek, stół w polu 288×192). Kod w bloku `// ====== MAPA 4: STÓŁ Z MINI BOSSAMI` (przed `function update`), ustawienia `table…` w CONFIG. Babeczek do zapchania armaty: 5 (`tableCupcakes`). Gdy babeczek zabraknie, dron przylatuje z nowymi. Usuwanie skrzypiec jeszcze nie ma (czeka na Julię). Płatki i grafiki są zastępcze.
- Zapis i przegrana (Julia, 17.12.2026): samozapis na początku każdego poziomu (`saveGame()` w `nextLevelNow`), ręczne „Zapisz” w pauzie zostaje. Po przegranej gra wraca do PIERWSZEGO poziomu tej mapy (1, 6, 11, 16, 17), nie do poziomu 1: `restartMap()`/`mapStartLevel()`, życia od nowa, punkty jak na początku mapy (`cpScore`). Mapa 6 jest już w `mapStartLevel()` (22); boss musi zostać dopisany.
- Pixel art jak kapibara (prośba Julii): drobne obrazki są w trakcie gry zmniejszane do rozmiaru rysowania przez `pxImg()`/`pxDraw()` (zaraz pod GRAFIKI), tak że 1 piksel obrazka = 1 piksel planszy. Base64 w pliku zostają bez zmian. Dotyczy: kebab (przedmiot, menu, intro), balony, kamienie, ruiny, bronie z mapy 5 (ruiny), kwiaty i dywany tarasu (ROOF_IMG liczony od razu w menu). Kapibara, koty, ptaki, pomarańcza, woda, piasek i deski bez zmian.

## Koty (stan na teraz)
- Koty ZAWSZE biegną w stronę kapibary, nigdy losowo w bok. Gdy za kamieniem, idą najkrótszą drogą dookoła (pole odległości BFS od kapibary `buildFlow`/`chaseAngle`). Jedyne zamierzone wyjątki: ucieczka przed toczącą się pomarańczą i włócznie na mapie 3. Nie dodawaj losowych ruchów ani obchodzenia na boki.
- Szybkość: bazowo 36–50 × catSpeedMul (0,92), +2% na poziom, nigdy więcej niż 70 (catMaxSpeed).
- Skok: od poziomu 2 (`leapFromLevel`), z odległości do 85 px, trwa 1 s, szybkość 70, przerwa 5 s, bez błędu celowania. Skok i zadyszka się wykluczają.
- Zadyszka: kot odlicza tylko w czasie biegu, po 4 s losuje. Kot najbliżej kapibary 85%, pozostałe 30%. Trwa 1,5 s (0,5 s zwalnia, potem stoi). Przy zadyszce 70% szans na cichy stun 2 s, bez gwiazdek. Animacja dyszenia bez dodatkowej grafiki: sprite naprzemiennie 17×17 i 16×15.
- Kot łapie kapibarę z odległości poniżej 9,9 px (było 11, zmniejszone o 10%).
- Stun od zakręcenia wokół drzewa (2 okrążenia) ma gwiazdki.
- Woda z ryb/zraszaczy: ofiary w promieniu ok. 29 px, cel wybierany tylko spośród kotów poza bezpieczną strefą środka (safeCenter 0,5).
- Faza pomarańczy: szansa złapania 65% przy zetknięciu ze wszystkich stron, koty widać na pomarańczy.

## Poziomy i trudność
- ZASADA TRUDNOŚCI (Julia, 21.12.2026): na każdej mapie każdy poziom jest trudniejszy od poprzedniego; nowa mapa wraca do trudności poziomu 1 mapy 1, tylko trochę trudniejsza – i tak na każdej mapie. Ostatni poziom każdej mapy jest najtrudniejszy na tej mapie (+0,3 w `diff()`, także 21 i 26).
- Ustawienie: tabele `CONFIG.levelCats` (najwięcej kotów naraz) i `CONFIG.levelSpeed` (szybkość kotów, 1 = poziom 1 mapy 1); wiersze = mapy 1, 2, 3, 5, 6, kolumny = poziomy 1–5 mapy (`levelInMap()`). Szybkość NIE rośnie już przez całą grę – każda mapa liczy od nowa. Liczba kotów w obrębie mapy nigdy nie maleje. Mapa 4 (stół) ma własną trudność.
- Liczby dobrane pomiarem (21.12.2026): `narzedzia/trudnosc.py` (bot, wiele losowań naraz) i `narzedzia/dopasuj.py` (dopasowuje `levelSpeed`). Cel: serca tracone przez bota na poziom = poziom 1 mapy 1 × (1 + 0,05 × (nr mapy − 1)) × [1; 1,25; 1,5; 1,75; 2,1]. Bot gra gorzej niż człowiek – liczy się porównanie poziomów, nie liczby. Wynik na 96 losowaniach: każda mapa rośnie poziom po poziomie. Po dodaniu nowości na poziomach trzeba pomiar powtórzyć i poprawić tabele. Mapa 6: laczki na wyspach zbiera się NA CZAS (Julia, 21.12.2026): `clogTime` 30 s od początku podnoszenia mleka, potem duży laczek składa się sam (albo wcześniej po 8 laczkach) – wcześniej przy wielu kotach poziom potrafił się nie kończyć; HUD pokazuje pozostałe sekundy.
- Naprawione 21.12.2026 (mapa 5): po włóczkach nie przychodzą już nowe koty ani koty rozpuszczone wodą – wcześniej poziom czasem nie kończył się nigdy (kończy się, gdy nie ma kotów).
- Mapa 1, faza 3: pomarańcza urośnie i spadnie po zebraniu 12 pomarańczy (`fullGrow`).
- Mapa 1, atak: pierwsze dotknięcie pomarańczą ogłusza kota na 1 s (z gwiazdkami), dopiero drugie dotknięcie wyrzuca go z planszy (`ballStunTime`).
- Mapy 2 i 3 przed atakiem: kapibara rzuca balonami (mapa 2) albo włóczniami (mapa 3) z łańcuszka na plecach (klik/dotyk w miejsce). Na mapie 2 trafione ptaki NIE giną, tylko płoszą się i odlatują (`flyBirds`), a trafiony kot odpada jak w ataku. Na mapie 3 włócznia już NIE niszczy ruin (od 21.12.2026 niszczy je żar z lawy, patrz MAPA 3), tylko wbija się jak w ataku. Bez tego atak się nie zaczynał i poziomów 6–15 nie dało się skończyć.
- Telefon, sterowanie palcem: krótkie stuknięcie bez przesuwania palca = rzut, przeciągnięcie = sterowanie.

## Test
- Playwright + headless Chromium, `requestAnimationFrame` wyłączone, pętlę wywołuje się ręcznie przez `update(1/60)`. Do porównania trudności poziomów: `narzedzia/` (opis wyżej, w „Poziomy i trudność”); prosty bot z dawnych testów słabo uciekał.
- Menu pauzy/lobby: brązowe kafelki, złote napisy, bez napisu "PAUZA". Ustawienia (kolory, dźwięk, pomoc) są w menu lobby i pauzy.
