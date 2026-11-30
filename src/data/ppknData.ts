import { PpknIndicatorItem, QuestionItem } from '../types/study';

export const PPKN_REFLEKSI_QUESTIONS: QuestionItem[] = [
  {
    id: 'ppkn-ref-1',
    packetId: 'ppkn-refleksi',
    number: '1',
    category: 'ppkn',
    topic: 'Sengketa Kewenangan & Uji Regulasi',
    difficulty: 'HOTS',
    title: 'Analisis Uji Materiil: Kelompok X (PP) vs Kelompok Y (UU)',
    prompt:
      'Kelompok masyarakat X memohon agar suatu Peraturan Pemerintah (PP) dibatalkan karena bertentangan dengan Undang-Undang, sementara Kelompok Y memohon agar suatu Undang-Undang dibatalkan karena bertentangan dengan UUD NRI Tahun 1945. Lembaga negara manakah yang berwenang mengadili permohonan Kelompok X dan Kelompok Y secara berturut-turut? Jelaskan argumentasi Anda berdasarkan Pasal 24A dan Pasal 24C UUD NRI Tahun 1945!',
    steps: [
      'Identifikasi Objek Permohonan Kelompok X: Peraturan Pemerintah (PP) terhadap Undang-Undang (regulasi di bawah UU). Berdasarkan Pasal 24A ayat (1) UUD NRI Tahun 1945, Mahkamah Agung (MA) berwenang mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang.',
      'Identifikasi Objek Permohonan Kelompok Y: Undang-Undang (UU) terhadap UUD NRI Tahun 1945. Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, Mahkamah Konstitusi (MK) berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap Undang-Undang Dasar.',
      'Kesimpulan Kompetensi Absolut: Kelompok X ditangani oleh Mahkamah Agung (MA), sedangkan Kelompok Y ditangani oleh Mahkamah Konstitusi (MK). Pemisahan ini mencegah tumpang tindih kewenangan yudikatif.',
    ],
    finalAnswer:
      'Berturut-turut: Mahkamah Agung (MA) untuk Kelompok X (Pasal 24A) dan Mahkamah Konstitusi (MK) untuk Kelompok Y (Pasal 24C).',
  },
  {
    id: 'ppkn-ref-2',
    packetId: 'ppkn-refleksi',
    number: '2',
    category: 'ppkn',
    topic: 'HAM & Keadaan Darurat (Non-Derogable Rights)',
    difficulty: 'HOTS',
    title: 'Analisis Penyiksaan Tersangka dalam Keadaan Darurat Keamanan',
    prompt:
      'Dalam situasi penanganan ancaman keamanan nasional, seorang petugas menahan seorang tersangka kejahatan berat dan menyiksanya untuk mengejar pengakuan rahasia demi menyelamatkan banyak orang. Petugas beralasan bahwa keadaan darurat menangguhkan seluruh hak asasi tersangka. Berdasarkan ketentuan Pasal 28I ayat (1) UUD NRI Tahun 1945, apakah tindakan petugas tersebut dapat dibenarkan secara hukum konstitusi? Kemukakan analisis Anda mengenai prinsip non-derogable rights!',
    steps: [
      'Tolok Ukur Konstitusi (Pasal 28I ayat 1 UUD NRI 1945): Menetapkan 7 hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights), meliputi hak untuk hidup, hak untuk tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak untuk tidak diperbudak, hak untuk diakui sebagai pribadi di hadapan hukum, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut.',
      'Analisis Kasus: Meskipun negara berada dalam kondisi darurat keamanan nasional, alasan keadaan darurat hanya dapat membatasi hak-hak tertentu yang bersifat derogable (Pasal 28J ayat 2), seperti kebebasan berkumpul atau bergerak, bukan hak mutlak.',
      'Kesimpulan Hukum: Tindakan petugas menyiksa tersangka TIDAK DAPAT DIBENARKAN dan melanggar konstitusi karena hak untuk tidak disiksa serta hak atas kepastian/peradilan hukum yang adil bersifat non-derogable yang wajib dijunjung tinggi tanpa pengecualian.',
    ],
    finalAnswer:
      'Tidak dapat dibenarkan secara konstitusi karena melanggar Pasal 28I ayat (1) UUD NRI 1945 (hak untuk tidak disiksa termasuk non-derogable rights yang tidak dapat dikurangi dalam kondisi darurat sekalipun).',
  },
  {
    id: 'ppkn-ref-3',
    packetId: 'ppkn-refleksi',
    number: '3',
    category: 'ppkn',
    topic: 'Demokrasi Substantif & Inklusivitas Kebangsaan',
    difficulty: 'HOTS',
    title: 'Evaluasi Pemilihan Ketua OSIS (Partisipasi 98% vs Diskriminasi & Politik Uang)',
    prompt:
      'Pemilihan Ketua OSIS di suatu SMA mencatatkan partisipasi pemilih 98%. Namun, panitia membatasi calon ketua hanya untuk suku mayoritas dengan alasan persatuan, serta ditemukan praktik pembagian barang kepada pemilih. Apakah pemilihan tersebut sudah mencerminkan demokrasi substantif dan pengamalan Pancasila? Langkah konkret apa yang harus diambil oleh generasi solutif untuk mengoreksi kondisi tersebut?',
    steps: [
      'Evaluasi Demokrasi Prosedural vs Substantif: Angka partisipasi 98% baru mencerminkan demokrasi prosedural (tingginya keterlibatan fisik/kuantitas suara). Pemilihan tersebut BELUM mencerminkan demokrasi substantif karena tercemar praktik politik uang (pembagian barang) dan pelanggaran kesetaraan hak politik.',
      'Evaluasi Pengamalan Pancasila: Pembatasan calon ketua berdasarkan suku mayoritas bertentangan dengan Sila ke-3 (Persatuan Indonesia / Bhinneka Tunggal Ika yang menjamin kesetaraan warga sekolah tanpa diskriminasi) dan Sila ke-4 (demokrasi bermoral, mengutamakan musyawarah mufakat, bebas intimidasi/suap, serta dipertanggungjawabkan kepada Tuhan YME).',
      'Langkah Konkret Generasi Solutif: (1) Mencabut aturan diskriminatif dan membuka pencalonan inklusif bagi seluruh siswa yang memenuhi syarat kompetensi; (2) Menindak tegas serta mendiskualifikasi praktik politik uang/pembagian barang dengan edukasi pemilih jujur; (3) Membangun tata tertib kolaboratif yang melibatkan perwakilan siswa secara adil.',
    ],
    finalAnswer:
      'Belum mencerminkan demokrasi substantif maupun pengamalan Pancasila (melanggar Sila ke-3 dan ke-4). Koreksi dilakukan dengan menghapus pembatasan suku yang diskriminatif, menolak politik uang, dan menegakkan aturan pemilihan yang jujur, inklusif, serta kolaboratif.',
  },
];

