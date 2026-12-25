/* PUSTAKA GERAK: satu baris satu gerakan benar.
   gerak | nama | cabang | kelas | yang harus dilihat ; akibat kurang tenaga ; akibat arah meleset | kode kesalahan = kunci gerak yang benar
   kode@a-b = kesalahan hanya muncul pada fase a sampai b */
(function (W) {
W.PUSTAKA_CABANG = {
  AT: ["Atletik", "lintasan di depan", "gerakmu lambat", "langkahmu tidak seimbang"],
  SL: ["Senam lantai", "tumpuan tanganmu", "gerakannya terputus", "badanmu mudah jatuh"],
  KB: ["Kebugaran jasmani", "posisi badanmu", "ototnya kurang terlatih", "sendimu menahan beban yang salah"],
  RG: ["Peregangan dan keseimbangan", "satu titik di depan", "ototnya kurang teregang", "badanmu mudah goyah"],
  SI: ["Senam irama", "pelatih di depan", "gerakannya tampak lemas", "geraknya tidak selaras dengan irama"],
  BK: ["Bola basket", "teman dan lawan", "bola tidak sampai", "arah bola meleset"],
  SB: ["Sepak bola", "bola", "tendanganmu lemah", "arah bola meleset"],
  FS: ["Futsal", "bola", "bola lepas dari kendali", "arah bola meleset"],
  VO: ["Bola voli", "arah bola", "bola tidak melewati net", "pantulan bola tidak terarah"],
  TK: ["Sepak takraw", "arah bola", "bola tidak naik", "bola memantul ke samping"],
  BT: ["Bola tangan", "gawang", "lemparanmu lemah", "arah bola meleset"],
  KS: ["Kasti dan softball", "arah bola", "bola tidak jauh", "arah bola meleset"],
  BU: ["Bulu tangkis", "arah kok", "kok jatuh sebelum net", "arah kok meleset"],
  TM: ["Tenis meja", "arah bola", "bola tidak melewati net", "bola keluar meja"],
  TN: ["Tenis lapangan", "arah bola", "bola tidak melewati net", "arah bola meleset"],
  HK: ["Hoki dan woodball", "bola di depanmu", "pukulanmu lemah", "arah bola meleset"],
  GF: ["Golf", "bolamu", "pukulanmu lemah", "arah bola meleset"],
  SR: ["Olahraga sasaran", "sasaran", "bola tidak sampai sasaran", "hasilnya meleset dari sasaran"],
  PS: ["Pencak silat", "gerak lawan", "gerakanmu lemah", "kuda-kudamu mudah goyah"],
  BD: ["Karate, taekwondo, dan judo", "gerak lawan", "seranganmu lemah", "badanmu mudah goyah"],
  RN: ["Renang", "arah renangmu", "laju renangmu melambat", "badanmu berbelok di air"],
  PT: ["Permainan tradisional", "arah permainan", "gerakmu lambat", "kamu mudah jatuh"],
  SH: ["Hidup aktif dan sehat", "keadaan di sekitarmu", "gerakmu berat", "badanmu cepat pegal"] };
W.PUSTAKA_DATA = String.raw`
jalan|Berjalan|AT|3-9|;;|mr=Bahu kanan dan kiri sama tinggi,ld=Ayun lengan rileks di samping badan,ss=Ayun tangan berlawanan dengan kaki yang maju,jj=Tapakkan tumit dulu lalu ujung kaki,lb=Lengan berayun dekat badan
lari|Berlari|AT|3-9|;lajumu berkurang;|td=Pandang lurus ke depan,ss=Tangan dan kaki yang maju berlawanan sisi,lb=Siku ditekuk dekat badan,mr=Badan lurus tanpa oleng ke samping,lu=Angkat lutut supaya langkah panjang
jogging|Lari santai|AT|3-9|;;|td=Pandang ke depan dengan leher rileks,rb=Condongkan badan sedikit ke depan,ld=Ayun lengan pelan dengan siku ditekuk,lb=Siku dekat dengan badan,bk=Dada terbuka supaya napas lega
jalancepat|Jalan cepat|AT|5-9|;langkahmu lambat;|bk=Tegakkan badan sejak pinggang,sl=Tekuk siku sekitar 90 derajat,td=Pandang lurus ke depan,ld=Ayun lengan kuat dan berirama,jj=Tumit mendarat lebih dulu,ss=Lengan kanan maju bersama kaki kiri
mundur|Berjalan mundur|AT|3-4|;;|rb=Badan tegak dan seimbang,td=Kepala tegak dan sesekali menoleh ke belakang,bk=Punggung lurus,le=Langkah kecil selebar pinggul
menyamping|Melangkah menyamping|AT|3-5|;;|td=Pandang ke depan,ll=Lutut sedikit ditekuk,bk=Badan tegak,lt=Lengan siap menjaga keseimbangan
zigzag|Lari zig-zag|AT|3-9|rintangan berikutnya;;|ld=Ayun lengan dengan siku ditekuk,rb=Badan condong ke depan saat berbelok,td=Lihat rintangan berikutnya,ss=Ayun lengan berlawanan dengan kaki,lu=Langkah pendek dengan lutut terangkat
bersedia|Start jongkok aba-aba bersedia|AT|5-9|garis start;tolakanmu lemah;badanmu goyah sebelum start|dk=Kepala segaris dengan punggung,rp=Satu kaki di depan dan satu di belakang,lb=Tangan selebar bahu di belakang garis,tm=Ujung kaki belakang menempel di tanah
siapstart|Start jongkok aba-aba siap|AT|5-9|garis start;tolakanmu lemah;badanmu goyah sebelum start|pg=Angkat pinggul sedikit lebih tinggi dari bahu,dk=Kepala segaris dengan punggung,rp=Jarak kedua kaki cukup untuk menolak,sk=Kedua lengan lurus menopang,lb=Tangan selebar bahu
startberdiri|Start berdiri|AT|4-9|;tolakan pertamamu lemah;|tg=Condongkan badan ke depan,ll=Tekuk kedua lutut siap menolak,rp=Satu kaki di depan dan satu di belakang,td=Pandang ke lintasan,lt=Siapkan lengan dengan siku ditekuk,tm=Bertumpu pada ujung kaki
startmelayang|Start melayang|AT|7-9|;tolakan pertamamu lemah;|tg=Badan condong sampai hampir jatuh ke depan,ll=Lutut ditekuk,rp=Kaki depan dan belakang berjarak,lt=Lengan berlawanan siap diayun,rb=Berat badan di kaki depan
finis|Memasuki garis finis|AT|5-9|garis finis;dadamu terlambat menyentuh garis;|rb=Condongkan dada ke depan di garis finis,dk=Dagu ditarik ke arah dada,lu=Langkah tetap penuh sampai lewat garis,td=Pandang lurus melewati garis
angkatpaha|Lari angkat paha|AT|4-9|;tungkaimu kurang terlatih;|lu=Angkat paha sampai sejajar lantai,rb=Badan tegak sedikit ke depan,ld=Ayun lengan berlawanan dengan kaki,td=Pandang ke depan,ss=Tangan kanan naik bersama lutut kiri,sl=Siku ditekuk sekitar 90 derajat
tumitpantat|Lari tumit ke pantat|AT|4-9|;paha belakangmu kurang terlatih;|kr=Angkat tumit sampai mendekati pantat,bk=Badan tegak,ld=Ayun lengan dengan siku ditekuk,td=Pandang ke depan,rb=Badan sedikit condong ke depan
skipping|Lari skipping|AT|5-9|;lompatan kecilmu tidak naik;|tv=Tolak dengan ujung kaki sampai melayang,lu=Angkat lutut setinggi pinggul,ld=Ayun lengan untuk membantu naik,rb=Badan tegak,ss=Lengan dan kaki berlawanan,td=Pandang ke depan
larigawang|Lari gawang|AT|7-9|gawang berikutnya;kakimu mudah menyentuh gawang;|kr=Kaki depan terangkat lurus melewati gawang,tg=Condongkan badan saat melewati gawang,lt=Lengan berlawanan menjulur ke depan,dk=Pandang gawang berikutnya,rb=Dada mendekati paha depan
lompat|Melompat dengan satu kaki tumpu|AT|3-9|tempat mendarat;lompatanmu pendek;|mk@.66-.95=Tekuk lutut saat mendarat,ld=Ayun lengan untuk membantu tolakan,td=Pandang tempat mendarat,lb=Lengan berayun ke depan dan atas,rb=Badan condong sedikit saat menolak
loncat|Meloncat dengan dua kaki|AT|3-9|tempat mendarat;loncatanmu pendek;|ll@.02-.34=Tekuk lutut sebelum meloncat,ld=Ayun kedua lengan ke depan,le=Kedua kaki selebar bahu,td=Pandang tempat mendarat,tv=Tolak lantai dengan kedua kaki
lompatjauh|Lompat jauh gaya jongkok|AT|5-9|bak lompat;lompatanmu pendek;|tv=Tolak kuat dengan satu kaki,mk@.6-.88=Lutut ditekuk saat mendarat,ld=Ayun lengan ke depan atas,td=Pandang lurus ke depan,rb=Condongkan badan ke depan saat mendarat
lompattinggi|Lompat tinggi gaya gunting|AT|6-9|mistar;badanmu tidak naik melewati mistar;|kr=Ayun kaki lurus melewati mistar,tv=Tolak kuat dengan kaki terluar,bk=Badan tetap tegak di atas mistar,lt=Ayun kedua lengan ke atas,mk@.7-.95=Mendarat dengan lutut lentur
lompatjangkit|Lompat jangkit|AT|8-9|papan tolak;lompatanmu pendek;|tv=Tolakan jingkat dan langkah harus melayang,ld=Ayun lengan mengikuti tolakan,mk@.82-.99=Mendarat dengan lutut ditekuk,lu=Angkat lutut saat melangkah di udara,td=Pandang lurus ke depan
engklek|Engklek satu kaki|PT|3-6|kotak berikutnya;lompatanmu pendek;|kr=Satu kaki tetap terangkat,tv=Tolak dan mendarat dengan kaki yang sama,td=Lihat kotak berikutnya,bk=Badan tegak,lt=Buka lengan untuk keseimbangan
tolakpeluru|Tolak peluru|AT|7-9|arah tolakan;tolakanmu pendek;peluru melenceng|ll=Tekuk lutut kaki belakang lalu dorong,pt=Putar pinggul dan badan ke depan,dk=Dagu dekat dengan peluru,rp=Kedua kaki selebar bahu lebih,rb=Badan bergerak ke depan saat menolak
lemparlembing|Lempar lembing|AT|7-9|arah lemparan;lembing jatuh dekat;lembing melenceng|rp=Kaki kiri di depan sebagai tumpuan,pt=Putar pinggul sebelum lengan melempar,lr=Lengan lewat di atas bahu,bk=Badan melenting lalu maju,sa=Kaki yang berlawanan dengan tangan lempar di depan,td=Pandang arah lemparan
lemparcakram|Lempar cakram|AT|8-9|arah lemparan;cakram jatuh dekat;cakram melenceng|pt=Putar badan dari pinggang,sk=Lengan lempar lurus saat mengayun,ll=Tekuk lutut saat mengambil awalan,rp=Kaki dibuka selebar bahu lebih,bk=Badan tegak saat melepas cakram,td=Pandang arah lemparan
lemparturbo|Lempar turbo|AT|4-8|arah lemparan;turbo jatuh dekat;turbo melenceng|rp=Kaki kiri di depan,pt=Putar badan sebelum melempar,lr=Lempar dari atas bahu,sa=Kaki kiri di depan untuk pelempar tangan kanan,td=Pandang arah lemparan,ll=Lutut lentur saat awalan
estafetberi|Lari estafet: memberi tongkat|AT|5-9|tangan temanmu;tongkat terlambat sampai;|sk=Luruskan lengan ke tangan teman,td=Lihat tangan teman yang menerima,rb=Tetap condong dan berlari,lr=Tongkat diberikan setinggi pinggul,lb=Lengan mengarah lurus ke depan
estafetterima|Lari estafet: menerima tongkat|AT|5-9|lintasan di depan;tongkat mudah jatuh;|rb=Tetap berlari dengan badan condong,td=Pandang ke depan setelah tangan siap,sk=Luruskan lengan ke belakang,lb=Tangan penerima di belakang pinggul,lu=Mulai berlari sebelum tongkat datang
sentuhgaris|Lari bolak-balik menyentuh garis|KB|4-9|garis;kamu terlambat berbalik;|ll=Tekuk lutut saat menyentuh garis,rp=Kaki melangkah lebar saat berbalik,tg=Condongkan badan ke arah garis,lt=Ulurkan tangan sampai menyentuh garis
guling|Guling depan|SL|4-9|matras;gulinganmu berhenti di tengah;badanmu jatuh ke samping|dg@.0-.26=Dagu menempel ke dada,kp=Kedua kaki rapat,kl2@.3-.62=Lutut ditekuk mendekati dada,mr=Badan lurus ke arah gulingan
gulingbelakang|Guling belakang|SL|6-9|perutmu;gulinganmu berhenti di tengah;badanmu jatuh ke samping|dg@.0-.3=Dagu menempel ke dada,kp=Kedua kaki rapat,kl2@.38-.7=Lutut ditekuk mendekati dada,mr=Badan lurus ke arah gulingan
lilin|Sikap lilin|SL|4-9|ujung kakimu;badanmu tidak lurus;|lg=Luruskan kedua kaki ke atas,kp=Rapatkan kedua kaki,mr=Badan tegak lurus di atas bahu,kj=Kaki tepat di atas pinggul
kayang|Kayang|SL|7-9|lantai di antara tanganmu;badanmu tidak melengkung;|pr=Dorong pinggul ke atas,rp=Kedua kaki selebar bahu,jj=Telapak kaki menapak penuh,ka=Kepala rileks di antara lengan
handstand|Berdiri dengan tangan|SL|8-9|lantai di antara tanganmu;badanmu tidak lurus ke atas;|kp=Rapatkan kedua kaki,lg=Luruskan kedua kaki,ka=Kepala di antara kedua lengan,kj=Kaki tepat di atas bahu,mr=Badan tegak lurus
headstand|Berdiri dengan kepala|SL|8-9|satu titik di depan;badanmu tidak lurus ke atas;|kp=Rapatkan kedua kaki,lg=Luruskan kedua kaki,kj=Kaki tepat di atas pinggul,mr=Badan tegak lurus
meroda|Meroda|SL|7-9|tempat tangan bertumpu;putaranmu berhenti di tengah;|kt=Buka kedua kaki lebar di udara,lg=Luruskan kedua kaki,lr=Kedua lengan lurus di samping telinga,bk=Badan lurus tanpa menekuk pinggang
split|Split depan|SL|7-9|satu titik di depan;tungkaimu kurang teregang;|bk=Badan tegak,lt=Lengan direntangkan untuk keseimbangan,td=Pandang ke depan
sikapakhir|Sikap akhir mendarat senam|SL|4-9|satu titik di depan;pendaratanmu goyah;|mk@.03-.26=Mengeper dengan lutut ditekuk,lt=Angkat kedua lengan ke atas,td=Pandang lurus ke depan,bk=Tegakkan badan setelah mendarat,le=Kedua kaki rapat saat berdiri akhir
lompatkangkang|Lompat kangkang peti|SL|8-9|ujung peti;badanmu tidak melewati peti;|kd2=Buka kedua kaki lebar saat melewati peti,mk@.62-.86=Mendarat dengan lutut mengeper,td=Pandang ke depan saat bertumpu,tv=Tolak kuat dengan kedua kaki,sk@.3-.56=Lengan lurus saat bertumpu
lompatjongkok|Lompat jongkok peti|SL|8-9|ujung peti;badanmu tidak melewati peti;|kl2=Lutut ditekuk ke arah dada,mk@.62-.86=Mendarat dengan lutut mengeper,td=Pandang ke depan saat bertumpu,tv=Tolak kuat dengan kedua kaki,sk@.3-.56=Lengan lurus saat bertumpu
kapal|Kapal terbang|SL|4-9|satu titik di depan;badanmu tidak mendatar;|kr=Angkat kaki belakang setinggi pinggul,rb2=Badan mendatar sejajar lantai,lt=Rentangkan lengan ke samping,td2=Pandang ke depan,lg3=Kaki belakang lurus
jongkok|Jongkok bersiap mengguling|SL|3-6|matras;dorongan awalmu lemah;|td=Pandang matras di depan tangan,ld=Kedua tangan siap di depan kaki,le=Kedua kaki rapat
rentang|Merentangkan lengan|RG|3-4|;;|lr=Kedua lengan setinggi bahu,bk=Badan tegak,td=Pandang ke depan,mr=Bahu kanan dan kiri sama tinggi
putar|Memutar badan|RG|3-6|;pinggangmu kurang teregang;|bk=Badan tegak saat berputar,pt=Putar pinggang bukan hanya lengan,le=Kaki tetap menapak selebar bahu,td=Pandang mengikuti arah putaran
meliuk|Meliukkan badan ke samping|RG|3-7|;pinggang sampingmu kurang teregang;|bk=Badan meliuk ke samping tanpa membungkuk,rb=Badan tidak condong ke belakang,rp=Kaki dibuka selebar bahu,ll2=Kedua lutut lurus
ayunlengan|Mengayun lengan ke depan dan belakang|SI|3-6|;;|bk=Badan tegak,ld=Lengan diayun penuh dari bahu,td=Pandang ke depan,sk=Siku hampir lurus,mr=Berat badan di kedua kaki
ayunsamping|Mengayun lengan ke samping|SI|3-6|;;|bk=Badan tegak,ld=Lengan diayun penuh dari bahu,td=Pandang ke depan,sk=Siku hampir lurus
ayunkaki|Mengayun kaki|RG|3-7|;ayunan kakimu pendek;|kr=Ayun kaki dari pangkal paha,bk=Badan tegak,lt=Rentangkan lengan untuk keseimbangan,td=Pandang ke depan
tekuklengan|Menekuk lengan|KB|3-6|;;|bk=Badan tegak,lb=Siku tetap di samping badan,ld=Tekuk siku penuh ke arah bahu,rb=Badan tidak ikut mengayun
putarlengan|Memutar lengan|RG|3-7|;bahumu kurang teregang;|sk=Lengan lurus saat berputar,bk=Badan tegak,td=Pandang ke depan,ld=Lengan berputar penuh dari bahu
bintang|Loncat bintang|KB|3-9|;jantungmu kurang terlatih;|tv=Loncat ringan dengan ujung kaki,ld=Ayun lengan sampai ke atas kepala,kd3=Buka kaki selebar bahu,bk=Badan tegak,td=Pandang ke depan
lompattali|Lompat tali|KB|3-9|;;|tv=Loncat kecil melewati tali,bk=Badan tegak,td=Pandang ke depan,ll=Lutut lentur saat mendarat
squat|Squat|KB|4-9|;pahamu kurang terlatih;|dn=Turunkan pinggul sampai paha hampir sejajar lantai,td=Pandang lurus ke depan,rp=Kaki dibuka selebar bahu,tg=Pinggul didorong ke belakang dan badan condong sedikit,lt=Lengan lurus ke depan untuk keseimbangan
squatjump|Squat jump|KB|7-9|;loncatanmu rendah;|tv=Loncat lurus ke atas sampai melayang,dn=Turun sampai lutut sekitar 90 derajat,mk@.58-.8=Mendarat dengan lutut mengeper,td=Pandang ke depan,ld=Ayun lengan membantu loncatan
pushup|Push up|KB|5-9|;lengan dan dadamu kurang terlatih;pinggangmu menahan beban|pr=Kencangkan perut agar badan lurus,pn=Pinggul segaris dengan bahu dan tumit,kb=Kepala segaris dengan punggung,ka=Pandang lantai sedikit di depan tangan,lg=Kedua kaki lurus,kp=Kedua kaki rapat
plank|Plank|KB|4-9|;perutmu kurang terlatih;pinggangmu menahan beban|kb=Kepala segaris dengan punggung,ka=Leher rileks dan pandang lantai,lg=Kedua kaki lurus,kp=Kedua kaki sejajar pinggul
lunge|Lunge|KB|5-9|;pahamu kurang terlatih;|dn=Turun sampai kedua lutut sekitar 90 derajat,rb=Badan tegak di atas pinggul,td=Pandang ke depan,rp=Langkah cukup panjang,mr=Bahu kanan dan kiri sama tinggi
lutut|Mengangkat lutut|KB|3-7|;;|lu=Angkat lutut setinggi pinggul,rb=Badan tegak,td=Pandang ke depan,ld=Ayun lengan berlawanan dengan lutut
bungkuk|Membungkuk meraih ujung kaki|RG|3-9|;paha belakangmu kurang teregang;|ll3=Kedua lutut lurus,dn2=Badan membungkuk dari pinggul,lr2=Tangan meraih ke arah ujung kaki
peregpaha|Peregangan paha depan|RG|4-9|;paha depanmu kurang teregang;|bk=Badan tegak,kr=Tarik tumit sampai mendekati pantat,td=Pandang satu titik di depan,rb=Badan tidak condong ke belakang,mr=Berat badan di kaki tumpu
bungkukluncur|Sikap meluncur di darat|RN|3-6|;;badanmu tidak lurus|sk=Lengan lurus di samping telinga,td=Kepala di antara kedua lengan
beban|Mengangkat beban|KB|8-9|;;pinggangmu menahan beban|dn=Tekuk lutut saat mengambil beban,td=Pandang ke depan,rp=Kaki dibuka selebar bahu,rb=Badan tegak saat beban di atas,jj=Seluruh telapak kaki menapak
situp|Sit up|KB|4-9|lututmu;perutmu kurang terlatih;pinggangmu menahan beban|lg4=Tekuk lutut dengan telapak kaki menapak,kaa=Leher rileks dan dagu tidak didorong ke dada,ut=Angkat badan sampai mendekati paha,kp=Kedua kaki sejajar pinggul
legraise|Angkat kaki telentang|KB|7-9|langit-langit;perut bawahmu kurang terlatih;pinggangmu terangkat dari lantai|lg=Kedua kaki lurus,kp=Kedua kaki rapat,kru=Angkat kaki sampai tegak lurus,kaa=Kepala tetap di lantai
bridge|Angkat pinggul telentang|KB|5-9|langit-langit;otot pantatmu kurang terlatih;pinggangmu menahan beban|pr2=Angkat pinggul sampai segaris dengan paha,lg4=Tekuk lutut dengan telapak kaki menapak,kaa=Kepala tetap di lantai,kp=Kedua kaki sejajar pinggul
backup|Back up|KB|5-9|lantai di depan;otot punggungmu kurang terlatih;pinggangmu menahan beban|ka=Kepala segaris dengan punggung,ut2=Angkat dada dari lantai,kp=Kedua kaki rapat
superman|Superman|KB|5-9|lantai di depan;otot punggungmu kurang terlatih;pinggangmu menahan beban|ka=Kepala segaris dengan punggung,ut2=Angkat dada dan lengan dari lantai,kp=Kedua kaki rapat
burpee|Burpee|KB|7-9|;jantungmu kurang terlatih;pinggangmu menahan beban|tv=Loncat dengan lengan di atas kepala,pr@.24-.46=Badan lurus saat posisi menumpu,pn@.24-.46=Pinggul segaris dengan bahu,mk@.78-.9=Mendarat dengan lutut lentur
mountainclimber|Mendaki gunung di lantai|KB|7-9|;perutmu kurang terlatih;pinggangmu menahan beban|pr=Kencangkan perut agar badan lurus,pn=Pinggul segaris dengan bahu,lu2=Tarik lutut sampai mendekati dada,ka=Kepala segaris dengan punggung
sideplank|Plank samping|KB|7-9|;pinggang sampingmu kurang terlatih;|lt4=Lengan atas lurus ke atas,kp3=Kedua kaki rapat bertumpuk,tl=Pandang lurus ke depan
dips|Dips di bangku|KB|7-9|;lengan belakangmu kurang terlatih;bahumu menahan beban|bk=Punggung tegak dekat bangku,lg=Kedua kaki lurus ke depan dan tumit menapak,dn3=Turun sampai siku sekitar 90 derajat,td=Pandang ke depan,rp3=Kaki di depan badan
pullup|Pull up|KB|8-9|;lengan dan punggungmu kurang terlatih;badanmu berayun|dn4=Naik sampai dagu melewati palang,kp=Kedua kaki rapat,kay=Badan tenang tanpa mengayun kaki,td=Pandang ke depan
gantungtekuk|Gantung siku tekuk|KB|6-9|;lenganmu kurang terlatih;badanmu berayun|dn4=Tahan dagu tetap di atas palang,kp=Kedua kaki rapat,kay=Badan tenang tanpa mengayun kaki,td=Pandang ke depan
dudukraih|Duduk dan raih|RG|5-9|ujung kakimu;paha belakangmu kurang teregang;|lg5=Kedua lutut lurus,ut3=Condongkan badan dari pinggul,sk=Kedua lengan lurus ke depan,kp=Kedua kaki rapat
dudukdinding|Duduk bersandar dinding|KB|5-9|;pahamu kurang terlatih;|dn=Paha sejajar lantai dengan lutut 90 derajat,bk=Punggung menempel di dinding,td=Pandang ke depan,jj=Seluruh telapak kaki menapak
stepup|Naik turun bangku|KB|5-9|bangku;jantungmu kurang terlatih;|bk=Badan tegak saat naik,td=Pandang ke depan setelah kaki menapak,ld=Ayun lengan bergantian,rb=Berat badan pindah ke kaki di atas bangku
loncattegak|Loncat tegak|KB|5-9|sasaran di atas;loncatanmu rendah;|ll@.02-.34=Tekuk lutut sebelum meloncat,tv=Tolak kuat sampai kedua kaki melayang,ld=Ayun lengan ke atas untuk meraih,mk@.6-.84=Mendarat dengan lutut mengeper,le=Kaki selebar bahu
lungesamping|Lunge samping|KB|6-9|;paha dalammu kurang terlatih;|dn=Turunkan pinggul ke satu sisi,bk=Dada terbuka dan punggung lurus,jj=Telapak kaki menapak penuh,td=Pandang ke depan
russiantwist|Putaran perut sambil duduk|KB|7-9|tanganmu;perut sampingmu kurang terlatih;pinggangmu menahan beban|pt=Putar badan bukan hanya lengan,bk=Punggung lurus condong ke belakang,krs=Kedua kaki terangkat dari lantai,td=Pandang mengikuti tangan
birddog|Merangkak angkat tangan dan kaki|RG|6-9|lantai di depan;punggungmu kurang terlatih;|kr=Angkat kaki sampai sejajar punggung,ka2=Kepala segaris dengan punggung,lr=Lengan terangkat lurus ke depan,mr=Pinggul kanan dan kiri sama tinggi
regangtrisep|Peregangan lengan belakang|RG|4-9|;lengan belakangmu kurang teregang;|bk=Badan tegak,td=Leher tegak dan pandang ke depan,mr=Berat badan di kedua kaki,lr=Siku mengarah ke atas
regangbahu|Peregangan bahu|RG|4-9|;bahumu kurang teregang;|bk=Badan tegak,td=Pandang ke depan,lr=Lengan yang ditarik setinggi bahu,la=Bahu tetap turun dan rileks,mr=Berat badan di kedua kaki
regangbetis|Peregangan betis|RG|4-9|;betismu kurang teregang;|jjb=Tumit kaki belakang menapak,rp=Kaki belakang jauh dari kaki depan,rb=Badan condong ke arah dinding,td=Pandang ke depan,lg3b=Kaki belakang lurus
kobra|Peregangan perut kobra|RG|5-9|;perutmu kurang teregang;|ut2=Angkat dada dengan lengan menopang,ka=Leher panjang dan rileks,kp=Kedua kaki rapat
sikapanak|Sikap anak|RG|4-9|lantai;punggungmu kurang teregang;|pg=Pinggul turun mendekati tumit,lr3=Kedua lengan menjulur di lantai,dk=Dahi mendekati lantai
lututdada|Menarik lutut ke dada|RG|4-9|;pantat dan pinggangmu kurang teregang;|lu3=Tarik lutut setinggi perut,bk=Badan tegak,td=Pandang satu titik di depan,rb=Badan tidak condong ke belakang
tolehleher|Menoleh meregangkan leher|RG|3-9|;lehermu kurang teregang;|bk=Badan tegak dan diam,td=Dagu sejajar lantai,dk=Dagu tidak terangkat,mr=Bahu kanan dan kiri sama tinggi
sikappohon|Sikap pohon|RG|5-9|;;|td=Pandang satu titik di depan,mr=Badan tegak di atas kaki tumpu,lt=Kedua telapak tangan bertemu di atas kepala,krp=Telapak kaki menempel di sisi dalam tungkai tumpu,bk=Punggung panjang dan tegak
kesatria|Sikap kesatria|RG|6-9|;pahamu kurang terlatih;|ll=Tekuk lutut depan sekitar 90 derajat,lt=Kedua lengan lurus setinggi bahu,bk=Badan tegak di atas pinggul,rp=Kaki dibuka lebar,td=Pandang ke arah tangan depan
bangau|Sikap bangau|RG|3-9|;;|lt=Rentangkan kedua lengan,bk=Badan tegak,krp=Angkat satu kaki dari lantai,mr=Badan tegak di atas kaki tumpu
jinjit|Berjinjit|RG|3-9|;betismu kurang terlatih;|jtx=Angkat tumit setinggi mungkin,lt=Angkat lengan untuk keseimbangan,bk=Badan tegak,td=Pandang ke depan,ll4=Kedua lutut lurus
tari|Gerak berirama bebas|SI|3-5|;;|ld=Gerakkan lengan mengikuti irama,bk=Badan tegak dan ringan,td=Kepala tegak dan tersenyum,ll=Lutut lentur mengikuti ketukan
langkahrapat|Langkah rapat|SI|4-9|;;|bk=Badan tegak,ll=Lutut lentur setiap ketukan,td=Pandang ke depan,ld=Tangan ikut bergerak mengikuti irama,le=Kaki kedua merapat ke kaki pertama
langkahsilang|Langkah silang|SI|5-9|;;|bk=Badan tegak,td=Pandang ke depan tanpa melihat kaki,lt=Buka lengan untuk keseimbangan,ksl=Satu kaki menyilang di belakang kaki lain
langkahwals|Langkah tiga|SI|6-9|;;|jwx=Berjinjit pada hitungan dua dan tiga,bk=Badan tegak,lt=Lengan terbuka anggun di samping,td=Pandang ke depan
kneelift|Angkat lutut berirama|SI|4-9|;;|lu=Angkat lutut setinggi pinggul,rb=Badan tegak,td=Pandang ke depan,ld=Siku mendekati lutut yang berlawanan
legcurl|Tekuk kaki ke belakang berirama|SI|4-9|;;|kr=Tarik tumit ke arah pantat,ld=Tekuk siku bersamaan dengan kaki,bk=Badan tegak,td=Pandang ke depan
jalanditempat|Jalan di tempat|SI|3-7|;;|lu=Angkat kaki dengan jelas,ld=Ayun lengan bergantian,bk=Badan tegak,ss=Lengan kanan maju bersama kaki kiri,td=Pandang ke depan
gelombanglengan|Gelombang lengan|SI|5-9|;;|ld=Lengan bergerak naik turun seperti ombak,bk=Badan tegak,sk=Lengan panjang dan lentur,td=Pandang ke depan
dribel|Menggiring bola basket di tempat|BK|3-9|;pantulan bola terlalu rendah;bola lepas ke samping|ll=Tekuk lutut dan rendahkan badan,rp=Kaki dibuka selebar bahu,bk=Punggung tetap lurus,rb=Badan condong sedikit ke depan
lariDribel|Menggiring bola basket sambil bergerak|BK|4-9|;;bola lepas ke samping|td=Angkat kepala melihat lapangan,rb=Badan condong ke arah gerak,bk=Punggung tidak membungkuk,mr=Badan seimbang di atas kaki
silang|Dribel silang|BK|7-9|;bola mudah direbut;bola lepas ke samping|td=Pandang lawan bukan bola,ll=Lutut ditekuk dan badan rendah,rp=Kaki dibuka lebar,bk=Punggung tetap lurus
operdada|Operan dada|BK|3-9|temanmu;bola lambat dan mudah dipotong;|sk@.16-.5=Luruskan kedua lengan saat melepas bola,ll=Lutut lentur saat mendorong,td=Pandang teman yang menerima,rb=Badan bergerak ke arah operan,lr=Bola dilepas setinggi dada
operpantul|Operan pantul|BK|4-9|temanmu;bola tidak sampai ke teman;|td=Pandang teman dan titik pantul,ll=Tekuk lutut saat mendorong,rp=Langkahkan satu kaki ke depan,rb=Condongkan badan ke arah pantulan,la=Dorong bola ke arah lantai
operatas|Operan atas kepala|BK|4-9|temanmu;bola melambung lemah;|lr=Bola dilepas dari atas kepala,td=Pandang teman yang menerima,rb2b=Badan tidak melenting berlebihan,sk@.16-.5=Luruskan lengan saat melepas bola,bk=Badan tegak
tangkap|Menangkap bola|BK|3-9|arah bola;bola terlepas dari tangan;|td=Mata mengikuti bola,ll=Lutut lentur saat menerima,lr=Tangan menyambut setinggi dada,rp=Kaki membuka untuk keseimbangan,rb=Badan bergerak menyambut bola
tembak|Menembak bola basket|BK|5-9|ring;bola tidak sampai ke ring;tembakan melenceng dari ring|td=Pandang ring sampai bola lepas,mr=Bahu menghadap ring,rb=Badan tegak lurus saat menembak,rp2=Kaki selebar bahu
lompattembak|Tembakan lompat|BK|8-9|ring;bola tidak sampai ke ring;tembakan melenceng dari ring|tv=Lompat lurus lalu lepaskan bola di puncak,td=Pandang ring sampai bola lepas,mr=Badan tegak lurus di udara,mk@.42-.6=Mendarat dengan lutut lentur
layup|Lay up|BK|7-9|papan pantul;kamu tidak mencapai ring;bola memantul keluar|td=Pandang papan pantul,tv=Tolak ke atas dengan satu kaki,lu=Angkat lutut sisi tangan penembak,bk=Badan tegak saat melayang
pivot|Pivot|BK|6-9|;;kakimu tergeser dan terkena pelanggaran|ll=Lutut ditekuk dan badan rendah,td=Pandang teman yang bebas,bk=Punggung tegak melindungi bola,rp=Kaki membuka untuk melindungi bola
jaga|Sikap bertahan|BK|4-9|;kamu terlambat bergeser;|rp=Kaki dibuka lebih lebar dari bahu,lt=Angkat dan buka kedua lengan,td=Pandang badan lawan,bk=Punggung tegak
boxout|Menutup lawan saat rebound|BK|8-9|bola;lawan mudah masuk ke bawah ring;|ll=Lutut ditekuk dan pinggul rendah,rp=Kaki dibuka lebar,lt=Buka lengan merasakan lawan,td=Pandang bola di ring
rebound|Rebound|BK|7-9|bola;bola lebih dulu diambil lawan;|tv=Lompat setinggi mungkin,ll@.02-.3=Tekuk lutut sebelum melompat,td=Mata mengikuti bola,mk@.58-.84=Mendarat dengan lutut lentur dan kaki lebar
tripelancam|Sikap siap serang|BK|7-9|;kamu lambat bergerak;|ll=Lutut ditekuk siap bergerak,td=Pandang ring dan lawan,rp=Kaki selebar bahu,lr=Bola aman di dekat pinggang dan dada,la=Bola dijaga di depan badan
tendang|Menendang bola kaki dalam|SB|3-9|;tendanganmu lemah;|rb=Badan condong di atas bola,lt=Buka lengan untuk keseimbangan,kr2=Ayun kaki dari pangkal paha,ll=Lutut kaki tumpu sedikit ditekuk,mr=Badan seimbang di atas kaki tumpu
tendangdalam|Mengontrol dan mengumpan kaki dalam|SB|5-9|;umpanmu lemah;|td=Pandang bola lalu temanmu,rb=Badan di atas bola,lt=Buka lengan untuk keseimbangan,ll=Lutut lentur saat menerima
tendangluar|Mengumpan kaki luar|SB|7-9|;umpanmu lemah;|dk=Pandang bola saat menyentuhnya,rb=Badan di atas bola,lt=Buka lengan untuk keseimbangan,ll=Lutut kaki tumpu lentur
lambung|Tendangan melambung|SB|7-9|;bola tidak naik;|dk=Pandang bola saat menendang,lt=Buka lengan untuk keseimbangan,kr2=Ayunkan kaki sampai tinggi setelah menendang,ll=Lutut kaki tumpu lentur,bk=Badan sedikit condong ke belakang
giringkaki|Menggiring bola dengan kaki|SB|3-9|lapangan dan lawan;;bola lepas terlalu jauh|td=Sesekali angkat kepala melihat lapangan,rb=Badan condong ke depan,ld=Ayun lengan menjaga keseimbangan,bk=Punggung tidak membungkuk
sundul|Menyundul bola|SB|7-9|;sundulanmu lemah;|tv=Lompat menjemput bola,td=Mata terbuka melihat bola,lt=Tekuk lengan untuk keseimbangan,tg=Badan melenting lalu maju
timang|Menimang bola dengan kaki|SB|5-9|;bola tidak naik;bola lepas ke samping|kr=Angkat kaki dengan ujung kaki mendatar,dk=Pandang bola,lt=Buka lengan untuk keseimbangan,rb=Badan sedikit condong ke depan,ll=Lutut kaki tumpu lentur
paha|Mengontrol bola dengan paha|SB|6-9|;bola memantul jauh;bola lepas ke samping|lu=Angkat paha sampai sejajar lantai,dk=Pandang bola,lt=Buka lengan untuk keseimbangan,rb=Badan tegak di belakang bola
kontroldada|Mengontrol bola dengan dada|SB|7-9|;bola memantul jauh;|ll=Tekuk lutut untuk meredam bola,lt=Buka kedua lengan ke samping,tgd=Condongkan dada ke belakang saat bola datang,dk=Pandang bola sampai ke dada
kontrolsol|Menghentikan bola dengan telapak kaki|FS|5-9|;;bola lolos di bawah kaki|kr=Angkat ujung kaki lalu injak bola pelan,rb=Badan di atas bola,lt=Buka lengan untuk keseimbangan,dk=Pandang bola,ll=Lutut kaki tumpu lentur
crossing|Umpan silang|SB|8-9|teman di depan gawang;umpanmu tidak sampai;|dk=Pandang bola saat menendang,lt=Buka lengan untuk keseimbangan,kr2=Ayun kaki penuh dari pangkal paha,ll=Lutut kaki tumpu lentur
kedalam|Lemparan ke dalam|SB|5-9|temanmu;lemparanmu pendek;|lr=Bola dilempar dari atas kepala dengan dua tangan,td=Pandang teman yang menerima,bk=Badan melenting lalu maju,tk=Kedua kaki tetap di tanah
kipertangkap|Penjaga gawang menangkap bola atas|SB|6-9|bola;bola terlepas;|td=Mata mengikuti bola,lr=Tangkap bola di depan atas kepala,ll@.0-.24=Lutut ditekuk siap bergerak,tv=Lompat menjemput bola,rp2=Kaki selebar bahu
kiperterbang|Penjaga gawang menepis ke samping|SB|8-9|bola;tepisanmu tidak sampai;|tv=Tolak kuat dengan satu kaki,td=Mata mengikuti bola
passbawah|Passing bawah|VO|4-9|;;|sk=Kunci siku sehingga lengan lurus,rp=Kaki dibuka selebar bahu,td=Mata mengikuti bola,la=Ayunan lengan berhenti setinggi bahu,rb=Badan condong ke depan
passatas|Passing atas|VO|5-9|;bola tidak naik;|ll=Tekuk lutut lalu dorong ke atas,td=Pandang bola lewat celah jari,lr=Sentuh bola di depan atas dahi,rp=Satu kaki sedikit di depan,rb=Badan di bawah bola
servis|Servis atas|VO|7-9|;;|td=Pandang bola yang dilambungkan,sa=Kaki kiri di depan untuk pemukul kanan,pt=Putar badan saat memukul,rb@.3-.6=Berat badan pindah ke depan,rp=Kaki depan dan belakang berjarak
servisbawah|Servis bawah|VO|5-9|;;|sa=Kaki kiri di depan untuk pemukul kanan,sk=Lengan pemukul lurus,td=Pandang bola saat memukul,ll=Lutut lentur lalu dorong,rp=Kaki depan dan belakang berjarak,bk=Badan condong sedikit tanpa membungkuk
smash|Smash bola voli|VO|8-9|;bola membentur net;|tv=Lompat setinggi mungkin,ll@.04-.3=Tekuk lutut sebelum melompat,mk@.6-.84=Mendarat dengan dua kaki dan lutut lentur,td=Pandang bola
blok|Membendung bola voli|VO|8-9|bola dan pemukul;tanganmu tidak melewati net;|tv=Lompat lurus ke atas,lr=Julurkan kedua lengan di atas net,ll@.08-.34=Tekuk lutut sebelum melompat,td=Pandang bola dan pemukul,sk@.38-.56=Kedua lengan lurus di atas net
sepaksila|Sepak sila|TK|6-9|;;|kr=Angkat kaki dalam setinggi lutut,dk=Pandang bola,lt=Buka lengan untuk keseimbangan,ll=Lutut kaki tumpu sedikit ditekuk,rb=Badan sedikit membungkuk ke arah bola
sepakkuda|Sepak punggung kaki|TK|7-9|;;|kr=Ayun kaki sampai bertemu bola,dk=Pandang bola,lt=Buka lengan untuk keseimbangan,lg3=Kaki lurus saat menyentuh bola
sepakmula|Sepak mula|TK|8-9|;bola tidak melewati net;|kr=Ayun kaki sampai setinggi bahu,lt=Lengan membuka untuk keseimbangan,lg3@.32-.56=Kaki lurus saat menyentuh bola,td=Pandang bola yang dilambungkan
tembaktangan|Tembakan lompat bola tangan|BT|7-9|;;|tv=Lompat ke depan sebelum melempar,pt=Putar badan saat melempar,td=Pandang gawang,mk@.34-.58=Mendarat dengan lutut lentur
lempar|Melempar bola lambung|KS|3-9|temanmu;;|sa=Kaki kiri di depan untuk tangan kanan,rp=Langkahkan kaki ke arah lemparan,pt=Putar badan sebelum melempar,td=Pandang sasaran,ll=Lutut lentur saat melangkah
lemparbawah|Melempar bola dari bawah|KS|3-9|temanmu;;|rp=Langkahkan satu kaki ke depan,sk=Lengan lurus saat mengayun,td=Pandang sasaran,ll=Lutut ditekuk saat mengayun,bk=Badan condong sedikit tanpa membungkuk
gelinding|Menggelindingkan bola|KS|3-6|temanmu;;|ll=Tekuk lutut dan rendahkan badan,rp=Langkahkan satu kaki ke depan,td2=Pandang sasaran,tg=Badan condong mendekati lantai
pitching|Lemparan pitcher softball|KS|7-9|penangkap;;|sk=Lengan lurus saat memutar,rp@.2-.7=Langkahkan kaki kiri ke depan,td=Pandang sarung tangan penangkap,ll=Lutut lentur saat melangkah,sa@.24-.74=Kaki kiri yang melangkah
tangkaprendah|Menangkap bola menyusur tanah|KS|4-9|;bola lolos di antara kaki;|ll=Tekuk lutut dan turunkan pinggul,rp=Kaki dibuka lebar,lr2=Tangan turun sampai dekat tanah,dk=Mata mengikuti bola sampai ke tangan
tangkaplambung|Menangkap bola lambung|KS|4-9|;bola terlepas;|td=Mata mengikuti bola di atas,lr=Tangkap bola di depan atas dahi,ll=Lutut lentur saat menerima,rp=Satu kaki sedikit di depan,sk=Siku ditekuk untuk meredam
kasti|Memukul bola kasti|KS|4-9|;;|pt=Putar pinggang saat memukul,rp=Kaki dibuka selebar bahu,td=Mata mengikuti bola,ll=Lutut sedikit ditekuk,bk=Badan tegak menyamping
raket|Pukulan lob|BU|5-9|;;|rp=Kaki kanan di belakang saat awalan,pt=Putar badan sebelum memukul,td=Pandang kok,lr=Pukul kok di titik tertinggi,ll=Lutut lentur
netting|Pukulan net|BU|7-9|;;|rp=Langkahkan kaki kanan ke depan net,ll=Lutut depan ditekuk,sk=Lengan dijulurkan ke arah kok,bk=Badan tegak tidak jatuh ke net,td=Pandang kok
smashraket|Smash bulu tangkis|BU|8-9|;smesmu lemah;|tv=Lompat sebelum memukul,ll@.02-.26=Tekuk lutut sebelum melompat,td=Pandang kok,pt=Putar badan saat memukul,lr=Pukul di titik tertinggi
grip|Memegang raket|BU|4-9|raketmu;;|bk=Badan tegak rileks,la=Raket di depan badan setinggi dada,lb=Siku dekat badan
siapraket|Sikap siap bulu tangkis|BU|4-9|lawan dan kok;kamu terlambat mengejar kok;|ll=Lutut ditekuk siap bergerak,lr=Raket di depan dada,td=Pandang lawan,tg=Badan condong sedikit ke depan
servispendek|Servis pendek backhand|BU|6-9|;;|la=Kok dipukul di bawah pinggang,rp=Kaki kanan di depan,bk=Badan tegak,td=Pandang kok dan net,rb=Berat badan di kaki depan
lobbawah|Pukulan bawah|BU|6-9|;;|rp@.12-.62=Langkahkan kaki kanan ke depan,ll=Tekuk lutut mendekati kok,td=Pandang kok,pt=Putar bahu saat mengayun,sk=Lengan lurus saat memukul,bk=Punggung tidak membungkuk
backhandraket|Pukulan backhand|BU|7-9|;;|pt=Putar bahu membelakangi net,lr=Pukul kok di titik tertinggi,td=Pandang kok,rp@.1-.7=Langkahkan kaki kanan,ll=Lutut lentur,bk=Badan tegak
drive|Forehand drive tenis meja|TM|5-9|;;|ll=Lutut ditekuk dan badan rendah,rp=Kaki dibuka selebar bahu,pt=Putar pinggang saat memukul,td=Mata mengikuti bola,rb=Badan condong ke arah meja
servismeja|Servis tenis meja|TM|5-9|;;|ll=Lutut ditekuk,rp=Kaki dibuka selebar bahu,td=Pandang bola yang dilambungkan,tg=Badan condong ke arah meja,bk=Punggung tidak membungkuk
backhandmeja|Backhand tenis meja|TM|5-9|;;|ll=Lutut ditekuk,la=Bet setinggi perut sebelum memukul,td=Mata mengikuti bola,tg=Badan condong ke arah meja,lb=Siku dekat dengan badan
forehandtenis|Forehand tenis lapangan|TN|7-9|;;|pt=Putar bahu saat mengayun ke belakang,ll=Lutut ditekuk,rp=Kaki kiri di depan saat memukul,td=Mata mengikuti bola,lr=Pukul bola setinggi pinggang,bk=Badan tegak
backhandtenis|Backhand dua tangan|TN|8-9|;;|pt=Putar bahu saat mengayun ke belakang,ll=Lutut ditekuk,rp=Kaki kanan di depan saat memukul,td=Mata mengikuti bola,lr=Pukul bola setinggi pinggang,bk=Badan tegak
servistenis|Servis tenis lapangan|TN|8-9|;;|sa=Kaki kiri di depan,pt=Putar badan saat memukul,rp=Kaki depan dan belakang berjarak,td=Pandang bola yang dilambungkan,rb@.3-.6=Berat badan pindah ke depan
dribelhoki|Menggiring bola hoki|HK|7-9|;;bola lepas dari stik|ll=Lutut ditekuk dan pinggul rendah,tg=Badan condong di atas bola,dk=Pandang bola lalu lapangan,rp=Kaki dibuka selebar bahu,la=Kedua tangan rendah dan terpisah di stik
pukulhoki|Memukul bola hoki|HK|7-9|;;|pt=Putar bahu saat mengayun,rp=Kaki dibuka selebar bahu,dk=Pandang bola saat memukul,ll=Lutut lentur,tg=Badan condong di atas bola
woodball|Pukulan woodball|HK|7-9|;;|pt=Putar bahu seperti bandul,rp=Kaki dibuka selebar bahu,dk=Pandang bola sampai terpukul,ll=Lutut lentur,tg=Badan condong dari pinggul
golfsiap|Sikap siap golf|GF|7-9|;;|rp=Kaki dibuka selebar bahu,ll=Lutut sedikit ditekuk,tg=Badan condong dari pinggul,dk=Pandang bola setelah melihat sasaran,la=Kedua tangan menggantung rendah di depan paha
golfputt|Putting golf|GF|7-9|;bola berhenti sebelum lubang;|dk=Mata tepat di atas bola,tg=Badan condong di atas bola,ll=Lutut sedikit ditekuk,mr=Badan tenang dan hanya bahu yang mengayun,rp=Kaki dibuka selebar pinggul
golfchip|Chipping golf|GF|7-9|;bola tidak sampai ke lubang;|pt=Bahu ikut berputar saat mengayun pendek,dk=Pandang bola sampai terpukul,ll=Lutut lentur,tg=Badan condong dari pinggul,rp=Kaki dibuka selebar pinggul
golfayun|Ayunan penuh golf|GF|8-9|;bola tidak terbang jauh;|pt=Putar bahu ke belakang lalu ke arah sasaran,dk@.0-.52=Pandang bola sampai terpukul,rp=Kaki dibuka selebar bahu,ll=Lutut lentur,tg@.0-.52=Badan condong dari pinggul,jtx=Tumit kaki kanan terangkat di akhir ayunan
bowling|Bola gelinding ke botol|SR|4-9|;bola berhenti sebelum botol;|ll=Tekuk lutut saat melepas bola,rp=Langkahkan kaki kiri ke depan,td2=Pandang botol,tg=Badan condong mendekati lantai
panahan|Memanah|SR|7-9|;anak panah jatuh sebelum sasaran;|lr=Lengan busur lurus setinggi bahu,bk=Badan tegak menyamping sasaran,rp=Kaki dibuka selebar bahu,td=Pandang sasaran,mr=Berat badan sama di kedua kaki,la=Tangan penarik berhenti di dagu
petanque|Lemparan petanque|SR|6-9|;;|ll=Lutut ditekuk dan badan rendah,sk=Lengan lurus seperti bandul,td=Pandang sasaran,jj=Kedua kaki menapak dalam lingkaran,bk=Punggung tidak membungkuk berlebihan
hormat|Sikap hormat silat|PS|3-9|lawan;hormatmu tampak asal;|bk=Badan tegak,le=Kedua kaki rapat,td=Pandang lawan dengan sopan,lr=Telapak tangan rapat di depan dada,mr=Berat badan di kedua kaki
siap|Sikap siap|PS|3-9|;;|bk=Badan tegak,td=Pandang ke depan,lr=Kepalan di samping pinggang,mr=Berat badan di kedua kaki,le=Kedua kaki selebar bahu
kuda|Kuda-kuda depan|PS|3-9|;;|ll=Tekuk lutut depan,bk=Badan tegak,rb=Berat badan di kaki depan,jj=Kedua telapak kaki menapak,td=Pandang lawan,mr=Pinggul dan bahu sejajar
kudabelakang|Kuda-kuda belakang|PS|4-9|;;|ll=Tekuk lutut kaki belakang,rp=Jarak kedua kaki cukup lebar,bk=Badan tegak,td=Pandang lawan,jj=Telapak kaki menapak
kudatengah|Kuda-kuda tengah|PS|3-9|;;|ll=Tekuk kedua lutut sama dalam,rp=Buka kaki lebih lebar dari bahu,bk=Badan tegak,mr=Berat badan di tengah,td=Pandang lawan,jj=Telapak kaki menapak
kudasamping|Kuda-kuda samping|PS|5-9|;;|ll=Tekuk lutut kaki tumpuan,rp=Buka kaki lebar ke samping,bk=Badan tegak,td=Pandang ke arah kaki yang ditekuk,jj=Telapak kaki menapak
kudasilang|Kuda-kuda silang|PS|6-9|;;|ll=Tekuk kedua lutut,bk=Badan tegak,td=Pandang lawan,rp4=Kaki belakang menyilang,mr=Berat badan di kaki depan
langkahsilat|Pola langkah silat|PS|4-9|;;|ll=Lutut tetap ditekuk saat melangkah,jt=Kedua tangan tetap menjaga dada,td=Pandang lawan,rp=Langkah cukup lebar,bk=Badan tegak
pasang|Sikap pasang|PS|3-9|;;|ll=Tekuk lutut dalam kuda-kuda,jt=Tangan depan terulur menjaga jarak,rp=Kaki dibuka dalam kuda-kuda,td=Pandang lawan,bk=Badan tegak,rb=Badan tidak condong ke belakang
pukul|Pukulan depan|PS|3-9|;pukulanmu lemah;|sk@.36-.72=Luruskan lengan saat pukulan sampai,rp=Kuda-kuda tetap lebar,td=Pandang sasaran,ll=Lutut tetap ditekuk,la=Pukulan setinggi dada
pukulsamping|Pukulan samping|PS|5-9|;pukulanmu lemah;|pt=Putar pinggang mengikuti pukulan,ll=Lutut tetap ditekuk,td=Pandang sasaran,rp=Kuda-kuda tetap lebar,la=Pukulan setinggi dada
pukulbandul|Pukulan bandul|PS|6-9|;pukulanmu lemah;|ll=Tekuk lutut lalu dorong ke atas,td=Pandang sasaran,jt=Tangan lain menjaga wajah,rp=Kuda-kuda tetap lebar
sikuan|Serangan siku|PS|8-9|;seranganmu lemah;|sl=Siku ditekuk rapat saat menyerang,pt=Putar pinggang saat menyerang,ll=Lutut tetap ditekuk,jt=Tangan lain menjaga wajah,td=Pandang sasaran
lututan|Serangan lutut|PS|8-9|;seranganmu lemah;|lu@.28-.66=Angkat lutut setinggi pinggul lebih,td=Pandang sasaran,lt=Kedua tangan menarik ke bawah dan menjaga,bk=Badan sedikit ke belakang untuk seimbang
tebasan|Tebasan tangan|PS|7-9|;tebasanmu lemah;|pt=Putar pinggang saat menebas,ll=Lutut tetap ditekuk,jt=Tangan lain menjaga dada,rp=Kuda-kuda tetap lebar,td=Pandang sasaran
tendangdepan|Tendangan depan|PS|4-9|;tendanganmu lemah;|lu2k@.14-.7=Angkat lutut dulu lalu luruskan kaki,td=Pandang sasaran,lg3@.34-.58=Kaki lurus saat tendangan sampai,rb2c=Badan tidak jatuh ke belakang,jj4=Kaki tumpu menapak penuh
tendangt|Tendangan T|PS|6-9|;tendanganmu lemah;|kr=Kaki terangkat setinggi pinggul lebih,td=Pandang sasaran di samping,lt=Tangan tetap menjaga dada,lg7@.32-.6=Kaki lurus menyamping saat sampai
tendangsabit|Tendangan sabit|PS|6-9|;tendanganmu lemah;|kr=Kaki berayun setinggi perut sampai dada,pt=Putar pinggul mengikuti kaki,lt=Tangan tetap menjaga dada,td=Pandang sasaran,lg3@.32-.52=Kaki hampir lurus saat mengenai sasaran
tendangbelakang|Tendangan belakang|BD|8-9|sasaran lewat bahu;tendanganmu lemah;|kr@.3-.64=Kaki lurus ke belakang setinggi pinggul,lt=Tangan tetap menjaga dada,lg3@.34-.62=Kaki lurus saat tendangan sampai,tg=Condongkan badan ke depan sebagai pengimbang
tendangcangkul|Tendangan cangkul|BD|8-9|;tendanganmu lemah;|kr=Angkat kaki lurus setinggi dada lebih,td=Pandang sasaran,lt=Tangan tetap menjaga dada,lg3@.3-.6=Kaki lurus saat diangkat dan diturunkan
sapuan|Sapuan bawah|PS|8-9|;sapuanmu lemah;|ll=Rendahkan badan dengan lutut ditekuk,jt=Tangan tetap menjaga dada,td=Pandang kaki dan dada lawan
tangkisatas|Tangkisan atas|PS|4-9|;tangkisanmu tertembus;|lr=Lengan bawah melewati atas dahi,ll=Lutut tetap ditekuk,td=Pandang serangan lawan,rp=Kuda-kuda tetap lebar,rb=Badan tidak condong ke belakang
tangkisbawah|Tangkisan bawah|PS|4-9|;tangkisanmu tertembus;|la=Lengan turun menutup perut,ll=Lutut tetap ditekuk,td=Pandang serangan lawan,rp=Kuda-kuda tetap lebar,bk=Badan tegak
tangkisdalam|Tangkisan dalam|PS|5-9|;tangkisanmu tertembus;|ll=Lutut tetap ditekuk,td=Pandang serangan lawan,rp=Kuda-kuda tetap lebar,bk=Badan tegak,lr=Lengan menutup setinggi dada
tangkisluar|Tangkisan luar|PS|5-9|;tangkisanmu tertembus;|ll=Lutut tetap ditekuk,td=Pandang serangan lawan,rp=Kuda-kuda tetap lebar,bk=Badan tegak,lr=Lengan menutup setinggi dada
elakbelakang|Elakan belakang|PS|5-9|;kamu masih terkena serangan;|tg=Condongkan badan ke belakang menjauhi serangan,ll=Lutut lentur saat mengelak,lt=Tangan tetap menjaga dada,rp=Kaki tetap dalam kuda-kuda,td=Pandang serangan lawan
elakbawah|Elakan bawah|PS|5-9|;kamu masih terkena serangan;|ll=Tekuk lutut sampai badan rendah,lt=Tangan tetap menjaga wajah,td2=Pandang lawan,rp=Kaki dibuka supaya seimbang
elaksamping|Elakan samping|PS|5-9|;kamu masih terkena serangan;|gs=Geser badan ke samping,ll=Lutut ditekuk saat bergeser,lt=Tangan tetap menjaga dada,td=Pandang serangan lawan,rp=Kaki dibuka supaya seimbang
kombinasi|Rangkaian tangkis pukul tendang|PS|7-9|;rangkaianmu lemah;|ll@.0-.48=Lutut tetap ditekuk,td=Pandang lawan,lt=Tangan bekerja sesuai urutan,rp@.0-.48=Kuda-kuda tetap lebar
jab|Pukulan lurus tangan depan|BD|6-9|;pukulanmu lemah;|jt2=Tangan belakang menjaga dagu,sk@.22-.56=Luruskan lengan saat pukulan sampai,ll=Lutut lentur,td=Pandang sasaran,rp=Kaki depan dan belakang berjarak,la=Pukulan setinggi dagu
jatuhbelakang|Jatuhan belakang|BD|8-9|ikat pinggangmu;;kepalamu bisa membentur matras|dgj=Tarik dagu ke dada,kp=Kedua kaki terangkat rapat,ld=Tepuk matras dengan kedua lengan,ll@.05-.28=Jongkok dulu sebelum jatuh
hormatkarate|Hormat membungkuk|BD|4-9|lawan;hormatmu tampak asal;|ut3b=Bungkukkan badan dari pinggang sekitar 30 derajat,ll3b=Kedua lutut lurus,le=Kedua tumit rapat,lb=Kedua tangan di samping paha
meluncur|Meluncur|RN|3-9|dasar kolam;;|tn=Pinggul dan kaki dekat permukaan air,ka=Kepala di antara kedua lengan,kd=Gerakkan kaki naik turun
apung|Mengapung telentang|RN|3-9|langit;badanmu tenggelam;|tn=Pinggul naik dekat permukaan,kaa=Kepala rileks dengan telinga di air,lb0=Buka lengan ke samping,lg=Kedua kaki lurus dan rileks
gelembung|Latihan napas gelembung|RN|3-6|;napasmu tersengal;|ll=Tekuk lutut sampai wajah masuk air
jalanair|Berjalan di air|RN|3-5|;;|td=Pandang ke depan,rb=Badan condong sedikit ke depan,lt=Tangan membantu mendayung,bk=Badan tegak
gayabebas|Gaya bebas|RN|4-9|dasar kolam;;|tn=Badan mendatar dekat permukaan,ka=Menoleh ke samping untuk bernapas,kd=Kaki naik turun bergantian terus,tb=Lengan menarik bergantian tanpa berhenti,klb=Tendang dari pangkal paha
gayapunggung|Gaya punggung|RN|7-9|langit;;|tn=Pinggul dekat permukaan air,kaa=Kepala tenang memandang ke atas,kd=Kaki naik turun bergantian terus,tb=Lengan berputar bergantian tanpa berhenti,klb=Tendang dari pangkal paha
gayadada|Gaya dada|RN|6-9|dasar kolam;;|tn=Badan kembali lurus saat meluncur,kd=Tarik tumit lalu tendang melingkar,tb=Lengan membuka lalu menarik ke dada,ka=Kepala masuk air saat meluncur
injakair|Injak air|RN|5-9|sekelilingmu;badanmu tenggelam;|kd=Kaki terus mengayuh bergantian,rb=Badan tegak rileks,dk=Dagu di atas permukaan air,lt=Tangan mengayun di permukaan air
gayakupu|Gaya kupu-kupu|RN|8-9|dasar kolam;;|tn=Pinggul dekat permukaan air,kd=Kedua kaki mencambuk bersamaan,tb=Kedua lengan menarik dan mengayun bersamaan,ka=Kepala turun lagi sebelum lengan masuk air
lumba|Tendangan lumba-lumba|RN|7-9|dasar kolam;;|kd=Gerakan dimulai dari pinggul lalu kaki,ka=Kepala di antara kedua lengan,tn=Badan mendatar dekat permukaan
kakibebas|Latihan kaki dengan papan|RN|3-9|;;|kd=Kaki naik turun bergantian terus,tn=Pinggul dekat permukaan air,klb=Tendang dari pangkal paha
kakipunggung|Latihan kaki gaya punggung|RN|4-9|langit;;|kd=Kaki naik turun bergantian terus,tn=Pinggul naik dekat permukaan,klb=Tendang dari pangkal paha,kaa=Kepala rileks dengan telinga di air
kakidada|Latihan kaki gaya dada|RN|5-9|;;|kd=Tarik tumit lalu tendang melingkar,tn=Pinggul dekat permukaan air
apungububur|Mengapung ubur-ubur|RN|3-6|lututmu;badanmu tidak mengapung;|kaj=Dagu ditarik ke dada,lgj=Tekuk kedua lutut ke dada,lt=Peluk kedua kaki
startrenang|Sikap start renang|RN|7-9|air di depan;tolakanmu lemah;|dk2=Kepala menunduk di antara lengan,ll5=Lutut ditekuk siap menolak,rp=Satu kaki di depan dan satu di belakang,rb3=Pinggul tinggi dan badan condong ke air
tarik|Tarik tambang|PT|4-9|;tarikanmu lemah;|rbt=Condongkan badan ke belakang,ll=Lutut ditekuk menahan tarikan,rp=Kaki dibuka kuat menapak,td=Pandang lawan
merangkak|Merangkak|PT|3-5|;;|ka2=Angkat kepala melihat ke depan,kd=Lutut dan tangan bergerak bergantian,pg2=Punggung mendatar
titian|Meniti garis atau balok|RG|3-6|ujung balok;;|lt=Rentangkan kedua lengan,td=Pandang ujung balok,bk=Badan tegak,mr=Berat badan di tengah balok
jalantegap|Jalan tegap|SH|3-9|;langkahmu tidak kompak;|bk=Dada tegap,td=Pandang lurus ke depan,ld=Ayun lengan lurus dan mantap,ss=Tangan kanan maju bersama kaki kiri,lu=Angkat kaki dengan mantap
balapkarung|Balap karung|PT|3-9|garis finis;lompatanmu pendek;|tv=Loncat dengan kedua kaki,ll=Lutut lentur saat mendarat,td=Pandang garis finis,rb=Badan condong sedikit ke depan,lr=Pegang bibir karung setinggi pinggang
egrang|Egrang|PT|5-9|;;|td=Pandang ke depan bukan ke kaki,rb=Badan condong sedikit ke depan,mr=Berat badan di tengah kedua bambu,kd=Angkat bambu bersama kaki bergantian,bk=Badan tegak
bakiak|Bakiak|PT|4-9|teman di depan;langkah tim tidak kompak;|kd=Angkat kaki bersamaan sesuai aba-aba,td=Pandang teman di depan,rb=Badan condong sedikit ke depan,lt=Pegang bahu teman di depan,ll=Lutut lentur saat melangkah
lompatkaret|Lompat karet|PT|3-9|karet;lompatanmu rendah;|tv=Tolak dengan kedua kaki,ll@.05-.3=Tekuk lutut sebelum melompat,mk@.62-.86=Mendarat dengan lutut mengeper,ld=Ayun lengan membantu lompatan,td=Pandang karet lalu ke depan
gasing|Melempar gasing|PT|4-9|tempat gasing jatuh;gasing tidak berputar lama;gasing jatuh miring|tg@.2-.5=Condongkan badan saat melempar,rp=Satu kaki di depan,td=Pandang tempat gasing jatuh,ll=Lutut lentur saat melempar
kelereng|Menyentil kelereng|PT|3-7|kelereng sasaran;sentilanmu lemah;kelereng meleset|dk=Pandang kelereng sasaran,rp=Satu lutut di depan supaya seimbang,la=Tangan bertumpu dekat tanah,ll=Jongkok rendah dekat tanah
layang|Menarik ulur layang-layang|PT|3-9|layang-layang;layang-layang turun;layang-layang menukik|td=Pandang layang-layang,ld=Tarik dan ulur tali bergantian,rp=Satu kaki sedikit di depan,bk=Badan tegak
hadang|Menjaga garis gobak sodor|PT|3-9|gerak lawan;lawan mudah lolos;|lt=Rentangkan lengan menutup jalan,ll=Lutut ditekuk siap bergeser,td=Pandang badan lawan,rp=Kaki dibuka selebar bahu,bk=Badan tegak
patillele|Memukul patil lele|PT|4-9|kayu kecil;kayu tidak terlempar jauh;|pt=Putar badan saat memukul,rp=Kaki dibuka selebar bahu,td=Mata mengikuti kayu kecil,ll=Lutut lentur
sepaturoda|Meluncur dengan sepatu roda|SH|5-9|;lajumu berkurang;kamu mudah jatuh|ll=Lutut ditekuk dan pinggul rendah,tg=Badan condong ke depan,ld=Ayun lengan berlawanan dengan kaki,kd=Dorong kaki ke samping bergantian,rb=Berat badan di depan,td=Pandang jauh ke depan
duduk|Duduk kaki lurus|SH|3-4|;;|bk=Punggung tegak,td=Pandang ke depan,lg5=Kedua kaki lurus,kp=Kedua kaki rapat
nadi|Meraba denyut nadi|SH|4-9|jam atau pewaktu;hitunganmu keliru;|bk=Badan tegak dan tenang,ld=Dua jari menempel di pergelangan
cuci|Mencuci tangan|SH|3-6|tanganmu;kuman masih tertinggal;|bk=Berdiri tegak dekat keran,lr=Kedua tangan di bawah air mengalir
minum|Minum air putih|SH|3-6|;;|rb=Badan tegak saat minum,bk=Duduk atau berdiri tegak,mr=Badan tenang saat minum
lihat|Menengok sebelum menyeberang|SH|3-5|kendaraan dari kedua arah;;|td=Angkat kepala melihat jalan,bk=Berdiri tegak di tepi jalan
telepon|Menelepon bantuan|SH|4-9|;;|bk=Berdiri tegak dan bicara jelas,td=Kepala tegak supaya suara jelas
rawat|Menolong teman cedera|SH|6-9|bagian yang cedera;;pinggangmu sakit|ll=Berlutut dekat teman yang cedera,bk=Punggung tidak membungkuk berlebihan
elevasi|Meninggikan tungkai cedera|SH|7-9|;bengkaknya tidak cepat turun;|krd=Tungkai diganjal lebih tinggi dari badan
peluit|Wasit meniup peluit|SH|5-9|pemain;aba-abamu tidak terdengar;|bk=Berdiri tegap,td=Pandang pemain
operbola|Lemparan pundak bola tangan|BT|5-9|temanmu;;|sa=Kaki kiri di depan untuk tangan kanan,rp=Langkahkan kaki ke arah teman,pt=Putar badan sebelum melempar,td=Pandang teman yang menerima
`;
/* akibat yang khusus untuk gerakan tertentu: "gerakan:kode kode=akibat" */
W.PUSTAKA_ALASAN = `loncat:ll=loncatanmu pendek
loncat:le=pendaratanmu tidak seimbang
estafetberi:lr=temanmu sulit meraih tongkat
plank pushup:kp=perutmu kurang terlatih
backup superman:kp=otot punggungmu kurang terlatih
situp:kp=perutmu kurang terlatih
bridge:kp=otot pantatmu kurang terlatih
sentuhgaris:lt=tanganmu tidak menyentuh garis
squat:lt=badanmu mudah jatuh ke belakang
sideplank:lt kp=badanmu mudah goyah
jaga:rp lt=lawan mudah melewatimu
boxout:ll rp lt=lawan mudah merebut tempatmu
rebound blok smash smashraket:ll=loncatanmu rendah
blok:lr=bola lolos melewati tanganmu
tripelancam:ll rp=kamu lambat bergerak
tripelancam:lr la=bola mudah direbut lawan
tangkap kipertangkap tangkaprendah tangkaplambung:ll rp lr rb lr2=bola mudah terlepas
kontroldada:ll lt tgd=bola memantul jauh
giringkaki:ld=badanmu mudah goyah
servis servisbawah:sa rb rp ll=arah servismu meleset
siapraket:ll lr tg=kamu lambat mengejar kok
hormat:lr=hormatmu tampak asal
siap:lr=kamu tidak siap bertahan
pukul pukulsamping jab:la=pukulanmu meleset dari sasaran
tangkisatas:lr=serangan mengenai kepalamu
tangkisbawah:la=serangan mengenai perutmu
tangkisdalam tangkisluar:lr=serangan lolos ke badanmu
elakbelakang elakbawah elaksamping kombinasi lututan tendangt tendangsabit tendangbelakang tendangcangkul:lt=badanmu tidak terlindungi
elakbelakang:tg=kamu masih terkena serangan
tendangbelakang:tg=kakimu sulit terangkat
jatuhbelakang:ld=tanganmu tidak meredam jatuhmu
jatuhbelakang:kp=badanmu berguling miring
jatuhbelakang:ll=jatuhmu lebih keras
gelembung:ll=wajahmu tidak masuk ke air
jalanair:td=kamu tidak melihat arah di depan
jalanair:rb lt=badanmu mudah goyah di air
apung:lb0=badanmu mudah goyah di air
injakair:rb lt=kepalamu sulit tetap di atas air
apungububur:lt=badanmu berputar di air
startrenang:rp=badanmu goyah di atas balok
startrenang:rb2=tolakanmu mengarah ke atas
jalantegap:ss=langkahmu tidak kompak
hadang:lt=lawan mudah melewatimu
hadang:ll rp=kamu lambat mengejar lawan
duduk:lg5=paha belakangmu tidak teregang
duduk:kp=dudukmu tidak rapi
cuci:lr=tanganmu tidak terkena air
rawat:ll=kamu sulit menjangkau yang terluka
rentang regangbahu:lr la=bahumu kurang teregang
regangtrisep:lr=lengan belakangmu kurang teregang
bungkuk:lr2=paha belakangmu kurang teregang
sikapanak:lr=punggungmu kurang teregang
sikappohon bangau:krp=keseimbanganmu tidak terlatih
birddog:lr=punggungmu kurang terlatih`;
W.PUSTAKA_ADEGAN = { operbola: { g: "lempar", b: "voli", d: "gor" }, bungkukluncur: { g: "bungkukluncur" }, kedalam: { g: "kedalam", d: "stadion" }, tekuklengan: { g: "tekuklengan" }, titian: { g: "titian" } };
})(typeof window !== "undefined" ? window : globalThis);
