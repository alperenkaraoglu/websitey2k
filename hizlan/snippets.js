/* HIZLAN v2 — Günlük temel Linux/ağ komutları, başlangıç Python/C++ ve Görevden Komuta refleks seti */

window.HIZLAN_SNIPPETS = [
  // ---------- LINUX / BASH (22 — temel ve günlük kullanım) ----------
  { id: "bash-01", category: "bash", description: "bulunduğun dizinin tam yolunu yazdır", code: "pwd" },
  { id: "bash-02", category: "bash", description: "gizli dosyalarla birlikte ayrıntılı listele", code: "ls -la" },
  { id: "bash-03", category: "bash", description: "log dizinine girip dosyaları okunabilir boyutta listele", code: "cd /var/log && ls -lh" },
  { id: "bash-04", category: "bash", description: "iç içe klasör yapısı oluştur", code: "mkdir -p lab/notlar" },
  { id: "bash-05", category: "bash", description: "boş bir metin dosyası oluştur", code: "touch rapor.txt" },
  { id: "bash-06", category: "bash", description: "yapılandırma dosyasının yedeğini al", code: "cp ayar.json ayar.yedek.json" },
  { id: "bash-07", category: "bash", description: "dosyayı taşı ve yeniden adlandır", code: "mv taslak.txt arsiv/rapor.txt" },
  { id: "bash-08", category: "bash", description: "geçici klasörü içeriğiyle sil", code: "rm -rf ./gecici" },
  { id: "bash-09", category: "bash", description: "dağıtım ve sürüm bilgisini oku", code: "cat /etc/os-release" },
  { id: "bash-10", category: "bash", description: "dosyanın ilk 15 satırını göster", code: "head -n 15 access.log" },
  { id: "bash-11", category: "bash", description: "sistem günlüğünü canlı takip et", code: "tail -f /var/log/syslog" },
  { id: "bash-12", category: "bash", description: "büyük/küçük harf duyarsız error ara", code: "grep -i \"error\" app.log" },
  { id: "bash-13", category: "bash", description: "kaynak kodda satır numaralı arama yap", code: "grep -rn \"TODO\" ./src" },
  { id: "bash-14", category: "bash", description: "mevcut klasörde log dosyalarını bul", code: "find . -name \"*.log\"" },
  { id: "bash-15", category: "bash", description: "betik dosyasına çalıştırma izni ver", code: "chmod +x baslat.sh" },
  { id: "bash-16", category: "bash", description: "özel SSH anahtarı iznini kısıtla", code: "chmod 600 ~/.ssh/id_ed25519" },
  { id: "bash-17", category: "bash", description: "aktif kullanıcı ve grup kimliğini gör", code: "whoami && id" },
  { id: "bash-18", category: "bash", description: "disk ve bellek kullanımını özetle", code: "df -h && free -h" },
  { id: "bash-19", category: "bash", description: "çalışan Python süreçlerini filtrele", code: "ps aux | grep python" },
  { id: "bash-20", category: "bash", description: "notlar klasörünü tar.gz olarak arşivle", code: "tar -czf yedek.tar.gz ./notlar" },
  { id: "bash-21", category: "bash", description: "SSH servisinin durumunu kontrol et", code: "sudo systemctl status ssh" },
  { id: "bash-22", category: "bash", description: "son 10 terminal komutunu göster", code: "history | tail -n 10" },

  // ---------- AĞ & PENTEST (21 — temel ağ ve kasadaki Nmap/Netcat/Web pratiği) ----------
  { id: "net-01", category: "netsec", description: "ağ arayüzlerini ve IP adreslerini listele", code: "ip a" },
  { id: "net-02", category: "netsec", description: "yönlendirme tablosunu görüntüle", code: "ip route" },
  { id: "net-03", category: "netsec", description: "4 paketlik temel bağlantı testi", code: "ping -c 4 8.8.8.8" },
  { id: "net-04", category: "netsec", description: "dinlenen TCP ve UDP portları listele", code: "ss -tuln" },
  { id: "net-05", category: "netsec", description: "netcat ile tek bir portun açık olduğunu sına", code: "nc -zv 192.168.1.10 22" },
  { id: "net-06", category: "netsec", description: "netcat ile 4444 portunda dinleyici başlat", code: "nc -lvnp 4444" },
  { id: "net-07", category: "netsec", description: "yerel 1337 TCP sunucusuna bağlan", code: "nc localhost 1337" },
  { id: "net-08", category: "netsec", description: "HTTP yanıt başlıklarını getir", code: "curl -I https://example.com" },
  { id: "net-09", category: "netsec", description: "yerel servis sağlık kontrolünü sessizce çağır", code: "curl -s http://127.0.0.1:8000/health" },
  { id: "net-10", category: "netsec", description: "terminalden dosya indir", code: "wget https://example.com/arac.zip" },
  { id: "net-11", category: "netsec", description: "alan adı kayıt bilgilerini sorgula", code: "whois example.com" },
  { id: "net-12", category: "netsec", description: "kısa DNS A kaydı sorgusu", code: "dig example.com +short" },
  { id: "net-13", category: "netsec", description: "DNS isim çözümlemesi yap", code: "nslookup example.com" },
  { id: "net-14", category: "netsec", description: "hedefe giden yönlendirici adımlarını izle", code: "traceroute example.com" },
  { id: "net-15", category: "netsec", description: "yerel /24 alt ağını nmap ile tara", code: "nmap 192.168.1.0/24" },
  { id: "net-16", category: "netsec", description: "açık portların servis ve sürümünü bul", code: "nmap -sV 10.10.10.12" },
  { id: "net-17", category: "netsec", description: "seçili üç TCP portunu tara", code: "nmap -p 22,80,443 10.10.10.12" },
  { id: "net-18", category: "netsec", description: "ping atlayarak hızlı sürüm taraması", code: "nmap -sV -Pn -T4 10.10.10.12" },
  { id: "net-19", category: "netsec", description: "gobuster ile temel web dizin keşfi", code: "gobuster dir -u http://target.lab -w common.txt" },
  { id: "net-20", category: "netsec", description: "ffuf ile temel dizin taraması", code: "ffuf -u http://target.lab/FUZZ -w common.txt" },
  { id: "net-21", category: "netsec", description: "uzak makineye SSH ile bağlan", code: "ssh kullanici@192.168.1.20" },

  // ---------- PYTHON (18 — başlangıç seviyesi, sade 2-4 satır) ----------
  {
    id: "py-01",
    category: "python",
    description: "değişken ve f-string ile çıktı yazdır",
    code: "hedef = \"127.0.0.1\"\nport = 8080\nprint(f\"Baglanti: {hedef}:{port}\")"
  },
  {
    id: "py-02",
    category: "python",
    description: "basit if/else koşul kontrolü",
    code: "puan = 75\nif puan >= 50:\n    print(\"Gecti\")\nelse:\n    print(\"Kaldi\")"
  },
  {
    id: "py-03",
    category: "python",
    description: "range ile 1'den 5'e sayma döngüsü",
    code: "for i in range(1, 6):\n    print(\"Adim:\", i)"
  },
  {
    id: "py-04",
    category: "python",
    description: "liste üzerindeki portları gezme",
    code: "portlar = [22, 80, 443]\nfor port in portlar:\n    print(\"Kontrol:\", port)"
  },
  {
    id: "py-05",
    category: "python",
    description: "iki sayıyı toplayan temel fonksiyon",
    code: "def topla(a, b):\n    return a + b\n\nprint(topla(12, 8))"
  },
  {
    id: "py-06",
    category: "python",
    description: "sözlükten anahtar ile değer okuma",
    code: "sunucu = {\"ip\": \"10.0.0.1\", \"port\": 22}\nprint(sunucu[\"ip\"])\nprint(sunucu.get(\"durum\", \"acik\"))"
  },
  {
    id: "py-07",
    category: "python",
    description: "metin dosyasını okuyup ekrana yazdır",
    code: "with open(\"notlar.txt\", \"r\") as f:\n    icerik = f.read()\nprint(icerik)"
  },
  {
    id: "py-08",
    category: "python",
    description: "dosyayı satır satır temizleyerek okuma",
    code: "with open(\"liste.txt\") as f:\n    for satir in f:\n        print(satir.strip())"
  },
  {
    id: "py-09",
    category: "python",
    description: "liste üreteci ile 10'dan büyükleri seçme",
    code: "sayilar = [4, 12, 7, 19, 25]\nbuyukler = [x for x in sayilar if x > 10]\nprint(buyukler)"
  },
  {
    id: "py-10",
    category: "python",
    description: "while döngüsü ile geri sayım",
    code: "sayac = 3\nwhile sayac > 0:\n    print(sayac)\n    sayac -= 1"
  },
  {
    id: "py-11",
    category: "python",
    description: "sayı dönüşümünde basit hata yakalama",
    code: "try:\n    port = int(input(\"Port: \"))\n    print(port)\nexcept ValueError:\n    print(\"Gecersiz sayi\")"
  },
  {
    id: "py-12",
    category: "python",
    description: "metni küçültüp kelimelere ayırma",
    code: "satir = \"GET /login HTTP/1.1\"\nparcalar = satir.lower().split()\nprint(parcalar[0], parcalar[1])"
  },
  {
    id: "py-13",
    category: "python",
    description: "listeye yeni eleman ekleme",
    code: "kullanicilar = [\"ali\", \"ayse\"]\nkullanicilar.append(\"deniz\")\nprint(len(kullanicilar))"
  },
  {
    id: "py-14",
    category: "python",
    description: "sayının çift mi tek mi olduğunu bulma",
    code: "def cift_mi(n):\n    return n % 2 == 0\n\nprint(cift_mi(14))"
  },
  {
    id: "py-15",
    category: "python",
    description: "basit TCP soket bağlantısı",
    code: "import socket\ns = socket.create_connection((\"127.0.0.1\", 80), 2)\nprint(\"Baglandi\")\ns.close()"
  },
  {
    id: "py-16",
    category: "python",
    description: "bulunduğun klasördeki dosyaları listeleme",
    code: "import os\nfor ad in os.listdir(\".\"):\n    print(ad)"
  },
  {
    id: "py-17",
    category: "python",
    description: "elemanın listede olup olmadığını kontrol",
    code: "izinli = [22, 80, 443]\nif 80 in izinli:\n    print(\"Port izinli\")"
  },
  {
    id: "py-18",
    category: "python",
    description: "liste toplamı ve ortalamasını bulma",
    code: "notlar = [60, 75, 90]\nort = sum(notlar) / len(notlar)\nprint(f\"Ortalama: {ort:.1f}\")"
  },

  // ---------- C++ (18 — başlangıç seviyesi, sade 2-5 satır) ----------
  {
    id: "cpp-01",
    category: "cpp",
    description: "ekrana temel metin yazdırma",
    code: "std::cout << \"Merhaba terminal\\n\";\nreturn 0;"
  },
  {
    id: "cpp-02",
    category: "cpp",
    description: "iki tam sayıyı toplama",
    code: "int a = 12;\nint b = 5;\nstd::cout << a + b << '\\n';"
  },
  {
    id: "cpp-03",
    category: "cpp",
    description: "metin ve port bilgisini yazdırma",
    code: "std::string host = \"127.0.0.1\";\nint port = 8080;\nstd::cout << host << \":\" << port << '\\n';"
  },
  {
    id: "cpp-04",
    category: "cpp",
    description: "if ile port numarası kontrolü",
    code: "int port = 22;\nif (port == 22) {\n    std::cout << \"SSH portu\\n\";\n}"
  },
  {
    id: "cpp-05",
    category: "cpp",
    description: "1'den 5'e klasik for döngüsü",
    code: "for (int i = 1; i <= 5; i++) {\n    std::cout << i << ' ';\n}"
  },
  {
    id: "cpp-06",
    category: "cpp",
    description: "while ile geri sayım",
    code: "int sayac = 3;\nwhile (sayac > 0) {\n    std::cout << sayac << '\\n';\n    sayac--;\n}"
  },
  {
    id: "cpp-07",
    category: "cpp",
    description: "sayının karesini döndüren fonksiyon",
    code: "int kare(int x) {\n    return x * x;\n}"
  },
  {
    id: "cpp-08",
    category: "cpp",
    description: "port aralığını doğrulayan bool fonksiyon",
    code: "bool gecerli_port(int p) {\n    return p >= 1 && p <= 65535;\n}"
  },
  {
    id: "cpp-09",
    category: "cpp",
    description: "vector içindeki portları gezme",
    code: "std::vector<int> portlar = {22, 80, 443};\nfor (int p : portlar) {\n    std::cout << p << '\\n';\n}"
  },
  {
    id: "cpp-10",
    category: "cpp",
    description: "dizi elemanlarının toplamını bulma",
    code: "int sayilar[3] = {10, 20, 30};\nint toplam = sayilar[0] + sayilar[1] + sayilar[2];\nstd::cout << toplam << '\\n';"
  },
  {
    id: "cpp-11",
    category: "cpp",
    description: "basit sunucu struct tanımı",
    code: "struct Sunucu {\n    std::string ad;\n    int port;\n};"
  },
  {
    id: "cpp-12",
    category: "cpp",
    description: "referans ile değişken değerini sıfırlama",
    code: "void sifirla(int& x) {\n    x = 0;\n}"
  },
  {
    id: "cpp-13",
    category: "cpp",
    description: "metin boş değilse uzunluğunu yazdır",
    code: "std::string ad = \"hizlan\";\nif (!ad.empty()) {\n    std::cout << ad.size() << '\\n';\n}"
  },
  {
    id: "cpp-14",
    category: "cpp",
    description: "sabit değer tanımlayıp karşılaştırma",
    code: "const int MAX_DENEME = 3;\nint deneme = 2;\nif (deneme < MAX_DENEME) {\n    std::cout << \"Devam\\n\";\n}"
  },
  {
    id: "cpp-15",
    category: "cpp",
    description: "iki sayıdan büyük olanı döndürme",
    code: "int buyuk(int a, int b) {\n    return (a > b) ? a : b;\n}"
  },
  {
    id: "cpp-16",
    category: "cpp",
    description: "kullanıcıdan girdi okuyup karşılama",
    code: "std::string ad;\nstd::cin >> ad;\nstd::cout << \"Selam \" << ad << '\\n';"
  },
  {
    id: "cpp-17",
    category: "cpp",
    description: "çift sayıları toplama döngüsü",
    code: "int toplam = 0;\nfor (int i = 0; i <= 10; i += 2) {\n    toplam += i;\n}"
  },
  {
    id: "cpp-18",
    category: "cpp",
    description: "temel switch-case seçimi",
    code: "switch (secim) {\n    case 1:\n        std::cout << \"Baslat\\n\";\n        break;\n    default:\n        std::cout << \"Cikis\\n\";\n}"
  },

  // ---------- SQL (20 — giriş seviyesi DQL / DDL / DML / TCL) ----------
  { id: "sql-01", category: "sql", description: "uyeler tablosundaki tüm sütun ve satırları getir", code: "SELECT * FROM uyeler;" },
  {
    id: "sql-02",
    category: "sql",
    description: "2. sınıf öğrencilerinin ad ve bölüm bilgilerini listele",
    code: "SELECT ad, bolum\nFROM ogrenciler\nWHERE sinif = 2;"
  },
  { id: "sql-03", category: "sql", description: "tekrarsız şehir değerlerini listele", code: "SELECT DISTINCT sehir FROM uyeler;" },
  {
    id: "sql-04",
    category: "sql",
    description: "geçen sonuçları yüksek puandan düşüğe sırala",
    code: "SELECT ad, puan\nFROM sonuclar\nWHERE puan >= 50\nORDER BY puan DESC;"
  },
  { id: "sql-05", category: "sql", description: "en yüksek fiyatlı ilk 5 ürünü getir", code: "SELECT ad, fiyat FROM urunler ORDER BY fiyat DESC LIMIT 5;" },
  { id: "sql-06", category: "sql", description: "belirli iki şehirdeki üyeleri filtrele", code: "SELECT * FROM uyeler WHERE sehir IN ('Samsun', 'Ankara');" },
  { id: "sql-07", category: "sql", description: "50 ile 100 arasındaki puanları getir", code: "SELECT * FROM sinavlar WHERE puan BETWEEN 50 AND 100;" },
  { id: "sql-08", category: "sql", description: "OMÜ uzantılı e-posta kayıtlarını bul", code: "SELECT ad, eposta FROM uyeler WHERE eposta LIKE '%@omu.edu.tr';" },
  { id: "sql-09", category: "sql", description: "telefon bilgisi boş (NULL) olan üyeleri bul", code: "SELECT ad FROM uyeler WHERE telefon IS NULL;" },
  { id: "sql-10", category: "sql", description: "toplam üye sayısını takma adla getir", code: "SELECT COUNT(*) AS toplam_uye FROM uyeler;" },
  {
    id: "sql-11",
    category: "sql",
    description: "bölüme göre öğrenci sayısını grupla",
    code: "SELECT bolum, COUNT(*) AS sayi\nFROM ogrenciler\nGROUP BY bolum;"
  },
  {
    id: "sql-12",
    category: "sql",
    description: "ortalama fiyatı 100'den büyük kategorileri göster",
    code: "SELECT kategori, AVG(fiyat)\nFROM urunler\nGROUP BY kategori\nHAVING AVG(fiyat) > 100;"
  },
  {
    id: "sql-13",
    category: "sql",
    description: "siparişleri üye adlarıyla INNER JOIN ile birleştir",
    code: "SELECT u.ad, s.tutar\nFROM siparisler s\nINNER JOIN uyeler u ON s.uye_id = u.id;"
  },
  {
    id: "sql-14",
    category: "sql",
    description: "siparişi olmayan üyeleri de gösteren LEFT JOIN",
    code: "SELECT u.ad, s.tutar\nFROM uyeler u\nLEFT JOIN siparisler s ON u.id = s.uye_id;"
  },
  {
    id: "sql-15",
    category: "sql",
    description: "temel ogrenciler tablosu oluşturma (DDL)",
    code: "CREATE TABLE ogrenciler (\n    id INTEGER PRIMARY KEY,\n    ad TEXT NOT NULL,\n    sinif INTEGER\n);"
  },
  {
    id: "sql-16",
    category: "sql",
    description: "SQLite STRICT tür denetimli loglar tablosu oluştur",
    code: "CREATE TABLE IF NOT EXISTS loglar (\n    id INTEGER PRIMARY KEY,\n    seviye TEXT NOT NULL,\n    mesaj TEXT\n) STRICT;"
  },
  { id: "sql-17", category: "sql", description: "uyeler tablosuna yeni telefon sütunu ekle", code: "ALTER TABLE uyeler ADD COLUMN telefon TEXT;" },
  { id: "sql-18", category: "sql", description: "tabloya yeni bir kayıt ekle (INSERT)", code: "INSERT INTO uyeler (ad, rol) VALUES ('alp', 'admin');" },
  {
    id: "sql-19",
    category: "sql",
    description: "belirli üyenin puan değerini güncelle (UPDATE)",
    code: "UPDATE uyeler\nSET puan = 90\nWHERE id = 1;"
  },
  {
    id: "sql-20",
    category: "sql",
    description: "transaction ile güvenli bakiye güncelleme (TCL)",
    code: "BEGIN TRANSACTION;\nUPDATE hesaplar SET bakiye = bakiye - 50 WHERE id = 1;\nCOMMIT;"
  }
];

