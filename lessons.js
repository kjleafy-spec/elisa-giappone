// All the lessons. Japanese is written in kana with spaces between words, so a beginner can see where each word starts.
// words:  kana | how it is normally written (also what the voice reads) | italiano | picture
// lines:  kana words | normal writing | italiano
// talk:   who | kana words | normal writing | italiano     (who: k = the other person, e = Elisa)
const W=t=>t.trim().split('\n').map(l=>{const a=l.split('|');return{k:a[0],j:a[1]||a[0],it:a[2],pic:a[3]||''}});
const S=t=>t.trim().split('\n').map(l=>{const a=l.split('|');return{k:a[0],j:a[1],it:a[2]}});
const D=t=>t.trim().split('\n').map(l=>{const a=l.split('|');return{who:a[0],k:a[1],j:a[2],it:a[3]}});
export const CH=[
 {t:'Tokyo, si parte',jt:'東京',sc:'tokyo',d:'Salutare, presentarsi, prendere il treno'},
 {t:'In viaggio',jt:'旅',sc:'fuji',d:'Mangiare, dormire, trovare la strada'},
 {t:'Kyoto e i sapori',jt:'京都',sc:'temple',d:'Mercato, cucina e musica'},
 {t:'Come una del posto',jt:'友達',sc:'matsuri',d:'Festival, amici e ricordi'}];
