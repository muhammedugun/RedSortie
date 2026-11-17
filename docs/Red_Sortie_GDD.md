# Game Design Document (GDD) – Red Sortie

*Sürüm 4.1 · Çalışma taslağı · 17 Kasım 2026 (sonsuz harita ve sürekli görev sistemi)*

## 1. Genel Bakış

Bu doküman, helikopter ve savaş uçağı kullanarak yıkım odaklı oynanan 2D yandan görünüm aksiyon oyununun tasarımını tanımlar. Oyun, ilham alınan referans oyunun "tatmin edici patlama ve yıkım" hissini alır; ancak yalnızca hava araçlarına odaklanan, daha dar ve derin bir deneyim sunar. Oyun tam haliyle tek seferde yayınlanır.

| Alan | Karar |
| --- | --- |
| Oyun adı | Red Sortie (İngilizce; tüm dillerde aynı ad kullanılır) |
| Tür | 2D yandan görünüm aksiyon / yıkım / hava savaşı |
| Oyuncu modu | Tek oyunculu |
| Oynanabilir araçlar | Yalnızca helikopterler ve savaş uçakları |
| Ana mod | 4 sonsuz, procedural (sabit seed) harita üzerinde kesintisiz akan görevler |
| Görsel stil | Yandan görünüm, sade vektörel 2D (SVG/kod ile çizilmiş), katmanlı paralaks arka plan |
| Hedef platformlar | Web (tarayıcı): mobil ve masaüstü; **ilk yayın yalnızca Yandex Games**. Diğer portallar (Poki, GameDistribution vb.) sonraya bırakıldı |
| Hedef yaş | 12+ |
| Şiddet seviyesi | Basit 2D grafik, kan ve parçalanma yok |
| Ton | Ciddi askeri hava harekâtı havası |
| Dil | Türkçe, İngilizce ve Rusça (portal kitlesi için) |

## 2. Vizyon ve Tasarım Sütunları

**Yüksek konsept:** Oyuncu bir helikopter ya da savaş uçağının kokpitine oturur ve çöken binalar, patlayan konvoylar ve batan gemilerle dolu haritaları havadan yok eder.

1. **Tatmin edici yıkım:** Binalar parçalanarak çöker, araçlar ikiye ayrılır, mühimmat zincirleme patlar, gemiler ortadan kırılıp batar.
2. **Havadan hakimiyet:** Tüm oynanış hava araçları etrafında kurulur; helikopterin hassasiyeti ile jetin hızı birbirinden belirgin biçimde farklı hissettirir.
3. **Silah çeşitliliği:** Makineli tüfekten otomatik topa, roketten bombaya, seyir füzesine uzanan geniş bir cephanelik.
4. **Erişilebilirlik:** Tarayıcıda tek tıkla açılır, hızlı yüklenir, kısa oturumlarla oynanır, kontroller kolay öğrenilir.
5. **Ödüllendirici ilerleme:** Tamamlanan görevler para, yeni araç, silah ve yükseltme kazandırır; oyuncu ne zaman bırakacağına kendi riskiyle karar verir.

**Hedef kitle:** Askeri havacılık meraklıları, fizik ve yıkım oyunlarını sevenler, mobil ve PC'de kısa oturumlarla stres atmak isteyenler.

## 3. Temel Oynanış Döngüsü

**Saniyelik döngü:** Uçuşu yönet, nişan noktasını seç, ateş et, yıkımı izle.

**Görev döngüsü:** Haritayı seç → (garajda hazırlanmış) araç ve silahlarla kalk → sol üstteki görevi tamamla → yeni görev gelir → ölene ya da "Görevi bitir"e kadar sürdür → skor ve ödül kazan.

**İlerleme döngüsü:** Ödül → yeni araç ve yükseltme → sortie'de daha uzağa gitme → yeni harita ve boss.

## 4. Haritalar ve Sürekli Görev Sistemi

Kampanya yapısı kaldırılmıştır. Oyunda 20 sabit görev, görev listesi ve görev seçim ekranı yoktur. Bunların yerine 4 sonsuz harita ve kesintisiz akan bir görev sistemi vardır.

### 4.1 Haritalar