export const PPKN_DPD_TABLE = [
  {
    fungsi: 'Pengajuan RUU',
    wewenang:
      'Mengajukan RUU kepada DPR terkait otonomi daerah, hubungan pusat-daerah, pembentukan/pemekaran/penggabungan daerah, pengelolaan SDA/ekonomi lainnya, serta perimbangan keuangan pusat-daerah.',
    dampak:
      'Memastikan aspirasi dan kebutuhan hukum spesifik wilayah daerah terakomodasi dalam Program Legislasi Nasional.',
  },
  {
    fungsi: 'Pembahasan RUU',
    wewenang:
      'Ikut membahas RUU yang berkaitan dengan urusan daerah bersama DPR dan Presiden, serta menyusun Daftar Inventaris Masalah (DIM) RUU terkait.',
    dampak:
      'Menjaga agar regulasi nasional tidak merugikan potensi dan hak-hak daerah.',
  },
  {
    fungsi: 'Pemberian Pertimbangan',
    wewenang:
      'Memberikan pertimbangan kepada DPR atas RUU APBN, RUU terkait pajak, pendidikan, dan agama, serta pertimbangan dalam pemilihan anggota BPK.',
    dampak:
      'Membantu DPR melihat dampak alokasi anggaran dan regulasi fiskal/sosial dari perspektif kebutuhan daerah.',
  },
  {
    fungsi: 'Pengawasan & Audit',
    wewenang:
      'Mengawasi pelaksanaan UU Otonomi Daerah, APBN, Pajak, Pendidikan, Agama, serta menerima hasil pemeriksaan keuangan negara dari BPK untuk disampaikan ke DPR.',
    dampak:
      'Menjamin akuntabilitas pelaksanaan kebijakan nasional di tingkat daerah.',
  },
];

export const PPKN_LEMBAGA_TABLE = [
  {
    lembaga: 'Mahkamah Agung (MA)',
    pasal: 'Pasal 24A',
    wewenang:
      'Mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang.',
    fokus: 'Uji Materiil Regulasi Bawah-UU (Perda, Perpres, PP terhadap UU).',
  },
  {
    lembaga: 'Mahkamah Konstitusi (MK)',
    pasal: 'Pasal 24C',
    wewenang:
      'Mengadili tingkat pertama dan terakhir yang putusannya final untuk menguji UU terhadap UUD 1945, memutus sengketa kewenangan lembaga negara, memutus pembubaran partai politik, dan memutus perselisihan hasil pemilu (PHPU).',
    fokus: 'Uji Konstitusionalitas UU & Sengketa Pemilu/Lembaga Negara.',
  },
  {
    lembaga: 'Komisi Yudisial (KY)',
    pasal: 'Pasal 24B',
    wewenang:
      'Mengusulkan pengangkatan Hakim Agung kepada DPR serta menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim.',
    fokus: 'Etika & Integritas Hakim (bukan mengadili perkara pidana/perdata).',
  },
  {
    lembaga: 'Badan Pemeriksa Keuangan (BPK)',
    pasal: 'Pasal 23E',
    wewenang:
      'Memeriksa pengelolaan dan tanggung jawab keuangan negara, serta menyerahkan hasil auditnya kepada DPR, DPD, dan DPRD.',
    fokus:
      'Transparansi & Akuntabilitas Keuangan Negara (menyerahkan LHP ke perwakilan & aparat hukum jika ada indikasi pidana, bukan menjatuhkan vonis).',
  },
];

export const PPKN_URUSAN_ABSOLUT = [
  {
    bidang: 'Pertahanan',
    penjelasan:
      'Pengelolaan TNI dan sistem pertahanan negara dengan membangun, memelihara, mengembangkan, dan menggunakan kekuatan pertahanan berdasarkan prinsip demokrasi, HAM, kesejahteraan umum, lingkungan hidup, hukum nasional/internasional, dan hidup berdampingan secara damai.',
  },
  {
    bidang: 'Keamanan',
    penjelasan: 'Pengelolaan kepolisian nasional dan ketertiban umum skala nasional.',
  },
  {
    bidang: 'Politik Luar Negeri',
    penjelasan: 'Perjanjian internasional dan diplomasi antarnegara.',
  },
  {
    bidang: 'Yustisi',
    penjelasan: 'Sistem peradilan dan perundang-undangan pidana/perdata nasional.',
  },
  {
    bidang: 'Moneter dan Fiskal Nasional',
    penjelasan: 'Pencetakan mata uang, kebijakan suku bunga, dan makroekonomi.',
  },
  {
    bidang: 'Agama',
    penjelasan: 'Penetapan hari besar keagamaan nasional dan penetapan regulasi inti keagamaan.',
  },
];

