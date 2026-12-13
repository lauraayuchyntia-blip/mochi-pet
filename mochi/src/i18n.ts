import { T0, D0 } from "./legacy";
export const LANGS = ["Indonesia", "English", "Español", "Français", "Português"];
// Format: "id¦en¦es¦fr¦pt". Varian dialog dipisah "|". {p}=nama pet, {0}/{n}=argumen.
const raw: Record<string, string> = {
  play: "Main¦Play¦Jugar¦Jouer¦Jogar", menu: "Menu¦Menu¦Menú¦Menu¦Menu", ach: "Pencapaian¦Achievements¦Logros¦Succès¦Conquistas",
  coll: "Koleksi¦Collection¦Colección¦Collection¦Coleção", stats: "Statistik¦Stats¦Estadísticas¦Stats¦Estatísticas", diary: "Diari¦Diary¦Diario¦Journal¦Diário",
  calendar: "Hadiah Harian¦Daily Gift¦Regalo Diario¦Cadeau du Jour¦Presente Diário", work: "Kerja¦Work¦Trabajo¦Travail¦Trabalho",
  bank: "Celengan¦Piggy Bank¦Hucha¦Tirelire¦Cofrinho", photo: "Foto¦Photo¦Foto¦Photo¦Foto", wheel: "Roda Hadiah¦Prize Wheel¦Ruleta¦Roue¦Roleta",
  egg: "Telur¦Egg¦Huevo¦Œuf¦Ovo", t_food: "Makanan¦Food¦Comida¦Repas¦Comida", t_toy: "Mainan¦Toys¦Juguetes¦Jouets¦Brinquedos", t_wear: "Pakaian¦Wear¦Ropa¦Habits¦Roupas",
  t_deco: "Dekor¦Decor¦Deco¦Déco¦Decor", t_wall: "Latar¦Scenes¦Fondos¦Décors¦Cenas",
  m_happy: "Senang¦Happy¦Feliz¦Content¦Feliz", m_normal: "Biasa¦Okay¦Normal¦Normal¦Normal", m_bored: "Bosan¦Bored¦Aburrido¦Ennuyé¦Entediado", m_angry: "Marah¦Angry¦Enfadado¦Fâché¦Bravo",
  m_excited: "Semangat¦Excited¦Emocionado¦Excité¦Animado", m_sick: "Sakit¦Sick¦Enfermo¦Malade¦Doente", m_sleepy: "Tidur¦Asleep¦Dormido¦Endormi¦Dormindo", m_sad: "Lapar¦Hungry¦Hambre¦Faim¦Fome",
  m_dirty: "Kotor¦Dirty¦Sucio¦Sale¦Sujo", m_tired: "Capek¦Tired¦Cansado¦Fatigué¦Cansado",
  buy: "Beli¦Buy¦Comprar¦Acheter¦Comprar", use: "Pakai¦Use¦Usar¦Utiliser¦Usar", remove: "Lepas¦Remove¦Quitar¦Retirer¦Remover", owned: "Dimiliki¦Owned¦Tienes¦Possédé¦Tem", ret: "Kembali¦Back¦Volver¦Retour¦Voltar",
  msg_tired: "{p} terlalu capek¦{p} is too tired¦{p} está muy cansado¦{p} est trop fatigué¦{p} está muito cansado", msg_sick: "{p} sedang sakit¦{p} is sick¦{p} está enfermo¦{p} est malade¦{p} está doente",
  msg_healthy: "{p} sehat!¦{p} is healthy!¦¡{p} está sano!¦{p} est en forme !¦{p} está saudável!", msg_nomed: "Tidak punya obat¦No medicine¦Sin medicina¦Pas de médicament¦Sem remédio",
  msg_work: "{p} sedang bekerja¦{p} is at work¦{p} está trabajando¦{p} travaille¦{p} está trabalhando", msg_wait: "Tunggu sebentar¦Wait a bit¦Espera un poco¦Attends un peu¦Espere um pouco",
  msg_lights: "Matikan lampu dulu¦Lights are off¦Las luces están apagadas¦Les lumières sont éteintes¦As luzes estão apagadas", msg_wake: "{p} bangun!¦{p} woke up!¦¡{p} despertó!¦{p} se réveille !¦{p} acordou!",
  msg_limit: "Batas koin harian tercapai¦Daily coin limit reached¦Límite diario alcanzado¦Limite quotidienne atteinte¦Limite diário atingido", msg_bath: "Gosok {p}!¦Scrub {p}!¦¡Frota a {p}!¦Frotte {p} !¦Esfregue {p}!",
  msg_ticket: "+1 Tiket Telur¦+1 Egg Ticket¦+1 Boleto de Huevo¦+1 Ticket d'Œuf¦+1 Ticket de Ovo", msg_event: "Hadiah event!¦Event gift!¦¡Regalo del evento!¦Cadeau d'événement !¦Presente do evento!",
  lv_up: "Level {0}! +{1} koin¦Level {0}! +{1} coins¦¡Nivel {0}! +{1} monedas¦Niveau {0} ! +{1} pièces¦Nível {0}! +{1} moedas", ach_get: "Pencapaian! +{0} koin¦Achievement! +{0} coins¦¡Logro! +{0} monedas¦Succès ! +{0} pièces¦Conquista! +{0} moedas",
  g_catch: "Tangkap Makanan¦Catch Food¦Atrapa Comida¦Attrape la Nourriture¦Pegue a Comida", g_memory: "Kartu Ingatan¦Memory¦Memoria¦Mémoire¦Memória", g_rhythm: "Irama¦Rhythm¦Ritmo¦Rythme¦Ritmo",
  g_run: "Lari¦Run¦Correr¦Course¦Corrida", g_mole: "Pukul Tikus¦Whack-a-Mole¦Topos¦Taupes¦Toupeiras", g_fish: "Memancing¦Fishing¦Pesca¦Pêche¦Pesca", playdate: "Main Bareng¦Playdate¦Jugar Juntos¦Jouer Ensemble¦Brincar Juntos",
  i_catch: "Geser untuk menangkap¦Slide to catch¦Desliza para atrapar¦Glisse pour attraper¦Deslize para pegar", i_memory: "Cocokkan pasangan¦Match the pairs¦Une las parejas¦Trouve les paires¦Combine os pares",
  i_rhythm: "Tap saat nada di garis¦Tap when notes hit the line¦Toca cuando lleguen a la línea¦Touche sur la ligne¦Toque na linha", i_run: "Tap untuk melompat¦Tap to jump¦Toca para saltar¦Touche pour sauter¦Toque para pular",
  i_mole: "Tap tikus, hindari bom¦Tap moles, avoid bombs¦Toca topos, evita bombas¦Touche les taupes, évite les bombes¦Toque nas toupeiras, evite bombas", i_fish: "Tap saat di zona hijau¦Tap in the green zone¦Toca en la zona verde¦Touche dans la zone verte¦Toque na zona verde",
  start: "Mulai¦Start¦Empezar¦Jouer¦Começar¦".replace(/¦$/, ""), again: "Main Lagi¦Again¦Otra vez¦Rejouer¦De novo", score: "Skor¦Score¦Puntos¦Score¦Pontos", best: "Rekor¦Best¦Récord¦Record¦Recorde", limit: "Batas koin hari ini¦Coin limit today¦Límite de monedas hoy¦Limite de pièces¦Limite de moedas hoje",
  qs_pat: "Elus {p} {n} kali¦Pet {p} {n} times¦Acaricia a {p} {n} veces¦Caresse {p} {n} fois¦Faça carinho {n} vezes", qs_feed: "Beri makan {n} kali¦Feed {n} times¦Da de comer {n} veces¦Nourris {n} fois¦Alimente {n} vezes",
  qs_bath: "Mandikan {p} {n} kali¦Bathe {p} {n} times¦Baña a {p} {n} veces¦Baigne {p} {n} fois¦Dê banho {n} vezes", qs_game: "Main {n} mini-game¦Play {n} mini-games¦Juega {n} minijuegos¦Joue à {n} mini-jeux¦Jogue {n} minijogos",
  qs_clean: "Bersihkan kotoran {n} kali¦Clean up {n} messes¦Limpia {n} veces¦Nettoie {n} fois¦Limpe {n} vezes", qs_coins: "Kumpulkan {n} koin¦Earn {n} coins¦Gana {n} monedas¦Gagne {n} pièces¦Ganhe {n} moedas",
  qs_lvl: "Capai level {n}¦Reach level {n}¦Llega al nivel {n}¦Atteins le niveau {n}¦Chegue ao nível {n}", qs_pets: "Miliki {n} pet¦Own {n} pets¦Ten {n} mascotas¦Possède {n} animaux¦Tenha {n} pets",
  qs_streak: "Login {n} hari beruntun¦{n}-day login streak¦Racha de {n} días¦Série de {n} jours¦Sequência de {n} dias", qs_egg: "Buka {n} telur¦Open {n} eggs¦Abre {n} huevos¦Ouvre {n} œufs¦Abra {n} ovos",
  qs_cure: "Sembuhkan {n} kali¦Cure {n} times¦Cura {n} veces¦Soigne {n} fois¦Cure {n} vezes", qs_job: "Selesaikan {n} pekerjaan¦Finish {n} jobs¦Termina {n} trabajos¦Termine {n} travaux¦Termine {n} trabalhos",
  s_night: "Burung Hantu: main jam 2–4 pagi¦Night Owl: play at 2–4 AM¦Búho: juega a las 2–4¦Chouette : joue à 2–4 h¦Coruja: jogue às 2–4h", s_speed: "Elus 50 kali dalam sehari¦Pet 50 times in a day¦50 caricias en un día¦50 caresses en un jour¦50 carinhos em um dia",
  s_fav: "Beri makanan favorit 10 kali¦Feed favorites 10 times¦Da favoritos 10 veces¦Donne des favoris 10 fois¦Dê favoritos 10 vezes", s_perfect: "Semua status ≥ 90¦All stats ≥ 90¦Todo ≥ 90¦Tout ≥ 90¦Tudo ≥ 90",
  s_rich: "Punya 1000 koin sekaligus¦Hold 1000 coins at once¦1000 monedas a la vez¦1000 pièces d'un coup¦1000 moedas de uma vez", s_gourmet: "Coba semua makanan¦Try every food¦Prueba toda comida¦Goûte tout¦Prove toda comida", locked: "??? (rahasia)¦??? (secret)¦??? (secreto)¦??? (secret)¦??? (segredo)",
  p_d: "Harian¦Daily¦Diarias¦Quotidiennes¦Diárias", p_w: "Mingguan¦Weekly¦Semanales¦Hebdo¦Semanais", p_m: "Bulanan¦Monthly¦Mensuales¦Mensuelles¦Mensais",
  cal_streak: "Beruntun {n} hari¦{n}-day streak¦Racha de {n} días¦Série de {n} jours¦Sequência de {n} dias", cal_bonus: "Bonus hari ke-30¦Day-30 bonus¦Bono del día 30¦Bonus du jour 30¦Bônus do dia 30", day: "Hari¦Day¦Día¦Jour¦Dia",
  spin: "Putar!¦Spin!¦¡Girar!¦Tourne !¦Girar!", spun: "Sudah diputar hari ini¦Already spun today¦Ya giraste hoy¦Déjà tourné aujourd'hui¦Já girou hoje", open: "Buka¦Open¦Abrir¦Ouvrir¦Abrir",
  tickets: "Tiket Telur¦Egg Tickets¦Boletos¦Tickets¦Tickets", dup: "Duplikat! +{0} koin¦Duplicate! +{0} coins¦¡Repetido! +{0} monedas¦Doublon ! +{0} pièces¦Repetido! +{0} moedas", got: "Dapat:¦You got:¦Obtuviste:¦Obtenu :¦Você ganhou:",
  r0: "Biasa¦Common¦Común¦Commun¦Comum", r1: "Tidak Biasa¦Uncommon¦Poco común¦Peu commun¦Incomum", r2: "Langka¦Rare¦Raro¦Rare¦Raro", r3: "Epik¦Epic¦Épico¦Épique¦Épico", r4: "Legendaris¦Legendary¦Legendario¦Légendaire¦Lendário",
  bal: "Saldo¦Balance¦Saldo¦Solde¦Saldo", deposit: "Setor¦Deposit¦Depositar¦Déposer¦Depositar", withdraw: "Tarik Semua¦Withdraw All¦Retirar Todo¦Tout Retirer¦Sacar Tudo",
  interest: "Bunga 2% per hari (maks 20)¦2% daily interest (max 20)¦2 % de interés diario (máx. 20)¦2 % d'intérêt par jour (max 20)¦2% de juros ao dia (máx. 20)",
  w_send: "Kirim {p} bekerja¦Send {p} to work¦Envía a {p} a trabajar¦Envoie {p} travailler¦Mande {p} trabalhar", w_away: "{p} sedang bekerja...¦{p} is working...¦{p} está trabajando...¦{p} travaille...¦{p} está trabalhando...",
  w_done: "Selesai! Ambil hasil¦Done! Collect¦¡Listo! Recoger¦Terminé ! Récupérer¦Pronto! Coletar", w_left: "Sisa {0}¦{0} left¦Faltan {0}¦Reste {0}¦Faltam {0}", w_reward: "Hasil kerja: +{0} koin¦Work pay: +{0} coins¦Paga: +{0} monedas¦Paie : +{0} pièces¦Pagamento: +{0} moedas",
  st_age: "Umur¦Age¦Edad¦Âge¦Idade", st_days: "Hari bermain¦Days played¦Días jugados¦Jours joués¦Dias jogados", st_pat: "Total elus¦Total pets¦Total caricias¦Total caresses¦Total carinhos", st_feed: "Total makan¦Total meals¦Total comidas¦Total repas¦Total refeições",
  st_game: "Mini-game dimainkan¦Games played¦Partidas¦Parties jouées¦Partidas jogadas", st_coins: "Total koin didapat¦Total coins earned¦Monedas ganadas¦Pièces gagnées¦Moedas ganhas", days_n: "{0} hari¦{0} days¦{0} días¦{0} jours¦{0} dias",
  rename: "Ganti Nama¦Rename¦Renombrar¦Renommer¦Renomear", rename_q: "Nama baru:¦New name:¦Nuevo nombre:¦Nouveau nom :¦Novo nome:", card: "Kartu Pet¦Pet Card¦Tarjeta¦Carte¦Cartão",
  d_adopt: "{p} bergabung denganmu!¦{p} joined you!¦¡{p} se unió!¦{p} t'a rejoint !¦{p} entrou na sua vida!", d_lvl: "{p} naik ke level {0}¦{p} reached level {0}¦{p} llegó al nivel {0}¦{p} atteint le niveau {0}¦{p} chegou ao nível {0}",
  d_sick: "{p} jatuh sakit¦{p} got sick¦{p} se enfermó¦{p} est tombé malade¦{p} ficou doente", d_cure: "{p} sembuh¦{p} recovered¦{p} se recuperó¦{p} est guéri¦{p} se recuperou", d_bath: "{p} mandi, wangi!¦{p} had a bath!¦¡{p} se bañó!¦{p} a pris un bain !¦{p} tomou banho!",
  d_bday: "Ulang tahun! {p} berumur {0} hari¦Birthday! {p} is {0} days old¦¡Cumpleaños! {p} tiene {0} días¦Anniversaire ! {p} a {0} jours¦Aniversário! {p} tem {0} dias", d_egg: "Telur: dapat {0}¦Egg: got {0}¦Huevo: {0}¦Œuf : {0}¦Ovo: {0}",
  d_work: "{p} pulang kerja (+{0} koin)¦{p} came back from work (+{0})¦{p} volvió del trabajo (+{0})¦{p} revient du travail (+{0})¦{p} voltou do trabalho (+{0})", d_evo: "{p} berevolusi!¦{p} evolved!¦¡{p} evolucionó!¦{p} a évolué !¦{p} evoluiu!",
  d_event: "Event: {0}¦Event: {0}¦Evento: {0}¦Événement : {0}¦Evento: {0}", d_play: "{p} bermain dengan {0}¦{p} played with {0}¦{p} jugó con {0}¦{p} a joué avec {0}¦{p} brincou com {0}",
  ev_christmas: "Natal¦Christmas¦Navidad¦Noël¦Natal", ev_newyear: "Tahun Baru¦New Year¦Año Nuevo¦Nouvel An¦Ano Novo", ev_valentine: "Valentine¦Valentine's Day¦San Valentín¦Saint-Valentin¦Dia dos Namorados", ev_halloween: "Halloween¦Halloween¦Halloween¦Halloween¦Halloween",
  ev_aug17: "17 Agustus¦Indonesian Independence Day¦Día de la Independencia¦Fête de l'Indépendance¦Dia da Independência", ev_eid: "Idul Fitri¦Eid al-Fitr¦Eid al-Fitr¦Aïd el-Fitr¦Eid al-Fitr", ev_ramadan: "Ramadan¦Ramadan¦Ramadán¦Ramadan¦Ramadã",
  sfx: "Efek Suara¦Sound FX¦Efectos¦Effets sonores¦Efeitos", music: "Musik¦Music¦Música¦Musique¦Música", haptic: "Getar¦Vibration¦Vibración¦Vibration¦Vibração", quiet: "Jam Tenang 22–07¦Quiet Hours 22–07¦Silencio 22–07¦Heures calmes 22–07¦Silêncio 22–07",
  tutorial: "Ulangi Tutorial¦Replay Tutorial¦Repetir Tutorial¦Revoir le Tutoriel¦Rever Tutorial", backup: "Cadangkan¦Backup¦Copia¦Sauvegarde¦Backup", restore: "Pulihkan¦Restore¦Restaurar¦Restaurer¦Restaurar",
  copied: "Kode disalin!¦Code copied!¦¡Código copiado!¦Code copié !¦Código copiado!", paste: "Tempel kode cadangan:¦Paste backup code:¦Pega el código:¦Colle le code :¦Cole o código:", restored: "Berhasil dipulihkan!¦Restored!¦¡Restaurado!¦Restauré !¦Restaurado!", badcode: "Kode tidak valid¦Invalid code¦Código inválido¦Code invalide¦Código inválido",
  share: "Bagikan¦Share¦Compartir¦Partager¦Compartilhar", frame: "Bingkai¦Frame¦Marco¦Cadre¦Moldura",
  tu_next: "Lanjut¦Next¦Siguiente¦Suivant¦Próximo", tu_skip: "Lewati¦Skip¦Omitir¦Passer¦Pular", tu_go: "Mulai!¦Let's go!¦¡Vamos!¦C'est parti !¦Vamos!",
  tu_1: "Halo! Aku {p}. Rawat aku setiap hari ya!¦Hi! I'm {p}. Take care of me every day!¦¡Hola! Soy {p}. ¡Cuídame cada día!¦Salut ! Je suis {p}. Prends soin de moi chaque jour !¦Oi! Eu sou {p}. Cuide de mim todo dia!",
  tu_2: "Tap atau usap {p} untuk bermain. Koin dan XP bertambah!¦Tap or stroke {p} to play. Earn coins and XP!¦Toca o acaricia a {p}. ¡Gana monedas y XP!¦Touche ou caresse {p}. Gagne pièces et XP !¦Toque ou acaricie {p}. Ganhe moedas e XP!",
  tu_3: "Lapar? Buka Makan, tap makanan atau seret ikonnya ke {p}.¦Hungry? Open Feed, tap food or drag its icon to {p}.¦¿Hambre? Abre Comer y arrastra el icono a {p}.¦Faim ? Ouvre Nourrir et glisse l'icône vers {p}.¦Fome? Abra Alimentar e arraste o ícone até {p}.",
  tu_4: "Jaga kebersihan: mandi, bersihkan kotoran, dan matikan lampu untuk tidur.¦Keep clean: bathe, clean messes, and turn off the lights to sleep.¦Mantén la limpieza: baña, limpia y apaga la luz para dormir.¦Reste propre : bain, ménage, et éteins la lumière pour dormir.¦Mantenha limpo: banho, limpeza e apague a luz para dormir.",
  tu_5: "Main mini-game, belanja di Toko, dan buka telur kejutan!¦Play mini-games, shop, and open surprise eggs!¦¡Juega, compra y abre huevos sorpresa!¦Joue, achète et ouvre des œufs surprises !¦Jogue, compre e abra ovos surpresa!",
  tu_6: "Menu berisi tugas, hadiah harian, kerja, dan lainnya. Selamat bermain!¦Menu has quests, daily gifts, work and more. Have fun!¦El menú tiene misiones, regalos y más. ¡Diviértete!¦Le menu contient quêtes, cadeaux, travail et plus. Amuse-toi !¦O menu tem missões, presentes, trabalho e mais. Divirta-se!",
  n_job_t: "{p} selesai bekerja!¦{p} finished work!¦¡{p} terminó de trabajar!¦{p} a fini de travailler !¦{p} terminou o trabalho!", n_job_b: "Ambil hasil kerjanya~¦Come collect the pay~¦Ven a recoger la paga~¦Viens récupérer la paie~¦Venha buscar o pagamento~",
  n_daily_t: "Hadiah harian siap!¦Daily reward ready!¦¡Premio diario listo!¦Récompense du jour prête !¦Prêmio diário pronto!", n_daily_b: "Tugas baru dan hadiah menunggu {p}~¦New quests and a gift await {p}~¦Nuevas misiones y un regalo esperan a {p}~¦Nouvelles quêtes et cadeau pour {p}~¦Novas missões e presente para {p}~",
  n_miss_t: "{p} kangen kamu!¦{p} misses you!¦¡{p} te extraña!¦{p} s'ennuie de toi !¦{p} sente sua falta!", n_miss_b: "Sudah lama tidak main bareng~¦It's been a while~¦Hace tiempo que no juegas~¦Ça fait longtemps~¦Faz tempo~",
  n_dirty_t: "{p} butuh mandi!¦{p} needs a bath!¦¡{p} necesita un baño!¦{p} a besoin d'un bain !¦{p} precisa de banho!", n_dirty_b: "Ada yang perlu dibersihkan~¦There's a mess to clean~¦Hay algo que limpiar~¦Il y a du ménage~¦Tem sujeira para limpar~",
};
export const T: Record<string, string[]> = { ...T0 };
for (const [k, v] of Object.entries(raw)) T[k] = v.split("¦");
// Nama item (id, en, es, fr, pt)
const names = `apple Apel¦Apple¦Manzana¦Pomme¦Maçã
bread Roti¦Bread¦Pan¦Pain¦Pão
carrot Wortel¦Carrot¦Zanahoria¦Carotte¦Cenoura
cookie Kue Kering¦Cookie¦Galleta¦Biscuit¦Biscoito
banana Pisang¦Banana¦Plátano¦Banane¦Banana
fish Ikan¦Fish¦Pescado¦Poisson¦Peixe
egg Telur¦Egg¦Huevo¦Œuf¦Ovo
cheese Keju¦Cheese¦Queso¦Fromage¦Queijo
milk Susu¦Milk¦Leche¦Lait¦Leite
sandwich Sandwich¦Sandwich¦Sándwich¦Sandwich¦Sanduíche
sushi Sushi¦Sushi¦Sushi¦Sushi¦Sushi
pizza Pizza¦Pizza¦Pizza¦Pizza¦Pizza
icecream Es Krim¦Ice Cream¦Helado¦Glace¦Sorvete
donut Donat¦Donut¦Dona¦Beignet¦Rosquinha
soup Sup¦Soup¦Sopa¦Soupe¦Sopa
cake Kue Tart¦Cake¦Pastel¦Gâteau¦Bolo
steak Steak¦Steak¦Filete¦Steak¦Bife
pudding Puding¦Pudding¦Flan¦Flan¦Pudim
goldenapple Apel Emas¦Golden Apple¦Manzana Dorada¦Pomme Dorée¦Maçã Dourada
rainbowcake Kue Pelangi¦Rainbow Cake¦Pastel Arcoíris¦Gâteau Arc-en-ciel¦Bolo Arco-íris
medicine Obat¦Medicine¦Medicina¦Médicament¦Remédio
ball Bola¦Ball¦Pelota¦Balle¦Bola
yarn Benang Wol¦Yarn¦Ovillo¦Pelote¦Novelo
plush Boneka¦Plush¦Peluche¦Peluche¦Pelúcia
drum Drum¦Drum¦Tambor¦Tambour¦Tambor
kite Layangan¦Kite¦Cometa¦Cerf-volant¦Pipa
partyhat Topi Pesta¦Party Hat¦Gorro Fiesta¦Chapeau Fête¦Chapéu Festa
cap Topi¦Cap¦Gorra¦Casquette¦Boné
flower Bunga¦Flower¦Flor¦Fleur¦Flor
headphones Headphone¦Headphones¦Auriculares¦Casque¦Fones
wizard Topi Penyihir¦Wizard Hat¦Sombrero Mago¦Chapeau Magique¦Chapéu Mago
glasses Kacamata¦Glasses¦Gafas¦Lunettes¦Óculos
shades Kacamata Hitam¦Sunglasses¦Gafas de Sol¦Lunettes Soleil¦Óculos Escuros
scarf Syal¦Scarf¦Bufanda¦Écharpe¦Cachecol
bowtie Dasi Kupu¦Bow Tie¦Pajarita¦Nœud Papillon¦Gravata
bell Lonceng¦Bell¦Cascabel¦Clochette¦Sininho
plant Tanaman¦Plant¦Planta¦Plante¦Planta
lamp Lampu¦Lamp¦Lámpara¦Lampe¦Lâmpada
shelf Rak Buku¦Bookshelf¦Estantería¦Bibliothèque¦Estante
toybox Kotak Mainan¦Toy Box¦Caja Juguetes¦Coffre Jouets¦Caixa Brinq.
rug Karpet¦Rug¦Alfombra¦Tapis¦Tapete
cushion Bantal¦Cushion¦Cojín¦Coussin¦Almofada
balloons Balon¦Balloons¦Globos¦Ballons¦Balões
bunting Bendera Hias¦Bunting¦Banderines¦Fanions¦Bandeirolas
meadow Padang Rumput¦Meadow¦Prado¦Prairie¦Campo
room Kamar Manis¦Cozy Room¦Habitación¦Chambre¦Quarto
beach Pantai¦Beach¦Playa¦Plage¦Praia
space Luar Angkasa¦Space¦Espacio¦Espace¦Espaço
candy Negeri Permen¦Candy Land¦Dulcilandia¦Pays Bonbon¦Doce Terra`;
export const N: Record<string, string[]> = {};
for (const l of names.split("\n")) { const i = l.indexOf(" "); N[l.slice(0, i)] = l.slice(i + 1).split("¦"); }
// Dialog pet (Mochi dari legacy)
export const D: Record<string, Record<string, string[]>> = { ...D0, mochi: Object.fromEntries(["hungry", "pat", "idle", "eat", "up", "sleepy"].map((k) => [k, T0[k]])) };
// Dialog umum
const g: Record<string, string> = {
  fav: "Ini favoritku!|Hore, favoritku!¦That's my favorite!|Yay, my favorite!¦¡Mi favorito!|¡Yupi!¦C'est mon préféré !|Youpi !¦É o meu favorito!|Eba!",
  hate: "Hmm, aku tidak suka ini...|Ewh!¦Hmm, I don't like this...|Ew!¦Hmm, no me gusta...|¡Puaj!¦Hmm, je n'aime pas ça...|Beurk !¦Hmm, não gosto disso...|Eca!",
  sick: "Aku tidak enak badan...|Uhuk uhuk...¦I don't feel well...|Cough cough...¦No me siento bien...|Cof cof...¦Je ne me sens pas bien...|Atchoum...¦Não me sinto bem...|Atchim...",
  dirty: "Aku kotor, mandiin dong~|Bau nih...¦I'm dirty, bathe me~|Smelly...¦Estoy sucio, báñame~|Huele mal...¦Je suis sale, lave-moi~|Ça sent mauvais...¦Estou sujo, me dê banho~|Fedido...",
  bored: "Bosan... ayo main!|Hmm, ngapain ya?¦I'm bored... let's play!|What to do...?¦Me aburro... ¡juguemos!|¿Qué hago?¦Je m'ennuie... jouons !|Que faire ?¦Estou entediado... vamos brincar!|O que fazer?",
  angry: "Hmph! Aku marah!|Lapar dan kotor!¦Hmph! I'm angry!|Hungry and dirty!¦¡Hmph! ¡Estoy enfadado!|¡Hambre y sucio!¦Hmph ! Je suis fâché !|Faim et sale !¦Hmph! Estou bravo!|Fome e sujo!",
  cured: "Aku sudah sehat lagi!|Terima kasih!¦I'm all better!|Thank you!¦¡Ya estoy mejor!|¡Gracias!¦Je vais mieux !|Merci !¦Estou melhor!|Obrigado!",
  bathed: "Wangi dan bersih!|Segarnya~¦Clean and fresh!|So refreshing~¦¡Limpio y fresco!|Qué frescura~¦Propre et frais !|Quelle fraîcheur~¦Limpo e cheiroso!|Que refrescante~",
  playdate: "Seru main bareng {0}!|Ayo kejar-kejaran!¦So fun with {0}!|Let's chase!¦¡Qué divertido con {0}!|¡A perseguir!¦Trop bien avec {0} !|On court !¦Que divertido com {0}!|Vamos correr!",
  bday: "Hore, hari spesial!|Terima kasih kadonya!¦Yay, a special day!|Thanks for the gift!¦¡Un día especial!|¡Gracias por el regalo!¦Un jour spécial !|Merci pour le cadeau !¦Que dia especial!|Obrigado pelo presente!",
  toy: "Wah, seru!|Main lagi!¦Wow, fun!|Play again!¦¡Qué divertido!|¡Otra vez!¦Trop cool !|Encore !¦Que divertido!|De novo!",
  work_back: "Aku pulang! Ini hasil kerjaku~|Capek tapi senang!¦I'm back! Here's my pay~|Tired but happy!¦¡Volví! Aquí está mi paga~|¡Cansado pero feliz!¦Je suis de retour ! Ma paie~|Fatigué mais content !¦Voltei! Aqui está meu pagamento~|Cansado mas feliz!",
  event: "Selamat {0}!|Seru banget, {0}!¦Happy {0}!|{0} is so fun!¦¡Feliz {0}!|¡Qué divertido es {0}!¦Joyeux {0} !|{0}, c'est génial !¦Feliz {0}!|{0} é muito divertido!",
  excited: "Wuhuu! Semangat!|Aku senang banget!¦Woohoo! So pumped!|I'm so happy!¦¡Yujuu!|¡Qué feliz soy!¦Youhou !|Je suis si content !¦Uhuu!|Estou tão feliz!",
};
export const G: Record<string, string[]> = {};
for (const [k, v] of Object.entries(g)) G[k] = v.split("¦");