- **Harita sayısı:** Yalnızca 4. Her harita bir ortamı temsil eder: Çöl, Orman, Gece Şehri, Açık Deniz.
- **Sonsuz harita:** Harita, başlangıç noktasından sağa doğru sınırsız uzar ve oyuncu ilerledikçe procedural olarak üretilir. Başlangıç (sol uç) sabit bir pist/üs bölgesidir.
- **Sabit seed:** Her haritanın seed'i oyunun içine gömülü sabit bir değerdir (haritada bir tane). Oyun çevrimdışı çalışır, seed rastgele seçilmez ve kaydedilmez; oyunu oynayan herkes her haritada aynı dünyayı görür. Aynı harita her oynayışta birebir aynıdır.
- **Deterministik üretim:** Harita parça (chunk) tabanlı üretilir. Her parça yalnızca `seed + parça numarası` ile üretilir; böylece herhangi bir parça, öncekileri üretmeden aynı biçimde yeniden oluşturulabilir. Üretim oyuncunun eylemlerinden, kare süresinden ve cihazdan bağımsızdır. Görev ve düşman yerleşimi için kullanılan rastgele sayı akışı, yalnızca görsel süs (bulut, çalı vb.) akışından ayrıdır; böylece performans ayarı harita içeriğini değiştirmez.
- **Üretilen içerik:** Zemin/dalga profili, paralaks katmanlar, binalar, ağaçlar, gemi ve liman yerleşimi, düşman konvoyları, hava savunma noktaları, savunma üsleri. Ortam başına palet, hava efekti ve nesne havuzu ayrıdır.
- **Yıkım kalıcı değildir:** Oyuncunun yıktığı şey yalnızca o sortie boyunca kalır. Yeni sortie'de harita seed'inden sıfırdan, aynen üretilir.
- **Ortam kilitleri:** Haritalar sırayla açılır: Çöl → Orman → Gece Şehri → Açık Deniz. Açılış koşulu, tüm haritalarda **toplam tamamlanan görev sayısıdır** (yıldız sistemi yoktur): Orman için 8, Gece Şehri için 22, Açık Deniz için 38 görev.

### 4.2 Sortie (oynanış turu)

- Oyuncu bir harita seçer ve garajda hazırlanmış aracıyla haritanın başlangıcından kalkar. Her sortie haritanın başından başlar.
- Sortie, **görev bitince bitmez.** Görev tamamlanınca sıradaki görev otomatik atanır; görevler ardışık ve sürekli akar.
- Sortie yalnızca iki durumda biter:
  1. **Oyuncunun aracı yok olursa (ölüm).**
  2. **Oyuncu sağ üstteki menüden "Görevi bitir" seçeneğine dokunursa.**
- Ölüm ve "Görevi bitir" sonrası sonuç ekranı gösterilir (kazanç, skor, tamamlanan görev sayısı, kat edilen mesafe). Oyuncu aynı haritayı yeniden oynayabilir, haritayı değiştirebilir ya da garaja dönebilir.
- **Kazanç kuralı:** Yıkılan her hedefin parası anında kazanılır ve HUD'da gösterilir. Ölüm ya da "Görevi bitir" fark etmeksizin sortie boyunca biriken tüm kazanç oyuncuda kalır; yürüyen görevin kazancı kaybolmaz. Ölümün bedeli yalnızca sortie'nin bitmesidir.
  - Görev tamamlanınca bonus hedef ödülü (+%50) ayrıca eklenir; yarım kalan görevde bonus hedef ödülü verilmez.
- Sağlık görev içinde yenilenmez ve görevler arasında da yenilenmez (bkz. Bölüm 6); bu yüzden sonsuz akış doğal bir dayanıklılık sınavıdır.

### 4.3 Görev akışı

- **Tek aktif görev:** Aynı anda tek ana görev yürür. Görev bilgisi HUD'un **sol üstünde** gösterilir (ör. "2 kargo kamyonunu yok et 0/2"). Görev tamamlanınca kısa bir "GÖREV TAMAM" bildirimi ve kazanç gösterilir, aynı yerde yeni görev belirir.
- **Deterministik görev dizisi:** Görev dizisi de harita seed'inden üretilir. Her sortie'de 1. görev, 2. görev ve sonrakiler her oyuncuda aynıdır; görevlerin hedefleri haritada seed ile belirlenen noktalara yerleştirilir.
- **Görev bölgeleri:** Her görevin hedefleri haritada, oyuncunun ilerleme yönünde bir "görev bölgesine" yerleştirilir. Hedefe yön ve mesafe, ekran kenarı göstergesiyle işaretlenir. Görev tamamlanınca bir sonraki görev bölgesi daha ileride bulunur.
- **Zorluk eğrisi:** Görev numarası arttıkça düşman sağlığı, hasarı, sayısı ve çıkış sıklığı yumuşak biçimde artar. Eğri bir üst sınıra yaklaşır (ayrıntı denge aşamasında). Sonsuz akışın doğal sonu ölümdür.
- **Görev tipleri:** Konvoy ve tank temizleme, hava savunma bastırma, gemi batırma, savunma (üssü koruma), boss karşılaşması.
- **Tip ağırlıkları (ortama göre):** Her haritanın kendine ait görev tipi ağırlığı vardır; Çöl: konvoy/tank ağırlıklı, Orman: hava savunma ve tank, Gece Şehri: savunma ve hava savunma, Açık Deniz: gemi. Çöl kasıtlı olarak sade tutulur: savunma ve hava savunma görevi çıkmaz. Hava savunma görevi, Orman'da ilk kez tanıtılır (Orman'ın ilk görevlerinde çıkar). Her haritada karma görevler (birden fazla tip) görev numarası ilerledikçe daha sık çıkar.
- **Ardışıklık kuralı:** Aynı tip arka arkaya en fazla 2 kez çıkar (tekrar hissini azaltmak için).
- **Konvoylar:** Konvoylar sabit durur (hareket etmez). Koruyucu tank ve uçaksavar birimleri konvoyun aralarına ve yanlarına düzensiz biçimde serpiştirilir; oyuncu önce koruyucuları etkisiz hale getirmeli ya da konvoya zarar verirken tehdidi yönetmelidir.
- **Savunma görevi:** Görev bölgesinde bir üs bulunur. Oyuncu bölgeye ulaşınca dalga tabanlı savunma başlar (3–5 dalga). Düşman dalgaları üssü hedef alır; üssün sağlık çubuğu vardır. Dalgalar yok edilirse görev tamamlanır. Üs yıkılırsa görev **başarısız** sayılır, o görevin ödülü verilmez ve sortie devam eder; sıradaki göreve geçilir (sortie sonlanmaz).
- **Boss görevleri:** Her **10. görev** boss karşılaşmasıdır. Boss, haritanın ortamına aittir (Çöl: süper ağır tank · Orman: zırhlı tren · Gece Şehri: hava savunma kalesi · Açık Deniz: ana muharebe gemisi). Boss 3 aşamalıdır ve parça parça yıkılır. İlk boss sonrasında boss'lar aynı sırayla tekrar eder ve görev numarasına göre güçlenir.
- **Bina yıkma görevi yoktur:** Binalar yalnızca ortam öğesi ve bonus hedef olarak yıkılabilir; ana hedef olarak hiçbir görev bina yıkmaya dayanmaz.
- **Görev bitirme koşulu:** Ana hedefler zorunludur; görev ana hedefler tamamlanınca biter ve bir sonraki görev başlar.
- **Bonus hedefler:** Her görevde seed'den üretilen **1 isteğe bağlı bonus hedef** bulunur (ör. belirli bir binayı yık, tek vuruşta zincirleme patlama, yalnızca roketle bitir). Elle tasarlanmış değil, ağırlığı silah ve yıkım olan bir şablon havuzundan seçilir. Bonus hedef tamamlanırsa o görevin ödülü %50 artar. Yıldız sistemi yoktur.

