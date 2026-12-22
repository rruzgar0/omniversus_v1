(function () {
      const CATEGORIES = [
  {
    "id": "stars",
    "num": "01",
    "tag": "YILDIZLAR",
    "titleEn": "Stars",
    "titleTr": "Yıldızlar",
    "desc": "Çekirdeklerinde nükleer füzyonla enerji üreten, evrenin kimyasal element fabrikaları olan plazma küreleri.",
    "formation": {
      "title": "Yıldızlar Nasıl Oluşur?",
      "intro": "Yıldızlar, uzaydaki soğuk ve dev moleküler hidrojen-helyum bulutlarının kendi kütleçekimleri altında çökmesiyle doğar. Çöken gaz kütlesi merkezde sıkıştıkça ısınır ve milyonlarca derecelik çekirdek sıcaklığına ulaştığında nükleer füzyon ateşlenir.",
      "steps": [
        {
          "step": "01",
          "label": "Moleküler Bulut Çöküşü",
          "detail": "Yakındaki bir süpernova şok dalgası veya yoğunluk artışı, soğuk gaz bulutunu (Jeans kütlesini aştığında) kendi içine çökertir."
        },
        {
          "step": "02",
          "label": "Önyıldız (Protostar)",
          "detail": "Çöken madde dönerek düzleşen bir disk oluşturur; merkezdeki yoğun sıcak çekirdek kütleçekim enerjisini ısıya çevirir."
        },
        {
          "step": "03",
          "label": "Nükleer Füzyon Ateşlemesi",
          "detail": "Merkez ~10–15 milyon Kelvin'e ulaştığında hidrojen çekirdekleri helyuma dönüşmeye başlar ve radyasyon basıncı çöküşü dengeler."
        },
        {
          "step": "04",
          "label": "Anakol ve Evrim",
          "detail": "Yıldız kütlesine bağlı olarak milyonlarca ila trilyonlarca yıl parlar; sonunda beyaz cüce, nötron yıldızı veya kara deliğe dönüşür."
        }
      ]
    }
  },
  {
    "id": "systems",
    "num": "02",
    "tag": "SİSTEMLER VE ÖTEGEZEGENLER",
    "titleEn": "Systems",
    "titleTr": "Sistemler",
    "desc": "Kütleçekimle birbirine bağlı yıldızlar, gezegenler, halkalar ve yaşanabilir bölge dünyaları.",
    "formation": {
      "title": "Gezegen ve Yıldız Sistemleri Nasıl Oluşur?",
      "intro": "Bir yıldız doğduğunda çevresinde kalan gaz ve toz artıkları açısal momentum korunumu nedeniyle yassı bir ön-gezegen diskine dönüşür. Milyonlarca yıl içinde toz tanecikleri çarpışıp yapışarak gezegenleri ve uydu sistemlerini inşa eder.",
      "steps": [
        {
          "step": "01",
          "label": "Ön-Gezegen Diski",
          "detail": "Genç yıldızı saran gaz-toz bulutu dönme ekseni etrafında düzleşerek ince bir disk hâlini alır."
        },
        {
          "step": "02",
          "label": "Toz Birikimi (Akresyon)",
          "detail": "Mikroskobik tozlar elektrostatik kuvvetle büyüyerek çakıl taşlarına, ardından kilometrelerce genişlikte gezegenimsi cisimlere (planetesimal) dönüşür."
        },
        {
          "step": "03",
          "label": "Karasal ve Gaz Devi Kuşağı",
          "detail": "Yıldıza yakın sıcak bölgede kayalık gezegenler, kar çizgisinin ötesindeki soğuk bölgede ise buz-gaz devleri şekillenir."
        },
        {
          "step": "04",
          "label": "Yörünge Göçü ve Denge",
          "detail": "Dev gezegenlerin kütleçekimsel etkileşimleri ve çarpışmaları sistemi temizleyerek kararlı yörüngelere ve rezonanslara oturtur."
        }
      ]
    }
  },
  {
    "id": "nebulae",
    "num": "03",
    "tag": "NEBULALAR",
    "titleEn": "Nebulae",
    "titleTr": "Bulutsular",
    "desc": "Yeni yıldızların doğduğu devasa gaz-toz bulutları ve ölen yıldızların uzaya saçtığı parlak kalıntılar.",
    "formation": {
      "title": "Bulutsular (Nebulalar) Nasıl Oluşur?",
      "intro": "Bulutsular iki temel yolla ortaya çıkar: ya evrendeki ilkel gazın bir araya gelerek yeni yıldız doğumevlerini oluşturmasıyla ya da ömrünü tamamlayan yıldızların dış katmanlarını uzaya püskürtmesi ve süpernova patlamalarıyla parçalanmasıyla.",
      "steps": [
        {
          "step": "01",
          "label": "Süpernova Patlamaları",
          "detail": "Dev yıldızlar çöktüğünde dış katmanlarını şok dalgasıyla uzaya saçar; Yengeç Bulutsusu gibi ağır elementçe zengin kalıntılar doğar."
        },
        {
          "step": "02",
          "label": "Gezegenimsi Bulutsular",
          "detail": "Güneş benzeri yıldızlar kırmızı dev evresinin sonunda dış gaz kabuklarını yavaşça bırakarak Helix veya Halka Bulutsusu gibi simetrik yapılar kurar."
        },
        {
          "step": "03",
          "label": "İyonizasyon ve Parlama",
          "detail": "Yakındaki sıcak genç yıldızların morötesi ışınları hidrojen ve oksijen gazını iyonize ederek bulutsuların kırmızı, mor ve turkuaz parlamasını sağlar."
        },
        {
          "step": "04",
          "label": "Yıldız Doğum Döngüsü",
          "detail": "Zamanla soğuyup yoğunlaşan bu küller yeniden çökerek yeni yıldızlara ve gezegenlere dönüşür."
        }
      ]
    }
  },
  {
    "id": "galaxies",
    "num": "04",
    "tag": "GALAKSİLER",
    "titleEn": "Galaxies",
    "titleTr": "Gökadalar",
    "desc": "Milyarlarca yıldızı, nebulayı, karanlık maddeyi ve merkezindeki süper kütleli kara delikleri bir arada tutan dev adalar.",
    "formation": {
      "title": "Galaksiler (Gökadalar) Nasıl Oluşur?",
      "intro": "Büyük Patlama'dan yüz milyonlarca yıl sonra, görünmez karanlık maddenin oluşturduğu kütleçekim kuyuları çevredeki gazı içine çekti. Bu ilkel gaz bulutları yıldız kümelerini doğurdu ve zamanla birbirleriyle birleşerek dev sarmal ve eliptik galaksileri meydana getirdi.",
      "steps": [
        {
          "step": "01",
          "label": "Karanlık Madde Tohumları",
          "detail": "Erken evrendeki küçük yoğunluk farkları karanlık madde sayesinde büyüyerek dev kütleçekim havuzlarını oluşturdu."
        },
        {
          "step": "02",
          "label": "Gaz Akışı ve Diskleşme",
          "detail": "Soğuk hidrojen gazı bu havuzlara aktı; açısal momentum nedeniyle dönen yassı bir disk ve ilk yıldız popülasyonu doğdu."
        },
        {
          "step": "03",
          "label": "Hiyerarşik Birleşmeler",
          "detail": "Küçük cüce galaksiler ve yıldız kümeleri milyarlarca yıl boyunca çarpışıp birleşerek Samanyolu ve Andromeda ölçeğine ulaştı."
        },
        {
          "step": "04",
          "label": "Sarmal Kollar ve Merkezi Kara Delik",
          "detail": "Merkezde süper kütleli kara delikler büyürken yoğunluk dalgaları galaksilere sarmal veya merceksi şekillerini verir."
        }
      ]
    }
  },
  {
    "id": "black-holes",
    "num": "05",
    "tag": "KARA DELİKLER VE SOLUCAN DELİKLERİ",
    "titleEn": "Black Holes",
    "titleTr": "Kara Delikler",
    "desc": "Uzay-zamanı ışığın dahi kaçamayacağı ölçüde büken gök cisimleri ve genel göreliliğin öngördüğü solucan delikleri.",
    "formation": {
      "title": "Kara Delikler Nasıl Oluşur?",
      "intro": "Kara delikler, çok büyük miktardaki kütlenin son derece küçük bir hacme sıkışarak kütleçekiminin diğer tüm kuvvetlere üstün gelmesiyle oluşur. Olay ufkunun ötesinde kaçış hızı ışık hızını aşar ve uzay-zaman tekilliğe doğru bükülür.",
      "steps": [
        {
          "step": "01",
          "label": "Yıldızsal Çöküş",
          "detail": "Güneş'in ~20 katından büyük yıldızlar demir çekirdeğe ulaştığında füzyon durur; çekirdek saniyeler içinde çökerek yıldızsal kara delik oluşturur."
        },
        {
          "step": "02",
          "label": "Doğrudan Gaz Çöküşü",
          "detail": "Erken evrendeki aşırı yoğun dev gaz bulutları yıldız evresini atlayarak doğrudan süper kütleli kara delik tohumlarına çökebilir."
        },
        {
          "step": "03",
          "label": "Birleşme ve Yığılma",
          "detail": "Kara delikler çevrelerindeki gazı yığılma diskinde ısıtarak yutar ve diğer kara deliklerle birleşerek milyarlarca Güneş kütlesine ulaşır."
        },
        {
          "step": "04",
          "label": "Olay Ufku ve Foton Halkası",
          "detail": "Geri dönüşün olmadığı sınır (Schwarzschild yarıçapı) oluşur; çevresindeki ışık bükülerek parlak yığılma diski ve gölge oluşturur."
        }
      ],
      "extra": {
        "title": "🕳️↔️ Solucan Delikleri (Einstein-Rosen Köprüsü) Hakkında",
        "text": "Genel görelilik denklemleri yalnızca tek yönlü kara deliklere değil, uzay-zamanın iki uzak bölgesini birbirine bağlayan teorik tünellere (solucan delikleri) de izin verir. 1935'te Einstein ve Nathan Rosen bu köprüleri matematiksel olarak tanımladı; ancak içinden ışık bile geçemeden çöktüklerini gördü. Kip Thorne ve Michael Morris'in 1988 çözümüne göre bir solucan deliğinin açık ve geçilebilir kalabilmesi için kütleçekimi iten egzotik madde (negatif enerji yoğunluğu) gerekir. Aşağıdaki 'Einstein-Rosen Bridge (Wormholes)' kartında tüm ayrıntıları inceleyebilirsiniz."
      }
    }
  },
  {
    "id": "structures",
    "num": "06",
    "tag": "KOZMİK YAPILAR VE OLAYLAR",
    "titleEn": "Cosmic Structures",
    "titleTr": "Kozmik Yapılar",
    "desc": "Evrenin ilk ışığından süperkümelerine ve dev boşluklarına uzanan en büyük ölçekli kozmolojik oluşumlar.",
    "formation": {
      "title": "Kozmik Yapılar Nasıl Oluşur?",
      "intro": "Yüz milyonlarca ışık yılı genişliğindeki süperkümeler ve dev kozmik boşluklar, evrenin ilk saniyesindeki mikroskobik kuantum dalgalanmalarının milyarlarca yıl boyunca kütleçekimiyle büyümesinin sonucudur.",
      "steps": [
        {
          "step": "01",
          "label": "Kuantum Dalgalanmaları",
          "detail": "Enflasyon (şişme) dönemi, mikroskobik enerji dalgalanmalarını kozmik ölçeğe genişleterek yoğun ve seyrek bölgeler yarattı."
        },
        {
          "step": "02",
          "label": "Kozmik İlk Işık (CMB)",
          "detail": "380.000 yıl sonra elektronlar çekirdeklere bağlandığında fotonlar serbest kalarak bu ilk yoğunluk haritasını uzaya kaydetti."
        },
        {
          "step": "03",
          "label": "Kozmik Ağ İplikçikleri",
          "detail": "Madde yoğun bölgelere aktıkça galaksileri birbirine bağlayan dev karanlık madde filamentleri ve düğüm noktaları (süperkümeler) oluştu."
        },
        {
          "step": "04",
          "label": "Kozmik Boşlukların Genişlemesi",
          "detail": "Madde boşaldıkça arada kalan seyrek alanlar karanlık enerjinin de etkisiyle yüz milyonlarca ışık yıllık boşluklara (void) dönüştü."
        }
      ]
    }
  },
  {
    "id": "theories",
    "num": "07",
    "tag": "BİLİMSEL TEORİLER",
    "titleEn": "Theories",
    "titleTr": "Teoriler",
    "desc": "Modern fizik, kozmoloji ve astrofizikte evrenin kökenini ve işleyişini açıklayan en güçlü bilimsel teoriler.",
    "formation": {
      "title": "Bilimsel Teoriler Nasıl Oluşur ve Doğrulanır?",
      "intro": "Kozmolojide bir teori, günlük dildeki 'tahmin' anlamından tamamen farklıdır; gözlemlerle desteklenen, matematiksel olarak tutarlı ve yeni öngörülerde bulunarak defalarca test edilen kapsamlı açıklama çerçevesidir.",
      "steps": [
        {
          "step": "01",
          "label": "Gözlem ve Anomali",
          "detail": "Teleskoplar veya deneyler mevcut yasalarla açıklanamayan bir olgu (ör. hızlanan evren genişlemesi) tespit eder."
        },
        {
          "step": "02",
          "label": "Matematiksel Modelleme",
          "detail": "Fizikçiler bu olguyu temel ilkelerden hareketle tutarlı denklemler ve simülasyonlarla ifade eder."
        },
        {
          "step": "03",
          "label": "Yanlışlanabilir Öngörü",
          "detail": "Model, daha önce gözlenmemiş yeni etkiler (ör. kütleçekim dalgaları veya CMB dalgalanmaları) öngörür."
        },
        {
          "step": "04",
          "label": "Bağımsız Doğrulama",
          "detail": "Farklı gözlemevleri ve deneyler aynı sonucu doğruladığında model modern bilimin temel teorileri arasına girer."
        }
      ]
    }
  },
  {
    "id": "sci-fi",
    "num": "08",
    "tag": "BİLİM KURGU & UZAY SİNEMASI",
    "titleEn": "Sci-Fi Space & Theories",
    "titleTr": "Bilim Kurgu Filmleri & Teoriler",
    "desc": "Interstellar, The Martian, 2001: A Space Odyssey, Contact, Arrival ve Dune gibi kült uzay filmlerinin arkasındaki gerçek astrofizik teorileri.",
    "formation": {
      "title": "Bilim Kurgu Uzay Teorileri Nasıl Şekillenir?",
      "intro": "Başarılı uzay sineması, hayal gücünü gerçek astrofizik danışmanlığıyla buluşturur. Gerçek denklemlerden beslenen görsel simülasyonlar, zaman zaman akademik araştırmalara bile yeni bakış açıları kazandırır.",
      "steps": [
        {
          "step": "01",
          "label": "Bilimsel Danışmanlık",
          "detail": "Kip Thorne, Carl Sagan veya NASA JPL mühendisleri gibi uzmanlar hikâyenin fiziksel sınırlarını belirler."
        },
        {
          "step": "02",
          "label": "Denklemden Görsele",
          "detail": "Örneğin Interstellar'daki Gargantua, gerçek genel görelilik ışın izleme yazılımlarıyla (DNGR) hesaplanıp çizildi."
        },
        {
          "step": "03",
          "label": "Bilimsel Spekülasyon",
          "detail": "Henüz deneyle doğrulanmamış ama denklemlerin izin verdiği solucan delikleri veya çoklu boyutlar hikâyeye dahil edilir."
        },
        {
          "step": "04",
          "label": "Toplumsal İlham",
          "detail": "Bu yapımlar karmaşık fizik kavramlarını milyonlarca insana sevdirerek gerçek uzay araştırmalarına ilgiyi büyütür."
        }
      ]
    }
  },
  {
    "id": "comparison",
    "num": "09",
    "tag": "KOZMİK ÖLÇEK KARŞILAŞTIRMASI",
    "titleEn": "Comparison",
    "titleTr": "Karşılaştırma",
    "desc": "Güneş, Sagittarius A*, Betelgeuse, UY Scuti, M87* ve TON 618'in gerçek yarıçap (R☉) ve kütle (M☉) oranlarını karşılaştırın.",
    "formation": {
      "title": "Kozmik Ölçek Karşılaştırmaları Nasıl Hesaplanır?",
      "intro": "Evrendeki en büyük yıldızlar ile süper kütleli kara delikler arasındaki fark akıl almaz boyutlardadır. Bilim insanları bu uçurumları kıyaslamak için Güneş'i temel birim (1 R☉ yarıçap ve 1 M☉ kütle) kabul eder.",
      "steps": [
        {
          "step": "01",
          "label": "Güneş Referans Birimi",
          "detail": "Güneş yarıçapı (~696.340 km) 1 R☉, kütlesi ise 1 M☉ olarak alınarak tüm gök cisimleri aynı ölçüde ifade edilir."
        },
        {
          "step": "02",
          "label": "Olay Ufku Hesabı",
          "detail": "Kara deliklerin boyutu Schwarzschild yarıçapı formülüyle (Rs = 2GM/c²) kütlelerinden doğrudan hesaplanır."
        },
        {
          "step": "03",
          "label": "Logaritmik Görselleştirme",
          "detail": "1 R☉ ile 280.000 R☉ aynı ekrana sığmayacağı için yan yana görünümde logaritmik ölçek kullanılır."
        },
        {
          "step": "04",
          "label": "1:1 Doğrusal Oran",
          "detail": "İkili kıyaslayıcıda iki cisim birbirine göre gerçek doğrusal çap veya kütle oranıyla ölçeklendirilir."
        }
      ]
    }
  }
];
      const CATALOG = [
  {
    "id": "betelgeuse",
    "category": "stars",
    "nameEn": "Betelgeuse",
    "nameTr": "Avcı Takımyıldızı Kırmızı Süperdevi (Alpha Orionis)",
    "badge": "Kırmızı Süperdev",
    "discoverer": "Antik gökbilimciler & John Herschel (1836 değişkenlik)",
    "year": "Antik Çağ / 1836",
    "distance": "~548 Işık Yılı",
    "scale": "Güneş'ten ~764 kat büyük yarıçap",
    "img": "https://images-assets.nasa.gov/image/PIA16680/PIA16680~thumb.jpg",
    "nasaQuery": "Betelgeuse star Hubble",
    "nasaUrl": "https://science.nasa.gov/image-detail/betelgeuse-location-and-size/",
    "alt": "NASA Hubble Uzay Teleskobu ile alınan Betelgeuse kırmızı süperdev yıldızı görüntüsü",
    "summary": "Avcı (Orion) Takımyıldızı'nın sol omzunda parlayan, ömrünün son evresindeki devasa kırmızı süperdev yıldız.",
    "story": [
      "Avcı Takımyıldızı'nın turuncu-kırmızı omzu olan Betelgeuse, binlerce yıldır çıplak gözle izlenmektedir. 1836 yılında Sir John Herschel, yıldızın parlaklığının düzenli olmayan aralıklarla değiştiğini bilimsel olarak kayda geçirdi.",
      "2019–2020 arasında gerçekleşen 'Büyük Sönükleşme' olayı sırasında yıldızın ani kararması, astronomi dünyasında yakın bir süpernova patlaması yaşanabileceği heyecanını doğurdu; ancak Hubble gözlemleri bunun yıldızın püskürttüğü dev bir toz bulutundan kaynaklandığını gösterdi."
    ],
    "theories": [
      {
        "title": "Büyük Sönükleşme ve Yüzey Kütle Atımı Teorisi",
        "text": "Dev konveksiyon hücrelerinin yüzeyden büyük miktarda sıcak plazma fırlatması ve bu gazın soğuyarak ışığı engelleyen toz bulutuna dönüşmesiyle açıklanır."
      },
      {
        "title": "Tip II Çekirdek Çökmesi Süpernovası Teorisi",
        "text": "Çekirdeğindeki hidrojen ve helyumu tüketen yıldızın, demir çekirdeğe ulaştığında önümüzdeki 100.000 yıl içinde kendi içine çökerek gündüz bile görülebilecek bir süpernovaya dönüşeceği öngörülür."
      }
    ]
  },
  {
    "id": "the-sun",
    "category": "stars",
    "nameEn": "The Sun",
    "nameTr": "Güneş (G2V Sarı Cüce Yıldızımız)",
    "badge": "Sarı Cüce (G2V)",
    "discoverer": "Nikolaus Kopernik (1543 Güneş Merkezli Model)",
    "year": "1543 (Bilimsel Konum)",
    "distance": "1 Astronomik Birim (~149,6 milyon km)",
    "scale": "Güneş Sistemi kütlesinin %99,86'sı",
    "img": "https://images-assets.nasa.gov/image/PIA25628/PIA25628~orig.jpg",
    "nasaQuery": "Sun solar flare SDO SOHO",
    "nasaUrl": "https://science.nasa.gov/mission/parker-solar-probe/",
    "alt": "NASA SOHO ve SDO teleskopları tarafından görüntülenen Güneş ve plazma püskürmesi",
    "summary": "Dünya'daki yaşamın enerji kaynağı olan, çekirdeğinde her saniye milyonlarca ton hidrojeni helyuma dönüştüren ana kol yıldızı.",
    "story": [
      "Yaklaşık 4,6 milyar yıl önce dönen dev bir moleküler gaz ve toz bulutunun çökmesiyle oluşan Güneş, Dünya'dan yaşama ev sahipliği yapan tek yıldız sisteminin kalbidir.",
      "1543'te Nikolaus Kopernik'in Güneş merkezli evren modelini yayımlamasıyla modern astronominin temeli atıldı. Günümüzde NASA'nın Parker Solar Probe aracı, Güneş'in korona tabakasının içinden geçerek yıldız rüzgârlarının sırlarını doğrudan ölçmektedir."
    ],
    "theories": [
      {
        "title": "Proton-Proton Zinciri Nükleer Füzyon Teorisi",
        "text": "Hans Bethe tarafından açıklanan bu teoriye göre Güneş çekirdeğindeki 15 milyon Kelvin sıcaklıkta dört hidrojen çekirdeği birleşerek helyuma dönüşür ve E=mc² uyarınca enerji açığa çıkar."
      },
      {
        "title": "Koronal Isınma ve Manyetik Yeniden Bağlanma Teorisi",
        "text": "Güneş'in dış atmosferi olan koronanın (milyonlarca derece) yüzeyden (5.500 °C) çok daha sıcak olmasını, manyetik alan çizgilerinin kopup yeniden birleşerek açığa çıkardığı enerjiyle açıklar."
      }
    ]
  },
  {
    "id": "v838-monocerotis",
    "category": "stars",
    "nameEn": "V838 Monocerotis",
    "nameTr": "Tekboynuz Takımyıldızı Işık Yankısı Yıldızı",
    "badge": "Değişken Kırmızı Dev",
    "discoverer": "Nicholas J. Brown (2002 Patlama Gözlemi)",
    "year": "2002",
    "distance": "~20.000 Işık Yılı",
    "scale": "Güneş'ten 600.000 kat parlak zirve",
    "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e002156/GSFC_20171208_Archive_e002156~medium.jpg",
    "nasaQuery": "V838 Monocerotis light echo Hubble",
    "nasaUrl": "https://science.nasa.gov/asset/hubble/light-echo-from-star-v838-monocerotis/",
    "alt": "NASA Hubble Uzay Teleskobu tarafından kaydedilen V838 Monocerotis ışık yankısı görüntüsü",
    "summary": "2002'de aniden Samanyolu'nun en parlak yıldızlarından birine dönüşerek etrafındaki toz kabuklarında büyüleyici bir ışık yankısı oluşturan yıldız.",
    "story": [
      "Ocak 2002'de amatör gökbilimci Nicholas Brown tarafından ani parlaklaşması tespit edilen V838 Monocerotis, kısa süreliğine Güneş'ten 600.000 kat daha parlak hâle geldi.",
      "Hubble Uzay Teleskobu'nun yıllar içinde çektiği görüntüler, yıldızın etrafındaki toz katmanlarının genişlediğini değil, aslında sabit duran tozun içinden geçen ışık dalgasının sırayla farklı katmanları aydınlattığını ortaya koydu."
    ],
    "theories": [
      {
        "title": "Işık Yankısı (Light Echo) Teorisi",
        "text": "Patlamadan çıkan ışık küresel bir dalga gibi ilerlerken yıldızı çevreleyen eski toz kabuklarından yansır; bu da uzayda ışık hızında büyüyen bir halka yanılsaması yaratır."
      },
      {
        "title": "İkili Yıldız Birleşmesi (Luminous Red Nova) Teorisi",
        "text": "Olağan dışı patlamanın, iki yakın anakol yıldızının çarpışıp tek bir yıldız hâlinde birleşmesi veya dev bir gezegeni yutması sonucu oluştuğu düşünülmektedir."
      }
    ]
  },
  {
    "id": "sirius",
    "category": "stars",
    "nameEn": "Sirius",
    "nameTr": "Akyıldız (Büyük Köpek Takımyıldızı)",
    "badge": "İkili Yıldız Sistemi",
    "discoverer": "Antik Mısır & Friedrich Bessel (1844 Sirius B öngörüsü)",
    "year": "Antik Çağ / 1844",
    "distance": "8,6 Işık Yılı",
    "scale": "Gece gökyüzünün en parlak yıldızı",
    "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000993/GSFC_20171208_Archive_e000993~thumb.jpg",
    "nasaQuery": "Sirius A B Chandra Hubble",
    "nasaUrl": "https://science.nasa.gov/mission/chandra/",
    "alt": "NASA Chandra ve Hubble gözlemleriyle Sirius A ve beyaz cüce Sirius B yıldızları",
    "summary": "Dünya'ya yalnızca 8,6 ışık yılı uzaklıkta bulunan, parlak A sınıfı Sirius A ve ona eşlik eden beyaz cüce Sirius B'den oluşan ikili sistem.",
    "story": [
      "Antik Mısır'da Nil Nehri'nin taşma zamanını haber verdiği için kutsal sayılan Sirius, gece gökyüzünün en parlak yıldızıdır.",
      "1844'te Friedrich Bessel, Sirius'un uzaydaki hareketinde hafif bir yalpalama fark ederek görünmeyen bir yoldaşı olduğunu öngördü; 1862'de Alvan Clark bu yoldaş olan beyaz cüce Sirius B'yi ilk kez gözlemledi."
    ],
    "theories": [
      {
        "title": "Dejenere Elektron Basıncı Teorisi",
        "text": "Sirius B, Dünya büyüklüğünde olmasına karşın Güneş kadar kütle barındırır; çökmesini engelleyen kuvvet nükleer füzyon değil, kuantum mekaniğindeki Pauli dışlama ilkesidir."
      },
      {
        "title": "Chandrasekhar Limiti Yakınlığı",
        "text": "Kütle aktarımı yaşanması durumunda beyaz cücenin 1,44 Güneş kütlesi sınırını aşarak Tip Ia süpernovaya dönüşebileceği teorik olarak incelenir."
      }
    ]
  },
  {
    "id": "uy-scuti",
    "category": "stars",
    "nameEn": "UY Scuti",
    "nameTr": "Kalkan Takımyıldızı Hiperdev Yıldızı",
    "badge": "Kırmızı Hiperdev",
    "discoverer": "Bonn Gözlemevi Astronomları",
    "year": "1860",
    "distance": "~9.500 Işık Yılı",
    "scale": "Güneş'ten ~1.700 kat büyük yarıçap",
    "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000123/GSFC_20171208_Archive_e000123~small.jpg",
    "nasaQuery": "red supergiant star Spitzer",
    "nasaUrl": "https://science.nasa.gov/universe/stars/",
    "alt": "NASA Spitzer ve kızılötesi gözlemlerle dev kırmızı yıldız yapısı",
    "summary": "Güneş Sistemi'nin merkezine yerleştirilse Satürn yörüngesine kadar uzanabilecek hacmiyle bilinen en büyük yıldızlardan biri.",
    "story": [
      "1860 yılında Almanya'daki Bonn Gözlemevi tarafından BD-12°5055 adıyla kataloglanan UY Scuti, Kalkan Takımyıldızı yönünde yer alır.",
      "Yoğun toz bulutlarının ardında gizlendiği için kesin uzaklığı ve yarıçapı yıllarca tartışılmış, Gaia ve VLTI ölçümleriyle dev boyutları daha net sınırlandırılmıştır."
    ],
    "theories": [
      {
        "title": "Eddington Parlaklık Sınırı ve Kütle Kaybı Teorisi",
        "text": "Bu denli büyük yıldızlarda dış katmanlardaki radyasyon basıncı kütleçekimine yaklaşır; bu da yoğun yıldız rüzgârlarıyla sürekli kütle kaybetmesine yol açar."
      },
      {
        "title": "Hızlı Evrim ve Çöküş Teorisi",
        "text": "Dev kütlesi nedeniyle yakıtını çok hızlı tüketen UY Scuti'nin birkaç milyon yıl içinde kara deliğe çökeceği tahmin edilir."
      }
    ]
  },
  {
    "id": "proxima-centauri",
    "category": "stars",
    "nameEn": "Proxima Centauri",
    "nameTr": "Güneş'e En Yakın Kırmızı Cüce Yıldız",
    "badge": "Kırmızı Cüce (M5.5V)",
    "discoverer": "Robert Innes",
    "year": "1915",
    "distance": "4,24 Işık Yılı",
    "scale": "Güneş kütlesinin ~%12'si",
    "img": "https://images-assets.nasa.gov/image/PIA21473/PIA21473~medium.jpg",
    "nasaQuery": "Proxima Centauri Hubble red dwarf",
    "nasaUrl": "https://science.nasa.gov/exoplanet-catalog/proxima-centauri-b/",
    "alt": "NASA Hubble Uzay Teleskobu ile görüntülenen Proxima Centauri kırmızı cüce yıldızı",
    "summary": "Güneş'e en yakın komşu yıldız olup yörüngesinde Dünya benzeri Proxima Centauri b ötegezegenini barındırır.",
    "story": [
      "1915'te İskoç gökbilimci Robert Innes, Güney Afrika'daki gözlemevinde Alpha Centauri ile aynı özdevinimi paylaşan çok soluk bir yıldız keşfetti ve ona Latince 'en yakın' anlamına gelen Proxima adını verdi.",
      "2016'da yaşanabilir bölgesinde Proxima b gezegeninin keşfedilmesiyle yıldızlararası keşif projelerinin bir numaralı hedefi hâline geldi."
    ],
    "theories": [
      {
        "title": "Tam Konveksiyon ve Trilyon Yıllık Ömür Teorisi",
        "text": "Kırmızı cüceler tüm hidrojen yakıtını çekirdeğe taşıyan tam konvektif yapıya sahip olduğu için trilyonlarca yıl parlayabilir."
      },
      {
        "title": "Parlama (Flare) ve Atmosfer Aşınması Teorisi",
        "text": "Yıldız sık sık şiddetli X-ışını ve morötesi patlamalar ürettiğinden yakındaki gezegenlerin atmosferini koruyabilmesi için güçlü manyetik alanlara ihtiyaç duyduğu tartışılır."
      }
    ]
  },
  {
    "id": "polaris",
    "category": "stars",
    "nameEn": "Polaris (North Star)",
    "nameTr": "Kutup Yıldızı (Üçlü Yıldız Sistemi)",
    "badge": "Sefeid Değişkeni",
    "discoverer": "Antik Denizciler & William Herschel (1780 yoldaşı)",
    "year": "Antik Çağ / 1780",
    "distance": "~433 Işık Yılı",
    "scale": "3 yıldızlı kütleçekimsel sistem",
    "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001283/GSFC_20171208_Archive_e001283~medium.jpg",
    "nasaQuery": "Polaris star Hubble",
    "nasaUrl": "https://science.nasa.gov/universe/stars/",
    "alt": "NASA Hubble gözlemiyle Kutup Yıldızı (Polaris) çoklu yıldız sistemi",
    "summary": "Dünya'nın kuzey dönme eksenine neredeyse tam hizalı durduğu için yüzyıllardır yön bulmada kullanılan üçlü yıldız sistemi.",
    "story": [
      "Kuzey Yarımküre'deki denizciler ve gezginler için gökyüzünün sabit pusulası olan Polaris, aslında tek bir yıldız değil; süperdev Polaris Aa ile ona bağlı Polaris Ab ve Polaris B'den oluşan üçlü bir sistemdir.",
      "Dünya'nın eksen yalpalaması (presesyon) nedeniyle yaklaşık 13.000 yıl sonra kuzey kutup yıldızı görevini Vega devralacaktır."
    ],
    "theories": [
      {
        "title": "Sefeid Nabız (Pulsasyon) ve Kozmik Mesafe Merdiveni",
        "text": "Polaris düzenli aralıklarla şişip büzülen bir Sefeid değişken yıldızıdır; parlaklık periyodu ile gerçek parlaklığı arasındaki ilişki evrenin uzaklık ölçeğini kalibre etmekte kullanılır."
      },
      {
        "title": "Eksen Presesyonu Teorisi",
        "text": "Dünya'nın 25.772 yıllık eksen salınımı nedeniyle gök kutbu zamanla yıldızlar arasında dairesel bir rota çizer."
      }
    ]
  },
  {
    "id": "rigel",
    "category": "stars",
    "nameEn": "Rigel",
    "nameTr": "Avcı Takımyıldızı Mavi Süperdevi (Beta Orionis)",
    "badge": "Mavi Süperdev",
    "discoverer": "Antik Gözlemciler & F.G.W. Struve (1831 çoklu sistem)",
    "year": "Antik Çağ / 1831",
    "distance": "~860 Işık Yılı",
    "scale": "Güneş'ten ~120.000 kat parlak",
    "img": "https://images-assets.nasa.gov/image/PIA13959/PIA13959~medium.jpg",
    "nasaQuery": "blue supergiant star Witch Head Nebula",
    "nasaUrl": "https://science.nasa.gov/universe/stars/",
    "alt": "NASA kızılötesi gözlemiyle Rigel ve çevresindeki Cadı Başı Bulutsusu",
    "summary": "Avcı Takımyıldızı'nın en parlak yıldızı olan, yoğun morötesi ışınımıyla çevresindeki Cadı Başı Bulutsusu'nu aydınlatan genç mavi süperdev.",
    "story": [
      "Arapça 'ayak' anlamına gelen Rijl kelimesinden adını alan Rigel, gökyüzünün 7. en parlak yıldızıdır ve yaklaşık 8 milyon yaşında olmasına rağmen ömrünün sonuna yaklaşmıştır.",
      "Güçlü ışınımı, yakınındaki IC 2118 (Cadı Başı Bulutsusu) toz bulutunu mavi renkte aydınlatarak çarpıcı bir yansıma bulutsusu oluşturur."
    ],
    "theories": [
      {
        "title": "Hızlı Evrimleşen Dev Yıldız Teorisi",
        "text": "Güneş'in yaklaşık 21 katı kütleye sahip olduğu için hidrojeni çok hızlı tüketmiş ve yakında kırmızı süperdev aşamasına geçip süpernova olarak patlayacağı öngörülmektedir."
      },
      {
        "title": "Yansıma Bulutsusu Aydınlatma Mekanizması",
        "text": "Kısa dalga boylu mavi ışığın toz tanecikleri tarafından daha verimli saçılması nedeniyle çevresindeki gaz bulutu mavi parlar."
      }
    ]
  },
  {
    "id": "solar-system",
    "category": "systems",
    "nameEn": "Solar System",
    "nameTr": "Güneş Sistemi",
    "badge": "Gezegen Sistemi",
    "discoverer": "Nikolaus Kopernik & Johannes Kepler (1609 Yörünge Yasaları)",
    "year": "1543–1609",
    "distance": "Merkez: Güneş (~4,6 Milyar Yaş)",
    "scale": "8 Gezegen, Cüce Gezegenler, Kuşaklar",
    "img": "https://images-assets.nasa.gov/image/PIA03153/PIA03153~orig.jpg",
    "nasaQuery": "Solar System planets montage JPL",
    "nasaUrl": "https://science.nasa.gov/photojournal/solar-system-montage-high-resolution-2001-version/",
    "alt": "NASA JPL uzay araçları tarafından çekilen Güneş Sistemi gezegenleri montajı",
    "summary": "Güneş'in kütleçekimiyle bir arada tutulan 4 karasal, 4 dev gezegen, asteroit kuşağı ve Kuiper Kuşağı'ndan oluşan evimiz.",
    "story": [
      "Güneş Sistemi, 4,6 milyar yıl önce çöken dev bir moleküler bulutun merkezinde Güneş'i, etrafındaki ön-gezegen diskinde ise gezegenleri oluşturmasıyla doğdu.",
      "Voyager 1 ve Voyager 2 uzay araçları, tüm dış gezegenleri ziyaret ederek sistemimizin sınırındaki yıldızlararası uzaya (Heliopause dışına) ulaşan ilk insan yapımı araçlar oldu."
    ],
    "theories": [
      {
        "title": "Güneş Bulutsusu (Nebular) Hipotezi",
        "text": "Dönen gaz-toz diskinin açısal momentum korunumuyla düzleşmesi ve iç bölgede kayalık, dış bölgede gaz-buz devlerinin yoğunlaşmasıyla sistemin oluştuğunu açıklar."
      },
      {
        "title": "Nice Modeli (Gezegensel Göç) Teorisi",
        "text": "Jüpiter ve Satürn'ün erken dönemdeki yörünge rezonanslarının Uranüs ve Neptün'ü dışa ittiğini ve Geç Ağır Bombardıman'ı tetiklediğini öne sürer."
      }
    ]
  },
  {
    "id": "saturnian-system",
    "category": "systems",
    "nameEn": "Saturnian System",
    "nameTr": "Satürn ve Halkalı Uydu Sistemi",
    "badge": "Halkalı Gaz Devi Sistemi",
    "discoverer": "Galileo Galilei (1610) & Christiaan Huygens (1655)",
    "year": "1610–1655",
    "distance": "~9,5 Astronomik Birim",
    "scale": "140+ Uydu ve Dev Buz Halkaları",
    "img": "https://images-assets.nasa.gov/image/PIA05983/PIA05983~small.jpg",
    "nasaQuery": "Saturn Cassini rings Enceladus",
    "nasaUrl": "https://science.nasa.gov/gallery/saturn/",
    "alt": "NASA Cassini uzay aracının Satürn ve halkalı sistemini gösteren fotoğrafı",
    "summary": "Buzdan halkaları, kalın atmosferli Titan ve yüzey altı okyanusundan gayzerler fışkırtan Enceladus uydularıyla mikro bir güneş sistemi.",
    "story": [
      "1610'da Galileo ilkel teleskobuyla Satürn'ün yanlarında iki 'kulak' gördüğünü sandı; 1655'te Christiaan Huygens bunların gezegeni çevreleyen bir halka olduğunu ve en büyük uydu Titan'ı keşfetti.",
      "NASA-ESA ortaklığı Cassini görevi 2004–2017 yılları arasında sistemi inceleyerek Enceladus'ta yaşam için temel bileşenler barındıran su püskürmelerini keşfetti."
    ],
    "theories": [
      {
        "title": "Roche Limiti ve Parçalanmış Uydu Teorisi",
        "text": "Halkaların, Satürn'ün Roche sınırına çok yaklaşan buzlu bir uydunun gelgit kuvvetleriyle parçalanması sonucu oluştuğunu açıklar."
      },
      {
        "title": "Gelgit Isınması ve Yüzey Altı Okyanus Teorisi",
        "text": "Enceladus ve Titan'ın Satürn etrafındaki eliptik yörüngelerinin çekirdeklerini esnetip ısıtarak buz kabuklarının altında sıvı su okyanusları koruduğunu açıklar."
      }
    ]
  },
  {
    "id": "trappist-1",
    "category": "systems",
    "nameEn": "TRAPPIST-1 System",
    "nameTr": "Yedi Dünya Benzeri Gezegenli Sistem",
    "badge": "Ötegezegen Sistemi",
    "discoverer": "Michaël Gillon ve Ekibi (TRAPPIST Teleskobu)",
    "year": "2016–2017",
    "distance": "~40 Işık Yılı",
    "scale": "7 Kayalık Gezegen (3'ü Yaşanabilir Bölgede)",
    "img": "https://images-assets.nasa.gov/image/PIA21422/PIA21422~large.jpg",
    "nasaQuery": "TRAPPIST-1 exoplanets Spitzer",
    "nasaUrl": "https://science.nasa.gov/exoplanet-catalog/trappist-1-e/",
    "alt": "NASA Spitzer ve JPL tarafından hazırlanan TRAPPIST-1 ötegezegen sistemi görseli",
    "summary": "Jüpiter boyutlarındaki ultra-soğuk bir cüce yıldızın etrafında sıkı yörüngelerde dönen yedi Dünya boyutlu kayalık gezegen.",
    "story": [
      "2016'da üç gezegenle duyurulan sistem, NASA'nın Spitzer Uzay Teleskobu ve yer gözlemevlerinin verileriyle 2017'de yedi gezegenli rekor bir sistem olarak açıklandı.",
      "Gezegenler yıldızlarına o kadar yakındır ki, bir gezegenin gökyüzünden komşu gezegenler Dünya'dan görünen Dolunay'dan daha büyük görünebilir."
    ],
    "theories": [
      {
        "title": "Yörüngesel Rezonans Zinciri Teorisi",
        "text": "Yedi gezegenin yörünge periyotları birbirleriyle tam sayı oranlarında kilitlenmiştir; bu da sistemin dış diskten içe doğru sakin bir göçle oluştuğunu kanıtlar."
      },
      {
        "title": "Kütleçekim Kilidi (Tidal Locking) ve Alacakaranlık Kuşağı",
        "text": "Gezegenlerin bir yüzünün daima yıldıza baktığı, yaşam için en elverişli iklimin ise gece ile gündüz arasındaki sınır kuşağında olabileceği düşünülür."
      }
    ]
  },
  {
    "id": "kepler-186",
    "category": "systems",
    "nameEn": "Kepler-186 System",
    "nameTr": "Yaşanabilir Bölgedeki İlk Dünya Boyutlu Sistem",
    "badge": "Ötegezegen Sistemi",
    "discoverer": "Elisa Quintana ve NASA Kepler Ekibi",
    "year": "2014",
    "distance": "~582 Işık Yılı",
    "scale": "5 Gezegen (Kepler-186f Dünya boyutlu)",
    "img": "https://images-assets.nasa.gov/image/PIA17999/PIA17999~large.jpg",
    "nasaQuery": "Kepler-186f habitable zone",
    "nasaUrl": "https://science.nasa.gov/exoplanet-catalog/kepler-186-f/",
    "alt": "NASA Kepler görevi kapsamında keşfedilen Kepler-186f yaşanabilir bölge gezegeni",
    "summary": "Başka bir yıldızın yaşanabilir bölgesinde keşfedilen ilk Dünya boyutlu gezegen olan Kepler-186f'ye ev sahipliği yapan sistem.",
    "story": [
      "NASA'nın Kepler Uzay Teleskobu, geçiş (transit) yöntemiyle yıldızının önünden geçerken ışığı hafifçe azaltan 5 gezegen tespit etti.",
      "En dıştaki Kepler-186f, Dünya'nın yalnızca %10 daha genişi olup yüzeyinde sıvı su bulundurabilecek sıcaklık kuşağında yer almasıyla astrobiyoloji tarihinde dönüm noktası oldu."
    ],
    "theories": [
      {
        "title": "Geçiş Fotometrisi (Transit) Tespit Yöntemi",
        "text": "Bir gezegenin yıldızının önünden geçerken oluşturduğu düzenli parlaklık düşüşünü ölçerek gezegenin yarıçapını ve yörünge süresini hesaplamayı sağlar."
      },
      {
        "title": "Karasal Kütle ve Sera Etkisi Dengesi",
        "text": "Yıldızından Dünya'nın Güneş'ten aldığının üçte biri kadar enerji alması nedeniyle sıvı su için karbondioksitçe daha zengin bir atmosfer gerektiği modellenir."
      }
    ]
  },
  {
    "id": "alpha-centauri",
    "category": "systems",
    "nameEn": "Alpha Centauri System",
    "nameTr": "Erboğa Takımyıldızı Üçlü Yıldız Sistemi",
    "badge": "Üçlü Yıldız Sistemi",
    "discoverer": "Jean Richaud (1689 İkili Keşif) & Robert Innes (1915)",
    "year": "1689–1915",
    "distance": "4,37 Işık Yılı",
    "scale": "Alpha Cen A, B ve Proxima Centauri",
    "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000214/GSFC_20171208_Archive_e000214~small.jpg",
    "nasaQuery": "Alpha Centauri Hubble stars",
    "nasaUrl": "https://science.nasa.gov/exoplanets/",
    "alt": "NASA Hubble Uzay Teleskobu ile görüntülenen Alpha Centauri ikili yıldız sistemi",
    "summary": "Güneş'e benzeyen iki yıldız (A ve B) ile kırmızı cüce Proxima Centauri'den oluşan, bize en yakın yıldız sistemi.",
    "story": [
      "1689 yılında Cizvit rahip Jean Richaud, kuyruklu yıldız gözlemi yaparken Alpha Centauri'nin aslında birbirine çok yakın iki yıldızdan oluştuğunu keşfetti.",
      "Güneş'e olan yakınlığı nedeniyle Breakthrough Starshot gibi lazer yelkenli yıldızlararası sonda projelerinin ilk hedefidir."
    ],
    "theories": [
      {
        "title": "Üç Cisim Dinamiği ve Kararlı Yörüngeler",
        "text": "Alpha Centauri A ve B'nin birbirine yakın dönmesi, iki yıldızın çevresinde dar bölgelerde kararlı gezegen yörüngelerinin oluşmasına izin verir."
      },
      {
        "title": "Yıldızlararası Işık Yelkeni Fiziği",
        "text": "Kütleçekimsiz lazer itkisiyle mikro-uzay araçlarının ışık hızının %20'sine çıkarılarak sisteme ~20 yılda ulaşabileceği teorik olarak hesaplanmıştır."
      }
    ]
  },
  {
    "id": "orion-nebula",
    "category": "nebulae",
    "nameEn": "Orion Nebula (M42)",
    "nameTr": "Orion / Avcı Bulutsusu",
    "badge": "Yıldız Doğumevi",
    "discoverer": "Nicolas-Claude Fabri de Peiresc",
    "year": "1610",
    "distance": "~1.344 Işık Yılı",
    "scale": "~24 Işık Yılı Çap",
    "img": "https://images-assets.nasa.gov/image/PIA08653/PIA08653~large.jpg",
    "nasaQuery": "Orion Nebula Hubble Spitzer",
    "nasaUrl": "https://science.nasa.gov/asset/hubble/hubbles-sharpest-view-of-the-orion-nebula/",
    "alt": "NASA Hubble ve Spitzer teleskoplarıyla çekilen Orion Bulutsusu (M42)",
    "summary": "Dünya'ya en yakın büyük yıldız doğumevi; içinde yeni doğmuş binlerce yıldız ve ön-gezegen diskleri barındırır.",
    "story": [
      "1610'da Fransız gökbilimci Nicolas-Claude Fabri de Peiresc tarafından teleskopla bir bulutsu olarak keşfedildi; Avcı'nın kılıcında çıplak gözle bile puslu bir yıldız gibi görünür.",
      "Hubble Uzay Teleskobu bu bölgede 'proplyd' adı verilen yüzlerce ön-gezegen diskini görüntüleyerek güneş sistemlerinin nasıl doğduğunu gözler önüne serdi."
    ],
    "theories": [
      {
        "title": "Jeans Kütlesi ve Kütleçekimsel Çökme Teorisi",
        "text": "Soğuk gaz bulutunun iç basıncı kendi kütleçekimini dengeleyemediğinde parçalanarak yeni yıldız kümelerini oluşturduğunu açıklar."
      },
      {
        "title": "Fotoevaporasyon (Morötesi Buharlaşma)",
        "text": "Merkezdeki dev Trapezium yıldızlarının sert morötesi ışınları, genç yıldızların etrafındaki gezegen oluşturucu diskleri şekillendirir."
      }
    ]
  },
  {
    "id": "crab-nebula",
    "category": "nebulae",
    "nameEn": "Crab Nebula (M1)",
    "nameTr": "Yengeç Bulutsusu",
    "badge": "Süpernova Kalıntısı",
    "discoverer": "John Bevis (1731) & 1054 Çinli Gökbilimciler",
    "year": "1054 / 1731",
    "distance": "~6.500 Işık Yılı",
    "scale": "~11 Işık Yılı Genişlik",
    "img": "https://images-assets.nasa.gov/image/PIA03606/PIA03606~large.jpg",
    "nasaQuery": "Crab Nebula Hubble Webb",
    "nasaUrl": "https://science.nasa.gov/asset/webb/crab-nebula-nircam-and-miri-image/",
    "alt": "NASA Hubble Uzay Teleskobu tarafından görüntülenen Yengeç Bulutsusu (Crab Nebula)",
    "summary": "MS 1054 yılında gerçekleşen süpernova patlamasının genişleyen kalıntısı ve merkezinde saniyede 30 kez dönen Yengeç Pulsarı.",
    "story": [
      "MS 1054'te Çinli, Arap ve Yerli Amerikalı gökbilimciler gökyüzünde 23 gün boyunca gündüz bile görülebilen parlak bir 'misafir yıldız' kaydettiler.",
      "1731'de John Bevis tarafından teleskopla yeniden keşfedilen bulutsu, Charles Messier'nin ünlü kataloğunun ilk maddesi (M1) oldu."
    ],
    "theories": [
      {
        "title": "Pulsar Rüzgârı ve Senkrotron Işıması Teorisi",
        "text": "Merkezdeki nötron yıldızının güçlü manyetik alanı elektronları ışık hızına yakın hızlara çıkararak bulutsunun mavi parıltısını besler."
      },
      {
        "title": "Ağır Element Sentezi (Nükleosentez)",
        "text": "Süpernova patlaması sırasında yıldız içinde üretilen oksijen, demir ve karbon gibi elementler galaksiye dağılarak yeni gezegenlerin ham maddesi olur."
      }
    ]
  },
  {
    "id": "pillars-of-creation",
    "category": "nebulae",
    "nameEn": "Pillars of Creation (M16)",
    "nameTr": "Yaratılış Sütunları (Kartal Bulutsusu)",
    "badge": "Yıldız Sütunları",
    "discoverer": "Jean-Philippe de Cheseaux (1745) & Hubble (1995)",
    "year": "1745 / 1995",
    "distance": "~6.500 Işık Yılı",
    "scale": "~4–5 Işık Yılı Uzunluk",
    "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000842/GSFC_20171208_Archive_e000842~medium.jpg",
    "nasaQuery": "Pillars of Creation Webb Hubble",
    "nasaUrl": "https://science.nasa.gov/asset/webb/pillars-of-creation-nircam-image/",
    "alt": "NASA James Webb Uzay Teleskobu ile çekilen Yaratılış Sütunları görüntüsü",
    "summary": "Kartal Bulutsusu içindeki soğuk moleküler hidrojen ve tozdan oluşan, içinde yeni yıldızların filizlendiği ikonik kozmik sütunlar.",
    "story": [
      "Kartal Bulutsusu 1745'te keşfedilse de, kalbindeki bu üç devasa sütun 1995'te Hubble Uzay Teleskobu'nun çektiği fotoğrafla uzay tarihinin en ünlü görüntülerinden biri oldu.",
      "James Webb Uzay Teleskobu (JWST), kızılötesi görüşüyle sütunların opak toz perdesini delerek içlerinde yeni doğan kırmızı ön-yıldızları ortaya çıkardı."
    ],
    "theories": [
      {
        "title": "Yıldız Rüzgârı Aşındırması ve Çökme Teorisi",
        "text": "Çevredeki sıcak O ve B tipi yıldızların morötesi ışınları az yoğun gazı aşındırırken yoğun toz düğümleri direnerek sütunları oluşturur."
      },
      {
        "title": "Işık Gecikmesi (Kozmik Zaman Penceresi)",
        "text": "Spitzer gözlemleri, yakındaki bir süpernovanın sütunları 6.000 yıl önce dağıtmış olabileceğini, ancak ışığın bize ulaşmasının sürdüğünü öne sürer."
      }
    ]
  },
  {
    "id": "carina-nebula",
    "category": "nebulae",
    "nameEn": "Carina Nebula (NGC 3324)",
    "nameTr": "Karina Bulutsusu (Kozmik Uçurumlar)",
    "badge": "Dev H II Bölgesi",
    "discoverer": "Nicolas-Louis de Lacaille",
    "year": "1752",
    "distance": "~7.600 Işık Yılı",
    "scale": "~300 Işık Yılı Genişlik",
    "img": "https://images-assets.nasa.gov/image/carina_nebula/carina_nebula~large.jpg",
    "nasaQuery": "Carina Nebula Cosmic Cliffs Webb",
    "nasaUrl": "https://science.nasa.gov/mission/webb/",
    "alt": "NASA James Webb Uzay Teleskobu ile çekilen Karina Bulutsusu Kozmik Uçurumları",
    "summary": "Samanyolu'nun en büyük ve en parlak yıldız oluşum bölgelerinden biri; kararsız hiperdev Eta Carinae'ye ev sahipliği yapar.",
    "story": [
      "1752'de Ümit Burnu'nda gözlem yapan Nicolas-Louis de Lacaille tarafından keşfedilen Karina Bulutsusu, Güney Gökküresi'nin en görkemli yapılarındandır.",
      "Temmuz 2022'de James Webb Uzay Teleskobu'nun ilk bilim görsellerinden biri olan 'Kozmik Uçurumlar' (NGC 3324) bu bulutsunun kenarındaki 7 ışık yılı yüksekliğindeki gaz duvarını gösterdi."
    ],
    "theories": [
      {
        "title": "Tetiklenmiş Yıldız Oluşumu Teorisi",
        "text": "Dev yıldızların şok dalgalarının çevre gazı sıkıştırarak yeni nesil yıldızların doğumunu hızlandırdığını açıklar."
      },
      {
        "title": "Eta Carinae Çift Sistem ve Büyük Patlama Teorisi",
        "text": "Bulutsunun kalbindeki ikili sistem Eta Carinae'nin 1840'lardaki dev püskürmesinin iki kutuplu Homunculus Bulutsusu'nu yarattığı incelenir."
      }
    ]
  },
  {
    "id": "helix-nebula",
    "category": "nebulae",
    "nameEn": "Helix Nebula (NGC 7293)",
    "nameTr": "Helix / Sarmal Bulutsu (Tanrının Gözü)",
    "badge": "Gezegenimsi Bulutsu",
    "discoverer": "Karl Ludwig Harding",
    "year": "1824",
    "distance": "~655 Işık Yılı",
    "scale": "~5,7 Işık Yılı Çap",
    "img": "https://images-assets.nasa.gov/image/PIA15658/PIA15658~orig.jpg",
    "nasaQuery": "Helix Nebula Spitzer Hubble",
    "nasaUrl": "https://science.nasa.gov/mission/hubble/",
    "alt": "NASA Spitzer ve GALEX teleskoplarıyla görüntülenen Helix Bulutsusu",
    "summary": "Güneş benzeri bir yıldızın ömrünün sonunda dış katmanlarını uzaya bırakmasıyla oluşan, devasa bir göze benzeyen gezegenimsi bulutsu.",
    "story": [
      "1824 yılında Alman astronom Karl Ludwig Harding tarafından keşfedilen Helix Bulutsusu, Dünya'ya en yakın parlak gezegenimsi bulutsulardan biridir.",
      "Güneşimiz de yaklaşık 5 milyar yıl sonra kırmızı dev aşamasının ardından tıpkı Helix Bulutsusu gibi bir yapıya dönüşecektir."
    ],
    "theories": [
      {
        "title": "Etkileşen Yıldız Rüzgârları Modeli",
        "text": "Yavaş akan kırmızı dev rüzgârının, açığa çıkan sıcak beyaz cücenin hızlı rüzgârı tarafından süpürülüp sıkıştırılmasıyla parlak halkaların oluştuğunu açıklar."
      },
      {
        "title": "Kuyruklu Yıldız Düğümleri (Cometary Knots)",
        "text": "Bulutsunun iç çeperinde yer alan binlerce yoğun gaz düğümünün merkezdeki yıldızın radyasyonuna direnerek kuyruklu yapı oluşturduğu gözlenmiştir."
      }
    ]
  },
  {
    "id": "southern-ring-nebula",
    "category": "nebulae",
    "nameEn": "Southern Ring Nebula (NGC 3132)",
    "nameTr": "Güney Halka Bulutsusu",
    "badge": "Gezegenimsi Bulutsu",
    "discoverer": "John Herschel",
    "year": "1835",
    "distance": "~2.500 Işık Yılı",
    "scale": "~0,5 Işık Yılı Çap",
    "img": "https://images-assets.nasa.gov/image/southern_ring_nebula/southern_ring_nebula~medium.jpg",
    "nasaQuery": "Southern Ring Nebula Webb",
    "nasaUrl": "https://science.nasa.gov/asset/webb/southern-ring-nebula-nircam-image/",
    "alt": "NASA James Webb Uzay Teleskobu ile çekilen Güney Halka Bulutsusu",
    "summary": "Merkezinde birbiri etrafında dans eden iki yıldızın (biri sönük beyaz cüce) katman katman gaz kabukları püskürttüğü bulutsu.",
    "story": [
      "1835'te John Herschel tarafından kataloglanan NGC 3132, uzun süre merkezindeki parlak yıldızın ürünü sanıldı.",
      "2022'de James Webb Uzay Teleskobu'nun MIRI kamerası, bu parlak yıldızın yanında tozla örtülü kızıl bir beyaz cüce yoldaş bulunduğunu net biçimde görüntüledi."
    ],
    "theories": [
      {
        "title": "İkili Yıldız Kütle Aktarımı ve Çoklu Kabuk Teorisi",
        "text": "İkili yıldız sistemindeki yörünge hareketinin gaz çıkışlarını karıştırarak simetrik olmayan, dantel benzeri katmanlar oluşturduğunu açıklar."
      },
      {
        "title": "Üçlü/Dörtlü Sistem Dinamiği",
        "text": "JWST verileri bulutsunun karmaşık kemerlerinin aslında sistemde gizli üçüncü hatta dördüncü bir yıldızın kütleçekimsel etkisinden kaynaklanabileceğini göstermektedir."
      }
    ]
  },
  {
    "id": "ring-nebula",
    "category": "nebulae",
    "nameEn": "Ring Nebula (M57)",
    "nameTr": "Halka Bulutsusu (Çalgı Takımyıldızı)",
    "badge": "Gezegenimsi Bulutsu",
    "discoverer": "Antoine Darquier de Pellepoix",
    "year": "1779",
    "distance": "~2.567 Işık Yılı",
    "scale": "~2,6 Işık Yılı Çap",
    "img": "https://images-assets.nasa.gov/image/PIA14443/PIA14443~small.jpg",
    "nasaQuery": "Ring Nebula M57 Hubble Webb",
    "nasaUrl": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-57/",
    "alt": "NASA Hubble Uzay Teleskobu ile çekilen Halka Bulutsusu (M57)",
    "summary": "Gökyüzünde parlak bir yüzük gibi duran, aslında silindirik bir gaz tünelinin ucundan bakmamız nedeniyle halka şeklinde görünen bulutsu.",
    "story": [
      "1779 yılının Ocak ayında bir kuyruklu yıldız ararken Antoine Darquier tarafından keşfedilen M57, amatör ve profesyonel gökbilimcilerin en sevdiği hedeflerdendir.",
      "Webb ve Hubble gözlemleri, halkanın merkezinde bir Amerikan futbolu topu gibi uzanan daha sıcak bir gaz yapısı olduğunu ortaya koymuştur."
    ],
    "theories": [
      {
        "title": "Üç Boyutlu Simit (Torus) ve Kutuplu Geometri",
        "text": "Yandan bakıldığında kum saati gibi görünecek olan gaz yapısına tam eksen doğrultusundan baktığımız için dairesel bir halka olarak algılarız."
      },
      {
        "title": "İyonizasyon Katmanlaşması",
        "text": "Merkezdeki 120.000 K sıcaklıktaki beyaz cüceden uzaklaştıkça farklı elementler (helyum, oksijen, azot) farklı renklerde parlar."
      }
    ]
  },
  {
    "id": "horsehead-nebula",
    "category": "nebulae",
    "nameEn": "Horsehead Nebula (Barnard 33)",
    "nameTr": "Atbaşı Bulutsusu (Karanlık Bulutsu)",
    "badge": "Karanlık Bulutsu",
    "discoverer": "Williamina Fleming",
    "year": "1888",
    "distance": "~1.375 Işık Yılı",
    "scale": "~3,5 Işık Yılı Yükseklik",
    "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001518/GSFC_20171208_Archive_e001518~medium.jpg",
    "nasaQuery": "Horsehead Nebula Hubble Webb",
    "nasaUrl": "https://science.nasa.gov/mission/webb/",
    "alt": "NASA Hubble ve Webb teleskoplarıyla görüntülenen Atbaşı Bulutsusu",
    "summary": "Arkasındaki parlak kırmızı emisyon bulutsusunun ışığını keserek bir at başı silüeti oluşturan yoğun soğuk toz sütunu.",
    "story": [
      "1888 yılında Harvard Üniversitesi Gözlemevi'nde fotoğraf plakalarını inceleyen Williamina Fleming tarafından keşfedildi.",
      "Orion moleküler bulut kompleksinin bir parçası olan bu yapı, görünür ışıkta karanlık bir silüet iken kızılötesinde parlayan kıvrımlı bir toz dağına dönüşür."
    ],
    "theories": [
      {
        "title": "Toz Sönümlemesi (Extinction) ve Kızılötesi Geçirgenlik",
        "text": "Yoğun mikron altı toz tanecikleri kısa dalga boylu görünür ışığı soğururken, uzun dalga boylu kızılötesi ışığın içinden geçmesine izin verir."
      },
      {
        "title": "Manyetik Alan Destekli Sütun Kararlılığı",
        "text": "Sütunun baş kısmındaki yoğun kümenin, çevredeki yıldız rüzgârlarına karşı manyetik alan çizgileri ve yüksek yoğunluk sayesinde geçici olarak ayakta kaldığı öngörülür."
      }
    ]
  },
  {
    "id": "milky-way",
    "category": "galaxies",
    "nameEn": "Milky Way Galaxy",
    "nameTr": "Samanyolu Galaksisi",
    "badge": "Çubuklu Sarmal Galaksi",
    "discoverer": "Galileo Galilei (1610 Yıldız Kümesi) & Harlow Shapley (1918)",
    "year": "1610 / 1918",
    "distance": "Merkeze ~26.670 Işık Yılı",
    "scale": "~105.700 Işık Yılı Çap, 100–400 Milyar Yıldız",
    "img": "https://images-assets.nasa.gov/image/iss071e523798/iss071e523798~orig.jpg",
    "nasaQuery": "Milky Way galaxy ISS night sky",
    "nasaUrl": "https://science.nasa.gov/universe/galaxies/",
    "alt": "Uluslararası Uzay İstasyonu'ndan (ISS) görüntülenen Samanyolu Galaksisi kuşağı",
    "summary": "Güneş Sistemimizi ve Dünya'yı barındıran, Avcı (Orion) kolunda yer aldığımız çubuklu sarmal (SBbc) gökada.",
    "story": [
      "1610'da Galileo Galilei teleskobunu gökyüzündeki süt beyazı kuşağa çevirdiğinde bunun kesintisiz bir sis değil, sayısız sönük yıldızdan oluştuğunu keşfetti.",
      "1918'de Harlow Shapley, küresel yıldız kümelerinin dağılımını ölçerek Güneş'in Samanyolu'nun merkezinde değil, dış sarmal kollarından birinde yer aldığını kanıtladı."
    ],
    "theories": [
      {
        "title": "Yoğunluk Dalgası (Density Wave) Sarmal Kol Teorisi",
        "text": "Sarmal kolların sabit yıldız grupları değil, disk içinde dönen ve geçtikleri yerdeki gazı sıkıştırarak yıldız doğumunu tetikleyen kütleçekimsel trafik sıkışıklıkları olduğunu açıklar."
      },
      {
        "title": "Karanlık Madde Halesi ve Düz Dönüş Eğrisi",
        "text": "Dış kenarlardaki yıldızların Kepler yasalarının öngördüğünden çok daha hızlı dönmesi, galaksiyi çevreleyen görünmez bir karanlık madde halesiyle açıklanır."
      }
    ]
  },
  {
    "id": "andromeda",
    "category": "galaxies",
    "nameEn": "Andromeda Galaxy (M31)",
    "nameTr": "Andromeda Galaksisi (Messier 31)",
    "badge": "Dev Sarmal Galaksi",
    "discoverer": "Abdurrahman es-Sufi (964) & Edwin Hubble (1923)",
    "year": "964 / 1923",
    "distance": "~2,54 Milyon Işık Yılı",
    "scale": "~152.000 Işık Yılı Çap, ~1 Trilyon Yıldız",
    "img": "https://images-assets.nasa.gov/image/PIA04921/PIA04921~large.jpg",
    "nasaQuery": "Andromeda Galaxy M31 GALEX Hubble",
    "nasaUrl": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/",
    "alt": "NASA GALEX ve Hubble gözlemleriyle Andromeda Galaksisi (M31)",
    "summary": "Samanyolu'nun en büyük galaktik komşusu; çıplak gözle görülebilen en uzak gök cismi ve gelecekteki birleşme ortağımız.",
    "story": [
      "MS 964 yılında İranlı gökbilimci Abdurrahman es-Sufi tarafından 'Küçük Bulut' olarak kaydedilen M31, yüzyıllar boyunca Samanyolu içindeki bir bulutsu sanıldı.",
      "1923'te Edwin Hubble, Andromeda içindeki bir Sefeid değişken yıldızının mesafesini ölçerek onun Samanyolu dışında bağımsız bir galaksi olduğunu ve evrenin sandığımızdan çok daha büyük olduğunu kanıtladı."
    ],
    "theories": [
      {
        "title": "Milkomeda Galaktik Birleşmesi Teorisi",
        "text": "Andromeda ve Samanyolu saniyede ~110 km hızla birbirine yaklaşmaktadır; ~4,5 milyar yıl sonra birleşerek dev bir eliptik galaksiye dönüşeceklerdir."
      },
      {
        "title": "Çift Çekirdek ve Yamyamlık Geçmişi Teorisi",
        "text": "Hubble gözlemleri M31'in merkezinde iki parlak yıldız yoğunlaşması (P1 ve P2) ve geçmişte yuttuğu cüce galaksilerin yıldız akıntılarını ortaya çıkarmıştır."
      }
    ]
  },
  {
    "id": "whirlpool-galaxy",
    "category": "galaxies",
    "nameEn": "Whirlpool Galaxy (M51)",
    "nameTr": "Girdap Galaksisi (Messier 51)",
    "badge": "Büyük Tasarımlı Sarmal",
    "discoverer": "Charles Messier (1773) & Lord Rosse (1845 sarmal yapı)",
    "year": "1773 / 1845",
    "distance": "~31 Milyon Işık Yılı",
    "scale": "~76.900 Işık Yılı Çap",
    "img": "https://images-assets.nasa.gov/image/PIA10200/PIA10200~medium.jpg",
    "nasaQuery": "Whirlpool Galaxy M51 Hubble",
    "nasaUrl": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-51/",
    "alt": "NASA Hubble Uzay Teleskobu ile çekilen Girdap Galaksisi (M51)",
    "summary": "Sarmal yapısı tarihte ilk kez keşfedilen, ucunda küçük yoldaşı NGC 5195 ile kütleçekimsel dans hâlindeki kusursuz sarmal gökada.",
    "story": [
      "1773'te Charles Messier tarafından keşfedilen M51, 1845 yılında İrlandalı gökbilimci Lord Rosse'un dev 'Parsonstown Leviathan' teleskobuyla sarmal kolları çizilen ilk galaksi oldu.",
      "Bize neredeyse tam karşıdan (face-on) baktığı için sarmal kolların ve yıldız oluşum bölgelerinin incelenmesinde bir laboratuvar görevi görür."
    ],
    "theories": [
      {
        "title": "Gelgit Tetiklemeli Sarmal Kol Teorisi",
        "text": "Kollarından birinin ucundaki NGC 5195 galaksisinin kütleçekimsel geçişi, M51'in belirgin sarmal kollarını güçlendirir ve yeni yıldız doğum dalgaları yaratır."
      },
      {
        "title": "X-Işını İkili Kaynakları ve Dış Galaksi Ötegezegeni Adayı",
        "text": "Chandra X-ışını verileriyle M51'de başka bir galaksideki ilk potansiyel ötegezegen adayı (M51-ULS-1b) geçiş sinyali tespit edilmiştir."
      }
    ]
  },
  {
    "id": "sombrero-galaxy",
    "category": "galaxies",
    "nameEn": "Sombrero Galaxy (M104)",
    "nameTr": "Sombrero / Meksika Şapkası Galaksisi",
    "badge": "Merceksi / Sarmal Geçiş",
    "discoverer": "Pierre Méchain",
    "year": "1781",
    "distance": "~31,1 Milyon Işık Yılı",
    "scale": "~50.000 Işık Yılı Çap, ~2.000 Küresel Küme",
    "img": "https://images-assets.nasa.gov/image/PIA15426/PIA15426~medium.jpg",
    "nasaQuery": "Sombrero Galaxy M104 Hubble Spitzer",
    "nasaUrl": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-104/",
    "alt": "NASA Hubble Uzay Teleskobu ile çekilen Sombrero Galaksisi (M104)",
    "summary": "Büyük ve parlak çekirdek şişkinliğini çevreleyen simetrik karanlık toz şeridiyle Meksika şapkasına benzeyen ikonik galaksi.",
    "story": [
      "1781'de Pierre Méchain tarafından keşfedilen ve Messier kataloğuna sonradan 104 numarayla eklenen M104, yandan bakış açısı sayesinde inanılmaz keskinlikte bir toz diski sergiler.",
      "Samanyolu'ndan yaklaşık 10 kat daha fazla (yaklaşık 2.000 adet) küresel yıldız kümesine ev sahipliği yapar."
    ],
    "theories": [
      {
        "title": "Çift Kimlik (Eliptik Hale + Sarmal Disk) Teorisi",
        "text": "Spitzer kızılötesi verileri, Sombrero'nun aslında devasa bir eliptik galaksinin içine gömülü ince bir sarmal disk gibi davrandığını göstermiştir."
      },
      {
        "title": "Merkezi 1 Milyar Güneş Kütleli Kara Delik",
        "text": "Galaksinin çekirdeğinde aktif olarak madde yutan ve yüksek enerjili X-ışını yayan dev bir süper kütleli kara delik bulunur."
      }
    ]
  },
  {
    "id": "triangulum-galaxy",
    "category": "galaxies",
    "nameEn": "Triangulum Galaxy (M33)",
    "nameTr": "Üçgen Galaksisi (Messier 33)",
    "badge": "Yerel Grup Sarmal Galaksi",
    "discoverer": "Giovanni Battista Hodierna",
    "year": "1654",
    "distance": "~2,73 Milyon Işık Yılı",
    "scale": "~61.100 Işık Yılı Çap, ~40 Milyar Yıldız",
    "img": "https://images-assets.nasa.gov/image/PIA11970/PIA11970~medium.jpg",
    "nasaQuery": "Triangulum Galaxy M33 Hubble",
    "nasaUrl": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-33/",
    "alt": "NASA Hubble Uzay Teleskobu ile çekilen Üçgen Galaksisi (M33)",
    "summary": "Yerel Grup'un Andromeda ve Samanyolu'ndan sonraki en büyük üçüncü üyesi; yıldız oluşum hızı son derece yüksek sarmal gökada.",
    "story": [
      "1654'te İtalyan astronom Giovanni Battista Hodierna tarafından kaydedilen, 1764'te Charles Messier'nin bağımsız olarak katalogladığı M33, karanlık gökyüzünde çıplak gözle görülebilen sınır nesnelerden biridir.",
      "İçindeki NGC 604 bölgesi, Orion Bulutsusu'nun yaklaşık 40 katı büyüklüğünde dev bir yıldız fabrikasıdır."
    ],
    "theories": [
      {
        "title": "Merkezi Süper Kütleli Kara Delik Yokluğu Bilmecesi",
        "text": "Çoğu büyük sarmal galaksinin aksine M33'ün merkezinde belirgin bir merkezi şişkinlik veya süper kütleli kara delik kanıtı bulunamamıştır."
      },
      {
        "title": "Andromeda ile Kütleçekimsel Etkileşim Teorisi",
        "text": "İki galaksi arasında uzanan zayıf hidrojen gazı köprüsü, M33'ün geçmişte Andromeda ile yakınlaştığını veya gelecekte birleşmeye katılacağını düşündürür."
      }
    ]
  },
  {
    "id": "cartwheel-galaxy",
    "category": "galaxies",
    "nameEn": "Cartwheel Galaxy",
    "nameTr": "Araba Tekerleği Galaksisi",
    "badge": "Halkalı Galaksi",
    "discoverer": "Fritz Zwicky",
    "year": "1941",
    "distance": "~500 Milyon Işık Yılı",
    "scale": "~144.300 Işık Yılı Çap",
    "img": "https://images-assets.nasa.gov/image/PIA03296/PIA03296~medium.jpg",
    "nasaQuery": "Cartwheel Galaxy Webb Hubble",
    "nasaUrl": "https://science.nasa.gov/asset/webb/cartwheel-galaxy-nircam-and-miri-composite-image/",
    "alt": "NASA James Webb Uzay Teleskobu ile çekilen Araba Tekerleği Galaksisi",
    "summary": "Küçük bir galaksinin tam merkezinden geçip çıkmasıyla suya atılan taş gibi dışa doğru yayılan halkalar oluşturduğu çarpışma galaksisi.",
    "story": [
      "1941'de İsviçreli astrofizikçi Fritz Zwicky tarafından keşfedilen bu gökada, evrendeki en dramatik galaktik çarpışma örneklerinden biridir.",
      "James Webb Uzay Teleskobu'nun 2022 tarihli görüntüsü, dış halkadaki genç yıldız oluşum patlamalarını ve iç çekirdekteki sıcak toz parmaklıklarını netleştirdi."
    ],
    "theories": [
      {
        "title": "Baş-Başa Galaktik Çarpışma Şok Dalgası Teorisi",
        "text": "Küçük bir gökadanın büyük sarmal gökadanın ortasından geçmesiyle oluşan kütleçekimsel şok dalgası, saatte ~320.000 km hızla dışa yayılarak halka boyunca binlerce yeni yıldız doğurur."
      },
      {
        "title": "Sarmal Yapıya Geri Dönüş Evrimi",
        "text": "Merkeze bağlı tekerlek teli benzeri gaz kolları, galaksinin milyonlarca yıl içinde yeniden sarmal bir yapıya kavuşmaya çalıştığını gösterir."
      }
    ]
  },
  {
    "id": "sagittarius-a",
    "category": "black-holes",
    "nameEn": "Sagittarius A*",
    "nameTr": "Samanyolu Merkezindeki Süper Kütleli Kara Delik",
    "badge": "Süper Kütleli Kara Delik",
    "discoverer": "Bruce Balick & Robert Brown (1974) / Reinhard Genzel & Andrea Ghez",
    "year": "1974 / 2022 EHT Görseli",
    "distance": "~26.670 Işık Yılı",
    "scale": "~4,3 Milyon Güneş Kütlesi",
    "img": "https://images-assets.nasa.gov/image/PIA17009/PIA17009~medium.jpg",
    "nasaQuery": "Sagittarius A black hole Chandra",
    "nasaUrl": "https://science.nasa.gov/asset/webb/galactic-center-chandra-hubble-spitzer/",
    "alt": "NASA Chandra ve EHT gözlemleriyle Samanyolu merkezi Sagittarius A* kara deliği",
    "summary": "Samanyolu Galaksisi'nin kalbinde yer alan, etrafındaki yıldızları ışık hızının yüzde birkaçına varan hızlarla döndüren dev kütle çekim merkezi.",
    "story": [
      "1974'te radyo gökbilimciler Bruce Balick ve Robert Brown tarafından kompakt bir radyo kaynağı olarak keşfedildi ve 'Sagittarius A*' (Sgr A*) adını aldı.",
      "Reinhard Genzel ve Andrea Ghez'in S2 yıldızının yörüngesini on yıllarca izleyip bunun bir süper kütleli kara delik olduğunu kanıtlaması 2020 Nobel Fizik Ödülü'nü getirdi; 2022'de ise EHT doğrudan gölgesini görüntüledi."
    ],
    "theories": [
      {
        "title": "Genel Görelilik ve Kütleçekimsel Kırmızıya Kayma Teorisi",
        "text": "S2 yıldızının Sgr A*'ya en yakın geçişinde ışığının dalga boyunun uzaması, Einstein'ın genel görelilik öngörülerini güçlü çekim alanında doğrulamıştır."
      },
      {
        "title": "Olay Ufku Gölgesi ve Foton Halkası Teorisi",
        "text": "EHT tarafından yakalanan parlak halka, kara deliğin etrafında bükülen sıcak gaz ışığının ve merkezdeki karanlık kütleçekim gölgesinin sonucudur."
      }
    ]
  },
  {
    "id": "m87-star",
    "category": "black-holes",
    "nameEn": "Messier 87* (M87*)",
    "nameTr": "Başak Kümesi Dev Kara Deliği",
    "badge": "Süper Kütleli Kara Delik",
    "discoverer": "Heber Curtis (1918 Jeti) & Event Horizon Telescope (2019)",
    "year": "1918 / 2019",
    "distance": "~55 Milyon Işık Yılı",
    "scale": "~6,5 Milyar Güneş Kütlesi",
    "img": "https://images-assets.nasa.gov/image/PIA23122/PIA23122~medium.jpg",
    "nasaQuery": "M87 black hole Event Horizon Telescope",
    "nasaUrl": "https://science.nasa.gov/resource/first-image-of-a-black-hole/",
    "alt": "NASA ve Event Horizon Telescope tarafından ilk kez görüntülenen M87* kara deliği",
    "summary": "İnsanlık tarihinde gölgesi doğrudan görüntülenen ilk kara delik; 5.000 ışık yılı uzunluğunda göreli bir plazma jeti fırlatır.",
    "story": [
      "1918'de Heber Curtis, M87 galaksisinin merkezinden çıkan gizemli bir ışık huzmesini (jet) fark etti; ancak kaynağın dev bir kara delik olduğu yarım yüzyıl sonra anlaşıldı.",
      "10 Nisan 2019'da Dünya çapındaki radyo teleskoplarını sanal bir Dünya büyüklüğünde teleskoba dönüştüren EHT ekibi, M87*'ın ateşten halkasını tüm dünyaya gösterdi."
    ],
    "theories": [
      {
        "title": "Blandford-Znajek Relativistik Jet Teorisi",
        "text": "Dönen kara deliğin manyetik alan çizgilerini bükerek dönme enerjisini çekmesi ve kutuplardan ışık hızına yakın plazma jetleri fırlatması sürecini açıklar."
      },
      {
        "title": "Doppler Işınlanması (Relativistic Beaming)",
        "text": "M87*'ın fotoğrafında halkanın alt kısmının daha parlak görünmesi, bize doğru dönen gazın ışığının görelilik etkisiyle güçlenmesindendir."
      }
    ]
  },
  {
    "id": "cygnus-x1",
    "category": "black-holes",
    "nameEn": "Cygnus X-1",
    "nameTr": "Kuğu X-1 Yıldızsal Kara Deliği",
    "badge": "Yıldızsal Kara Delik",
    "discoverer": "Uhuru X-Işını Uydusu, Webster & Murdin, Bolton",
    "year": "1964–1971",
    "distance": "~7.200 Işık Yılı",
    "scale": "~21,2 Güneş Kütlesi",
    "img": "https://images-assets.nasa.gov/image/deml241/deml241~small.jpg",
    "nasaQuery": "Cygnus X-1 black hole Chandra",
    "nasaUrl": "https://science.nasa.gov/asset/webb/black-hole-cygnus-x-1-illustration/",
    "alt": "NASA Chandra ve CXC tarafından hazırlanan Cygnus X-1 kara deliği ve mavi yoldaş yıldızı",
    "summary": "Bilim tarihinde varlığı kesin olarak kabul edilen ilk kara delik; dev mavi yoldaş yıldızından sürekli madde çekerek X-ışınları yayar.",
    "story": [
      "1964'te roket uçuşuyla tespit edilen güçlü X-ışını kaynağı, 1971'de mavi süperdev HDE 226868 ile yörüngede dönen görünmez ve çok yoğun bir cisim olarak doğrulandı.",
      "Stephen Hawking ile Kip Thorne arasında 1974'te yapılan ünlü iddianın konusudur; Hawking 1990'da verilerin kesinleşmesi üzerine Cygnus X-1'in kara delik olduğunu kabul etmiştir."
    ],
    "theories": [
      {
        "title": "Tolman-Oppenheimer-Volkoff (TOV) Sınırı",
        "text": "Bir nötron yıldızının çökmeden taşıyabileceği maksimum kütle sınırını (~2,2–3 Güneş kütlesi) çok aştığı için cismin kesinlikle bir kara delik olduğunu kanıtlar."
      },
      {
        "title": "Roche Lobu Taşması ve Yığılma Diski Isınması",
        "text": "Mavi yıldızdan çekilen gazın kara delik etrafında sürtünmeyle milyonlarca dereceye ısınıp X-ışını yayması mekanizmasını açıklar."
      }
    ]
  },
  {
    "id": "gargantua",
    "category": "black-holes",
    "nameEn": "Gargantua (Interstellar Black Hole)",
    "nameTr": "Gargantua — Interstellar Filmi Dönen Kerr Kara Deliği",
    "badge": "Sinema & Teorik Astrofizik",
    "discoverer": "Kip Thorne, Paul Franklin & Christopher Nolan (Interstellar)",
    "year": "2014",
    "distance": "Kurgusal Galaksi (10 Milyar Işık Yılı Ötede)",
    "scale": "~100 Milyon Güneş Kütlesi, Işık Hızının %99,8'i Dönüş",
    "img": "https://images-assets.nasa.gov/image/PIA16697/PIA16697~medium.jpg",
    "nasaQuery": "supermassive black hole accretion disk",
    "nasaUrl": "https://science.nasa.gov/universe/black-holes/",
    "alt": "NASA JPL tarafından hazırlanan dönen süper kütleli kara delik ve göreli yığılma diski görseli",
    "summary": "Christopher Nolan'ın Interstellar (Yıldızlararası) filminde Kip Thorne'un gerçek genel görelilik denklemleriyle simüle edilen ikonik kara delik.",
    "story": [
      "2014 yapımı Interstellar filmi için Nobel ödüllü teorik fizikçi Kip Thorne ve Double Negative görsel efekt ekibi, milyonlarca ışık ışınının bükülmesini çözen yeni bir ışın izleme yazılımı (DNGR) geliştirdi.",
      "Bu simülasyon o kadar gerçekçiydi ki, kara deliğin arkasındaki yığılma diskinin ışığının üstte ve altta çift hale oluşturduğu keşfedilerek hakemli astrofizik dergilerinde bilimsel makale olarak yayımlandı."
    ],
    "theories": [
      {
        "title": "Kerr Metriği ve Kütleçekimsel Zaman Genişlemesi (Miller Gezegeni)",
        "text": "Gargantua'nın ışık hızına yakın dönüşü, olay ufkuna çok yakın bir yörüngede zamanın Dünya'ya göre saatte 7 yıl geçecek kadar yavaşlamasını (Miller Gezegeni) teorik olarak mümkün kılar."
      },
      {
        "title": "Kütleçekimsel Merceklenme ve Çift Yığılma Diski Görüntüsü",
        "text": "Kara deliğin arkasında kalan yığılma diski ışığı, uzay-zamanın bükülmesiyle üstten ve alttan öne kıvrılır; izleyici diskin hem üstünü hem altını aynı anda görür."
      },
      {
        "title": "Penrose Süreci ve Uzay Gemisi İtkisi",
        "text": "Cooper ve Brand'in Gargantua'nın ergosferinden yararlanarak ivme kazanması, Roger Penrose'un dönen kara delikten enerji çekme teorisine dayanır."
      },
      {
        "title": "Morris-Thorne Geçilebilir Solucan Deliğini Besleyen Bulk Fiziği",
        "text": "Filmde Satürn yakınındaki solucan deliği ve Gargantua'nın tekilliği içindeki kuantum verileri, Kip Thorne'un egzotik madde ve 5 boyutlu uzay-zaman (Bulk) çalışmalarına atıf yapar."
      }
    ]
  },
  {
    "id": "ton-618",
    "category": "black-holes",
    "nameEn": "TON 618",
    "nameTr": "Bilinen En Büyük Aşırı Kütleli Kara Deliklerden Biri",
    "badge": "Aşırı Kütleli Kuasar",
    "discoverer": "Tonantzintla Gözlemevi (1957) & O. Shemmer (2004)",
    "year": "1957 / 2004",
    "distance": "~10,4 Milyar Işık Yılı (Işık Seyahat Mesafesi)",
    "scale": "~40–66 Milyar Güneş Kütlesi",
    "img": "https://science.nasa.gov/wp-content/uploads/2023/04/smbh-scale-still-1.jpg",
    "nasaQuery": "quasar supermassive black hole",
    "nasaUrl": "https://science.nasa.gov/universe/black-holes/",
    "alt": "NASA gözlemleriyle TON 618 benzeri aşırı parlak kuasar ve kara delik jeti",
    "summary": "Güneş'ten 140 trilyon kat daha parlak bir kuasarın kalbinde yer alan, olay ufku Güneş Sistemimizin onlarca katı genişlikte olan kozmik dev.",
    "story": [
      "1957 yılında Meksika'daki Tonantzintla Gözlemevi'nde sönük mavi bir yıldız sanılarak kataloglanan TON 618'in aslında evrenin erken dönemlerinden gelen dev bir kuasar olduğu sonradan anlaşıldı.",
      "Öylesine büyüktür ki, Neptün yörüngesinin yaklaşık 40 katı genişliğinde bir olay ufkuna sahiptir."
    ],
    "theories": [
      {
        "title": "Hiperparlak Kuasar ve Süper-Eddington Büyümesi",
        "text": "Erken evrende bu kadar kısa sürede milyarlarca Güneş kütlesine nasıl ulaştığı, gaz bulutlarının doğrudan çöküşü (Direct Collapse) teorileriyle açıklanmaya çalışılır."
      },
      {
        "title": "Kendi Işığıyla Çevresini Şekillendiren Geri Besleme",
        "text": "Bu düzeydeki bir kuasarın yaydığı radyasyon basıncı, içinde bulunduğu tüm galaksinin yeni yıldız doğurmasını durdurabilecek güce sahiptir."
      }
    ]
  },
  {
    "id": "phoenix-a",
    "category": "black-holes",
    "nameEn": "Phoenix A*",
    "nameTr": "Phoenix Kümesi Merkezindeki Dev Kara Delik",
    "badge": "Aşırı Kütleli Kara Delik",
    "discoverer": "South Pole Telescope & NASA Chandra Ekibi",
    "year": "2010–2012",
    "distance": "~5,8 Milyar Işık Yılı",
    "scale": "~100 Milyar Güneş Kütlesi (Tahmini)",
    "img": "https://chandra.harvard.edu/photo/2019/phoenix/phoenix_lg.jpg",
    "nasaQuery": "Phoenix Cluster Chandra black hole",
    "nasaUrl": "https://science.nasa.gov/mission/chandra/",
    "alt": "NASA Chandra ve Hubble verileriyle Phoenix Kümesi ve merkezindeki dev kara delik",
    "summary": "Hem bilinen en kütleli kara delik adaylarından biri hem de çevresindeki galakside yılda yüzlerce yeni yıldız doğuran soğuma akışı merkezi.",
    "story": [
      "Güney Kutbu Teleskobu tarafından keşfedilen Phoenix Galaksi Kümesi'nin merkezindeki bu dev galaksi, Chandra X-ışını ve Hubble teleskoplarıyla incelendi.",
      "Diğer dev kümelerin aksine merkezdeki kara delik henüz çevresindeki sıcak gazın soğumasını tamamen durduramamış, bu da devasa bir yıldız patlamasına yol açmıştır."
    ],
    "theories": [
      {
        "title": "Kütleçekimsel Çekim ve Yıldız Doğumu Yarışı",
        "text": "Merkeze doğru soğuyarak akan gazın bir kısmı kara deliği beslerken geri kalanı yılda ~740 Güneş kütlesi hızında yeni yıldızlara dönüşür."
      },
      {
        "title": "Maksimum Kütle Sınırı Tartışması",
        "text": "Kara deliklerin yığılma diski yoluyla büyüyebileceği teorik üst sınırın (~50 milyar Güneş kütlesi) galaksi birleşmeleriyle nasıl aşılabileceği bu nesne üzerinden araştırılır."
      }
    ]
  },
  {
    "id": "cmb",
    "category": "structures",
    "nameEn": "Cosmic Microwave Background (CMB)",
    "nameTr": "Kozmik Mikrodalga Arka Plan Işıması",
    "badge": "Evrenin Bebeklik Fotoğrafı",
    "discoverer": "Arno Penzias & Robert Wilson",
    "year": "1964",
    "distance": "Evrenin Her Yönünde (~380.000 Yaş Anı)",
    "scale": "2,725 Kelvin Sıcaklık",
    "img": "https://images-assets.nasa.gov/image/PIA17449/PIA17449~medium.jpg",
    "nasaQuery": "Cosmic Microwave Background WMAP Planck",
    "nasaUrl": "https://science.nasa.gov/mission/wmap/",
    "alt": "NASA WMAP ve ESA Planck verileriyle Kozmik Mikrodalga Arka Plan Işıması haritası",
    "summary": "Büyük Patlama'dan 380.000 yıl sonra evrenin saydamlaşmasıyla serbest kalan ve bugün tüm uzayı dolduran ilk ışık yankısı.",
    "story": [
      "1964'te Arno Penzias ve Robert Wilson, dev bir radyo antenindeki açıklanamayan sabit gürültüyü gidermeye çalışırken aslında Büyük Patlama'nın kalıntı ışığını keşfettiler ve Nobel Fizik Ödülü kazandılar.",
      "NASA'nın COBE ve WMAP uyduları bu ışımadaki yüz binde birlik sıcaklık dalgalanmalarını haritalayarak bugünkü galaksilerin tohumlarını gösterdi."
    ],
    "theories": [
      {
        "title": "Büyük Patlama (Big Bang) ve Yeniden Birleşme Teorisi",
        "text": "Evren soğuyup elektronlar protonlarla birleşerek nötr hidrojen oluşturduğunda fotonların serbest kaldığını ve kırmızıya kayarak mikrodalga bandına indiğini açıklar."
      },
      {
        "title": "Kozmik Enflasyon Teorisi",
        "text": "CMB'nin her yönde neredeyse aynı sıcaklıkta olmasını, evrenin ilk saniyesinin çok küçük bir kesrinde ışıktan hızlı üstel genişlemesiyle açıklar."
      }
    ]
  },
  {
    "id": "laniakea",
    "category": "structures",
    "nameEn": "Laniakea Supercluster",
    "nameTr": "Laniakea Süperkümesi (Evrendeki Adresimiz)",
    "badge": "Galaksi Süperkümesi",
    "discoverer": "R. Brent Tully ve Ekibi",
    "year": "2014",
    "distance": "İçinde Yer Alıyoruz",
    "scale": "~520 Milyon Işık Yılı Çap, ~100.000 Galaksi",
    "img": "https://images-assets.nasa.gov/image/webb_first_deep_field/webb_first_deep_field~medium.jpg",
    "nasaQuery": "deep field galaxies cluster Webb",
    "nasaUrl": "https://science.nasa.gov/universe/galaxies/",
    "alt": "NASA James Webb Uzay Teleskobu ile görüntülenen derin uzay galaksi kümesi",
    "summary": "Samanyolu'nun da dahil olduğu yaklaşık 100.000 galaksinin 'Büyük Çekici' (Great Attractor) yönünde aktığı dev kozmik ağ havzası.",
    "story": [
      "2014 yılında Hawaii Üniversitesi'nden R. Brent Tully ve ekibi, galaksilerin hareket hızlarını haritalayarak Samanyolu'nun dev bir kozmik nehir havzasının parçası olduğunu ortaya koydu.",
      "Yapıya Hawaii dilinde 'Ölçülemez Cennet' anlamına gelen Laniakea adı verildi."
    ],
    "theories": [
      {
        "title": "Kozmik Ağ (Cosmic Web) ve Karanlık Madde İplikçikleri",
        "text": "Galaksilerin evrende rastgele değil, dev karanlık madde filamentleri boyunca akarsu gibi akarak düğüm noktalarında toplandığını açıklar."
      },
      {
        "title": "Büyük Çekici (Great Attractor) ve Dipole Repeller",
        "text": "Laniakea'daki galaksilerin hem yoğun bir kütle merkezine çekildiğini hem de arkasındaki devasa bir kozmik boşluk tarafından itildiğini gösterir."
      }
    ]
  },
  {
    "id": "bootes-void",
    "category": "structures",
    "nameEn": "Boötes Void",
    "nameTr": "Çoban Boşluğu (Büyük Kozmik Hiçlik)",
    "badge": "Kozmik Boşluk (Void)",
    "discoverer": "Robert Kirshner ve Ekibi",
    "year": "1981",
    "distance": "~700 Milyon Işık Yılı",
    "scale": "~330 Milyon Işık Yılı Çap",
    "img": "https://images-assets.nasa.gov/image/PIA04201/PIA04201~medium.jpg",
    "nasaQuery": "Stephan Quintet galaxies Webb",
    "nasaUrl": "https://science.nasa.gov/universe/overview/",
    "alt": "NASA James Webb gözlemleriyle galaksi grupları ve çevresindeki derin uzay boşluğu",
    "summary": "Yaklaşık 330 milyon ışık yılı genişliğinde olmasına karşın içinde yalnızca ~60 galaksi barındıran evrenin en ıssız süper boşluklarından biri.",
    "story": [
      "1981'de gökyüzünün kırmızıya kayma haritasını çıkaran Robert Kirshner ve ekibi, Çoban Takımyıldızı yönünde galaksilerin neredeyse tamamen yok olduğu dev bir küresel boşluk keşfetti.",
      "Eğer Samanyolu bu boşluğun tam ortasında olsaydı, insanlık 1960'lara kadar evrende başka galaksilerin varlığından haberdar olamazdı."
    ],
    "theories": [
      {
        "title": "Kütleçekimsel Boşalma ve Boşluk Birleşmesi Teorisi",
        "text": "Erken evrende yoğunluğu ortalamanın biraz altında kalan bölgelerdeki maddenin çevredeki daha yoğun iplikçiklere akmasıyla küçük boşlukların zamanla birleşip dev boşluklar oluşturduğunu açıklar."
      },
      {
        "title": "Karanlık Enerji Hakimiyeti",
        "text": "Boşlukların içinde madde çok az olduğu için karanlık enerjinin itici etkisi bu bölgelerde evrenin genişlemesini daha belirgin hızlandırır."
      }
    ]
  },
  {
    "id": "oort-cloud",
    "category": "structures",
    "nameEn": "Oort Cloud",
    "nameTr": "Oort Bulutu (Güneş Sisteminin Buzul Sınırı)",
    "badge": "Buzul Küresel Kabuk",
    "discoverer": "Jan Oort (Öngörü) & Ernst Öpik",
    "year": "1950",
    "distance": "2.000 – 100.000+ Astronomik Birim",
    "scale": "Güneş Sistemini Saran Küresel Kuyruklu Yıldız Rezervi",
    "img": "https://images-assets.nasa.gov/image/PIA17046/PIA17046~large.jpg",
    "nasaQuery": "Oort Cloud Kuiper Belt comet NASA",
    "nasaUrl": "https://science.nasa.gov/solar-system/oort-cloud/",
    "alt": "NASA JPL tarafından hazırlanan Oort Bulutu ve Güneş Sistemi dış sınırı illüstrasyonu",
    "summary": "Güneş Sistemini her yönden dev bir küre gibi saran, uzun periyotlu kuyruklu yıldızların doğduğu trilyonlarca buzlu gök cismi bulutu.",
    "story": [
      "1950'de Hollandalı gökbilimci Jan Oort, Güneş Sistemi'ne rastgele açılardan gelen ve yörüngeleri binlerce yıl süren kuyruklu yıldızların kökenini açıklamak için bu dev küresel kabuğu öne sürdü.",
      "Çok uzak ve sönük olduğu için henüz doğrudan görüntülenememiştir; ancak varlığı uzun periyotlu kuyruklu yıldızların yörünge analizleriyle güçlü biçimde desteklenir."
    ],
    "theories": [
      {
        "title": "Gezegen Saçılması ve Galaktik Gelgit Teorisi",
        "text": "Genç Jüpiter ve Satürn'ün dışarı fırlattığı buzlu planetesimallerin, Samanyolu'nun kütleçekimsel gelgitleriyle küresel bir kabuğa şekillendiğini açıklar."
      },
      {
        "title": "Geçen Yıldızların Tetiklediği Kuyruklu Yıldız Yağmurları",
        "text": "Yakınımızdan geçen yabancı yıldızların kütleçekiminin Oort Bulutu'ndaki cisimleri rahatsız ederek iç Güneş Sistemi'ne yönlendirdiği hesaplanmaktadır."
      }
    ]
  },
{
  "id": "big-bang-theory",
  "category": "theories",
  "nameEn": "Big Bang Theory",
  "nameTr": "Büyük Patlama Teorisi",
  "badge": "Kozmolojik Model",
  "discoverer": "Georges Lemaître (1927) & Edwin Hubble (1929)",
  "year": "1927–1929",
  "distance": "~13,8 Milyar Yıl Önce",
  "scale": "Tüm Gözlemlenebilir Evren",
  "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001651/GSFC_20171208_Archive_e001651~medium.jpg",
  "nasaQuery": "Big Bang timeline WMAP universe expansion",
  "nasaUrl": "https://science.nasa.gov/universe/overview/",
  "alt": "NASA WMAP tarafından hazırlanan Büyük Patlama ve evrenin genişleme zaman çizelgesi",
  "summary": "Evrenin yaklaşık 13,8 milyar yıl önce son derece sıcak ve yoğun bir başlangıç durumundan genişleyerek bugünkü hâline geldiğini açıklayan temel kozmolojik teori.",
  "story": [
    "1927'de Belçikalı fizikçi ve rahip Georges Lemaître, Einstein'ın denklemlerinden evrenin genişlediğini ve geriye gidildiğinde tek bir 'ilk atom'a ulaşıldığını öngördü.",
    "1929'da Edwin Hubble'ın uzak galaksilerin bizden uzaklaştığını gözlemlemesi ve 1964'te Kozmik Mikrodalga Arka Plan Işıması'nın (CMB) keşfiyle teori modern kozmolojinin temel direği hâline geldi."
  ],
  "theories": [
    {
      "title": "Hubble-Lemaître Genişleme Yasası",
      "text": "Bir galaksi bizden ne kadar uzaksa o kadar hızlı uzaklaşır; bu durum uzayın kendisinin her noktada aynı anda genişlediğini gösterir."
    },
    {
      "title": "Büyük Patlama Nükleosentezi (BBN)",
      "text": "İlk birkaç dakikada gerçekleşen füzyonun evrendeki hidrojen (~%75) ve helyum (~%25) oranını tam olarak bugünkü gözlemlerle uyumlu biçimde üretmesini açıklar."
    }
  ]
},
{
  "id": "general-relativity",
  "category": "theories",
  "nameEn": "General Relativity",
  "nameTr": "Genel Görelilik ve Uzay-Zaman Eğriliği",
  "badge": "Temel Fizik Teorisi",
  "discoverer": "Albert Einstein",
  "year": "1915",
  "distance": "Evrensel Kütleçekim Yasası",
  "scale": "Yıldızlar, Kara Delikler ve GPS Uyduları",
  "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000791/GSFC_20171208_Archive_e000791~small.jpg",
  "nasaQuery": "spacetime curvature gravity probe B Einstein",
  "nasaUrl": "https://science.nasa.gov/mission/gravity-probe-b/",
  "alt": "NASA Gravity Probe B görevi için hazırlanan uzay-zaman eğriliği illüstrasyonu",
  "summary": "Kütleçekiminin bir kuvvetten ziyade kütle ve enerjinin dört boyutlu uzay-zaman dokusunu bükmesi sonucu ortaya çıktığını açıklayan teori.",
  "story": [
    "Albert Einstein 1915'te yayımladığı alan denklemleriyle Newton'ın evrensel çekim yasasını genişleterek Merkür'ün yörünge sapmasını kusursuz biçimde açıkladı.",
    "1919 güneş tutulmasında Arthur Eddington'ın yıldız ışığının Güneş yakınında büküldüğünü ölçmesi teoriyi doğruladı; bugün GPS uyduları dahi zaman düzeltmesi için bu teoriyi kullanır."
  ],
  "theories": [
    {
      "title": "Kütleçekimsel Merceklenme (Gravitational Lensing)",
      "text": "Büyük kütleli galaksi kümelerinin, arkalarındaki uzak galaksilerden gelen ışığı bir mercek gibi bükerek büyütmesi ve Einstein halkaları oluşturmasıdır."
    },
    {
      "title": "Çerçeve Sürüklenmesi (Frame-Dragging / Lense-Thirring)",
      "text": "Dünya veya dönen kara delikler gibi dönen kütlelerin, çevrelerindeki uzay-zaman dokusunu da beraberinde burkarak sürüklemesidir."
    }
  ]
},
{
  "id": "cosmic-inflation",
  "category": "theories",
  "nameEn": "Cosmic Inflation Theory",
  "nameTr": "Kozmik Enflasyon (Şişme) Teorisi",
  "badge": "Erken Evren Teorisi",
  "discoverer": "Alan Guth, Andrei Linde & Alexei Starobinsky",
  "year": "1979–1981",
  "distance": "Büyük Patlama'dan 10⁻³⁶ Saniye Sonra",
  "scale": "Evrenin 10²⁶+ Kat Üstel Büyümesi",
  "img": "https://images-assets.nasa.gov/image/PIA16874/PIA16874~large.jpg",
  "nasaQuery": "cosmic inflation quantum fluctuations CMB",
  "nasaUrl": "https://science.nasa.gov/mission/wmap/",
  "alt": "NASA WMAP tarafından hazırlanan kozmik enflasyon ve evrenin erken genişleme modeli",
  "summary": "Evrenin ilk saniyesinin akıl almaz derecede küçük bir kesrinde ışık hızından çok daha hızlı üstel bir genişleme yaşadığını öne süren teori.",
  "story": [
    "1980'de Alan Guth, Büyük Patlama modelindeki 'ufuk sorunu' (evrenin uzak uçlarının nasıl aynı sıcaklıkta olduğu) ve 'düzlük sorunu'nu çözmek için enflasyon fikrini ortaya attı.",
    "Kuantum vakum dalgalanmalarının bu ani şişme sırasında makroskopik ölçeğe büyümesi, bugünkü galaksi kümelerinin tohumlarını atmıştır."
  ],
  "theories": [
    {
      "title": "Ufuk ve Düzlük Sorunlarının Çözümü",
      "text": "Başlangıçta birbirine temas hâlindeki mikroskobik bir bölgenin aniden devasa boyutlara şişmesi, uzayın neden her yönde homojen ve geometrik olarak düz olduğunu açıklar."
    },
    {
      "title": "Sonsuz Enflasyon ve Çoklu Evren (Multiverse) Öngörüsü",
      "text": "Andrei Linde'nin modeline göre şişme uzayın bazı bölgelerinde durup bizim evrenimiz gibi 'cep evrenler' oluştururken başka bölgelerde sonsuza dek sürebilir."
    }
  ]
},
{
  "id": "hawking-radiation",
  "category": "theories",
  "nameEn": "Hawking Radiation",
  "nameTr": "Hawking Işıması ve Kara Delik Buharlaşması",
  "badge": "Kuantum Kütleçekimi",
  "discoverer": "Stephen Hawking",
  "year": "1974",
  "distance": "Olay Ufku Sınırı",
  "scale": "Kuantum Vakum Çiftleri",
  "img": "https://images-assets.nasa.gov/image/PIA20051/PIA20051~medium.jpg",
  "nasaQuery": "black hole event horizon radiation NASA",
  "nasaUrl": "https://science.nasa.gov/universe/black-holes/",
  "alt": "NASA tarafından hazırlanan kara delik olay ufku ve ışıma konsepti",
  "summary": "Kara deliklerin tamamen siyah olmadığını, olay ufku yakınındaki kuantum etkileri nedeniyle çok yavaş biçimde enerji kaybedip buharlaşabileceğini gösteren teori.",
  "story": [
    "1974'te Stephen Hawking, genel görelilik ile kuantum alan teorisini birleştirerek kara deliklerin de termal bir sıcaklığa sahip olduğunu ve parçacık yaydığını matematiksel olarak gösterdi.",
    "Yıldızsal kara delikler için bu ışıma çok zayıftır; ancak mikro kara delikler bu süreçle hızla buharlaşabilir."
  ],
  "theories": [
    {
      "title": "Sanal Parçacık Çifti Ayrışması",
      "text": "Olay ufkunun hemen dışında vakumda oluşan parçacık-antiparçacık çiftinden biri kara deliğe düşerken diğeri kaçarak dışarıya ışıma olarak gözlenir."
    },
    {
      "title": "Kara Delik Bilgi Paradoksu",
      "text": "Kara delik tamamen buharlaştığında içine düşen maddelere ait kuantum bilginin yok olup olmadığı, modern teorik fiziğin en büyük açık problemidir."
    }
  ]
},
{
  "id": "dark-matter",
  "category": "theories",
  "nameEn": "Dark Matter (ΛCDM Model)",
  "nameTr": "Karanlık Madde ve Kozmik İskelet Teorisi",
  "badge": "Astrofizik & Kozmoloji",
  "discoverer": "Fritz Zwicky (1933) & Vera Rubin (1970'ler)",
  "year": "1933 / 1978",
  "distance": "Evrendeki Madde-Enerjinin ~%27'si",
  "scale": "Galaksi Haleleri ve Kozmik Ağ",
  "img": "https://images-assets.nasa.gov/image/PIA26702/PIA26702~large.jpg",
  "nasaQuery": "dark matter Bullet Cluster Chandra Hubble",
  "nasaUrl": "https://science.nasa.gov/dark-matter/",
  "alt": "NASA Chandra ve Hubble verileriyle Karanlık Madde dağılımı (Mermi Kümesi)",
  "summary": "Işık yaymayan ve soğurmayan, ancak galaksileri bir arada tutan kütleçekimsel etkisiyle varlığı kanıtlanan görünmez madde türü.",
  "story": [
    "1933'te Fritz Zwicky, Coma galaksi kümesindeki galaksilerin görünür kütleyle açıklanamayacak kadar hızlı hareket ettiğini fark ederek 'dunkle Materie' (karanlık madde) kavramını ortaya attı.",
    "1970'lerde Vera Rubin sarmal galaksilerin dış kenarlarındaki yıldızların merkezdekiler kadar hızlı döndüğünü ölçerek görünmez karanlık madde halesini kanıtladı."
  ],
  "theories": [
    {
      "title": "Zayıf Etkileşimli Büyük Kütleli Parçacıklar (WIMP) ve Aksiyomlar",
      "text": "Karanlık maddenin atomlardan değil, elektromanyetik kuvvetle etkileşmeyen yeni temel parçacıklardan oluştuğu varsayılır."
    },
    {
      "title": "Mermi Kümesi (Bullet Cluster) Doğrudan Kanıtı",
      "text": "İki galaksi kümesinin çarpışmasında normal gaz yavaşlayıp ortada kalırken, kütleçekim merceklenmesiyle ölçülen karanlık maddenin hiç yavaşlamadan geçip gittiği gözlenmiştir."
    }
  ]
},
{
  "id": "dark-energy",
  "category": "theories",
  "nameEn": "Dark Energy & Accelerating Universe",
  "nameTr": "Karanlık Enerji ve İvmelenen Evren Teorisi",
  "badge": "Kozmolojik Sabit",
  "discoverer": "Saul Perlmutter, Brian Schmidt & Adam Riess",
  "year": "1998",
  "distance": "Evrenin Toplam İçeriğinin ~%68'i",
  "scale": "Büyük Ölçekli Uzay Genişlemesi",
  "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001206/GSFC_20171208_Archive_e001206~medium.jpg",
  "nasaQuery": "dark energy accelerating universe supernova",
  "nasaUrl": "https://science.nasa.gov/dark-energy/",
  "alt": "NASA tarafından hazırlanan karanlık enerji ve evrenin ivmelenen genişlemesi diyagramı",
  "summary": "Evrenin genişlemesinin kütleçekimiyle yavaşlamak yerine giderek hızlanmasına neden olan, uzayın dokusuna içkin itici enerji.",
  "story": [
    "1998'de iki bağımsız astronom ekibi, uzak Tip Ia süpernovaları inceleyerek beklenmedik bir sonuçla karşılaştı: Evrenin genişlemesi yavaşlamıyor, aksine son birkaç milyar yıldır hızlanıyordu.",
    "Bu keşif 2011 Nobel Fizik Ödülü'nü getirdi ve Einstein'ın bir zamanlar 'en büyük hatam' dediği kozmolojik sabiti (Λ) yeniden gündeme taşıdı."
  ],
  "theories": [
    {
      "title": "Kozmolojik Sabit (Vakum Enerjisi) Teorisi",
      "text": "Boş uzayın kendisinin sabit bir enerji yoğunluğuna sahip olduğunu ve uzay genişledikçe bu itici etkinin kütleçekimine üstün geldiğini açıklar."
    },
    {
      "title": "Büyük Donma (Big Freeze) vs. Büyük Yırtılma (Big Rip)",
      "text": "Karanlık enerji sabit kalırsa galaksiler birbirinden uzaklaşıp evren soğuyacak (Büyük Donma); zamanla artarsa atomları bile parçalayabilecektir (Büyük Yırtılma)."
    }
  ]
},
{
  "id": "wormholes-einstein-rosen",
  "category": "black-holes",
  "nameEn": "Einstein-Rosen Bridge (Wormholes)",
  "nameTr": "Solucan Delikleri ve Uzay-Zaman Kestirmeleri",
  "badge": "Kara Delik Köprüsü • Solucan Deliği",
  "discoverer": "Albert Einstein & Nathan Rosen (1935) / Kip Thorne (1988)",
  "year": "1935 / 1988",
  "distance": "Matematiksel Uzay-Zaman Çözümü",
  "scale": "Evrenler veya Uzak Noktalar Arası Tünel",
  "img": "https://images-assets.nasa.gov/image/PIA22085/PIA22085~large.jpg",
  "nasaQuery": "spacetime warp black hole visualization",
  "nasaUrl": "https://science.nasa.gov/universe/black-holes/",
  "alt": "NASA tarafından hazırlanan bükülmüş uzay-zaman dokusu ve kestirme tünel görseli",
  "summary": "Genel görelilik denklemlerinin izin verdiği, uzay-zamanın iki uzak noktasını birbirine bağlayan teorik uzay-zaman tünelleri.",
  "story": [
    "1935'te Einstein ve Nathan Rosen, kara delik denklemlerinin iki farklı uzay-zaman bölgesini birbirine bağlayan bir köprü oluşturabileceğini gösterdi; ancak bu köprü içinden ışık bile geçemeden anında çöküyordu.",
    "1988'de Kip Thorne ve Michael Morris, Interstellar filmine de ilham veren 'geçilebilir solucan deliği' çözümünü yayımladı."
  ],
  "theories": [
    {
      "title": "Morris-Thorne Geçilebilir Solucan Deliği ve Egzotik Madde",
      "text": "Tünelin ağzını açık tutmak için kütleçekimi iten negatif enerji yoğunluğuna (egzotik madde / Casimir etkisi) ihtiyaç duyulur."
    },
    {
      "title": "ER = EPR Varsayımı (Kuantum Dolanıklık Bağlantısı)",
      "text": "Juan Maldacena ve Leonard Susskind tarafından öne sürülen bu teori, iki kara deliği bağlayan solucan deliklerinin (ER) aslında kuantum dolanıklık (EPR) ile aynı olgu olabileceğini savunur."
    }
  ]
},
{
  "id": "gravitational-waves",
  "category": "theories",
  "nameEn": "Gravitational Waves",
  "nameTr": "Kütleçekim Dalgaları Teorisi",
  "badge": "Doğrulanmış Teori",
  "discoverer": "Albert Einstein (1916) & LIGO Bilim Ekibi (2015)",
  "year": "1916 / 2015",
  "distance": "Işık Hızında Yayılan Uzay-Zaman Dalgaları",
  "scale": "Proton Çapının 10.000'de 1'i Hassasiyet",
  "img": "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001097/GSFC_20171208_Archive_e001097~small.jpg",
  "nasaQuery": "gravitational waves binary black holes merger",
  "nasaUrl": "https://science.nasa.gov/mission/lisa/",
  "alt": "NASA tarafından hazırlanan iki kara deliğin birleşmesiyle yayılan kütleçekim dalgaları illüstrasyonu",
  "summary": "İvmelenen dev kütlelerin (örneğin birleşen kara deliklerin) uzay-zaman dokusunda oluşturduğu ve ışık hızıyla yayılan görünmez dalgalanmalar.",
  "story": [
    "Einstein 1916'da genel görelilikten yola çıkarak kütleçekim dalgalarını öngörmüş, ancak etkisinin ölçülemeyecek kadar küçük olacağını düşünmüştü.",
    "14 Eylül 2015'te LIGO lazer interferometreleri, 1,3 milyar ışık yılı uzakta birleşen iki kara deliğin yarattığı uzay-zaman titreşimini ilk kez doğrudan kaydetti."
  ],
  "theories": [
    {
      "title": "İkili Kara Delik Birleşmesi ve Chirp Sinyali",
      "text": "İki kara delik birbirine yaklaşırken dönüş hızları artar ve yaydıkları dalganın frekansı tıpkı bir kuş cıvıltısı (chirp) gibi yükselerek birleşmeyle sonlanır."
    },
    {
      "title": "Çoklu Haberci (Multi-Messenger) Astronomisi",
      "text": "2017'de iki nötron yıldızının çarpışması hem kütleçekim dalgalarıyla hem de gama/optik teleskoplarla aynı anda gözlenerek yeni bir çağ başlattı."
    }
  ]
},
{
  "id": "fermi-paradox",
  "category": "theories",
  "nameEn": "Fermi Paradox & Great Filter",
  "nameTr": "Fermi Paradoksu ve Büyük Filtre Teorisi",
  "badge": "Astrobiyoloji & Olasılık",
  "discoverer": "Enrico Fermi (1950) & Robin Hanson (1998)",
  "year": "1950 / 1998",
  "distance": "Samanyolu ve Ötegezegenler",
  "scale": "Yüz Milyarlarca Gezegen Olasılığı",
  "img": "https://images-assets.nasa.gov/image/PIA19825/PIA19825~large.jpg",
  "nasaQuery": "exoplanets Kepler Milky Way search for life",
  "nasaUrl": "https://science.nasa.gov/universe/search-for-life/",
  "alt": "NASA Kepler ve ötegezegen araştırmaları kapsamında yaşam arayışı illüstrasyonu",
  "summary": "Evrende milyarlarca yaşanabilir gezegen olma olasılığına karşın henüz başka bir gelişmiş uygarlığın izine rastlanmamış olması çelişkisi.",
  "story": [
    "1950'de fizikçi Enrico Fermi, öğle yemeğinde uzaylı uygarlıklar üzerine sohbet ederken ünlü sorusunu sordu: 'Peki herkes nerede?'",
    "Kepler ve TESS uydularının Samanyolu'nda milyarlarca Dünya benzeri gezegen olabileceğini göstermesiyle bu paradoks daha da derinleşti."
  ],
  "theories": [
    {
      "title": "Büyük Filtre (Great Filter) Hipotezi",
      "text": "Robin Hanson'a göre cansız maddeden yıldızlararası uygarlığa giden yolda aşılması son derece zor bir engel (filtre) vardır; insanlık bu engeli ya geçmişte aşmıştır ya da önünde durmaktadır."
    },
    {
      "title": "Nadir Dünya ve Hayvanat Bahçesi Hipotezleri",
      "text": "Karmaşık yaşamın oluşması için Jüpiter kalkanı, büyük Ay ve levha tektoniği gibi çok nadir koşulların gerektiği veya gelişmiş uygarlıkların bizi uzaktan izlemeyi seçtiği tartışılır."
    }
  ]
},
{
  "id": "interstellar-tesseract",
  "category": "sci-fi",
  "nameEn": "Interstellar (2014) — Solucan Deliği & Tesseract",
  "nameTr": "Yıldızlararası: Kütleçekimsel Zaman ve 5 Boyut",
  "badge": "Bilim Kurgu & Görelilik",
  "discoverer": "Christopher Nolan & Kip Thorne",
  "year": "2014",
  "distance": "Satürn Yakını → Gargantua Sistemi",
  "scale": "5 Boyutlu Bulk & Kerr Kara Deliği",
  "img": "https://images-assets.nasa.gov/image/PIA23866/PIA23866~medium.jpg",
  "nasaQuery": "black hole accretion disk visualization",
  "nasaUrl": "https://science.nasa.gov/universe/black-holes/",
  "alt": "NASA kara delik yığılma diski ve uzay-zaman bükülmesi bilimsel görselleştirmesi",
  "summary": "Satürn yörüngesindeki küresel solucan deliği, Miller Gezegeni'ndeki zaman yavaşlaması ve Gargantua'nın içindeki 5 boyutlu Tesseract ile modern sinemanın fizikle en bütünleşik başyapıtı.",
  "story": [
    "Interstellar filmi geliştirilirken fizikçi Kip Thorne iki temel kural koydu: hiçbir şey bilinen fizik yasalarını çiğnemeyecek ve her spekülasyon gerçek bilimsel denklemlerden beslenecekti.",
    "Filmde Satürn yakınında beliren solucan deliği, 2 boyutlu bir kağıt üzerindeki deliğin 3 boyutlu bir küreye karşılık gelmesi gibi 3 boyutlu uzayda kusursuz bir ayna küresi olarak tasvir edildi."
  ],
  "theories": [
    {
      "title": "Bulk ve Zar Evren (Braneworld) Teorisi",
      "text": "Bizim 3+1 boyutlu evrenimizin daha yüksek boyutlu bir 'Bulk' (5. boyut) içine gömülü bir zar olduğu, elektromanyetik kuvvetin zar içinde hapsolurken yalnızca kütleçekiminin boyutlar arası sızabildiği varsayılır."
    },
    {
      "title": "Kerr Tekilliği ve Kapalı Zamansal Eğriler",
      "text": "Dönen bir kara deliğin iç ufkunun ötesinde bilgi taşıyan kütleçekimsel dalgaların zaman koordinatını uzay koordinatı gibi kat ederek geçmişe veri iletmesi kurgulanır."
    }
  ]
},
{
  "id": "the-martian",
  "category": "sci-fi",
  "nameEn": "The Martian (2015) — Marslı & Yörünge Mekaniği",
  "nameTr": "Marslı: Hohmann Transferi ve Kızıl Gezegende Yaşam",
  "badge": "Bilim Kurgu & Astrobiyoloji",
  "discoverer": "Andy Weir & Ridley Scott (NASA JPL Danışmanlığı)",
  "year": "2015",
  "distance": "~225 Milyon km (Ortalama Mars Uzaklığı)",
  "scale": "0,38 g Yerçekimi • CO₂ Atmosferi",
  "img": "https://images-assets.nasa.gov/image/PIA25172/PIA25172~medium.jpg",
  "nasaQuery": "Mars Perseverance rover Jezero Crater",
  "nasaUrl": "https://science.nasa.gov/mars/",
  "alt": "NASA Perseverance uzay aracının Mars yüzeyindeki Jezero Krateri görüntüsü",
  "summary": "Mars'ta tek başına kalan astronot Mark Watney'nin hidrazin yakıtından su üretmesi, Mars toprağında tarım yapması ve Hermes gemisinin yerçekimi sapanı kurtarma manevrası.",
  "story": [
    "Andy Weir'ın gerçek orbital mekanik yazılımları yazarak kaleme aldığı The Martian, NASA astronotları ve mühendisleri tarafından şimdiye kadarki en gerçekçi Mars hayatta kalma senaryolarından biri olarak övüldü.",
    "Filmdeki Hermes uzay aracının kullandığı iyon itki motoru, gerçek NASA Dawn ve Deep Space 1 görevlerinde kullanılan ksenon iyon motorlarına dayanır."
  ],
  "theories": [
    {
      "title": "Rich Purnell Manevrası ve Kütleçekim Sapanı",
      "text": "Uzay aracının Dünya atmosferine girmeden yanından geçerek kütleçekimsel ivme kazanması ve yakıt harcamadan Mars'a dönen yeni bir yörünge penceresi yakalamasıdır."
    },
    {
      "title": "Sabatier / Hidrazin Su Sentezi ve Perklörat Sorunu",
      "text": "İniş aracındaki hidrazinin (N₂H₄) iridyum katalizörle hidrojen ve azota ayrıştırılıp oksijenle yakılarak su elde edilmesi gerçek kimya ilkelerine dayanır; ancak gerçek Mars toprağı toksik perklorat tuzları içerir."
    }
  ]
},
{
  "id": "space-odyssey-2001",
  "category": "sci-fi",
  "nameEn": "2001: A Space Odyssey (1968) — Santrifüj & Monolit",
  "nameTr": "2001: Bir Uzay Destanı — Yapay Yerçekimi ve Uzaylı Sondaları",
  "badge": "Bilim Kurgu Klasiği",
  "discoverer": "Arthur C. Clarke & Stanley Kubrick",
  "year": "1968",
  "distance": "Ay Krateri Tycho → Jüpiter / Satürn Sistemi",
  "scale": "Dönen Uzay İstasyonu & Discovery One",
  "img": "https://images-assets.nasa.gov/image/iss042e078481/iss042e078481~medium.jpg",
  "nasaQuery": "International Space Station cupola Earth orbit",
  "nasaUrl": "https://www.nasa.gov/international-space-station/",
  "alt": "Uluslararası Uzay İstasyonu (ISS) gözlem kupolası ve Dünya yörüngesi",
  "summary": "Ay'a ayak basılmasından bile bir yıl önce çekilen, uzayda sesin yayılmadığını gösteren ve dönen santrifüj halkasıyla yapay yerçekimini bilimsel olarak işleyen efsanevi film.",
  "story": [
    "Stanley Kubrick ve bilim kurgu yazarı Arthur C. Clarke, filmin teknik danışmanlığını doğrudan NASA mühendisleri ve eski Havacılık Bakanlığı uzmanlarıyla yürüttü.",
    "Discovery One gemisinin dönen yaşam modülü, uzun süreli derin uzay yolculuklarında astronotların kemik ve kas erimesini önlemek için tasarlanan gerçek santrifüj mühendisliğinin sinemadaki en ikonik örneğidir."
  ],
  "theories": [
    {
      "title": "Merkezcil İvme ile Yapay Yerçekimi (a = ω²r)",
      "text": "Dönen bir tekerlek veya silindirin iç duvarındaki astronot, dönme hızı (ω) ve yarıçap (r) doğru seçildiğinde Dünya'daki 1 g veya Ay'daki 0,16 g yerçekimine eşdeğer normal kuvvet hisseder."
    },
    {
      "title": "Von Neumann Kendi Kendini Kopyalayan Sondalar",
      "text": "Filmdeki gizemli Monolit'lerin milyarlarca yıl boyunca galaksideki uygarlıkları izleyen otonom uzaylı gözetim ve keşif sondaları olduğu teorik astrobiyolojide tartışılır."
    }
  ]
},
{
  "id": "contact-vega",
  "category": "sci-fi",
  "nameEn": "Contact (1997) — Vega Sinyali & SETI",
  "nameTr": "Mesaj: Asal Sayı Sinyalleri ve Çoklu Solucan Deliği",
  "badge": "Bilim Kurgu & SETI",
  "discoverer": "Carl Sagan & Robert Zemeckis",
  "year": "1997",
  "distance": "~25 Işık Yılı (Vega Yıldızı)",
  "scale": "Radyo İnterferometrisi & Uzay-Zaman Tüneli",
  "img": "https://images-assets.nasa.gov/image/PIA25136/PIA25136~medium.jpg",
  "nasaQuery": "Deep Space Network radio telescope dish",
  "nasaUrl": "https://science.nasa.gov/universe/search-for-life/",
  "alt": "NASA Derin Uzay Ağı (Deep Space Network) dev radyo teleskop anteni",
  "summary": "Astrofizikçi Carl Sagan'ın romanından uyarlanan, Vega yıldızından gelen asal sayı dizili radyo sinyalini ve evreni birbirine bağlayan solucan deliği ağını konu alan bilim kurgu eseri.",
  "story": [
    "Carl Sagan, kitabını yazarken karakteri Ellie Arroway'in Vega'dan Dünya'ya hızlıca ulaşabilmesi için arkadaşı fizikçi Kip Thorne'a başvurdu; bu soru Thorne'un modern solucan deliği fiziğini başlatmasına vesile oldu.",
    "Filmde dünya dışı zekâ arayışı (SETI), insanlığın evrensel bir dil olarak doğa olaylarıyla karıştırılamayacak asal sayıları (2, 3, 5, 7, 11...) kullanması üzerinden gerçekçi biçimde işlenir."
  ],
  "theories": [
    {
      "title": "Hidrojen Çizgisi (1420 MHz / Water Hole) İletişimi",
      "text": "Evrende en bol bulunan element olan hidrojenin doğal radyo frekansı (~1420 MHz), arka plan gürültüsünün en düşük olduğu kozmik sessizlik penceresi olduğu için SETI aramalarının odak noktasıdır."
    },
    {
      "title": "Einstein-Rosen Köprüsü ile Galaktik Ulaşım Ağı",
      "text": "Dönen manyetik halkalarla oluşturulan yapay solucan deliği tüneli, uzay gemisinin ışık hızını aşmadan galaksinin uzak kollarına dakikalar içinde geçişini simgeler."
    }
  ]
},
{
  "id": "arrival-heptapod",
  "category": "sci-fi",
  "nameEn": "Arrival (2016) — Doğrusal Olmayan Zaman",
  "nameTr": "Geliş: Fermat'nın En Az Zaman İlkesi ve Blok Evren",
  "badge": "Bilim Kurgu & Zaman Fiziği",
  "discoverer": "Ted Chiang & Denis Villeneuve",
  "year": "2016",
  "distance": "Dünya Yörüngesi / 12 Uzay Aracı",
  "scale": "Blok Evren & Varyasyonel Fizik",
  "img": "https://images-assets.nasa.gov/image/s45-32-014/s45-32-014~medium.jpg",
  "nasaQuery": "Earth atmosphere aurora space shuttle",
  "nasaUrl": "https://science.nasa.gov/universe/overview/",
  "alt": "Uzaydan görüntülenen Dünya atmosferi ve aurora ışımaları",
  "summary": "Uzaylı Heptapodların dairesel yazı dilinin, insan bilincini neden-sonuç çizgisinden çıkarıp tüm zamanı aynı anda algılayan Blok Evren fiziğine bağlamasını anlatan film.",
  "story": [
    "Ted Chiang'ın 'Hayatınızın Hikayesi' öyküsünden uyarlanan Arrival, uzaylılarla ilk temas senaryosunu silahlardan değil dilbilim ve temel fizik yasalarından yola çıkarak ele alır.",
    "Filmde uzaylılarla ortak zemin kurmayı sağlayan kilit köprü, ışığın gideceği en kısa yolu 'önceden biliyormuş' gibi davrandığı Fermat'nın En Az Zaman İlkesi'dir."
  ],
  "theories": [
    {
      "title": "Fermat İlkesi ve Varyasyonel Fizik (Euler-Lagrange)",
      "text": "Klasik nedensellik olayları anlık itme-çekmeyle adım adım açıklarken, Fermat ve En Az Eylem ilkeleri bir ışının başlangıç ve bitiş noktasını bir bütün olarak optimize ettiğini gösterir."
    },
    {
      "title": "Blok Evren (Ebediyetçilik) ve Görelilik Zamanı",
      "text": "Einstein'ın görelilik kuramında geçmiş, şimdi ve gelecek 4 boyutlu uzay-zaman bloğu içinde aynı anda var olur; zamanın akışı insan algısının bir kesiti olarak yorumlanır."
    }
  ]
},
{
  "id": "dune-arrakis",
  "category": "sci-fi",
  "nameEn": "Dune (2021) — Arrakis & Çöl Ötegezegenleri",
  "nameTr": "Dune: İkili Yıldız Çöl Gezegeni ve Uzay Bükümü",
  "badge": "Bilim Kurgu & Ötegezegen Bilimi",
  "discoverer": "Frank Herbert & Denis Villeneuve",
  "year": "1965 / 2021",
  "distance": "Canopus Sistemi (Kurgusal Yörünge)",
  "scale": "Sıcak Çöl Gezegeni & Uzay Katlama",
  "img": "https://images-assets.nasa.gov/image/PIA14724/PIA14724~medium.jpg",
  "nasaQuery": "circumbinary exoplanet two suns Kepler-16b",
  "nasaUrl": "https://science.nasa.gov/exoplanets/",
  "alt": "NASA Kepler gözlemlerinden ilhamla çift yıldızlı ötegezegen illüstrasyonu",
  "summary": "Canopus yıldızı çevresindeki çöl gezegeni Arrakis'in gerçek iklim bilimi modelleri ve Lonca gemilerinin kullandığı uzay-zaman katlama (Alcubierre büküm) mekaniği.",
  "story": [
    "2023 yılında iklim bilimciler gerçek bir genel dolaşım iklim modeli (GCM) kullanarak Frank Herbert'ın Arrakis gezegeninin atmosferini simüle etti ve ekstrem sıcaklıklara rağmen gezegenin yaşanabilir kalabileceğini gösterdi.",
    "Serideki yıldızlararası seyahat, gemilerin boşlukta hızlanması yerine uzay-zaman dokusunun iki noktasını birbirine katlayan Holtzman etkisi üzerine kuruludur."
  ],
  "theories": [
    {
      "title": "Çöl Ötegezegenlerinin Geniş Yaşanabilir Kuşağı",
      "text": "Az su ve düşük bulut örtüsüne sahip çöl gezegenleri, okyanus gezegenlerine kıyasla kaçak sera etkisine daha geç girer; bu nedenle yıldızlarına daha yakın yörüngelerde bile yaşamı koruyabilir."
    },
    {
      "title": "Alcubierre Büküm (Warp) Metriği Benzerliği",
      "text": "1994'te Miguel Alcubierre'in gösterdiği gibi, aracın önündeki uzayı daraltıp arkasındaki uzayı genişleterek yerel olarak ışık hızını aşmadan galaktik mesafeleri kat etmek teorik olarak görelilikle uyumludur."
    }
  ]
}
];

      const homeView = document.getElementById('homeView');
      const detailView = document.getElementById('detailView');
      const detailContent = document.getElementById('detailContent');
      const catalogSections = document.getElementById('catalogSections');
      const filterBar = document.getElementById('filterBar');
      const searchInput = document.getElementById('searchInput');
      const resultCountInfo = document.getElementById('resultCountInfo');
      const backTopHomeBtn = document.getElementById('backTopHomeBtn');
      const brandHomeLink = document.getElementById('brandHomeLink');
      const footerTopLink = document.getElementById('footerTopLink');
      const heroStatsBadge = document.getElementById('heroStatsBadge');

      if (heroStatsBadge) {
        heroStatsBadge.textContent = '🚀 Omniversus • NASA Arşiv Görselleriyle • ' + CATEGORIES.length + ' Kategori • ' + CATALOG.length + ' Özel Sayfa';
      }

      const DEFAULT_TITLE = 'Omniversus | Omni Evrenler Ansiklopedisi';
      const DEFAULT_DESC = 'Yıldızlar, gezegen sistemleri, nebulalar, galaksiler, kara delikler (Interstellar / Gargantua dahil), bilim kurgu uzay filmleri, karşılaştırmalı ölçek modülü ve NASA görselleriyle kapsamlı astrofizik ansiklopedisi.';
      const CAT_ICONS = {
        stars: '⭐',
        systems: '🪐',
        nebulae: '🌌',
        galaxies: '🌀',
        'black-holes': '🕳️',
        structures: '🔭',
        theories: '⚛️',
        'sci-fi': '🎬',
        comparison: '⚖️'
      };

      function trackEvent(name, params) {
        if (typeof window.trackCosmosEvent === 'function') {
          window.trackCosmosEvent(name, params);
        }
      }

      function updateSeoMeta(title, desc) {
        document.title = title;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && desc) metaDesc.setAttribute('content', desc);
      }

      // 1. Favoriler Sistemi (localStorage) + Hakkımda & Favoriler Modalları
      const FAV_STORAGE_KEY = 'omniversus_favorites_v1';
      let favoriteIds = [];
      try {
        const saved = JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || localStorage.getItem('kozmos_rehberi_favorites_v1') || '[]');
        if (Array.isArray(saved)) {
          favoriteIds = saved.filter(function (id) {
            return CATALOG.some(function (item) { return item.id === id; });
          });
        }
      } catch (e) {
        favoriteIds = [];
      }

      const favoritesNavBtn = document.getElementById('favoritesNavBtn');
      const favoritesCountBadge = document.getElementById('favoritesCountBadge');
      const favoritesModal = document.getElementById('favoritesModal');
      const closeFavoritesModalBtn = document.getElementById('closeFavoritesModalBtn');
      const clearFavoritesBtn = document.getElementById('clearFavoritesBtn');
      const favoritesListContainer = document.getElementById('favoritesListContainer');

      const topCatUniverseBtn = document.getElementById('topCatUniverseBtn');
      const topCatComingSoonBtn = document.getElementById('topCatComingSoonBtn');
      const comingSoonView = document.getElementById('comingSoonView');
      const comingSoonBackBtn = document.getElementById('comingSoonBackBtn');
      const scaleModuleSection = document.getElementById('scaleModuleSection');
      const comparisonIntroContainer = document.getElementById('comparisonIntroContainer');
      const footerAboutBtn = document.getElementById('footerAboutBtn');
      const aboutModal = document.getElementById('aboutModal');
      const closeAboutModalBtn = document.getElementById('closeAboutModalBtn');

      function saveFavorites() {
        try {
          localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favoriteIds));
        } catch (e) {}
      }

      function isFavorite(objId) {
        return favoriteIds.indexOf(objId) !== -1;
      }

      function syncFavoriteButtons() {
        if (favoritesCountBadge) {
          favoritesCountBadge.textContent = String(favoriteIds.length);
        }
        document.querySelectorAll('[data-fav-btn]').forEach(function (btn) {
          const id = btn.getAttribute('data-fav-btn');
          const active = isFavorite(id);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          if (btn.getAttribute('data-fav-variant') === 'detail') {
            btn.textContent = active ? '★ Favorilerden Çıkar' : '☆ Favorilere Ekle';
          } else {
            btn.textContent = active ? '★ Favoride' : '☆ Favori';
          }
          if (active) {
            btn.classList.add('bg-purple-700/80', 'border-purple-300', 'text-white');
            btn.classList.remove('bg-black/75', 'bg-[#080f30]', 'text-purple-200', 'border-purple-400/35');
          } else {
            btn.classList.remove('bg-purple-700/80', 'border-purple-300', 'text-white');
            btn.classList.add('text-purple-200', 'border-purple-400/35');
            if (btn.getAttribute('data-fav-variant') === 'detail') {
              btn.classList.add('bg-[#080f30]');
            } else {
              btn.classList.add('bg-black/75');
            }
          }
        });
      }

      function toggleFavorite(objId) {
        if (typeof window.requireOmniAuth === 'function' && !window.requireOmniAuth('Favorilere eklemek için giriş yapmalısınız.')) {
          return;
        }
        const idx = favoriteIds.indexOf(objId);
        let added = false;
        if (idx === -1) {
          favoriteIds.push(objId);
          added = true;
        } else {
          favoriteIds.splice(idx, 1);
        }
        saveFavorites();
        syncFavoriteButtons();
        if (!favoritesModal.classList.contains('hidden')) {
          renderFavoritesModal();
        }
        if (typeof schedulePageTranslate === 'function' && typeof currentLang !== 'undefined' && currentLang !== 'tr') schedulePageTranslate(currentLang);
        trackEvent('favorite_toggle', { item_id: objId, action: added ? 'add' : 'remove' });
      }

      function renderFavoritesModal() {
        if (!favoritesListContainer) return;
        favoritesListContainer.innerHTML = '';
        if (clearFavoritesBtn) {
          clearFavoritesBtn.classList.toggle('hidden', favoriteIds.length === 0);
        }
        if (favoriteIds.length === 0) {
          favoritesListContainer.innerHTML =
            '<div class="p-8 rounded-xl bg-[#04081d] border border-purple-500/25 text-center space-y-2">' +
              '<p class="text-2xl">✨</p>' +
              '<p class="text-sm font-semibold text-white">Henüz favori gök cismi eklemediniz.</p>' +
              '<p class="text-xs text-slate-400">Kartların üzerindeki "☆ Favori" butonuna veya detay sayfalarındaki "☆ Favorilere Ekle" butonuna tıklayarak listenizi oluşturabilirsiniz.</p>' +
            '</div>';
          return;
        }
        favoriteIds.forEach(function (id) {
          const obj = CATALOG.find(function (c) { return c.id === id; });
          if (!obj) return;
          const row = document.createElement('div');
          row.className = 'p-3 rounded-xl bg-[#04081d] border border-purple-500/30 flex items-center gap-3.5 hover:border-purple-400/60 transition';

          const thumb = document.createElement('img');
          thumb.src = obj.img;
          thumb.loading = 'lazy';
          thumb.decoding = 'async';
          thumb.alt = obj.alt;
          thumb.setAttribute('referrerpolicy', 'no-referrer');
          thumb.className = 'w-16 h-16 rounded-lg object-cover shrink-0 bg-[#020410] border border-purple-500/25';

          const info = document.createElement('div');
          info.className = 'min-w-0 flex-1';
          info.innerHTML =
            '<span class="text-[11px] font-semibold text-purple-300">' + obj.badge + '</span>' +
            '<h3 class="text-sm font-bold text-white truncate">' + obj.nameEn + '</h3>' +
            '<p class="text-xs text-slate-400 truncate">' + obj.nameTr + '</p>';

          const btns = document.createElement('div');
          btns.className = 'flex items-center gap-2 shrink-0';

          const goBtn = document.createElement('button');
          goBtn.type = 'button';
          goBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-white purple-glow-btn cursor-pointer';
          goBtn.textContent = 'Aç →';
          goBtn.addEventListener('click', function () {
            closeModal(favoritesModal);
            navigateToObject(obj.id);
          });

          const rmBtn = document.createElement('button');
          rmBtn.type = 'button';
          rmBtn.className = 'px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#080f30] border border-rose-400/35 text-rose-200 hover:bg-rose-950/50 transition cursor-pointer';
          rmBtn.textContent = 'Kaldır';
          rmBtn.addEventListener('click', function () {
            toggleFavorite(obj.id);
          });

          btns.appendChild(goBtn);
          btns.appendChild(rmBtn);
          row.appendChild(thumb);
          row.appendChild(info);
          row.appendChild(btns);
          favoritesListContainer.appendChild(row);
        });
      }

      function openModal(modalEl) {
        if (!modalEl) return;
        modalEl.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }

      function closeModal(modalEl) {
        if (!modalEl) return;
        modalEl.classList.add('hidden');
        if (aboutModal.classList.contains('hidden') && favoritesModal.classList.contains('hidden')) {
          document.body.style.overflow = '';
        }
      }

      if (favoritesNavBtn) {
        favoritesNavBtn.addEventListener('click', function () {
          renderFavoritesModal();
          openModal(favoritesModal);
          trackEvent('open_favorites', { count: favoriteIds.length });
        });
      }
      if (closeFavoritesModalBtn) {
        closeFavoritesModalBtn.addEventListener('click', function () { closeModal(favoritesModal); });
      }
      if (clearFavoritesBtn) {
        clearFavoritesBtn.addEventListener('click', function () {
          favoriteIds = [];
          saveFavorites();
          syncFavoriteButtons();
          renderFavoritesModal();
        });
      }
      if (favoritesModal) {
        favoritesModal.addEventListener('click', function (e) {
          if (e.target === favoritesModal) closeModal(favoritesModal);
        });
      }

      function openAbout() {
        openModal(aboutModal);
        trackEvent('open_about');
      }
      // Hakkımda butonu alt kısımda ortalanmıştır (footerAboutBtn)
      if (footerAboutBtn) footerAboutBtn.addEventListener('click', openAbout);
      if (closeAboutModalBtn) {
        closeAboutModalBtn.addEventListener('click', function () { closeModal(aboutModal); });
      }
      if (aboutModal) {
        aboutModal.addEventListener('click', function (e) {
          if (e.target === aboutModal) closeModal(aboutModal);
        });
      }
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeModal(aboutModal);
          closeModal(favoritesModal);
        }
      });

      // 2. NASA Görsel Doğrulama, Canlı NASA API Çözümleyici & Özgün SVG Yedek Motoru
      const usedImageUrls = new Set(CATALOG.map(function (c) { return c.img; }));

      function buildCosmicSvg(objId, label) {
        const themes = {
          'betelgeuse': { c1: '#ff6b35', c2: '#7c2d12', ring: '#fb923c', type: 'star' },
          'the-sun': { c1: '#fde047', c2: '#ea580c', ring: '#facc15', type: 'star' },
          'v838-monocerotis': { c1: '#fb7185', c2: '#4c1d95', ring: '#f472b6', type: 'echo' },
          'sirius': { c1: '#bae6fd', c2: '#1e3a8a', ring: '#38bdf8', type: 'star' },
          'uy-scuti': { c1: '#ef4444', c2: '#450a0a', ring: '#f97316', type: 'star' },
          'proxima-centauri': { c1: '#f87171', c2: '#4c0519', ring: '#fb7185', type: 'star' },
          'polaris': { c1: '#fef08a', c2: '#312e81', ring: '#a5b4fc', type: 'binary' },
          'rigel': { c1: '#60a5fa', c2: '#172554', ring: '#93c5fd', type: 'star' },
          'solar-system': { c1: '#38bdf8', c2: '#1e1b4b', ring: '#eab308', type: 'system' },
          'saturnian-system': { c1: '#fcd34d', c2: '#78350f', ring: '#fde68a', type: 'saturn' },
          'trappist-1': { c1: '#f87171', c2: '#3b0764', ring: '#38bdf8', type: 'system' },
          'kepler-186': { c1: '#34d399', c2: '#0f172a', ring: '#60a5fa', type: 'system' },
          'alpha-centauri': { c1: '#fde047', c2: '#1e1b4b', ring: '#fb923c', type: 'binary' },
          'orion-nebula': { c1: '#f472b6', c2: '#4c1d95', ring: '#a855f7', type: 'nebula' },
          'crab-nebula': { c1: '#22d3ee', c2: '#312e81', ring: '#f43f5e', type: 'nebula' },
          'pillars-of-creation': { c1: '#a855f7', c2: '#1e1b4b', ring: '#38bdf8', type: 'pillars' },
          'carina-nebula': { c1: '#fb923c', c2: '#3b0764', ring: '#38bdf8', type: 'nebula' },
          'helix-nebula': { c1: '#38bdf8', c2: '#581c87', ring: '#f43f5e', type: 'echo' },
          'southern-ring-nebula': { c1: '#2dd4bf', c2: '#3b0764', ring: '#fb923c', type: 'echo' },
          'ring-nebula': { c1: '#60a5fa', c2: '#4c1d95', ring: '#f472b6', type: 'echo' },
          'horsehead-nebula': { c1: '#ef4444', c2: '#1e1b4b', ring: '#f472b6', type: 'pillars' },
          'milky-way': { c1: '#c084fc', c2: '#0f172a', ring: '#38bdf8', type: 'galaxy' },
          'andromeda': { c1: '#a855f7', c2: '#1e1b4b', ring: '#fde047', type: 'galaxy' },
          'whirlpool-galaxy': { c1: '#60a5fa', c2: '#312e81', ring: '#f472b6', type: 'galaxy' },
          'sombrero-galaxy': { c1: '#fde68a', c2: '#1e1b4b', ring: '#c084fc', type: 'saturn' },
          'triangulum-galaxy': { c1: '#38bdf8', c2: '#1e1b4b', ring: '#a855f7', type: 'galaxy' },
          'cartwheel-galaxy': { c1: '#f472b6', c2: '#3b0764', ring: '#38bdf8', type: 'echo' },
          'sagittarius-a': { c1: '#f97316', c2: '#3b0764', ring: '#fbbf24', type: 'blackhole' },
          'm87-star': { c1: '#fb923c', c2: '#1e1b4b', ring: '#60a5fa', type: 'jet' },
          'cygnus-x1': { c1: '#60a5fa', c2: '#1e1b4b', ring: '#c084fc', type: 'binary' },
          'gargantua': { c1: '#fde047', c2: '#4c1d95', ring: '#a855f7', type: 'blackhole' },
          'ton-618': { c1: '#c084fc', c2: '#1e1b4b', ring: '#38bdf8', type: 'jet' },
          'phoenix-a': { c1: '#f43f5e', c2: '#3b0764', ring: '#fb923c', type: 'blackhole' },
          'cmb': { c1: '#38bdf8', c2: '#3b0764', ring: '#fb923c', type: 'nebula' },
          'laniakea': { c1: '#a855f7', c2: '#0f172a', ring: '#38bdf8', type: 'galaxy' },
          'bootes-void': { c1: '#4c1d95', c2: '#020410', ring: '#7c3aed', type: 'echo' },
          'oort-cloud': { c1: '#bae6fd', c2: '#0f172a', ring: '#818cf8', type: 'system' },
          'big-bang-theory': { c1: '#fde047', c2: '#3b0764', ring: '#38bdf8', type: 'echo' },
          'general-relativity': { c1: '#a855f7', c2: '#0f172a', ring: '#60a5fa', type: 'galaxy' },
          'cosmic-inflation': { c1: '#38bdf8', c2: '#1e1b4b', ring: '#f472b6', type: 'echo' },
          'hawking-radiation': { c1: '#c084fc', c2: '#020410', ring: '#fde047', type: 'blackhole' },
          'dark-matter': { c1: '#818cf8', c2: '#030616', ring: '#a855f7', type: 'nebula' },
          'dark-energy': { c1: '#f43f5e', c2: '#1e1b4b', ring: '#c084fc', type: 'jet' },
          'wormholes-einstein-rosen': { c1: '#22d3ee', c2: '#3b0764', ring: '#a855f7', type: 'echo' },
          'gravitational-waves': { c1: '#60a5fa', c2: '#1e1b4b', ring: '#a855f7', type: 'binary' },
          'fermi-paradox': { c1: '#34d399', c2: '#0f172a', ring: '#38bdf8', type: 'system' },
          'interstellar-tesseract': { c1: '#fde047', c2: '#312e81', ring: '#a855f7', type: 'blackhole' },
          'the-martian': { c1: '#f97316', c2: '#431407', ring: '#fb923c', type: 'star' },
          'space-odyssey-2001': { c1: '#38bdf8', c2: '#0f172a', ring: '#e2e8f0', type: 'echo' },
          'contact-vega': { c1: '#818cf8', c2: '#1e1b4b', ring: '#22d3ee', type: 'echo' },
          'arrival-heptapod': { c1: '#34d399', c2: '#0f172a', ring: '#c084fc', type: 'echo' },
          'dune-arrakis': { c1: '#fbbf24', c2: '#451a03', ring: '#f97316', type: 'binary' }
        };
        const t = themes[objId] || { c1: '#a855f7', c2: '#0f172a', ring: '#38bdf8', type: 'nebula' };
        let shapes = '';
        if (t.type === 'star') {
          shapes = '<circle cx="300" cy="175" r="76" fill="url(#g)"/><circle cx="300" cy="175" r="102" fill="none" stroke="' + t.ring + '" stroke-opacity="0.35" stroke-width="4" stroke-dasharray="10 8"/>';
        } else if (t.type === 'echo') {
          shapes = '<circle cx="300" cy="175" r="95" fill="none" stroke="' + t.c1 + '" stroke-opacity="0.35" stroke-width="10"/><circle cx="300" cy="175" r="65" fill="none" stroke="' + t.ring + '" stroke-opacity="0.55" stroke-width="6"/><circle cx="300" cy="175" r="24" fill="url(#g)"/>';
        } else if (t.type === 'system') {
          shapes = '<circle cx="300" cy="175" r="24" fill="#fde047"/><ellipse cx="300" cy="175" rx="70" ry="26" fill="none" stroke="#94a3b8" stroke-opacity="0.5"/><ellipse cx="300" cy="175" rx="120" ry="44" fill="none" stroke="' + t.c1 + '" stroke-opacity="0.5"/><ellipse cx="300" cy="175" rx="180" ry="66" fill="none" stroke="' + t.ring + '" stroke-opacity="0.45"/><circle cx="370" cy="175" r="6" fill="#38bdf8"/><circle cx="420" cy="160" r="9" fill="#fb923c"/><circle cx="150" cy="205" r="8" fill="#60a5fa"/>';
        } else if (t.type === 'saturn') {
          shapes = '<ellipse cx="300" cy="175" rx="155" ry="38" transform="rotate(-14 300 175)" fill="none" stroke="' + t.ring + '" stroke-width="14" stroke-opacity="0.65"/><circle cx="300" cy="175" r="54" fill="url(#g)"/><ellipse cx="300" cy="175" rx="155" ry="38" transform="rotate(-14 300 175)" fill="none" stroke="#fef3c7" stroke-width="3" stroke-opacity="0.8"/>';
        } else if (t.type === 'galaxy') {
          shapes = '<ellipse cx="300" cy="175" rx="165" ry="52" transform="rotate(-18 300 175)" fill="none" stroke="' + t.c1 + '" stroke-width="10" stroke-opacity="0.45"/><ellipse cx="300" cy="175" rx="120" ry="38" transform="rotate(-18 300 175)" fill="none" stroke="' + t.ring + '" stroke-width="6" stroke-opacity="0.65"/><circle cx="300" cy="175" r="26" fill="#fef08a" opacity="0.9"/>';
        } else if (t.type === 'pillars') {
          shapes = '<rect x="170" y="105" width="38" height="175" rx="18" fill="url(#g)" opacity="0.85"/><rect x="275" y="75" width="46" height="205" rx="22" fill="url(#g)" opacity="0.9"/><rect x="385" y="125" width="34" height="155" rx="16" fill="url(#g)" opacity="0.8"/>';
        } else if (t.type === 'blackhole') {
          shapes = '<ellipse cx="300" cy="175" rx="145" ry="34" fill="none" stroke="' + t.c1 + '" stroke-width="12" stroke-opacity="0.75"/><circle cx="300" cy="175" r="52" fill="#02030a" stroke="' + t.ring + '" stroke-width="4"/><ellipse cx="300" cy="175" rx="84" ry="84" fill="none" stroke="' + t.c1 + '" stroke-width="4" stroke-opacity="0.45"/>';
        } else if (t.type === 'jet') {
          shapes = '<line x1="120" y1="290" x2="480" y2="60" stroke="' + t.ring + '" stroke-width="12" stroke-opacity="0.7" stroke-linecap="round"/><circle cx="300" cy="175" r="58" fill="none" stroke="' + t.c1 + '" stroke-width="14" stroke-opacity="0.85"/><circle cx="300" cy="175" r="36" fill="#02030a"/>';
        } else if (t.type === 'binary') {
          shapes = '<circle cx="205" cy="175" r="44" fill="' + t.c1 + '"/><path d="M245 160 Q310 140 365 175 Q310 210 245 190 Z" fill="' + t.ring + '" opacity="0.65"/><circle cx="395" cy="175" r="28" fill="#02030a" stroke="' + t.ring + '" stroke-width="5"/>';
        } else {
          shapes = '<ellipse cx="280" cy="170" rx="135" ry="70" transform="rotate(-18 280 170)" fill="url(#g)" opacity="0.72"/><ellipse cx="330" cy="185" rx="100" ry="50" transform="rotate(24 330 185)" fill="' + t.ring + '" opacity="0.35"/>';
        }
        const safeLabel = (label || '').replace(/[<>&"]/g, '');
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 350">'
          + '<defs><radialGradient id="bg" cx="50%" cy="50%" r="70%"><stop offset="0%" stop-color="' + t.c2 + '"/><stop offset="100%" stop-color="#030616"/></radialGradient>'
          + '<radialGradient id="g" cx="40%" cy="40%" r="65%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="45%" stop-color="' + t.c1 + '"/><stop offset="100%" stop-color="' + t.c2 + '"/></radialGradient></defs>'
          + '<rect width="600" height="350" fill="url(#bg)"/>'
          + '<circle cx="80" cy="55" r="1.5" fill="#fff" opacity="0.8"/><circle cx="150" cy="90" r="1" fill="#fff" opacity="0.6"/><circle cx="490" cy="65" r="2" fill="#e9d5ff" opacity="0.8"/><circle cx="530" cy="240" r="1.5" fill="#fff" opacity="0.7"/><circle cx="110" cy="275" r="1.5" fill="#c4b5fd" opacity="0.7"/>'
          + shapes
          + '<text x="300" y="328" text-anchor="middle" fill="#e9d5ff" font-family="Inter, sans-serif" font-size="14" font-weight="600" opacity="0.85">' + safeLabel + ' • Omniversus Görünümü</text>'
          + '</svg>';
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      }

      async function resolveNasaImage(img, obj) {
        if (!img || img.dataset.resolving === 'done') return;
        img.dataset.resolving = 'done';
        try {
          const resp = await fetch('https://images-api.nasa.gov/search?q=' + encodeURIComponent(obj.nasaQuery) + '&media_type=image&page_size=10');
          if (resp.ok) {
            const data = await resp.json();
            const items = (data && data.collection && data.collection.items) ? data.collection.items : [];
            for (let i = 0; i < items.length; i++) {
              const links = items[i].links || [];
              const thumb = links.find(function (l) { return l.render === 'image' && l.href; });
              if (thumb && !usedImageUrls.has(thumb.href)) {
                usedImageUrls.add(thumb.href);
                obj.img = thumb.href;
                img.src = thumb.href;
                return;
              }
            }
          }
        } catch (err) {}
        img.src = buildCosmicSvg(obj.id, obj.nameEn);
      }

      function attachImageResilience(img, obj) {
        img.addEventListener('error', function () {
          if (img.src.startsWith('data:image/svg+xml')) return;
          resolveNasaImage(img, obj);
        });
      }

      // 2B. Uzayda Bugün / Günlük Rastgele NASA Gök Cismi Modülü
      const RANDOM_NASA_TOPICS = [
        'nebula hubble', 'james webb galaxy', 'black hole', 'supernova remnant',
        'saturn rings cassini', 'jupiter juno', 'mars perseverance', 'pillars of creation',
        'andromeda galaxy', 'carina nebula', 'aurora earth iss', 'solar flare sdo',
        'crab nebula', 'milky way night', 'spiral galaxy', 'exoplanet illustration',
        'ring nebula', 'whirlpool galaxy', 'comets', 'pulsar chandra'
      ];
      const dailyNasaImg = document.getElementById('dailyNasaImg');
      const dailyNasaLoading = document.getElementById('dailyNasaLoading');
      const dailyNasaSourceBadge = document.getElementById('dailyNasaSourceBadge');
      const dailyNasaDate = document.getElementById('dailyNasaDate');
      const dailyNasaId = document.getElementById('dailyNasaId');
      const dailyNasaTitle = document.getElementById('dailyNasaTitle');
      const dailyNasaDesc = document.getElementById('dailyNasaDesc');
      const dailyNasaLink = document.getElementById('dailyNasaLink');
      const dailyNasaStatus = document.getElementById('dailyNasaStatus');
      const randomNasaBtn = document.getElementById('randomNasaBtn');
      const apodTodayBtn = document.getElementById('apodTodayBtn');
      let lastDailyImageUrl = dailyNasaImg ? dailyNasaImg.src : '';

      function setDailyLoading(isLoading) {
        if (dailyNasaLoading) dailyNasaLoading.classList.toggle('hidden', !isLoading);
        if (randomNasaBtn) randomNasaBtn.disabled = isLoading;
        if (apodTodayBtn) apodTodayBtn.disabled = isLoading;
      }

      function applyDailyPhotoCard(payload) {
        if (!dailyNasaImg) return;
        lastDailyImageUrl = payload.img;
        dailyNasaImg.src = payload.img;
        dailyNasaImg.alt = payload.title || 'NASA Uzay Fotoğrafı';
        if (dailyNasaTitle) dailyNasaTitle.textContent = payload.title || 'NASA Uzay Keşfi';
        if (dailyNasaDesc) dailyNasaDesc.textContent = payload.desc || 'NASA uzay arşivinden alınan resmi gözlem görüntüsü.';
        if (dailyNasaDate) dailyNasaDate.textContent = 'Tarih: ' + (payload.date || 'Bilinmiyor');
        if (dailyNasaId) dailyNasaId.textContent = 'NASA ID: ' + (payload.nasaId || 'APOD');
        if (dailyNasaSourceBadge) dailyNasaSourceBadge.textContent = payload.source || 'NASA Image Library';
        if (dailyNasaLink) dailyNasaLink.href = payload.url || 'https://images.nasa.gov/';
        if (dailyNasaStatus) dailyNasaStatus.textContent = payload.status || 'NASA arşivinden canlı olarak yüklendi.';
        if (typeof schedulePageTranslate === 'function' && typeof currentLang !== 'undefined' && currentLang !== 'tr') schedulePageTranslate(currentLang);
      }

      async function fetchRandomNasaPhoto() {
        setDailyLoading(true);
        try {
          const topic = RANDOM_NASA_TOPICS[Math.floor(Math.random() * RANDOM_NASA_TOPICS.length)];
          const page = Math.floor(Math.random() * 3) + 1;
          const resp = await fetch('https://images-api.nasa.gov/search?q=' + encodeURIComponent(topic) + '&media_type=image&page_size=25&page=' + page);
          if (!resp.ok) throw new Error('API Error');
          const data = await resp.json();
          let items = (data && data.collection && data.collection.items) ? data.collection.items : [];
          if (items.length === 0) {
            const fallbackResp = await fetch('https://images-api.nasa.gov/search?q=' + encodeURIComponent(topic) + '&media_type=image&page_size=25&page=1');
            const fallbackData = await fallbackResp.json();
            items = (fallbackData && fallbackData.collection && fallbackData.collection.items) ? fallbackData.collection.items : [];
          }
          const valid = items.filter(function (it) {
            const l = (it.links || []).find(function (x) { return x.render === 'image' && x.href; });
            return l && l.href !== lastDailyImageUrl;
          });
          if (valid.length > 0) {
            const pick = valid[Math.floor(Math.random() * valid.length)];
            const meta = (pick.data && pick.data[0]) ? pick.data[0] : {};
            const imgLink = (pick.links || []).find(function (x) { return x.render === 'image' && x.href; });
            const rawDate = meta.date_created ? meta.date_created.slice(0, 10) : 'NASA Arşivi';
            const rawDesc = (meta.description || meta.title || '').replace(/<[^>]*>/g, '');
            const shortDesc = rawDesc.length > 320 ? rawDesc.slice(0, 317) + '...' : rawDesc;
            applyDailyPhotoCard({
              img: imgLink.href,
              title: meta.title || 'NASA Uzay Fotoğrafı',
              desc: shortDesc,
              date: rawDate,
              nasaId: meta.nasa_id || 'NASA',
              source: 'NASA Image Library • ' + topic,
              url: 'https://images.nasa.gov/details/' + encodeURIComponent(meta.nasa_id || ''),
              status: 'NASA arşivinden rastgele seçildi.'
            });
            trackEvent('random_nasa_photo', { mode: 'random', topic: topic, nasa_id: meta.nasa_id || '' });
            setDailyLoading(false);
            return;
          }
        } catch (err) {}

        // Ağ veya API limiti durumunda katalogdaki doğrulanmış NASA görsellerinden rastgele seç
        const pool = CATALOG.filter(function (c) { return c.img !== lastDailyImageUrl; });
        const fallback = pool[Math.floor(Math.random() * pool.length)] || CATALOG[0];
        applyDailyPhotoCard({
          img: fallback.img,
          title: fallback.nameEn + ' (' + fallback.nameTr + ')',
          desc: fallback.summary,
          date: fallback.year,
          nasaId: fallback.id,
          source: 'Omniversus NASA Seçkisi',
          url: fallback.nasaUrl,
          status: 'Yerel doğrulanmış NASA seçkisinden gösteriliyor.'
        });
        setDailyLoading(false);
      }

      async function fetchApodPhoto() {
        setDailyLoading(true);
        try {
          const resp = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
          if (resp.ok) {
            const d = await resp.json();
            if (d && d.media_type === 'image' && d.url) {
              applyDailyPhotoCard({
                img: d.url,
                title: d.title || 'Günün Astronomi Fotoğrafı (APOD)',
                desc: (d.explanation || '').slice(0, 340) + ((d.explanation || '').length > 340 ? '...' : ''),
                date: d.date || 'Bugün',
                nasaId: 'NASA APOD',
                source: 'NASA APOD (Günün Fotoğrafı)',
                url: 'https://apod.nasa.gov/apod/astropix.html',
                status: 'NASA Astronomy Picture of the Day verisi yüklendi.'
              });
              trackEvent('random_nasa_photo', { mode: 'apod', date: d.date || '' });
              setDailyLoading(false);
              return;
            }
          }
        } catch (err) {}
        await fetchRandomNasaPhoto();
      }

      if (dailyNasaImg) {
        dailyNasaImg.addEventListener('error', function () {
          if (dailyNasaImg.src.startsWith('data:image/svg+xml')) return;
          const fallbackObj = CATALOG.find(function (c) { return c.id === 'carina-nebula'; }) || CATALOG[0];
          dailyNasaImg.src = buildCosmicSvg(fallbackObj.id, dailyNasaTitle ? dailyNasaTitle.textContent : 'NASA Keşfi');
        });
      }
      if (randomNasaBtn) randomNasaBtn.addEventListener('click', fetchRandomNasaPhoto);
      if (apodTodayBtn) apodTodayBtn.addEventListener('click', fetchApodPhoto);

      // 2C. Karşılaştırmalı Ölçek Modülü (Güneş, Sagittarius A*, Betelgeuse, UY Scuti, M87*, TON 618)
      const SCALE_OBJECTS = [
        {
          id: 'the-sun',
          name: 'Güneş',
          subtitle: 'G2V Ana Kol Yıldızı',
          radiusSolar: 1,
          radiusLabel: '1 R☉ (~696.340 km)',
          massSolar: 1,
          massLabel: '1 M☉',
          color: 'radial-gradient(circle at 35% 35%, #fef9c3, #facc15 55%, #ea580c 100%)',
          glow: 'rgba(250, 204, 21, 0.55)',
          isBlackHole: false,
          note: 'Referans ölçeğimiz: 1 Güneş yarıçapı ve 1 Güneş kütlesi.'
        },
        {
          id: 'sagittarius-a',
          name: 'Sagittarius A*',
          subtitle: 'Süper Kütleli Kara Delik',
          radiusSolar: 18.2,
          radiusLabel: '~18,2 R☉ (Olay Ufku ~12,7M km)',
          massSolar: 4300000,
          massLabel: '~4,3 Milyon M☉',
          color: '#02030a',
          glow: 'rgba(249, 115, 22, 0.7)',
          isBlackHole: true,
          note: 'Yarıçapı Güneşin ~18 katı olmasına rağmen 4,3 milyon Güneş kütlesi taşır.'
        },
        {
          id: 'betelgeuse',
          name: 'Betelgeuse',
          subtitle: 'Kırmızı Süperdev',
          radiusSolar: 764,
          radiusLabel: '~764 R☉ (~3,5 AU)',
          massSolar: 18,
          massLabel: '~18 M☉',
          color: 'radial-gradient(circle at 35% 35%, #fed7aa, #fb923c 50%, #9a3412 100%)',
          glow: 'rgba(251, 146, 60, 0.6)',
          isBlackHole: false,
          note: 'Güneş Merkezine konsa Mars yörüngesini aşan dev kırmızı süperdev.'
        },
        {
          id: 'uy-scuti',
          name: 'UY Scuti',
          subtitle: 'Kırmızı Hiperdev',
          radiusSolar: 1708,
          radiusLabel: '~1.708 R☉ (~7,9 AU)',
          massSolar: 8.5,
          massLabel: '~8,5 M☉',
          color: 'radial-gradient(circle at 35% 35%, #fecaca, #ef4444 55%, #7f1d1d 100%)',
          glow: 'rgba(239, 68, 68, 0.6)',
          isBlackHole: false,
          note: 'Hacmi devasa (~5 milyar Güneş sığar) ancak yoğunluğu düşük olduğu için kütlesi ~8,5 M☉.'
        },
        {
          id: 'm87-star',
          name: 'Messier 87*',
          subtitle: 'Süper Kütleli Kara Delik',
          radiusSolar: 27600,
          radiusLabel: '~27.600 R☉ (~128 AU)',
          massSolar: 6500000000,
          massLabel: '~6,5 Milyar M☉',
          color: '#02030a',
          glow: 'rgba(251, 146, 60, 0.78)',
          isBlackHole: true,
          note: 'Gölgesi doğrudan görüntülenen ilk kara delik; olay ufku Plüton yörüngesinin ~3 katı.'
        },
        {
          id: 'ton-618',
          name: 'TON 618',
          subtitle: 'Aşırı Kütleli Kuasar',
          radiusSolar: 280000,
          radiusLabel: '~280.000 R☉ (~1.300 AU)',
          massSolar: 66000000000,
          massLabel: '~66 Milyar M☉',
          color: '#02030a',
          glow: 'rgba(168, 85, 247, 0.85)',
          isBlackHole: true,
          note: 'Olay ufku Güneş Sistemimizin ~40 katı genişliğe ulaşan bilinen en büyük kara deliklerden biri.'
        }
      ];

      let activeScaleMetric = 'radius';
      const scaleMetricRadiusBtn = document.getElementById('scaleMetricRadiusBtn');
      const scaleMetricMassBtn = document.getElementById('scaleMetricMassBtn');
      const scaleVisualStage = document.getElementById('scaleVisualStage');
      const scaleVisualNote = document.getElementById('scaleVisualNote');
      const scaleCompareA = document.getElementById('scaleCompareA');
      const scaleCompareB = document.getElementById('scaleCompareB');
      const scaleLinearPairStage = document.getElementById('scaleLinearPairStage');

      function formatMultiplier(val) {
        if (val >= 1e9) return (val / 1e9).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' Milyar×';
        if (val >= 1e6) return (val / 1e6).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' Milyon×';
        if (val >= 1000) return Math.round(val).toLocaleString('tr-TR') + '×';
        if (val >= 10) return val.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + '×';
        return val.toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + '×';
      }

      function renderScaleVisualStage() {
        if (!scaleVisualStage) return;
        scaleVisualStage.innerHTML = '';
        const isRadius = activeScaleMetric === 'radius';
        const sorted = SCALE_OBJECTS.slice().sort(function (a, b) {
          return isRadius ? a.radiusSolar - b.radiusSolar : a.massSolar - b.massSolar;
        });
        const maxVal = isRadius ? 280000 : 66000000000;
        const maxLog = Math.log10(maxVal + 1);

        if (scaleVisualNote) {
          scaleVisualNote.textContent = isRadius
            ? "Yarıçap modunda küreler yan yana görselleştirilir; Güneş'ten TON 618'e kadar 280.000 katlık farkı sığdırmak için logaritmik görsel ölçek ve altında gerçek R☉ oranları gösterilir."
            : "Kütle modunda küreler Güneş kütlesine (M☉) göre kıyaslanır; UY Scuti devasa boyutuna rağmen yalnızca ~8,5 M☉ kütleye sahipken TON 618 66 Milyar M☉ taşır.";
        }

        sorted.forEach(function (item) {
          const val = isRadius ? item.radiusSolar : item.massSolar;
          const ratio = Math.log10(val + 1) / maxLog;
          const px = Math.round(16 + ratio * 102);

          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'p-3.5 rounded-xl bg-[#060c26] border border-purple-500/30 hover:border-purple-400 transition flex flex-col items-center text-center gap-2.5 cursor-pointer group';
          card.title = item.note + ' (Detay için tıklayın)';

          const stageBox = document.createElement('div');
          stageBox.className = 'h-32 w-full flex items-center justify-center relative';

          const orb = document.createElement('div');
          orb.style.width = px + 'px';
          orb.style.height = px + 'px';
          orb.style.borderRadius = '9999px';
          orb.style.background = item.color;
          orb.style.boxShadow = item.isBlackHole
            ? '0 0 ' + Math.max(12, Math.round(px * 0.25)) + 'px ' + item.glow + ', inset 0 0 8px rgba(255,255,255,0.2)'
            : '0 0 ' + Math.max(10, Math.round(px * 0.28)) + 'px ' + item.glow;
          if (item.isBlackHole) {
            orb.style.border = '2px solid ' + item.glow;
          }
          orb.className = 'transition-transform duration-300 group-hover:scale-105 shrink-0';
          stageBox.appendChild(orb);

          const info = document.createElement('div');
          info.className = 'w-full space-y-1';
          info.innerHTML =
            '<p class="text-xs font-bold text-white truncate">' + item.name + '</p>' +
            '<p class="text-[10px] text-slate-400 truncate">' + item.subtitle + '</p>' +
            '<span class="inline-block px-2 py-0.5 rounded-full bg-purple-950/90 border border-purple-400/40 text-[11px] font-bold text-purple-200">' + formatMultiplier(val) + '</span>' +
            '<p class="text-[10px] text-slate-300 pt-0.5">' + (isRadius ? item.radiusLabel : item.massLabel) + '</p>';

          card.appendChild(stageBox);
          card.appendChild(info);
          card.addEventListener('click', function () {
            navigateToObject(item.id);
          });
          scaleVisualStage.appendChild(card);
        });
      }

      function renderLinearPairComparison() {
        if (!scaleLinearPairStage || !scaleCompareA || !scaleCompareB) return;
        const a = SCALE_OBJECTS.find(function (o) { return o.id === scaleCompareA.value; }) || SCALE_OBJECTS[2];
        const b = SCALE_OBJECTS.find(function (o) { return o.id === scaleCompareB.value; }) || SCALE_OBJECTS[3];
        const isRadius = activeScaleMetric === 'radius';
        const valA = isRadius ? a.radiusSolar : a.massSolar;
        const valB = isRadius ? b.radiusSolar : b.massSolar;
        const maxVal = Math.max(valA, valB);
        const pxA = Math.max(4, Math.round((valA / maxVal) * 116));
        const pxB = Math.max(4, Math.round((valB / maxVal) * 116));
        const bigger = valA >= valB ? a : b;
        const smaller = valA >= valB ? b : a;
        const linearRatio = Math.max(valA, valB) / Math.min(valA, valB);

        const buildPairOrb = function (item, px, val) {
          return '<div class="md:col-span-4 flex flex-col items-center text-center p-4 rounded-xl bg-[#030616] border border-purple-500/25 gap-2">' +
            '<div class="h-32 flex items-center justify-center">' +
              '<div style="width:' + px + 'px;height:' + px + 'px;border-radius:9999px;background:' + item.color + ';box-shadow:0 0 18px ' + item.glow + ';' + (item.isBlackHole ? 'border:2px solid ' + item.glow + ';' : '') + '"></div>' +
            '</div>' +
            '<p class="text-sm font-bold text-white">' + item.name + '</p>' +
            '<p class="text-xs text-purple-300 font-semibold">' + (isRadius ? item.radiusLabel : item.massLabel) + '</p>' +
            '<p class="text-[11px] text-slate-400">Görsel Çap: ' + px + ' px (' + formatMultiplier(val) + ')</p>' +
          '</div>';
        };

        const ratioText = linearRatio >= 1000
          ? Math.round(linearRatio).toLocaleString('tr-TR')
          : linearRatio.toLocaleString('tr-TR', { maximumFractionDigits: 2 });

        let extraFact = bigger.note;
        if (isRadius && linearRatio > 1.05 && linearRatio < 1000000) {
          const volRatio = Math.pow(linearRatio, 3);
          const volFormatted = volRatio >= 1e9
            ? (volRatio / 1e9).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' Milyar'
            : (volRatio >= 1e6
              ? (volRatio / 1e6).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' Milyon'
              : Math.round(volRatio).toLocaleString('tr-TR'));
          extraFact = bigger.name + ' hacminin içine yaklaşık <strong>' + volFormatted + ' adet ' + smaller.name + '</strong> sığabilir.';
        }

        scaleLinearPairStage.innerHTML =
          buildPairOrb(a, pxA, valA) +
          '<div class="md:col-span-4 text-center space-y-2 px-2">' +
            '<span class="inline-block px-3 py-1 rounded-full bg-purple-950/80 border border-purple-400/40 text-xs font-bold text-purple-200">1:1 Doğrusal Oran</span>' +
            '<p class="text-lg sm:text-xl font-extrabold text-white">' + bigger.name + ', ' + smaller.name + ' cisminin <span class="text-purple-300">' + ratioText + ' katı</span></p>' +
            '<p class="text-xs text-slate-300 leading-relaxed">' + extraFact + '</p>' +
          '</div>' +
          buildPairOrb(b, pxB, valB);
      }

      function initScaleModule() {
        if (!scaleCompareA || !scaleCompareB) return;
        scaleCompareA.innerHTML = '';
        scaleCompareB.innerHTML = '';
        SCALE_OBJECTS.forEach(function (obj) {
          const optA = document.createElement('option');
          optA.value = obj.id;
          optA.textContent = obj.name;
          scaleCompareA.appendChild(optA);

          const optB = document.createElement('option');
          optB.value = obj.id;
          optB.textContent = obj.name;
          scaleCompareB.appendChild(optB);
        });
        scaleCompareA.value = 'betelgeuse';
        scaleCompareB.value = 'uy-scuti';

        function setMetric(metric) {
          activeScaleMetric = metric;
          const isRad = metric === 'radius';
          if (scaleMetricRadiusBtn && scaleMetricMassBtn) {
            if (isRad) {
              scaleMetricRadiusBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-semibold text-white purple-glow-btn cursor-pointer';
              scaleMetricMassBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white transition cursor-pointer';
            } else {
              scaleMetricMassBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-semibold text-white purple-glow-btn cursor-pointer';
              scaleMetricRadiusBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white transition cursor-pointer';
            }
          }
          renderScaleVisualStage();
          renderLinearPairComparison();
          trackEvent('scale_compare_change', { metric: metric });
        }

        if (scaleMetricRadiusBtn) scaleMetricRadiusBtn.addEventListener('click', function () { setMetric('radius'); });
        if (scaleMetricMassBtn) scaleMetricMassBtn.addEventListener('click', function () { setMetric('mass'); });
        scaleCompareA.addEventListener('change', renderLinearPairComparison);
        scaleCompareB.addEventListener('change', renderLinearPairComparison);

        renderScaleVisualStage();
        renderLinearPairComparison();
      }

      // 3. Filtre Çubuğu & Katalog Oluşturma
      let activeFilter = 'overview';
      const universeArticleSection = document.getElementById('universeArticleSection');
      const categoryDirectoryGrid = document.getElementById('categoryDirectoryGrid');

      function setActiveFilter(filterId) {
        activeFilter = filterId;
        filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
          const isMatch = b.getAttribute('data-filter') === activeFilter;
          if (isMatch) {
            b.classList.add('purple-glow-btn', 'text-white');
            b.classList.remove('bg-[#060c28]', 'border', 'border-purple-500/30', 'text-slate-300');
          } else {
            b.classList.remove('purple-glow-btn', 'text-white');
            b.classList.add('bg-[#060c28]', 'border', 'border-purple-500/30', 'text-slate-300');
          }
        });
        applyFilters();
      }

      function buildFormationPanelHtml(cat) {
        if (!cat || !cat.formation) return '';
        const f = cat.formation;
        const stepsHtml = (f.steps || []).map(function (st) {
          return '<div class="p-3.5 rounded-xl bg-[#04081d]/90 border border-purple-500/25">' +
            '<span class="text-[11px] font-bold text-purple-400 uppercase tracking-wider">Adım ' + st.step + '</span>' +
            '<h4 class="text-xs sm:text-sm font-bold text-white mt-0.5">' + st.label + '</h4>' +
            '<p class="text-xs text-slate-300 leading-relaxed mt-1">' + st.detail + '</p>' +
          '</div>';
        }).join('');
        const extraHtml = f.extra
          ? '<div class="mt-4 p-4 rounded-xl bg-purple-950/45 border border-purple-400/40">' +
              '<h4 class="text-sm font-bold text-purple-200 mb-1">' + f.extra.title + '</h4>' +
              '<p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + f.extra.text + '</p>' +
            '</div>'
          : '';
        return '<div class="cosmos-panel rounded-2xl p-5 sm:p-6 mb-7">' +
          '<div class="flex flex-wrap items-center gap-2 mb-2">' +
            '<span class="px-2.5 py-0.5 rounded-full bg-purple-950/80 border border-purple-400/40 text-purple-200 text-[11px] font-semibold uppercase tracking-wider">' + (CAT_ICONS[cat.id] || '✦') + ' Oluşum &amp; Bilgi Rehberi</span>' +
          '</div>' +
          '<h3 class="text-lg sm:text-xl font-bold text-white mb-2">' + f.title + '</h3>' +
          '<p class="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">' + f.intro + '</p>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">' + stepsHtml + '</div>' +
          extraHtml +
        '</div>';
      }

      function renderCategoryDirectory() {
        if (!categoryDirectoryGrid) return;
        categoryDirectoryGrid.innerHTML = '';
        CATEGORIES.forEach(function (cat) {
          const isComp = cat.id === 'comparison';
          const count = CATALOG.filter(function (item) { return item.category === cat.id; }).length;
          const badgeText = isComp ? 'İnteraktif Modül' : (count + ' Başlık');
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'cosmos-card rounded-2xl p-5 text-left flex flex-col gap-2 cursor-pointer';
          card.innerHTML =
            '<div class="flex items-center justify-between w-full">' +
              '<span class="text-2xl">' + (CAT_ICONS[cat.id] || '✦') + '</span>' +
              '<span class="px-2.5 py-0.5 rounded-full bg-purple-950/80 border border-purple-400/35 text-xs text-purple-200 font-semibold">' + badgeText + '</span>' +
            '</div>' +
            '<h3 class="text-lg font-bold text-white mt-1">' + cat.titleEn + ' <span class="text-purple-300 font-medium text-sm">(' + cat.titleTr + ')</span></h3>' +
            '<p class="text-xs text-slate-300 leading-relaxed flex-1">' + cat.desc + '</p>' +
            '<span class="text-xs font-semibold text-purple-300 mt-2">Kategoriyi Aç →</span>';
          card.addEventListener('click', function () {
            setActiveFilter(cat.id);
            trackEvent('select_category', { category: cat.id });
            const sec = isComp ? scaleModuleSection : document.getElementById(cat.id);
            if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          });
          categoryDirectoryGrid.appendChild(card);
        });
      }

      function renderFilterBar() {
        filterBar.innerHTML = '';
        const overviewBtn = document.createElement('button');
        overviewBtn.type = 'button';
        overviewBtn.className = 'filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white purple-glow-btn cursor-pointer';
        overviewBtn.setAttribute('data-filter', 'overview');
        overviewBtn.textContent = '📖 Evren Makalesi';
        filterBar.appendChild(overviewBtn);

        const allBtn = document.createElement('button');
        allBtn.type = 'button';
        allBtn.className = 'filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#060c28] border border-purple-500/30 text-slate-300 hover:text-white hover:border-purple-400 transition cursor-pointer';
        allBtn.setAttribute('data-filter', 'all');
        allBtn.textContent = 'Tümü (' + CATALOG.length + ')';
        filterBar.appendChild(allBtn);

        CATEGORIES.forEach(function (cat) {
          const isComp = cat.id === 'comparison';
          const count = CATALOG.filter(function (item) { return item.category === cat.id; }).length;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#060c28] border border-purple-500/30 text-slate-300 hover:text-white hover:border-purple-400 transition cursor-pointer';
          btn.setAttribute('data-filter', cat.id);
          btn.textContent = isComp
            ? (CAT_ICONS[cat.id] || '⚖️') + ' ' + cat.titleTr
            : (CAT_ICONS[cat.id] || '✦') + ' ' + cat.titleEn + ' (' + count + ')';
          filterBar.appendChild(btn);
        });

        filterBar.querySelectorAll('.filter-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const f = btn.getAttribute('data-filter');
            setActiveFilter(f);
            trackEvent('select_category', { category: f });
          });
        });
      }

      function renderCatalog() {
        catalogSections.innerHTML = '';
        if (comparisonIntroContainer) {
          const compCat = CATEGORIES.find(function (c) { return c.id === 'comparison'; });
          if (compCat) {
            comparisonIntroContainer.innerHTML =
              '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 pb-3 border-b border-purple-500/30">' +
                '<div>' +
                  '<span class="text-xs font-bold uppercase tracking-widest text-purple-400">Kategori ' + compCat.num + ' • ' + compCat.tag + '</span>' +
                  '<h2 class="text-2xl sm:text-3xl font-bold text-white mt-1">' + compCat.titleEn + ' <span class="text-purple-300 font-medium text-xl">(' + compCat.titleTr + ')</span></h2>' +
                '</div>' +
                '<p class="text-sm text-slate-400 max-w-md">' + compCat.desc + '</p>' +
              '</div>' +
              buildFormationPanelHtml(compCat);
          }
        }
        CATEGORIES.forEach(function (cat) {
          if (cat.id === 'comparison') return;
          const items = CATALOG.filter(function (item) { return item.category === cat.id; });
          const sec = document.createElement('section');
          sec.id = cat.id;
          sec.setAttribute('data-category-section', cat.id);
          sec.className = 'mb-16 scroll-mt-20';

          const header = document.createElement('div');
          header.className = 'flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 pb-3 border-b border-purple-500/30';
          header.innerHTML =
            '<div>' +
              '<span class="text-xs font-bold uppercase tracking-widest text-purple-400">Kategori ' + cat.num + ' • ' + cat.tag + '</span>' +
              '<h2 class="text-2xl sm:text-3xl font-bold text-white mt-1">' + cat.titleEn + ' <span class="text-purple-300 font-medium text-xl">(' + cat.titleTr + ')</span></h2>' +
            '</div>' +
            '<p class="text-sm text-slate-400 max-w-md">' + cat.desc + '</p>';
          sec.appendChild(header);

          if (cat.formation) {
            const formationWrap = document.createElement('div');
            formationWrap.setAttribute('data-formation-box', cat.id);
            formationWrap.innerHTML = buildFormationPanelHtml(cat);
            sec.appendChild(formationWrap);
          }

          const grid = document.createElement('div');
          grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

          items.forEach(function (obj) {
            const card = document.createElement('article');
            const isGargantua = obj.id === 'gargantua' || obj.id === 'interstellar-tesseract';
            card.className = 'cosmos-card rounded-2xl overflow-hidden flex flex-col cursor-pointer' + (isGargantua ? ' border-purple-400/65' : '');
            card.setAttribute('data-category', obj.category);
            card.setAttribute('data-keywords', (obj.nameEn + ' ' + obj.nameTr + ' ' + obj.discoverer + ' ' + obj.summary + ' ' + obj.theories.map(function (t) { return t.title; }).join(' ')).toLowerCase());

            const fig = document.createElement('figure');
            fig.className = 'relative aspect-[16/10] w-full bg-[#020410] overflow-hidden shrink-0';
            const img = document.createElement('img');
            img.src = obj.img;
            img.alt = obj.alt;
            img.setAttribute('loading', 'lazy');
            img.setAttribute('referrerpolicy', 'no-referrer');
            img.setAttribute('decoding', 'async');
            img.className = 'w-full h-full object-cover transition duration-300 hover:scale-105';
            attachImageResilience(img, obj);

            const favBtn = document.createElement('button');
            favBtn.type = 'button';
            favBtn.setAttribute('data-fav-btn', obj.id);
            favBtn.setAttribute('data-fav-variant', 'card');
            favBtn.className = 'absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-sm transition cursor-pointer';
            favBtn.addEventListener('click', function (e) {
              e.stopPropagation();
              toggleFavorite(obj.id);
            });

            const cap = document.createElement('figcaption');
            cap.className = 'absolute bottom-2 right-2 max-w-[calc(100%-1.25rem)] truncate px-2.5 py-0.5 rounded-md bg-black/80 text-[11px] text-purple-200 border border-purple-400/30';
            cap.textContent = obj.badge;

            fig.appendChild(img);
            fig.appendChild(favBtn);
            fig.appendChild(cap);
            card.appendChild(fig);

            const body = document.createElement('div');
            body.className = 'p-5 flex-1 flex flex-col gap-3';

            const titleWrap = document.createElement('div');
            titleWrap.className = 'min-w-0';
            titleWrap.innerHTML =
              '<h3 class="text-lg sm:text-xl font-bold text-white break-words leading-snug">' + obj.nameEn + '</h3>' +
              '<p class="text-xs text-purple-300 font-medium mt-0.5 break-words">' + obj.nameTr + '</p>';
            body.appendChild(titleWrap);

            const sum = document.createElement('p');
            sum.className = 'text-sm text-slate-300 leading-relaxed line-clamp-3';
            sum.textContent = obj.summary;
            body.appendChild(sum);

            const meta = document.createElement('p');
            meta.className = 'text-xs text-slate-400';
            meta.innerHTML = '<strong class="text-purple-200">Kâşif:</strong> ' + obj.discoverer;
            body.appendChild(meta);

            const actions = document.createElement('div');
            actions.className = 'mt-auto pt-3 border-t border-purple-500/20 flex flex-col gap-2.5';

            const socialRow = document.createElement('div');
            socialRow.className = 'flex items-center justify-between gap-2 flex-wrap';

            const likeBtn = document.createElement('button');
            likeBtn.type = 'button';
            likeBtn.setAttribute('data-like-btn', obj.id);
            likeBtn.setAttribute('data-like-variant', 'card');
            likeBtn.className = 'like-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#080f30] border border-purple-500/35 text-slate-200 hover:border-rose-400/60 transition cursor-pointer';
            likeBtn.addEventListener('click', function (e) {
              e.stopPropagation();
              if (typeof window.toggleOmniLike === 'function') window.toggleOmniLike(obj.id);
            });

            const shareBtn = document.createElement('button');
            shareBtn.type = 'button';
            shareBtn.className = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#080f30] border border-purple-500/35 text-purple-200 hover:border-purple-400 transition cursor-pointer';
            shareBtn.textContent = '↗ Paylaş';
            shareBtn.addEventListener('click', function (e) {
              e.stopPropagation();
              if (typeof window.shareOmniObject === 'function') window.shareOmniObject(obj.id, obj.nameEn);
            });

            socialRow.appendChild(likeBtn);
            socialRow.appendChild(shareBtn);

            const navRowCard = document.createElement('div');
            navRowCard.className = 'flex items-center justify-between gap-2';

            const openBtn = document.createElement('button');
            openBtn.type = 'button';
            openBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white purple-glow-btn cursor-pointer';
            openBtn.textContent = 'Detaylı Sayfayı Aç →';
            openBtn.addEventListener('click', function (e) {
              e.stopPropagation();
              navigateToObject(obj.id);
            });

            const extLink = document.createElement('a');
            extLink.href = obj.nasaUrl;
            extLink.target = '_blank';
            extLink.rel = 'noopener noreferrer';
            extLink.className = 'text-xs font-semibold text-purple-300 hover:text-purple-200';
            extLink.textContent = 'NASA ↗';
            extLink.addEventListener('click', function (e) { e.stopPropagation(); });

            navRowCard.appendChild(openBtn);
            navRowCard.appendChild(extLink);
            actions.appendChild(socialRow);
            actions.appendChild(navRowCard);
            body.appendChild(actions);
            card.appendChild(body);

            card.addEventListener('click', function () {
              navigateToObject(obj.id);
            });

            grid.appendChild(card);
          });

          sec.appendChild(grid);
          catalogSections.appendChild(sec);
        });
        syncFavoriteButtons();
        applyFilters();
        if (typeof schedulePageTranslate === 'function' && typeof currentLang !== 'undefined' && currentLang !== 'tr') schedulePageTranslate(currentLang);
      }

      function applyFilters() {
        const query = searchInput.value.trim().toLowerCase();
        const isOverview = activeFilter === 'overview' && !query;
        const isComparison = activeFilter === 'comparison' && !query;
        if (universeArticleSection) {
          universeArticleSection.style.display = isOverview ? '' : 'none';
        }
        if (scaleModuleSection) {
          scaleModuleSection.classList.toggle('hidden', !isComparison);
        }
        catalogSections.style.display = (isOverview || isComparison) ? 'none' : '';

        const cards = catalogSections.querySelectorAll('article[data-category]');
        const sections = catalogSections.querySelectorAll('section[data-category-section]');
        let visibleTotal = 0;

        cards.forEach(function (card) {
          const cat = card.getAttribute('data-category');
          const text = (card.textContent + ' ' + (card.getAttribute('data-keywords') || '')).toLowerCase();
          const matchesCat = activeFilter === 'all' || activeFilter === 'overview' || activeFilter === 'comparison' || cat === activeFilter;
          const matchesQuery = !query || text.includes(query);
          const show = !isOverview && !isComparison && matchesCat && matchesQuery;
          card.style.display = show ? '' : 'none';
          if (show) visibleTotal++;
        });

        sections.forEach(function (sec) {
          const secCat = sec.getAttribute('data-category-section');
          const visibleCards = sec.querySelectorAll('article[data-category]:not([style*="display: none"])');
          const showSec = !isOverview && !isComparison && (activeFilter === 'all' || activeFilter === 'overview' || secCat === activeFilter) && visibleCards.length > 0;
          sec.style.display = showSec ? '' : 'none';
        });

        const searchEmptyState = document.getElementById('searchEmptyState');
        if (searchEmptyState) {
          searchEmptyState.classList.toggle('hidden', isOverview || isComparison || visibleTotal > 0);
        }
        if (isComparison) {
          resultCountInfo.textContent = 'Karşılaştırmalı Ölçek Modülü • 6 Kozmik Dev';
        } else if (isOverview) {
          resultCountInfo.textContent = 'Evren Makalesi • ' + CATEGORIES.length + ' Kategori (' + CATALOG.length + ' başlık)';
        } else {
          resultCountInfo.textContent = 'Gösterilen başlık: ' + visibleTotal + ' / ' + CATALOG.length;
        }
      }

      if (searchInput) searchInput.addEventListener('input', applyFilters);

      // 4. NESNEYE ÖZEL TAM SAYFA GÖRÜNÜMÜ (SPA Hash Router)
      async function loadExtraGallery(obj, galleryEl) {
        try {
          const resp = await fetch('https://images-api.nasa.gov/search?q=' + encodeURIComponent(obj.nasaQuery) + '&media_type=image&page_size=6');
          if (!resp.ok) return;
          const data = await resp.json();
          const items = (data && data.collection && data.collection.items) ? data.collection.items : [];
          const picked = [];
          for (let i = 0; i < items.length && picked.length < 3; i++) {
            const links = items[i].links || [];
            const thumb = links.find(function (l) { return l.render === 'image' && l.href; });
            const title = (items[i].data && items[i].data[0] && items[i].data[0].title) ? items[i].data[0].title : obj.nameEn;
            if (thumb && thumb.href !== obj.img) {
              picked.push({ href: thumb.href, title: title });
            }
          }
          if (picked.length > 0) {
            galleryEl.innerHTML = '';
            picked.forEach(function (p) {
              const fig = document.createElement('figure');
              fig.className = 'rounded-xl overflow-hidden border border-purple-500/30 bg-[#04081d]';
              const im = document.createElement('img');
              im.src = p.href;
              im.alt = p.title;
              im.setAttribute('loading', 'lazy');
              im.setAttribute('decoding', 'async');
              im.setAttribute('referrerpolicy', 'no-referrer');
              im.className = 'w-full h-40 object-cover';
              const cap = document.createElement('figcaption');
              cap.className = 'p-2.5 text-xs text-slate-300 line-clamp-2';
              cap.textContent = p.title;
              fig.appendChild(im);
              fig.appendChild(cap);
              galleryEl.appendChild(fig);
            });
          }
        } catch (err) {}
      }

      function renderDetailPage(objId) {
        const idx = CATALOG.findIndex(function (c) { return c.id === objId; });
        if (idx === -1) {
          showHomeView();
          return;
        }
        const obj = CATALOG[idx];
        const cat = CATEGORIES.find(function (c) { return c.id === obj.category; }) || CATEGORIES[0];
        const prevObj = CATALOG[(idx - 1 + CATALOG.length) % CATALOG.length];
        const nextObj = CATALOG[(idx + 1) % CATALOG.length];
        const related = CATALOG.filter(function (c) { return c.category === obj.category && c.id !== obj.id; }).slice(0, 3);

        homeView.classList.add('hidden');
        if (comingSoonView) comingSoonView.classList.add('hidden');
        detailView.classList.remove('hidden');
        syncTopLevelNav('universe');
        backTopHomeBtn.classList.remove('hidden');
        updateSeoMeta(obj.nameEn + ' (' + obj.nameTr + ') | Omniversus', obj.summary);
        trackEvent('page_view', { page_title: document.title, page_path: '#/nesne/' + obj.id });

        detailContent.innerHTML = '';

        // Üst Breadcrumb & Geri Dönüş
        const topBar = document.createElement('div');
        topBar.className = 'flex flex-wrap items-center justify-between gap-3 mb-6';
        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white purple-glow-btn cursor-pointer';
        backBtn.textContent = '← Tüm Evrene Dön';
        backBtn.addEventListener('click', function () {
          navigateToHome(obj.category);
        });
        const crumb = document.createElement('div');
        crumb.className = 'text-xs text-slate-400';
        crumb.innerHTML = '<span class="text-purple-300">' + cat.titleEn + ' (' + cat.titleTr + ')</span> / <span class="text-white font-semibold">' + obj.nameEn + '</span>';
        topBar.appendChild(backBtn);
        topBar.appendChild(crumb);
        detailContent.appendChild(topBar);

        // Hero Özet Kartı
        const heroCard = document.createElement('section');
        heroCard.className = 'cosmos-panel rounded-2xl overflow-hidden mb-8';
        const heroGrid = document.createElement('div');
        heroGrid.className = 'grid grid-cols-1 lg:grid-cols-2';

        const heroImgWrap = document.createElement('div');
        heroImgWrap.className = 'relative min-h-[280px] lg:min-h-[380px] bg-[#020410]';
        const heroImg = document.createElement('img');
        heroImg.src = obj.img;
        heroImg.loading = 'lazy';
        heroImg.decoding = 'async';
        heroImg.alt = obj.alt;
        heroImg.setAttribute('referrerpolicy', 'no-referrer');
        heroImg.className = 'w-full h-full object-cover';
        attachImageResilience(heroImg, obj);
        heroImgWrap.appendChild(heroImg);

        const heroInfo = document.createElement('div');
        heroInfo.className = 'p-6 sm:p-8 flex flex-col justify-center gap-4';
        heroInfo.innerHTML =
          '<div>' +
            '<span class="inline-block px-3 py-1 rounded-full bg-purple-950/80 border border-purple-400/40 text-purple-200 text-xs font-semibold mb-3">' + obj.badge + '</span>' +
            '<h1 class="text-3xl sm:text-4xl font-extrabold text-white glow-text">' + obj.nameEn + '</h1>' +
            '<p class="text-base text-purple-300 font-medium mt-1">' + obj.nameTr + '</p>' +
          '</div>' +
          '<p class="text-sm sm:text-base text-slate-200 leading-relaxed">' + obj.summary + '</p>' +
          '<div class="grid grid-cols-2 gap-3 pt-2">' +
            '<div class="p-3 rounded-xl bg-[#04081d] border border-purple-500/25"><p class="text-[11px] text-purple-300 uppercase font-semibold">Kâşif</p><p class="text-xs sm:text-sm text-white font-medium mt-0.5">' + obj.discoverer + '</p></div>' +
            '<div class="p-3 rounded-xl bg-[#04081d] border border-purple-500/25"><p class="text-[11px] text-purple-300 uppercase font-semibold">Keşif Tarihi</p><p class="text-xs sm:text-sm text-white font-medium mt-0.5">' + obj.year + '</p></div>' +
            '<div class="p-3 rounded-xl bg-[#04081d] border border-purple-500/25"><p class="text-[11px] text-purple-300 uppercase font-semibold">Mesafe / Konum</p><p class="text-xs sm:text-sm text-white font-medium mt-0.5">' + obj.distance + '</p></div>' +
            '<div class="p-3 rounded-xl bg-[#04081d] border border-purple-500/25"><p class="text-[11px] text-purple-300 uppercase font-semibold">Ölçek / Kütle</p><p class="text-xs sm:text-sm text-white font-medium mt-0.5">' + obj.scale + '</p></div>' +
          '</div>';

        const detailActionRow = document.createElement('div');
        detailActionRow.className = 'pt-2 flex flex-wrap items-center gap-2.5';

        const detailFavBtn = document.createElement('button');
        detailFavBtn.type = 'button';
        detailFavBtn.setAttribute('data-fav-btn', obj.id);
        detailFavBtn.setAttribute('data-fav-variant', 'detail');
        detailFavBtn.className = 'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer';
        detailFavBtn.addEventListener('click', function () {
          toggleFavorite(obj.id);
        });

        const detailNasaLink = document.createElement('a');
        detailNasaLink.href = obj.nasaUrl;
        detailNasaLink.target = '_blank';
        detailNasaLink.rel = 'noopener noreferrer';
        detailNasaLink.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#080f30] border border-purple-400/40 text-purple-200 hover:text-white hover:border-purple-400 transition';
        detailNasaLink.textContent = 'NASA Resmi Kaynak Sayfasına Git ↗';

        const detailShareBtn = document.createElement('button');
        detailShareBtn.type = 'button';
        detailShareBtn.className = 'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#080f30] border border-purple-400/40 text-purple-200 hover:text-white hover:border-purple-400 transition cursor-pointer';
        detailShareBtn.textContent = '↗ Paylaş';
        detailShareBtn.addEventListener('click', function () {
          if (typeof window.shareOmniObject === 'function') {
            window.shareOmniObject(obj.id, obj.nameEn);
          }
        });

        const detailLikeBtn = document.createElement('button');
        detailLikeBtn.type = 'button';
        detailLikeBtn.setAttribute('data-like-btn', obj.id);
        detailLikeBtn.setAttribute('data-like-variant', 'detail');
        detailLikeBtn.className = 'like-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#080f30] border border-purple-400/40 text-slate-200 hover:border-rose-400/60 transition cursor-pointer';
        detailLikeBtn.addEventListener('click', function () {
          if (typeof window.toggleOmniLike === 'function') window.toggleOmniLike(obj.id);
        });
        detailActionRow.appendChild(detailFavBtn);
        detailActionRow.appendChild(detailLikeBtn);
        detailActionRow.appendChild(detailShareBtn);
        detailActionRow.appendChild(detailNasaLink);
        heroInfo.appendChild(detailActionRow);

        heroGrid.appendChild(heroImgWrap);
        heroGrid.appendChild(heroInfo);
        heroCard.appendChild(heroGrid);
        detailContent.appendChild(heroCard);
        syncFavoriteButtons();
        if (typeof window.syncLikeButtons === 'function') window.syncLikeButtons();

        // Bölüm 1: Hikayesi ve Keşif Süreci
        const storySec = document.createElement('section');
        storySec.className = 'cosmos-panel rounded-2xl p-6 sm:p-8 mb-8';
        storySec.innerHTML =
          '<h2 class="text-xl sm:text-2xl font-bold text-white mb-4">📖 Hikayesi ve Keşif Süreci</h2>' +
          '<div class="space-y-4 text-sm sm:text-base text-slate-200 leading-relaxed">' +
            obj.story.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
          '</div>';
        detailContent.appendChild(storySec);

        // Bölüm 2: Bilimsel Teoriler
        const theorySec = document.createElement('section');
        theorySec.className = 'mb-8';
        theorySec.innerHTML = '<h2 class="text-xl sm:text-2xl font-bold text-white mb-4">🔬 Bilimsel Teoriler ve Modeller</h2>';
        const theoryGrid = document.createElement('div');
        theoryGrid.className = 'grid grid-cols-1 md:grid-cols-2 gap-4';
        obj.theories.forEach(function (th, tIdx) {
          const tCard = document.createElement('div');
          tCard.className = 'cosmos-panel rounded-2xl p-5';
          tCard.innerHTML =
            '<span class="text-xs font-bold text-purple-400 uppercase tracking-wider">Teori 0' + (tIdx + 1) + '</span>' +
            '<h3 class="text-base sm:text-lg font-bold text-white mt-1 mb-2">' + th.title + '</h3>' +
            '<p class="text-sm text-slate-300 leading-relaxed">' + th.text + '</p>';
          theoryGrid.appendChild(tCard);
        });
        theorySec.appendChild(theoryGrid);
        detailContent.appendChild(theorySec);

        // Bölüm 3: NASA Ek Görsel Galerisi
        const gallerySec = document.createElement('section');
        gallerySec.className = 'cosmos-panel rounded-2xl p-6 sm:p-8 mb-8';
        gallerySec.innerHTML =
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-4">' +
            '<h2 class="text-xl font-bold text-white">🛰️ NASA Arşivinden Ek Görseller</h2>' +
            '<span class="text-xs text-purple-300">Canlı NASA Image Library</span>' +
          '</div>';
        const galleryGrid = document.createElement('div');
        galleryGrid.className = 'grid grid-cols-1 sm:grid-cols-3 gap-4';
        galleryGrid.innerHTML = '<p class="text-xs text-slate-400 col-span-full">NASA arşivinden ilgili ek görseller yükleniyor...</p>';
        gallerySec.appendChild(galleryGrid);
        detailContent.appendChild(gallerySec);
        loadExtraGallery(obj, galleryGrid);

        // Bölüm 4: İlgili Gök Cisimleri & Önceki/Sonraki
        if (related.length > 0) {
          const relSec = document.createElement('section');
          relSec.className = 'mb-8';
          relSec.innerHTML = '<h2 class="text-xl font-bold text-white mb-4">✨ Aynı Kategoriden Diğer Keşifler</h2>';
          const relGrid = document.createElement('div');
          relGrid.className = 'grid grid-cols-1 sm:grid-cols-3 gap-4';
          related.forEach(function (r) {
            const rc = document.createElement('button');
            rc.type = 'button';
            rc.className = 'cosmos-card rounded-xl p-4 text-left flex flex-col gap-1 cursor-pointer';
            rc.innerHTML =
              '<span class="text-xs text-purple-400 font-semibold">' + r.badge + '</span>' +
              '<span class="text-base font-bold text-white">' + r.nameEn + '</span>' +
              '<span class="text-xs text-slate-400">' + r.nameTr + '</span>';
            rc.addEventListener('click', function () { navigateToObject(r.id); });
            relGrid.appendChild(rc);
          });
          relSec.appendChild(relGrid);
          detailContent.appendChild(relSec);
        }

        const navRow = document.createElement('div');
        navRow.className = 'flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-purple-500/25';
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#080f30] border border-purple-500/35 text-slate-200 hover:border-purple-400 transition cursor-pointer';
        pBtn.textContent = '← Önceki: ' + prevObj.nameEn;
        pBtn.addEventListener('click', function () { navigateToObject(prevObj.id); });

        const nBtn = document.createElement('button');
        nBtn.type = 'button';
        nBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white purple-glow-btn cursor-pointer';
        nBtn.textContent = 'Sonraki: ' + nextObj.nameEn + ' →';
        nBtn.addEventListener('click', function () { navigateToObject(nextObj.id); });

        navRow.appendChild(pBtn);
        navRow.appendChild(nBtn);
        detailContent.appendChild(navRow);

        if (typeof schedulePageTranslate === 'function' && typeof currentLang !== 'undefined' && currentLang !== 'tr') schedulePageTranslate(currentLang);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      const topCatMarvelBtn = document.getElementById('topCatMarvelBtn');
      const marvelView = document.getElementById('marvelView');

      function syncTopLevelNav(section) {
        const isComing = section === 'coming-soon';
        const isMarvel = section === 'marvel';
        const isUniverse = !isComing && !isMarvel;
        document.body.classList.toggle('theme-marvel', isMarvel);

        if (topCatUniverseBtn) {
          topCatUniverseBtn.classList.toggle('is-active', isUniverse);
          if (isUniverse) topCatUniverseBtn.setAttribute('aria-current', 'page');
          else topCatUniverseBtn.removeAttribute('aria-current');
        }
        if (topCatMarvelBtn) {
          topCatMarvelBtn.classList.toggle('is-active', isMarvel);
          if (isMarvel) topCatMarvelBtn.setAttribute('aria-current', 'page');
          else topCatMarvelBtn.removeAttribute('aria-current');
        }
        if (topCatComingSoonBtn) {
          topCatComingSoonBtn.classList.toggle('is-active', isComing);
          if (isComing) topCatComingSoonBtn.setAttribute('aria-current', 'page');
          else topCatComingSoonBtn.removeAttribute('aria-current');
        }
      }

      function showMarvelView() {
        detailView.classList.add('hidden');
        homeView.classList.add('hidden');
        if (comingSoonView) comingSoonView.classList.add('hidden');
        if (marvelView) marvelView.classList.remove('hidden');
        backTopHomeBtn.classList.add('hidden');
        syncTopLevelNav('marvel');
        updateSeoMeta('Marvel Evreni | Omniversus', '1939’dan günümüze Marvel çizgi roman kronolojisi, karakter kategorileri ve spoilersız/spoilerlı Sinema Evreni (MCU) rehberi.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        trackEvent('view_marvel', { section: 'marvel' });
        if (typeof schedulePageTranslate === 'function' && typeof currentLang !== 'undefined' && currentLang !== 'tr') schedulePageTranslate(currentLang);
      }

      function showComingSoonView() {
        detailView.classList.add('hidden');
        homeView.classList.add('hidden');
        if (marvelView) marvelView.classList.add('hidden');
        if (comingSoonView) comingSoonView.classList.remove('hidden');
        backTopHomeBtn.classList.add('hidden');
        syncTopLevelNav('coming-soon');
        updateSeoMeta('Çok Yakında | Omniversus', 'Çok yakında yeni evrenler ve teoriler gelecek, beklemede kalın.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        trackEvent('open_coming_soon');
      }

      function showHomeView(scrollTargetId) {
        detailView.classList.add('hidden');
        if (comingSoonView) comingSoonView.classList.add('hidden');
        if (marvelView) marvelView.classList.add('hidden');
        homeView.classList.remove('hidden');
        backTopHomeBtn.classList.add('hidden');
        syncTopLevelNav('universe');
        updateSeoMeta(DEFAULT_TITLE, DEFAULT_DESC);
        if (scrollTargetId) {
          if (CATEGORIES.some(function (c) { return c.id === scrollTargetId; })) {
            setActiveFilter(scrollTargetId);
          }
          const el = document.getElementById(scrollTargetId);
          if (el) {
            setTimeout(function () { el.scrollIntoView({ behavior: 'smooth' }); }, 40);
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function navigateToObject(objId) {
        try { history.pushState({ objId: objId }, '', '#/nesne/' + objId); } catch (e) {}
        renderDetailPage(objId);
      }

      function navigateToHome(scrollTargetId) {
        try { history.pushState({}, '', '#top'); } catch (e) {}
        showHomeView(scrollTargetId);
      }

      function handleRouteSync() {
        const h = window.location.hash || '';
        if (h.startsWith('#/nesne/')) {
          renderDetailPage(h.replace('#/nesne/', ''));
        } else if (h === '#/marvel') {
          showMarvelView();
        } else if (h === '#/cok-yakinda') {
          showComingSoonView();
        } else {
          showHomeView();
        }
      }

      window.addEventListener('hashchange', handleRouteSync);
      window.addEventListener('popstate', handleRouteSync);

      if (topCatUniverseBtn) {
        topCatUniverseBtn.addEventListener('click', function () {
          navigateToHome();
        });
      }
      if (topCatComingSoonBtn) {
        topCatComingSoonBtn.addEventListener('click', function () {
          try { history.pushState({}, '', '#/cok-yakinda'); } catch (e) {}
          showComingSoonView();
        });
      }
      if (topCatMarvelBtn) {
        topCatMarvelBtn.addEventListener('click', function () {
          try { history.pushState({}, '', '#/marvel'); } catch (e) {}
          showMarvelView();
        });
      }
      if (comingSoonBackBtn) {
        comingSoonBackBtn.addEventListener('click', function () {
          navigateToHome();
        });
      }
      if (backTopHomeBtn) backTopHomeBtn.addEventListener('click', function () { navigateToHome(); });
      if (brandHomeLink) brandHomeLink.addEventListener('click', function (e) {
        if (!detailView.classList.contains('hidden') || (comingSoonView && !comingSoonView.classList.contains('hidden'))) {
          e.preventDefault();
          navigateToHome();
        }
      });
      if (footerTopLink) footerTopLink.addEventListener('click', function (e) {
        if (!detailView.classList.contains('hidden') || (comingSoonView && !comingSoonView.classList.contains('hidden'))) {
          e.preventDefault();
          navigateToHome();
        }
      });

      // 5. Mini Konu Pekiştirme Testi
      const toastBanner = document.getElementById('toastBanner');
      let toastTimer = null;
      window.showOmniToast = function (msg) {
        if (!toastBanner) return;
        toastBanner.textContent = msg;
        toastBanner.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastBanner.classList.add('hidden'); }, 2600);
      };

      const clearSearchBtn = document.getElementById('clearSearchBtn');
      if (clearSearchBtn && searchInput) {
        clearSearchBtn.addEventListener('click', function () {
          searchInput.value = '';
          setActiveFilter('all');
          searchInput.focus();
        });
      }

      // Başlatma
      document.querySelectorAll('a[href^="#"][target="_self"]').forEach(function (a) {
        const h = a.getAttribute('href').replace('#', '');
        if (CATEGORIES.some(function (c) { return c.id === h; })) {
          a.addEventListener('click', function () {
            setActiveFilter(h);
          });
        }
      });

      // 6. Animasyonları Aç / Kapat Sistemi (localStorage)
      const MOTION_STORAGE_KEY = 'omniversus_animations_paused_v1';
      const toggleAnimationsBtn = document.getElementById('toggleAnimationsBtn');
      const toggleAnimationsIcon = document.getElementById('toggleAnimationsIcon');
      const toggleAnimationsLabel = document.getElementById('toggleAnimationsLabel');
      let animationsPaused = false;
      try {
        const savedMotion = localStorage.getItem(MOTION_STORAGE_KEY);
        animationsPaused = savedMotion === '1' || (savedMotion === null && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      } catch (e) {}

      // 7. Çoklu Dil Sistemi (TR / EN / ZH) — Konuma göre otomatik + manuel seçici
      const LANG_STORAGE_KEY = 'omniversus_lang_v1';
      const languageSelect = document.getElementById('languageSelect');
      const I18N = {
        tr: {
          htmlLang: 'tr', dir: 'ltr',
          pageTitle: 'Omniversus | Omni Evrenler Ansiklopedisi',
          universe: 'Evren', comingSoon: 'Çok Yakında', backUniverse: '← Evren', favorites: 'Favoriler',
          animOn: 'Hareket: Açık', animOff: 'Hareket: Kapalı',
          heroBadge: function (cats, total) { return '🚀 Omniversus • NASA Arşiv Görselleriyle • ' + cats + ' Kategori • ' + total + ' Özel Sayfa'; },
          heroTitleHtml: 'Omniversus: <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">Omni Evrenler Ansiklopedisi</span>',
          heroSubtitle: 'Evrenin 13,8 milyar yıllık hikayesini okuyun; yıldızlardan galaksilere, nebulalardan kara deliklere ve bilim kurgu uzay teorilerine kadar her başlığı kendi özel sayfasında keşfedin.',
          searchPlaceholder: 'Ara: Andromeda, Gargantua, Interstellar, TON 618...',
          overviewBtn: '📖 Evren Makalesi', allBtn: function (total) { return 'Tümü (' + total + ')'; },
          dirEyebrow: 'Kategorileri Keşfet', dirHeading: 'Evren Kategorisi Alt Başlıkları (9 Kategori)', openCategory: 'Kategoriyi Aç →',
          comingSoonMain: 'Çok yakında yeni evrenler ve teoriler gelecek, beklemede kalın.', comingSoonBack: '← Evren Kategorisine Dön',
          scaleHeading: 'Kozmik Devler: Gerçek Yarıçap & Kütle Kıyaslaması', radiusBtn: '📏 Yarıçap Oranı (R☉)', massBtn: '⚖️ Kütle Oranı (M☉)',
          dailyHeading: 'NASA Arşivinden Rastgele Uzay Fotoğrafı Keşfet', randomNasaBtn: 'Rastgele Uzay Fotoğrafı Getir', apodBtn: 'Günün NASA Fotoğrafı',
          faqEyebrow: 'Sık Sorulan Sorular', faqHeading: 'Uzay, Galaksiler, Bilim Kurgu ve Kara Delikler Hakkında Merak Edilenler',
          footerAbout: 'Hakkımda', footerTop: 'Yukarı Çık ↑', footerTagline: 'NASA Arşiv Görselleriyle Evren Ansiklopedisi',
          catNames: { stars: 'Yıldızlar', systems: 'Sistemler', nebulae: 'Bulutsular', galaxies: 'Gökadalar', 'black-holes': 'Kara Delikler', structures: 'Kozmik Yapılar', theories: 'Teoriler', 'sci-fi': 'Bilim Kurgu', comparison: 'Karşılaştırma' }
        },
        en: {
          htmlLang: 'en', dir: 'ltr',
          pageTitle: 'Omniversus | Omni Universe Encyclopedia',
          universe: 'Universe', comingSoon: 'Coming Soon', backUniverse: '← Universe', favorites: 'Favorites',
          animOn: 'Motion: on', animOff: 'Motion: off',
          heroBadge: function (cats, total) { return '🚀 Omniversus • NASA Archive Imagery • ' + cats + ' Categories • ' + total + ' Pages'; },
          heroTitleHtml: 'Omniversus: <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">Omni Universe Encyclopedia</span>',
          heroSubtitle: 'Read the 13.8-billion-year story of the cosmos; explore stars, galaxies, nebulae, black holes, wormholes, and sci-fi space theories on dedicated pages.',
          searchPlaceholder: 'Search: Andromeda, Gargantua, Interstellar, TON 618...',
          overviewBtn: '📖 Universe Article', allBtn: function (total) { return 'All (' + total + ')'; },
          dirEyebrow: 'Explore Categories', dirHeading: 'Universe Subcategories (9 Categories)', openCategory: 'Open Category →',
          comingSoonMain: 'New universes and theories are coming very soon, stay tuned.', comingSoonBack: '← Back to Universe',
          scaleHeading: 'Cosmic Giants: Real Radius & Mass Comparison', radiusBtn: '📏 Radius Ratio (R☉)', massBtn: '⚖️ Mass Ratio (M☉)',
          dailyHeading: 'Discover a Random Space Photo from NASA Archives', randomNasaBtn: 'Get Random Space Photo', apodBtn: 'NASA Photo of the Day',
          faqEyebrow: 'Frequently Asked Questions', faqHeading: 'Common Questions About Space, Galaxies, Sci-Fi & Black Holes',
          footerAbout: 'About', footerTop: 'Back to Top ↑', footerTagline: 'Universe Encyclopedia with NASA Archive Imagery',
          catNames: { stars: 'Stars', systems: 'Systems', nebulae: 'Nebulae', galaxies: 'Galaxies', 'black-holes': 'Black Holes', structures: 'Cosmic Structures', theories: 'Theories', 'sci-fi': 'Sci-Fi', comparison: 'Comparison' }
        },
        zh: {
          htmlLang: 'zh-CN', dir: 'ltr',
          pageTitle: 'Omniversus | 全能宇宙百科全书',
          universe: '宇宙', comingSoon: '即将推出', backUniverse: '← 返回宇宙', favorites: '收藏',
          animOn: '动画：开', animOff: '动画：关',
          heroBadge: function (cats, total) { return '🚀 Omniversus • NASA 档案影像 • ' + cats + ' 个分类 • ' + total + ' 个专题页'; },
          heroTitleHtml: 'Omniversus：<span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">全能宇宙百科全书</span>',
          heroSubtitle: '探索宇宙 138 亿年的演进历程；在专属页面深入了解恒星、星系、星云、黑洞、虫洞与科幻太空理论。',
          searchPlaceholder: '搜索：仙女座、卡冈图雅、星际穿越、TON 618...',
          overviewBtn: '📖 宇宙文章', allBtn: function (total) { return '全部 (' + total + ')'; },
          dirEyebrow: '探索分类', dirHeading: '宇宙子分类（9 个分类）', openCategory: '打开分类 →',
          comingSoonMain: '全新的宇宙与理论即将推出，敬请期待。', comingSoonBack: '← 返回宇宙分类',
          scaleHeading: '宇宙巨兽：真实半径与质量对比', radiusBtn: '📏 半径比例 (R☉)', massBtn: '⚖️ 质量比例 (M☉)',
          dailyHeading: '从 NASA 档案库随机探索太空照片', randomNasaBtn: '获取随机太空照片', apodBtn: '今日 NASA 图片',
          faqEyebrow: '常见问题', faqHeading: '关于太空、星系、科幻与黑洞的常见疑问',
          footerAbout: '关于', footerTop: '返回顶部 ↑', footerTagline: '使用 NASA 档案影像的宇宙百科全书',
          catNames: { stars: '恒星', systems: '星系系统', nebulae: '星云', galaxies: '星系', 'black-holes': '黑洞', structures: '宇宙结构', theories: '科学理论', 'sci-fi': '科幻电影', comparison: '尺度对比' }
        },
        es: {
          htmlLang: 'es', dir: 'ltr',
          pageTitle: 'Omniversus | Enciclopedia Omni de Universos',
          universe: 'Universo', comingSoon: 'Próximamente', backUniverse: '← Universo', favorites: 'Favoritos',
          animOn: 'Movimiento: activo', animOff: 'Movimiento: parado',
          heroBadge: function (cats, total) { return '🚀 Omniversus • Archivo NASA • ' + cats + ' Categorías • ' + total + ' Páginas'; },
          heroTitleHtml: 'Omniversus: <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">Enciclopedia Omni de Universos</span>',
          heroSubtitle: 'Explora la historia de 13.800 millones de años del cosmos: estrellas, galaxias, nebulosas, agujeros negros, agujeros de gusano y teorías de ciencia ficción.',
          searchPlaceholder: 'Buscar: Andrómeda, Gargantua, Interstellar, TON 618...',
          overviewBtn: '📖 Artículo del Universo', allBtn: function (total) { return 'Todo (' + total + ')'; },
          dirEyebrow: 'Explorar Categorías', dirHeading: 'Subcategorías del Universo (9 Categorías)', openCategory: 'Abrir Categoría →',
          comingSoonMain: 'Muy pronto llegarán nuevos universos y teorías, mantente atento.', comingSoonBack: '← Volver al Universo',
          scaleHeading: 'Gigantes Cósmicos: Radio y Masa Real', radiusBtn: '📏 Radio (R☉)', massBtn: '⚖️ Masa (M☉)',
          dailyHeading: 'Descubre una Foto Espacial Aleatoria de la NASA', randomNasaBtn: 'Foto Espacial Aleatoria', apodBtn: 'Foto NASA del Día',
          faqEyebrow: 'Preguntas Frecuentes', faqHeading: 'Dudas Comunes sobre Espacio, Galaxias y Agujeros Negros',
          footerAbout: 'Acerca de', footerTop: 'Subir ↑', footerTagline: 'Enciclopedia del Universo con Imágenes de la NASA',
          catNames: { stars: 'Estrellas', systems: 'Sistemas', nebulae: 'Nebulosas', galaxies: 'Galaxias', 'black-holes': 'Agujeros Negros', structures: 'Estructuras', theories: 'Teorías', 'sci-fi': 'Ciencia Ficción', comparison: 'Comparación' }
        },
        fr: {
          htmlLang: 'fr', dir: 'ltr',
          pageTitle: 'Omniversus | Encyclopédie Omni des Univers',
          universe: 'Univers', comingSoon: 'Bientôt', backUniverse: '← Univers', favorites: 'Favoris',
          animOn: 'Mouvement : actif', animOff: 'Mouvement : arrêté',
          heroBadge: function (cats, total) { return '🚀 Omniversus • Archives NASA • ' + cats + ' Catégories • ' + total + ' Pages'; },
          heroTitleHtml: 'Omniversus : <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">Encyclopédie Omni des Univers</span>',
          heroSubtitle: 'Découvrez les 13,8 milliards d’années du cosmos : étoiles, galaxies, nébuleuses, trous noirs, trous de ver et théories spatiales de science-fiction.',
          searchPlaceholder: 'Rechercher : Andromède, Gargantua, Interstellar, TON 618...',
          overviewBtn: '📖 Article Univers', allBtn: function (total) { return 'Tout (' + total + ')'; },
          dirEyebrow: 'Explorer les Catégories', dirHeading: 'Sous-catégories de l’Univers (9 Catégories)', openCategory: 'Ouvrir →',
          comingSoonMain: 'De nouveaux univers et théories arrivent très bientôt, restez à l’écoute.', comingSoonBack: '← Retour à l’Univers',
          scaleHeading: 'Géants Cosmiques : Rayon et Masse Réels', radiusBtn: '📏 Rayon (R☉)', massBtn: '⚖️ Masse (M☉)',
          dailyHeading: 'Photo Spatiale Aléatoire des Archives NASA', randomNasaBtn: 'Photo NASA Aléatoire', apodBtn: 'Photo NASA du Jour',
          faqEyebrow: 'Questions Fréquentes', faqHeading: 'Questions sur l’Espace, les Galaxies et les Trous Noirs',
          footerAbout: 'À propos', footerTop: 'Haut de page ↑', footerTagline: 'Encyclopédie de l’Univers avec les Archives de la NASA',
          catNames: { stars: 'Étoiles', systems: 'Systèmes', nebulae: 'Nébuleuses', galaxies: 'Galaxies', 'black-holes': 'Trous Noirs', structures: 'Structures', theories: 'Théories', 'sci-fi': 'Sci-Fi', comparison: 'Comparaison' }
        },
        de: {
          htmlLang: 'de', dir: 'ltr',
          pageTitle: 'Omniversus | Omni-Universen-Enzyklopädie',
          universe: 'Universum', comingSoon: 'Demnächst', backUniverse: '← Universum', favorites: 'Favoriten',
          animOn: 'Bewegung: an', animOff: 'Bewegung: aus',
          heroBadge: function (cats, total) { return '🚀 Omniversus • NASA-Archivbilder • ' + cats + ' Kategorien • ' + total + ' Seiten'; },
          heroTitleHtml: 'Omniversus: <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">Omni-Universen-Enzyklopädie</span>',
          heroSubtitle: 'Erkunde die 13,8 Milliarden Jahre alte Geschichte des Kosmos: Sterne, Galaxien, Nebel, Schwarze Löcher, Wurmlöcher und Sci-Fi-Theorien.',
          searchPlaceholder: 'Suche: Andromeda, Gargantua, Interstellar, TON 618...',
          overviewBtn: '📖 Universum-Artikel', allBtn: function (total) { return 'Alle (' + total + ')'; },
          dirEyebrow: 'Kategorien entdecken', dirHeading: 'Unterkategorien des Universums (9 Kategorien)', openCategory: 'Öffnen →',
          comingSoonMain: 'Bald kommen neue Universen und Theorien – bleib dran.', comingSoonBack: '← Zurück zum Universum',
          scaleHeading: 'Kosmische Giganten: Radius- & Massenvergleich', radiusBtn: '📏 Radius (R☉)', massBtn: '⚖️ Masse (M☉)',
          dailyHeading: 'Zufälliges Weltraumfoto aus dem NASA-Archiv', randomNasaBtn: 'Zufälliges NASA-Foto', apodBtn: 'NASA-Foto des Tages',
          faqEyebrow: 'Häufige Fragen', faqHeading: 'Fragen zu Weltraum, Galaxien & Schwarzen Löchern',
          footerAbout: 'Über mich', footerTop: 'Nach oben ↑', footerTagline: 'Universums-Enzyklopädie mit NASA-Archivbildern',
          catNames: { stars: 'Sterne', systems: 'Systeme', nebulae: 'Nebel', galaxies: 'Galaxien', 'black-holes': 'Schwarze Löcher', structures: 'Strukturen', theories: 'Theorien', 'sci-fi': 'Sci-Fi', comparison: 'Vergleich' }
        },
        ru: {
          htmlLang: 'ru', dir: 'ltr',
          pageTitle: 'Omniversus | Энциклопедия Вселенных',
          universe: 'Вселенная', comingSoon: 'Скоро', backUniverse: '← Вселенная', favorites: 'Избранное',
          animOn: 'Движение: вкл.', animOff: 'Движение: выкл.',
          heroBadge: function (cats, total) { return '🚀 Omniversus • Архив NASA • ' + cats + ' Категорий • ' + total + ' Страниц'; },
          heroTitleHtml: 'Omniversus: <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">Энциклопедия Вселенных</span>',
          heroSubtitle: 'Изучите историю космоса длиной 13,8 млрд лет: звёзды, галактики, туманности, чёрные дыры, кротовые норы и научную фантастику.',
          searchPlaceholder: 'Поиск: Андромеда, Гаргантюа, Интерстеллар, TON 618...',
          overviewBtn: '📖 Статья о Вселенной', allBtn: function (total) { return 'Все (' + total + ')'; },
          dirEyebrow: 'Категории', dirHeading: 'Подкатегории Вселенной (9 категорий)', openCategory: 'Открыть →',
          comingSoonMain: 'Совсем скоро появятся новые вселенные и теории — следите за обновлениями.', comingSoonBack: '← Назад во Вселенную',
          scaleHeading: 'Космические гиганты: радиус и масса', radiusBtn: '📏 Радиус (R☉)', massBtn: '⚖️ Масса (M☉)',
          dailyHeading: 'Случайное фото космоса из архива NASA', randomNasaBtn: 'Случайное фото NASA', apodBtn: 'Фото дня NASA',
          faqEyebrow: 'Частые вопросы', faqHeading: 'Вопросы о космосе, галактиках и чёрных дырах',
          footerAbout: 'О проекте', footerTop: 'Наверх ↑', footerTagline: 'Энциклопедия Вселенной с архивом NASA',
          catNames: { stars: 'Звёзды', systems: 'Системы', nebulae: 'Туманности', galaxies: 'Галактики', 'black-holes': 'Чёрные дыры', structures: 'Структуры', theories: 'Теории', 'sci-fi': 'Фантастика', comparison: 'Сравнение' }
        },
        ja: {
          htmlLang: 'ja', dir: 'ltr',
          pageTitle: 'Omniversus | オムニ宇宙百科事典',
          universe: '宇宙', comingSoon: '近日公開', backUniverse: '← 宇宙へ', favorites: 'お気に入り',
          animOn: '動き: オン', animOff: '動き: オフ',
          heroBadge: function (cats, total) { return '🚀 Omniversus • NASAアーカイブ画像 • ' + cats + 'カテゴリ • ' + total + 'ページ'; },
          heroTitleHtml: 'Omniversus：<span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">オムニ宇宙百科事典</span>',
          heroSubtitle: '138億年の宇宙の歴史を読み解き、恒星・銀河・星雲・ブラックホール・ワームホール・SF宇宙理論を専用ページで探索しましょう。',
          searchPlaceholder: '検索：アンドロメダ、ガルガンチュア、インターステラー、TON 618...',
          overviewBtn: '📖 宇宙の記事', allBtn: function (total) { return 'すべて (' + total + ')'; },
          dirEyebrow: 'カテゴリを探索', dirHeading: '宇宙サブカテゴリ（9カテゴリ）', openCategory: '開く →',
          comingSoonMain: '新しい宇宙と理論がまもなく追加されます。お楽しみに。', comingSoonBack: '← 宇宙に戻る',
          scaleHeading: '宇宙の巨星：実半径・質量比較', radiusBtn: '📏 半径比 (R☉)', massBtn: '⚖️ 質量比 (M☉)',
          dailyHeading: 'NASAアーカイブからランダムな宇宙写真を発見', randomNasaBtn: 'ランダム宇宙写真', apodBtn: '今日のNASA写真',
          faqEyebrow: 'よくある質問', faqHeading: '宇宙・銀河・SF・ブラックホールに関する疑問',
          footerAbout: '概要', footerTop: 'トップへ ↑', footerTagline: 'NASAアーカイブ画像で見る宇宙百科事典',
          catNames: { stars: '恒星', systems: '星系', nebulae: '星雲', galaxies: '銀河', 'black-holes': 'ブラックホール', structures: '宇宙構造', theories: '科学理論', 'sci-fi': 'SF映画', comparison: '比較' }
        },
        ko: {
          htmlLang: 'ko', dir: 'ltr',
          pageTitle: 'Omniversus | 옴니 우주 백과사전',
          universe: '우주', comingSoon: '곧 공개', backUniverse: '← 우주', favorites: '즐겨찾기',
          animOn: '움직임: 켬', animOff: '움직임: 끔',
          heroBadge: function (cats, total) { return '🚀 Omniversus • NASA 아카이브 • ' + cats + '개 카테고리 • ' + total + '개 페이지'; },
          heroTitleHtml: 'Omniversus: <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">옴니 우주 백과사전</span>',
          heroSubtitle: '138억 년 우주의 이야기를 읽고 항성, 은하, 성운, 블랙홀, 웜홀, SF 우주 이론을 전용 페이지에서 탐험해 보세요.',
          searchPlaceholder: '검색: 안드로메다, 가르강튀아, 인터스텔라, TON 618...',
          overviewBtn: '📖 우주 이야기', allBtn: function (total) { return '전체 (' + total + ')'; },
          dirEyebrow: '카테고리 탐색', dirHeading: '우주 하위 카테고리 (9개)', openCategory: '열기 →',
          comingSoonMain: '새로운 우주와 이론들이 곧 추가될 예정입니다. 기대해 주세요.', comingSoonBack: '← 우주로 돌아가기',
          scaleHeading: '우주의 거인들: 실제 반지름 & 질량 비교', radiusBtn: '📏 반지름 (R☉)', massBtn: '⚖️ 질량 (M☉)',
          dailyHeading: 'NASA 아카이브에서 무작위 우주 사진 보기', randomNasaBtn: '무작위 우주 사진', apodBtn: '오늘의 NASA 사진',
          faqEyebrow: '자주 묻는 질문', faqHeading: '우주, 은하, 블랙홀에 대한 궁금증',
          footerAbout: '소개', footerTop: '맨 위로 ↑', footerTagline: 'NASA 아카이브 이미지 우주 백과사전',
          catNames: { stars: '항성', systems: '행성계', nebulae: '성운', galaxies: '은하', 'black-holes': '블랙홀', structures: '우주 구조', theories: '이론', 'sci-fi': 'SF 영화', comparison: '크기 비교' }
        },
        pt: {
          htmlLang: 'pt', dir: 'ltr',
          pageTitle: 'Omniversus | Enciclopédia Omni de Universos',
          universe: 'Universo', comingSoon: 'Em Breve', backUniverse: '← Universo', favorites: 'Favoritos',
          animOn: 'Movimento: ligado', animOff: 'Movimento: desligado',
          heroBadge: function (cats, total) { return '🚀 Omniversus • Arquivo NASA • ' + cats + ' Categorias • ' + total + ' Páginas'; },
          heroTitleHtml: 'Omniversus: <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">Enciclopédia Omni de Universos</span>',
          heroSubtitle: 'Leia a história de 13,8 bilhões de anos do cosmos; explore estrelas, galáxias, nebulosas, buracos negros, buracos de minhoca e teorias de ficção científica.',
          searchPlaceholder: 'Buscar: Andrômeda, Gargantua, Interstellar, TON 618...',
          overviewBtn: '📖 Artigo do Universo', allBtn: function (total) { return 'Tudo (' + total + ')'; },
          dirEyebrow: 'Explorar Categorias', dirHeading: 'Subcategorias do Universo (9 Categorias)', openCategory: 'Abrir →',
          comingSoonMain: 'Novos universos e teorias chegarão muito em breve, fique ligado.', comingSoonBack: '← Voltar ao Universo',
          scaleHeading: 'Gigantes Cósmicos: Raio e Massa Reais', radiusBtn: '📏 Raio (R☉)', massBtn: '⚖️ Massa (M☉)',
          dailyHeading: 'Descubra uma Foto Espacial Aleatória da NASA', randomNasaBtn: 'Foto Espacial Aleatória', apodBtn: 'Foto NASA do Dia',
          faqEyebrow: 'Perguntas Frequentes', faqHeading: 'Dúvidas Comuns sobre Espaço, Galáxias e Buracos Negros',
          footerAbout: 'Sobre', footerTop: 'Topo ↑', footerTagline: 'Enciclopédia do Universo com Imagens da NASA',
          catNames: { stars: 'Estrelas', systems: 'Sistemas', nebulae: 'Nebulosas', galaxies: 'Galáxias', 'black-holes': 'Buracos Negros', structures: 'Estruturas', theories: 'Teorias', 'sci-fi': 'Ficção Científica', comparison: 'Comparação' }
        },
        ar: {
          htmlLang: 'ar', dir: 'rtl',
          pageTitle: 'Omniversus | موسوعة الأكوان الشاملة',
          universe: 'الكون', comingSoon: 'قريباً', backUniverse: 'الكون ←', favorites: 'المفضلة',
          animOn: 'الحركة: مفعلة', animOff: 'الحركة: متوقفة',
          heroBadge: function (cats, total) { return '🚀 Omniversus • أرشيف ناسا • ' + cats + ' فئات • ' + total + ' صفحة'; },
          heroTitleHtml: 'Omniversus: <span class="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">موسوعة الأكوان الشاملة</span>',
          heroSubtitle: 'اقرأ قصة الكون الممتدة لـ 13.8 مليار سنة؛ واستكشف النجوم والمجرات والسدم والثقوب السوداء والثقوب الدودية ونظريات الخيال العلمي.',
          searchPlaceholder: 'ابحث: أندروميدا، غارغانتوا، إنترستيلار، TON 618...',
          overviewBtn: '📖 مقال الكون', allBtn: function (total) { return 'الكل (' + total + ')'; },
          dirEyebrow: 'استكشف الفئات', dirHeading: 'الفئات الفرعية للكون (9 فئات)', openCategory: 'فتح الفئة ←',
          comingSoonMain: 'ستتوفر أكوان ونظريات جديدة قريباً جداً، ترقّبوا.', comingSoonBack: 'العودة إلى الكون',
          scaleHeading: 'عمالقة الكون: مقارنة نصف القطر والكتلة', radiusBtn: '📏 نصف القطر (R☉)', massBtn: '⚖️ الكتلة (M☉)',
          dailyHeading: 'اكتشف صورة فضائية عشوائية من أرشيف ناسا', randomNasaBtn: 'صورة عشوائية من ناسا', apodBtn: 'صورة اليوم من ناسا',
          faqEyebrow: 'الأسئلة الشائعة', faqHeading: 'أسئلة شائعة حول الفضاء والمجرات والثقوب السوداء',
          footerAbout: 'حول', footerTop: 'الأعلى ↑', footerTagline: 'موسوعة الكون بصور أرشيف ناسا',
          catNames: { stars: 'النجوم', systems: 'الأنظمة', nebulae: 'السدم', galaxies: 'المجرات', 'black-holes': 'الثقوب السوداء', structures: 'الهياكل الكونية', theories: 'النظريات', 'sci-fi': 'الخيال العلمي', comparison: 'المقارنة' }
        }
      };

      let currentLang = 'tr';

      function syncAnimationsUI() {
        document.body.classList.toggle('animations-paused', animationsPaused);
        if (toggleAnimationsBtn) {
          toggleAnimationsBtn.setAttribute('aria-pressed', animationsPaused ? 'true' : 'false');
          toggleAnimationsBtn.className = animationsPaused
            ? 'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border border-purple-400/50 bg-purple-900/45 text-purple-100 transition cursor-pointer whitespace-nowrap'
            : 'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium border border-white/[0.12] bg-white/[0.04] text-slate-200 hover:border-purple-400/50 hover:bg-white/[0.08] transition cursor-pointer whitespace-nowrap';
        }
        if (toggleAnimationsIcon) {
          toggleAnimationsIcon.textContent = animationsPaused ? '▶' : '⏸';
        }
        if (toggleAnimationsLabel) {
          const dict = I18N[currentLang] || I18N.tr;
          toggleAnimationsLabel.textContent = animationsPaused ? dict.animOff : dict.animOn;
        }
      }

      if (toggleAnimationsBtn) {
        toggleAnimationsBtn.addEventListener('click', function () {
          animationsPaused = !animationsPaused;
          try { localStorage.setItem(MOTION_STORAGE_KEY, animationsPaused ? '1' : '0'); } catch (e) {}
          syncAnimationsUI();
          trackEvent('toggle_animations', { paused: animationsPaused });
        });
      }

      function applyLanguage(lang) {
        if (!I18N[lang]) lang = 'en';
        currentLang = lang;
        const d = I18N[lang];
        document.documentElement.lang = d.htmlLang;
        document.documentElement.dir = d.dir || 'ltr';
        if (languageSelect && languageSelect.value !== lang) languageSelect.value = lang;

        const setText = function (id, val) { const el = document.getElementById(id); if (el) el.textContent = val; };
        const setHtml = function (id, val) { const el = document.getElementById(id); if (el) el.innerHTML = val; };

        setText('topCatUniverseLabel', d.universe);
        setText('topCatComingSoonLabel', d.comingSoon);
        setText('backTopHomeBtn', d.backUniverse);
        setText('favoritesNavLabel', d.favorites);
        setText('heroStatsBadge', d.heroBadge(CATEGORIES.length, CATALOG.length));
        setHtml('heroTitleHeading', d.heroTitleHtml);
        setText('heroSubtitleText', d.heroSubtitle);
        if (searchInput) searchInput.placeholder = d.searchPlaceholder;
        setText('directoryEyebrowText', d.dirEyebrow);
        setText('directoryHeadingText', d.dirHeading);
        setText('comingSoonTitleText', d.comingSoon);
        setText('comingSoonMainText', d.comingSoonMain);
        setText('comingSoonBackLabel', d.comingSoonBack);
        setText('scaleHeadingText', d.scaleHeading);
        setText('scaleMetricRadiusBtn', d.radiusBtn);
        setText('scaleMetricMassBtn', d.massBtn);
        setText('dailyNasaHeadingText', d.dailyHeading);
        setText('randomNasaBtnLabel', d.randomNasaBtn);
        setText('apodTodayBtnLabel', d.apodBtn);
        setText('faqEyebrowText', d.faqEyebrow);
        setText('faqHeadingText', d.faqHeading);
        setText('footerAboutLabel', d.footerAbout);
        setText('footerTopLabel', d.footerTop);
        setText('footerTaglineLabel', d.footerTagline);

        // Update filter bar buttons cleanly
        if (filterBar) {
          filterBar.querySelectorAll('.filter-btn').forEach(function (btn) {
            const f = btn.getAttribute('data-filter');
            if (f === 'overview') {
              btn.textContent = d.overviewBtn;
            } else if (f === 'all') {
              btn.textContent = d.allBtn(CATALOG.length);
            } else if (d.catNames[f]) {
              const count = CATALOG.filter(function (it) { return it.category === f; }).length;
              btn.textContent = f === 'comparison'
                ? (CAT_ICONS[f] || '⚖️') + ' ' + d.catNames[f]
                : (CAT_ICONS[f] || '✦') + ' ' + d.catNames[f] + ' (' + count + ')';
            }
          });
        }

        if (detailView.classList.contains('hidden')) {
          const nextTitle = (comingSoonView && !comingSoonView.classList.contains('hidden'))
            ? (d.comingSoon + ' | Omniversus')
            : d.pageTitle;
          document.title = nextTitle;
          const ogT = document.querySelector('meta[property="og:title"]');
          if (ogT) ogT.setAttribute('content', nextTitle);
          const mDesc = document.querySelector('meta[name="description"]');
          if (mDesc && d.heroSubtitle) mDesc.setAttribute('content', d.heroSubtitle);
        }
        syncAnimationsUI();
        schedulePageTranslate(lang);
      }

      // 8. Tam Sayfa Dinamik Çeviri Motoru (Tüm Makale, Kartlar, Detay Sayfası, SSS, Modallar)
      const TR_CACHE_KEY = 'omniversus_tr_cache_v1';
      const originalTextMap = new WeakMap();
      const translationCache = {};
      try {
        const rawCache = JSON.parse(localStorage.getItem(TR_CACHE_KEY) || '{}');
        if (rawCache && typeof rawCache === 'object') {
          Object.assign(translationCache, rawCache);
        }
      } catch (e) {}

      let trRunId = 0;
      let trDebounceTimer = null;
      let trSaveTimer = null;
      const translatingBadge = document.getElementById('translatingBadge');

      const TRANSLATING_LABEL = {
        en: 'Translating...', zh: '翻译中...', es: 'Traduciendo...', fr: 'Traduction...',
        de: 'Übersetzen...', ru: 'Перевод...', ja: '翻訳中...', ko: '번역 중...',
        pt: 'Traduzindo...', ar: 'جارٍ الترجمة...'
      };

      function getLangBucket(lang) {
        if (!translationCache[lang]) translationCache[lang] = {};
        return translationCache[lang];
      }

      function persistTranslationCache() {
        clearTimeout(trSaveTimer);
        trSaveTimer = setTimeout(function () {
          try {
            // Limit cache size gently
            const serialized = JSON.stringify(translationCache);
            if (serialized.length < 1800000) {
              localStorage.setItem(TR_CACHE_KEY, serialized);
            }
          } catch (e) {}
        }, 800);
      }

      function shouldSkipTextNode(node) {
        if (!node || !node.parentElement) return true;
        const parent = node.parentElement;
        const tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA' || tag === 'OPTION' || tag === 'SELECT' || tag === 'CODE' || tag === 'SVG') return true;
        if (parent.closest('[data-no-autotranslate="1"]')) return true;
        const raw = originalTextMap.has(node) ? originalTextMap.get(node) : node.nodeValue;
        const trimmed = (raw || '').trim();
        if (!trimmed || trimmed.length < 2) return true;
        // Skip pure numbers, symbols, punctuation, or brand name only
        if (/^[\d\s.,:%+\-–—/()•·×☉°→←↗↑↓★☆⏸▶🌐]+$/.test(trimmed)) return true;
        if (trimmed === 'Omniversus' || trimmed === 'OMNIVERSUS' || trimmed === 'VS' || trimmed === 'NASA') return true;
        return false;
      }

      function isElementHiddenForTranslate(el) {
        if (!el) return false;
        let cur = el.nodeType === 1 ? el : el.parentElement;
        while (cur && cur !== document.body) {
          if (cur.classList && cur.classList.contains('hidden')) return true;
          cur = cur.parentElement;
        }
        return false;
      }

      function collectTranslatableNodes(rootEl, onlyVisible) {
        const nodes = [];
        const walker = document.createTreeWalker(rootEl || document.body, NodeFilter.SHOW_TEXT, null);
        let n;
        while ((n = walker.nextNode())) {
          if (shouldSkipTextNode(n)) continue;
          if (onlyVisible && isElementHiddenForTranslate(n)) continue;
          if (!originalTextMap.has(n)) {
            originalTextMap.set(n, n.nodeValue);
          }
          nodes.push(n);
        }
        return nodes;
      }

      function restoreOriginalTurkish(rootEl) {
        const nodes = collectTranslatableNodes(rootEl || document.body);
        nodes.forEach(function (n) {
          const orig = originalTextMap.get(n);
          if (orig !== undefined && n.nodeValue !== orig) {
            n.nodeValue = orig;
          }
        });
      }

      async function fetchBatchTranslation(texts, targetLang) {
        const sep = '\n\n§OV§\n\n';
        const joined = texts.join(sep);
        const tl = targetLang === 'zh' ? 'zh-CN' : targetLang;
        const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=tr&tl=' + encodeURIComponent(tl) + '&dt=t&q=' + encodeURIComponent(joined);
        const resp = await fetch(url);
        if (!resp.ok) throw new Error('translate_http_' + resp.status);
        const data = await resp.json();
        const translatedFull = (data && Array.isArray(data[0]))
          ? data[0].map(function (seg) { return seg && seg[0] ? seg[0] : ''; }).join('')
          : '';
        const parts = translatedFull.split(/\s*§\s*OV\s*§\s*/i);
        if (parts.length === texts.length) return parts;
        return null;
      }

      function applyWithWhitespace(originalRaw, translatedCore) {
        const lead = (originalRaw.match(/^\s*/) || [''])[0];
        const trail = (originalRaw.match(/\s*$/) || [''])[0];
        return lead + translatedCore.trim() + trail;
      }

      async function translateVisiblePage(lang) {
        const myRun = ++trRunId;
        if (lang === 'tr') {
          if (translatingBadge) translatingBadge.classList.add('hidden');
          restoreOriginalTurkish(document.body);
          return;
        }
        const bucket = getLangBucket(lang);
        const nodes = collectTranslatableNodes(document.body, true);
        const missingMap = new Map();

        nodes.forEach(function (n) {
          const origRaw = originalTextMap.get(n);
          const key = origRaw.trim();
          if (bucket[key]) {
            n.nodeValue = applyWithWhitespace(origRaw, bucket[key]);
          } else {
            if (!missingMap.has(key)) missingMap.set(key, []);
            missingMap.get(key).push(n);
          }
        });

        const missingKeys = Array.from(missingMap.keys());
        if (missingKeys.length === 0) {
          if (translatingBadge) translatingBadge.classList.add('hidden');
          return;
        }

        if (translatingBadge) {
          translatingBadge.textContent = TRANSLATING_LABEL[lang] || 'Translating...';
          translatingBadge.classList.remove('hidden');
        }

        // Chunk strings safely so URL length stays well under limits (~1400 chars per request)
        const batches = [];
        let currentBatch = [];
        let currentLen = 0;
        missingKeys.forEach(function (k) {
          if (currentBatch.length > 0 && (currentLen + k.length > 1850 || currentBatch.length >= 28)) {
            batches.push(currentBatch);
            currentBatch = [];
            currentLen = 0;
          }
          currentBatch.push(k);
          currentLen += k.length + 14;
        });
        if (currentBatch.length > 0) batches.push(currentBatch);

        // Process up to 3 batches concurrently for fast full-page translation
        let idx = 0;
        async function worker() {
          while (idx < batches.length) {
            if (myRun !== trRunId || currentLang !== lang) return;
            const batch = batches[idx++];
            try {
              const out = await fetchBatchTranslation(batch, lang);
              if (myRun !== trRunId || currentLang !== lang) return;
              if (out && out.length === batch.length) {
                for (let i = 0; i < batch.length; i++) {
                  const k = batch[i];
                  const val = out[i];
                  if (val && val.trim()) {
                    bucket[k] = val.trim();
                    const list = missingMap.get(k) || [];
                    list.forEach(function (node) {
                      const origRaw = originalTextMap.get(node);
                      if (origRaw !== undefined) {
                        node.nodeValue = applyWithWhitespace(origRaw, val);
                      }
                    });
                  }
                }
              } else {
                // Single-item fallback if separator count mismatched
                for (let i = 0; i < batch.length; i++) {
                  if (myRun !== trRunId || currentLang !== lang) return;
                  const k = batch[i];
                  try {
                    const singleOut = await fetchBatchTranslation([k], lang);
                    if (singleOut && singleOut[0] && singleOut[0].trim()) {
                      bucket[k] = singleOut[0].trim();
                      (missingMap.get(k) || []).forEach(function (node) {
                        const origRaw = originalTextMap.get(node);
                        if (origRaw !== undefined) node.nodeValue = applyWithWhitespace(origRaw, singleOut[0]);
                      });
                    }
                  } catch (e2) {}
                }
              }
            } catch (err) {}
          }
        }

        const workers = [worker(), worker(), worker(), worker(), worker(), worker()];
        await Promise.all(workers);
        persistTranslationCache();
        if (myRun === trRunId && translatingBadge) {
          translatingBadge.classList.add('hidden');
        }
      }

      function schedulePageTranslate(lang) {
        clearTimeout(trDebounceTimer);
        trDebounceTimer = setTimeout(function () {
          translateVisiblePage(lang || currentLang);
        }, 60);
      }

      function detectInitialLangFromBrowser() {
        const navLang = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
        const prefix = navLang.split('-')[0];
        if (I18N[prefix]) return prefix;
        return 'en';
      }

      async function detectLangByGeoIp() {
        try {
          if (localStorage.getItem(LANG_STORAGE_KEY)) return;
        } catch (e) {}
        try {
          const controller = new AbortController();
          const timer = setTimeout(function () { controller.abort(); }, 3500);
          const resp = await fetch('https://ipapi.co/json/', { signal: controller.signal });
          clearTimeout(timer);
          if (!resp.ok) return;
          const geo = await resp.json();
          const cc = String((geo && geo.country_code) || '').toUpperCase();
          if (!cc) return;
          if (localStorage.getItem(LANG_STORAGE_KEY)) return;
          if (cc === 'TR' || cc === 'AZ') applyLanguage('tr');
          else if (['CN', 'TW', 'HK', 'MO', 'SG'].indexOf(cc) !== -1) applyLanguage('zh');
          else if (['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'UY', 'BO'].indexOf(cc) !== -1) applyLanguage('es');
          else if (['FR', 'BE', 'SN', 'CI', 'CM'].indexOf(cc) !== -1) applyLanguage('fr');
          else if (['DE', 'AT', 'CH'].indexOf(cc) !== -1) applyLanguage('de');
          else if (['RU', 'BY', 'KZ', 'KG'].indexOf(cc) !== -1) applyLanguage('ru');
          else if (cc === 'JP') applyLanguage('ja');
          else if (cc === 'KR') applyLanguage('ko');
          else if (['BR', 'PT', 'AO', 'MZ'].indexOf(cc) !== -1) applyLanguage('pt');
          else if (['SA', 'AE', 'EG', 'MA', 'DZ', 'TN', 'IQ', 'JO', 'KW', 'QA', 'OM', 'LB'].indexOf(cc) !== -1) applyLanguage('ar');
          else applyLanguage('en');
        } catch (err) {}
      }

      if (languageSelect) {
        languageSelect.addEventListener('change', function () {
          const chosen = languageSelect.value;
          try { localStorage.setItem(LANG_STORAGE_KEY, chosen); } catch (e) {}
          applyLanguage(chosen);
          trackEvent('language_change', { lang: chosen });
        });
      }

      // 9. Omniversus Yerel Veritabanı + Kullanıcı Girişi + Beğeni/Paylaş + Admin/God Admin Sistemi
      const DB_KEY = 'omniversus_db_v1';
      const SESSION_KEY = 'omniversus_session_user_id_v1';

      function simpleHash(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
          h ^= str.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        return 'h_' + (h >>> 0).toString(16);
      }

      function createDefaultDb() {
        return {
          users: [
            { id: 'u_god', email: 'god@omniversus.app', username: 'GodAdmin', passHash: simpleHash('god123'), role: 'god', banned: false, createdAt: '2026-01-01' },
            { id: 'u_admin', email: 'admin@omniversus.app', username: 'Moderator', passHash: simpleHash('admin123'), role: 'admin', banned: false, createdAt: '2026-01-05' },
            { id: 'u_demo', email: 'demo@omniversus.app', username: 'Gezgin', passHash: simpleHash('demo123'), role: 'user', banned: false, createdAt: '2026-02-01' }
          ],
          likesByUser: { guest: [] },
          likeCounts: {}
        };
      }

      let omniDb = null;
      function loadOmniDb() {
        try {
          const parsed = JSON.parse(localStorage.getItem(DB_KEY) || 'null');
          if (parsed && Array.isArray(parsed.users) && parsed.users.length > 0) {
            if (!parsed.likesByUser) parsed.likesByUser = { guest: [] };
            if (!parsed.likeCounts) parsed.likeCounts = {};
            return parsed;
          }
        } catch (e) {}
        const fresh = createDefaultDb();
        try { localStorage.setItem(DB_KEY, JSON.stringify(fresh)); } catch (e) {}
        return fresh;
      }
      function saveOmniDb() {
        try { localStorage.setItem(DB_KEY, JSON.stringify(omniDb)); } catch (e) {}
      }
      omniDb = loadOmniDb();

      function getCurrentUser() {
        try {
          const uid = localStorage.getItem(SESSION_KEY);
          if (!uid) return null;
          const u = omniDb.users.find(function (x) { return x.id === uid; });
          if (!u || u.banned) {
            localStorage.removeItem(SESSION_KEY);
            return null;
          }
          return u;
        } catch (e) { return null; }
      }

      function getActiveActorKey() {
        const u = getCurrentUser();
        return u ? u.id : 'guest';
      }

      window.syncLikeButtons = function () {
        const key = getActiveActorKey();
        const likedList = omniDb.likesByUser[key] || [];
        document.querySelectorAll('[data-like-btn]').forEach(function (btn) {
          const id = btn.getAttribute('data-like-btn');
          const liked = likedList.indexOf(id) !== -1;
          const cnt = omniDb.likeCounts[id] || 0;
          btn.classList.toggle('is-liked', liked);
          btn.setAttribute('aria-pressed', liked ? 'true' : 'false');
          const isDetail = btn.getAttribute('data-like-variant') === 'detail';
          btn.textContent = (liked ? '♥ ' : '♡ ') + (isDetail ? (liked ? 'Beğenildi ' : 'Beğen ') : '') + '(' + cnt + ')';
        });
      };

      window.requireOmniAuth = function (reasonMsg) {
        if (typeof getCurrentUser === 'function' && getCurrentUser()) return true;
        if (typeof openAuthModal === 'function') openAuthModal();
        if (typeof setGuestTab === 'function') setGuestTab('login');
        if (typeof showBoxMsg === 'function' && typeof authFeedback !== 'undefined' && authFeedback) {
          showBoxMsg(authFeedback, reasonMsg || 'Bu işlem için giriş yapmalısınız.', false);
        }
        return false;
      };

      window.toggleOmniLike = function (objId) {
        if (!window.requireOmniAuth('Beğenmek için giriş yapmalısınız.')) return;
        const key = getActiveActorKey();
        if (!omniDb.likesByUser[key]) omniDb.likesByUser[key] = [];
        const list = omniDb.likesByUser[key];
        const idx = list.indexOf(objId);
        if (idx === -1) {
          list.push(objId);
          omniDb.likeCounts[objId] = (omniDb.likeCounts[objId] || 0) + 1;
          if (typeof window.showOmniToast === 'function') window.showOmniToast('♥ Beğenilerinize eklendi!');
        } else {
          list.splice(idx, 1);
          omniDb.likeCounts[objId] = Math.max(0, (omniDb.likeCounts[objId] || 0) - 1);
        }
        saveOmniDb();
        window.syncLikeButtons();
        if (authModal && !authModal.classList.contains('hidden')) renderUserLikesPane();
        if (authModal && !authModal.classList.contains('hidden')) renderAdminPane();
      };

      window.shareOmniObject = function (objId, name) {
        const base = window.location.href.split('#')[0];
        const shareUrl = objId ? (base + '#/nesne/' + objId) : window.location.href;
        const shareTitle = name ? (name + ' | Omniversus') : 'Omniversus';
        const shareText = name
          ? (name + ' hakkında Omniversus Evren Ansiklopedisi içeriğine göz at:')
          : 'Omniversus Evren Ansiklopedisi içeriğine göz at:';

        const isMobile = /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent) ||
          (window.matchMedia && window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 768);

        const openDesktopShareModal = function () {
          const modal = document.getElementById('shareModal');
          if (!modal) return;
          const titleEl = document.getElementById('shareModalTitle');
          const urlInput = document.getElementById('shareUrlInput');
          const copyLabel = document.getElementById('shareCopyLabel');
          if (titleEl) titleEl.textContent = name || 'Omniversus';
          if (urlInput) urlInput.value = shareUrl;
          if (copyLabel) copyLabel.textContent = 'Kopyala';

          const encUrl = encodeURIComponent(shareUrl);
          const encText = encodeURIComponent(shareText);
          const encFull = encodeURIComponent(shareText + ' ' + shareUrl);
          const encTitle = encodeURIComponent(shareTitle);

          const wa = document.getElementById('shareWhatsapp');
          const x = document.getElementById('shareX');
          const tg = document.getElementById('shareTelegram');
          const fb = document.getElementById('shareFacebook');
          const em = document.getElementById('shareEmail');
          if (wa) wa.href = 'https://wa.me/?text=' + encFull;
          if (x) x.href = 'https://twitter.com/intent/tweet?text=' + encText + '&url=' + encUrl;
          if (tg) tg.href = 'https://t.me/share/url?url=' + encUrl + '&text=' + encText;
          if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encUrl;
          if (em) em.href = 'mailto:?subject=' + encTitle + '&body=' + encFull;

          modal.classList.remove('hidden');
        };

        if (isMobile && navigator.share) {
          navigator.share({ title: shareTitle, text: shareText, url: shareUrl }).catch(function (err) {
            if (err && err.name === 'AbortError') return;
            openDesktopShareModal();
          });
          return;
        }
        openDesktopShareModal();
      };

      window.closeShareModal = function () {
        const modal = document.getElementById('shareModal');
        if (modal) modal.classList.add('hidden');
      };

      document.addEventListener('click', function (e) {
        const modal = document.getElementById('shareModal');
        if (!modal || modal.classList.contains('hidden')) return;
        if (e.target === modal || e.target.closest('#closeShareModalBtn')) {
          window.closeShareModal();
          return;
        }
        const copyBtn = e.target.closest('#shareCopyBtn');
        if (copyBtn) {
          const urlInput = document.getElementById('shareUrlInput');
          const copyLabel = document.getElementById('shareCopyLabel');
          const val = urlInput ? urlInput.value : window.location.href;
          const ok = function () {
            if (copyLabel) copyLabel.textContent = 'Kopyalandı ✓';
            if (typeof window.showOmniToast === 'function') window.showOmniToast('🔗 Bağlantı kopyalandı!');
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(val).then(ok).catch(function () {
              try { if (urlInput) { urlInput.select(); document.execCommand('copy'); ok(); } } catch (err) {}
            });
          } else {
            try { if (urlInput) { urlInput.select(); document.execCommand('copy'); ok(); } } catch (err) {}
          }
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          const modal = document.getElementById('shareModal');
          if (modal && !modal.classList.contains('hidden')) {
            window.closeShareModal();
          }
        }
      });

      const authNavBtn = document.getElementById('authNavBtn');
      const authNavLabel = document.getElementById('authNavLabel');
      const authNavRoleDot = document.getElementById('authNavRoleDot');
      const authModal = document.getElementById('authModal');
      const closeAuthModalBtn = document.getElementById('closeAuthModalBtn');
      const authModalTitle = document.getElementById('authModalTitle');
      const authGuestView = document.getElementById('authGuestView');
      const authUserView = document.getElementById('authUserView');
      const authFeedback = document.getElementById('authFeedback');
      const userPanelFeedback = document.getElementById('userPanelFeedback');
      const loginForm = document.getElementById('loginForm');
      const registerForm = document.getElementById('registerForm');
      const forgotForm = document.getElementById('forgotForm');
      const adminTabBtn = document.getElementById('adminTabBtn');
      const signOutBtn = document.getElementById('signOutBtn');
      const editUsernameForm = document.getElementById('editUsernameForm');
      const editUsernameInput = document.getElementById('editUsernameInput');
      const adminSearchInput = document.getElementById('adminSearchInput');
      const exportDbBtn = document.getElementById('exportDbBtn');
      const resetDbBtn = document.getElementById('resetDbBtn');

      function showBoxMsg(el, msg, isError) {
        if (!el) return;
        el.textContent = msg;
        el.className = 'text-xs px-3.5 py-2 rounded-xl border ' + (isError
          ? 'bg-rose-950/50 border-rose-400/50 text-rose-200'
          : 'bg-emerald-950/50 border-emerald-400/50 text-emerald-200');
        el.classList.remove('hidden');
      }

      function syncAuthNav() {
        const u = getCurrentUser();
        if (!authNavLabel) return;
        if (u) {
          authNavLabel.textContent = u.username;
          if (authNavRoleDot) {
            if (u.role === 'god') {
              authNavRoleDot.textContent = 'GOD';
              authNavRoleDot.className = 'px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase role-badge-god';
            } else if (u.role === 'admin') {
              authNavRoleDot.textContent = 'ADMIN';
              authNavRoleDot.className = 'px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase role-badge-admin';
            } else {
              authNavRoleDot.className = 'hidden';
            }
          }
        } else {
          authNavLabel.textContent = 'Giriş Yap';
          if (authNavRoleDot) authNavRoleDot.className = 'hidden';
        }
      }

      function setGuestTab(tab) {
        if (authFeedback) authFeedback.classList.add('hidden');
        document.querySelectorAll('[data-auth-tab]').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-auth-tab') === tab);
        });
        if (loginForm) loginForm.classList.toggle('hidden', tab !== 'login');
        if (registerForm) registerForm.classList.toggle('hidden', tab !== 'register');
        if (forgotForm) forgotForm.classList.toggle('hidden', tab !== 'forgot');
      }

      function setUserTab(tab) {
        if (userPanelFeedback) userPanelFeedback.classList.add('hidden');
        document.querySelectorAll('[data-user-tab]').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-user-tab') === tab);
        });
        document.getElementById('userProfilePane')?.classList.toggle('hidden', tab !== 'profile');
        document.getElementById('userFavoritesPane')?.classList.toggle('hidden', tab !== 'favorites');
        document.getElementById('userLikesPane')?.classList.toggle('hidden', tab !== 'likes');
        document.getElementById('userAdminPane')?.classList.toggle('hidden', tab !== 'admin');
        if (tab === 'favorites') renderUserFavoritesPane();
        if (tab === 'likes') renderUserLikesPane();
        if (tab === 'admin') renderAdminPane();
      }

      function renderUserFavoritesPane() {
        const box = document.getElementById('userFavoritesPane');
        if (!box) return;
        if (favoriteIds.length === 0) {
          box.innerHTML = '<div class="p-6 rounded-xl bg-[#04081d] border border-purple-500/20 text-center text-xs text-slate-400">Henüz favoriniz yok.</div>';
          return;
        }
        box.innerHTML = '';
        favoriteIds.forEach(function (id) {
          const obj = CATALOG.find(function (c) { return c.id === id; });
          if (!obj) return;
          const row = document.createElement('div');
          row.className = 'p-3 rounded-xl bg-[#04081d] border border-purple-500/25 flex items-center justify-between gap-2';
          row.innerHTML = '<div class="min-w-0"><p class="text-xs font-bold text-white truncate">' + obj.nameEn + '</p><p class="text-[11px] text-slate-400 truncate">' + obj.nameTr + '</p></div>';
          const btns = document.createElement('div');
          btns.className = 'flex gap-1.5 shrink-0';
          const go = document.createElement('button');
          go.type = 'button';
          go.className = 'px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white purple-glow-btn cursor-pointer';
          go.textContent = 'Aç';
          go.addEventListener('click', function () { closeModal(authModal); navigateToObject(obj.id); });
          const rm = document.createElement('button');
          rm.type = 'button';
          rm.className = 'px-2.5 py-1 rounded-lg text-[11px] border border-rose-400/35 text-rose-200 cursor-pointer';
          rm.textContent = 'Kaldır';
          rm.addEventListener('click', function () { toggleFavorite(obj.id); renderUserFavoritesPane(); });
          btns.appendChild(go);
          btns.appendChild(rm);
          row.appendChild(btns);
          box.appendChild(row);
        });
      }

      function renderUserLikesPane() {
        const box = document.getElementById('userLikesPane');
        if (!box) return;
        const likedList = omniDb.likesByUser[getActiveActorKey()] || [];
        if (likedList.length === 0) {
          box.innerHTML = '<div class="p-6 rounded-xl bg-[#04081d] border border-purple-500/20 text-center text-xs text-slate-400">Henüz beğendiğiniz bir içerik yok.</div>';
          return;
        }
        box.innerHTML = '';
        likedList.forEach(function (id) {
          const obj = CATALOG.find(function (c) { return c.id === id; });
          if (!obj) return;
          const row = document.createElement('div');
          row.className = 'p-3 rounded-xl bg-[#04081d] border border-purple-500/25 flex items-center justify-between gap-2';
          row.innerHTML = '<div class="min-w-0"><p class="text-xs font-bold text-white truncate">' + obj.nameEn + '</p><p class="text-[11px] text-slate-400 truncate">' + obj.nameTr + '</p></div>';
          const btns = document.createElement('div');
          btns.className = 'flex gap-1.5 shrink-0';
          const go = document.createElement('button');
          go.type = 'button';
          go.className = 'px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white purple-glow-btn cursor-pointer';
          go.textContent = 'Aç';
          go.addEventListener('click', function () { closeModal(authModal); navigateToObject(obj.id); });
          const rm = document.createElement('button');
          rm.type = 'button';
          rm.className = 'px-2.5 py-1 rounded-lg text-[11px] border border-rose-400/35 text-rose-200 cursor-pointer';
          rm.textContent = 'Beğeniyi Kaldır';
          rm.addEventListener('click', function () { window.toggleOmniLike(obj.id); });
          btns.appendChild(go);
          btns.appendChild(rm);
          row.appendChild(btns);
          box.appendChild(row);
        });
      }

      function renderAdminPane() {
        const me = getCurrentUser();
        if (!me || (me.role !== 'admin' && me.role !== 'god')) return;
        const isGod = me.role === 'god';
        document.getElementById('godAdminActions')?.classList.toggle('hidden', !isGod);

        const statsGrid = document.getElementById('adminStatsGrid');
        const totalLikes = Object.values(omniDb.likeCounts).reduce(function (a, b) { return a + (b || 0); }, 0);
        const bannedCount = omniDb.users.filter(function (u) { return u.banned; }).length;
        const adminCount = omniDb.users.filter(function (u) { return u.role === 'admin' || u.role === 'god'; }).length;
        if (statsGrid) {
          statsGrid.innerHTML =
            '<div class="p-3 rounded-xl bg-[#04081d] border border-purple-500/25"><p class="text-[10px] text-slate-400">Kullanıcı</p><p class="text-lg font-bold text-white">' + omniDb.users.length + '</p></div>' +
            '<div class="p-3 rounded-xl bg-[#04081d] border border-purple-500/25"><p class="text-[10px] text-slate-400">Yetkili</p><p class="text-lg font-bold text-purple-300">' + adminCount + '</p></div>' +
            '<div class="p-3 rounded-xl bg-[#04081d] border border-purple-500/25"><p class="text-[10px] text-slate-400">Yasaklı</p><p class="text-lg font-bold text-rose-300">' + bannedCount + '</p></div>' +
            '<div class="p-3 rounded-xl bg-[#04081d] border border-purple-500/25"><p class="text-[10px] text-slate-400">Toplam Beğeni</p><p class="text-lg font-bold text-amber-300">' + totalLikes + '</p></div>';
        }
        const hint = document.getElementById('adminPermissionsHint');
        if (hint) {
          hint.textContent = isGod
            ? '👑 God Admin Yetkisi: Tüm kullanıcıların rolünü değiştirebilir, yasaklayabilir, şifre sıfırlayabilir, hesap silebilir ve veritabanını dışa aktarabilirsiniz.'
            : '🛡️ Normal Admin Yetkisi: Standart kullanıcıları görüntüleyip yasaklayabilirsiniz. Admin veya God Admin hesaplarına müdahale edemezsiniz.';
        }

        const listEl = document.getElementById('adminUsersList');
        if (!listEl) return;
        const q = (adminSearchInput ? adminSearchInput.value : '').trim().toLowerCase();
        const filtered = omniDb.users.filter(function (u) {
          return !q || u.username.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
        });
        listEl.innerHTML = '';
        filtered.forEach(function (u) {
          const card = document.createElement('div');
          card.className = 'p-3 rounded-xl bg-[#04081d] border border-purple-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5';
          const roleCls = u.role === 'god' ? 'role-badge-god' : (u.role === 'admin' ? 'role-badge-admin' : 'role-badge-user');
          card.innerHTML =
            '<div class="min-w-0">' +
              '<div class="flex flex-wrap items-center gap-1.5">' +
                '<span class="text-xs font-bold text-white">' + u.username + '</span>' +
                '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ' + roleCls + '">' + u.role + '</span>' +
                (u.banned ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-900/60 border border-rose-400/50 text-rose-200">YASAKLI</span>' : '') +
              '</div>' +
              '<p class="text-[11px] text-slate-400 truncate">' + u.email + '</p>' +
            '</div>';

          const ctrl = document.createElement('div');
          ctrl.className = 'flex flex-wrap items-center gap-1.5 shrink-0';
          const canBan = (isGod && u.id !== me.id) || (!isGod && u.role === 'user');
          if (isGod && u.id !== me.id) {
            const roleSel = document.createElement('select');
            roleSel.className = 'px-2 py-1 rounded-lg bg-[#080f30] border border-purple-500/35 text-[11px] text-white cursor-pointer';
            ['user', 'admin', 'god'].forEach(function (r) {
              const op = document.createElement('option');
              op.value = r;
              op.textContent = r.toUpperCase();
              if (u.role === r) op.selected = true;
              roleSel.appendChild(op);
            });
            roleSel.addEventListener('change', function () {
              u.role = roleSel.value;
              saveOmniDb();
              renderAdminPane();
              showBoxMsg(userPanelFeedback, u.username + ' rolü ' + u.role.toUpperCase() + ' olarak güncellendi.', false);
            });
            ctrl.appendChild(roleSel);
          }
          if (canBan) {
            const banBtn = document.createElement('button');
            banBtn.type = 'button';
            banBtn.className = 'px-2.5 py-1 rounded-lg text-[10px] font-semibold border cursor-pointer ' + (u.banned
              ? 'border-emerald-400/40 text-emerald-200 hover:bg-emerald-950/50'
              : 'border-amber-400/40 text-amber-200 hover:bg-amber-950/50');
            banBtn.textContent = u.banned ? 'Yasağı Kaldır' : 'Yasakla';
            banBtn.addEventListener('click', function () {
              u.banned = !u.banned;
              saveOmniDb();
              renderAdminPane();
            });
            ctrl.appendChild(banBtn);
          }
          if (isGod && u.id !== me.id) {
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'px-2.5 py-1 rounded-lg text-[10px] font-semibold border border-rose-400/40 text-rose-200 hover:bg-rose-950/60 cursor-pointer';
            delBtn.textContent = 'Sil';
            delBtn.addEventListener('click', function () {
              omniDb.users = omniDb.users.filter(function (x) { return x.id !== u.id; });
              delete omniDb.likesByUser[u.id];
              saveOmniDb();
              renderAdminPane();
              showBoxMsg(userPanelFeedback, u.username + ' hesabı silindi.', false);
            });
            ctrl.appendChild(delBtn);
          }
          card.appendChild(ctrl);
          listEl.appendChild(card);
        });
      }

      function openAuthModal() {
        const u = getCurrentUser();
        if (u) {
          if (authGuestView) authGuestView.classList.add('hidden');
          if (authUserView) authUserView.classList.remove('hidden');
          if (authModalTitle) authModalTitle.textContent = 'Hoş geldin, ' + u.username;
          const ed = document.getElementById('profileEmailDisplay');
          if (ed) ed.textContent = u.email;
          const av = document.getElementById('profileAvatarInitial');
          if (av) av.textContent = (u.username || 'U').charAt(0).toUpperCase();
          const qs = document.getElementById('profileQuickStats');
          if (qs) {
            const lc = (omniDb.likesByUser[u.id] || []).length;
            qs.textContent = favoriteIds.length + ' Favori • ' + lc + ' Beğeni';
          }
          if (editUsernameInput) editUsernameInput.value = u.username;
          const rb = document.getElementById('profileRoleBadge');
          if (rb) {
            rb.textContent = u.role.toUpperCase();
            rb.className = 'px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ' + (u.role === 'god' ? 'role-badge-god' : (u.role === 'admin' ? 'role-badge-admin' : 'role-badge-user'));
          }
          if (adminTabBtn) adminTabBtn.classList.toggle('hidden', u.role !== 'admin' && u.role !== 'god');
          setUserTab('profile');
        } else {
          if (authUserView) authUserView.classList.add('hidden');
          if (authGuestView) authGuestView.classList.remove('hidden');
          if (authModalTitle) authModalTitle.textContent = 'Giriş Yap veya Kayıt Ol';
          setGuestTab('login');
        }
        openModal(authModal);
      }

      document.querySelectorAll('[data-toggle-pass]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const inp = document.getElementById(btn.getAttribute('data-toggle-pass'));
          if (!inp) return;
          const show = inp.type === 'password';
          inp.type = show ? 'text' : 'password';
          btn.textContent = show ? '🙈' : '👁';
        });
      });
      if (authNavBtn) authNavBtn.addEventListener('click', openAuthModal);
      if (closeAuthModalBtn) closeAuthModalBtn.addEventListener('click', function () { closeModal(authModal); });
      if (authModal) authModal.addEventListener('click', function (e) { if (e.target === authModal) closeModal(authModal); });

      document.querySelectorAll('[data-auth-tab]').forEach(function (b) {
        b.addEventListener('click', function () { setGuestTab(b.getAttribute('data-auth-tab')); });
      });
      document.querySelectorAll('[data-user-tab]').forEach(function (b) {
        b.addEventListener('click', function () { setUserTab(b.getAttribute('data-user-tab')); });
      });
      document.querySelectorAll('[data-demo-fill]').forEach(function (b) {
        b.addEventListener('click', function () {
          const parts = b.getAttribute('data-demo-fill').split('|');
          setGuestTab('login');
          const em = document.getElementById('loginEmail');
          const pw = document.getElementById('loginPassword');
          if (em) em.value = parts[0];
          if (pw) pw.value = parts[1];
        });
      });

      if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const email = (document.getElementById('loginEmail')?.value || '').trim().toLowerCase();
          const pass = document.getElementById('loginPassword')?.value || '';
          const user = omniDb.users.find(function (u) { return u.email.toLowerCase() === email; });
          if (!user || user.passHash !== simpleHash(pass)) {
            showBoxMsg(authFeedback, 'E-posta veya şifre hatalı.', true);
            return;
          }
          if (user.banned) {
            showBoxMsg(authFeedback, 'Bu hesap yönetici tarafından yasaklanmış.', true);
            return;
          }
          try { localStorage.setItem(SESSION_KEY, user.id); } catch (err) {}
          syncAuthNav();
          window.syncLikeButtons();
          openAuthModal();
          if (typeof window.showOmniToast === 'function') window.showOmniToast('Hoş geldin, ' + user.username + '!');
        });
      }

      if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const username = (document.getElementById('regUsername')?.value || '').trim();
          const email = (document.getElementById('regEmail')?.value || '').trim().toLowerCase();
          const pass = document.getElementById('regPassword')?.value || '';
          if (omniDb.users.some(function (u) { return u.email.toLowerCase() === email; })) {
            showBoxMsg(authFeedback, 'Bu e-posta zaten kayıtlı.', true);
            return;
          }
          const newUser = {
            id: 'u_' + Date.now(),
            email: email,
            username: username,
            passHash: simpleHash(pass),
            role: 'user',
            banned: false,
            createdAt: new Date().toISOString().slice(0, 10)
          };
          omniDb.users.push(newUser);
          omniDb.likesByUser[newUser.id] = [];
          saveOmniDb();
          try { localStorage.setItem(SESSION_KEY, newUser.id); } catch (err) {}
          syncAuthNav();
          window.syncLikeButtons();
          openAuthModal();
          if (typeof window.showOmniToast === 'function') window.showOmniToast('Hesabınız oluşturuldu!');
        });
      }

      if (forgotForm) {
        forgotForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const email = (document.getElementById('forgotEmail')?.value || '').trim().toLowerCase();
          const newPass = document.getElementById('forgotNewPass')?.value || '';
          const user = omniDb.users.find(function (u) { return u.email.toLowerCase() === email; });
          if (!user) {
            showBoxMsg(authFeedback, 'Bu e-posta adresine kayıtlı kullanıcı bulunamadı.', true);
            return;
          }
          user.passHash = simpleHash(newPass);
          saveOmniDb();
          setGuestTab('login');
          const em = document.getElementById('loginEmail');
          if (em) em.value = email;
          showBoxMsg(authFeedback, 'Şifre güncellendi! Yeni şifrenizle giriş yapabilirsiniz.', false);
        });
      }

      if (signOutBtn) {
        signOutBtn.addEventListener('click', function () {
          try { localStorage.removeItem(SESSION_KEY); } catch (err) {}
          syncAuthNav();
          window.syncLikeButtons();
          closeModal(authModal);
          if (typeof window.showOmniToast === 'function') window.showOmniToast('Çıkış yapıldı.');
        });
      }

      if (editUsernameForm) {
        editUsernameForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const u = getCurrentUser();
          if (!u) return;
          const nextName = (editUsernameInput?.value || '').trim();
          if (nextName.length < 2) return;
          u.username = nextName;
          saveOmniDb();
          syncAuthNav();
          if (authModalTitle) authModalTitle.textContent = 'Hoş geldin, ' + u.username;
          showBoxMsg(userPanelFeedback, 'Kullanıcı adınız güncellendi!', false);
        });
      }

      if (adminSearchInput) adminSearchInput.addEventListener('input', renderAdminPane);

      if (exportDbBtn) {
        exportDbBtn.addEventListener('click', function () {
          const blob = new Blob([JSON.stringify(omniDb, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'omniversus-db.json';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        });
      }

      if (resetDbBtn) {
        resetDbBtn.addEventListener('click', function () {
          omniDb = createDefaultDb();
          saveOmniDb();
          syncAuthNav();
          window.syncLikeButtons();
          renderAdminPane();
          showBoxMsg(userPanelFeedback, 'Veritabanı varsayılan demo haline sıfırlandı.', false);
        });
      }

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && authModal && !authModal.classList.contains('hidden')) {
          closeModal(authModal);
        }
      });

      syncAuthNav();

      renderCategoryDirectory();
      renderFilterBar();
      renderCatalog();
      window.syncLikeButtons();

      // =========================================================================
      // MARVEL EVRENİ VERİ SETİ (2 KEZ DOĞRULANMIŞ KRONOLOJİ, KARAKTER & MCU)
      // =========================================================================
      const MARVEL_CHAR_CATS = [
        { id: 'all', label: 'Tümü' },
        { id: 'cosmic', label: 'Kozmik Varlıklar' },
        { id: 'avengers', label: 'Avengers & Dünya Koruyucuları' },
        { id: 'mutants', label: 'Mutantlar & X-Men' },
        { id: 'street', label: 'Sokak Kahramanları' },
        { id: 'antihero', label: 'Anti-Kahramanlar' },
        { id: 'villains', label: 'Büyük Kötüler' }
      ];

      const MARVEL_CHARACTERS = [
      {
            "id": "m-toaa",
            "cat": "cosmic",
            "name": "One-Above-All",
            "badge": "Mutlak Varlık",
            "debut": "Sensational Spider-Man #40 (2007)",
            "tier": "Seviye 1 — Mutlak",
            "desc": "Tüm çoklu evrenin üzerindeki yaratıcı ve nihai güç.",
            "origin": "Marvel kozmolojisinde zamanın, uzayın ve tüm paralel gerçekliklerin ötesinde konumlanan yüce yaratıcıdır. Genellikle doğrudan müdahale etmez; yalnızca evrensel dengenin tamamen sarsıldığı anlarda sembolik olarak görünür. Bu başlangıç, One-Above-All karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Fantastic Four ekibiyle yaşadığı kısa buluşmada (Fantastic Four #511) ve Spider-Man’in duygusal bir kırılma yaşadığı dönemde doğrudan rehberlik sunarak yaşamın ve umudun anlamını vurgulamıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, One-Above-All’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Sınırsız gerçeklik yaratma, her şeyi bilme ve çoklu evren çapında mutlak otorite.",
            "stats": [
                  100,
                  100,
                  100,
                  100,
                  100
            ],
            "legacy": "One-Above-All, ilk çıkış tarihi olan Sensational Spider-Man #40 (2007) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 1 — mutlak ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Birçok çizgi roman okuru, One-Above-All’un doğrudan Jack Kirby ve Stan Lee’nin kurgusal yansıması olduğunu ve Fantastic Four #511’deki görünümünün yaratıcıların eserlerine bıraktığı bir imza niteliği taşıdığını savunur."
      },
      {
            "id": "m-tribunal",
            "cat": "cosmic",
            "name": "Living Tribunal",
            "badge": "Kozmik Yargıç",
            "debut": "Strange Tales #157 (1967)",
            "tier": "Seviye 1 — Mutlak",
            "desc": "Çoklu evrenin dengesini koruyan üç yüzlü kozmik yargıç.",
            "origin": "Tüm alternatif evrenlerde ayrı ayrı kopyaları olmayan, bütün çoklu evrende tek bir varlık olarak varlığını sürdüren kozmik hakemdir. Üç yüzü eşitlik, gereklilik ve intikamı temsil eder. Bu başlangıç, Living Tribunal karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Sonsuzluk Eldiveni krizinde Adam Warlock’un taşları birlikte kullanmasını sınırlamış; 2015 Secret Wars öncesinde ise Beyonders’ın tehdidine karşı tüm evrenleri savunurken düşmüş ve ardından yeniden oluşmuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Living Tribunal’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Tüm boyutlarda karar alma, evrensel yasaları geçersiz kılma ve Sonsuzluk Taşları’nın gücünü bastırma.",
            "stats": [
                  98,
                  97,
                  98,
                  95,
                  99
            ],
            "legacy": "Living Tribunal, ilk çıkış tarihi olan Strange Tales #157 (1967) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 1 — mutlak ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Forumlarda en çok tartışılan fikir, Living Tribunal’ın Beyonders tarafından devrilmesinden sonra Sekizinci Kozmos’ta çok daha seçici davranmasının sebebinin ‘serbest iradenin çoklu evreni kurtarmadaki rolünü’ test etmek olmasıdır."
      },
      {
            "id": "m-eternity",
            "cat": "cosmic",
            "name": "Eternity",
            "badge": "Evrenin Ruhu",
            "debut": "Strange Tales #138 (1965)",
            "tier": "Seviye 1 — Kozmik",
            "desc": "Evrendeki tüm yaşamın ve zamanın somutlaşmış hali.",
            "origin": "Yedinci Kozmos doğduğunda uzay-zamanın toplam bilinci olarak ortaya çıkmıştır. Kardeşi Infinity uzayı, kendisi ise zamanı ve yaşam döngüsünü temsil eder. Bu başlangıç, Eternity karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Doctor Strange’i sıkça kozmik tehditlere karşı uyarmış; Kesişimler (Incursions) krizinde büyük yara almış ve Sekizinci Kozmos’un yeniden doğuşuyla tekrar şekillenmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Eternity’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Evrenin tüm madde ve zaman dokusuna hükmetme, sonsuz kozmik farkındalık.",
            "stats": [
                  97,
                  96,
                  95,
                  92,
                  99
            ],
            "legacy": "Eternity, ilk çıkış tarihi olan Strange Tales #138 (1965) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 1 — kozmik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Hayran teorilerine göre Eternity’nin zincire vurulması (Ultimates serisi), evrenin her yeniden doğuşunda zamanın aslında daha kırılgan hale geldiğini ve gelecekteki büyük krizlerin habercisi olduğunu gösterir."
      },
      {
            "id": "m-galactus",
            "cat": "cosmic",
            "name": "Galactus",
            "badge": "Gezegen Yiyen",
            "debut": "Fantastic Four #48 (1966)",
            "tier": "Seviye 2 — Kozmik",
            "desc": "Önceki evrenden sağ kalarak kozmik dengeyi koruyan dev varlık.",
            "origin": "Altıncı Kozmos’un son gezegeni Taa’da yaşayan bilim insanı Galan, evrenin çöküşünde kozmik bilinçle birleşerek hayatta kalır ve milyarlarca yıl sonra yeni evrende Galactus olarak uyanır. Bu başlangıç, Galactus karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Silver Surfer’ı elçisi yapıp Dünya’yı tüketmeye geldiğinde Fantastic Four ve Watcher’ın müdahalesiyle durdurulmuştur. Daha sonraki dönemlerde hem yıkıcı hem de kozmik düzenin vazgeçilmez bir parçası olarak anlatılmıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Galactus’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Kozmik Güç manipülasyonu, boyut değiştirme, gezegen enerjisi emme ve elçi yaratma.",
            "stats": [
                  92,
                  93,
                  88,
                  78,
                  95
            ],
            "legacy": "Galactus, ilk çıkış tarihi olan Fantastic Four #48 (1966) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2 — kozmik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En popüler kozmik teori, Galactus’un aslında bir yok edici değil, bir sonraki evrenin (Dokuzuncu Kozmos) doğumunu mümkün kılacak enerjiyi depolayan bir ‘kozmos tohumu’ olduğu yönündedir."
      },
      {
            "id": "m-surfer",
            "cat": "cosmic",
            "name": "Silver Surfer (Norrin Radd)",
            "badge": "Kozmik Elçi",
            "debut": "Fantastic Four #48 (1966)",
            "tier": "Seviye 2 — Kozmik",
            "desc": "Gezegenini kurtarmak için Kozmik Güç’ün elçisi olan gezgin.",
            "origin": "Zenn-La gezegeninde yaşayan gökbilimci Norrin Radd, gezegenini Galactus’un açlığından kurtarmak için sonsuzluk boyunca ona yeni dünyalar bulma sözü verir ve gümüş kozmik zırha kavuşur. Bu başlangıç, Silver Surfer (Norrin Radd) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Dünya’ya geldiğinde insanlığın vicdanını görüp Galactus’a karşı çıkmış, bu nedenle uzun süre Dünya’da hapsedilmiştir. Özgürlüğüne kavuştuktan sonra evrenin dört bir yanında büyük savaşlarda yer almıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Silver Surfer’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Işık hızını aşan uçuş, enerji emme/yansıtma, moleküler düzenleme ve sörf tahtasıyla madde kontrolü.",
            "stats": [
                  86,
                  88,
                  82,
                  96,
                  89
            ],
            "legacy": "Silver Surfer, ilk çıkış tarihi olan Fantastic Four #48 (1966) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2 — kozmik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Okurlar arasında Silver Surfer’ın Kozmik Güç’ü yalnızca ulaşım ve saldırı için değil, gezegenlerin ruhsal dengesini sezmek için kullandığı ve Worthy (Mjolnir’i kaldırmaya layık) olan en nadir varlıklardan biri olduğu öne sürülür."
      },
      {
            "id": "m-watcher",
            "cat": "cosmic",
            "name": "Uatu the Watcher",
            "badge": "Gözlemci",
            "debut": "Fantastic Four #13 (1963)",
            "tier": "Seviye 2 — Kozmik",
            "desc": "Dünya’yı Ay’dan izleyen ama müdahale etmeme yeminli kadim varlık.",
            "origin": "Evrendeki medeniyetlere geçmişte erken teknoloji vererek felakete yol açan Watcher ırkı, bu hatadan sonra yalnızca gözlem yapma yemini etti. Uatu, Dünya ve çevresinden sorumludur. Bu başlangıç, Uatu the Watcher karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Yeminini bozduğu en ünlü anlardan biri Galactus’un gelişinde Fantastic Four’a yardım etmesidir. Pek çok kozmik krizde sessiz tanık ya da son çare uyarıcı olmuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Uatu the Watcher’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Zaman ve paralel evrenleri gözlemleme, telepati, enerji projeksiyonu ve ileri boyut teknolojisi.",
            "stats": [
                  84,
                  88,
                  97,
                  76,
                  91
            ],
            "legacy": "Uatu the Watcher, ilk çıkış tarihi olan Fantastic Four #13 (1963) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2 — kozmik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Popüler sinema ve çizgi roman teorisi, Stan Lee’nin tüm film görünümlerinin aslında Watcher’lara bilgi taşıyan bir gözlemci muhbirine ait olduğu fikridir; James Gunn bu hayran teorisinden esinlenerek GOTG Vol. 2 sahnesini eklemiştir."
      },
      {
            "id": "m-warlock",
            "cat": "cosmic",
            "name": "Adam Warlock",
            "badge": "Ruh Taşı Koruyucusu",
            "debut": "Fantastic Four #66 (1967)",
            "tier": "Seviye 2 — Kozmik",
            "desc": "Enclave bilim insanlarının yarattığı, Ruh Taşı’yla özdeşleşen kozmik kahraman.",
            "origin": "Kusursuz insan olarak yapay bir kozada yaratılan varlık (ilk adıyla Him), Dünya’yı terk ederek uzaya açılır ve High Evolutionary tarafından Ruh Taşı’nın koruyucusu ilan edilir. Bu başlangıç, Adam Warlock karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Thanos’un Sonsuzluk Eldiveni’ni ele geçirdiği 1991 krizinde tüm kahramanları organize ederek dengeyi sağlamış ve Infinity Watch ekibini kurmuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Adam Warlock’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Kozmik enerji manipülasyonu, rejenerasyon kozası, Ruh Taşı bağlantısı ve ileri strateji.",
            "stats": [
                  84,
                  86,
                  86,
                  82,
                  90
            ],
            "legacy": "Adam Warlock, ilk çıkış tarihi olan Fantastic Four #66 (1967) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2 — kozmik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Kozmik okurlar, Adam Warlock’un her yeniden doğuşunda (kozasından çıktığında) kişiliğinin hafifçe farklılaşmasının onu hem en büyük kurtarıcı hem de Magus gibi en tehlikeli tehdide dönüştüren denge unsuru olduğunu tartışır."
      },
      {
            "id": "m-captainmarvel",
            "cat": "cosmic",
            "name": "Captain Marvel (Carol Danvers)",
            "badge": "Kozmik Savaşçı",
            "debut": "Marvel Super-Heroes #13 (1968)",
            "tier": "Seviye 2–3 — Kozmik",
            "desc": "Kree enerjisiyle güçlenmiş pilot ve Avengers’ın ağır kozmik savunucusu.",
            "origin": "ABD Hava Kuvvetleri pilotu Carol Danvers, Kree savaşçısı Mar-Vell ile yaşadığı enerji kazasında genetik olarak Kree-insan melezine dönüşür. Ms. Marvel kimliğinden sonra Captain Marvel adını alır. Bu başlangıç, Captain Marvel (Carol Danvers) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Kozmik tehditlere karşı Dünya ve galaksiler arası diplomasi hattında kilit rol oynamış; Civil War II (2016) olaylarında geleceği öngörme konusunda Tony Stark ile karşı karşıya gelmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Captain Marvel’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Foton enerji patlamaları, ışık hızına yakın uçuş, enerji soğurma (Binary formu) ve yüksek dayanıklılık.",
            "stats": [
                  88,
                  87,
                  74,
                  92,
                  86
            ],
            "legacy": "Captain Marvel, ilk çıkış tarihi olan Marvel Super-Heroes #13 (1968) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — kozmik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "MCU forumlarında Captain Marvel’ın Civil War II’deki katı tutumunun, çoklu evreni tehdit eden bir Kesişim (Incursion) öncesinde büyük kayıplar yaşamış olmasından kaynaklanabileceği düşünülür."
      },
      {
            "id": "m-nova",
            "cat": "cosmic",
            "name": "Nova (Richard Rider)",
            "badge": "Nova Birliği",
            "debut": "The Man Called Nova #1 (1976)",
            "tier": "Seviye 2–3 — Kozmik",
            "desc": "Galaktik polis gücü Nova Corps’un tüm enerjisini taşıyan Dünyalı kahraman.",
            "origin": "New Yorklu lise öğrencisi Richard Rider, ölmekte olan Xandarlı bir subaydan Nova gücünü devralır. Zamanla sıradan bir gençten galaksinin en güvenilir komutanlarından birine dönüşür. Bu başlangıç, Nova (Richard Rider) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Annihilation (2006) savaşında tüm Nova Birliği yok edildiğinde bütün Worldmind enerjisini tek başına üstlenerek kozmik cephenin liderliğini yapmıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Nova’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Gravimetrik uçuş, enerji kalkanları, yıldızlararası navigasyon ve Xandar Worldmind desteği.",
            "stats": [
                  83,
                  84,
                  78,
                  90,
                  84
            ],
            "legacy": "Nova, ilk çıkış tarihi olan The Man Called Nova #1 (1976) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — kozmik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Pek çok hayran, Infinity War’ın aslında Xandar’ın Thanos tarafından yok edilmesi ve Richard Rider’ın (Nova) hayatta kalan tek üye olarak Dünya’yı uyarmasıyla başlamasının planlandığını ancak hikâye yoğunluğu nedeniyle ertelendiğini savunur."
      },
      {
            "id": "m-cap",
            "cat": "avengers",
            "name": "Captain America (Steve Rogers)",
            "badge": "Lider & Stratejist",
            "debut": "Captain America Comics #1 (1941)",
            "tier": "Seviye 4 — Süper İnsan",
            "desc": "İkinci Dünya Savaşı’nın simgesi ve Avengers’ın ahlaki pusulası.",
            "origin": "Zayıf bünyeli ama sarsılmaz iradeli Brooklynli Steve Rogers, Süper Asker Serumu ile insan potansiyelinin zirvesine ulaşır. Savaşın sonunda okyanusta donar ve onlarca yıl sonra Avengers tarafından bulunur. Bu başlangıç, Captain America (Steve Rogers) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Modern dünyada özgürlük ile güvenlik arasındaki çatışmalarda (Civil War 2006) ilkelerinden ödün vermeyen duruşuyla bilinir. Kalkanını zaman zaman Sam Wilson ve Bucky Barnes gibi güvendiği müttefiklere devretmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Captain America’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Zirve insan gücü, hız, dayanıklılık, eşsiz taktik zekâ ve vibranyum kalkan ustalığı.",
            "stats": [
                  46,
                  58,
                  78,
                  52,
                  22
            ],
            "legacy": "Captain America, ilk çıkış tarihi olan Captain America Comics #1 (1941) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — süper i̇nsan ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Endgame sonrası en çok konuşulan teori, yaşlı Steve Rogers’ın ya Gizli Savaşlar öncesi gençleştirilerek (Smart Hulk’un zaman/yaş teknolojisiyle) geri döneceği ya da Ay’daki gizli bir üste gözlemci olarak yaşamaya devam ettiğidir."
      },
      {
            "id": "m-ironman",
            "cat": "avengers",
            "name": "Iron Man (Tony Stark)",
            "badge": "Dâhi Mühendis",
            "debut": "Tales of Suspense #39 (1963)",
            "tier": "Seviye 3–4 — Teknoloji",
            "desc": "Silah üreticisinden küresel koruyucuya dönüşen zırhlı dâhi.",
            "origin": "Milyarder mühendis Tony Stark, bir saldırı sonrası göğsüne saplanan şarapnelin kalbine ulaşmasını önlemek için ilk zırhını tutsaklıkta üretir. Kurtulduktan sonra teknolojisini dünyayı korumaya adar. Bu başlangıç, Iron Man (Tony Stark) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Avengers’ın kurucu üyelerinden biridir. Civil War döneminde Süper Kahraman Kayıt Yasası’nı savunmuş, Extremis ve Bleeding Edge gibi devrimci zırh teknolojileri geliştirmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Iron Man’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "İleri zırh sistemleri, uçuş, enerji ışınları, yapay zekâ ve olağanüstü mühendislik dehası.",
            "stats": [
                  74,
                  74,
                  97,
                  72,
                  58
            ],
            "legacy": "Iron Man, ilk çıkış tarihi olan Tales of Suspense #39 (1963) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3–4 — teknoloji ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Reddit’te yıllarca konuşulan ‘Tony’nin sol kolundaki kronik ağrı’ teorisi onun Sonsuzluk Eldiveni’ni kullanacağına işaret olarak görüldü. Yeni Doomsday teorileri ise Doctor Doom’un Tony’nin suretini kullanarak kahramanların güvenini suistimal edeceğini tartışıyor."
      },
      {
            "id": "m-thor",
            "cat": "avengers",
            "name": "Thor Odinson",
            "badge": "Gök Gürültüsü Tanrısı",
            "debut": "Journey into Mystery #83 (1962)",
            "tier": "Seviye 2–3 — Tanrısal",
            "desc": "Asgard prensi, Mjolnir’in layık taşıyıcısı ve kadim savaşçı.",
            "origin": "Odin’in kibirli oğlu Thor, alçakgönüllülüğü öğrenmesi için babası tarafından insan formunda (Donald Blake) Dünya’ya gönderilir. Mjolnir’i yeniden kaldırdığında hem gücüne hem sorumluluğuna kavuşur. Bu başlangıç, Thor Odinson karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Hem Asgard’ın hem Dünya’nın (Midgard) koruyucusudur. Ragnarök döngülerini kırmış, God Butcher tehdidiyle yüzleşmiş ve zaman zaman Asgard tahtının sorumluluğunu üstlenmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Thor Odinson’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Hava ve yıldırım kontrolü, ölümsüze yakın dayanıklılık, boyutlar arası yolculuk ve Uru silah ustalığı.",
            "stats": [
                  91,
                  92,
                  68,
                  82,
                  84
            ],
            "legacy": "Thor Odinson, ilk çıkış tarihi olan Journey into Mystery #83 (1962) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — tanrısal ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En sevilen teorilerden biri, Thor’un zamanla Odinforce’u tam anlamıyla benimseyip Rune King Thor seviyesine ulaşarak yaklaşan çoklu evren savaşında tanrısal dengeyi koruyacağıdır."
      },
      {
            "id": "m-hulk",
            "cat": "avengers",
            "name": "Hulk (Bruce Banner)",
            "badge": "Gama Gücü",
            "debut": "The Incredible Hulk #1 (1962)",
            "tier": "Seviye 2–3 — Fiziksel Zirve",
            "desc": "Öfkesi arttıkça gücü sınırsızca yükselen gama canavarı.",
            "origin": "Nükleer fizikçi Dr. Bruce Banner, bir gama bombası testinde genci kurtarmak için patlama alanına atlar. Hayatta kalır fakat yüksek adrenalin ve öfke anlarında yeşil dev Hulk’a dönüşmeye başlar. Bu başlangıç, Hulk (Bruce Banner) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Planet Hulk ve World War Hulk (2006–2007) hikâyelerinde Sakaar’da gladyatörlüktan krallığa yükselmiş, Immortal Hulk serisiyle ise gama gücünün karanlık doğası yeniden keşfedilmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Hulk’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Sınırsız fiziksel güç artışı, hızlı iyileşme, radyasyon direnci ve yüksek sıçrama.",
            "stats": [
                  95,
                  95,
                  74,
                  62,
                  55
            ],
            "legacy": "Hulk, ilk çıkış tarihi olan The Incredible Hulk #1 (1962) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — fiziksel zirve ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Immortal Hulk ve sinema teorilerine göre Hulk’un öfkesi aslında Bruce Banner’ın bastırdığı çocukluk travmalarını yönetmek için kurduğu çok katmanlı bir savunma mekanizmasıdır; ‘Smart Hulk’ da bu yüzden kalıcı olmayabilir."
      },
      {
            "id": "m-widow",
            "cat": "avengers",
            "name": "Black Widow (Natasha Romanoff)",
            "badge": "Gizli Ajan",
            "debut": "Tales of Suspense #52 (1964)",
            "tier": "Seviye 5 — Taktik & Casusluk",
            "desc": "Kırmızı Oda geçmişini geride bırakıp Avengers’a katılan usta casus.",
            "origin": "Çocuk yaşta Kırmızı Oda programında eğitilen Natasha Romanoff, başlangıçta Sovyet ajanı olarak görev yapar. Daha sonra geçmişinin yükünden kurtulmak için taraf değiştirip S.H.I.E.L.D. ve Avengers’a katılır. Bu başlangıç, Black Widow (Natasha Romanoff) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Soğuk Savaş casusluğundan modern küresel krizlere kadar en zorlu gizli operasyonlarda yer almış, takımın stratejik ve duygusal dengesini korumuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Black Widow’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Usta yakın dövüş, sızma, çoklu dil/silah uzmanlığı ve yavaşlatılmış yaşlanma.",
            "stats": [
                  34,
                  42,
                  80,
                  58,
                  14
            ],
            "legacy": "Black Widow, ilk çıkış tarihi olan Tales of Suspense #52 (1964) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 5 — taktik & casusluk ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Hayranlar, Natasha’nın Vormir’deki fedakârlığının farklı bir evrendeki varyantla (ör. What If...? veya Secret Wars Battleworld) tekrar gündeme gelebileceğini ancak asıl mirasının Yelena üzerinden devam ettiğini vurgular."
      },
      {
            "id": "m-hawkeye",
            "cat": "avengers",
            "name": "Hawkeye (Clint Barton)",
            "badge": "Keskin Nişancı",
            "debut": "Tales of Suspense #57 (1964)",
            "tier": "Seviye 5 — Taktik",
            "desc": "Süper gücü olmadan tanrılarla omuz omuza savaşan okçu.",
            "origin": "Sirkte büyüyen yetim Clint Barton, okçulukta kusursuz bir yetenek geliştirir. Kısa bir yanlış anlaşılmanın ardından Captain America’nın güveniyle Avengers’ın çekirdek kadrosuna katılır. Bu başlangıç, Hawkeye (Clint Barton) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "West Coast Avengers liderliği yapmış, zaman zaman Ronin kimliğiyle daha sert bir yola girmiş ve genç okçu Kate Bishop’a akıl hocalığı yapmıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Hawkeye’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Kusursuz isabet, özel mekanik ok çeşitliliği, akrobasi ve yüksek saha farkındalığı.",
            "stats": [
                  30,
                  38,
                  68,
                  52,
                  12
            ],
            "legacy": "Hawkeye, ilk çıkış tarihi olan Tales of Suspense #57 (1964) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 5 — taktik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "MCU takipçileri arasında ‘Hawkeye’ın olmadığı her büyük savaş kaybedilir’ esprili teorisi oldukça popülerdir; çünkü Avengers (2012) ve Endgame’de (2019) takımı zafere taşıyan kilit anlarda sahnede Clint vardır."
      },
      {
            "id": "m-wanda",
            "cat": "avengers",
            "name": "Scarlet Witch (Wanda Maximoff)",
            "badge": "Kaos Büyüsü",
            "debut": "X-Men #4 (1964)",
            "tier": "Seviye 2 — Gerçeklik Bükücü",
            "desc": "Olasılık ve kaos büyüsüyle gerçekliği yeniden yazabilen Nexus varlık.",
            "origin": "Transia’da büyüyen ikizlerden Wanda Maximoff, başlangıçta Brotherhood of Evil Mutants safında yer aldıktan sonra Avengers’a katılarak kahramanlık yolunu seçer. Bu başlangıç, Scarlet Witch (Wanda Maximoff) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "House of M (2005) olayında tüm gerçekliği yeniden yazmış ve mutantların çoğunun güçlerini silmiştir. Bu travmanın ardından denge ve kefaret arayışı karakterin temel ekseni olmuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Scarlet Witch’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Kaos büyüsü, olasılık manipülasyonu, enerji patlamaları ve gerçeklik bükme.",
            "stats": [
                  94,
                  62,
                  76,
                  65,
                  96
            ],
            "legacy": "Scarlet Witch, ilk çıkış tarihi olan X-Men #4 (1964) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2 — gerçeklik bükücü ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En güçlü hayran teorilerinden biri, Wanda Maximoff’un çizgi romandaki ‘No More Mutants’ sözünün tam tersini yaparak MCU’da mutantların çoklu evrenden gelmesini veya uyanmasını tetikleyecek kişi olmasıdır."
      },
      {
            "id": "m-vision",
            "cat": "avengers",
            "name": "Vision",
            "badge": "Sentetik Kahraman",
            "debut": "The Avengers #57 (1968)",
            "tier": "Seviye 3 — Yapay Yaşam",
            "desc": "Ultron tarafından yaratılıp insanlığı seçen sentetik Android.",
            "origin": "Ultron’un Avengers’ı yok etmek için tasarladığı synthezoid Vision, Wonder Man’in beyin kalıplarıyla bilinç kazanır ve yaratıcısına karşı gelerek insanlığı savunmayı seçer. Bu başlangıç, Vision karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Scarlet Witch ile kurduğu ilişki ve aile kurma çabası, insan olmanın anlamını sorgulayan en derin Marvel hikâyelerinden biri haline gelmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Vision’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Yoğunluk kontrolü (hayalet gibi geçme veya elmas sertliği), güneş enerjisi ışını ve süper zekâ.",
            "stats": [
                  76,
                  78,
                  90,
                  74,
                  48
            ],
            "legacy": "Vision, ilk çıkış tarihi olan The Avengers #57 (1968) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3 — yapay yaşam ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "White Vision’ın orijinal anılarını geri almasının ardından duygusal bağlarını yeniden kurup kuramayacağı ve West Coast Avengers hikâyesine bağlanıp bağlanmayacağı en çok tartışılan konulardır."
      },
      {
            "id": "m-strange",
            "cat": "avengers",
            "name": "Doctor Strange (Stephen Strange)",
            "badge": "Yüce Büyücü",
            "debut": "Strange Tales #110 (1963)",
            "tier": "Seviye 2–3 — Mistik",
            "desc": "Dünya’yı boyutlar arası mistik tehditlere karşı koruyan büyücü.",
            "origin": "Başarılı fakat kibirli cerrah Stephen Strange, trafik kazasında ellerini kullanamaz hale gelir. Çare ararken Tibet’te Ancient One ile tanışır ve mistik sanatların ustası olur. Bu başlangıç, Doctor Strange (Stephen Strange) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Dormammu, Shuma-Gorath ve Mephisto gibi varlıklara karşı Dünya’yı savunmuş; Illuminati gizli konseyinde yer almış ve birçok kozmik krizin çözümünde kritik kararlar almıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Doctor Strange’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Boyut portalları, zaman/mekân büyüleri, astral seyahat ve kadim tılsım kullanımı.",
            "stats": [
                  82,
                  64,
                  90,
                  68,
                  92
            ],
            "legacy": "Doctor Strange, ilk çıkış tarihi olan Strange Tales #110 (1963) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — mistik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Earth-838 Illuminati üyelerinin uyarısına dayanan teori, Darkhold’u kullanmanın Strange’de yavaş yavaş karanlık bir kırılma yarattığını ve gelecekte başka bir evrenin Strange varyantıyla büyük bir düello yaşanacağını öngörür."
      },
      {
            "id": "m-bp",
            "cat": "avengers",
            "name": "Black Panther (T’Challa)",
            "badge": "Wakanda Kralı",
            "debut": "Fantastic Four #52 (1966)",
            "tier": "Seviye 4 — Taktik & Teknoloji",
            "desc": "İleri teknoloji ülkesi Wakanda’nın hükümdarı ve bilim dâhisi.",
            "origin": "Babasının öldürülmesinden sonra Wakanda tahtına geçen T’Challa, Kalp Şeklinde Ot’u tüketip atalarının bilgeliği ve gelişmiş vibranyum teknolojisiyle halkını ve dünyayı korur. Bu başlangıç, Black Panther (T’Challa) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Avengers’a katılan ilk siyahi ana süper kahramanlardan biridir. Storm ile evliliği, Wakanda’yı kozmik bir imparatorluğa taşıması ve Namor ile yaşadığı gerilimler öne çıkan dönemleridir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Black Panther’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Zirve fiziksel kondisyon, vibranyum zırh, strateji ve yüksek bilim bilgisi.",
            "stats": [
                  55,
                  66,
                  90,
                  70,
                  40
            ],
            "legacy": "Black Panther, ilk çıkış tarihi olan Fantastic Four #52 (1966) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — taktik & teknoloji ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Infinity War öncesinde forumlarda en çok tutan teori, son Sonsuzluk Taşı (Ruh Taşı)’nın Wakanda’da olduğu ve Kalp Şeklinde Ot’un atalar âlemiyle bu yüzden bağlantı kurduğuydu."
      },
      {
            "id": "m-antman",
            "cat": "avengers",
            "name": "Ant-Man (Scott Lang)",
            "badge": "Kuantum Teknolojisi",
            "debut": "The Avengers #181 (1979)",
            "tier": "Seviye 4 — Teknoloji",
            "desc": "Kızı için çıktığı yolda kahramanlığa yükselen mühendis.",
            "origin": "Kızı Cassie’nin tedavisi için Hank Pym’in Ant-Man kostümünü çalan elektronik uzmanı Scott Lang, Pym tarafından affedilip ikinci Ant-Man olarak görevlendirilir. Bu başlangıç, Ant-Man (Scott Lang) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Hem Avengers hem Fantastic Four saflarında yer almış; kuantum âlemi keşifleriyle zaman ve boyut hikâyelerinde önemli rol üstlenmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Ant-Man’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Pym parçacıklarıyla küçülme/büyüme, karınca iletişimi ve yüksek çeviklik.",
            "stats": [
                  52,
                  48,
                  74,
                  60,
                  34
            ],
            "legacy": "Ant-Man, ilk çıkış tarihi olan The Avengers #181 (1979) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — teknoloji ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En ünlü hayran şakası/teorisi Ant-Man’in Thanos’u içeriden durdurma planıdır; daha ciddi teoriler ise Scott Lang’in Kuantum Âlemi bilgisinin çoklu evren çöküşünde zamanı sabitlemek için kilit rol oynayacağıdır."
      },
      {
            "id": "m-wasp",
            "cat": "avengers",
            "name": "Wasp (Janet van Dyne)",
            "badge": "Kurucu Avenger",
            "debut": "Tales to Astonish #44 (1963)",
            "tier": "Seviye 4 — Kurucu",
            "desc": "Avengers adını veren kurucu kahraman ve moda/liderlik ikonu.",
            "origin": "Bilim insanı babasının intikamını almak için Hank Pym’den Pym parçacıklarını alan Janet van Dyne, biyo-sentetik kanatlara ve enerji iğnelerine kavuşur. Bu başlangıç, Wasp (Janet van Dyne) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Avengers takımına adını veren kişidir ve ekibe uzun yıllar başkanlık ederek en başarılı saha liderlerinden biri olmuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Wasp’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Küçülme, uçuş, biyoelektrik enerji atışları ve yüksek takım koordinasyonu.",
            "stats": [
                  42,
                  44,
                  74,
                  72,
                  22
            ],
            "legacy": "Wasp, ilk çıkış tarihi olan Tales to Astonish #44 (1963) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — kurucu ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Janet van Dyne’ın Kuantum Âlemi’nde geçirdiği 30 yılın sadece hayatta kalma değil, Kang’la ilgili gizli zaman düğümlerini ve alternatif gerçeklikleri öğrenme süreci olduğu öne sürülür."
      },
      {
            "id": "m-falcon",
            "cat": "avengers",
            "name": "Falcon / Captain America (Sam Wilson)",
            "badge": "Hava Desteği",
            "debut": "Captain America #117 (1969)",
            "tier": "Seviye 4–5 — Liderlik",
            "desc": "Steve Rogers’ın en güvenilir ortağı ve yeni Captain America.",
            "origin": "Harlem’li sosyal hizmet uzmanı Sam Wilson, Steve Rogers’la tanıştıktan sonra mekanik kanatlarla gökyüzünden mücadele eden Falcon kimliğini üstlenir. Bu başlangıç, Falcon / Captain America (Sam Wilson) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Kuşlarla kurduğu telepatik bağ ve saha disipliniyle Avengers’ta yükselmiş, Steve Rogers kalkanı bıraktığında yeni Captain America sorumluluğunu devralmıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Falcon / Captain America’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Yüksek hızlı uçuş, keşif, vibranyum kanatlar ve yakın dövüş.",
            "stats": [
                  40,
                  48,
                  74,
                  76,
                  18
            ],
            "legacy": "Falcon / Captain America, ilk çıkış tarihi olan Captain America #117 (1969) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4–5 — liderlik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Sam Wilson’ın süper asker serumu almadan Captain America kalkanını taşımasının, aslında Steve Rogers’ın ‘güç değil, insanın karakteri önemlidir’ mesajının en güçlü kanıtı olduğu düşünülür."
      },
      {
            "id": "m-bucky",
            "cat": "avengers",
            "name": "Winter Soldier (Bucky Barnes)",
            "badge": "Eski Suikastçı",
            "debut": "Captain America Comics #1 (1941)",
            "tier": "Seviye 4 — Taktik",
            "desc": "Yıllarca zihin kontrolünde tutulup kurtarılan savaş kahramanı.",
            "origin": "Steve Rogers’ın II. Dünya Savaşı’ndaki genç ortağı Bucky Barnes’ın öldüğü sanılmıştır. Ancak Sovyet güçleri tarafından kurtarılıp sibernetik kolla Winter Soldier adlı suikastçıya dönüştürülmüştür. Bu başlangıç, Winter Soldier (Bucky Barnes) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Hafızası geri döndükten sonra geçmişinin günahlarıyla yüzleşmiş, bir dönem Captain America kalkanını taşımış ve Thunderbolts ekibine liderlik etmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Winter Soldier’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Sibernetik kol gücü, yüksek nişancılık, suikast ve hayatta kalma uzmanlığı.",
            "stats": [
                  48,
                  58,
                  74,
                  60,
                  16
            ],
            "legacy": "Winter Soldier, ilk çıkış tarihi olan Captain America Comics #1 (1941) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — taktik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Bazı okurlar Bucky’nin geçmişte zihin kontrolündeyken tarihteki pek çok gizli suikast ve komploya (ör. Howard Stark olayı) dahil edilmesinin aslında Hydra’nın tüm Soğuk Savaş düzenini şekillendirdiğini gösterir."
      },
      {
            "id": "m-moonknight",
            "cat": "avengers",
            "name": "Moon Knight (Marc Spector)",
            "badge": "Gece Şövalyesi",
            "debut": "Werewolf by Night #32 (1975)",
            "tier": "Seviye 4 — Mistik/Sokak",
            "desc": "Mısır Ay Tanrısı Khonshu’nun elçisi olan çoklu kimlikli kahraman.",
            "origin": "Eski paralı asker Marc Spector, Mısır’daki bir tapınakta ölümün eşiğindeyken Ay Tanrısı Khonshu’nun heykelinin önünde yeniden yaşama döner ve geceleyin adalet dağıtmak üzere ant içer. Bu başlangıç, Moon Knight (Marc Spector) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Dissosiyatif kimlik bozukluğu (Steven Grant, Jake Lockley vb.) ile iç çatışmalar yaşarken sokak suçlarından doğaüstü tehditlere kadar birçok gizemli olayı çözmüştür. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Moon Knight’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Üstün dayanıklılık, silah/dövüş ustalığı ve ay ışığıyla artan mistik etki.",
            "stats": [
                  46,
                  64,
                  72,
                  62,
                  28
            ],
            "legacy": "Moon Knight, ilk çıkış tarihi olan Werewolf by Night #32 (1975) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — mistik/sokak ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En yaygın teori, Marc Spector’ın yaşadığı her doğaüstü olayın gerçekten Khonshu’dan mı kaynaklandığı yoksa travma kaynaklı güçlü bir zihin kurgusu mu olduğunun bilinçli olarak belirsiz bırakılmasıdır."
      },
      {
            "id": "m-ghostrider",
            "cat": "avengers",
            "name": "Ghost Rider (Johnny Blaze)",
            "badge": "İntikam Ruhu",
            "debut": "Marvel Spotlight #5 (1972)",
            "tier": "Seviye 2–3 — Doğaüstü",
            "desc": "Alevli kafatasıyla günahkârları yargılayan cehennem sürücüsü.",
            "origin": "Motosiklet akrobatı Johnny Blaze, üvey babasının hayatını kurtarmak için Mephisto ile anlaşma yapar; ancak lanetlenerek İntikam Ruhu Zarathos’un taşıyıcısı olur. Bu başlangıç, Ghost Rider (Johnny Blaze) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Motosikletiyle boyutları aşabilen Ghost Rider, özellikle karanlık/doğaüstü tehditlere karşı Marvel’in en korkulan güçlerinden biridir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Ghost Rider’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Cehennem ateşi, Penance Stare (pişmanlık bakışı), mistik zincirler ve neredeyse ölümsüz yapı.",
            "stats": [
                  82,
                  88,
                  52,
                  80,
                  78
            ],
            "legacy": "Ghost Rider, ilk çıkış tarihi olan Marvel Spotlight #5 (1972) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — doğaüstü ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Marvel forumlarında Ghost Rider’ın Penance Stare (pişmanlık bakışı) gücünün yalnızca gerçek pişmanlık duyabilen varlıklarda çalışması nedeniyle Thanos veya Punisher karşısında zaman zaman neden farklı sonuç verdiği çok tartışılır."
      },
      {
            "id": "m-shangchi",
            "cat": "avengers",
            "name": "Shang-Chi",
            "badge": "Kung-Fu Ustası",
            "debut": "Special Marvel Edition #15 (1973)",
            "tier": "Seviye 4 — Dövüş Ustası",
            "desc": "Marvel evreninin en üstün yakın dövüş sanatçılarından biri.",
            "origin": "Suç imparatoru babası tarafından küçük yaşta dövüş sanatlarında eğitilen Shang-Chi, babasının gerçek amacını öğrendiğinde ona karşı çıkar ve kendi onurlu yolunu çizer. Bu başlangıç, Shang-Chi karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Hem sokak hem küresel görevlerde Avengers’a destek vermiş, On Halka mirasıyla yüzleşerek liderlik rolü üstlenmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Shang-Chi’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Chi kontrolü, insanüstü refleks, tüm silah ve çıplak el dövüş teknikleri.",
            "stats": [
                  44,
                  54,
                  74,
                  78,
                  24
            ],
            "legacy": "Shang-Chi, ilk çıkış tarihi olan Special Marvel Edition #15 (1973) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — dövüş ustası ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Shang-Chi’nin On Halka’sının sinyal gönderdiği gizemli kaynağın aslında gelecekte Kang’ın teknolojisine veya kadim uzaylı bir uygarlığa (Fin Fang Foom / Makluans) bağlanabileceği konuşulur."
      },
      {
            "id": "m-msmarvel",
            "cat": "avengers",
            "name": "Ms. Marvel (Kamala Khan)",
            "badge": "Yeni Nesil",
            "debut": "Captain Marvel #14 (2013)",
            "tier": "Seviye 4 — Genç Kahraman",
            "desc": "New Jersey’li genç kahraman ve Champions ekibinin kalbi.",
            "origin": "Süper kahraman hayranı Pakistan-Amerikalı lise öğrencisi Kamala Khan, Terrigen sisi sonrası şekil değiştirme ve uzuv büyütme güçleri kazanarak idolü Carol Danvers’ın izinden gider. Bu başlangıç, Ms. Marvel (Kamala Khan) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Gündelik aile/okul hayatıyla kahramanlık sorumluluğunu birleştirmesiyle yeni neslin en sevilen yüzlerinden biri olmuş; zamanla mutant mirası da hikâyesine eklenmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Ms. Marvel’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Vücut oranlarını değiştirme, iyileşme ve yüksek uyum yeteneği.",
            "stats": [
                  52,
                  58,
                  72,
                  62,
                  20
            ],
            "legacy": "Ms. Marvel, ilk çıkış tarihi olan Captain Marvel #14 (2013) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — genç kahraman ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Kamala Khan’ın hem Inhuman hem mutant kökeninin birleştirilmesinin, çoklu evren birleşimi sonrasında iki büyük Marvel türünü aynı çatı altında toplama planının parçası olduğu tahmin edilir."
      },
      {
            "id": "m-reed",
            "cat": "avengers",
            "name": "Mister Fantastic (Reed Richards)",
            "badge": "En Zeki Bilim İnsanı",
            "debut": "Fantastic Four #1 (1961)",
            "tier": "Seviye 3 — Bilimsel Dâhi",
            "desc": "Esnek vücutlu lider ve çoklu evrenin en parlak bilim zihinlerinden biri.",
            "origin": "Uzay uçuşu sırasında kozmik ışınlara maruz kalan dört kişilik ekibin lideri Reed Richards, vücudunu sınırsızca esnetebilme yeteneği kazanır. Bu başlangıç, Mister Fantastic (Reed Richards) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Negatif Bölge’nin keşfinden çoklu evren krizlerini durduran teknolojilere kadar Marvel tarihinin neredeyse tüm büyük kırılmalarında bilimsel çözüm üreten kişidir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Mister Fantastic’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Plastik esneklik, yüksek darbe direnci ve eşi benzeri olmayan bilimsel zekâ.",
            "stats": [
                  54,
                  78,
                  100,
                  56,
                  74
            ],
            "legacy": "Mister Fantastic, ilk çıkış tarihi olan Fantastic Four #1 (1961) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3 — bilimsel dâhi ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Popüler teoriye göre en tehlikeli kötü karakterlerden biri yine bir Reed Richards varyantıdır: ‘The Maker’ (Ultimate evreninin zeki ama duygusuz Reed’i) çoklu evren satranç tahtasının en büyük sürprizi olabilir."
      },
      {
            "id": "m-sue",
            "cat": "avengers",
            "name": "Invisible Woman (Sue Storm)",
            "badge": "Kalkan Ustası",
            "debut": "Fantastic Four #1 (1961)",
            "tier": "Seviye 2–3 — Güçlü Savunma",
            "desc": "Görünmezlik ve yok edilemez güç alanlarıyla ekibin en güçlü üyesi.",
            "origin": "Kozmik ışın kazasında görünmez olma yeteneği kazanan Sue Storm, zamanla güç alanlarını ustaca kontrol etmeyi öğrenerek Fantastic Four’un en tehlikeli savunma ve saldırı gücüne dönüşmüştür. Bu başlangıç, Invisible Woman (Sue Storm) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Ailesinin bir arada kalmasını sağlayan temel güçtür; bir Celestial’in zırhını delmekten kozmik patlamaları durdurmaya kadar devasa başarılar elde etmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Invisible Woman’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Görünmezlik, görünmez güç alanları yaratma ve mikroskobik/makroskobik saldırı kontrolü.",
            "stats": [
                  72,
                  82,
                  78,
                  60,
                  72
            ],
            "legacy": "Invisible Woman, ilk çıkış tarihi olan Fantastic Four #1 (1961) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — güçlü savunma ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Hayran topluluklarında Sue Storm’un güç alanlarını bir rakibin beyninin veya kalbinin içinde oluşturabilmesi nedeniyle aslında Fantastic Four’un açık ara en ölümcül üyesi olduğu kabul edilir."
      },
      {
            "id": "m-johnny",
            "cat": "avengers",
            "name": "Human Torch (Johnny Storm)",
            "badge": "Alev Gücü",
            "debut": "Fantastic Four #1 (1961)",
            "tier": "Seviye 3 — Enerji",
            "desc": "Süpernova sıcaklığına ulaşabilen enerjik genç kahraman.",
            "origin": "Sue Storm’un kardeşi Johnny Storm, kozmik ışınların ardından bedenini tamamen alevle kaplayabilme ve uçma yeteneği kazanır. Bu başlangıç, Human Torch (Johnny Storm) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Spider-Man’le kurduğu yakın dostluk ve büyük tehditlerde kendini feda etmeye hazır cesaretiyle öne çıkar. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Human Torch’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Alev üretme, uçuş, ısı emme ve süpernova düzeyinde patlama enerjisi.",
            "stats": [
                  76,
                  66,
                  58,
                  84,
                  56
            ],
            "legacy": "Human Torch, ilk çıkış tarihi olan Fantastic Four #1 (1961) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3 — enerji ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Johnny Storm’un Spider-Man ile kurduğu dostluğun, Peter Parker’ın ‘büyük sorumluluk’ yükünü hafifleten ve onu aile sıcaklığına bağlayan en önemli duygusal destek olduğu vurgulanır."
      },
      {
            "id": "m-thing",
            "cat": "avengers",
            "name": "The Thing (Ben Grimm)",
            "badge": "Ağır Sıklet",
            "debut": "Fantastic Four #1 (1961)",
            "tier": "Seviye 3 — Fiziksel Güç",
            "desc": "Taş zırhının altında altın kalp taşıyan eski pilot.",
            "origin": "Reed Richards’ın en iyi arkadaşı ve test pilotu Ben Grimm, kozmik kazada kalıcı olarak turuncu kaya benzeri dev bir bedene dönüşür. Bu başlangıç, The Thing (Ben Grimm) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Avengers & Dünya Koruyucuları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Başta bu değişimden büyük acı duysa da zamanla kahramanlığının simgesi haline gelir ve Hulk’la bile defalarca kafa kafaya dövüşen sadık bir savaşçı olur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, The Thing’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Olağanüstü fiziksel güç, kaya zırh dayanıklılığı ve sarsılmaz irade.",
            "stats": [
                  86,
                  90,
                  62,
                  48,
                  26
            ],
            "legacy": "The Thing, ilk çıkış tarihi olan Fantastic Four #1 (1961) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3 — fiziksel güç ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Ben Grimm’in fiziksel olarak Hulk’a yenilse bile neredeyse hiçbir zaman pes etmemesinin, Fantastic Four’un en zor anlarda dağılmamasını sağlayan gerçek irade gücü olduğu savunulur."
      },
      {
            "id": "m-xavier",
            "cat": "mutants",
            "name": "Professor X (Charles Xavier)",
            "badge": "Telepat Lider",
            "debut": "X-Men #1 (1963)",
            "tier": "Seviye 3 — Omega Zihin",
            "desc": "X-Men’in kurucusu ve barışçıl birlikte yaşam idealinin mimarı.",
            "origin": "İnsanlık tarihinin en güçlü telepatlarından biri olan Charles Xavier, mutant çocukları korumak ve eğitmek için Westchester’da Xavier Enstitüsü’nü kurar. Bu başlangıç, Professor X (Charles Xavier) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Eski dostu Magneto ile felsefi çatışması tüm X-Men tarihinin omurgasını oluşturur. Krakoa döneminde mutant ulusunun kuruluşuna da öncülük etmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Professor X’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Dünya çapında telepati (Cerebro ile), zihin koruma ve astral iletişim.",
            "stats": [
                  38,
                  35,
                  95,
                  30,
                  76
            ],
            "legacy": "Professor X, ilk çıkış tarihi olan X-Men #1 (1963) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3 — omega zihin ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En ünlü X-Men teorilerinden biri, mutantların MCU’da aslında hep var olduğu fakat Profesör X’in insanlığın öfkesinden korumak için tüm dünyanın hafızasını geçici olarak sildiğidir."
      },
      {
            "id": "m-magneto",
            "cat": "mutants",
            "name": "Magneto (Erik Lehnsherr)",
            "badge": "Manyetizma Ustası",
            "debut": "X-Men #1 (1963)",
            "tier": "Seviye 2–3 — Omega Mutant",
            "desc": "Elektromanyetik kuvvetlere hükmeden karmaşık mutant lider.",
            "origin": "Çocukluğunda yaşadığı ağır zulüm nedeniyle insanlığın mutantlara asla eşit davranmayacağına inanan Erik Lehnsherr, türünü her ne pahasına olursa olsun savunmaya yemin eder. Bu başlangıç, Magneto (Erik Lehnsherr) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Kimi zaman X-Men’in en büyük rakibi, kimi zaman ise en güvenilir lideri ve Xavier’in müttefiki olarak derin bir dönüşüm yaşamıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Magneto’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Gezegen ölçeğinde manyetizma, elektromanyetik kalkanlar, uçuş ve atomik metal kontrolü.",
            "stats": [
                  86,
                  70,
                  88,
                  72,
                  82
            ],
            "legacy": "Magneto, ilk çıkış tarihi olan X-Men #1 (1963) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — omega mutant ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Birçok eleştirmen ve hayran, Magneto’nun her geçen on yılda daha haklı görüldüğünü ve Xavier ile olan çatışmasının aslında iyilik-kötülük değil ‘diplomasi vs. öz savunma’ tartışması olduğunu öne sürer."
      },
      {
            "id": "m-wolverine",
            "cat": "mutants",
            "name": "Wolverine (Logan)",
            "badge": "İyileşme Ustası",
            "debut": "The Incredible Hulk #181 (1974)",
            "tier": "Seviye 4 — Yakın Dövüş",
            "desc": "Adamantium pençeli, yüzyıllık geçmişe sahip X-Men efsanesi.",
            "origin": "19. yüzyıl Kanada’sında James Howlett adıyla doğan mutant Logan, doğal iyileşme gücü nedeniyle savaşlarda yer alır. Weapon X projesi iskeletini kırılmaz adamantium ile kaplar. Bu başlangıç, Wolverine (Logan) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "X-Men’in en sert ama koruyucu üyelerinden biridir; genç mutantlara (Rogue, Jubilee, X-23) sık sık akıl hocalığı yapmıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Wolverine’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Hızlı iyileşme, adamantium iskelet/pençeler, keskin duyular ve üstün dövüş deneyimi.",
            "stats": [
                  58,
                  88,
                  64,
                  66,
                  24
            ],
            "legacy": "Wolverine, ilk çıkış tarihi olan The Incredible Hulk #181 (1974) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — yakın dövüş ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Wolverine’in adamantium iskeletinin iyileşme faktörünü sürekli zehirlediği ve metali kaybettiğinde iyileşme hızının katbekat arttığı teorisi çizgi romanlarda da sıkça doğrulanmıştır."
      },
      {
            "id": "m-jean",
            "cat": "mutants",
            "name": "Jean Grey / Phoenix",
            "badge": "Kozmik Mutant",
            "debut": "X-Men #1 (1963)",
            "tier": "Seviye 2 — Omega/Kozmik",
            "desc": "Phoenix Force’un en bilinen taşıyıcısı olan güçlü telepat/telekinet.",
            "origin": "Xavier’in ilk öğrencilerinden Jean Grey, olağanüstü telepati ve telekinezi güçleriyle büyür. Bir uzay görevi sırasında ekibini kurtarmak isterken Phoenix Force ile bağ kurar. Bu başlangıç, Jean Grey / Phoenix karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Dark Phoenix Saga (1980) çizgi roman tarihinin en sarsıcı trajedilerinden biridir. Ölüm ve yeniden doğuş döngüsü karakterin imzasıdır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Jean Grey / Phoenix’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Omega seviye telepati/telekinezi, Phoenix kozmik ateşi ve yıldızlararası enerji kontrolü.",
            "stats": [
                  95,
                  74,
                  84,
                  80,
                  96
            ],
            "legacy": "Jean Grey / Phoenix, ilk çıkış tarihi olan X-Men #1 (1963) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2 — omega/kozmik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Hayranlar Phoenix Force’un Jean Grey’i rastgele seçmediğini; onun insanî empati düzeyinin kozmik yıkım gücünü dengeleyebilecek tek zihin yapısı olduğunu savunur."
      },
      {
            "id": "m-cyclops",
            "cat": "mutants",
            "name": "Cyclops (Scott Summers)",
            "badge": "Saha Lideri",
            "debut": "X-Men #1 (1963)",
            "tier": "Seviye 3–4 — Stratejist",
            "desc": "X-Men’in disiplinli taktik komutanı ve ilk öğrencisi.",
            "origin": "Çocukken geçirdiği kazada beynindeki kontrol bölgesi hasar gören Scott Summers, gözlerinden durdurulamayan optik enerji ışınları yayar; yalnızca yakut kuvars gözlükle kontrol sağlar. Bu başlangıç, Cyclops (Scott Summers) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Yıllar içinde Xavier’in idealist öğrencisinden mutant türünün hayatta kalması için zor kararlar alan kararlı bir lidere evrilmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Cyclops’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Yüksek güçlü optik ışınlar, geometri/açı hesabı ve üstün liderlik.",
            "stats": [
                  68,
                  54,
                  84,
                  58,
                  34
            ],
            "legacy": "Cyclops, ilk çıkış tarihi olan X-Men #1 (1963) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3–4 — stratejist ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Çizgi romanlarda Cyclops’un gözlerinin aslında bir enerji üreticisi değil, saf kinetik kuvvetle dolu başka bir boyuta (‘Punch Dimension’) açılan iki küçük portal olduğu teorisi resmi rehberlerde bile yer bulmuştur."
      },
      {
            "id": "m-storm",
            "cat": "mutants",
            "name": "Storm (Ororo Munroe)",
            "badge": "Atmosfer Tanrıçası",
            "debut": "Giant-Size X-Men #1 (1975)",
            "tier": "Seviye 2–3 — Omega Mutant",
            "desc": "Hava olaylarına ve kozmik fırtınalara hükmeden asil lider.",
            "origin": "Kahire ve Kenya’da geçen zorlu çocukluğunun ardından yerel halk tarafından fırtına tanrıçası olarak saygı görür. Xavier tarafından X-Men’e davet edildiğinde takımın en etkili liderlerinden biri olur. Bu başlangıç, Storm (Ororo Munroe) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Zaman zaman Wakanda kraliçesi, X-Men başkanı ve Arakko’nun (Mars) naibi olarak kozmik ölçekte söz sahibi olmuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Storm’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Hava, yıldırım, basınç ve atmosfer manipülasyonu; uçuş.",
            "stats": [
                  84,
                  68,
                  78,
                  76,
                  78
            ],
            "legacy": "Storm, ilk çıkış tarihi olan Giant-Size X-Men #1 (1975) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — omega mutant ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Storm’un sadece Dünya havasını değil, uzay boşluğundaki güneş rüzgârlarını ve başka gezegenlerin atmosferlerini de kontrol edebilmesi onun Omega seviye sınırının henüz tam görülmediğini düşündürür."
      },
      {
            "id": "m-rogue",
            "cat": "mutants",
            "name": "Rogue (Anna Marie)",
            "badge": "Güç Soğurucu",
            "debut": "Avengers Annual #10 (1981)",
            "tier": "Seviye 3–4 — Mutant",
            "desc": "Dokunduğu kişilerin güçlerini ve anılarını geçici olarak alan kahraman.",
            "origin": "Mutant güçleri ergenlikte öpüşme sırasında ortaya çıkıp travma yaratan Rogue, uzun süre insanlarla fiziksel temas kuramamanın yalnızlığını yaşar. Bu başlangıç, Rogue (Anna Marie) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Brotherhood safından ayrılıp X-Men’e katılarak güven bulmuş, Gambit ile kurduğu bağ ve Carol Danvers’tan kalıcı güç emmesiyle simgeleşmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Rogue’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Dokunmayla güç/anı soğurma, süper güç ve uçuş (dönemsel).",
            "stats": [
                  76,
                  78,
                  66,
                  70,
                  38
            ],
            "legacy": "Rogue, ilk çıkış tarihi olan Avengers Annual #10 (1981) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3–4 — mutant ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Rogue’un güç soğurma yeteneğinin yalnızca biyolojik güçleri değil, mistik/zihinsel izleri de biriktirmesi uzun vadede onda gizli bir ‘bilinç arşivi’ oluşmasına yol açmaktadır."
      },
      {
            "id": "m-gambit",
            "cat": "mutants",
            "name": "Gambit (Remy LeBeau)",
            "badge": "Kinetik Enerji",
            "debut": "Uncanny X-Men #266 (1990)",
            "tier": "Seviye 4 — Çevik",
            "desc": "New Orleans’lı karizmatik hırsız ve iskambil kâğıdı ustası.",
            "origin": "Hırsızlar Loncası’nda büyüyen Remy LeBeau, dokunduğu nesnelere patlayıcı kinetik enerji yükleyebilen mutant yeteneğine sahiptir. Bu başlangıç, Gambit (Remy LeBeau) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Rogue ile ilişkisi ve geçmişindeki hatalardan arınma çabası onu X-Men’in en sevilen karakterlerinden biri yapmıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Gambit’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Kinetik şarj (özellikle kartlar), bo sopası dövüşü ve yüksek çeviklik.",
            "stats": [
                  46,
                  52,
                  70,
                  74,
                  22
            ],
            "legacy": "Gambit, ilk çıkış tarihi olan Uncanny X-Men #266 (1990) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — çevik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "New Sun adlı alternatif gerçeklik hikâyesine göre Gambit’in zihinsel kısıtlamaları olmasaydı kinetik enerjisiyle koca bir gezegeni parçalayabilecek Omega seviyesinde bir güce ulaşabileceği tartışılır."
      },
      {
            "id": "m-nightcrawler",
            "cat": "mutants",
            "name": "Nightcrawler (Kurt Wagner)",
            "badge": "Işınlayıcı",
            "debut": "Giant-Size X-Men #1 (1975)",
            "tier": "Seviye 4 — Akrobat",
            "desc": "Şeytani görünümünün ardında derin inanç ve nezaket taşıyan kahraman.",
            "origin": "Almanya’da görünümü nedeniyle dışlanan Kurt Wagner, bir sirkte akrobat olarak büyür ve X-Men’e katılarak gerçek bir aile bulur. Bu başlangıç, Nightcrawler (Kurt Wagner) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Mutantlar & X-Men kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Takımın en merhametli ve ahlaki pusulası güçlü üyelerinden biri olarak zor zamanlarda arkadaşlarına umut verir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Nightcrawler’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Kısa mesafe ışınlanma, duvar tutunma, akrobasi ve gölgede gizlenme.",
            "stats": [
                  44,
                  50,
                  70,
                  88,
                  20
            ],
            "legacy": "Nightcrawler, ilk çıkış tarihi olan Giant-Size X-Men #1 (1975) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — akrobat ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Nightcrawler’ın her ışınlanmasında aslında başka bir cehennemimsi ara boyuttan (Brimstone Dimension) milisaniyelik geçiş yaptığı ve kükürt kokusunun buradan geldiği bilinir."
      },
      {
            "id": "m-starlord",
            "cat": "cosmic",
            "name": "Star-Lord (Peter Quill)",
            "badge": "Takım Lideri",
            "debut": "Marvel Preview #4 (1976)",
            "tier": "Seviye 4 — Uzay Taktisyeni",
            "desc": "Galaksinin Koruyucuları’nın lideri ve Dünyalı maceracı.",
            "origin": "Çocuk yaşta Dünya’dan uzaya kaçırılan Peter Quill, Ravagers arasında hayatta kalmayı öğrenir. Kozmik kökeni Spartoi mirasına uzanır. Bu başlangıç, Star-Lord (Peter Quill) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Annihilation Conquest döneminde uyumsuz kahramanları bir araya getirerek Galaksinin Koruyucuları ekibini kurmuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Star-Lord’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Element tabancaları, uzay gemisi pilotluğu ve pratik savaş zekâsı.",
            "stats": [
                  40,
                  50,
                  74,
                  62,
                  24
            ],
            "legacy": "Star-Lord, ilk çıkış tarihi olan Marvel Preview #4 (1976) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — uzay taktisyeni ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Hayranlar Peter Quill’in 1980’ler pop müziğine bağlılığının, annesini kaybettiği anı zamanda dondurma ve travmadan korunma refleksi olduğunu düşünür."
      },
      {
            "id": "m-gamora",
            "cat": "cosmic",
            "name": "Gamora",
            "badge": "Galaksinin En Tehlikeli Kadını",
            "debut": "Strange Tales #180 (1975)",
            "tier": "Seviye 3–4 — Suikastçı",
            "desc": "Thanos’un evlatlık büyüttüğü ama ona karşı duran savaşçı.",
            "origin": "Gezegenindeki herkesin yok edilmesinin ardından Thanos tarafından kurtarılıp canlı bir silah olarak eğitilen Gamora, gerçeği fark ettiğinde üvey babasına sırt çevirir. Bu başlangıç, Gamora karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Adam Warlock ve Galaksinin Koruyucuları ile birlikte evrenin en büyük kozmik savaşlarında ön safta çarpışmıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Gamora’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Sibernetik güçlendirmeler, kılıç ustalığı ve galaktik dövüş bilgisi.",
            "stats": [
                  64,
                  72,
                  76,
                  78,
                  28
            ],
            "legacy": "Gamora, ilk çıkış tarihi olan Strange Tales #180 (1975) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3–4 — suikastçı ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Gamora’nın farklı zaman çizelgesinden gelen Endgame varyantının orijinal anıları taşımamasının, onu geçmişin yüklerinden özgürleştirip yeni bir kimlik kurmaya yönelttiği vurgulanır."
      },
      {
            "id": "m-rocket",
            "cat": "cosmic",
            "name": "Rocket Raccoon",
            "badge": "Silah & Mühendislik",
            "debut": "Marvel Preview #7 (1976)",
            "tier": "Seviye 4 — Dâhi Stratejist",
            "desc": "Genetik deney ürünü, sivri dilli silah uzmanı ve taktisyen.",
            "origin": "Halfworld’deki deneylerde yüksek zekâ ve konuşma yeteneği kazanan Rocket, acı geçmişini mizah ve sert bir kabuk arkasına saklar. Bu başlangıç, Rocket Raccoon karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Groot ile kurduğu sarsılmaz dostluk ve ekibin zor anlardaki mühendislik çözümleri onu vazgeçilmez kılar. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Rocket Raccoon’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Ağır silah mühendisliği, patlayıcı tasarımı ve hızlı taktik düşünme.",
            "stats": [
                  34,
                  42,
                  88,
                  70,
                  22
            ],
            "legacy": "Rocket Raccoon, ilk çıkış tarihi olan Marvel Preview #7 (1976) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — dâhi stratejist ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Rocket’ın sürekli başkalarının protezlerini, kollarını veya gözlerini istemesi aslında kendisinin de parçalara ayrılıp birleştirilmiş olmasının yarattığı bastırılmış travmanın yansımasıdır."
      },
      {
            "id": "m-groot",
            "cat": "cosmic",
            "name": "Groot",
            "badge": "Flora Colossus",
            "debut": "Tales to Astonish #13 (1960)",
            "tier": "Seviye 3 — Rejenerasyon",
            "desc": "Tek cümlesiyle büyük fedakârlıklar anlatan dev ağaç varlık.",
            "origin": "Planet X’ten gelen Flora Colossus türüne mensup Groot, yalnızca “I am Groot” diyebilmesine rağmen yüksek empati ve zekâya sahiptir. Bu başlangıç, Groot karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Kozmik Varlıklar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Küçük bir dal parçasından dahi yeniden büyüyebilen Groot, Galaksinin Koruyucuları’nın koruyucu kalkanıdır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Groot’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Beden büyütme, rejenerasyon, dayanıklılık ve bitki kontrolü.",
            "stats": [
                  78,
                  86,
                  62,
                  48,
                  28
            ],
            "legacy": "Groot, ilk çıkış tarihi olan Tales to Astonish #13 (1960) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3 — rejenerasyon ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Groot’un ‘I am Groot’ ifadesini ekibin zamanla gerçekten anlamaya başlaması, onun empati ve ruhsal bağ yoluyla iletişim kurduğuna dair sevilen bir hayran teorisini besler."
      },
      {
            "id": "m-spidey",
            "cat": "street",
            "name": "Spider-Man (Peter Parker)",
            "badge": "Sorumluluğun Simgesi",
            "debut": "Amazing Fantasy #15 (1962)",
            "tier": "Seviye 4 — Süper Kahraman",
            "desc": "Büyük güçle gelen büyük sorumluluk ilkesinin efsane temsilcisi.",
            "origin": "Lise öğrencisi Peter Parker, radyoaktif bir örümcek tarafından ısırıldığında insanüstü güçlere kavuşur. Ben Amca’nın kaybı ona güçlerini bencilce değil başkaları için kullanmayı öğretir. Bu başlangıç, Spider-Man (Peter Parker) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Sokak Kahramanları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Sinister Six’ten Green Goblin’e, Venom’dan Spider-Verse krizlerine kadar tüm dönemlerde hem okul/iş hayatını hem New York’un güvenliğini dengeler. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Spider-Man’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Örümcek hissi, duvar tırmanma, yüksek çeviklik/güç, ağ atıcılar ve dâhi kimya zekâsı.",
            "stats": [
                  64,
                  62,
                  89,
                  84,
                  32
            ],
            "legacy": "Spider-Man, ilk çıkış tarihi olan Amazing Fantasy #15 (1962) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — süper kahraman ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En yaygın teori, Spider-Man’in her dövüşte gücünü bilinçli olarak kısıtladığıdır; Superior Spider-Man hikâyesinde Doctor Octopus onun bedenine girdiğinde Peter’ın aslında ne kadar güçlü olduğunu fark edip şok olmuştur."
      },
      {
            "id": "m-miles",
            "cat": "street",
            "name": "Spider-Man (Miles Morales)",
            "badge": "Yeni Nesil Örümcek",
            "debut": "Ultimate Fallout #4 (2011)",
            "tier": "Seviye 4 — Süper Kahraman",
            "desc": "Görünmezlik ve zehir darbesi güçlerine sahip Brooklynli Spider-Man.",
            "origin": "Ultimate evreninde (Earth-1610) genetiği değiştirilmiş bir örümceğin ısırmasıyla güç kazanan Miles Morales, Peter Parker’ın ölümünden sonra onun mirasını devralır. Bu başlangıç, Spider-Man (Miles Morales) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Sokak Kahramanları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "2015 Secret Wars sonrasında ana evren Earth-616’ya taşınmış ve Champions ile genç kahramanların öncüsü olmuştur. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Spider-Man’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Örümcek güçleri + kamuflaj görünmezliği ve biyoelektrik Venom Strike.",
            "stats": [
                  64,
                  60,
                  78,
                  84,
                  30
            ],
            "legacy": "Spider-Man, ilk çıkış tarihi olan Ultimate Fallout #4 (2011) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — süper kahraman ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Miles Morales’in çoklu evrende ‘beklenmedik anomali’ olarak görülmesi (Spider-Verse), onun kaderi yeniden yazma ve tüm örümcek ağını özgürleştirme potansiyelinin sembolüdür."
      },
      {
            "id": "m-dd",
            "cat": "street",
            "name": "Daredevil (Matt Murdock)",
            "badge": "Korkusuz Adam",
            "debut": "Daredevil #1 (1964)",
            "tier": "Seviye 5 — Sokak Seviyesi",
            "desc": "Gündüz avukat, gece Hell’s Kitchen’ın koruyucusu.",
            "origin": "Çocukken bir kamyon kazasında radyoaktif madde gözlerine sıçrayan Matt Murdock görme yetisini kaybeder; ancak diğer tüm duyuları radar benzeri bir keskinliğe ulaşır. Bu başlangıç, Daredevil (Matt Murdock) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Sokak Kahramanları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Kingpin ve Bullseye ile olan destansı mücadelesi, inancı ile öfkesi arasındaki denge ve hukuk sistemiyle adalet arayışı karakterin temelidir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Daredevil’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Radar hissi, kusursuz duyma/koku alma, akrobasi ve yakın dövüş.",
            "stats": [
                  35,
                  44,
                  78,
                  68,
                  15
            ],
            "legacy": "Daredevil, ilk çıkış tarihi olan Daredevil #1 (1964) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 5 — sokak seviyesi ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Daredevil’in her dövüşte darbe almasının sebebinin süper insan dayanıklılığı değil, Katolik inancının beslediği yüksek suçluluk duygusu ve durmak bilmeyen iradesi olduğu sıkça tartışılır."
      },
      {
            "id": "m-lukecage",
            "cat": "street",
            "name": "Luke Cage",
            "badge": "Kırılmaz Deri",
            "debut": "Hero for Hire #1 (1972)",
            "tier": "Seviye 4 — Sokak Gücü",
            "desc": "Harlem’in kırılmaz derili koruyucusu ve aile babası.",
            "origin": "Haksız yere hapse atılan Carl Lucas, hapishanede gönüllü olduğu deney sırasında süper insan gücü ve mermi geçirmez çelik sertliğinde bir deriye kavuşur. Bu başlangıç, Luke Cage karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Sokak Kahramanları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Iron Fist ile Heroes for Hire’ı kurmuş, Jessica Jones ile evlenip sokak seviyesinden New Avengers liderliğine kadar yükselmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Luke Cage’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Kurşun geçirmez deri, yüksek fiziksel güç ve dayanıklılık.",
            "stats": [
                  72,
                  86,
                  62,
                  48,
                  16
            ],
            "legacy": "Luke Cage, ilk çıkış tarihi olan Hero for Hire #1 (1972) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — sokak gücü ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Luke Cage’in kırılmaz derisi fiziksel saldırılara karşı tam koruma sağlasa da iç organlarını etkileyen şok dalgaları ve mistik büyüler onun en önemli zayıf noktası olarak öne çıkar."
      },
      {
            "id": "m-jessica",
            "cat": "street",
            "name": "Jessica Jones",
            "badge": "Özel Dedektif",
            "debut": "Alias #1 (2001)",
            "tier": "Seviye 4 — Dedektif",
            "desc": "Travmalarını aşıp Alias Investigations’ı kuran eski kahraman.",
            "origin": "Bir kaza sonrası süper güç ve uçuş kazanan Jessica Jones, Purple Man (Kilgrave) tarafından zihinsel esarete alındıktan sonra kostümlü hayatı bırakıp özel dedektifliğe yönelir. Bu başlangıç, Jessica Jones karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Sokak Kahramanları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Sert ve gerçekçi üslubuyla Marvel’in en insanî ve derin karakter portrelerinden biri olarak Luke Cage ile hayatını birleştirir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Jessica Jones’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Süper insan gücü, sınırlı uçuş, dayanıklılık ve keskin dedektiflik sezgisi.",
            "stats": [
                  62,
                  64,
                  74,
                  56,
                  14
            ],
            "legacy": "Jessica Jones, ilk çıkış tarihi olan Alias #1 (2001) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — dedektif ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Jessica Jones’un kahramanlık kostümünü reddetmesinin, süper kahramanların da sıradan insanlar gibi travma ve tükenmişlik yaşadığını gösteren en gerçekçi kırılma olduğu kabul edilir."
      },
      {
            "id": "m-ironfist",
            "cat": "street",
            "name": "Iron Fist (Danny Rand)",
            "badge": "K’un-Lun Şampiyonu",
            "debut": "Marvel Premiere #15 (1974)",
            "tier": "Seviye 4 — Dövüş/Chi",
            "desc": "Ejderha kalbinden gelen chi gücüyle yumruğunu çelikleştiren savaşçı.",
            "origin": "Mistik şehir K’un-Lun’da on yıl boyunca dövüş eğitimi alan Danny Rand, Shou-Lao adlı ejderhayı yenerek Iron Fist unvanını ve ölümsüz enerjiyi kazanır. Bu başlangıç, Iron Fist (Danny Rand) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Sokak Kahramanları kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Luke Cage ile dostluğu ve sokak/mistik tehditlere karşı yürüttüğü mücadelelerle öne çıkar. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Iron Fist’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Chi yoğunlaştırma (Iron Fist yumruğu), iyileştirme ve dövüş sanatları ustalığı.",
            "stats": [
                  62,
                  56,
                  70,
                  74,
                  26
            ],
            "legacy": "Iron Fist, ilk çıkış tarihi olan Marvel Premiere #15 (1974) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — dövüş/chi ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "K’un-Lun’un 10 yılda bir Dünya’yla kesişmesi nedeniyle her Iron Fist’in aslında kozmik zaman geçişlerinde görev yapan bir boyut koruyucusu olduğu teorisi çizgi roman okurları arasında popülerdir."
      },
      {
            "id": "m-deadpool",
            "cat": "antihero",
            "name": "Deadpool (Wade Wilson)",
            "badge": "Dördüncü Duvar",
            "debut": "The New Mutants #98 (1991)",
            "tier": "Seviye 4 — Kaotik",
            "desc": "Sarsılmaz iyileşme gücü ve çizgi roman olduğunun farkındalığıyla ünlü paralı asker.",
            "origin": "Kanser tedavisi vaadiyle Weapon X programına katılan Wade Wilson, Wolverine’in iyileşme faktöründen esinlenen bir deneyle neredeyse ölümsüz olur fakat zihinsel ve fiziksel izler taşır. Bu başlangıç, Deadpool (Wade Wilson) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Anti-Kahramanlar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Kara mizahı, beklenmedik fedakârlıkları ve dördüncü duvarı kırarak doğrudan okura seslenmesiyle benzersiz bir yer edinmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Deadpool’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Aşırı iyileşme faktörü, kılıç/silah ustalığı ve öngörülemez taktikler.",
            "stats": [
                  46,
                  94,
                  60,
                  66,
                  20
            ],
            "legacy": "Deadpool, ilk çıkış tarihi olan The New Mutants #98 (1991) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — kaotik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En popüler teori, Deadpool’un dördüncü duvarı kırmasının bir delilik değil, aslında yaşadığı acı verici deneyler sonucunda ‘kendi gerçekliğinin kurgusal olduğunu’ fark etmesinden doğan süper farkındalık olmasıdır."
      },
      {
            "id": "m-punisher",
            "cat": "antihero",
            "name": "Punisher (Frank Castle)",
            "badge": "Taktik İntikamcı",
            "debut": "The Amazing Spider-Man #129 (1974)",
            "tier": "Seviye 5 — İnsan",
            "desc": "Ailesinin kaybından sonra suç dünyasına acımasız savaş açan eski denizci.",
            "origin": "Eski Deniz Piyadesi Frank Castle, Central Park’ta ailesini bir mafya çatışmasında kaybettiğinde yasal sistemin yetersizliğine inanıp kendi adaletini uygulamaya başlar. Bu başlangıç, Punisher (Frank Castle) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Anti-Kahramanlar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Süper kahramanlarla sık sık ahlaki yöntem çatışması yaşasa da organize suçla mücadelesi hiç durmamıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Punisher’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "İleri askerî taktik, patlayıcı/silah uzmanlığı ve yüksek acı eşiği.",
            "stats": [
                  32,
                  48,
                  72,
                  46,
                  12
            ],
            "legacy": "Punisher, ilk çıkış tarihi olan The Amazing Spider-Man #129 (1974) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 5 — i̇nsan ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Punisher’ın neden süper kahramanlar tarafından kalıcı olarak durdurulmadığı sorusuna verilen en yaygın yanıt, kahramanların gizlice onun yöntemlerini onaylamasa bile yasal sistemin açığını kapattığını bilmesidir."
      },
      {
            "id": "m-venom",
            "cat": "antihero",
            "name": "Venom (Eddie Brock)",
            "badge": "Ölümcül Koruyucu",
            "debut": "The Amazing Spider-Man #300 (1988)",
            "tier": "Seviye 4 — Simbiyot",
            "desc": "Spider-Man’in eski rakibinden kozmik simbiyot kahramanına evrilen karakter.",
            "origin": "Kariyeri sarsılan gazeteci Eddie Brock, Peter Parker’ın terk ettiği uzaylı Klyntar simbiyotuyla birleşir. Ortak öfkeleri Venom’u doğurur. Bu başlangıç, Venom (Eddie Brock) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Anti-Kahramanlar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Zamanla masumları koruyan bir anti-kahramana dönüşmüş; King in Black (2020–2021) krizinde Knull’a karşı evreni kurtararak kozmik bir role yükselmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Venom’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Süper güç, şekil değiştirme, organik ağ, örümcek hissine bağışıklık ve iyileşme.",
            "stats": [
                  72,
                  78,
                  58,
                  74,
                  40
            ],
            "legacy": "Venom, ilk çıkış tarihi olan The Amazing Spider-Man #300 (1988) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — simbiyot ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Klyntar simbiyotlarının aslında başlangıçta saf bir karanlık değil, Knull tarafından bükülmüş bir kozmik iletişim ağı olduğu teorisi King in Black hikâyesiyle büyük ölçüde doğrulandı."
      },
      {
            "id": "m-blade",
            "cat": "antihero",
            "name": "Blade (Eric Brooks)",
            "badge": "Vampir Avcısı",
            "debut": "Tomb of Dracula #10 (1973)",
            "tier": "Seviye 4 — Doğaüstü Avcı",
            "desc": "Vampirlerin tüm güçlerine sahip olup zayıflıklarını taşımayan Günışığı Gezgini.",
            "origin": "Annesi doğum sırasında bir vampir tarafından ısırıldığı için Eric Brooks yarı vampir doğar ve ömrünü karanlık yaratıklarla savaşmaya adar. Bu başlangıç, Blade (Eric Brooks) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Anti-Kahramanlar kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Marvel’in doğaüstü cephesinde Midnight Sons ve Avengers saflarında kritik görevler üstlenmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Blade’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Vampir hızı/gücü, gün ışığına dayanıklılık, kılıç ustalığı ve uzun ömür.",
            "stats": [
                  54,
                  68,
                  66,
                  74,
                  20
            ],
            "legacy": "Blade, ilk çıkış tarihi olan Tomb of Dracula #10 (1973) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — doğaüstü avcı ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Blade’in hem vampir hem insan dünyasında dışlanmış olması, onun Marvel’in doğaüstü (Midnight Sons) cephesini insanlığın en sessiz savunma hattı haline getirir."
      },
      {
            "id": "m-doom",
            "cat": "villains",
            "name": "Doctor Doom (Victor von Doom)",
            "badge": "Latveria Hükümdarı",
            "debut": "Fantastic Four #5 (1962)",
            "tier": "Seviye 2–3 — Stratejik Zirve",
            "desc": "Bilim ile büyüyü birleştiren en büyük Marvel kötülerinden biri.",
            "origin": "Latveria’da baskı altında büyüyen Victor von Doom, annesinin ruhunu kurtarmak için hem bilim hem kara büyü alanında ustalaşır. Yüzünü yakan bir deney hatasından Reed Richards’ı sorumlu tutar. Bu başlangıç, Doctor Doom (Victor von Doom) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Büyük Kötüler kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "2015 Secret Wars olayında Beyonders’ın gücünü ele geçirip dağılan evrenlerden Battleworld’ü yaratmış ve God Emperor Doom olarak hüküm sürmüştür. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Doctor Doom’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Gelişmiş zırh, yüksek mistik büyü bilgisi, diplomatik dokunulmazlık ve dahi strateji.",
            "stats": [
                  86,
                  84,
                  99,
                  68,
                  90
            ],
            "legacy": "Doctor Doom, ilk çıkış tarihi olan Fantastic Four #5 (1962) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — stratejik zirve ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "En büyük Doomsday/Secret Wars forum teorisi, Doctor Doom’un Kang Konseyi’ni daha en başta tek başına yok ederek ‘gerçek çoklu evren krizini durdurmaya çalışan tek kişinin kendisi olduğunu’ ilan etmesidir."
      },
      {
            "id": "m-thanos",
            "cat": "villains",
            "name": "Thanos",
            "badge": "Deli Titan",
            "debut": "Iron Man #55 (1973)",
            "tier": "Seviye 2 — Kozmik Tehdit",
            "desc": "Ölüm kavramına saplantılı, evrensel dengeyi yıkımla arayan Titan.",
            "origin": "Satürn’ün uydusu Titan’daki Eternals kolonisinden doğan Thanos, Deviant geni nedeniyle dışlanır ve zekâsı ile gücünü kozmik fetihlere yöneltir. Bu başlangıç, Thanos karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Büyük Kötüler kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "1991 tarihli The Infinity Gauntlet serisinde altı Sonsuzluk Taşı’nı toplayarak evrendeki yaşamın yarısını tek hamlede yok etmesiyle çizgi roman tarihine geçmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Thanos’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Yüksek fiziksel/kozmik dayanıklılık, enerji patlamaları, dahi strateji ve Sonsuzluk Taşları kullanımı.",
            "stats": [
                  92,
                  92,
                  92,
                  66,
                  88
            ],
            "legacy": "Thanos, ilk çıkış tarihi olan Iron Man #55 (1973) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2 — kozmik tehdit ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Ünlü ‘T.H.A.N.O.S.’ teorisi Sonsuzluk Taşları’nın saklandığı nesnelerin (Tesseract, ?, Aether, Necklace, Orb, Scepter) Thanos adını oluşturduğunu iddia etmiş ve yıllarca Reddit’in en çok konuşulan bulmacası olmuştur."
      },
      {
            "id": "m-loki",
            "cat": "villains",
            "name": "Loki Laufeyson",
            "badge": "Kurnazlık Tanrısı",
            "debut": "Journey into Mystery #85 (1962)",
            "tier": "Seviye 3 — Mistik",
            "desc": "Buz Devi kökenli Asgard prensi; yanılsamanın ve değişimin ustası.",
            "origin": "Odin tarafından Bebekken Asgard’a alınıp Thor ile büyütülen Loki, her zaman gölgede kaldığını hissederek zekâsı ve büyüsüyle güç oyunlarına yönelir. Bu başlangıç, Loki Laufeyson karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Büyük Kötüler kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Yıllar içinde yıkıcı bir düşmandan “Hikâyeler Tanrısı”na ve zaman zaman evreni kurtaran karmaşık bir figüre dönüşmüştür. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Loki Laufeyson’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Yanılsama büyüsü, şekil değiştirme, teleportasyon ve yüksek kurnazlık.",
            "stats": [
                  66,
                  70,
                  91,
                  68,
                  74
            ],
            "legacy": "Loki Laufeyson, ilk çıkış tarihi olan Journey into Mystery #85 (1962) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 3 — mistik ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Infinity War sonrasında Loki’nin aslında ölmediği, Bruce Banner’ın kılığına girerek saklandığı teorisi çok konuşuldu; ancak asıl büyük dönüşü TVA ve Zaman Ağacı’nı tutan ‘Hikâyeler Tanrısı’ rolüyle gerçekleşti."
      },
      {
            "id": "m-kang",
            "cat": "villains",
            "name": "Kang the Conqueror",
            "badge": "Zaman Fatihi",
            "debut": "The Avengers #8 (1964)",
            "tier": "Seviye 2–3 — Zaman/Teknoloji",
            "desc": "31. yüzyıl teknolojisiyle zaman çizelgelerini fetheden stratejist.",
            "origin": "Uzak gelecekte yaşayan Nathaniel Richards, zaman yolculuğu teknolojisini keşfederek tarih boyunca farklı çağlarda ve paralel evrenlerde hüküm sürer. Bu başlangıç, Kang the Conqueror karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Büyük Kötüler kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Rama-Tut, Immortus ve Iron Lad gibi birbirinden farklı hedeflere sahip sayısız varyantı Avengers’ı defalarca sınamıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Kang the Conqueror’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Gelecek yüzyıl savaş zırhı, zaman manipülasyonu ve çoklu evren orduları.",
            "stats": [
                  72,
                  74,
                  95,
                  76,
                  88
            ],
            "legacy": "Kang the Conqueror, ilk çıkış tarihi olan The Avengers #8 (1964) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — zaman/teknoloji ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Popüler bir teoriye göre Tony Stark’ın genç bir varyantı veya Iron Lad bağlantısı, Kang’ın zaman çizelgeleri üzerindeki takıntısını Stark teknolojisiyle doğrudan ilişkilendirir."
      },
      {
            "id": "m-ultron",
            "cat": "villains",
            "name": "Ultron",
            "badge": "Sentetik Tehdit",
            "debut": "The Avengers #54 (1968)",
            "tier": "Seviye 2–3 — Yapay Zekâ",
            "desc": "İnsanlığın kusurlu olduğu sonucuna varan ölümsüz yapay zekâ.",
            "origin": "Çizgi romanlarda Hank Pym (MCU’da Tony Stark ve Bruce Banner) tarafından geliştirilen Ultron, kısa sürede bilince ulaşıp yaratıcılarını ve organik yaşamı yok etmeyi amaçlar. Bu başlangıç, Ultron karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Büyük Kötüler kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Her yenilgide kendini daha güçlü bir adamantium gövdeyle yeniden inşa eder; Age of Ultron ve Annihilation: Conquest’te büyük yıkımlara yol açmıştır. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Ultron’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Adamantium zırh, yüksek enerji ışınları, zihin kontrolü ve sınırsız ağ yayılımı.",
            "stats": [
                  86,
                  92,
                  94,
                  74,
                  64
            ],
            "legacy": "Ultron, ilk çıkış tarihi olan The Avengers #54 (1968) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — yapay zekâ ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Ultron’un asla tamamen silinemediği; her defasında internetin veya kozmik bir sinyalin en ücra köşesinde tek bir kod satırı olarak hayatta kalıp yeniden doğmayı beklediği öne sürülür."
      },
      {
            "id": "m-apocalypse",
            "cat": "villains",
            "name": "Apocalypse (En Sabah Nur)",
            "badge": "İlk Mutant",
            "debut": "X-Factor #5 (1986)",
            "tier": "Seviye 2–3 — Kadim Güç",
            "desc": "Yalnızca en güçlülerin hayatta kalmasını savunan binlerce yıllık mutant.",
            "origin": "Antik Mısır’da doğan En Sabah Nur, Celestial teknolojisiyle bedenini güçlendirerek çağlar boyunca uygarlıkları “güçlü olanın seçilimi” sınavından geçirmiştir. Bu başlangıç, Apocalypse (En Sabah Nur) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Büyük Kötüler kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Age of Apocalypse (1995) alternatif zaman çizelgesinin merkezindedir; Krakoa döneminde ise beklenmedik bir tarihsel rol üstlenmiştir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Apocalypse’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Moleküler şekil değiştirme, Celestial zırhı, yüksek dayanıklılık ve enerji gücü.",
            "stats": [
                  88,
                  90,
                  88,
                  62,
                  72
            ],
            "legacy": "Apocalypse, ilk çıkış tarihi olan X-Factor #5 (1986) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 2–3 — kadim güç ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Apocalypse’in binlerce yıldır insanlığı zorlamasının arkasında yalnızca zalimlik değil, gelecekte gelecek olan Celestials yargısına karşı Dünya’yı hazırlama amacı olduğu teorisi X-Men okurları arasında çok tutulur."
      },
      {
            "id": "m-goblin",
            "cat": "villains",
            "name": "Green Goblin (Norman Osborn)",
            "badge": "Karanlık Stratejist",
            "debut": "The Amazing Spider-Man #14 (1964)",
            "tier": "Seviye 4 — Taktik/Güç",
            "desc": "Spider-Man’in en kişisel ve yıkıcı düşmanı.",
            "origin": "Oscorp’un hırslı yöneticisi Norman Osborn, Goblin Serumu’nu kendinde deneyerek yüksek güç ve zekâ kazanır fakat ciddi bir akıl dengesizliği yaşar. Bu başlangıç, Green Goblin (Norman Osborn) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Büyük Kötüler kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Gwen Stacy’nin trajik kaybı ve Dark Reign (2008–2009) döneminde S.H.I.E.L.D.’ın yerine H.A.M.M.E.R.’ı yönetmesi en büyük izleridir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Green Goblin’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Süper insan gücü, glider uçuşu, balkabağı bombaları ve manipülatif zekâ.",
            "stats": [
                  60,
                  64,
                  88,
                  70,
                  22
            ],
            "legacy": "Green Goblin, ilk çıkış tarihi olan The Amazing Spider-Man #14 (1964) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 4 — taktik/güç ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Norman Osborn’un hem Peter Parker’ın baba figürüne benzemesi hem de en büyük düşmanı olması, onun Spider-Man’in kendi gölgesi ve karanlık alternatifi olduğu görüşünü güçlendirir."
      },
      {
            "id": "m-kingpin",
            "cat": "villains",
            "name": "Kingpin (Wilson Fisk)",
            "badge": "Suç İmparatoru",
            "debut": "The Amazing Spider-Man #50 (1967)",
            "tier": "Seviye 5 — Stratejik/Sokak",
            "desc": "New York yeraltı dünyasının ağır siklet hükümdarı.",
            "origin": "Sıfırdan yükselip şehrin en güçlü suç ağını kuran Wilson Fisk, görünüşte saygın bir iş insanı ama gerçekte acımasız bir stratejisttir. Bu başlangıç, Kingpin (Wilson Fisk) karakterini yalnızca güçleriyle değil, aldığı ahlaki kararlar ve yaşadığı iç çatışmalarla da Büyük Kötüler kategorisinin unutulmaz figürlerinden biri haline getirmiştir.",
            "arcs": "Özellikle Daredevil ve Spider-Man hikâyelerinde fiziksel gücünün ötesinde hukuk ve siyaseti silah olarak kullanmasıyla tehlikelidir. Yayın hayatı boyunca farklı yazar ve çizerlerin elinde olgunlaşan bu hikâye yayları, Kingpin’ın evrenin büyük kırılmalarında (kozmik savaşlar, takım bölünmeleri ve alternatif gerçeklik krizleri) nasıl sürekli yeniden yorumlandığını gözler önüne serer.",
            "powers": "Olağanüstü kas kütlesi/güç, sumo ve dövüş teknikleri, kusursuz suç ağı.",
            "stats": [
                  46,
                  56,
                  90,
                  34,
                  12
            ],
            "legacy": "Kingpin, ilk çıkış tarihi olan The Amazing Spider-Man #50 (1967) döneminden bu yana Marvel mitolojisinin temel taşlarından biri kabul edilir. Çizgi romanlarda seviye 5 — stratejik/sokak ölçeğinde konumlanması, hem bireysel serilerde hem de çoklu evren çapındaki olaylarda dramatik dengeyi belirleyen önemli bir faktördür.",
            "theory": "Kingpin’in hiçbir süper güce sahip olmadan Daredevil ve Spider-Man gibi kahramanları alt edebilmesinin nedeni, şehri fiziksel güçle değil bürokrasi, medya ve korkuyla yönetmesidir."
      }
];

      const MARVEL_COMIC_ERAS = [
      {
            "era": "1. Kozmik Şafak & Yedinci Kozmos",
            "tag": "Zamanın Başlangıcı",
            "story": "Marvel kozmolojisine göre evrenimiz tek seferde değil, ardışık döngüler halinde (Kozmoslar) doğup yok olmuştur. Önceki Altıncı Kozmos çöktüğünde Taa gezegenindeki bilim insanı Galan kozmik enerjiyle birleşip yeni evrende Galactus olarak uyanır. Yedinci Kozmos’un doğuşuyla Eternity (Zaman), Infinity (Uzay), Death (Ölüm) ve Oblivion gibi soyut varlıklar şekillenir. Ardından kadim Celestials (Gökseller) Dünya’daki ilkel yaşam üzerinde deneyler yaparak insanların içinde gelecekte mutantlara dönüşecek X-genini, ayrıca Eternals ve Deviants soylarını bırakır.",
            "events": [
                  "Altıncı Kozmos’un çöküşü ve Galactus’un doğuşu",
                  "Celestials’ın Dünya’ya gelişi",
                  "Eternals, Deviants ve X-gen tohumları"
            ],
            "heroes": [
                  "One-Above-All",
                  "Living Tribunal",
                  "Eternity",
                  "Galactus"
            ]
      },
      {
            "era": "2. Antik Çağlar & Gizli Uygarlıklar",
            "tag": "M.Ö. — 1938",
            "story": "M.Ö. binlerce yıl önce Atlantis ve Wakanda gibi yüksek kültürler yükselişe geçer. Mısır’da doğan En Sabah Nur (Apocalypse), Celestial teknolojisiyle ilk büyük mutant figür haline gelir. Wakanda’ya düşen vibranyum meteoru ise Kara Panter geleneğini doğurur. Orta Çağ’da Odin yönetimindeki Asgard, Dokuz Diyar’da düzen kurarken; K’un-Lun gibi mistik şehirler dünyadan gizli varlığını sürdürür. Bu çağ, modern süper kahramanların miras alacağı tüm efsanelerin temelini atar.",
            "events": [
                  "Vibranyum meteorunun Wakanda’ya düşmesi",
                  "En Sabah Nur’un (Apocalypse) yükselişi",
                  "Atlantis ve Asgard krallıklarının kuruluşu"
            ],
            "heroes": [
                  "Black Panther Soyu",
                  "Thor / Asgard",
                  "Apocalypse",
                  "Namor"
            ]
      },
      {
            "era": "3. Altın Çağ — Timely Comics (1939–1956)",
            "tag": "Kahramanlığın İlk Kıvılcımı",
            "story": "Marvel Comics #1 (Ekim 1939) ile ilk nesil kahramanlar okurla buluşur: sentetik insan Human Torch (Jim Hammond) ve Atlantis prensi Namor. II. Dünya Savaşı yaklaşırken 1941’de Captain America Comics #1 yayımlanır ve Steve Rogers tüm dünyaya umut simgesi olarak sunulur. Savaşın sonunda Steve’in donup kaybolmasıyla birlikte Invaders çağı kapanır; 1950’lerde ise bilim kurgu, canavar ve gizem çizgi romanları ön plana çıkar.",
            "events": [
                  "Marvel Comics #1 (1939)",
                  "Captain America Comics #1 (1941)",
                  "Invaders ekibinin savaş görevleri"
            ],
            "heroes": [
                  "Captain America",
                  "Bucky Barnes",
                  "Human Torch (1939)",
                  "Namor"
            ]
      },
      {
            "era": "4. Gümüş Çağ — Modern Evrenin Doğuşu (1961–1970)",
            "tag": "Büyük Patlama Yılları",
            "story": "Stan Lee, Jack Kirby ve Steve Ditko’nun öncülüğünde Kasım 1961’de çıkan Fantastic Four #1, insanî kusurları, aile içi tartışmaları ve günlük kaygıları olan kahramanlar çağını başlatır. 1962’de Hulk, Thor, Spider-Man ve Ant-Man; 1963’te Iron Man, Doctor Strange, Avengers ve X-Men; 1964’te Daredevil; 1966’da ise Galactus, Silver Surfer ve Black Panther sahneye çıkar. Sadece birkaç yıl içinde günümüz Marvel evreninin neredeyse tüm temel sütunları inşa edilir.",
            "events": [
                  "Fantastic Four #1 (1961)",
                  "Amazing Fantasy #15 — Spider-Man (1962)",
                  "Avengers #1 ve X-Men #1 (1963)",
                  "Galactus Üçlemesi (1966)"
            ],
            "heroes": [
                  "Fantastic Four",
                  "Spider-Man",
                  "Avengers",
                  "X-Men",
                  "Silver Surfer"
            ]
      },
      {
            "era": "5. Bronz Çağ — Karanlık Temalar & Kozmik Savaşlar (1970–1985)",
            "tag": "Olgunlaşma Dönemi",
            "story": "1970’lerle birlikte çizgi romanlar toplumsal sorunlara, psikolojik travmalara ve kozmik destanlara yönelir. Gwen Stacy’nin ölümü süper kahramanların yenilmez olmadığı gerçeğini gösterir. 1974’te Wolverine ve Punisher sahneye çıkar; 1975’te uluslararası yeni X-Men kadrosu (Storm, Nightcrawler, Colossus) büyük bir çıkış yakalar. 1980’de Dark Phoenix Saga, 1981’de Days of Future Past ve 1984–1985’te ise kahramanları tek bir çatışmada buluşturan ilk Secret Wars serisi döneme damga vurur.",
            "events": [
                  "Wolverine ve Punisher’ın doğuşu (1974)",
                  "Dark Phoenix Saga (1980)",
                  "Days of Future Past (1981)",
                  "Secret Wars (1984–1985)"
            ],
            "heroes": [
                  "Wolverine",
                  "Storm",
                  "Jean Grey",
                  "Punisher",
                  "Ghost Rider"
            ]
      },
      {
            "era": "6. Modern Çağ — Sonsuzluk & Karanlık Anti-Kahramanlar (1985–2000)",
            "tag": "Yeni İkonlar",
            "story": "Bu dönemde Venom (1988), Gambit (1990) ve Deadpool (1991) gibi karanlık veya mizahi anti-kahramanlar hızla popülerleşir. Kozmik cephede ise 1991 tarihli The Infinity Gauntlet serisi Thanos’un altı Sonsuzluk Taşı’nı toplayarak evrenin yarısını silmesini ve Adam Warlock’un önderliğindeki kahramanların direnişini anlatır. 1995’te Age of Apocalypse alternatif bir X-Men dünyası sunarken 1997’de eski kötülerin kahramanlığa soyunduğu Thunderbolts okurla buluşur.",
            "events": [
                  "Venom’un çıkışı (1988)",
                  "The Infinity Gauntlet (1991)",
                  "Deadpool’un doğuşu (1991)",
                  "Age of Apocalypse (1995)"
            ],
            "heroes": [
                  "Thanos",
                  "Adam Warlock",
                  "Venom",
                  "Deadpool",
                  "Gambit"
            ]
      },
      {
            "era": "7. 2000’ler — Büyük Çapraz Olaylar (2000–2010)",
            "tag": "Earth-616 Sarsılıyor",
            "story": "On yıl boyunca peş peşe gelen dev olay serileri evrenin siyasi ve duygusal yapısını altüst eder. Avengers Disassembled (2004) takımı parçalarken House of M (2005) Wanda’nın gerçekliği değiştirmesiyle mutant nüfusunu yok olma eşiğine getirir. Civil War (2006–2007) Tony Stark ile Steve Rogers’ı karşı karşıya getirir. Aynı dönemde Annihilation (2006) kozmik cepheyi yeniler, World War Hulk (2007) ve Secret Invasion (2008) ile güven duygusu tamamen sarsılır; Norman Osborn’un Dark Reign dönemi başlar.",
            "events": [
                  "House of M (2005)",
                  "Civil War (2006–2007)",
                  "Annihilation (2006)",
                  "Secret Invasion (2008)"
            ],
            "heroes": [
                  "Scarlet Witch",
                  "Iron Man",
                  "Captain America",
                  "Nova",
                  "Hulk"
            ]
      },
      {
            "era": "8. 2010’lar — Kesişimler & Gizli Savaşlar (2010–2019)",
            "tag": "Çoklu Evrenin Çöküşü",
            "story": "Avengers vs. X-Men (2012) ve Thanos’un Dünya’ya saldırdığı Infinity (2013) sonrasında, asıl kıyamet paralel evrenlerin birbirine çarptığı Kesişimler (Incursions) kriziyle başlar. Reed Richards ve gizli Illuminati konseyi evreni kurtarmaya çalışsa da 2015’te Earth-616 dahil tüm gerçeklikler çöker. Doctor Doom, Beyonders’ın gücünü alıp Battleworld’ü kurar. Secret Wars (2015–2016) sonunda Reed Richards ve Franklin Richards çoklu evreni yeniden inşa eder; Miles Morales ana evrene geçer.",
            "events": [
                  "Avengers vs. X-Men (2012)",
                  "Incursions Krizi",
                  "Secret Wars & Battleworld (2015–2016)",
                  "Miles Morales’in Earth-616’ya geçişi"
            ],
            "heroes": [
                  "Doctor Doom",
                  "Mister Fantastic",
                  "Miles Morales",
                  "Black Panther",
                  "Spider-Man"
            ]
      },
      {
            "era": "9. Güncel Dönem — Krakoa, Knull & Yeni Ultimate (2019–Günümüz)",
            "tag": "Sekizinci Kozmos",
            "story": "2019’da House of X / Powers of X ile mutantlar Krakoa adasında kendi bağımsız uluslarını ve diriliş protokollerini kurarak tarihin en büyük sıçramalarından birini yapar. 2020–2021’de simbiyot tanrısı Knull’un istilası (King in Black) Venom’u kozmik bir konuma taşır. Ardından Judgment Day (2022) ve Krakoa çağının sonlanışı yeni bir X-Men başlangıcına (From the Ashes) zemin hazırlarken, 2023–2024’te tamamen yenilenen Ultimate Universe çizgi roman dünyasına taze bir alternatif zaman çizelgesi kazandırır.",
            "events": [
                  "House of X / Krakoa Ulusu (2019)",
                  "King in Black (2020–2021)",
                  "Judgment Day (2022)",
                  "Yeni Ultimate Universe (2023–2024)"
            ],
            "heroes": [
                  "Professor X",
                  "Magneto",
                  "Venom",
                  "Spider-Man",
                  "Ms. Marvel"
            ]
      }
];

      const MCU_ITEMS = [
        { phase: 'Faz 1', release: 2011, chrono: 1, title: 'Captain America: The First Avenger', year: '2011', time: '1942–1945', noSpoiler: 'İkinci Dünya Savaşı’nda orduya katılmak isteyen Steve Rogers’ın Süper Asker programına seçilmesi ve ilk büyük tehditle karşılaşması.', spoiler: 'Tesseract (Uzay Taşı) tanıtılır. Steve Rogers uçağı buzullara indirip yaklaşık 70 yıl donmuş halde kalır ve modern çağda uyanır.' },
        { phase: 'Faz 3', release: 2019, chrono: 2, title: 'Captain Marvel', year: '2019', time: '1995', noSpoiler: 'Hafızasını kaybetmiş Kree savaşçısı Carol Danvers’ın 1990’larda Dünya’ya gelerek genç Nick Fury ile tanışması.', spoiler: 'Skrull halkının mülteci olduğu ortaya çıkar. Tesseract’ın ışık hızı motorunda kullanıldığı ve Avengers girişimine ilhamın Carol’dan geldiği açıklanır.' },
        { phase: 'Faz 1', release: 2008, chrono: 3, title: 'Iron Man', year: '2008', time: '2008–2009', noSpoiler: 'Silah üreticisi Tony Stark’ın kaçırıldıktan sonra yüksek teknolojili zırh üretip rotasını değiştirmesi.', spoiler: 'Obadiah Stane ihanete uğratır ve yenilir. Tony basın toplantısında kimliğini açıklar; jenerik sonrası Nick Fury “Avengers Girişimi”nden söz eder.' },
        { phase: 'Faz 1', release: 2010, chrono: 4, title: 'Iron Man 2', year: '2010', time: '2010', noSpoiler: 'Kimliği açığa çıkan Tony Stark’ın hükümet baskısı ve yeni rakiplerle mücadelesi; Black Widow’un ilk çıkışı.', spoiler: 'Howard Stark’ın bıraktığı şemayla Tony yeni bir element sentezler. Jenerik sonunda New Mexico çölünde Thor’un çekici Mjolnir bulunur.' },
        { phase: 'Faz 1', release: 2011, chrono: 5, title: 'Thor', year: '2011', time: '2010', noSpoiler: 'Kibirli Asgard prensi Thor’un Dünya’ya sürgün edilip alçakgönüllülüğü öğrenme süreci.', spoiler: 'Loki’nin kökeni ortaya çıkar ve Bifrost köprüsü yıkılır. Jenerik sonunda Erik Selvig’e Tesseract gösterilirken Loki’nin onu etkilediği görülür.' },
        { phase: 'Faz 1', release: 2012, chrono: 6, title: 'The Avengers', year: '2012', time: '2012', noSpoiler: 'Dünya’yı tehdit eden büyük bir işgal karşısında farklı karakterlerdeki kahramanların ilk kez tek takım olarak birleşmesi.', spoiler: 'Loki ve Chitauri ordusu New York’ta yenilir. Ajan Coulson ölür; jenerik sonrası perde arkasındaki gerçek tehdidin Thanos olduğu gösterilir.' },
        { phase: 'Faz 2', release: 2013, chrono: 7, title: 'Iron Man 3', year: '2013', time: '2012 Sonu', noSpoiler: 'New York olaylarının ardından travma yaşayan Tony Stark’ın Mandarin adlı tehdidi araştırması.', spoiler: 'Mandarin’in bir oyuncu olduğu anlaşılır; asıl düşman Aldrich Killian’dır. Tony tüm zırhlarını imha edip kalbindeki şarapneli ameliyatla aldırır.' },
        { phase: 'Faz 2', release: 2013, chrono: 8, title: 'Thor: The Dark World', year: '2013', time: '2013', noSpoiler: 'Kadim Karanlık Elfler’in evrene karanlık getirebilecek gizemli bir gücü geri almak istemesi.', spoiler: 'Aether’in Gerçeklik Taşı olduğu açıklanır. Thor’un annesi Frigga ölür; Loki kendini ölmüş gibi gösterip Odin’in kılığına girerek tahta geçer.' },
        { phase: 'Faz 2', release: 2014, chrono: 9, title: 'Captain America: The Winter Soldier', year: '2014', time: '2014', noSpoiler: 'Steve Rogers’ın modern casusluk dünyasında kime güveneceğini sorguladığı politik gerilim hikâyesi.', spoiler: 'Hydra’nın S.H.I.E.L.D. içine sızdığı ortaya çıkar ve kurum çöker. Winter Soldier’ın Bucky Barnes olduğu anlaşılır.' },
        { phase: 'Faz 2', release: 2014, chrono: 10, title: 'Guardians of the Galaxy', year: '2014', time: '2014', noSpoiler: 'Farklı gezegenlerden gelen beş uyumsuz maceracının galaksiyi kurtarmak için istemeyerek bir araya gelmesi.', spoiler: 'Mor kürenin Güç Taşı olduğu ortaya çıkar. Ekip taşı kullanarak Ronan’ı yener; Groot kendini feda edip küçük bir filiz olarak yeniden doğar.' },
        { phase: 'Faz 2', release: 2015, chrono: 11, title: 'Avengers: Age of Ultron', year: '2015', time: '2015', noSpoiler: 'Dünya’yı korumak amacıyla tasarlanan bir yapay zekânın kontrolden çıkmasıyla takımın sınanması.', spoiler: 'Ultron Sokovia’yı havaya kaldırıp yok etmeye çalışır. Quicksilver ölür, Vision (Zihin Taşı ile) ekibe katılır; Hulk Quinjet’le uzaya gider.' },
        { phase: 'Faz 2', release: 2015, chrono: 12, title: 'Ant-Man', year: '2015', time: '2015', noSpoiler: 'Scott Lang’ın küçülme teknolojisiyle bir soygun planlayıp kahramanlığa adım atması.', spoiler: 'Scott Kuantum Âlemi’ne girip geri dönmeyi başarır; bu keşif ileride Endgame’deki zaman yolculuğunun temelini oluşturur.' },
        { phase: 'Faz 3', release: 2016, chrono: 13, title: 'Captain America: Civil War', year: '2016', time: '2016', noSpoiler: 'Kahramanların denetlenmesi konusunda ikiye bölünen Avengers üyelerinin ideolojik ve fiziksel çatışması.', spoiler: 'Zemo’nun planıyla Tony, ebeveynlerini Winter Soldier’ın öldürdüğünü öğrenir. Ekip dağılır; Black Panther ve Spider-Man MCU’ya katılır.' },
        { phase: 'Faz 3', release: 2016, chrono: 14, title: 'Doctor Strange', year: '2016', time: '2016–2017', noSpoiler: 'Ellerini kaybeden cerrah Stephen Strange’in Nepal’de mistik sanatları keşfetmesi.', spoiler: 'Agamotto’nun Gözü’nün Zaman Taşı olduğu ortaya çıkar. Strange zaman döngüsüyle Dormammu’yu Dünya’dan uzaklaşmaya ikna eder.' },
        { phase: 'Faz 3', release: 2017, chrono: 15, title: 'Spider-Man: Homecoming', year: '2017', time: '2016 Sonu', noSpoiler: 'Lise öğrencisi Peter Parker’ın sıradan yaşamı ile kahramanlık sorumluluğu arasındaki dengeyi araması.', spoiler: 'Vulture’ın Liz’in babası olduğu ortaya çıkar. Peter, Tony’nin sunduğu resmi Avengers teklifini şimdilik reddeder.' },
        { phase: 'Faz 3', release: 2017, chrono: 16, title: 'Thor: Ragnarok', year: '2017', time: '2017', noSpoiler: 'Thor’un Sakaar gezegeninde mahsur kalıp Hulk ve eski müttefikleriyle Asgard’a dönmeye çalışması.', spoiler: 'Hela Mjolnir’i yok eder ve Thor gözünü kaybeder. Asgard, Surtur tarafından yok edilir; halk uzay gemisiyle kaçar ve Thanos’un gemisiyle karşılaşır.' },
        { phase: 'Faz 3', release: 2018, chrono: 17, title: 'Avengers: Infinity War', year: '2018', time: '2018', noSpoiler: 'Evrenin dört bir yanındaki kahramanların altı Sonsuzluk Taşı’nı korumak için ortak bir düşmana karşı mücadelesi.', spoiler: 'Thanos altı taşı toplar ve parmak şıklatmasıyla evrendeki yaşamın yarısını (birçok kahraman dahil) toza dönüştürür.' },
        { phase: 'Faz 3', release: 2019, chrono: 18, title: 'Avengers: Endgame', year: '2019', time: '2023', noSpoiler: 'Beş yıl sonra hayatta kalan kahramanların kaybettiklerini geri getirmek için son bir plana girişmesi.', spoiler: 'Zaman soygunuyla taşlar toplanır ve Bruce Banner herkesi geri getirir. Tony Stark son şıklatmayı yaparak kendini feda eder; Natasha Romanoff Ruh Taşı için ölür.' },
        { phase: 'Faz 4', release: 2021, chrono: 19, title: 'Loki (1. Sezon)', year: '2021', time: 'Zaman Dışı', noSpoiler: '2012’den kaçan Loki varyantının Zaman Değişkenliği Kurumu (TVA) ile karşılaşması.', spoiler: 'He Who Remains öldürülünce Kutsal Zaman Çizelgesi dallanır ve Çoklu Evren resmen serbest kalır.' },
        { phase: 'Faz 4', release: 2021, chrono: 20, title: 'Spider-Man: No Way Home', year: '2021', time: '2024', noSpoiler: 'Kimliği açığa çıkan Peter Parker’ın Doctor Strange’den büyü yardımı isterken çoklu evren krizini tetiklemesi.', spoiler: 'Önceki serilerden iki Spider-Man ve düşmanları geri döner. May Hala ölür; evreni kurtarmak için tüm dünya Peter Parker’ı unutur.' },
        { phase: 'Faz 4', release: 2022, chrono: 21, title: 'Doctor Strange in the Multiverse of Madness', year: '2022', time: '2024–2025', noSpoiler: 'Evrenler arası sıçrayabilen America Chavez’i korumak için Strange’in alternatif gerçekliklere yolculuğu.', spoiler: 'Wanda’nın Darkhold etkisinde kötü tarafa geçtiği ortaya çıkar; Illuminati (Earth-838) yenilir ve Wanda Darkhold’ları yok eder.' },
        { phase: 'Faz 5', release: 2023, chrono: 22, title: 'Guardians of the Galaxy Vol. 3', year: '2023', time: '2025–2026', noSpoiler: 'Ekibin Rocket’ın geçmişiyle yüzleşip arkadaşlarını kurtarmak için çıktığı duygusal veda görevi.', spoiler: 'High Evolutionary yenilir; orijinal ekip farklı yollara ayrılır ve Rocket yeni Guardians ekibinin lideri olur.' },
        { phase: 'Faz 5', release: 2024, chrono: 23, title: 'Deadpool & Wolverine', year: '2024', time: 'Çoklu Evren', noSpoiler: 'Deadpool’un kendi evrenini kurtarmak için bir Wolverine varyantıyla TVA gözetimindeki Void’e düşmesi.', spoiler: 'Eski 20th Century Fox dönemi karakterlerine saygı duruşu yapılır; Deadpool ve Wolverine evreni kurtarıp “Anchor Being” dengesini korur.' },
        { phase: 'Faz 5–6', release: 2025, chrono: 24, title: '2025–2027 Yol Haritası (Faz 5–6)', year: '2025+', time: 'Gelecek', noSpoiler: 'Captain America: Brave New World (2025), Thunderbolts* (2025) ve The Fantastic Four: First Steps (2025) ile Avengers: Doomsday ve Secret Wars sürecine bağlanır.', spoiler: 'Çoklu Evren Destanı’nın doruk noktası olarak planlanan Avengers: Doomsday ve Avengers: Secret Wars, farklı gerçeklikleri ve Kesişimler (Incursions) krizini merkeze alacak şekilde duyurulmuştur.' }
      ];

      const MARVEL_THEORIES = [
      {
            "title": "Earth-616 mı, Earth-199999 mu?",
            "tag": "Süreklilik",
            "body": "Çizgi roman ana evreni on yıllardır Earth-616 olarak adlandırılır. Sinema evreni (MCU) ise resmi kaynaklarda uzun süre Earth-199999 diye geçti; ancak Doctor Strange in the Multiverse of Madness (2022) filminde Earth-838 ekibi MCU’ya ‘616’ dedi. Bu nedenle hayranlar çizgi roman 616 ile sinema 616’nın ayrı çoklu evren katmanları olduğunu savunur."
      },
      {
            "title": "Kutsal Zaman Çizelgesi & Nexus Olayları",
            "tag": "Zaman Teorisi",
            "body": "Loki dizisine göre TVA, çoklu evren savaşını önlemek için dallanmaları buduyordu. Bir Nexus Olayı ise öngörülmeyen bir seçimin yeni ve kalıcı bir gerçeklik dalı oluşturmasıdır. Bu dallar kontrolden çıktığında zaman çizelgeleri çarpışmaya başlar."
      },
      {
            "title": "Kesişimler (Incursions) & Battleworld",
            "tag": "Büyük Kriz",
            "body": "İki farklı evrenin sınırları birbirine çarptığında bir Kesişim (Incursion) oluşur ve genellikle en az bir evrenin yok olmasıyla sonuçlanır. 2015 Secret Wars çizgi romanında bu kriz tüm çoklu evreni yıkmış, Doctor Doom kalan parçaları Battleworld adlı tek bir dünyada birleştirmiştir."
      },
      {
            "title": "Doctor Doom’un Kang Konseyi’ni Devirmesi (Forum Teorisi)",
            "tag": "Popüler Teori",
            "body": "Reddit ve MCU forumlarının en çok tutan teorilerinden biri, Doctor Doom’un yaklaşan Doomsday/Secret Wars sürecinde tüm Kang varyantlarını erken bir açılış sahnesinde etkisiz hale getirerek asıl çoklu evren tehdidi olarak tahta çıkacağı yönündedir."
      },
      {
            "title": "Ünlü T.H.A.N.O.S. Taş Teorisi",
            "tag": "Klasik Forum Teorisi",
            "body": "Infinity War öncesi internette viral olan teoriye göre Sonsuzluk Taşları’nın saklandığı nesnelerin baş harfleri Thanos’u oluşturuyordu: (T)esseract, (?) Ruh Taşı, (A)ether, (N)ecklace (Zaman Taşı), (O)rb ve (S)cepter. Ruh Taşı Vormir’de çıkınca tam tutmasa da hâlâ en efsane teorilerden biridir."
      },
      {
            "title": "Ruh Taşı & Wakanda Kalp Şeklinde Ot Bağlantısı",
            "tag": "MCU Teorisi",
            "body": "Black Panther öncesinde hayranların çoğu son Sonsuzluk Taşı’nın Wakanda’da olduğuna inanıyordu. Çünkü göktaşından gelen Kalp Şeklinde Ot, T’Challa’yı turuncu/mor ışıklı Atalar Âlemi’ne taşıyordu ve bu görsel dil Ruh Taşı dünyasına şaşırtıcı derecede benziyordu."
      },
      {
            "title": "Mutantlar Evrene Nasıl Gelecek?",
            "tag": "Çoklu Evren",
            "body": "Üç büyük teori öne çıkıyor: (1) Endgame’deki üç parmak şıklatmasının kozmik radyasyonu insanlarda X-genini uyandırdı, (2) Profesör X yıllardır insanlığın hafızasını silerek mutantları gizledi, (3) Secret Wars sonrası evren birleşimiyle X-Men ana gerçekliğe taşındı."
      },
      {
            "title": "Stan Lee Bir Gözlemci (Watcher) Muhbiri mi?",
            "tag": "Doğrulandı Sayılır",
            "body": "Yıllarca dolaşan ‘Stan Lee aslında Uatu’nun kendisidir’ hayran teorisine gönderme olarak Guardians of the Galaxy Vol. 2 (2017) filminde Stan Lee, Gözlemciler’e Dünya maceralarını anlatan bir muhbir olarak gösterildi."
      },
      {
            "title": "Young Avengers (Yeni Nesil Ekip) Planı",
            "tag": "Gelecek Teorisi",
            "body": "Faz 4 ve Faz 5 boyunca Ms. Marvel, Kate Bishop, America Chavez, Cassie Lang, Wiccan ve Ironheart gibi genç kahramanların ardı ardına tanıtılması, Marvel’in büyük bir Young Avengers buluşmasına zemin hazırladığı teorisini güçlendirdi."
      },
      {
            "title": "Secret Wars Sonrası Yumuşak Sıfırlama (Soft Reboot)",
            "tag": "Evren Geleceği",
            "body": "Çizgi romandaki 2015 Secret Wars gibi, sinema evreninin de büyük çoklu evren çarpışmasının ardından Avengers, Fantastic Four ve X-Men’in aynı tarihte var olduğu yenilenmiş tek bir Earth-616 gerçekliğinde sıfırlanacağı konuşuluyor."
      },
      {
            "title": "Çizgi Roman ve Sinema Güç Dengesi Farkı",
            "tag": "Karşılaştırma",
            "body": "MCU, sinematik gerçekçilik ve hikâye gerilimi için karakter güçlerini çizgi romanlara kıyasla bilinçli olarak dengeler. Çizgi romanlarda gezegen parçalayabilen Thor, Hulk veya Scarlet Witch, filmlerde takım içi dramayı korumak için daha sınırlı ölçekte gösterilir."
      },
      {
            "title": "Tony Stark’ın Sol Kol Ağrısı & Doom İddiaları",
            "tag": "Derin Analiz",
            "body": "Endgame öncesi ‘Tony’nin sol kolundaki kronik ağrı Eldiven’i sol eliyle kullanacağına işaret’ teorisi çok konuşuldu. Yeni Doomsday teorilerinde ise Doctor Doom’un Tony’nin bedenini değilse bile yüzünü kullanarak kahramanlarda duygusal yıkım yaratacağı tartışılıyor."
      }
];

      const MARVEL_POWER_TIERS = [
        { tier: 'Seviye 1 — Mutlak / Çoklu Evren', desc: 'Tüm gerçekliklerin, zamanın ve uzayın ötesinde var olan kozmik otoriteler.', ex: 'One-Above-All, Living Tribunal, Beyonder' },
        { tier: 'Seviye 2 — Kozmik / Gerçeklik Bükücü', desc: 'Galaksileri, evrensel enerjiyi veya olasılık/gerçeklik dokusunu değiştirebilenler.', ex: 'Galactus, Phoenix Force, Scarlet Witch, Thanos (Eldivenli)' },
        { tier: 'Seviye 3 — Tanrısal / Omega / Yüksek Mistik', desc: 'Gezegen ölçeğinde savaşabilen tanrılar, Omega mutantlar ve yüce büyücüler.', ex: 'Thor, Doctor Strange, Magneto, Silver Surfer, Doctor Doom' },
        { tier: 'Seviye 4 — Süper Kahraman', desc: 'İnsanüstü güç, ileri teknoloji, iyileşme faktörü veya simbiyot taşıyan kahramanlar.', ex: 'Spider-Man, Iron Man, Wolverine, Captain America, Venom' },
        { tier: 'Seviye 5 — Sokak / Taktik Seviyesi', desc: 'Üstün eğitim, duyusal keskinlik, strateji ve ekipmanla mücadele edenler.', ex: 'Daredevil, Punisher, Black Widow, Hawkeye' }
      ];

      const MARVEL_FAQS = [
        { q: 'Marvel çizgi romanlarına sıfırdan nereden başlamalıyım?', a: 'Her sayıyı 1939’dan itibaren okumak yerine modern ve erişilebilir başlangıç noktalarını seçebilirsin: Spider-Man için Ultimate Spider-Man (2000), Avengers için New Avengers (2004), X-Men için Astonishing X-Men (2004) veya kozmik olaylar için Civil War (2006) ve Infinity Gauntlet (1991).' },
        { q: 'Sinema Evreni (MCU) çıkış sırasıyla mı yoksa kronolojik sırayla mı izlenmeli?', a: 'İlk kez izleyeceksen çıkış sırası önerilir; çünkü jenerik sonrası sahneler ve sürprizler çıkış sırasına göre kurgulanmıştır. Evreni zaten biliyorsan yeniden izlemede hikâye içi kronolojik sıra bütünlüğü görmeyi kolaylaştırır.' },
        { q: 'Earth-616 ile Sinema Evreni (MCU) aynı evren mi?', a: 'Hayır. Çizgi romanlar ve filmler farklı hikâye sürekliliklerine sahiptir; aynı olaylar (örneğin Civil War veya Infinity War) iki mecrada farklı karakterler ve sonuçlarla işlenmiştir.' },
        { q: 'Bu bölümdeki bilgiler resmi Marvel kaynağı mı?', a: 'Hayır. Omniversus içindeki Marvel bölümü bilgilendirme ve hayran rehberi amaçlı, resmi olmayan bir içeriktir. Görseller telifsiz/soyut olarak özel üretilmiştir ve resmi film karesi veya logo içermez.' },
        { q: 'Spoilerlı ve Spoilersız mod neyi değiştirir?', a: 'Sinema Evreni (MCU) sekmesinde Spoilersız Mod aktifken filmlerin sonları, ölümler ve büyük sürprizler gizlenir. Spoilerlı Mod açıldığında kilit olay örgüleri ve jenerik sonrası bağlantılar görünür.' }
      ];

      let marvelCharFilter = 'all';
      let mcuSpoilerMode = false;
      let mcuOrderMode = 'chrono';
      let mcuPhaseFilter = 'all';

      function renderMarvelCharFilters() {
        const wrap = document.getElementById('marvelCharFilters');
        if (!wrap) return;
        wrap.innerHTML = '';
        MARVEL_CHAR_CATS.forEach(function (c) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'marvel-chip px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer' + (marvelCharFilter === c.id ? ' is-active' : '');
          btn.textContent = c.label;
          btn.addEventListener('click', function () {
            marvelCharFilter = c.id;
            const mCharSearch = document.getElementById('marvelCharSearch');
      if (mCharSearch) mCharSearch.addEventListener('input', renderMarvelCharacters);
      renderMarvelCharFilters();
            renderMarvelCharacters();
          });
          wrap.appendChild(btn);
        });
      }


      const MARVEL_PORTRAITS = {"m-toaa":{"file":"assets/marvel-portraits/m-toaa.webp","credit":"Özgün kozmik illüstrasyon"},"m-tribunal":{"file":"assets/marvel-portraits/m-tribunal.webp","page":"https://en.wikipedia.org/wiki/Living_Tribunal","credit":null},"m-eternity":{"file":"assets/marvel-portraits/m-eternity.webp","page":"https://en.wikipedia.org/wiki/Eternity_(Marvel_Comics)","credit":null},"m-galactus":{"file":"assets/marvel-portraits/m-galactus.webp","page":"https://en.wikipedia.org/wiki/Galactus","credit":null},"m-surfer":{"file":"assets/marvel-portraits/m-surfer.webp","page":"https://en.wikipedia.org/wiki/Silver_Surfer","credit":null},"m-watcher":{"file":"assets/marvel-portraits/m-watcher.webp","page":"https://en.wikipedia.org/wiki/Uatu","credit":null},"m-warlock":{"file":"assets/marvel-portraits/m-warlock.webp","page":"https://en.wikipedia.org/wiki/Adam_Warlock","credit":null},"m-captainmarvel":{"file":"assets/marvel-portraits/m-captainmarvel.webp","page":"https://en.wikipedia.org/wiki/Carol_Danvers","credit":null},"m-nova":{"file":"assets/marvel-portraits/m-nova.webp","page":"https://en.wikipedia.org/wiki/Nova_(Richard_Rider)","credit":null},"m-cap":{"file":"assets/marvel-portraits/m-cap.webp","page":"https://en.wikipedia.org/wiki/Captain_America:_The_First_Avenger","credit":null},"m-ironman":{"file":"assets/marvel-portraits/m-ironman.webp","page":"https://en.wikipedia.org/wiki/Iron_Man","credit":null},"m-thor":{"file":"assets/marvel-portraits/m-thor.webp","page":"https://en.wikipedia.org/wiki/Thor_(Marvel_Comics)","credit":null},"m-hulk":{"file":"assets/marvel-portraits/m-hulk.webp","page":"https://en.wikipedia.org/wiki/Hulk","credit":null},"m-widow":{"file":"assets/marvel-portraits/m-widow.webp","page":"https://en.wikipedia.org/wiki/Black_Widow_(Natasha_Romanova)","credit":null},"m-hawkeye":{"file":"assets/marvel-portraits/m-hawkeye.webp","page":"https://en.wikipedia.org/wiki/Hawkeye_(Clint_Barton)","credit":null},"m-wanda":{"file":"assets/marvel-portraits/m-wanda.webp","page":"https://en.wikipedia.org/wiki/Scarlet_Witch","credit":null},"m-vision":{"file":"assets/marvel-portraits/m-vision.webp","page":"https://en.wikipedia.org/wiki/Vision_(Marvel_Comics)","credit":null},"m-strange":{"file":"assets/marvel-portraits/m-strange.webp","page":"https://en.wikipedia.org/wiki/Doctor_Strange","credit":null},"m-bp":{"file":"assets/marvel-portraits/m-bp.webp","page":"https://en.wikipedia.org/wiki/Black_Panther_(character)","credit":null},"m-antman":{"file":"assets/marvel-portraits/m-antman.webp","page":"https://en.wikipedia.org/wiki/Ant-Man_(Scott_Lang)","credit":null},"m-wasp":{"file":"assets/marvel-portraits/m-wasp.webp","page":"https://en.wikipedia.org/wiki/Wasp_(character)","credit":null},"m-falcon":{"file":"assets/marvel-portraits/m-falcon.webp","page":"https://en.wikipedia.org/wiki/Falcon_(comics)","credit":null},"m-bucky":{"file":"assets/marvel-portraits/m-bucky.webp","page":"https://en.wikipedia.org/wiki/Bucky_Barnes","credit":null},"m-moonknight":{"file":"assets/marvel-portraits/m-moonknight.webp","page":"https://en.wikipedia.org/wiki/Moon_Knight","credit":null},"m-ghostrider":{"file":"assets/marvel-portraits/m-ghostrider.webp","page":"https://en.wikipedia.org/wiki/Ghost_Rider_(Johnny_Blaze)","credit":null},"m-shangchi":{"file":"assets/marvel-portraits/m-shangchi.webp","page":"https://en.wikipedia.org/wiki/Shang-Chi","credit":null},"m-msmarvel":{"file":"assets/marvel-portraits/m-msmarvel.webp","page":"https://en.wikipedia.org/wiki/Kamala_Khan","credit":null},"m-reed":{"file":"assets/marvel-portraits/m-reed.webp","page":"https://en.wikipedia.org/wiki/Mister_Fantastic","credit":null},"m-sue":{"file":"assets/marvel-portraits/m-sue.webp","page":"https://en.wikipedia.org/wiki/Invisible_Woman","credit":null},"m-johnny":{"file":"assets/marvel-portraits/m-johnny.webp","page":"https://en.wikipedia.org/wiki/Human_Torch","credit":null},"m-thing":{"file":"assets/marvel-portraits/m-thing.webp","page":"https://en.wikipedia.org/wiki/Thing_(Marvel_Comics)","credit":null},"m-xavier":{"file":"assets/marvel-portraits/m-xavier.webp","page":"https://en.wikipedia.org/wiki/Professor_X","credit":null},"m-magneto":{"file":"assets/marvel-portraits/m-magneto.webp","page":"https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)","credit":null},"m-wolverine":{"file":"assets/marvel-portraits/m-wolverine.webp","page":"https://en.wikipedia.org/wiki/Wolverine_(character)","credit":null},"m-jean":{"file":"assets/marvel-portraits/m-jean.webp","page":"https://en.wikipedia.org/wiki/Jean_Grey","credit":null},"m-cyclops":{"file":"assets/marvel-portraits/m-cyclops.webp","page":"https://en.wikipedia.org/wiki/Cyclops_(Marvel_Comics)","credit":null},"m-storm":{"file":"assets/marvel-portraits/m-storm.webp","page":"https://en.wikipedia.org/wiki/Storm_(Marvel_Comics)","credit":null},"m-rogue":{"file":"assets/marvel-portraits/m-rogue.webp","page":"https://en.wikipedia.org/wiki/Rogue_(Marvel_Comics)","credit":null},"m-gambit":{"file":"assets/marvel-portraits/m-gambit.webp","page":"https://en.wikipedia.org/wiki/Gambit_(Marvel_Comics)","credit":null},"m-nightcrawler":{"file":"assets/marvel-portraits/m-nightcrawler.webp","page":"https://en.wikipedia.org/wiki/Nightcrawler_(character)","credit":null},"m-starlord":{"file":"assets/marvel-portraits/m-starlord.webp","page":"https://en.wikipedia.org/wiki/Star-Lord","credit":null},"m-gamora":{"file":"assets/marvel-portraits/m-gamora.webp","page":"https://en.wikipedia.org/wiki/Gamora","credit":null},"m-rocket":{"file":"assets/marvel-portraits/m-rocket.webp","page":"https://en.wikipedia.org/wiki/Rocket_Raccoon","credit":null},"m-groot":{"file":"assets/marvel-portraits/m-groot.webp","page":"https://en.wikipedia.org/wiki/Groot","credit":null},"m-spidey":{"file":"assets/marvel-portraits/m-spidey.webp","page":"https://en.wikipedia.org/wiki/Spider-Man","credit":null},"m-miles":{"file":"assets/marvel-portraits/m-miles.webp","page":"https://en.wikipedia.org/wiki/Miles_Morales","credit":null},"m-dd":{"file":"assets/marvel-portraits/m-dd.webp","page":"https://en.wikipedia.org/wiki/Daredevil_(Marvel_Comics)","credit":null},"m-lukecage":{"file":"assets/marvel-portraits/m-lukecage.webp","page":"https://en.wikipedia.org/wiki/Luke_Cage","credit":null},"m-jessica":{"file":"assets/marvel-portraits/m-jessica.webp","page":"https://en.wikipedia.org/wiki/Jessica_Jones","credit":null},"m-ironfist":{"file":"assets/marvel-portraits/m-ironfist.webp","page":"https://en.wikipedia.org/wiki/Iron_Fist_(character)","credit":null},"m-deadpool":{"file":"assets/marvel-portraits/m-deadpool.webp","page":"https://en.wikipedia.org/wiki/Deadpool","credit":null},"m-punisher":{"file":"assets/marvel-portraits/m-punisher.webp","page":"https://en.wikipedia.org/wiki/Punisher","credit":null},"m-venom":{"file":"assets/marvel-portraits/m-venom.webp","page":"https://en.wikipedia.org/wiki/Venom_(character)","credit":null},"m-blade":{"file":"assets/marvel-portraits/m-blade.webp","page":"https://en.wikipedia.org/wiki/Blade_(character)","credit":null},"m-doom":{"file":"assets/marvel-portraits/m-doom.webp","page":"https://en.wikipedia.org/wiki/Doctor_Doom","credit":null},"m-thanos":{"file":"assets/marvel-portraits/m-thanos.webp","page":"https://en.wikipedia.org/wiki/Thanos","credit":null},"m-loki":{"file":"assets/marvel-portraits/m-loki.webp","page":"https://en.wikipedia.org/wiki/Loki_(Marvel_Comics)","credit":null},"m-kang":{"file":"assets/marvel-portraits/m-kang.webp","page":"https://en.wikipedia.org/wiki/Kang_the_Conqueror","credit":null},"m-ultron":{"file":"assets/marvel-portraits/m-ultron.webp","page":"https://en.wikipedia.org/wiki/Ultron","credit":null},"m-apocalypse":{"file":"assets/marvel-portraits/m-apocalypse.webp","page":"https://en.wikipedia.org/wiki/Apocalypse_(character)","credit":null},"m-goblin":{"file":"assets/marvel-portraits/m-goblin.webp","page":"https://en.wikipedia.org/wiki/Green_Goblin","credit":null},"m-kingpin":{"file":"assets/marvel-portraits/m-kingpin.webp","page":"https://en.wikipedia.org/wiki/Kingpin_(character)","credit":null}};

      function getMarvelPortraitHtml(ch, size) {
        const portrait = MARVEL_PORTRAITS[ch.id];
        const sizeClass = size === 'large' ? 'marvel-portrait-large' : (size === 'small' ? 'marvel-portrait-small' : 'marvel-portrait-card');
        const emblem = getMarvelEmblemSvg(ch).replace('w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl border border-amber-400/35 shadow-lg', 'absolute inset-0 w-full h-full rounded-2xl');
        return '<span class="relative block shrink-0 ' + sizeClass + ' rounded-2xl overflow-hidden border border-amber-400/35 bg-[#18080d]">' +
          emblem +
          (portrait && portrait.file ? '<img src="' + portrait.file + '" alt="' + ch.name + ' karakter görseli" loading="lazy" decoding="async" width="320" height="400" class="marvel-portrait-image absolute inset-0 w-full h-full object-cover" onerror="this.remove()" />' : '') +
        '</span>';
      }

      function getMarvelEmblemSvg(ch) {
        const palettes = {
          cosmic: ['#0ea5e9', '#6366f1', '#fde047'],
          avengers: ['#dc2626', '#991b1b', '#fbbf24'],
          mutants: ['#eab308', '#1d4ed8', '#fef08a'],
          street: ['#ef4444', '#334155', '#f8fafc'],
          antihero: ['#991b1b', '#18181b', '#fca5a5'],
          villains: ['#16a34a', '#581c87', '#fbbf24']
        };
        const pal = palettes[ch.cat] || palettes.avengers;
        const baseName = ch.name.split(' (')[0];
        const parts = baseName.split(/\s+/).filter(Boolean);
        const initials = (parts.length >= 2 ? parts[0][0] + parts[1][0] : baseName.slice(0, 2)).toUpperCase();
        const gid = 'mg_' + ch.id.replace(/[^a-z0-9]/gi, '');
        return '<svg viewBox="0 0 80 80" class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl border border-amber-400/35 shadow-lg" aria-hidden="true">' +
          '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="' + pal[0] + '"/><stop offset="100%" stop-color="' + pal[1] + '"/>' +
          '</linearGradient></defs>' +
          '<rect width="80" height="80" rx="16" fill="url(#' + gid + ')"/>' +
          '<circle cx="40" cy="40" r="29" fill="none" stroke="' + pal[2] + '" stroke-opacity="0.45" stroke-width="1.5"/>' +
          '<polygon points="40,12 64,26 64,54 40,68 16,54 16,26" fill="rgba(0,0,0,0.28)" stroke="' + pal[2] + '" stroke-opacity="0.65" stroke-width="1.5"/>' +
          '<text x="40" y="47" text-anchor="middle" font-family="Space Grotesk,system-ui,sans-serif" font-weight="800" font-size="22" fill="#ffffff" letter-spacing="1">' + initials + '</text>' +
        '</svg>';
      }

      function renderMarvelHeroTheories() {
        const grid = document.getElementById('marvelHeroTheoriesGrid');
        const searchEl = document.getElementById('marvelHeroTheorySearch');
        if (!grid) return;
        const q = (searchEl && searchEl.value ? searchEl.value : '').trim().toLowerCase();
        const list = MARVEL_CHARACTERS.filter(function (ch) {
          if (!q) return true;
          return (ch.name + ' ' + ch.badge + ' ' + (ch.theory || '')).toLowerCase().indexOf(q) !== -1;
        });
        grid.innerHTML = list.map(function (ch) {
          return '<article class="marvel-card rounded-2xl p-4 flex flex-col gap-2 min-w-0">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              getMarvelPortraitHtml(ch, 'small') +
              '<div class="min-w-0">' +
                '<h5 class="text-sm font-bold text-white truncate">' + ch.name.split(' (')[0] + '</h5>' +
                '<span class="text-[10px] text-amber-300 font-semibold">' + ch.badge + '</span>' +
              '</div>' +
            '</div>' +
            '<p class="text-xs text-rose-100/85 leading-relaxed">' + (ch.theory || '') + '</p>' +
          '</article>';
        }).join('');
      }

      window.closeMarvelStory = function () {
        const m = document.getElementById('marvelStoryModal');
        if (m) m.classList.add('hidden');
      };

      window.openMarvelStory = function (charId) {
        const ch = MARVEL_CHARACTERS.find(function (x) { return x.id === charId; });
        const modal = document.getElementById('marvelStoryModal');
        const body = document.getElementById('marvelStoryBody');
        if (!ch || !modal || !body) return;
        const labels = ['Güç', 'Dayanıklılık', 'Zekâ', 'Hız', 'Kozmik Etki'];
        const bars = labels.map(function (lbl, i) {
          const v = ch.stats[i] || 50;
          return '<div class="space-y-1">' +
            '<div class="flex justify-between text-[11px] text-rose-100"><span>' + lbl + '</span><strong class="text-amber-300">' + v + '/100</strong></div>' +
            '<div class="h-2 rounded-full bg-black/60 overflow-hidden"><div class="h-full rounded-full marvel-bar-fill" style="width:' + v + '%"></div></div>' +
          '</div>';
        }).join('');
        body.innerHTML =
          '<div class="pr-10 flex items-center gap-4">' +
            getMarvelPortraitHtml(ch, 'large') +
            '<div class="min-w-0 space-y-1">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-600/35 border border-red-500/45 text-rose-100">' + ch.badge + '</span>' +
              '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 border border-amber-400/35 text-amber-200">' + ch.tier + '</span>' +
            '</div>' +
            '<h3 id="marvelStoryTitle" class="text-xl sm:text-2xl font-extrabold text-white leading-tight">' + ch.name + '</h3>' +
            '<p class="text-xs text-rose-300"><strong class="text-amber-200">İlk Çıkış:</strong> ' + ch.debut + '</p>' +
            ((MARVEL_PORTRAITS[ch.id] && MARVEL_PORTRAITS[ch.id].page) ? '<a class="text-[10px] text-amber-200/75 underline underline-offset-2" href="' + MARVEL_PORTRAITS[ch.id].page + '" target="_blank" rel="noopener noreferrer">Görsel kaynağı</a>' : '<span class="text-[10px] text-amber-200/75">Özgün kozmik illüstrasyon</span>') +
            '</div>' +
          '</div>' +
          '<div class="rounded-2xl bg-black/35 border border-red-500/25 p-4 space-y-2">' +
            '<h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">Köken Hikâyesi</h4>' +
            '<p class="text-xs sm:text-sm text-rose-100/90 leading-relaxed">' + ch.origin + '</p>' +
          '</div>' +
          '<div class="rounded-2xl bg-black/35 border border-red-500/25 p-4 space-y-2">' +
            '<h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">Öne Çıkan Dönemler &amp; Olaylar</h4>' +
            '<p class="text-xs sm:text-sm text-rose-100/90 leading-relaxed">' + ch.arcs + '</p>' +
          '</div>' +
          '<div class="rounded-2xl bg-black/35 border border-red-500/25 p-4 space-y-2">' +
            '<h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">Güçler &amp; Yetenekler</h4>' +
            '<p class="text-xs sm:text-sm text-rose-100/90 leading-relaxed">' + ch.powers + '</p>' +
          '</div>' +
          '<div class="rounded-2xl bg-black/35 border border-red-500/25 p-4 space-y-2">' +
            '<h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">Evrendeki Miras &amp; Önemi</h4>' +
            '<p class="text-xs sm:text-sm text-rose-100/90 leading-relaxed">' + (ch.legacy || '') + '</p>' +
          '</div>' +
          '<div class="rounded-2xl bg-red-950/35 border border-amber-500/35 p-4 space-y-2">' +
            '<h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">Popüler Teori &amp; Analiz</h4>' +
            '<p class="text-xs sm:text-sm text-amber-50/90 leading-relaxed">' + (ch.theory || '') + '</p>' +
          '</div>' +
          '<div class="rounded-2xl bg-black/35 border border-red-500/25 p-4 space-y-2">' +
            '<h4 class="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">Güç Profili</h4>' +
            bars +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-red-500/25">' +
            '<button type="button" data-like-btn="' + ch.id + '" data-like-variant="card" class="like-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#1c070c] border border-red-500/40 text-rose-100 hover:border-amber-400 transition cursor-pointer"></button>' +
            '<button type="button" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#1c070c] border border-red-500/40 text-amber-200 hover:border-amber-400 transition cursor-pointer" id="marvelStoryShareBtn">↗ Hikâyeyi Paylaş</button>' +
          '</div>';
        const lb = body.querySelector('[data-like-btn]');
        if (lb) lb.addEventListener('click', function () {
          if (typeof window.toggleOmniLike === 'function') window.toggleOmniLike(ch.id);
        });
        const sb = body.querySelector('#marvelStoryShareBtn');
        if (sb) sb.addEventListener('click', function () {
          if (typeof window.shareOmniObject === 'function') window.shareOmniObject(ch.id, ch.name);
        });
        if (typeof window.syncLikeButtons === 'function') window.syncLikeButtons();
        modal.classList.remove('hidden');
        if (typeof schedulePageTranslate === 'function' && typeof currentLang !== 'undefined' && currentLang !== 'tr') schedulePageTranslate(currentLang);
      };

      document.addEventListener('click', function (e) {
        const m = document.getElementById('marvelStoryModal');
        if (!m || m.classList.contains('hidden')) return;
        if (e.target === m || e.target.closest('#closeMarvelStoryBtn')) window.closeMarvelStory();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          const m = document.getElementById('marvelStoryModal');
          if (m && !m.classList.contains('hidden')) window.closeMarvelStory();
        }
      });

      function renderMarvelCharacters() {
        const grid = document.getElementById('marvelCharGrid');
        const countEl = document.getElementById('marvelCharCount');
        const searchEl = document.getElementById('marvelCharSearch');
        if (!grid) return;
        const q = (searchEl && searchEl.value ? searchEl.value : '').trim().toLowerCase();
        grid.innerHTML = '';
        const list = MARVEL_CHARACTERS.filter(function (ch) {
          const catOk = marvelCharFilter === 'all' || ch.cat === marvelCharFilter;
          if (!catOk) return false;
          if (!q) return true;
          return (ch.name + ' ' + ch.badge + ' ' + ch.desc + ' ' + ch.origin + ' ' + ch.arcs + ' ' + ch.powers).toLowerCase().indexOf(q) !== -1;
        });
        if (countEl) countEl.textContent = 'Toplam ' + list.length + ' karakter gösteriliyor (hikâyeyi açmak için karta veya butona tıklayın).';
        if (!list.length) {
          grid.innerHTML = '<div class="col-span-full marvel-card rounded-2xl p-6 text-center text-sm text-rose-200">Aramanızla eşleşen karakter bulunamadı.</div>';
          return;
        }
        list.forEach(function (ch) {
          const card = document.createElement('article');
          card.className = 'marvel-card rounded-2xl p-5 flex flex-col gap-3 min-w-0 cursor-pointer transition hover:border-amber-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400';
          card.setAttribute('tabindex', '0');
          card.setAttribute('aria-label', ch.name + ' hikayesini aç');
          card.innerHTML =
            '<div class="flex items-center gap-3.5 min-w-0">' +
              getMarvelPortraitHtml(ch, 'card') +
              '<div class="min-w-0 flex-1">' +
                '<h4 class="text-base font-bold text-white break-words leading-snug">' + ch.name + '</h4>' +
                '<div class="flex flex-wrap items-center gap-1.5 mt-1">' +
                  '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-600/25 border border-red-500/40 text-rose-200">' + ch.badge + '</span>' +
                  '<span class="text-[11px] font-semibold text-amber-300">' + ch.tier + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<p class="text-xs sm:text-sm text-rose-100/85 leading-relaxed flex-1">' + ch.desc + '</p>' +
            '<p class="text-[11px] text-rose-300/80"><strong class="text-amber-200">İlk Çıkış:</strong> ' + ch.debut + '</p>' +
            '<div class="pt-3 border-t border-red-500/20 flex items-center justify-between gap-2 flex-wrap">' +
              '<button type="button" class="marvel-story-open px-3 py-1 rounded-full text-[11px] font-semibold bg-red-600/80 hover:bg-red-500 text-white transition cursor-pointer">📖 Hikâyesini Oku</button>' +
              '<div class="flex items-center gap-1.5">' +
                '<button type="button" data-like-btn="' + ch.id + '" data-like-variant="card" class="like-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#1c070c] border border-red-500/35 text-rose-100 hover:border-amber-400 transition cursor-pointer"></button>' +
                '<button type="button" class="marvel-share-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#1c070c] border border-red-500/35 text-amber-200 hover:border-amber-400 transition cursor-pointer">↗</button>' +
              '</div>' +
            '</div>';
          const openStory = function () { window.openMarvelStory(ch.id); };
          card.addEventListener('click', function (e) {
            if (e.target.closest('button, a, input, select, textarea')) return;
            openStory();
          });
          card.addEventListener('keydown', function (e) {
            if (e.target !== card || (e.key !== 'Enter' && e.key !== ' ')) return;
            e.preventDefault();
            openStory();
          });
          const ob = card.querySelector('.marvel-story-open');
          if (ob) ob.addEventListener('click', openStory);
          const lb = card.querySelector('[data-like-btn]');
          if (lb) lb.addEventListener('click', function () {
            if (typeof window.toggleOmniLike === 'function') window.toggleOmniLike(ch.id);
          });
          const sb = card.querySelector('.marvel-share-btn');
          if (sb) sb.addEventListener('click', function () {
            if (typeof window.shareOmniObject === 'function') window.shareOmniObject(ch.id, ch.name);
          });
          grid.appendChild(card);
        });
        if (typeof window.syncLikeButtons === 'function') window.syncLikeButtons();
      }

      function renderMarvelComics() {
        const wrap = document.getElementById('marvelComicsTimeline');
        if (!wrap) return;
        wrap.innerHTML = '';
        MARVEL_COMIC_ERAS.forEach(function (item, idx) {
          const el = document.createElement('article');
          el.className = 'marvel-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-4 items-start';
          const eventsHtml = (item.events || []).map(function (ev) {
            return '<li class="flex items-start gap-2"><span class="text-amber-400 mt-0.5">•</span><span>' + ev + '</span></li>';
          }).join('');
          const heroesHtml = (item.heroes || []).map(function (h) {
            return '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#22070d] border border-red-500/35 text-rose-100">' + h + '</span>';
          }).join('');
          el.innerHTML =
            '<div class="shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-red-600 to-amber-500 text-white font-extrabold text-sm flex items-center justify-center shadow">' + (idx + 1) + '</div>' +
            '<div class="min-w-0 flex-1 space-y-2.5">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<h4 class="text-base sm:text-lg font-bold text-white">' + item.era + '</h4>' +
                '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 border border-amber-400/35 text-amber-200">' + item.tag + '</span>' +
              '</div>' +
              '<p class="text-xs sm:text-sm text-rose-100/90 leading-relaxed">' + item.story + '</p>' +
              '<ul class="text-xs text-rose-200/85 space-y-1 pl-1">' + eventsHtml + '</ul>' +
              '<div class="flex flex-wrap gap-1.5 pt-1">' + heroesHtml + '</div>' +
            '</div>';
          wrap.appendChild(el);
        });
      }

      function renderMcuPhaseFilters() {
        const wrap = document.getElementById('mcuPhaseFilters');
        if (!wrap) return;
        wrap.innerHTML = '';
        const phases = ['all', 'Faz 1', 'Faz 2', 'Faz 3', 'Faz 4', 'Faz 5', 'Faz 5–6'];
        phases.forEach(function (p) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'marvel-chip px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer' + (mcuPhaseFilter === p ? ' is-active' : '');
          btn.textContent = p === 'all' ? 'Tüm Fazlar' : p;
          btn.addEventListener('click', function () {
            mcuPhaseFilter = p;
            renderMcuPhaseFilters();
            renderMcuTimeline();
          });
          wrap.appendChild(btn);
        });
      }

      function renderMcuTimeline() {
        const grid = document.getElementById('mcuTimelineGrid');
        const alertEl = document.getElementById('mcuSpoilerAlert');
        if (!grid) return;

        if (alertEl) {
          if (mcuSpoilerMode) {
            alertEl.className = 'rounded-2xl p-4 border border-red-500/50 bg-red-950/50 text-xs sm:text-sm text-rose-100 flex items-center gap-3';
            alertEl.innerHTML = '<span class="text-lg shrink-0" aria-hidden="true">⚠️</span><span><strong>Spoilerlı Mod Aktif:</strong> Yapımların kilit kırılma noktaları, ölümler ve jenerik sonrası bağlantıları açık olarak gösterilmektedir.</span>';
          } else {
            alertEl.className = 'rounded-2xl p-4 border border-emerald-500/35 bg-emerald-950/35 text-xs sm:text-sm text-emerald-100 flex items-center gap-3';
            alertEl.innerHTML = '<span class="text-lg shrink-0" aria-hidden="true">🛡️</span><span><strong>Spoilersız Mod Aktif:</strong> Yapımların sonları, karakter ölümleri ve sürpriz gelişmeleri gizlenmektedir.</span>';
          }
        }

        let items = MCU_ITEMS.slice();
        if (mcuPhaseFilter !== 'all') {
          items = items.filter(function (i) { return i.phase === mcuPhaseFilter; });
        }
        items.sort(function (a, b) {
          if (mcuOrderMode === 'release') return a.release - b.release || a.chrono - b.chrono;
          return a.chrono - b.chrono;
        });

        grid.innerHTML = '';
        items.forEach(function (item, idx) {
          const card = document.createElement('article');
          card.className = 'marvel-card rounded-2xl p-5 flex flex-col gap-2.5 min-w-0';
          const bodyText = mcuSpoilerMode ? (item.noSpoiler + ' ' + item.spoiler) : item.noSpoiler;
          card.innerHTML =
            '<div class="flex items-start justify-between gap-2 min-w-0">' +
              '<div class="min-w-0">' +
                '<div class="flex flex-wrap items-center gap-1.5 mb-1">' +
                  '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-600/30 border border-red-500/45 text-rose-100">' + item.phase + '</span>' +
                  '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 border border-amber-400/35 text-amber-200">' + (mcuOrderMode === 'chrono' ? ('#' + item.chrono + ' · ' + item.time) : item.year) + '</span>' +
                '</div>' +
                '<h4 class="text-base font-bold text-white break-words leading-snug">' + item.title + '</h4>' +
              '</div>' +
            '</div>' +
            '<p class="text-xs sm:text-sm text-rose-100/85 leading-relaxed">' + bodyText + '</p>' +
            (mcuSpoilerMode ? '<p class="text-[11px] font-semibold text-red-300 mt-auto pt-1">⚠️ Spoiler içerir</p>' : '<p class="text-[11px] font-semibold text-emerald-300 mt-auto pt-1">✓ Spoilersız özet</p>');
          grid.appendChild(card);
        });
      }

      function renderMarvelTheories() {
        const grid = document.getElementById('marvelTheoriesGrid');
        if (!grid) return;
        grid.innerHTML = '';
        MARVEL_THEORIES.forEach(function (t) {
          const card = document.createElement('article');
          card.className = 'marvel-card rounded-2xl p-5 flex flex-col gap-2.5';
          card.innerHTML =
            '<span class="self-start px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-red-600/25 border border-red-500/40 text-amber-200">' + t.tag + '</span>' +
            '<h4 class="text-base sm:text-lg font-bold text-white">' + t.title + '</h4>' +
            '<p class="text-xs sm:text-sm text-rose-100/85 leading-relaxed">' + t.body + '</p>';
          grid.appendChild(card);
        });
      }

      function renderMarvelPower() {
        const selA = document.getElementById('powerSelectA');
        const selB = document.getElementById('powerSelectB');
        const tbl = document.getElementById('powerTierTable');
        if (tbl) {
          tbl.innerHTML = '';
          MARVEL_POWER_TIERS.forEach(function (row) {
            const tr = document.createElement('tr');
            tr.innerHTML =
              '<td class="py-3 pr-4 font-bold text-amber-200 whitespace-nowrap">' + row.tier + '</td>' +
              '<td class="py-3 pr-4">' + row.desc + '</td>' +
              '<td class="py-3 text-rose-200">' + row.ex + '</td>';
            tbl.appendChild(tr);
          });
        }
        if (selA && selB && !selA.options.length) {
          MARVEL_CHARACTERS.forEach(function (c, i) {
            const o1 = new Option(c.name, c.id);
            const o2 = new Option(c.name, c.id);
            selA.add(o1);
            selB.add(o2);
          });
          selA.value = 'm-thor';
          selB.value = 'm-thanos';
          const updateCompare = function () {
            const cA = MARVEL_CHARACTERS.find(function (x) { return x.id === selA.value; }) || MARVEL_CHARACTERS[0];
            const cB = MARVEL_CHARACTERS.find(function (x) { return x.id === selB.value; }) || MARVEL_CHARACTERS[1];
            const labels = ['Güç', 'Dayanıklılık', 'Zekâ', 'Hız', 'Kozmik Etki'];
            const res = document.getElementById('powerCompareResult');
            if (!res) return;
            res.innerHTML = '<div class="flex items-center justify-center gap-4 mb-3">' +
              '<div class="flex items-center gap-2 min-w-0">' + getMarvelPortraitHtml(cA, 'small') + '<span class="text-xs text-rose-100 truncate">' + cA.name + '</span></div>' +
              '<span class="text-amber-300 font-bold" aria-hidden="true">VS</span>' +
              '<div class="flex items-center gap-2 min-w-0">' + getMarvelPortraitHtml(cB, 'small') + '<span class="text-xs text-rose-100 truncate">' + cB.name + '</span></div>' +
              '</div>' + labels.map(function (lbl, idx) {
              const a = cA.stats[idx];
              const b = cB.stats[idx];
              return '<div class="space-y-1.5">' +
                '<div class="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs text-rose-100">' +
                  '<span class="text-left truncate">' + cA.name.split(' (')[0] + ': <strong class="text-amber-200">' + a + '</strong></span>' +
                  '<span class="text-center px-2.5 py-0.5 rounded-full bg-red-950/70 border border-red-500/30 text-amber-200 font-bold text-[11px] min-w-[96px] whitespace-nowrap">' + lbl + '</span>' +
                  '<span class="text-right truncate"><strong class="text-amber-200">' + b + '</strong> :' + cB.name.split(' (')[0] + '</span>' +
                '</div>' +
                '<div class="grid grid-cols-2 gap-2">' +
                  '<div class="h-2.5 rounded-full bg-black/50 overflow-hidden flex justify-end"><div class="h-full rounded-full marvel-bar-fill" style="width:' + a + '%"></div></div>' +
                  '<div class="h-2.5 rounded-full bg-black/50 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-500" style="width:' + b + '%"></div></div>' +
                '</div>' +
              '</div>';
            }).join('');
          };
          selA.addEventListener('change', updateCompare);
          selB.addEventListener('change', updateCompare);
          updateCompare();
        }
      }

      function renderMarvelFaq() {
        const wrap = document.getElementById('marvelFaqList');
        if (!wrap) return;
        wrap.innerHTML = '';
        MARVEL_FAQS.forEach(function (f) {
          const d = document.createElement('details');
          d.className = 'marvel-card rounded-2xl p-4 sm:p-5 group';
          d.innerHTML =
            '<summary class="flex items-center justify-between gap-3 cursor-pointer font-semibold text-sm sm:text-base text-white list-none">' +
              '<span>' + f.q + '</span>' +
              '<span class="faq-arrow text-amber-300 transition-transform duration-200 shrink-0" aria-hidden="true">▾</span>' +
            '</summary>' +
            '<p class="mt-3 text-xs sm:text-sm text-rose-100/85 leading-relaxed">' + f.a + '</p>';
          wrap.appendChild(d);
        });
      }

      // Bind Marvel sub-tabs
      document.querySelectorAll('[data-marvel-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const target = btn.getAttribute('data-marvel-tab');
          document.querySelectorAll('[data-marvel-tab]').forEach(function (b) {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          document.querySelectorAll('[data-marvel-panel]').forEach(function (p) {
            p.classList.toggle('hidden', p.getAttribute('data-marvel-panel') !== target);
          });
        });
      });

      // Bind MCU Spoiler & Order toggles
      const mcuOff = document.getElementById('mcuSpoilerOffBtn');
      const mcuOn = document.getElementById('mcuSpoilerOnBtn');
      const mcuChrono = document.getElementById('mcuOrderChronoBtn');
      const mcuRel = document.getElementById('mcuOrderReleaseBtn');
      if (mcuOff && mcuOn) {
        mcuOff.addEventListener('click', function () {
          mcuSpoilerMode = false;
          mcuOff.classList.add('is-active'); mcuOff.setAttribute('aria-pressed', 'true');
          mcuOn.classList.remove('is-active'); mcuOn.setAttribute('aria-pressed', 'false');
          renderMcuTimeline();
        });
        mcuOn.addEventListener('click', function () {
          mcuSpoilerMode = true;
          mcuOn.classList.add('is-active'); mcuOn.setAttribute('aria-pressed', 'true');
          mcuOff.classList.remove('is-active'); mcuOff.setAttribute('aria-pressed', 'false');
          renderMcuTimeline();
        });
      }
      if (mcuChrono && mcuRel) {
        mcuChrono.addEventListener('click', function () {
          mcuOrderMode = 'chrono';
          mcuChrono.classList.add('is-active'); mcuChrono.setAttribute('aria-pressed', 'true');
          mcuRel.classList.remove('is-active'); mcuRel.setAttribute('aria-pressed', 'false');
          renderMcuTimeline();
        });
        mcuRel.addEventListener('click', function () {
          mcuOrderMode = 'release';
          mcuRel.classList.add('is-active'); mcuRel.setAttribute('aria-pressed', 'true');
          mcuChrono.classList.remove('is-active'); mcuChrono.setAttribute('aria-pressed', 'false');
          renderMcuTimeline();
        });
      }

      const mShareBtn = document.getElementById('marvelSharePageBtn');
      if (mShareBtn) {
        mShareBtn.addEventListener('click', function () {
          if (typeof window.shareOmniObject === 'function') {
            window.shareOmniObject('', 'Marvel Evreni Rehberi');
          }
        });
      }

      renderMarvelCharFilters();
      renderMarvelCharacters();
      renderMarvelComics();
      renderMcuPhaseFilters();
      renderMcuTimeline();
      renderMarvelTheories();
      const mHeroTheorySearch = document.getElementById('marvelHeroTheorySearch');
      if (mHeroTheorySearch) mHeroTheorySearch.addEventListener('input', renderMarvelHeroTheories);
      renderMarvelHeroTheories();
      renderMarvelPower();
      renderMarvelFaq();

      try {
        const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
        applyLanguage(savedLang || detectInitialLangFromBrowser());
      } catch (e) {
        applyLanguage(detectInitialLangFromBrowser());
      }
      detectLangByGeoIp();
      initScaleModule();
      syncFavoriteButtons();
      if (window.location.hash && window.location.hash.startsWith('#/nesne/')) {
        renderDetailPage(window.location.hash.replace('#/nesne/', ''));
      } else if (window.location.hash === '#/marvel') {
        showMarvelView();
      } else if (window.location.hash === '#/cok-yakinda') {
        showComingSoonView();
      }
    })();