export const PPKN_KISI_KISI: PpknIndicatorItem[] = [
  // SUMBER 1: 15 Soal
  {
    no: 1,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Bela negara, nasionalisme, Wawasan Nusantara & pertahanan negara',
    indikator: 'Menentukan sikap yang mencerminkan patriotisme dari kasus mahasiswa yang memilih membangun kampung halamannya.',
    levelKognitif: 'C3',
    kesulitan: 'Sedang',
    konsepKunci: 'Patriotisme & pengabdian kepada tanah air.',
    caraMenjawab: [
      'Patriotisme berarti rela berkorban dan mencintai tanah air dengan mengutamakan kemajuan bangsa/daerah daripada keuntungan pribadi semata.',
      'Pilih opsi yang menunjukkan pengabdian nyata membangun daerah asal demi kesejahteraan bersama meskipun ada tawaran karier pribadi lebih besar di luar negeri/kota besar.',
    ],
    contohJawaban: 'Mengabdikan ilmu untuk memajukan kampung halaman sebagai wujud cinta tanah air dan patriotisme.',
  },
  {
    no: 2,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Lembaga negara & kekuasaan kehakiman',
    indikator: 'Mengidentifikasi lembaga yang berwenang memutus sengketa hasil pemilu legislatif.',
    levelKognitif: 'C1',
    kesulitan: 'Mudah',
    konsepKunci: 'Pasal 24C ayat (1) UUD NRI 1945 — Wewenang Mahkamah Konstitusi (MK).',
    caraMenjawab: [
      'Ingat 4 wewenang + 1 kewajiban MK: menguji UU terhadap UUD, sengketa kewenangan lembaga, pembubaran parpol, dan Perselisihan Hasil Pemilihan Umum (PHPU).',
    ],
    contohJawaban: 'Mahkamah Konstitusi (MK).',
  },
  {
    no: 3,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Bela negara, nasionalisme, Wawasan Nusantara & pertahanan negara',
    indikator: 'Menentukan usaha penyelenggaraan pertahanan negara yang sejalan dengan sistem pertahanan semesta dan pendidikan bela negara.',
    levelKognitif: 'C1',
    kesulitan: 'Sedang',
    konsepKunci: 'Sishankamrata (Pasal 30 UUD 1945) & Prinsip Penyelenggaraan Pertahanan.',
    caraMenjawab: [
      'TNI sebagai komponen utama, Polri menjaga kamtibmas, rakyat sebagai komponen cadangan dan pendukung.',
      'Pertahanan diselenggarakan dengan membangun, memelihara, mengembangkan, dan menggunakan kekuatan berdasarkan prinsip demokrasi, HAM, lingkungan hidup, dan hidup berdampingan damai.',
    ],
    contohJawaban: 'Pendidikan kewarganegaraan, pelatihan dasar kemiliteran wajib, pengabdian sesuai profesi, dan penguatan kesadaran bela negara rakyat semesta.',
  },
  {
    no: 4,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Bela negara, nasionalisme, Wawasan Nusantara & pertahanan negara',
    indikator: 'Menentukan bidang Wawasan Nusantara pada kasus ancaman di Perairan Natuna.',
    levelKognitif: 'C2',
    kesulitan: 'Mudah',
    konsepKunci: 'Implementasi Wawasan Nusantara Bidang Pertahanan & Keamanan (Hankam).',
    caraMenjawab: [
      'Ancaman kedaulatan wilayah laut/perbatasan seperti pelanggaran kapal asing di Perairan Natuna termasuk implementasi Wawasan Nusantara di bidang Pertahanan dan Keamanan (Hankam).',
    ],
    contohJawaban: 'Bidang Pertahanan dan Keamanan (Hankam).',
  },
  {
    no: 5,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Bhinneka Tunggal Ika & konflik sosial',
    indikator: 'Mengidentifikasi hal yang bukan merupakan faktor penyebab konflik dalam masyarakat.',
    levelKognitif: 'C2',
    kesulitan: 'Sedang',
    konsepKunci: 'Faktor penyebab konflik vs faktor pendorong integrasi nasional.',
    caraMenjawab: [
      'Faktor penyebab konflik: perbedaan individu/kebudayaan, benturan kepentingan, perubahan sosial yang terlalu cepat, sikap etnosentrisme/primordialisme.',
      'Yang BUKAN faktor penyebab konflik: sikap toleransi, saling menghormati keberagaman, musyawarah mufakat, dan gotong royong.',
    ],
    contohJawaban: 'Sikap toleransi, tenggang rasa, dan penghargaan terhadap kemajemukan budaya.',
  },
  {
    no: 6,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Pancasila (dasar negara, ideologi, pandangan hidup, pengamalan nilai)',
    indikator: 'Menganalisis penyimpangan penyaluran pupuk bersubsidi oleh oknum terhadap nilai keadilan sosial dan integritas.',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: 'Pengamalan Objektif Pancasila & Nilai Keadilan Sosial (Sila ke-5).',
    caraMenjawab: [
      'Oknum pejabat daerah menjual pupuk subsidi murah ke petani kaya dan menyisakan untuk petani miskin menyalahi sumpah jabatan.',
      'Tindakan ini melanggar nilai Keadilan Sosial bagi Seluruh Rakyat Indonesia (Sila ke-5) dalam pengamalan objektif oleh aparatur negara.',
    ],
    contohJawaban: 'Melanggar Sila ke-5 Pancasila (Keadilan Sosial) dan menyalahgunakan wewenang dalam pengamalan objektif negara.',
  },
  {
    no: 7,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Bela negara, nasionalisme, Wawasan Nusantara & pertahanan negara',
    indikator: 'Menentukan contoh sikap berdikari dalam menjaga keutuhan NKRI.',
    levelKognitif: 'C3',
    kesulitan: 'Sedang',
    konsepKunci: 'Berdikari (Berdiri di Atas Kaki Sendiri — Trisakti).',
    caraMenjawab: [
      'Berdikari berarti mandiri secara ekonomi, berdaulat politik, dan berkepribadian dalam budaya.',
      'Contoh nyata: mengurangi ketergantungan impor/pihak asing, mencintai dan memakai produk dalam negeri, serta mengembangkan inovasi karya anak bangsa.',
    ],
    contohJawaban: 'Mengurangi ketergantungan pada produk/pihak asing dan mengoptimalkan karya serta produk dalam negeri.',
  },
  {
    no: 8,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Hak asasi manusia, hak & kewajiban warga negara, kewarganegaraan',
    indikator: 'Menentukan status kewarganegaraan anak dari orang tua berasas ius sanguinis yang lahir di negara berasas ius soli.',
    levelKognitif: 'C3',
    kesulitan: 'Sulit',
    konsepKunci: 'Ius Sanguinis (keturunan) + Ius Soli (tempat lahir) → Bipatride.',
    caraMenjawab: [
      'Dari negara asal orang tua (ius sanguinis), anak memperoleh kewarganegaraan berdasarkan darah/keturunan.',
      'Dari negara tempat lahir (ius soli), anak memperoleh kewarganegaraan berdasarkan wilayah kelahirannya.',
      'Hasilnya anak memiliki kewarganegaraan ganda (Bipatride).',
    ],
    contohJawaban: 'Bipatride (memiliki dwi kewarganegaraan: Negara orang tua dan Negara tempat lahir).',
  },
  {
    no: 9,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Pancasila (dasar negara, ideologi, pandangan hidup, pengamalan nilai)',
    indikator: 'Menentukan sila Pancasila yang dilanggar pada kasus sambungan listrik ilegal.',
    levelKognitif: 'C3',
    kesulitan: 'Sedang',
    konsepKunci: 'Pelanggaran hak publik & keadilan sosial (Sila ke-5).',
    caraMenjawab: [
      'Pencurian/sambungan listrik ilegal merugikan negara dan masyarakat umum yang membayar listrik secara jujur.',
      'Hal ini melanggar kewajiban warga negara serta Sila ke-5 Pancasila (Keadilan Sosial bagi Seluruh Rakyat Indonesia) karena mementingkan diri sendiri di atas hak orang lain.',
    ],
    contohJawaban: 'Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) karena mengambil hak publik secara tidak sah.',
  },
  {
    no: 10,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Pancasila (dasar negara, ideologi, pandangan hidup, pengamalan nilai)',
    indikator: 'Menentukan contoh pengamalan sila kelima Pancasila sebagai puncak kebudayaan.',
    levelKognitif: 'C3',
    kesulitan: 'Sedang',
    konsepKunci: 'Sila ke-5: Gotong royong, keseimbangan hak & kewajiban, tidak boros/hedonis.',
    caraMenjawab: [
      'Cari perilaku yang mencerminkan keseimbangan antara hak dan kewajiban, semangat kekeluargaan/gotong royong, kerja keras, serta menghargai hasil karya orang lain.',
    ],
    contohJawaban: 'Mengutamakan kerja sama dan gotong royong, bersikap adil terhadap sesama, serta menjauhi gaya hidup boros dan pemerasan.',
  },
  {
    no: 11,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Pancasila (dasar negara, ideologi, pandangan hidup, pengamalan nilai)',
    indikator: 'Menjelaskan makna hak milik dalam sila kelima dan Pancasila sebagai way of life.',
    levelKognitif: 'C3',
    kesulitan: 'Sedang',
    konsepKunci: '4 Batasan Negatif Hak Milik Pribadi menurut Sila ke-5.',
    caraMenjawab: [
      'Pancasila mengakui hak milik pribadi tetapi memiliki fungsi sosial.',
      '4 batasan: tidak untuk usaha pemerasan, tidak untuk pemborosan, tidak untuk gaya hidup mewah (hedonisme), dan tidak untuk perbuatan yang merugikan/bertentangan dengan kepentingan umum.',
    ],
    contohJawaban: 'Hak milik pribadi diakui namun tidak boleh digunakan untuk pemerasan, pemborosan, gaya hidup mewah, atau merugikan kepentingan umum.',
  },
  {
    no: 12,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Lembaga negara & kekuasaan kehakiman',
    indikator: 'Mengidentifikasi hal yang bukan merupakan wewenang DPD.',
    levelKognitif: 'C2',
    kesulitan: 'Sulit',
    konsepKunci: 'Batasan Wewenang Legislasi DPD (Pasal 22D UUD 1945).',
    caraMenjawab: [
      'DPD berwenang mengajukan RUU daerah, ikut membahas RUU daerah, memberi pertimbangan APBN/pajak/pendidikan/agama, dan mengawasi pelaksanaan UU terkait.',
      'DPD TIDAK berwenang mengesahkan/menyetujui RUU menjadi UU (itu wewenang DPR bersama Presiden), dan tidak berwenang memutus sengketa hukum atau menjatuhkan Presiden.',
    ],
    contohJawaban: 'Mengesahkan atau memberikan persetujuan akhir atas RUU menjadi Undang-Undang (kewenangan berada di DPR bersama Presiden).',
  },
  {
    no: 13,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Hak asasi manusia, hak & kewajiban warga negara, kewarganegaraan',
    indikator: 'Menentukan hak warga negara atas lingkungan hidup dan pelayanan kesehatan menurut Pasal 28H UUD NRI 1945.',
    levelKognitif: 'C1',
    kesulitan: 'Sedang',
    konsepKunci: 'Bunyi Pasal 28H ayat (1) UUD NRI 1945.',
    caraMenjawab: [
      'Pasal 28H ayat (1): Setiap orang berhak hidup sejahtera lahir dan batin, bertempat tinggal, dan mendapatkan lingkungan hidup yang baik dan sehat serta berhak memperoleh pelayanan kesehatan.',
    ],
    contohJawaban: 'Hak hidup sejahtera lahir batin, tempat tinggal, lingkungan hidup yang baik dan sehat, serta memperoleh pelayanan kesehatan (Pasal 28H ayat 1).',
  },
  {
    no: 14,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Pancasila (dasar negara, ideologi, pandangan hidup, pengamalan nilai)',
    indikator: 'Membedakan contoh pengamalan Pancasila secara objektif dan subjektif.',
    levelKognitif: 'C2',
    kesulitan: 'Sedang',
    konsepKunci: 'Pengamalan Objektif (Negara/Regulasi) vs Subjektif (Individu/Warga).',
    caraMenjawab: [
      'Objektif: dilakukan oleh organ negara/pemerintah dalam pembuatan UU, kebijakan publik, penegakan hukum, dan distribusi bansos.',
      'Subjektif: dilakukan oleh pribadi warga negara dalam perilaku sehari-hari (taat pajak, gotong royong, mengibarkan bendera, menjenguk tetangga sakit).',
    ],
    contohJawaban: 'Objektif: pemerintah menyalurkan bansos secara adil dan membuat UU berdasar Pancasila. Subjektif: warga taat membayar pajak dan bergotong royong.',
  },
  {
    no: 15,
    source: 'Sumber 1 (Base Soal)',
    materiPokok: 'Bela negara, nasionalisme, Wawasan Nusantara & pertahanan negara',
    indikator: 'Menentukan sikap nasionalisme saat kepentingan pribadi bertabrakan dengan kegiatan gotong royong.',
    levelKognitif: 'C3',
    kesulitan: 'Mudah',
    konsepKunci: 'Mengutamakan kepentingan bersama di atas kepentingan pribadi (Studi Kasus Pak Andi).',
    caraMenjawab: [
      'Jika pekerjaan lembur pribadi bersamaan dengan jadwal gotong royong dusun, sikap nasionalisme menuntut mendahulukan gotong royong warga terlebih dahulu lalu menyelesaikan pekerjaan lembur setelahnya.',
    ],
    contohJawaban: 'Mengikuti kegiatan gotong royong warga terlebih dahulu sebagai prioritas kepentingan umum, lalu menyelesaikan lembur pribadi setelahnya.',
  },

  // SUMBER 2: 20 Soal HOTS Analisis
  {
    no: 1,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Hak asasi manusia, hak & kewajiban warga negara, kewarganegaraan',
    indikator: 'Menganalisis pembatasan HAM dalam keadaan darurat berdasarkan Pasal 28J UUD NRI 1945.',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: 'Derogable Rights (Pasal 28J ayat 2 UUD 1945).',
    caraMenjawab: [
      'Pembatasan kebebasan berkumpul, bergerak, atau jam malam saat bencana/darurat adalah SAH dan konstitusional apabila ditetapkan dengan undang-undang demi keamanan, ketertiban umum, dan keselamatan hak hidup warga lainnya.',
    ],
    contohJawaban: 'Pembatasan jam malam/berkumpul saat darurat bencana sah menurut Pasal 28J ayat (2) karena diatur undang-undang untuk ketertiban dan keselamatan umum.',
  },
  {
    no: 2,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Hak asasi manusia, hak & kewajiban warga negara, kewarganegaraan',
    indikator: 'Menganalisis keterkaitan hak dan kewajiban warga negara dalam program jaminan kesehatan.',
    levelKognitif: 'C4',
    kesulitan: 'Sulit',
    konsepKunci: 'Hubungan Timbal Balik (Reciprocal) Pasal 28H ayat (1) & Pasal 23A.',
    caraMenjawab: [
      'Hak pelayanan kesehatan (Pasal 28H) berjalan beriringan dengan kewajiban membayar pajak/iuran JKN-BPJS bagi warga yang mampu (Pasal 23A).',
      'Warga mampu yang sengaja menunggak iuran mengganggu prinsip gotong royong sehingga tidak dapat menuntut hak layanan optimal secara sepihak tanpa menunaikan kewajiban.',
    ],
    contohJawaban: 'Hak pelayanan kesehatan bergantung pada keberlanjutan prinsip gotong royong melalui pemenuhan kewajiban pajak dan iuran bagi warga yang mampu.',
  },
  {
    no: 3,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Hak asasi manusia, hak & kewajiban warga negara, kewarganegaraan',
    indikator: 'Menganalisis pelanggaran hak yang tidak dapat dikurangi dalam keadaan apa pun (Pasal 28I ayat 1).',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: 'Non-Derogable Rights (Hak untuk tidak disiksa & kepastian hukum adil).',
    caraMenjawab: [
      'Penyiksaan tersangka untuk mengejar pengakuan dalam keadaan darurat tetap melanggar konstitusi karena hak untuk tidak disiksa tidak dapat dikurangi dalam keadaan apa pun.',
    ],
    contohJawaban: 'Tindakan penyiksaan oleh aparat melanggar Pasal 28I ayat (1) karena hak untuk tidak disiksa bersifat non-derogable.',
  },
  {
    no: 4,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Lembaga negara & kekuasaan kehakiman',
    indikator: 'Menentukan lembaga yang berwenang menguji peraturan perundang-undangan (MA dan MK).',
    levelKognitif: 'C3',
    kesulitan: 'Sedang',
    konsepKunci: 'Diferensiasi Kompetensi Uji Materiil (MA: bawah-UU vs UU; MK: UU vs UUD).',
    caraMenjawab: [
      'Jika yang diuji Perda/PP/Perpres terhadap UU → Mahkamah Agung (Pasal 24A).',
      'Jika yang diuji UU terhadap UUD 1945 → Mahkamah Konstitusi (Pasal 24C).',
    ],
    contohJawaban: 'MA menguji peraturan di bawah UU terhadap UU; MK menguji UU terhadap UUD NRI 1945.',
  },
  {
    no: 5,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Lembaga negara & kekuasaan kehakiman',
    indikator: 'Menganalisis kedudukan dan fungsi DPD dalam proses legislasi.',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: 'Pasal 22D UUD 1945 & UU No. 17 Tahun 2014.',
    caraMenjawab: [
      'DPD dapat mengajukan RUU terkait otonomi daerah/pusat-daerah/SDA dan ikut membahasnya serta menyusun DIM.',
      'Namun keputusan akhir persetujuan dan pengesahan UU tetap berada pada DPR bersama Presiden.',
    ],
    contohJawaban: 'DPD mengajukan dan ikut membahas RUU urusan daerah serta memberi pertimbangan APBN, tetapi tidak berwenang mengesahkan UU secara mandiri.',
  },
  {
    no: 6,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Lembaga negara & kekuasaan kehakiman',
    indikator: 'Menganalisis peran BPK dalam menindaklanjuti penyimpangan anggaran negara.',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: 'Pasal 23E UUD 1945 — BPK sebagai auditor, bukan lembaga peradilan pidana.',
    caraMenjawab: [
      'BPK memeriksa pengelolaan dan tanggung jawab keuangan negara, lalu menyerahkan Laporan Hasil Pemeriksaan (LHP) kepada DPR, DPD, dan DPRD.',
      'Jika ditemukan indikasi pidana korupsi, BPK menyerahkan temuan kepada aparat penegak hukum, bukan menjatuhkan vonis pidana sendiri.',
    ],
    contohJawaban: 'BPK mengaudit keuangan negara dan menyerahkan LHP ke DPR/DPD/DPRD serta aparat penegak hukum bila ada indikasi pidana, bukan menjatuhkan vonis.',
  },
  {
    no: 7,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Sistem pemerintahan & NKRI (presidensial, checks and balances, otonomi daerah)',
    indikator: 'Menganalisis mekanisme checks and balances pada penetapan Perppu.',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: 'Pasal 22 UUD 1945 — Hak Prerogatif Presiden vs Persetujuan DPR.',
    caraMenjawab: [
      'Dalam kegentingan yang memaksa, Presiden berhak menetapkan Perppu.',
      'Perppu wajib diajukan ke DPR pada masa persidangan berikutnya: jika disetujui menjadi UU, jika ditolak wajib dicabut dan dinyatakan tidak berlaku.',
    ],
    contohJawaban: 'Presiden menetapkan Perppu saat kegentingan memaksa, tetapi wajib mendapat persetujuan DPR pada sidang berikutnya (disetujui jadi UU, ditolak wajib dicabut).',
  },
  {
    no: 8,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Lembaga negara & kekuasaan kehakiman',
    indikator: 'Menentukan kewenangan Komisi Yudisial.',
    levelKognitif: 'C2',
    kesulitan: 'Mudah',
    konsepKunci: 'Pasal 24B UUD 1945 — KY menjaga etika hakim & mengusulkan Hakim Agung.',
    caraMenjawab: [
      'KY berwenang mengusulkan pengangkatan Hakim Agung kepada DPR serta menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim.',
    ],
    contohJawaban: 'Mengusulkan pengangkatan Hakim Agung dan menjaga/menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.',
  },
  {
    no: 9,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Hak asasi manusia, hak & kewajiban warga negara, kewarganegaraan',
    indikator: 'Merumuskan strategi berkelanjutan mengatasi pelanggaran tata tertib sekolah sebagai generasi solutif.',
    levelKognitif: 'C5',
    kesulitan: 'Sulit',
    konsepKunci: 'Budaya Kolaboratif & Keteladanan (bukan sekadar hukuman represif).',
    caraMenjawab: [
      'Evaluasi opsi solusi: hindari tindakan otoriter/diskriminatif; pilih langkah membangun budaya kolaboratif yang melibatkan siswa dalam merumuskan aturan dan keteladanan bersama.',
    ],
    contohJawaban: 'Membangun budaya kolaboratif dengan melibatkan siswa merumuskan kesepakatan tata tertib, sosialisasi persuasif, dan memberi keteladanan.',
  },
  {
    no: 10,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Bela negara, nasionalisme, Wawasan Nusantara & pertahanan negara',
    indikator: 'Menentukan tindakan bela negara nonmiliter dalam menghadapi hoaks di ruang digital.',
    levelKognitif: 'C5',
    kesulitan: 'Sulit',
    konsepKunci: 'Bela Negara Nonmiliter di Ruang Digital (Pasal 27 ayat 3 & Pasal 30).',
    caraMenjawab: [
      'Menghadapi hoaks tidak dengan diam atau membalas ujaran kebencian, melainkan memverifikasi fakta, menyebarkan klarifikasi berbasis data, dan mengedukasi literasi digital.',
    ],
    contohJawaban: 'Memverifikasi kebenaran informasi, menyebarkan klarifikasi berbasis data akurat, dan mengedukasi masyarakat soal literasi digital.',
  },
  {
    no: 11,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Hak asasi manusia, hak & kewajiban warga negara, kewarganegaraan',
    indikator: 'Mengevaluasi sikap yang tepat terhadap pandangan pengingkaran kewajiban membayar pajak.',
    levelKognitif: 'C5',
    kesulitan: 'Sulit',
    konsepKunci: 'Pasal 23A UUD 1945 — Kritik Konstruktif & Akuntabilitas Anggaran.',
    caraMenjawab: [
      'Kekecewaan atas penyalahgunaan anggaran tidak membenarkan boikot pajak (pengingkaran kewajiban).',
      'Sikap konstitusional: tetap jujur membayar pajak sambil aktif mengawasi anggaran publik dan menyalurkan kritik berbasis data melalui jalur konstitusional.',
    ],
    contohJawaban: 'Tetap menunaikan kewajiban pajak secara jujur sambil aktif mengawasi penggunaan anggaran dan menyampaikan kritik berbasis data lewat jalur konstitusional.',
  },
  {
    no: 12,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Demokrasi, pemilu & kebebasan pers',
    indikator: 'Menganalisis kualitas demokrasi substantif dari kasus politik uang dan partisipasi tinggi.',
    levelKognitif: 'C4',
    kesulitan: 'Sulit',
    konsepKunci: 'Demokrasi Prosedural (angka partisipasi) vs Demokrasi Substantif (kualitas/kejujuran).',
    caraMenjawab: [
      'Partisipasi pemilih 85%–98% hanya menggambarkan demokrasi prosedural.',
      'Jika diwarnai politik uang atau intimidasi, berarti demokrasi substantif belum terwujud.',
    ],
    contohJawaban: 'Partisipasi tinggi belum menjamin demokrasi substantif; politik uang dan intimidasi merusak integritas serta kualitas pilihan rakyat.',
  },
  {
    no: 13,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Demokrasi, pemilu & kebebasan pers',
    indikator: 'Menganalisis penggunaan pemungutan suara dalam musyawarah menurut sila keempat.',
    levelKognitif: 'C4',
    kesulitan: 'Sulit',
    konsepKunci: 'Sila ke-4 Pancasila — Musyawarah Mufakat sebagai prioritas, Voting sebagai jalan terakhir.',
    caraMenjawab: [
      'Sila ke-4 mengutamakan musyawarah untuk mufakat dengan akal sehat dan hati nurani.',
      'Voting hanya dipakai sebagai jalan terakhir jika mufakat buntu, dan hasilnya tetap harus dipertanggungjawabkan secara moral kepada Tuhan YME serta menjunjung keadilan.',
    ],
    contohJawaban: 'Mengutamakan musyawarah mufakat; voting hanya ditempuh sebagai jalan terakhir dan keputusannya tetap dipertanggungjawabkan secara moral kepada Tuhan YME.',
  },
  {
    no: 14,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Demokrasi, pemilu & kebebasan pers',
    indikator: 'Menganalisis peran kebebasan pers dan kontrol publik dalam akuntabilitas demokrasi.',
    levelKognitif: 'C4',
    kesulitan: 'Sulit',
    konsepKunci: 'Pasal 28F UUD 1945 — Kebebasan Pers & Perlindungan Kontrol Publik Berbasis Data.',
    caraMenjawab: [
      'Pengungkapan dugaan korupsi oleh pers berbasis data akurat adalah bagian dari fungsi kontrol sosial untuk mencegah korupsi pejabat publik dan dilindungi hukum, bukan pencemaran nama baik sepihak.',
    ],
    contohJawaban: 'Pers yang bebas dan kontrol publik berbasis data merupakan pilar akuntabilitas demokrasi yang dilindungi hukum untuk mencegah penyalahgunaan kekuasaan.',
  },
  {
    no: 15,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Sistem pemerintahan & NKRI (presidensial, checks and balances, otonomi daerah)',
    indikator: 'Menganalisis kedudukan Presiden dalam sistem presidensial terhadap ancaman mosi tidak percaya.',
    levelKognitif: 'C4',
    kesulitan: 'Sulit',
    konsepKunci: 'Karakteristik Sistem Presidensial Indonesia.',
    caraMenjawab: [
      'Presiden dipilih langsung oleh rakyat dengan masa jabatan tetap (fixed term) dan tidak bertanggung jawab kepada DPR.',
      'Karena itu, DPR TIDAK dapat menjatuhkan Presiden melalui mosi tidak percaya (berbeda dengan sistem parlementer).',
    ],
    contohJawaban: 'Dalam sistem presidensial, Presiden tidak bertanggung jawab kepada DPR sehingga tidak dapat dijatuhkan melalui mosi tidak percaya.',
  },
  {
    no: 16,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Sistem pemerintahan & NKRI (presidensial, checks and balances, otonomi daerah)',
    indikator: 'Menentukan urutan mekanisme pemberhentian Presiden dalam masa jabatan (Pasal 7A–7B).',
    levelKognitif: 'C3',
    kesulitan: 'Sulit',
    konsepKunci: 'Alur Impeachment: DPR (2/3 hadir dari min 2/3 anggota) → MK (maks 90 hari) → Sidang Paripurna DPR → MPR (maks 30 hari, hadir min 3/4, setuju min 2/3).',
    caraMenjawab: [
      'Ingat urutan lembaga: (1) Usul pendapat DPR → (2) Pemeriksaan & putusan terbukti oleh MK (≤ 90 hari) → (3) Sidang paripurna DPR meneruskan usul → (4) Keputusan akhir Sidang Paripurna MPR (≤ 30 hari).',
    ],
    contohJawaban: 'DPR mengajukan pendapat (kuorum 2/3, setuju 2/3) → MK memeriksa & memutus (maks 90 hari) → DPR sidang paripurna meneruskan usul → MPR memutus (maks 30 hari, hadir ≥ 3/4, setuju ≥ 2/3).',
  },
  {
    no: 17,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Sistem pemerintahan & NKRI (presidensial, checks and balances, otonomi daerah)',
    indikator: 'Menganalisis batas otonomi daerah berdasarkan urusan pemerintahan absolut dalam NKRI.',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: 'Pasal 18 UUD 1945 & 6 Urusan Pemerintahan Absolut.',
    caraMenjawab: [
      'Daerah dilarang keras membuat kebijakan mandiri pada 6 urusan absolut: Pertahanan, Keamanan, Politik Luar Negeri, Yustisi, Moneter & Fiskal Nasional, dan Agama.',
      'Contoh: Pemda membentuk pasukan bersenjata sendiri atau menjalin pakta pertahanan luar negeri adalah pelanggaran hukum.',
    ],
    contohJawaban: '6 urusan absolut (Pertahanan, Keamanan, Politik Luar Negeri, Yustisi, Moneter/Fiskal, Agama) mutlak menjadi kewenangan Pemerintah Pusat dan tidak boleh diambil alih daerah otonom.',
  },
  {
    no: 18,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Pancasila (dasar negara, ideologi, pandangan hidup, pengamalan nilai)',
    indikator: 'Menganalisis kedudukan Pancasila sebagai dasar negara dan sumber hukum dalam pengujian peraturan.',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: 'Pancasila sebagai Sumber dari Segala Sumber Hukum Negara.',
    caraMenjawab: [
      'Seluruh peraturan perundang-undangan (mulai UUD hingga Perda) harus bersumber dan tidak boleh bertentangan dengan nilai-nilai Pancasila sebagai norma dasar (Grundnorm).',
    ],
    contohJawaban: 'Pancasila berkedudukan sebagai sumber dari segala sumber hukum negara sehingga setiap regulasi wajib selaras dan tidak boleh bertentangan dengan nilai Pancasila.',
  },
  {
    no: 19,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Pancasila (dasar negara, ideologi, pandangan hidup, pengamalan nilai)',
    indikator: 'Menganalisis Pancasila sebagai ideologi terbuka (nilai dasar, instrumental, praksis).',
    levelKognitif: 'C4',
    kesulitan: 'Sedang',
    konsepKunci: '3 Dimensi Nilai Ideologi Terbuka.',
    caraMenjawab: [
      'Nilai Dasar (5 sila) bersifat tetap dan tidak berubah.',
      'Nilai Instrumental (UUD, UU, kebijakan) dan Nilai Praksis (penerapan nyata sehari-hari) berkembang dinamis mengikuti perkembangan zaman.',
    ],
    contohJawaban: 'Sebagai ideologi terbuka, nilai dasar Pancasila bersifat tetap, sedangkan nilai instrumental dan nilai praksisnya dapat berkembang dinamis menjawab tantangan zaman.',
  },
  {
    no: 20,
    source: 'Sumber 2 (Analisis HOTS)',
    materiPokok: 'Pancasila (dasar negara, ideologi, pandangan hidup, pengamalan nilai)',
    indikator: 'Menganalisis kasus diskriminasi berdasarkan Pancasila sebagai pandangan hidup dan Bhinneka Tunggal Ika.',
    levelKognitif: 'C4',
    kesulitan: 'Sulit',
    konsepKunci: 'Inklusivitas Kebangsaan & Persamaan Kedudukan Warga.',
    caraMenjawab: [
      'Pembatasan hak berdasarkan suku/agama/golongan mayoritas (misalnya syarat ketua OSIS hanya suku tertentu) bertentangan dengan Sila ke-2, Sila ke-3, dan prinsip Bhinneka Tunggal Ika.',
    ],
    contohJawaban: 'Diskriminasi berdasarkan suku mayoritas melanggar prinsip Bhinneka Tunggal Ika serta Sila ke-2 dan ke-3 Pancasila karena mengingkari persamaan kedudukan warga.',
  },
];