### 4.4 Zorluk ve başarımlar

- **Zorluk seviyeleri:** Normal ve Zor; harita bazında seçilir. Zor mod, o haritada Normal'de en az 10 görev tamamlanınca o harita için açılır. Zor mod düşman ölçekleri: sağlık +%100, hasar +%60, çıkış sıklığı +%50.
- **Başarımlar:** 20 başarım (ilk görev, ilk boss yenilgisi, tek vuruşta zincirleme patlama, hasarsız görev vb.); yıldız ve belirli görev numarasına bağlı eski başarımlar yeni sisteme uyarlanır (ör. "bir sortie'de 10 görev", "bir haritada 25 görev", "bonus hedefi 5 kez tamamla", "bir bossu hasarsız yen"). Her başarım, ortalama sortie ödülünün yaklaşık %20'si kadar para verir (bkz. Bölüm 10).

## 5. Oyuncu Araçları

Oynanabilir araçlar yalnızca helikopterler ve savaş uçaklarıdır. Kara ve deniz araçları oyunda yalnızca düşman olarak yer alır.

| Sınıf | Rol | Güçlü yanı | Zayıf yanı |
| --- | --- | --- | --- |
| Hafif taarruz helikopteri | Hızlı baskın, piyade ve hafif araç avı | Çevik, havada asılı kalabilir | Zırhı zayıf |
| Ağır taarruz helikopteri | Tank ve konvoy yok etme | Güçlü zırh, yüksek roket ateş gücü | Yavaş |
| Av uçağı (fighter) | Yüksek hızda hava ve yer hedefi vurma | Hız, güçlü topçuluk | Havada asılı kalamaz, geniş dönüş |
| Taarruz uçağı | Yer hedeflerine yakın destek | Ağır zırh, yüksek makineli ve top gücü | Düşük manevra |

**Araç isimleri:** Gerçek askeri araçlar gerçek model adlarıyla kullanılır (örn. Mi-24, F-16). Üretici firma adı ve logosu kullanılmaz. Yayın öncesi marka ve Yandex Games kuralları kontrol edilir; sorun çıkarsa isimler gerçeğe benzer kurgusal adlarla değiştirilir.

**Araç kadrosu:** 8 oynanabilir araç: 5 helikopter ve 3 uçak. Dağılım: 2 hafif taarruz helikopteri, 3 ağır taarruz helikopteri, 1 av uçağı, 2 taarruz uçağı.

**Araç listesi ve taslak statlar** (sağlık yaklaşık değerdir; hız ve manevra 1–10 göreli ölçektir; kesin sayılar denge aşamasında belirlenir):

| Araç | Sınıf | Silah slotu | Sağlık | Hız | Manevra |
| --- | --- | --- | --- | --- | --- |
| AH-6 Little Bird | Hafif taarruz helikopteri | 2 | 100 | 8 | 9 |
| AH-1 Cobra | Hafif taarruz helikopteri | 3 | 130 | 7 | 8 |
| Mi-24 Hind | Ağır taarruz helikopteri | 3 | 250 | 5 | 5 |
| AH-64 Apache | Ağır taarruz helikopteri | 3 | 250 | 6 | 6 |
| Ka-52 Alligator | Ağır taarruz helikopteri | 4 | 260 | 6 | 6 |
| F-16 | Av uçağı | 3 | 160 | 10 | 6 |
| A-10 Thunderbolt II | Taarruz uçağı | 4 | 300 | 4 | 3 |
| Su-25 | Taarruz uçağı | 3 | 260 | 5 | 4 |

