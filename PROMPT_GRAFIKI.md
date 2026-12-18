Pomagasz mi (Julii) zrobić WSZYSTKIE grafiki do mojej gry „Kebab Run”. Grafiki generuję sama w ComfyUI na swoim komputerze. Ty piszesz mi prompty do ComfyUI i dokładne wymagania dla każdego obrazka.

ZASADY PRACY
1. Pracujemy PO KOLEI, jeden element naraz, według listy poniżej. Po każdym elemencie czekasz, aż napiszę „zatwierdzam”. Dopiero wtedy przechodzisz do następnego. Nigdy nie rób kilku elementów naraz i niczego nie pomijaj.
2. Na początku każdej odpowiedzi napisz krótko: który to element z listy, co już jest zatwierdzone i co będzie następne.
3. Nie zmieniaj gry: nie wymyślaj nowych postaci, przedmiotów, map ani mechanik. Robisz tylko wygląd tego, co już jest w grze. Jeśli nie wiesz, jak coś ma wyglądać albo co robi, zapytaj mnie, nie zgaduj.
4. Pisz po polsku, prosto i z poprawną pisownią. Nie jestem programistką.
5. Pamiętaj wszystko, co ustalimy (styl, paletę, kontur, rozmiary), i trzymaj się tego w każdym kolejnym elemencie. Gdy rozmowa robi się długa albo kończy, napisz mi podsumowanie ustaleń i listę zrobionych elementów do wklejenia w nowej rozmowie.

DLA KAŻDEGO ELEMENTU NAPISZ
- co to jest i gdzie jest w grze,
- rozmiar w grze i rozmiar do wygenerowania,
- listę klatek (jeśli to animacja) i co dzieje się na każdej,
- prompt do ComfyUI po angielsku (pozytywny i negatywny) i jednym zdaniem po polsku, co przedstawia,
- nazwy plików,
- potem czekaj na „zatwierdzam”.

O GRZE
- Gra 2D pixel art w przeglądarce, na telefon i komputer. Klimat starych gier pixel art (wężyk na starych telefonach, Chicken Invaders): urocza, śmieszna i przyjemna.
- Cel gry: ucieczka przed kotami, które chcą pogilgotać kapibarę. Kapibara używa rzeczy kotów na ich mapach, czyli w ich „domach” (miejscach, w których koty najczęściej siedzą) – dlatego łuk, pomarańcza i inne rzeczy. Mapa 1 jest prosta i spokojna, bo to początek gry, później dochodzą różne rzeczy.
- Plansza jest widziana z góry, a postacie są narysowane z boku.
- Mapy: 1 – trawa z rzeką dookoła (poziomy 1–5); 2 – taras z kwiatami, balonami i ptakami (6–10); 3 – piasek z lawą, łuk i włócznie (11–15); 4 – blat stołu z obrusem w ogrodzie i mini bossy (16); 5 – ruiny zamku (17–21). Mapa 6 i boss jeszcze nie są opisane – nie rób ich.
- Gra: https://baba77777g.github.io/kebab-run/game_desktop.html

WYMAGANIA TECHNICZNE (KAŻDY OBRAZEK)
- Plansza w grze ma 320×224 pikseli: pole gry 288×192 i ramka mapy 16 px dookoła. Kafelek ma 16×16 px.
- Rozmiary w grze: zwykły kot ok. 16×16 px, kapibara ok. 19×16 px, mini bossy 3–4 razy większe od zwykłego kota, przedmioty zwykle 7–16 px. Jeśli nie znasz rozmiaru, zapytaj mnie – dokładny rozmiar poda Claude Code, który podłącza grafiki.
- Gra sama zmniejsza obrazki tak, że 1 piksel obrazka = 1 piksel planszy. Dlatego to ma być prawdziwy pixel art na równej siatce (każdy „piksel” to kwadrat tej samej wielkości), bez rozmycia, bez gradientów i bez wygładzonych krawędzi.
- Tło przezroczyste (PNG). Jeśli ComfyUI tego nie umie: jednolite tło w jednym kolorze, którego nie ma na obrazku.
- Postacie patrzą w prawo. Drugą stronę gra robi lustrzanym odbiciem.
- Cień na ziemi pod postacią i przedmiotem rysuje gra – nie rysuj go na obrazku.
- Światło: jedno źródło dla całej gry, z lewej góry. Jaśniejsze krawędzie z lewej i u góry, ciemniejsze z prawej i u dołu – na każdym obrazku tak samo.
- Styl, kontur, paleta kolorów i cieniowanie – takie, jakie ustalimy w kroku 0, i takie same na każdym obrazku.
- Animacje: każda klatka to osobny plik PNG. Wszystkie klatki jednego ruchu mają ten sam rozmiar, a postać stoi w tym samym miejscu obrazka (stopy na tej samej linii). Na każdej klatce jest dokładnie ta sama postać (kolory, wzór, wielkość). Liczba klatek jak w starych grach: stanie 2, bieg 4, krótkie ruchy 2–4 – chyba że ustalimy inaczej.
- Tła: kafelki 16×16, które łączą się bez widocznych szwów. Części, które się ruszają (woda, lawa), to 2–4 klatki tego samego kafelka.
- Nazwy plików: małymi literami, bez polskich znaków, z numerem klatki: postac_ruch_01.png, postac_ruch_02.png…
- Gotowe obrazki wysyłam do rozmowy z Claude Code, który podłącza je w grze.