export const L=[
{t:'L’arrivo in aeroporto',jt:'くうこう',sc:'plane',ka:'あいうえお',
 hi:'Kon kon! Io sono Kon, la tua volpe guida. Siamo appena atterrate. Con quattro parole gentili in Giappone si aprono tutte le porte.',
 w:W(`こんにちは|こんにちは|buongiorno, ciao|waving-hand
ありがとう|ありがとう|grazie|folded-hands
すみません|すみません|mi scusi, scusi|person-raising-hand
はい|はい|sì|check-mark
いいえ|いいえ|no|cross-mark
おねがいします|お願いします|per favore|person-bowing
いえ|家|casa|house
あお|青|blu|blue-heart`),
 s:S(`はい おねがいします|はい、お願いします。|Sì, per favore
いいえ ありがとう|いいえ、ありがとう。|No, grazie
すみません おねがいします|すみません、お願いします。|Mi scusi, per favore`),
 g:['Le vocali sono le tue','Le vocali giapponesi sono a, i, u, e, o, quasi uguali a quelle italiane. Solo la u si dice con le labbra morbide, senza spingerle in avanti. La u di “desu” quasi non si sente: “des”.'],
 c:['Un piccolo inchino','In Giappone non ci si dà la mano e non ci si bacia. Basta piegare un po’ la testa mentre dici ありがとう.'],
 d:['Al controllo passaporti',D(`k|こんにちは|こんにちは。|Buongiorno
e|こんにちは|こんにちは。|Buongiorno
k|パスポート おねがいします|パスポート、お願いします。|Il passaporto, per favore
e|はい|はい。|Sì, ecco
k|ありがとう ございます|ありがとうございます。|Grazie mille
e|ありがとう|ありがとう。|Grazie`)],si:['入口','いりぐち','entrata']},
{t:'Piacere, sono Elisa',jt:'じこしょうかい',sc:'fox',ka:'かきくけこ',
 hi:'Il tuo nome in giapponese si scrive エリザ, perché si sente una z. Adesso impariamo a dirlo a tutti!',
 w:W(`わたし|私|io|person
なまえ|名前|nome|label
イタリア|イタリア|Italia|spaghetti
イタリアじん|イタリア人|italiano, italiana|woman
ともだち|友達|amico, amica|handshake
せんせい|先生|insegnante|woman-teacher
かお|顔|faccia|smiling-face
えき|駅|stazione|station`),
 s:S(`わたし は エリザ です|私はエリザです。|Io sono Elisa
イタリアじん です|イタリア人です。|Sono italiana
はじめまして|はじめまして。|Piacere di conoscerti
よろしく おねがいします|よろしくお願いします。|Lieta di conoscerla`),
 g:['は e です','“A は B です” vuol dire “A è B”. Quando は segna di chi parli, si legge “wa”. です va sempre alla fine, e non cambia mai: io, tu, noi, sempre です.'],
 c:['よろしく, la parola magica','Non esiste in italiano. Si dice quando conosci qualcuno o chiedi un favore: è come dire “mi affido a te, trattami bene”.'],
 d:['Una nuova amica',D(`k|はじめまして ユキ です|はじめまして。ユキです。|Piacere, sono Yuki
e|はじめまして エリザ です|はじめまして。エリザです。|Piacere, sono Elisa
k|イタリアじん です か|イタリア人ですか。|Sei italiana?
e|はい イタリアじん です|はい、イタリア人です。|Sì, sono italiana
k|よろしく おねがいします|よろしくお願いします。|Piacere di conoscerti
e|よろしく おねがいします|よろしくお願いします。|Il piacere è mio`)],si:['人','ひと','persona']},
{t:'Il treno per la città',jt:'でんしゃ',sc:'train',ka:'さしすせそ',
 hi:'La stazione è enorme! Niente panico: con どこですか trovi qualsiasi cosa.',
 w:W(`でんしゃ|電車|treno|locomotive
きっぷ|切符|biglietto|ticket
どこ|どこ|dove|magnifying-glass-tilted-left
ちかてつ|地下鉄|metropolitana|metro
バス|バス|autobus|bus
しんかんせん|新幹線|treno superveloce|high-speed-train
すし|寿司|sushi|sushi
かさ|傘|ombrello|umbrella`),
 s:S(`えき は どこ です か|駅はどこですか。|Dov’è la stazione?
バス は どこ です か|バスはどこですか。|Dov’è l’autobus?
きっぷ を おねがいします|切符をお願いします。|Un biglietto, per favore
これ は しんかんせん です か|これは新幹線ですか。|Questo è lo Shinkansen?`),
 g:['か fa la domanda','Per fare una domanda non cambi l’ordine delle parole: aggiungi か alla fine. えき です = è una stazione. えき です か = è una stazione?'],
 c:['Shhh, siamo in treno','Sui treni giapponesi non si parla al telefono e si sta in fila anche per salire. Però si può mangiare il bento sullo Shinkansen!'],
 d:['Alla stazione di Tokyo',D(`e|すみません|すみません。|Mi scusi
k|はい|はい。|Sì?
e|しんかんせん は どこ です か|新幹線はどこですか。|Dov’è lo Shinkansen?
k|あそこ です|あそこです。|È laggiù
e|ありがとう ございます|ありがとうございます。|Grazie mille`)],si:['駅','えき','stazione']},
{t:'Quanto costa?',jt:'おかね',sc:'shop',ka:'たちつてと',
 hi:'Oggi contiamo! In giapponese i numeri sono come mattoncini: undici è “dieci-uno”.',
 w:W(`いち|一|uno|keycap-1
に|二|due|keycap-2
さん|三|tre|keycap-3
よん|四|quattro|keycap-4
ご|五|cinque|keycap-5
ひゃく|百|cento|hundred-points
せん|千|mille|coin
おかね|お金|soldi|money-bag`),
 s:S(`いくら です か|いくらですか。|Quanto costa?
ごひゃくえん です|五百円です。|Sono cinquecento yen
これ は いくら です か|これはいくらですか。|Quanto costa questo?
せんえん です|千円です。|Sono mille yen`),
 g:['I numeri a mattoncini','Da uno a dieci: ichi, ni, san, yon, go, roku, nana, hachi, kyū, jū. Poi si costruisce: 12 è じゅうに (dieci-due), 20 è にじゅう (due-dieci).'],
 c:['Il vassoietto','Alla cassa non si mettono i soldi in mano: si appoggiano nel piccolo vassoio. E la mancia non si lascia mai.'],
 d:['Un ventaglio per ricordo',D(`k|いらっしゃいませ|いらっしゃいませ。|Benvenuta!
e|すみません いくら です か|すみません、いくらですか。|Scusi, quanto costa?
k|せんえん です|千円です。|Sono mille yen
e|はい おねがいします|はい、お願いします。|Va bene, lo prendo
k|ありがとう ございます|ありがとうございます。|Grazie mille`)],si:['円','えん','yen']},
{t:'Uno spuntino al konbini',jt:'コンビニ',sc:'konbini',ka:'なにぬねの',
 hi:'Il konbini è aperto giorno e notte e l’onigiri al salmone è una poesia. Ti insegno a chiedere quello che vuoi.',
 w:W(`おにぎり|おにぎり|triangolo di riso|rice-ball
みず|水|acqua|droplet
おちゃ|お茶|tè verde|teacup-without-handle
これ|これ|questo|backhand-index-pointing-down
それ|それ|quello lì|backhand-index-pointing-right
ふくろ|袋|sacchetto|shopping-bags
おはし|お箸|bacchette|chopsticks
パン|パン|pane|bread`),
 s:S(`これ を ください|これをください。|Mi dia questo, per favore
みず を ください|水をください。|Dell’acqua, per favore
おにぎり と おちゃ を ください|おにぎりとお茶をください。|Un onigiri e un tè, per favore
ふくろ は いりません|袋はいりません。|Il sacchetto non serve`),
 g:['を ください','Vuoi qualcosa? Di’ la cosa, poi をください. を si legge “o” e segna la cosa che prendi. と unisce due cose, come la nostra “e”.'],
 c:['L’onigiri ha le istruzioni','Sulla carta ci sono i numeri 1, 2, 3: tirando nell’ordine giusto l’alga resta croccante. È geniale.'],
 d:['Alla cassa',D(`k|いらっしゃいませ|いらっしゃいませ。|Benvenuta!
e|おにぎり を ください|おにぎりをください。|Un onigiri, per favore
k|ふくろ は いります か|袋はいりますか。|Le serve un sacchetto?
e|いいえ いりません|いいえ、いりません。|No, non serve
k|おはし は いります か|お箸はいりますか。|Le servono le bacchette?
e|はい おねがいします|はい、お願いします。|Sì, per favore`)],si:['水','みず','acqua']},
{t:'Una ciotola di ramen',jt:'ラーメン',sc:'ramen',ka:'はひふへほ',
 hi:'Senti che profumo! Qui si può, anzi si deve, fare rumore mentre si mangia.',
 w:W(`ラーメン|ラーメン|ramen|steaming-bowl
ひとつ|一つ|uno, una cosa|keycap-1
ふたつ|二つ|due, due cose|keycap-2
おいしい|美味しい|buono, buonissimo|face-savoring-food
からい|辛い|piccante|hot-pepper
にく|肉|carne|meat-on-bone
たまご|卵|uovo|egg
メニュー|メニュー|menù|scroll`),
 s:S(`ラーメン を ひとつ ください|ラーメンを一つください。|Un ramen, per favore
とても おいしい です|とても美味しいです。|È buonissimo
いただきます|いただきます。|Buon appetito (lo dice chi mangia)
ごちそうさまでした|ごちそうさまでした。|Grazie, ho mangiato bene`),
 g:['Contare le cose','Per ordinare non usi ichi e ni, ma ひとつ, ふたつ, みっつ. Vanno dopo la cosa: ラーメンをひとつ. Con とても davanti, l’aggettivo diventa “molto”.'],
 c:['Slurp!','Fare rumore con i noodles è normale: li raffredda e il cuoco è contento. Le bacchette non si piantano mai dritte nel riso.'],
 d:['Al bancone',D(`k|なんめいさま です か|何名様ですか。|Quante persone?
e|ひとり です|一人です。|Una
k|どうぞ|どうぞ。|Prego
e|ラーメン を ひとつ ください|ラーメンを一つください。|Un ramen, per favore
k|からい です よ|辛いですよ。|È piccante, eh!
e|だいじょうぶ です|大丈夫です。|Va benissimo`)],si:['肉','にく','carne']},
{t:'La notte al ryokan',jt:'りょかん',sc:'ryokan',ka:'まみむめも',
 hi:'Stasera si dorme sul futon, col profumo dei tatami. Togli le scarpe prima di entrare!',
 w:W(`へや|部屋|camera|bed
よやく|予約|prenotazione|calendar
かぎ|鍵|chiave|key
パスポート|パスポート|passaporto|passport-control
ふとん|布団|futon|person-in-bed
おんせん|温泉|terme|hot-springs
まど|窓|finestra|window
あさごはん|朝ご飯|colazione|cooked-rice`),
 s:S(`よやく を しました|予約をしました。|Ho prenotato
へや は どこ です か|部屋はどこですか。|Dov’è la camera?
あさごはん は なんじ です か|朝ご飯は何時ですか。|A che ora è la colazione?
おやすみなさい|おやすみなさい。|Buonanotte`),
 g:['ました, già fatto','I verbi gentili finiscono in ます. Per il passato cambi solo la fine: ます diventa ました. します = faccio, しました = ho fatto.'],
 c:['Prima ti lavi, poi ti immergi','Alle terme ci si lava bene seduti sullo sgabellino, e solo dopo si entra nell’acqua calda. Senza costume!'],
 d:['Il check-in',D(`k|いらっしゃいませ|いらっしゃいませ。|Benvenuta!
e|よやく を しました エリザ です|予約をしました。エリザです。|Ho prenotato, sono Elisa
k|パスポート を おねがいします|パスポートをお願いします。|Il passaporto, per favore
e|はい どうぞ|はい、どうぞ。|Ecco a lei
k|かぎ です どうぞ|鍵です。どうぞ。|Ecco la chiave
e|おんせん は どこ です か|温泉はどこですか。|Dove sono le terme?`)],si:['男女','だんじょ','uomini e donne (alle terme!)']},
{t:'Mi sono persa!',jt:'みち',sc:'street',ka:'やゆよらりるれろ',
 hi:'Le stradine sono un labirinto, ma le volpi si orientano sempre. Destra, sinistra, dritto e arrivi ovunque.',
 w:W(`みぎ|右|destra|right-arrow
ひだり|左|sinistra|left-arrow
まっすぐ|まっすぐ|dritto|up-arrow
ここ|ここ|qui|round-pushpin
あそこ|あそこ|laggiù|triangular-flag
トイレ|トイレ|bagno|toilet
ちず|地図|mappa|world-map
よる|夜|notte, sera|crescent-moon`),
 s:S(`トイレ は どこ です か|トイレはどこですか。|Dov’è il bagno?
みぎ です|右です。|È a destra
まっすぐ いって ください|まっすぐ行ってください。|Vada dritto
えき は ひだり です|駅は左です。|La stazione è a sinistra`),
 g:['ここ, そこ, あそこ','ここ è vicino a me, そこ è vicino a te, あそこ è lontano da tutti e due. Con どこ (dove) hai la famiglia al completo: ko, so, a, do.'],
 c:['Le strade non hanno nome','Quasi nessuna via ha un nome, nemmeno per i giapponesi. Per questo tutti usano la mappa e i punti di riferimento.'],
 d:['Chiedere la strada',D(`e|すみません ここ は どこ です か|すみません、ここはどこですか。|Scusi, dove siamo?
k|ここ は あさくさ です|ここは浅草です。|Qui è Asakusa
e|えき は どこ です か|駅はどこですか。|Dov’è la stazione?
k|まっすぐ いって みぎ です|まっすぐ行って、右です。|Dritto e poi a destra
e|わかりました ありがとう ございます|分かりました。ありがとうございます。|Ho capito, grazie mille`)],si:['出口','でぐち','uscita']},
{t:'Il tempio al mattino',jt:'おてら',sc:'temple',ka:'わをん',
 hi:'Con queste tre lettere hai finito lo hiragana! Festeggiamo salendo al tempio, dove abitano le mie cugine.',
 w:W(`おてら|お寺|tempio|shinto-shrine
しゃしん|写真|fotografia|camera
きれい|綺麗|bello, pulito|sparkles
さくら|桜|fiore di ciliegio|cherry-blossom
やま|山|montagna|mount-fuji
かわ|川|fiume|water-wave
あさ|朝|mattina|sunrise
きつね|狐|volpe|fox`),
 s:S(`しゃしん いい です か|写真、いいですか。|Posso fare una foto?
とても きれい です|とても綺麗です。|È bellissimo
おてら に いきます|お寺に行きます。|Vado al tempio
さくら を みます|桜を見ます。|Guardo i ciliegi`),
 g:['Dove vai? に','に segna la meta, come la nostra “a”: おてらに いきます, vado al tempio. Il verbo sta sempre alla fine, come una firma.'],
 c:['Perché una volpe?','Nei santuari di Inari le volpi portano i messaggi agli dèi del riso. Io porto messaggi a te: pesante, ma lo faccio volentieri.'],
 d:['Una foto insieme',D(`e|すみません しゃしん いい です か|すみません、写真いいですか。|Scusi, può farmi una foto?
k|はい いい です よ|はい、いいですよ。|Certo
e|ありがとう ございます|ありがとうございます。|Grazie mille
k|はい チーズ|はい、チーズ。|Cheese!
e|とても きれい です|とても綺麗です。|È bellissima`)],si:['山','やま','montagna']},
{t:'Il mercato di Nishiki',jt:'いちば',sc:'market',ka:'がじずでばぱ',
 hi:'La cucina di Kyoto comincia qui. Naso pronto? Oggi scopriamo gli ingredienti e due puntini che cambiano tutto.',
 w:W(`さかな|魚|pesce|fish
やさい|野菜|verdura|leafy-green
とうふ|豆腐|tofu|ice
しょうゆ|醤油|salsa di soia|sake
みそ|味噌|miso|pot-of-food
ごはん|ご飯|riso, pasto|cooked-rice
くだもの|果物|frutta|tangerine
えび|海老|gambero|shrimp`),
 s:S(`これ は なん です か|これは何ですか。|Che cos’è questo?
さかな が すき です|魚が好きです。|Mi piace il pesce
やさい を ふたつ ください|野菜を二つください。|Due verdure, per favore
とうふ は あります か|豆腐はありますか。|Avete il tofu?`),
 g:['が すき です, mi piace','Per dire che ti piace qualcosa: la cosa, poi がすきです. すし が すき です. E あります vuol dire “c’è”, per tutte le cose che non si muovono da sole.'],
 c:['I due puntini','゛ accende la voce: か ka diventa が ga, た ta diventa だ da. Il cerchietto ゜ fa la p: は ha diventa ぱ pa. Niente lettere nuove!'],
 d:['La signora del mercato',D(`e|すみません これ は なん です か|すみません、これは何ですか。|Scusi, che cos’è questo?
k|これ は みそ です|これは味噌です。|Questo è miso
e|みそ が すき です いくら です か|味噌が好きです。いくらですか。|Mi piace il miso. Quanto costa?
k|ごひゃくえん です|五百円です。|Cinquecento yen
e|ひとつ ください|一つください。|Uno, per favore`)],si:['魚','さかな','pesce']},
{t:'In cucina con la nonna',jt:'りょうり',sc:'kitchen',ka:'ゃゅょっ',
 hi:'La nonna Hana ti insegna la sua ricetta. Grembiule addosso: oggi i verbi si imparano mescolando.',
 w:W(`りょうり|料理|cucina, piatto|cook
きります|切ります|tagliare|kitchen-knife
まぜます|混ぜます|mescolare|spoon
やきます|焼きます|cuocere alla piastra|cooking
たべます|食べます|mangiare|fork-and-knife
のみます|飲みます|bere|cup-with-straw
しお|塩|sale|salt
さとう|砂糖|zucchero|candy`),
 s:S(`たまご を まぜます|卵を混ぜます。|Mescolo le uova
やさい を きって ください|野菜を切ってください。|Tagli le verdure, per favore
さかな を やきます|魚を焼きます。|Cuocio il pesce
りょうり が すき です|料理が好きです。|Mi piace cucinare`),
 g:['て ください, fallo per favore','Le ricette parlano così: きって ください, tagli per favore. まぜて, mescola. やいて, cuoci. Quella て è la forma che chiede e collega.'],
 c:['Suoni piccoli','ゃ, ゅ, ょ piccoli si fondono: き+ゃ = kya. っ piccolo è una pausa, come la doppia italiana: きって si legge “kitte”. Per te è facilissimo!'],
 d:['La frittata della nonna',D(`k|たまご を まぜて ください|卵を混ぜてください。|Mescoli le uova, per favore
e|はい まぜます|はい、混ぜます。|Sì, mescolo
k|さとう を いれて ください|砂糖を入れてください。|Metta lo zucchero
e|これ です か|これですか。|Questo?
k|いいえ それ は しお です|いいえ、それは塩です。|No, quello è sale!
e|あ すみません|あ、すみません。|Oh, scusi!`)],si:['火','ひ','fuoco']},
{t:'Karaoke!',jt:'カラオケ',sc:'karaoke',ka:'アイウエオカキクケコ',
 hi:'Una stanza tutta per noi, due microfoni e le sigle degli anime. Il katakana ti serve per leggere i titoli!',
 w:W(`うた|歌|canzone|musical-notes
うたいます|歌います|cantare|microphone
アニメ|アニメ|anime|television
カラオケ|カラオケ|karaoke|studio-microphone
すき|好き|che piace|red-heart
だいすき|大好き|che piace tantissimo|heart-with-arrow
ききます|聞きます|ascoltare|headphone
ゆうめい|有名|famoso|star`),
 s:S(`アニメ の うた が だいすき です|アニメの歌が大好きです。|Adoro le canzoni degli anime
いっしょ に うたいましょう|一緒に歌いましょう。|Cantiamo insieme!
なに を ききます か|何を聞きますか。|Che cosa ascolti?
この うた は ゆうめい です|この歌は有名です。|Questa canzone è famosa`),
 g:['の unisce, ましょう invita','の collega due nomi: アニメ の うた, canzone di anime. Se cambi ます in ましょう inviti qualcuno: うたいましょう, cantiamo!'],
 c:['Il karaoke è privato','Si affitta una stanza solo per te e i tuoi amici, a ore. Dentro ci sono tamburelli, bibite e il telefono per ordinare.'],
 d:['Che cosa cantiamo?',D(`k|なに を うたいます か|何を歌いますか。|Che cosa canti?
e|アニメ の うた が すき です|アニメの歌が好きです。|Mi piacciono le canzoni degli anime
k|わたし も だいすき です|私も大好きです。|Anch’io le adoro!
e|いっしょ に うたいましょう|一緒に歌いましょう。|Cantiamo insieme!
k|はい うたいましょう|はい、歌いましょう。|Sì, cantiamo!`)],si:['歌','うた','canzone']},
{t:'Che ore sono?',jt:'じかん',sc:'castle',ka:'サシスセソタチツテト',
 hi:'Lo Shinkansen parte al secondo esatto. Meglio imparare a leggere l’orologio, e di corsa!',
 w:W(`いま|今|adesso|watch
なんじ|何時|che ora|mantelpiece-clock
きょう|今日|oggi|calendar
あした|明日|domani|sunrise
きのう|昨日|ieri|left-arrow-curving-right
おしろ|お城|castello|japanese-castle
じかん|時間|tempo, ora|hourglass-done
はやい|早い|presto|high-voltage`),
 s:S(`いま なんじ です か|今何時ですか。|Che ore sono adesso?
さんじ です|三時です。|Sono le tre
あした おしろ に いきます|明日お城に行きます。|Domani vado al castello
でんしゃ は なんじ です か|電車は何時ですか。|A che ora è il treno?`),
 g:['じ e はん','Numero più じ: さんじ, le tre. Aggiungi はん per la mezza: さんじはん, tre e mezza. Attenta a due ribelli: le quattro よじ, le nove くじ.'],
 c:['In ritardo di 20 secondi','Una volta una compagnia ferroviaria si è scusata perché un treno era partito 20 secondi prima. Venti!'],
 d:['Organizzare la giornata',D(`k|あした なに を します か|明日、何をしますか。|Che cosa fai domani?
e|おしろ に いきます|お城に行きます。|Vado al castello
k|なんじ です か|何時ですか。|A che ora?
e|くじ です|九時です。|Alle nove
k|いっしょ に いきましょう|一緒に行きましょう。|Andiamo insieme!`)],si:['時','じ','ora']},
{t:'Pioggia, neve e sole',jt:'てんき',sc:'rain',ka:'ナニヌネノハヒフヘホ',
 hi:'Piove a pentole… no, quello è un altro gioco! Parliamo del tempo, l’argomento preferito di tutti.',
 w:W(`てんき|天気|tempo (meteo)|sun-behind-cloud
あめ|雨|pioggia|cloud-with-rain
ゆき|雪|neve|snowflake
はれ|晴れ|sereno|sun
あつい|暑い|caldo|hot-face
さむい|寒い|freddo|cold-face
かぜ|風|vento|wind-face
そら|空|cielo|cloud`),
 s:S(`きょう は いい てんき です ね|今日はいい天気ですね。|Che bel tempo oggi, vero?
あした は あめ です|明日は雨です。|Domani piove
とても さむい です|とても寒いです。|Fa molto freddo
ゆき が すき です|雪が好きです。|Mi piace la neve`),
 g:['ね, vero?','ね alla fine cerca un sì, come il nostro “vero?”: さむいですね. よ invece dà un’informazione nuova: からいですよ, guarda che è piccante!'],
 c:['L’ombrello trasparente','Al konbini costa pochissimo e ce l’hanno tutti. All’entrata dei negozi trovi la macchinetta che gli mette il sacchetto.'],
 d:['Sotto la pensilina',D(`k|さむい です ね|寒いですね。|Che freddo, vero?
e|はい とても さむい です|はい、とても寒いです。|Sì, fa molto freddo
k|あした は ゆき です よ|明日は雪ですよ。|Domani nevica, sai
e|ゆき が だいすき です|雪が大好きです。|Adoro la neve!
k|かさ は あります か|傘はありますか。|Hai un ombrello?
e|はい あります|はい、あります。|Sì, ce l’ho`)],si:['雨','あめ','pioggia']},
{t:'Shopping a Osaka',jt:'かいもの',sc:'osaka',ka:'マミムメモヤユヨ',
 hi:'Osaka è rumorosa, golosa e simpatica. Ti insegno a scegliere, provare e trovare l’affare.',
 w:W(`おおきい|大きい|grande|elephant
ちいさい|小さい|piccolo|mouse
あかい|赤い|rosso|red-heart
しろい|白い|bianco|white-heart
たかい|高い|caro, alto|gem-stone
やすい|安い|economico|coin
ふく|服|vestito|t-shirt
くつ|靴|scarpe|running-shoe`),
 s:S(`もっと ちいさい の は あります か|もっと小さいのはありますか。|Ce n’è uno più piccolo?
これ は たかい です ね|これは高いですね。|Questo è caro, eh
あかい の を ください|赤いのをください。|Mi dia quello rosso
みて も いい です か|見てもいいですか。|Posso guardare?`),
 g:['Aggettivi in い','Stanno davanti al nome: あかい くつ, scarpe rosse. Per negare togli い e metti くない: たかくない, non caro. Per “quello rosso” basta あかい の.'],
 c:['Kuidaore','A Osaka esiste una parola per “rovinarsi mangiando”: 食い倒れ, kuidaore. Il piano della giornata è chiaro.'],
 d:['Nel negozio di kimono',D(`k|いらっしゃいませ|いらっしゃいませ。|Benvenuta!
e|あかい の は あります か|赤いのはありますか。|C’è quello rosso?
k|はい どうぞ|はい、どうぞ。|Sì, prego
e|ちいさい です ね|小さいですね。|È piccolo, eh
k|おおきい の も あります よ|大きいのもありますよ。|C’è anche quello grande
e|それ を ください|それをください。|Prendo quello`)],si:['大小','だいしょう','grande e piccolo']},
{t:'Non mi sento bene',jt:'たすけて',sc:'clinic',ka:'ラリルレロワヲン',
 hi:'Speriamo non servano mai, ma queste parole vale la pena tenerle in tasca. Ci sono io con te.',
 w:W(`びょういん|病院|ospedale|hospital
くすり|薬|medicina|pill
いたい|痛い|che fa male|face-with-head-bandage
あたま|頭|testa|brain
おなか|お腹|pancia|nauseated-face
アレルギー|アレルギー|allergia|peanuts
たすけて|助けて|aiuto!|sos-button
でんわ|電話|telefono|telephone`),
 s:S(`あたま が いたい です|頭が痛いです。|Mi fa male la testa
くすり を ください|薬をください。|Una medicina, per favore
びょういん は どこ です か|病院はどこですか。|Dov’è l’ospedale?
えび の アレルギー が あります|海老のアレルギーがあります。|Sono allergica ai gamberi`),
 g:['が いたい です','La parte che fa male, poi がいたいです: おなか が いたい です, mi fa male la pancia. Per un’allergia: la cosa, poi のアレルギーがあります.'],
 c:['Numeri da ricordare','In Giappone l’ambulanza e i pompieri si chiamano al 119, la polizia al 110. Le chiamate sono gratuite.'],
 d:['In farmacia',D(`k|どう しました か|どうしましたか。|Che cosa è successo?
e|おなか が いたい です|お腹が痛いです。|Mi fa male la pancia
k|アレルギー は あります か|アレルギーはありますか。|Ha allergie?
e|いいえ ありません|いいえ、ありません。|No, nessuna
k|この くすり を どうぞ|この薬をどうぞ。|Ecco, questa medicina
e|ありがとう ございます|ありがとうございます。|Grazie mille`)],si:['薬','くすり','medicina']},
{t:'I fuochi del festival',jt:'まつり',sc:'matsuri',ka:'ガジズデバパー',
 hi:'Lanterne, tamburi e fuochi d’artificio sul fiume! Il katakana è finito, sei una lettrice vera.',
 w:W(`まつり|祭り|festival|red-paper-lantern
はなび|花火|fuochi d’artificio|fireworks
ゆかた|浴衣|kimono estivo|kimono
たのしい|楽しい|divertente|party-popper
うちわ|団扇|ventaglio|folding-hand-fan
かきごおり|かき氷|granita|shaved-ice
たいこ|太鼓|tamburo|drum
ひと|人|persona|busts-in-silhouette`),
 s:S(`はなび が きれい です ね|花火が綺麗ですね。|Che belli i fuochi, vero?
まつり は たのしかった です|祭りは楽しかったです。|Il festival è stato divertente
ゆかた を きます|浴衣を着ます。|Indosso lo yukata
ひと が おおい です|人が多いです。|C’è tanta gente`),
 g:['Com’è stato? かった','Gli aggettivi in い hanno il passato: togli い e metti かった. たのしい, divertente; たのしかった, è stato divertente. おいしかった, era buonissimo!'],
 c:['Sinistra sopra destra','Lo yukata si chiude sempre con il lato sinistro sopra il destro. Al contrario si usa solo per i defunti, quindi occhio!'],
 d:['Sulla riva del fiume',D(`k|はなび が はじまります よ|花火が始まりますよ。|Iniziano i fuochi!
e|わあ とても きれい です|わあ、とても綺麗です。|Wow, bellissimi!
k|かきごおり を たべます か|かき氷を食べますか。|Mangi una granita?
e|はい たべましょう|はい、食べましょう。|Sì, mangiamola!
k|たのしい です ね|楽しいですね。|Che bello, vero?
e|はい とても たのしい です|はい、とても楽しいです。|Sì, divertentissimo`)],si:['花火','はなび','fuochi d’artificio']},
{t:'Una cena tra amici',jt:'いざかや',sc:'izakaya',ka:'一二三四五',
 hi:'Stasera si chiacchiera! Ti chiederanno mille cose, e tu saprai rispondere. Impariamo anche i primi kanji.',
 w:W(`しごと|仕事|lavoro|briefcase
しゅみ|趣味|hobby|artist-palette
かぞく|家族|famiglia|people-hugging
いぬ|犬|cane|dog
ねこ|猫|gatto|cat
おんがく|音楽|musica|musical-note
すこし|少し|un po’|pinching-hand
にほんご|日本語|lingua giapponese|speech-balloon`),
 s:S(`しゅみ は なん です か|趣味は何ですか。|Che hobby hai?
しゅみ は りょうり です|趣味は料理です。|Il mio hobby è cucinare
にほんご を すこし はなします|日本語を少し話します。|Parlo un po’ di giapponese
かんぱい|乾杯！|Cin cin!`),
 g:['も, anche','も prende il posto di は e vuol dire “anche”: わたし も すき です, piace anche a me. Con は です なん か ormai fai una conversazione intera.'],
 c:['Kanpai!','Si brinda con 乾杯, kanpai, e si versa da bere agli altri, mai a se stessi. “Cin cin” meglio di no: in giapponese è una parola buffa e un po’ imbarazzante!'],
 d:['A tavola',D(`k|かんぱい|乾杯！|Cin cin!
e|かんぱい|乾杯！|Cin cin!
k|しゅみ は なん です か|趣味は何ですか。|Che hobby hai?
e|りょうり と アニメ の うた です|料理とアニメの歌です。|Cucinare e le canzoni degli anime
k|にほんご が じょうず です ね|日本語が上手ですね。|Che bene parli giapponese!
e|いいえ すこし だけ です|いいえ、少しだけです。|Ma no, solo un pochino`)],si:['酒','さけ','sakè, alcolici']},
{t:'Una giornata da raccontare',jt:'にっき',sc:'autumn',ka:'日月火水木',
 hi:'Foglie rosse e quaderno alla mano. Oggi racconti tutto quello che hai fatto, al passato, come in un diario.',
 w:W(`いきました|行きました|sono andata|person-walking
みました|見ました|ho visto|eyes
たべました|食べました|ho mangiato|bento-box
かいました|買いました|ho comprato|shopping-cart
もみじ|紅葉|foglie rosse d’autunno|maple-leaf
てがみ|手紙|lettera|envelope
ほん|本|libro|open-book
いちばん|一番|il più di tutti|1st-place-medal`),
 s:S(`きのう きょうと に いきました|昨日、京都に行きました。|Ieri sono andata a Kyoto
もみじ を みました|紅葉を見ました。|Ho visto le foglie rosse
すし を たくさん たべました|寿司をたくさん食べました。|Ho mangiato tanto sushi
いちばん おいしかった です|一番美味しかったです。|Era il più buono di tutti`),
 g:['Raccontare','L’ordine è: quando, dove に, cosa を, verbo. きのう きょうと に いきました. Per dire “poi” usa それから e il racconto cammina da solo.'],
 c:['Momijigari','In autunno si va a “caccia di foglie rosse”, 紅葉狩り. Le previsioni del tempo dicono giorno per giorno dove sono più belle.'],
 d:['Al telefono con Yuki',D(`k|きのう なに を しました か|昨日、何をしましたか。|Che cosa hai fatto ieri?
e|きょうと に いきました|京都に行きました。|Sono andata a Kyoto
k|いい です ね なに を たべました か|いいですね。何を食べましたか。|Bello! Che cosa hai mangiato?
e|とうふ を たべました|豆腐を食べました。|Ho mangiato il tofu
k|どう でした か|どうでしたか。|Com’era?
e|とても おいしかった です|とても美味しかったです。|Era buonissimo`)],si:['日','ひ','sole, giorno']},
{t:'Arrivederci, Giappone',jt:'またね',sc:'fuji',ka:'山川人日本',
 hi:'È l’ultima tappa… per ora. Guarda quanta strada hai fatto! Le volpi non dicono addio, dicono “a presto”.',
 w:W(`また|また|di nuovo|repeat-button
さようなら|さようなら|addio, arrivederci|person-gesturing-ok
またね|またね|a presto!|waving-hand
おみやげ|お土産|souvenir|wrapped-gift
ひこうき|飛行機|aereo|airplane
にほん|日本|Giappone|mount-fuji
おもいで|思い出|ricordo|framed-picture
らいねん|来年|l’anno prossimo|calendar`),
 s:S(`また きます|また来ます。|Tornerò
にほん が だいすき です|日本が大好きです。|Adoro il Giappone
らいねん また あいましょう|来年また会いましょう。|Rivediamoci l’anno prossimo
おせわ に なりました|お世話になりました。|Grazie di tutto`),
 g:['Hai già tutto','Salutare, chiedere, ordinare, dire cosa ti piace, invitare e raccontare: は, を, に, が, の, か. Sei particelle e un sacco di coraggio.'],
 c:['おせわになりました','Si dice quando si parte, a chi si è preso cura di te. In quattro parole c’è tutta la gratitudine di un viaggio.'],
 d:['Al gate',D(`k|ひこうき は なんじ です か|飛行機は何時ですか。|A che ora è l’aereo?
e|さんじ です|三時です。|Alle tre
k|これ おみやげ です どうぞ|これ、お土産です。どうぞ。|Questo è un ricordo per te
e|ありがとう ございます また きます|ありがとうございます。また来ます。|Grazie mille. Tornerò!
k|またね エリザ|またね、エリザ。|A presto, Elisa!
e|またね|またね。|A presto!`)],si:['日本','にほん','Giappone']}];
// ---------- Kon's kitchen: one recipe at the end of each chapter. steps in the right order
const R=(t,jt,it,ing,st,tip)=>({t,jt,it,ing:W(ing),st:S(st),tip});
export const RECIPES=[
R('Onigiri','おにぎり','Il triangolo di riso perfetto, per 4 pezzi',`ごはん|ご飯|riso|cooked-rice
しお|塩|sale|salt
のり|海苔|alga nori|scroll
さけ|鮭|salmone|fish`,
`ごはん を たきます|ご飯を炊きます。|Cuoci 300 g di riso giapponese e lascialo intiepidire
て を ぬらします|手を濡らします。|Bagnati le mani e mettici un po’ di sale
さけ を いれます|鮭を入れます。|Metti il salmone cotto al centro del riso
さんかく に にぎります|三角に握ります。|Stringi piano per fare il triangolo
のり を まきます|海苔を巻きます。|Avvolgi l’alga e mangia subito`,'Non schiacciare troppo: l’onigiri buono sta in piedi, ma si scioglie in bocca.'),
R('Zuppa di miso','みそしる','Quella vera, in 10 minuti, per 2',`みそ|味噌|miso|pot-of-food
とうふ|豆腐|tofu|ice
わかめ|わかめ|alga wakame|leafy-green
だし|出汁|brodo dashi|steaming-bowl`,
`だし を あたためます|出汁を温めます。|Scalda 400 ml di dashi
とうふ を きります|豆腐を切ります。|Taglia 150 g di tofu a cubetti
とうふ と わかめ を いれます|豆腐とわかめを入れます。|Aggiungi tofu e wakame, 2 minuti
ひ を とめます|火を止めます。|Spegni il fuoco
みそ を とかします|味噌を溶かします。|Sciogli 2 cucchiai scarsi di miso in un mestolo di brodo`,'Il miso non deve mai bollire: perde il profumo. Per questo prima si spegne il fuoco.'),
R('Tamagoyaki','たまごやき','La frittata arrotolata della nonna Hana, per 2',`たまご|卵|uovo|egg
さとう|砂糖|zucchero|candy
しょうゆ|醤油|salsa di soia|sake
あぶら|油|olio|droplet`,
`たまご を まぜます|卵を混ぜます。|Mescola 3 uova con le bacchette, senza fare schiuma
さとう と しょうゆ を いれます|砂糖と醤油を入れます。|Aggiungi 1 cucchiaio di zucchero e 1 cucchiaino di soia
すこし やきます|少し焼きます。|Versa un velo di uovo nella padella unta
くるくる まきます|くるくる巻きます。|Arrotola verso di te, poi versa altro uovo e ripeti
きって たべます|切って食べます。|Taglia a fette e mangia`,'くるくる è il suono delle cose che girano. In giapponese anche le azioni hanno il loro rumore!'),
R('Okonomiyaki','おこのみやき','La “pizza” di Osaka che piace a tutti, per 2',`キャベツ|キャベツ|cavolo cappuccio|leafy-green
こむぎこ|小麦粉|farina|sheaf-of-rice
たまご|卵|uovo|egg
ソース|ソース|salsa|jar`,
`キャベツ を きります|キャベツを切ります。|Taglia sottile 300 g di cavolo
こむぎこ と みず を まぜます|小麦粉と水を混ぜます。|Mescola 100 g di farina, 100 ml d’acqua e 2 uova
キャベツ を いれます|キャベツを入れます。|Unisci il cavolo, piano
りょうめん を やきます|両面を焼きます。|Cuoci 5 minuti per lato, a fuoco medio
ソース を かけます|ソースをかけます。|Copri di salsa e maionese`,'Okonomi vuol dire “come ti pare”: mettici quello che hai in frigo.')];
// ---------- songs, written for this app. line: kana split in beats | normal writing | italiano
// a note is kana:step:beats   step = note of the scale (0 = home note, 7 = one octave up), - = rest
export const SONGS=[
{t:'Kon kon, si parte!',jt:'コンコン しゅっぱつ',bpm:148,key:64,ch:'0 5 3 4',
 l:[['あ:4:.5 お:4:.5 い:5:1 そ:4:.5 ら:2:1.5','あおい そら','青い空','Cielo azzurro'],['え:2:.5 き:3:.5 は:4:1 ど:5:.5 こ:4:1.5','えき は どこ','駅はどこ','Dov’è la stazione?'],['こ:4:.5 ん:4:.5 こ:7:1 ん:7:1 い:6:.5 こ:5:.5 う:4:2','こんこん いこう','コンコン行こう','Kon kon, andiamo!'],['き:5:.5 み:5:.5 と:4:1 い:3:.5 っ:3:.5 しょ:2:1 に:0:2','きみ と いっしょ に','君と一緒に','Insieme a te']]},
{t:'Il ramen sotto le stelle',jt:'ほしぞら ラーメン',bpm:126,key:62,ch:'5 3 0 4',
 l:[['よ:2:.5 る:2:.5 の:4:1 ま:5:.5 ち:4:1.5','よる の まち','夜の街','La città di notte'],['ひ:4:.5 か:5:.5 り:7:1 が:5:.5 き:4:.5 れ:2:.5 い:2:1','ひかり が きれい','光がきれい','Le luci sono belle'],['ラ:4:.5 ー:4:.5 メ:7:.5 ン:7:.5 ひ:6:.5 と:5:.5 つ:4:2','ラーメン ひとつ','ラーメンひとつ','Un ramen'],['こ:5:.5 こ:5:.5 ろ:4:1 あ:3:.5 た:2:.5 た:1:1 か:0:2','こころ あたたか','心あたたか','E il cuore si scalda']]},
{t:'La cucina che canta',jt:'うたう キッチン',bpm:138,key:65,ch:'0 4 5 3',
 l:[['き:0:.5 っ:0:.5 て:2:1 ま:4:.5 ぜ:4:.5 て:2:1.5','きって まぜて','切って混ぜて','Taglia, mescola'],['く:4:.5 る:4:.5 く:5:.5 る:5:.5 ま:7:.5 い:6:.5 て:5:1.5','くるくる まいて','くるくる巻いて','Gira gira, arrotola'],['お:7:.5 い:7:.5 し:8:1 い:7:1 ね:5:2','おいしい ね','おいしいね','Che buono, vero?'],['う:5:.5 た:5:.5 い:4:1 ま:3:.5 しょ:2:.5 う:1:1 よ:0:2','うたいましょう よ','歌いましょうよ','Dai, cantiamo!']]},
{t:'A presto, Giappone',jt:'また あう ひ まで',bpm:104,key:60,ch:'0 5 3 4',
 l:[['は:4:.5 な:4:.5 び:5:1 が:4:.5 さ:2:.5 く:2:1','はなび が さく','花火が咲く','Sbocciano i fuochi'],['な:4:.5 つ:5:.5 の:7:1 そ:8:.5 ら:7:1.5','なつ の そら','夏の空','Nel cielo d’estate'],['わ:7:.5 す:7:.5 れ:9:1 な:8:.5 い:7:.5 よ:5:2','わすれない よ','忘れないよ','Non dimenticherò'],['ま:4:.5 た:5:.5 あ:4:1 う:3:.5 ひ:2:.5 ま:1:1 で:0:3','また あう ひ まで','また会う日まで','Fino al giorno in cui ci rivedremo']]}];