**Araç dengesi ilkesi:** Araçlar birbirinden belirgin biçimde farklıdır; hafif araçlar çevik ama zayıf, ağır araçlar yavaş ama dayanıklıdır. Her aracın rolü statlarından net okunur. Sağlık görev içinde yenilenmez. Reload ve cephane çarpanları ile kısa rol açıklamaları denge aşamasında belirlenir.

**Başlangıç:** Oyuncu yalnızca AH-6 Little Bird ile başlar.

**Araç açılış programı:** Her açılan araç para ile satın alınır.

| Toplam tamamlanan görev (tüm haritalar) | Açılan araç |
| --- | --- |
| 3 | AH-1 Cobra |
| 5 | Mi-24 Hind |
| 8 | F-16 |
| 11 | AH-64 Apache |
| 14 | Su-25 |
| 17 | Ka-52 Alligator |
| 20 | A-10 Thunderbolt II |

**Garaj ve yükseltme:** Görevlerden kazanılan para ile hazır yükseltmeler satın alınır. Yükseltmeler her araç için ayrı ilerler.

- **Kategoriler (6):** Zırh, motor, silah hasarı, reload süresi, cephane kapasitesi ve manevra (dönüş/ivmelenme).
- **Seviye:** Her kategoride 10 seviye.
- **Eğri:** Etki doğrusaldır (her seviye sabit artış verir). Maliyet sert artar: her seviye bir öncekinden yaklaşık %35 pahalıdır. Son ayar 15 saatlik ilerleme hedefine göre yapılır.
- **Stat gösterimi:** Garajda araç statları çubuk ve sayı birlikte gösterilir (zırh, hız, manevra, slot sayısı); yükseltme seviyeleri statlara yansır.
- **Silah yükleme:** Silah slotları garaj ekranından düzenlenir; görev başında ayrı bir yükleme ekranı yoktur.
- **Denge notu:** 8 araç × 6 kategori × 10 seviye büyük bir yükseltme ekonomisi demektir; para kazancı ve fiyat eğrisi buna göre dengelenir (bkz. Bölüm 10).

## 6. Silah ve Hasar Sistemi

**Silah donanımı:**

- **Slot sayısı:** Araca göre değişir; her araç 2, 3 veya 4 silah slotuna sahiptir.
- **Sabit set + değiştirilebilir slotlar:** Her aracın sabit temel seti bir top/makineli tüfek ve bir roket/füzeden oluşur (1–2 slot). Kalan slotlar, açılmış silahlar arasından garajda değiştirilebilir.
- **Silah kilidi:** Oyuncu yaklaşık 4 silahla başlar; her ortam 4–5 yeni silah açar (toplam 22). Silahlar para ile satın alınır.
- **Silah adları:** Silahlar gerçek model adlarıyla kullanılır (araçlarla aynı kural: üretici adı ve logosu yok, yayın öncesi marka ve portal kuralları kontrol edilir; sorun çıkarsa kurgusal adlara geçilir).
- **Silah yükseltmesi:** Silahlar tek başına yükseltilmez; tüm yükseltmeler araç bazlıdır.
- **Silah karakteri:** Ağır silahlar yüksek hasar, düşük cephane ve uzun reload ile gelir; hafif silahlar düşük hasar, yüksek cephane ve kısa reload ile.
- **Sınıf uyumu:** Silahlar araç sınıfına göre sınırlıdır (helikopter ve jet silahları ayrıdır). H = helikopter, J = jet.

**Silah kataloğu (22 silah, taslak):**

| Tür | Silahlar |
| --- | --- |
| Makineli tüfek ve otomatik top (5) | M134 Minigun (H) · M230 30mm (H) · 2A42 30mm (H) · M61 Vulcan 20mm (J) · GAU-8 Avenger (J) |
| Roket (5) | Hydra 70 (H, güdümsüz) · S-8 (H, güdümsüz) · APKWS (H, güdümlü) · Zuni (J, güdümsüz) · S-13 (J, ağır) |
| Bomba (4) | Mk 82 (J) · Mk 84 (J, ağır) · FAB-500 (J) · GBU-12 Paveway (J, güdümlü) |
| Füze / seyir füzesi (5) | AGM-114 Hellfire (H) · 9M120 Ataka (H) · AGM-65 Maverick (J) · Kh-25 (J) · AGM-158 JASSM (J, seyir) |
| Özel (3) | CBU-97 kümeleme bombası (J) · ODAB-500 havada patlayan (J) · Hydra 70 Flechette havada patlayan (H) |

Nükleer silah oyunda yoktur. Cephane/reload değerleri henüz kesinleşmedi.

**Silah açılış programı (4 başlangıç + 18 ortam silahı = 22):** Silahlar, ilgili ortamın görev eşiği geçilince garajda satın alınabilir hâle gelir (Çöl eşiği 0, yani baştan).