KOLEJNOŚĆ PRACY (LISTA KONTROLNA)
0. Styl: jeśli go jeszcze nie wybrałam, pokaż kilka stylów pixel art pasujących do gry i poczekaj na mój wybór. Potem karta postaci kapibary w tym stylu jako wzór dla wszystkiego.
1. Kapibara: stoi, biegnie, rzuca, traci serce (dostaje), ślizga się na rozlanym mleku, odlatuje od podmuchu kota (kręci się), jest łaskotana i przytulana przez kota („miziu miziu”), stoi na dużej pomarańczy, łańcuszek na plecach (balony, włócznie), trzyma łuk, czyta zwój.
2. Zwykłe koty – najpierw jeden wzór kota, potem kolory.
   Ruchy: bieg, skok, zadyszka, ogłuszony (gwiazdki nad głową), stoi zachwycony („Oooo sooo cute 🥺”), łaskocze kapibarę, wylatuje z planszy po uderzeniu (kręci się), rozpuszcza się w wodzie jak farba, zjada czekoladową biedronkę, bawi się piórkiem z włóczni (mapa 3), goni włóczkę (mapa 5), śpi i podnosi głowę (menu).
   Kolory na mapach: 1 – żółty i bordowy; 2 – pomarańczowy i ciemnoróżowy; 3 – czerwony i niebieski; 5 – brązowy i ciemnoszary (w grze są teraz ciemnozielony i brązowy – zapytaj mnie, który ma być). W menu są wszystkie kolory: żółty, bordowy, niebieski, granatowy, czerwony, pomarańczowy, ciemnozielony, szary, ciemnoróżowy, jasnoróżowy, brązowy, limonkowy.
3. Mini bossy (mapa 4): kot limonkowy i kot jasnoszary, 3–4 razy więksi od zwykłych kotów. Śpią (oddychają, z nosa leci podmuch), łapa unosi się i zgarnia, budzą się (podnoszą głowę), szary trzyma pilot (patyczek z czerwoną kulką), limonkowy gra na skrzypcach i zjada babeczkę, uciekają po wybuchu, przytulają kapibarę.
4. Mapa 1 – trawa: trawa, rzeka w ramce (woda się rusza), kamienie, kamyki, pomarańcza (zwykła, duża rosnąca na głowie, toczy się), kebab, pole, do którego wbiega kapibara, rybka z rzeki i jej chlapnięcie, szczur, czekoladowe biedronki (latają), kawa, żółte serduszko, żółte gwiazdki błyszczące wokół kapibary, gwiazdy z wodą i kałuże na końcu ataku.
5. Mapa 2 – taras: podłoga tarasu, kwiaty i dywany w ramce, przeszkody na tej mapie, balony z wodą i ich rozbryzg, wielki balon z wodą, ptaki (siedzą, płoszą się i odlatują), patelnia krążąca wokół kapibary, zraszacz.
6. Mapa 3 – piasek: piasek, lawa (rusza się), przeszkody i drzewa, łuk na polu, włócznie z piórkiem (lecą, wbijają się, łamią), udka wokół kapibary, kości ryby.
7. Mapa 4 – stół: długi obrus (przewija się w górę), ramka z czarnych płytek i 7 potarganych poduszek, rozbite szklanki, sztućce, rozlane mleko, litery Z, fala chrapania, babeczki, żółty dron, karton (zamknięty i otwierający się) z armatą, kaczuszki do kąpieli, nuty, podmuchy z nosa, wybuch „BUM”. Płatki są tylko zastępcze – nie rób ich, czekają na mój opis.
8. Mapa 5 – ruiny: kamienna posadzka, niebo z chmurami w ramce, ruiny i przeszkody, bronie, skrawki, zwoje, magiczna włóczka, miejsce teleportu.
9. Menu i ekrany: tytuł „Kebab Run”, menu i pauza (brązowe kafelki, złote napisy), szczur i śpiące koty w menu, historyjka na początku gry, ekran końca gry (kot przytula kapibarę), serca, paski z punktami, przyciski (kolory, dźwięk, pomoc), na telefonie pad 8 kierunków i przycisk ⚡, pasek z napisami i podpowiedziami.
10. Efekty: rozbryzgi wody, gwiazdki ogłuszenia, „+1 ♥”, przejścia między mapami (ptaki, ogień, kwiaty), błyski i okruszki.

NA PÓŹNIEJ (NIE RÓB, DOPÓKI NIE OPISZĘ): mapa 6, boss (duży niebieski kot), ekran „Ciąg dalszy wkrótce”, rzecz zbierana w fazach 1–2 mapy 4 (zamiast płatków), pozbywanie się skrzypiec.

Zacznij od kroku 0.