// ---------- memory pictures for the letters
const M=t=>Object.fromEntries(t.trim().split('\n').map(l=>[[...l][0],l.slice([...l][0].length+1)]));
export const MNEMO=M(`あ Un’ancora con la corda arrotolata: A
い Due anguille dritte, fianco a fianco: I
う Un orecchio che sente “Uuuh!”: U
え Un elegante che scappa di corsa: E
お Una pallina da golf vicino alla buca: “Oh!”
か Un karateka che spacca un’asse: KA
き Una chiave: “chi” apre? KI
く Il becco del cucù: KU
け Una porta e chi bussa: “Che vuoi?” KE
こ Due conigli sdraiati: KO
さ Un salame appeso a un gancio: SA
し Un amo da pesca nell’acqua, shhh: SHI
す Un’altalena con un nodo, su e giù: SU
せ Una bocca con un dente grosso, seduta: SE
そ Un soffio di vento a zigzag: SO
た Una t e una a piccola: TA
ち Un cinque al contrario che fa cin cin: CHI
つ Un’onda, uno tsunami: TSU
て Una mano tesa: TE
と Un piede con la spina nel dito: “To’!”
な Una suora prega davanti alla croce: NA
に Un ginocchio, “knee” in inglese: NI
ぬ Noodles con il nodo: NU
ね Un gatto (neko) con la coda arricciata: NE
の Il muso del maiale, o un divieto: NO
は Una H e una a: HA
ひ Un sorriso che ride “hi hi”: HI
ふ Il Fuji con le nuvole: FU
へ Una collinetta facile, un “eh”: HE
ほ は con un cappello in più: HO
ま Un’antenna che chiama la mamma: MA
み Il numero 21, la mia età (magari!): MI
む Una mucca col muso e la coda: MU
め Un occhio con le ciglia, un po’ medusa: ME
も Un amo con due vermi, “more fish”: MO
や La testa di uno yak: YA
ゆ Un pesce unico che nuota: YU
よ Uno yo-yo appeso al dito: YO
ら Un rapper che si siede sul 5: RA
り Due canne lungo il ruscello: RI
る Una strada che gira e fa un anello: RU
れ Uno che si piega a remare: RE
ろ Come る, ma senza anello: RO
わ Un cigno che apre l’ala: “wow”, WA
を Uno che cade nell’acqua, “oooh”: O
ん La n scritta in corsivo: N
が か con i due puntini: GA
じ し con i due puntini: JI
ず す con i due puntini: ZU
で て con i due puntini: DE
ば は con i due puntini: BA
ぱ は con il cerchietto: PA
ゃ La や piccola: ki + ya = KYA
ゅ La ゆ piccola: shi + yu = SHU
ょ La よ piccola: chi + yo = CHO
っ La つ piccola: raddoppia la lettera dopo
ア Un’ascia piantata: A
イ Un cavalletto da pittore: I
ウ う con gli spigoli: U
エ Una trave di acciaio, un ascensore: E
オ Un cantante d’opera a braccia aperte: O
カ か senza il puntino: KA
キ き tagliata a metà: KI
ク Il cappello di un cuoco: KU
ケ Una K caduta di lato: KE
コ Due angoli di una cornice: KO
サ Tre sardine su uno spiedo: SA
シ Una faccina che guarda in su, “shi!”: SHI
ス Una gruccia per vestiti: SU
セ せ più semplice: SE
ソ Un ago e un filo per cucire, sew: SO
タ ク con un trattino dentro: TA
チ Una cheerleader a gambe larghe: CHI
ツ Una faccina che guarda in giù: TSU
テ Un palo del telefono: TE
ト Un totem con un ramo: TO
ナ Un narvalo con il corno: NA
ニ Due trattini, e “ni” vuol dire due: NI
ヌ Una bacchetta che infilza un noodle: NU
ネ Un gatto con le zampe aperte: NE
ノ Un solo taglio: no! NO
ハ Un cappello di paglia, haha: HA
ヒ Un tacco alto, heel: HI
フ Il lato del Fuji: FU
ヘ Uguale a へ: HE
ホ Una croce sacra, holy: HO
マ Una mamma che allunga il braccio: MA
ミ Tre missili: MI
ム Una mucca triangolare: MU
メ Una X sulla mappa del tesoro: ME
モ も senza la curva: MO
ヤ や senza un trattino: YA
ユ Un sottomarino, U-boat: YU
ヨ Una E al contrario che fa yoga: YO
ラ Una rana con un cappellino: RA
リ り con gli spigoli: RI
ル Due radici che si aprono: RU
レ Una L che si è reclinata: RE
ロ Una bocca quadrata di un robot: RO
ワ Un bicchiere di vino, wine: WA
ヲ Una フ con un trattino, si usa pochissimo: O
ン Un occhiolino con una riga lunga: N
ガ カ con i due puntini: GA
ジ シ con i due puntini: JI
ズ ス con i due puntini: ZU
デ テ con i due puntini: DE
バ ハ con i due puntini: BA
パ ハ con il cerchietto: PA
ー Una riga che allunga la vocale prima
一 Una riga: uno, ichi
二 Due righe: due, ni
三 Tre righe: tre, san
四 Una finestra con le tende: quattro, yon
五 Un cinque squadrato: go
日 Il sole visto dalla finestra: sole, giorno, hi
月 Una luna con le gambe: luna, tsuki
火 Un falò con le scintille: fuoco, hi
水 Uno schizzo nel fiume: acqua, mizu
木 Un albero con i rami: albero, ki
山 Tre cime: montagna, yama
川 Tre correnti: fiume, kawa
人 Due gambe che camminano: persona, hito
本 Un albero con la radice segnata: origine, libro, hon`);