| Ortam (eşik) | Açılan silahlar | Adet |
| --- | --- | --- |
| Başlangıç | Hydra 70 · Hellfire · Mk 82 · Maverick | 4 |
| Çöl (0 görev) | M134 Minigun · M61 Vulcan · M230 30mm · S-8 · Zuni | 5 |
| Orman (8 görev) | 2A42 30mm · GAU-8 Avenger · APKWS · S-13 · FAB-500 | 5 |
| Gece Şehri (22 görev) | 9M120 Ataka · Hydra 70 Flechette · GBU-12 Paveway · CBU-97 | 4 |
| Açık Deniz (38 görev) | Mk 84 · Kh-25 · AGM-158 JASSM · ODAB-500 | 4 |

Aracın sabit temel seti (ilk 1–2 slot) araçla birlikte gelir; yukarıdaki program yalnızca değiştirilebilir slotlar için geçerlidir.

**Silah mantığı:**

- **Güdümlü silahlar (güdümlü roket, füze):** Nişan noktasına yakın bir hedefe otomatik kilitlenir. Nişan noktası hedefin üzerindeyse veya yakınındaysa kilit oluşur; kilit göstergesi ekranda gösterilir.
- **Bombalar:** Nişan noktasına doğru balistik bir eğriyle atılır. Atış yörüngesi oyuncuya gösterilebilir.
- **Diğer silahlar:** Makineli tüfek, top ve güdümsüz roketler nişan noktasına doğru düz ateşlenir.

**Cephane sistemi:**

- Her silahın kendi cephanesi (şarjörü) vardır. Tüm silahlar aynı mantıkla çalışır; yalnızca sayılar farklıdır (örn. makineli tüfek 100, roket 8, bomba 2).
- Cephane bittiğinde reload otomatik başlar; oyuncunun herhangi bir tuşa basması gerekmez. Reload sırasında o silah kullanılamaz, diğer slotlar kullanılabilir.
- Reload süresi ve cephane kapasitesi yükseltme kategorileridir.
- Hasar tek değerdir: bir silahın hasarı hedef tipine (bina, araç, gemi vb.) göre değişmez.

**Hasar modeli:**

- Binalar parçalara ayrılır, çöker; moloz, toz ve ateş oluşur.
  - **Parça sayısı:** Bina boyutuna göre ölçeklenir; ortalama 30+ küçük parça, küçük binalarda daha az, büyük binalarda daha çok.
  - **Hasar mantığı:** Hasar yereldir. Vurulan bölge çöker, üstündeki kısımlar düşer.
  - **Enkaz hasarı:** Çöken bina alttaki ve yanındaki hedeflere de hasar verir.
- Düşman araçları basit biçimde parçalanır: patlayıp birkaç büyük parçaya ayrılır; tank taretleri uçabilir.
- Mühimmat patlayabilir veya yanabilir; zincirleme patlamalar komşu hedeflere zarar verir.
  - **Zincirleme patlama kaynakları:** Yalnızca belirli nesneler zincirleme patlama başlatır (yakıt tankı, cephanelik, tanker gibi). Diğer nesneler normal şekilde yok olur.
- Gemiler parçalara bölünüp batar.
  - **Parçalanma:** Vurulan noktaya göre 2–4 parçaya ayrılır; hasar yereldir.
  - **Batma süreci:** Yavaş ve gösterişlidir; gemi yanarak 5–10 saniyede batar, bu sırada ikincil patlamalar olur.
  - **Silahlar:** Batarken çalışır durumdaki silahlar ateş etmeye devam edebilir.
- Şok dalgası, ateş ve enkaz fiziği çevreyi etkiler.
  - **Şok dalgası hasarı:** Patlamaya yakınlığa göre azalan hasar verir (yakın çok, uzak az); bina parçalarını ve enkazı savurur.
  - **Oyuncuya etkisi:** Şok dalgası oyuncuya hasar vermez; araç sarsılır ve kontrol kısa süre zorlaşır.

**Çarpışma:** Araçlar binalara ve yapılara çarpmaz; binaların içinden geçebilir (arka planda yanından geçiyormuş gibi görünür). Yere çarpma mümkündür ve hasar çarpma hızına göre hesaplanır.

**Oyuncu hasarı:** Oyuncu ölürse sortie biter (bkz. Bölüm 4.2). Araçların sağlık çubuğu vardır; kritik hasarda motor yangını ve kontrol kaybı yaşanır. Yakıt sınırsızdır. Mühimmat silah başına cephane ve otomatik reload ile sınırlıdır; denge cephane kapasitesi, reload süreleri ve düşman tehdidiyle sağlanır. Görev içinde ikmal noktası yoktur.

## 7. Düşmanlar ve Yapay Zekâ

- **Piyade:** Tüfek ve omuz atar füzesiyle alçak uçuşlara tehdit.
- **Tanklar ve zırhlı araçlar:** Yer hedefi, yüksek zırh.
- **Hava savunma:** Şilka benzeri uçaksavar toplar, S-300 benzeri uzun menzilli füze sistemleri.
- **Dronlar ve bomba yüklü araçlar:** Oyuncuyu veya yapıları hedef alan kamikaze tehditleri.
- **Deniz birimleri:** Muhrip ve destroyerler; güçlü hava savunma.
- **Boss'lar (harita sırasıyla, her 10. görevde):** Çöl: süper ağır tank · Orman: zırhlı tren · Gece Şehri: hava savunma kalesi (binalara gömülü, katmanlı yapı) · Açık Deniz: ana muharebe gemisi. Hepsi 3 aşamalı, parça parça yıkılan hedeflerdir.