window.HIZLAN_TASKS = [
  // ---------- LINUX (50 — temel / giriş seviyesi) ----------
  { id: "t-bash-01", category: "bash", task: "bulunduğun dizinin tam yolunu göster", answers: ["pwd"] },
  { id: "t-bash-02", category: "bash", task: "mevcut klasördeki dosyaları listele", answers: ["ls"] },
  { id: "t-bash-03", category: "bash", task: "gizli dosyalarla birlikte ayrıntılı listele", answers: ["ls -la", "ls -al"] },
  { id: "t-bash-04", category: "bash", task: "dosya boyutlarını okunabilir biçimde ayrıntılı listele", answers: ["ls -lh", "ls -hl"] },
  { id: "t-bash-05", category: "bash", task: "bir üst dizine çık", answers: ["cd .."] },
  { id: "t-bash-06", category: "bash", task: "iki üst dizine çık", answers: ["cd ../.."] },
  { id: "t-bash-07", category: "bash", task: "ev (home) dizinine git", answers: ["cd ~", "cd"] },
  { id: "t-bash-08", category: "bash", task: "bir önceki bulunduğun dizine dön", answers: ["cd -"] },
  { id: "t-bash-09", category: "bash", task: "kök (root) dizinine git", answers: ["cd /"] },
  { id: "t-bash-10", category: "bash", task: "/var/log dizinine git", answers: ["cd /var/log"] },
  { id: "t-bash-11", category: "bash", task: "terminali temizle", answers: ["clear"] },
  { id: "t-bash-12", category: "bash", task: "terminal oturumunu kapat", answers: ["exit"] },
  { id: "t-bash-13", category: "bash", task: "komut geçmişini göster", answers: ["history"] },
  { id: "t-bash-14", category: "bash", task: "ls komutunun yardım kılavuzunu aç", answers: ["man ls"] },
  { id: "t-bash-15", category: "bash", task: "python3 çalıştırılabilir dosyasının yolunu bul", answers: ["which python3"] },
  { id: "t-bash-16", category: "bash", task: "aktif kullanıcı adını göster", answers: ["whoami"] },
  { id: "t-bash-17", category: "bash", task: "kullanıcı ve grup kimlik bilgilerini (UID/GID) göster", answers: ["id"] },
  { id: "t-bash-18", category: "bash", task: "makinenin adını (hostname) göster", answers: ["hostname"] },
  { id: "t-bash-19", category: "bash", task: "sistem tarih ve saatini göster", answers: ["date"] },
  { id: "t-bash-20", category: "bash", task: "takvimi terminalde göster", answers: ["cal"] },
  { id: "t-bash-21", category: "bash", task: "sistemin ne kadar süredir açık olduğunu göster", answers: ["uptime"] },
  { id: "t-bash-22", category: "bash", task: "çekirdek ve sistem bilgisini göster", answers: ["uname -a"] },
  { id: "t-bash-23", category: "bash", task: "disk kullanımını okunabilir boyutta göster", answers: ["df -h"] },
  { id: "t-bash-24", category: "bash", task: "RAM kullanımını okunabilir boyutta göster", answers: ["free -h"] },
  { id: "t-bash-25", category: "bash", task: "tüm çalışan süreçleri listele", answers: ["ps aux", "ps -ef"] },
  { id: "t-bash-26", category: "bash", task: "canlı süreç ve kaynak izleyicisini aç", answers: ["top"] },
  { id: "t-bash-27", category: "bash", task: "1234 PID numaralı süreci sonlandır", answers: ["kill 1234"] },
  { id: "t-bash-28", category: "bash", task: "deneme adlı klasör oluştur", answers: ["mkdir deneme"] },
  { id: "t-bash-29", category: "bash", task: "lab/notlar iç içe klasörünü oluştur", answers: ["mkdir -p lab/notlar"] },
  { id: "t-bash-30", category: "bash", task: "boş olan temp klasörünü sil", answers: ["rmdir temp"] },
  { id: "t-bash-31", category: "bash", task: "not.txt adında boş dosya oluştur", answers: ["touch not.txt"] },
  { id: "t-bash-32", category: "bash", task: "not.txt dosyasını ekrana yazdır", answers: ["cat not.txt"] },
  { id: "t-bash-33", category: "bash", task: "not.txt dosyasını satır numaralarıyla yazdır", answers: ["cat -n not.txt"] },
  { id: "t-bash-34", category: "bash", task: "rapor.txt dosyasını sayfa sayfa oku", answers: ["less rapor.txt"] },
  { id: "t-bash-35", category: "bash", task: "app.log dosyasının ilk 10 satırını göster", answers: ["head app.log", "head -n 10 app.log"] },
  { id: "t-bash-36", category: "bash", task: "app.log dosyasının ilk 5 satırını göster", answers: ["head -n 5 app.log", "head -5 app.log"] },
  { id: "t-bash-37", category: "bash", task: "app.log dosyasının son 10 satırını göster", answers: ["tail app.log", "tail -n 10 app.log"] },
  { id: "t-bash-38", category: "bash", task: "app.log dosyasını canlı takip et", answers: ["tail -f app.log"] },
  { id: "t-bash-39", category: "bash", task: "not.txt dosyasını yedek.txt olarak kopyala", answers: ["cp not.txt yedek.txt"] },
  { id: "t-bash-40", category: "bash", task: "lab klasörünü lab_yedek olarak kopyala", answers: ["cp -r lab lab_yedek", "cp -R lab lab_yedek"] },
  { id: "t-bash-41", category: "bash", task: "eski.txt dosyasının adını yeni.txt yap", answers: ["mv eski.txt yeni.txt"] },
  { id: "t-bash-42", category: "bash", task: "not.txt dosyasını sil", answers: ["rm not.txt"] },
  { id: "t-bash-43", category: "bash", task: "gecici klasörünü içeriğiyle birlikte sil", answers: ["rm -rf gecici", "rm -rf ./gecici"] },
  { id: "t-bash-44", category: "bash", task: "not.txt dosyasındaki satır sayısını bul", answers: ["wc -l not.txt"] },
  { id: "t-bash-45", category: "bash", task: "ekrana merhaba yazdır (echo)", answers: ["echo merhaba", "echo \"merhaba\"", "echo 'merhaba'"] },
  { id: "t-bash-46", category: "bash", task: "app.log içinde error geçen satırları bul", answers: ["grep error app.log", "grep \"error\" app.log", "grep 'error' app.log"] },
  { id: "t-bash-47", category: "bash", task: "app.log içinde büyük/küçük harf duyarsız error ara", answers: ["grep -i error app.log", "grep -i \"error\" app.log", "grep -i 'error' app.log"] },
  { id: "t-bash-48", category: "bash", task: "mevcut dizinde adı rapor.txt olan dosyayı bul", answers: ["find . -name rapor.txt", "find . -name \"rapor.txt\"", "find . -name 'rapor.txt'"] },
  { id: "t-bash-49", category: "bash", task: "run.sh dosyasına çalıştırma izni ver", answers: ["chmod +x run.sh"] },
  { id: "t-bash-50", category: "bash", task: "id.key dosyasına yalnız sahip okuma/yazma (600) izni ver", answers: ["chmod 600 id.key"] },

  // ---------- AĞ & PENTEST (36 — giriş seviyesi) ----------
  { id: "t-net-01", category: "netsec", task: "ağ arayüzlerini ve IP adreslerini göster", answers: ["ip a", "ip addr", "ifconfig"] },
  { id: "t-net-02", category: "netsec", task: "yönlendirme (routing) tablosunu göster", answers: ["ip route", "route -n"] },
  { id: "t-net-03", category: "netsec", task: "yerel ARP komşu tablosunu göster", answers: ["ip neigh", "arp -a"] },
  { id: "t-net-04", category: "netsec", task: "8.8.8.8 adresine ping başlat", answers: ["ping 8.8.8.8"] },
  { id: "t-net-05", category: "netsec", task: "8.8.8.8 adresine 4 paket ping at", answers: ["ping -c 4 8.8.8.8"] },
  { id: "t-net-06", category: "netsec", task: "1.1.1.1 adresine 2 paket ping at", answers: ["ping -c 2 1.1.1.1"] },
  { id: "t-net-07", category: "netsec", task: "example.com adresine giden adımları izle", answers: ["traceroute example.com"] },
  { id: "t-net-08", category: "netsec", task: "dinlenen TCP ve UDP portları listele", answers: ["ss -tuln", "ss -tulnp", "netstat -tuln"] },
  { id: "t-net-09", category: "netsec", task: "example.com DNS kaydını nslookup ile sorgula", answers: ["nslookup example.com"] },
  { id: "t-net-10", category: "netsec", task: "example.com DNS kaydını dig ile sorgula", answers: ["dig example.com"] },
  { id: "t-net-11", category: "netsec", task: "example.com kısa DNS sonucunu dig ile getir", answers: ["dig +short example.com", "dig example.com +short"] },
  { id: "t-net-12", category: "netsec", task: "example.com whois kaydını sorgula", answers: ["whois example.com"] },
  { id: "t-net-13", category: "netsec", task: "https://example.com içeriğini curl ile getir", answers: ["curl https://example.com"] },
  { id: "t-net-14", category: "netsec", task: "https://example.com HTTP başlıklarını curl ile çek", answers: ["curl -I https://example.com", "curl -I example.com"] },
  { id: "t-net-15", category: "netsec", task: "https://example.com adresini yönlendirmeleri takip ederek curl ile çek", answers: ["curl -L https://example.com"] },
  { id: "t-net-16", category: "netsec", task: "https://example.com/dosya.zip adresini wget ile indir", answers: ["wget https://example.com/dosya.zip"] },
  { id: "t-net-17", category: "netsec", task: "4444 portunda netcat dinleyicisi başlat", answers: ["nc -lvnp 4444"] },
  { id: "t-net-18", category: "netsec", task: "localhost 1337 portuna netcat ile bağlan", answers: ["nc localhost 1337"] },
  { id: "t-net-19", category: "netsec", task: "10.0.0.5 hedefindeki 22 portunu netcat ile kontrol et", answers: ["nc -zv 10.0.0.5 22"] },
  { id: "t-net-20", category: "netsec", task: "10.0.0.5 hedefini temel nmap ile tara", answers: ["nmap 10.0.0.5"] },
  { id: "t-net-21", category: "netsec", task: "192.168.1.0/24 alt ağını nmap ile tara", answers: ["nmap 192.168.1.0/24"] },
  { id: "t-net-22", category: "netsec", task: "10.0.0.5 hedefinde servis sürümleriyle nmap taraması yap", answers: ["nmap -sV 10.0.0.5"] },
  { id: "t-net-23", category: "netsec", task: "10.0.0.5 hedefinin yalnız 80 portunu nmap ile tara", answers: ["nmap -p 80 10.0.0.5"] },
  { id: "t-net-24", category: "netsec", task: "10.0.0.5 hedefinde 80 ve 443 portlarını nmap ile tara", answers: ["nmap -p 80,443 10.0.0.5"] },
  { id: "t-net-25", category: "netsec", task: "10.0.0.5 hedefindeki tüm 65535 portları nmap ile tara", answers: ["nmap -p- 10.0.0.5"] },
  { id: "t-net-26", category: "netsec", task: "10.0.0.5 hedefini ping atlayarak nmap ile tara", answers: ["nmap -Pn 10.0.0.5"] },
  { id: "t-net-27", category: "netsec", task: "10.0.0.5 hedefinde işletim sistemi tahminiyle nmap çalıştır", answers: ["nmap -O 10.0.0.5"] },
  { id: "t-net-28", category: "netsec", task: "10.0.0.5 hedefinde varsayılan betiklerle nmap taraması yap", answers: ["nmap -sC 10.0.0.5"] },
  { id: "t-net-29", category: "netsec", task: "192.168.1.20 sunucusuna alp kullanıcısıyla SSH bağlantısı kur", answers: ["ssh alp@192.168.1.20"] },
  { id: "t-net-30", category: "netsec", task: "192.168.1.20 sunucusuna alp ile 2222 portundan SSH yap", answers: ["ssh -p 2222 alp@192.168.1.20"] },
  { id: "t-net-31", category: "netsec", task: "8000 portunda Python ile basit HTTP sunucusu aç", answers: ["python3 -m http.server 8000"] },
  { id: "t-net-32", category: "netsec", task: "dosya.bin SHA-256 özetini hesapla", answers: ["sha256sum dosya.bin"] },
  { id: "t-net-33", category: "netsec", task: "dosya.bin MD5 özetini hesapla", answers: ["md5sum dosya.bin"] },
  { id: "t-net-34", category: "netsec", task: "dosya.bin içindeki okunabilir metinleri listele", answers: ["strings dosya.bin"] },
  { id: "t-net-35", category: "netsec", task: "dosya.bin dosyasının gerçek türünü öğren", answers: ["file dosya.bin"] },
  { id: "t-net-36", category: "netsec", task: "http://target.lab adresinde dirb ile dizin tara", answers: ["dirb http://target.lab"] },

  // ---------- PYTHON (28 — giriş seviyesi tek satır) ----------
  { id: "t-py-01", category: "python", task: "ekrana Merhaba yazdır", answers: ["print(\"Merhaba\")", "print('Merhaba')"] },
  { id: "t-py-02", category: "python", task: "port değişkenine 8080 ata", answers: ["port = 8080", "port=8080"] },
  { id: "t-py-03", category: "python", task: "ad değişkenine alp metnini ata", answers: ["ad = \"alp\"", "ad = 'alp'", "ad=\"alp\"", "ad='alp'"] },
  { id: "t-py-04", category: "python", task: "aktif değişkenine True ata", answers: ["aktif = True", "aktif=True"] },
  { id: "t-py-05", category: "python", task: "kullanıcıdan isim girdisi alıp ad değişkenine ata", answers: ["ad = input()", "ad = input(\"Isim: \")", "ad = input('Isim: ')"] },
  { id: "t-py-06", category: "python", task: "liste adlı boş bir liste oluştur", answers: ["liste = []", "liste = list()"] },
  { id: "t-py-07", category: "python", task: "veri adlı boş bir sözlük oluştur", answers: ["veri = {}", "veri = dict()"] },
  { id: "t-py-08", category: "python", task: "portlar listesine 80, 443 ekle", answers: ["portlar = [80, 443]", "portlar=[80, 443]"] },
  { id: "t-py-09", category: "python", task: "liste sonuna 22 elemanını ekle", answers: ["liste.append(22)"] },
  { id: "t-py-10", category: "python", task: "isimler listesinin uzunluğunu yazdır", answers: ["print(len(isimler))"] },
  { id: "t-py-11", category: "python", task: "sayilar listesinin toplamını yazdır", answers: ["print(sum(sayilar))"] },
  { id: "t-py-12", category: "python", task: "sayilar listesindeki en büyük değeri bul", answers: ["max(sayilar)"] },
  { id: "t-py-13", category: "python", task: "sayilar listesindeki en küçük değeri bul", answers: ["min(sayilar)"] },
  { id: "t-py-14", category: "python", task: "x listesini küçükten büyüğe sırala", answers: ["x.sort()"] },
  { id: "t-py-15", category: "python", task: "liste içindeki ilk elemanı al", answers: ["liste[0]"] },
  { id: "t-py-16", category: "python", task: "liste içindeki son elemanı al", answers: ["liste[-1]"] },
  { id: "t-py-17", category: "python", task: "metin değişkenini küçük harfe çevir", answers: ["metin.lower()"] },
  { id: "t-py-18", category: "python", task: "metin değişkenini büyük harfe çevir", answers: ["metin.upper()"] },
  { id: "t-py-19", category: "python", task: "satir başındaki ve sonundaki boşlukları temizle", answers: ["satir.strip()"] },
  { id: "t-py-20", category: "python", task: "satir metnini boşluklara göre böl", answers: ["satir.split()"] },
  { id: "t-py-21", category: "python", task: "\"443\" metnini tam sayıya çevir", answers: ["int(\"443\")", "int('443')"] },
  { id: "t-py-22", category: "python", task: "x değişkeninin veri tipini öğren", answers: ["type(x)"] },
  { id: "t-py-23", category: "python", task: "socket modülünü içe aktar", answers: ["import socket"] },
  { id: "t-py-24", category: "python", task: "json modülünü içe aktar", answers: ["import json"] },
  { id: "t-py-25", category: "python", task: "os modülünü içe aktar", answers: ["import os"] },
  { id: "t-py-26", category: "python", task: "pathlib modülünden Path sınıfını içe aktar", answers: ["from pathlib import Path"] },
  { id: "t-py-27", category: "python", task: "i ile 0'dan 4'e for döngüsü başlığını yaz", answers: ["for i in range(5):"] },
  { id: "t-py-28", category: "python", task: "puan 50 veya büyükse koşul başlığını yaz", answers: ["if puan >= 50:"] },

  // ---------- C++ (28 — giriş seviyesi tek satır) ----------
  { id: "t-cpp-01", category: "cpp", task: "iostream kütüphanesini dahil et", answers: ["#include <iostream>"] },
  { id: "t-cpp-02", category: "cpp", task: "string kütüphanesini dahil et", answers: ["#include <string>"] },
  { id: "t-cpp-03", category: "cpp", task: "vector kütüphanesini dahil et", answers: ["#include <vector>"] },
  { id: "t-cpp-04", category: "cpp", task: "std::cout ile Merhaba yazdır", answers: ["std::cout << \"Merhaba\";", "std::cout << \"Merhaba\\n\";"] },
  { id: "t-cpp-05", category: "cpp", task: "port adlı int değişkene 8080 ata", answers: ["int port = 8080;"] },
  { id: "t-cpp-06", category: "cpp", task: "puan adlı double değişkene 95.5 ata", answers: ["double puan = 95.5;"] },
  { id: "t-cpp-07", category: "cpp", task: "flag adlı bool değişkene true ata", answers: ["bool flag = true;"] },
  { id: "t-cpp-08", category: "cpp", task: "harf adlı char değişkene 'A' ata", answers: ["char harf = 'A';"] },
  { id: "t-cpp-09", category: "cpp", task: "ad adlı std::string değişkene \"alp\" ata", answers: ["std::string ad = \"alp\";"] },
  { id: "t-cpp-10", category: "cpp", task: "MAX adlı sabit int değişkene 100 ata", answers: ["const int MAX = 100;"] },
  { id: "t-cpp-11", category: "cpp", task: "ad adlı değişkeni std::cin ile oku", answers: ["std::cin >> ad;"] },
  { id: "t-cpp-12", category: "cpp", task: "main fonksiyonundan 0 döndür", answers: ["return 0;"] },
  { id: "t-cpp-13", category: "cpp", task: "sayac değişkenini 1 artır", answers: ["sayac++;", "++sayac;"] },
  { id: "t-cpp-14", category: "cpp", task: "sayac değişkenini 1 azalt", answers: ["sayac--;", "--sayac;"] },
  { id: "t-cpp-15", category: "cpp", task: "toplam değişkenine x değerini ekle", answers: ["toplam += x;"] },
  { id: "t-cpp-16", category: "cpp", task: "main fonksiyonunun başlığını aç", answers: ["int main() {"] },
  { id: "t-cpp-17", category: "cpp", task: "x sıfırdan büyükse if koşulunu aç", answers: ["if (x > 0) {"] },
  { id: "t-cpp-18", category: "cpp", task: "port 443 ise if koşulunu aç", answers: ["if (port == 443) {"] },
  { id: "t-cpp-19", category: "cpp", task: "döngüyü anında sonlandır", answers: ["break;"] },
  { id: "t-cpp-20", category: "cpp", task: "döngüde sonraki tura atla", answers: ["continue;"] },
  { id: "t-cpp-21", category: "cpp", task: "i için 0'dan 5'e kadar for başlığını aç", answers: ["for (int i = 0; i < 5; i++) {"] },
  { id: "t-cpp-22", category: "cpp", task: "sayac sıfırdan büyükken while başlığını aç", answers: ["while (sayac > 0) {"] },
  { id: "t-cpp-23", category: "cpp", task: "ad metninin uzunluğunu al", answers: ["ad.size();", "ad.size()", "ad.length();", "ad.length()"] },
  { id: "t-cpp-24", category: "cpp", task: "ad metninin boş olup olmadığını kontrol et", answers: ["ad.empty();", "ad.empty()"] },
  { id: "t-cpp-25", category: "cpp", task: "v vektörünün sonuna 10 ekle", answers: ["v.push_back(10);"] },
  { id: "t-cpp-26", category: "cpp", task: "sayilar adlı boş int vektörü tanımla", answers: ["std::vector<int> sayilar;"] },
  { id: "t-cpp-27", category: "cpp", task: "x adresini tutan ptr işaretçisi tanımla", answers: ["int* ptr = &x;", "int *ptr = &x;"] },
  { id: "t-cpp-28", category: "cpp", task: "TODO yorum satırı ekle", answers: ["// TODO"] },

  // ---------- SQL (36 — giriş seviyesi DQL / WHERE / DDL / DML / JOIN / TCL) ----------
  { id: "t-sql-01", category: "sql", task: "uyeler tablosundaki tüm sütun ve satırları getir", answers: ["SELECT * FROM uyeler;"] },
  { id: "t-sql-02", category: "sql", task: "uyeler tablosundan ad ve eposta sütunlarını getir", answers: ["SELECT ad, eposta FROM uyeler;"] },
  { id: "t-sql-03", category: "sql", task: "uyeler tablosundaki tekrarsız sehir değerlerini listele", answers: ["SELECT DISTINCT sehir FROM uyeler;"] },
  { id: "t-sql-04", category: "sql", task: "ogrenciler tablosunda sinif değeri 2 olan satırları getir", answers: ["SELECT * FROM ogrenciler WHERE sinif = 2;"] },
  { id: "t-sql-05", category: "sql", task: "urunler tablosunda fiyat değeri 100'den büyük ürünleri getir", answers: ["SELECT * FROM urunler WHERE fiyat > 100;"] },
  { id: "t-sql-06", category: "sql", task: "uyeler tablosunda rol değeri 'admin' olanları getir", answers: ["SELECT * FROM uyeler WHERE rol = 'admin';"] },
  { id: "t-sql-07", category: "sql", task: "uyeler tablosunda aktif değeri 0 olmayanları getir", answers: ["SELECT * FROM uyeler WHERE aktif != 0;", "SELECT * FROM uyeler WHERE aktif <> 0;"] },
  { id: "t-sql-08", category: "sql", task: "uyeler tablosunda yas >= 18 ve aktif = 1 olanları getir", answers: ["SELECT * FROM uyeler WHERE yas >= 18 AND aktif = 1;"] },
  { id: "t-sql-09", category: "sql", task: "uyeler tablosunda rol 'admin' veya 'editor' olanları getir", answers: ["SELECT * FROM uyeler WHERE rol = 'admin' OR rol = 'editor';"] },
  { id: "t-sql-10", category: "sql", task: "uyeler tablosunda sehir 'Samsun' veya 'Ankara' olanları IN ile getir", answers: ["SELECT * FROM uyeler WHERE sehir IN ('Samsun', 'Ankara');"] },
  { id: "t-sql-11", category: "sql", task: "sinavlar tablosunda puan 50 ile 100 arasında olanları BETWEEN ile getir", answers: ["SELECT * FROM sinavlar WHERE puan BETWEEN 50 AND 100;"] },
  { id: "t-sql-12", category: "sql", task: "uyeler tablosunda ad sütunu 'A' ile başlayanları LIKE ile bul", answers: ["SELECT * FROM uyeler WHERE ad LIKE 'A%';"] },
  { id: "t-sql-13", category: "sql", task: "uyeler tablosunda telefon sütunu boş (NULL) olanları getir", answers: ["SELECT * FROM uyeler WHERE telefon IS NULL;"] },
  { id: "t-sql-14", category: "sql", task: "uyeler tablosunda eposta sütunu boş olmayan (NOT NULL) satırları getir", answers: ["SELECT * FROM uyeler WHERE eposta IS NOT NULL;"] },
  { id: "t-sql-15", category: "sql", task: "sonuclar tablosunu puan sütununa göre büyükten küçüğe sırala", answers: ["SELECT * FROM sonuclar ORDER BY puan DESC;"] },
  { id: "t-sql-16", category: "sql", task: "uyeler tablosunu ad sütununa göre alfabetik (artan) sırala", answers: ["SELECT * FROM uyeler ORDER BY ad ASC;", "SELECT * FROM uyeler ORDER BY ad;"] },
  { id: "t-sql-17", category: "sql", task: "uyeler tablosundan ilk 5 satırı getir", answers: ["SELECT * FROM uyeler LIMIT 5;"] },
  { id: "t-sql-18", category: "sql", task: "loglar tablosundan id değerine göre en son 10 satırı getir", answers: ["SELECT * FROM loglar ORDER BY id DESC LIMIT 10;"] },
  { id: "t-sql-19", category: "sql", task: "uyeler tablosundaki toplam satır sayısını bul", answers: ["SELECT COUNT(*) FROM uyeler;"] },
  { id: "t-sql-20", category: "sql", task: "siparisler tablosundaki tutar toplamını bul", answers: ["SELECT SUM(tutar) FROM siparisler;"] },
  { id: "t-sql-21", category: "sql", task: "sinavlar tablosundaki puan ortalamasını bul", answers: ["SELECT AVG(puan) FROM sinavlar;"] },
  { id: "t-sql-22", category: "sql", task: "urunler tablosundaki en yüksek fiyat değerini bul", answers: ["SELECT MAX(fiyat) FROM urunler;"] },
  { id: "t-sql-23", category: "sql", task: "urunler tablosundaki en düşük fiyat değerini bul", answers: ["SELECT MIN(fiyat) FROM urunler;"] },
  { id: "t-sql-24", category: "sql", task: "ogrenciler tablosunda bolum bazlı öğrenci sayısını GROUP BY ile getir", answers: ["SELECT bolum, COUNT(*) FROM ogrenciler GROUP BY bolum;"] },
  { id: "t-sql-25", category: "sql", task: "uyeler tablosuna ad='alp' ve rol='admin' kaydı ekle", answers: ["INSERT INTO uyeler (ad, rol) VALUES ('alp', 'admin');"] },
  { id: "t-sql-26", category: "sql", task: "uyeler tablosunda id = 1 olanın puan değerini 90 yap", answers: ["UPDATE uyeler SET puan = 90 WHERE id = 1;"] },
  { id: "t-sql-27", category: "sql", task: "loglar tablosunda id = 10 olan satırı sil", answers: ["DELETE FROM loglar WHERE id = 10;"] },
  { id: "t-sql-28", category: "sql", task: "gecici tablosundaki tüm satırları sil (tabloyu silmeden)", answers: ["DELETE FROM gecici;"] },
  { id: "t-sql-29", category: "sql", task: "id INTEGER PRIMARY KEY ve baslik TEXT sütunlu notlar tablosu oluştur", answers: ["CREATE TABLE notlar (id INTEGER PRIMARY KEY, baslik TEXT);"] },
  { id: "t-sql-30", category: "sql", task: "uyeler tablosuna TEXT türünde telefon sütunu ekle", answers: ["ALTER TABLE uyeler ADD COLUMN telefon TEXT;", "ALTER TABLE uyeler ADD telefon TEXT;"] },
  { id: "t-sql-31", category: "sql", task: "gecici tablosunu tamamen sil", answers: ["DROP TABLE gecici;"] },
  { id: "t-sql-32", category: "sql", task: "eski_veriler tablosu varsa güvenli şekilde sil", answers: ["DROP TABLE IF EXISTS eski_veriler;"] },
  { id: "t-sql-33", category: "sql", task: "siparisler ile uyeler tablolarını uye_id = id ile INNER JOIN yap", answers: ["SELECT * FROM siparisler INNER JOIN uyeler ON siparisler.uye_id = uyeler.id;", "SELECT * FROM siparisler JOIN uyeler ON siparisler.uye_id = uyeler.id;"] },
  { id: "t-sql-34", category: "sql", task: "yeni bir veritabanı işlemi (transaction) başlat", answers: ["BEGIN;", "BEGIN TRANSACTION;"] },
  { id: "t-sql-35", category: "sql", task: "açık işlemi (transaction) kalıcı olarak onayla", answers: ["COMMIT;"] },
  { id: "t-sql-36", category: "sql", task: "açık işlemi (transaction) geri al", answers: ["ROLLBACK;"] },
  { id: "t-sql-37", category: "sql", task: "uyeler tablosunun sütun bilgilerini SQLite PRAGMA ile gör", answers: ["PRAGMA table_info(uyeler);"] },
  { id: "t-sql-38", category: "sql", task: "SQLite istemcisinde tüm tabloları listele (nokta komutu)", answers: [".tables"] }
];

(function deepFreeze(obj) {
  if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
    Object.freeze(obj);
    Object.keys(obj).forEach((k) => deepFreeze(obj[k]));
  }
})(window.HIZLAN_SNIPPETS);

(function deepFreeze(obj) {
  if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
    Object.freeze(obj);
    Object.keys(obj).forEach((k) => deepFreeze(obj[k]));
  }
})(window.HIZLAN_TASKS);
