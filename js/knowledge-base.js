// Basis pengetahuan: fakta/gejala dan aturan IF-THEN.
const KNOWLEDGE_BASE = {
 symptoms:[
  {code:"G01",group:"Jerawat",label:"Muncul komedo atau jerawat"},
  {code:"G02",group:"Jerawat",label:"Muncul bintik atau benjolan seperti jerawat"},
  {code:"G03",group:"Jerawat",label:"Kulit terasa berminyak"},
  {code:"G04",group:"Iritasi dan gatal",label:"Kulit terasa gatal"},
  {code:"G05",group:"Iritasi dan gatal",label:"Kulit tampak kering, merah, atau bersisik"},
  {code:"G06",group:"Iritasi dan gatal",label:"Keluhan muncul setelah memakai produk atau menyentuh bahan tertentu"},
  {code:"G07",group:"Iritasi dan gatal",label:"Kulit terasa perih atau seperti terbakar"},
  {code:"G08",group:"Ruam melingkar",label:"Ruam berbentuk lingkaran dengan bagian tengah lebih terang"},
  {code:"G09",group:"Ruam melingkar",label:"Ruam berbentuk lingkaran dan bersisik"},
  {code:"G10",group:"Gatal malam hari",label:"Gatal terasa lebih berat pada malam hari"},
  {code:"G11",group:"Gatal malam hari",label:"Gatal atau ruam juga dialami orang yang tinggal/berkontak dekat"},
  {code:"G12",group:"Gatal malam hari",label:"Terdapat bintil atau garis kecil pada sela-sela jari/pergelangan"}
 ],
 rules:[
  {id:"R01",if:["G01","G03"],then:"Pola gejala yang dapat berkaitan dengan jerawat",explanation:"Komedo/jerawat dan kulit berminyak dipilih sebagai fakta yang sesuai dengan aturan ini."},
  {id:"R02",if:["G04","G05","G06"],then:"Pola gejala yang dapat berkaitan dengan dermatitis kontak",explanation:"Gatal, kulit kering/merah/bersisik, serta hubungan dengan paparan produk atau bahan tertentu sesuai dengan aturan ini."},
  {id:"R03",if:["G04","G08","G09"],then:"Pola gejala yang dapat berkaitan dengan infeksi jamur kulit (kurap/tinea)",explanation:"Gatal dan ruam melingkar bersisik menjadi fakta yang diperiksa oleh aturan ini."},
  {id:"R04",if:["G04","G10","G11","G12"],then:"Pola gejala yang dapat berkaitan dengan skabies/kudis",explanation:"Gatal malam hari, kontak dekat dengan orang yang mengalami keluhan, dan bintil/garis kecil menjadi fakta yang diperiksa."}
 ]};