**Yapay zekâ ilkesi:** Düşmanlar oyuncuyu fark ettiğinde nişan alır, hava savunma menzile girince ateş açar. Zorluk seviyesi düşman tepki süresini ve isabet oranını değiştirir. Dayanıklılık dengesi, düşmanlar çok kolay ölmeyecek şekilde ayarlanır.

## 8. Kontroller ve Arayüz

- **Mobil:** Sol altta sanal joystick ile uçuş; sağ altta silah düğmeleri (her düğmede silah adı, kalan cephane sayısı ve reload halkası, seçili silah vurgulu; slot sayısı araca göre 2–4); yatay ekran. Araç joystick ile uçurulur, nişan noktası ekrana dokunarak seçilir.
- **Nişan alma:** Araç yönü ile nişan birbirinden bağımsızdır. Nişan noktası mobilde dokunarak, PC'de fare imleciyle seçilir; silahlar o noktaya doğru ateşlenir. Helikopterde namlu/silah kulesi nişan noktasına döner, gövde uçuş yönüne bakar. Jette burun hareket yönünü gösterir; silahlar yine nişan noktasına ateşlenir. Nişan noktası ekranda gösterilir. Güdümlü silahlar nişan noktasına yakın hedefe kilitlenir; bombalar balistik eğriyle nişan noktasına atılır (bkz. Bölüm 6).
- **PC:** WASD veya ok tuşları ile uçuş, fare ile nişan, sol tık ile ateş, 1–4 tuşlarıyla silah değiştirme (aracın slot sayısı kadar); oyun kolu isteğe bağlı. Cihaz türü otomatik algılanır ve uygun arayüz gösterilir.
- **Uçuş hissi:** Her sınıfın kendi uçuş modeli vardır.
  - **Helikopter:** Hibrit model. Araç hareket yönüne doğru görsel olarak yatar ve eğim hissi verir, ancak kontrol arcade kadar basittir (yatay ve dikey hız doğrudan kontrol edilir).
  - **Jet (av ve taarruz uçağı):** Sürekli ileri gider; oyuncu yalnızca yönü ve hızı ayarlar. Havada asılı kalamaz, dönüş yarıçapı geniştir. Joystick (mobil) veya WASD/ok tuşları (PC) hedef uçuş yönünü belirler; uçak o yöne yavaşça döner.
  - **Araçlar arası fark:** Gerçekçi ağırlık hissi; yavaş ivmelenme ve belirgin atalet. Hafif araçlar çevik, ağır araçlar belirgin biçimde daha ağır tepki verir.
- **Öğretim:** Ayrı eğitim görevi yoktur. Haritadaki ilk görevde ipuçları hedefe bağlı adım adım verilir (uçuş → nişan → ateş → silah değiştirme); oyuncu bir adımı yaptıkça sıradaki ipucu çıkar. İpuçları cihaza göre dokunmatik veya klavye/fare olarak uyarlanır.
- **Arayüz öğeleri:** Harita seçimi, araç seçimi, garaj ve yükseltmeler (silah slot düzenleme dahil), başarımlar, liderlik tablosu, ayarlar.
- **Görev içi HUD:** Sol üstte sayısal sağlık çubuğu, para (anlık kazanç göstergesiyle), skor, kat edilen mesafe ve güncel görev hedefi sayacı (örn. "2 kargo kamyonunu yok et 0/2"), görev numarası ve bonus hedef. Görev tamamlanınca aynı alanda yeni görev belirir. Savunma görevlerinde üs sağlık çubuğu ve dalga sayacı gösterilir. Sağ üstte yakınlaştırma/uzaklaştırma düğmeleri, zoom kaydırıcısı ve menü düğmesi; menüde **"Görevi bitir"** seçeneği bulunur (sortie'yi bitirir). Ekran dışındaki düşmanlar kenarda yön ve mesafe göstergesiyle işaretlenir. Yakıt göstergesi yoktur; mühimmat silah düğmelerinde gösterilir. Minimap gerekirse eklenir.
- **Kamera:** Oyuncuyu takip eden yatay kaydırmalı yandan kamera; oyuncu zoom seviyesini değiştirebilir.

## 9. Sanat ve Ses

**Marka ve görsel kimlik:**

- **Ad:** Red Sortie. "Sortie", bir hava aracının tek bir harekât uçuşunu (kalkış, görev, dönüş) ifade eder; oyundaki her görev bu yapıdadır. Ad, ciddi askeri operasyon kod adı havası taşır.
- **Renk kimliği:** Ana palet haki-gri (askeri). Vurgu rengi amber/sarı; hedef işaretleri, uyarılar ve düğme vurguları için kullanılır. Kırmızı vurgu zorunlu değildir; kullanılacaksa yalnızca küçük, kontrollü ölçüde yer alır.
- **Logo:** Yazı + genel/kurgusal bir hava aracı silüeti. Silüet gerçek bir modele dayanmaz; marka ve telif riski taşımaz.
- **Arayüz yazı tipi:** Askeri stencil (kalın, köşeli).
- **Ana menü arka planı:** Sabit hangar sahnesi; seçili araç önde, vitrin gibi sergilenir. Araç değiştirilince sahnede kayarak yer değiştirir (garaj ve araç seçimi ile bütünleşik).

- **Görsel stil:** Yandan görünüm, sade ve stilize vektörel 2D. Tüm görseller (araçlar, binalar, düşmanlar, arayüz) SVG veya kodla çizilir; harici sprite'a bağımlılık yoktur. Düz renkli yüzeyler, net hatlar ve sınırlı detay kullanılır. Referans oyundaki düzen ve atmosfer (paralaks katmanlar, bulutlar, tepeler, şehir silüeti, ağaçlar, çim zemin) korunur, çizim tarzı kopyalanmaz.
- **Üretim yöntemi:** Sprite'lar SVG olarak hazırlanıp çalışma anında dokuya dönüştürülür veya Phaser Graphics ile çizilir. Arka plan katmanları kodla üretilir. Parçalanabilir bina ve araçlar önceden bölünmüş vektör parçalardan oluşur. Ses efektleri kod tabanlı sentezle üretilir.
- **Savaş efektleri:** Roket duman izleri, patlama ve ateş parçacıkları, bina hasar delikleri, enkaz. Parlak patlamalar sade zeminin üzerinde öne çıkar. Görsel tatmin önceliklidir; mobilde de yüksek parça sayısı hedeflenir.
- **Performans avantajı:** Vektörel stil dokuları küçük tutar, ilk yüklemeyi hızlandırır ve düşük donanımlı telefonlarda bellek kullanımını azaltır.
- **Ortamlar:** Çöl, orman, gece şehri ve açık deniz; her biri kendine özgü renk paleti ve hava efektleri kullanır.
- **Ses:** Güçlü patlama sesleri, motor ve silah efektleri, tempolu görev müzikleri. Efektler ve müzik Web Audio ile kodla sentezlenir; harici ses dosyası kullanılmaz. Ton ciddi askeri havaya uygun, gergin ve ritmik olur.
- **Performans hedefi:** Düşük donanımlı telefonların tarayıcısında akıcı çalışması için parça ve parçacık sayısı otomatik uyum sistemiyle yönetilir (bkz. Bölüm 11); ilk yükleme küçük tutulur.

## 10. İlerleme ve Ekonomi

- **Para:** Anında kazanılır; ödül yıkılan hedeflerin değeri üzerinden hesaplanır, bonus hedef tamamlanırsa %50 artar (ölüm kuralı için bkz. Bölüm 4.2). Zincirleme/combo bonusu yoktur. Başarımlar yaklaşık %20 görev ödülü kadar para verir.
- **Skor:** Sortie skoru, yıkılan hedeflerin değeri ile zorluk çarpanının çarpımıdır (Normal ×1, Zor ×2). Skor, para ödülünden ayrı bir değerdir ve liderlik tablosunda kullanılır.
- **İlerleme süresi hedefi:** Tüm araçların açılıp satın alınması yaklaşık 5 saat, tüm yükseltmeler yaklaşık 15 saat sürecek şekilde dengelenir (kısa oturum odaklı). Yayın öncesi görev başına ortalama kazanç ve görev süresi bu hedefe göre ayarlanır; sonsuz akış sayesinde ekonomi sortie uzunluğuyla ölçeklenir, Zor mod ve ileri görev numaraları daha yüksek kazanç sağlar.
- **Araç kilidi:** Bkz. Bölüm 5 (araç açılış programı). Açılan araç para ile satın alınır.
- **Silah kilidi:** Başlangıçta ~4 silah, her ortam 4–5 silah açar; silahlar para ile satın alınır.
- **Yükseltmeler:** Para ile satın alınır, her araç için ayrı ilerler (6 kategori × 10 seviye; maliyet her seviyede ~%35 artar).
- **Para kazanma modeli:** Yandex Games reklamları: her sortie sonunda ara geçiş reklamı (portal sıklık kurallarına uyulur), ödüllü reklam (sortie kazancını 2 katına çıkarır). Uygulama içi satın alma yoktur; gelir yalnızca reklamlardan sağlanır.
- **Liderlik tablosu:** Harita başına en yüksek sortie skoru üzerinden sıralanır (genel sıralama 4 haritanın en yüksek skorlarının toplamıdır; seed sabit olduğu için herkes aynı koşullarda yarışır); Yandex Games SDK'sı üzerinden çalışır.

## 11. Teknik Gereksinimler

- **Hedef tarayıcılar:** Güncel Chrome, Safari (iOS dahil), Firefox ve Edge; düşük donanımlı Android telefonlar dahil.
- **Yükleme ve boyut:** İlk yükleme birkaç MB ile sınırlı tutulur, toplam paket Yandex Games sınırlarının altında kalır; görseller ve sesler gerektikçe yüklenir.
- **Yıkım sistemi:** Parçalanabilir bina ve araç modeli, performans için parça sayısı sınırı.
  - **Aktif parça limiti (otomatik uyum):** Mobilde de yüksek parça sayısı hedeflenir. Oyun FPS'i izler; FPS hedefin altına düşerse aktif parça ve parçacık sayısı otomatik azaltılır, toparlanınca tekrar artırılır.
  - **Enkaz kalıcılığı:** Yere düşen enkaz zeminde kalır; limit aşılınca en eski parçalar silinir.
- **Oyun motoru:** Phaser 3 (WebGL, Canvas yedekli). Mobil ve masaüstü tarayıcılarda tek kod tabanı; dokunmatik ve klavye girdisi motor üzerinden yönetilir.
- **Fizik:** Uçuş, mermi ve çarpışmalar için Arcade Physics. Yıkım için önceden parçalanmış sprite'lar kullanılır; yalnızca sınırlı sayıda enkaz parçası Matter.js ile simüle edilir.
- **Portal SDK'sı:** Yandex Games SDK'sı ince bir sarmalayıcı katman üzerinden bağlanır; ileride başka portal eklenmesi kolay olsun diye katman soyut tutulur. Reklam, ilerleme kaydı ve liderlik tablosu bu katmandan geçer; yerel kayıt yedek olarak tutulur.
- **Mobil öncelikli performans:** Otomatik kalite uyumu düşük donanımlı telefonlara göre çalışır; PC'de yüksek kalite seçeneği sunulur.
- **Portal gereksinimleri:** Yandex Games'in paket boyutu, SDK ve dil kuralları güncel olarak kontrol edilir.

## 12. Geliştirme Aşamaları

1. **Prototip:** Bir helikopter, bir jet, tek harita, temel yıkım ve silah sistemi.
2. **Dikey dilim:** 3 görev, 2 ortam, 1 boss, tam HUD ve ses. Başarı ölçütü: düşük donanımlı telefonda otomatik kalite uyumuyla 30+ FPS.
3. **Alfa:** 8 araç (4 sınıf), 10 görev, garaj ve yükseltmeler.
4. **Beta:** 4 sonsuz harita (sabit seed), görev üretimi ve boss döngüsü, başarımlar, liderlik tablosu, zorluk dengesi, performans iyileştirme.
5. **Yayın:** Yandex Games'te tam oyunun yayını.

## 13. Riskler ve Fırsatlar

**Riskler**

- Yalnızca hava araçları olduğu için oynanış çeşitliliğinin sınırlı kalma riski.
- Procedural görevlerin tekrara düşmesi; yıkım dışı hedeflerin sıkıcı olması. Sabit seed nedeniyle her sortie aynı başlangıcı oynar; erken görevlerin tekrar hissi.
- Sonsuz zorluk eğrisinin dengesi; ölümde kazanç kaybolmadığı için oyuncunun riskli oynamaya meyletmesi dengelenmelidir.
- Sonsuz haritada nesne ve enkaz birikimi; parça (chunk) boşaltma ve bellek yönetimi gerekir.
- Düşman zorluğunun fazla düşük ya da yüksek ayarlanması.
- Sade vektörel stilin referans oyuna göre daha az etkileyici görünme riski; patlama, duman ve kamera efektleriyle dengelenir.
- Yıkım fiziğinin tarayıcıda, özellikle düşük donanımlı telefonlarda performans sorunu çıkarması; otomatik kalite uyumuyla dengelenir.
- 22 silah ile 8 araç kadrosunun denge yükü; sınıf bazlı silah uyumu bu yükü azaltır.
- Sert yükseltme maliyeti eğrisi (+%35/seviye) son seviyeleri çok pahalı yapabilir; 15 saatlik hedefle birlikte test edilmelidir.

**Fırsatlar**

- Uçuş modeli ve silah çeşitliliği ile hava savaşı odaklı net bir kimlik.
- Boss ve özel silahlarla akılda kalan anlar.
- Türkçe dahil geniş lokalizasyon.
- Liderlik tablosu ve Zor mod ile tekrar oynanabilirlik.

## 14. Açık Sorular

- Araçların kesin sağlık değerleri, hız ve manevra sayıları ile kısa rol açıklamaları; her silahın cephane/reload değerleri ve rolü.
- Fiyat ve ödül eğrisinin sayısal değerleri (başlangıç maliyeti, görev ödülü aralığı).
- Görev bölgeleri arasındaki mesafe, savunma görevlerinin dalga sayısı/üs sağlığı ve chunk boyutu.
- Her sortie haritanın başından mı başlar, yoksa oyuncu kaldığı görevden/mesafeden devam edebilir mi? (Şu an: her zaman baştan.)
- Başarısız savunma görevinin sonucunun kesinleşmesi.
- Görev şablonları, bonus hedef havuzu, görev adları ve boss aşamalarının ayrıntıları.
- Gerçek araç ve silah adları için marka kontrolü ve Yandex Games kurallarının güncel kontrolü.
- Poki, GameDistribution ve diğer portallar: yayın sonrasına ertelendi.

## 15. Terimler

**Taarruz uçağı:** Yer hedeflerine yakın destek veren, zırhlı uçak · **HUD:** Ekrandaki sağlık, kalan cephane, reload durumu ve hedef göstergeleri · **Boss:** Çok aşamalı güçlü düşman hedef.
