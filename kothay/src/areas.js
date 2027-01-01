// The upazilas and city thanas of each district, in the order of home/map/<district>.json: a number here is the number there, as in the
// address #at-dhaka-10. An owner's area is one of these, and each has a page of its own once enough places stand in it
const RAW = `
bagerhat|Bagerhat Sadar=বাগেরহাট সদর|Chitalmari=চিতলমারী|Fakirhat=ফকিরহাট|Kachua=কচুয়া|Mollahat=মোল্লাহাট|Mongla=মোংলা|Morrelganj=মোড়েলগঞ্জ|Rampal=রামপাল|Sarankhola=শরণখোলা
bandarban|Alikadam=আলীকদম|Bandarban Sadar=বান্দরবান সদর|Lama=লামা|Naikhongchhari=নাইক্ষ্যংছড়ি|Rowangchhari=রোয়াংছড়ি|Ruma=রুমা|Thanchi=থানচি
barguna|Amtali=আমতলী|Bamna=বামনা|Barguna Sadar=বরগুনা সদর|Betagi=বেতাগী|Patharghata=পাথরঘাটা
barishal|Agailjhara=আগৈলঝাড়া|Babuganj=বাবুগঞ্জ|Bakerganj=বাকেরগঞ্জ|Banaripara=বানারীপাড়া|Barishal Sadar=বরিশাল সদর|Gaurnadi=গৌরনদী|Hizla=হিজলা|Mehendiganj=মেহেন্দিগঞ্জ|Muladi=মুলাদী|Wazirpur=উজিরপুর
bhola|Bhola Sadar=ভোলা সদর|Burhanuddin=বোরহানউদ্দিন|Char Fasson=চরফ্যাশন|Daulatkhan=দৌলতখান|Lalmohan=লালমোহন|Manpura=মনপুরা|Tazumuddin=তজুমদ্দিন
bogura|Adamdighi=আদমদীঘি|Bogura Sadar=বগুড়া সদর|Dhunat=ধুনট|Dhupchanchia=দুপচাঁচিয়া|Gabtali=গাবতলী|Kahaloo=কাহালু|Nandigram=নন্দীগ্রাম|Sariakandi=সারিয়াকান্দি|Shajahanpur=শাজাহানপুর|Sherpur=শেরপুর|Shibganj=শিবগঞ্জ|Sonatola=সোনাতলা
brahmanbaria|Akhaura=আখাউড়া|Ashuganj=আশুগঞ্জ|Bancharampur=বাঞ্ছারামপুর|Bijoynagar=বিজয়নগর|Brahmanbaria Sadar=ব্রাহ্মণবাড়িয়া সদর|Kasba=কসবা|Nabinagar=নবীনগর|Nasirnagar=নাসিরনগর|Sarail=সরাইল
chandpur|Chandpur Sadar=চাঁদপুর সদর|Faridganj=ফরিদগঞ্জ|Haimchar=হাইমচর|Hajiganj=হাজীগঞ্জ|Kachua=কচুয়া|Matlab Dakshin=মতলব দক্ষিণ|Matlab Uttar=মতলব উত্তর|Shahrasti=শাহরাস্তি
chapainawabganj|Bholahat=ভোলাহাট|Chapainawabganj Sadar=চাঁপাইনবাবগঞ্জ সদর|Gomastapur=গোমস্তাপুর|Nachole=নাচোল|Shibganj=শিবগঞ্জ
chattogram|Anowara=আনোয়ারা|Bakalia=বাকলিয়া|Banshkhali=বাঁশখালী|Bayejid Bostami=বায়েজিদ বোস্তামী|Boalkhali=বোয়ালখালী|Chandanaish=চন্দনাইশ|Chandgaon=চান্দগাঁও|Double Mooring=ডবলমুরিং|Fatikchhari=ফটিকছড়ি|Halishahar=হালিশহর|Hathazari=হাটহাজারী|Khulshi=খুলশী|Kotwali=কোতোয়ালি|Lohagara=লোহাগাড়া|Mirsharai=মীরসরাই|Pahartali=পাহাড়তলী|Panchlaish=পাঁচলাইশ|Patenga=পতেঙ্গা|Patiya=পটিয়া|Port=বন্দর|Rangunia=রাঙ্গুনিয়া|Raozan=রাউজান|Sandwip=সন্দ্বীপ|Satkania=সাতকানিয়া|Sitakunda=সীতাকুণ্ড
chuadanga|Alamdanga=আলমডাঙ্গা|Chuadanga Sadar=চুয়াডাঙ্গা সদর|Damurhuda=দামুড়হুদা|Jibannagar=জীবননগর
coxs-bazar|Chakaria=চকরিয়া|Cox's Bazar Sadar=কক্সবাজার সদর|Kutubdia=কুতুবদিয়া|Maheshkhali=মহেশখালী|Pekua=পেকুয়া|Ramu=রামু|Teknaf=টেকনাফ|Ukhia=উখিয়া
cumilla|Adarsha Sadar=আদর্শ সদর|Barura=বরুড়া|Brahmanpara=ব্রাহ্মণপাড়া|Burichong=বুড়িচং|Chandina=চান্দিনা|Chauddagram=চৌদ্দগ্রাম|Daudkandi=দাউদকান্দি|Debidwar=দেবীদ্বার|Homna=হোমনা|Laksam=লাকসাম|Manoharganj=মনোহরগঞ্জ|Meghna=মেঘনা|Muradnagar=মুরাদনগর|Nangalkot=নাঙ্গলকোট|Sadar Dakshin=সদর দক্ষিণ|Titas=তিতাস
dhaka|Adabor=আদাবর|Badda=বাড্ডা|Bangshal=বংশাল|Biman Bandar=বিমানবন্দর|Cantonment=ক্যান্টনমেন্ট|Chak Bazar=চকবাজার|Dakshinkhan=দক্ষিণখান|Darus Salam=দারুস সালাম|Demra=ডেমরা|Dhamrai=ধামরাই|Dhanmondi=ধানমন্ডি|Dohar=দোহার|Gendaria=গেন্ডারিয়া|Gulshan=গুলশান|Hazaribagh=হাজারীবাগ|Jatrabari=যাত্রাবাড়ী|Kadamtali=কদমতলী|Kafrul=কাফরুল|Kalabagan=কলাবাগান|Kamrangir Char=কামরাঙ্গীরচর|Keraniganj=কেরানীগঞ্জ|Khilgaon=খিলগাঁও|Khilkhet=খিলক্ষেত|Kotwali=কোতোয়ালি|Lalbagh=লালবাগ|Mirpur=মিরপুর|Mohammadpur=মোহাম্মদপুর|Motijheel=মতিঝিল|Nawabganj=নবাবগঞ্জ|New Market=নিউ মার্কেট|Pallabi=পল্লবী|Paltan=পল্টন|Ramna=রমনা|Rampura=রামপুরা|Sabujbagh=সবুজবাগ|Savar=সাভার|Shah Ali=শাহ আলী|Shahbagh=শাহবাগ|Sher-e-Bangla Nagar=শেরে বাংলা নগর|Shyampur=শ্যামপুর|Sutrapur=সূত্রাপুর|Tejgaon=তেজগাঁও|Tejgaon Industrial Area=তেজগাঁও শিল্পাঞ্চল|Turag=তুরাগ|Uttar Khan=উত্তরখান|Uttara=উত্তরা
dinajpur|Biral=বিরল|Birampur=বিরামপুর|Birganj=বীরগঞ্জ|Bochaganj=বোচাগঞ্জ|Chirirbandar=চিরিরবন্দর|Dinajpur Sadar=দিনাজপুর সদর|Fulbari=ফুলবাড়ী|Ghoraghat=ঘোড়াঘাট|Hakimpur=হাকিমপুর|Kaharole=কাহারোল|Khansama=খানসামা|Nawabganj=নবাবগঞ্জ|Parbatipur=পার্বতীপুর
faridpur|Alfadanga=আলফাডাঙ্গা|Bhanga=ভাঙ্গা|Boalmari=বোয়ালমারী|Charbhadrasan=চরভদ্রাসন|Faridpur Sadar=ফরিদপুর সদর|Madhukhali=মধুখালী|Nagarkanda=নগরকান্দা|Sadarpur=সদরপুর|Saltha=সালথা
feni|Chhagalnaiya=ছাগলনাইয়া|Daganbhuiyan=দাগনভূঞা|Feni Sadar=ফেনী সদর|Fulgazi=ফুলগাজী|Parshuram=পরশুরাম|Sonagazi=সোনাগাজী
gaibandha|Fulchhari=ফুলছড়ি|Gaibandha sadar=গাইবান্ধা সদর|Gobindaganj=গোবিন্দগঞ্জ|Palashbari=পলাশবাড়ী|Sadullapur=সাদুল্লাপুর|Saghatta=সাঘাটা|Sundarganj=সুন্দরগঞ্জ
gazipur|Gazipur Sadar=গাজীপুর সদর|Kaliakair=কালিয়াকৈর|Kaliganj=কালীগঞ্জ|Kapasia=কাপাসিয়া|Sreepur=শ্রীপুর
gopalganj|Gopalganj Sadar=গোপালগঞ্জ সদর|Kashiani=কাশিয়ানী|Kotalipara=কোটালীপাড়া|Muksudpur=মুকসুদপুর|Tungipara=টুঙ্গিপাড়া
habiganj|Ajmiriganj=আজমিরীগঞ্জ|Bahubal=বাহুবল|Baniachang=বানিয়াচং|Chunarughat=চুনারুঘাট|Habiganj Sadar=হবিগঞ্জ সদর|Lakhai=লাখাই|Madhabpur=মাধবপুর|Nabiganj=নবীগঞ্জ
jamalpur|Bakshiganj=বকশীগঞ্জ|Dewanganj=দেওয়ানগঞ্জ|Islampur=ইসলামপুর|Jamalpur Sadar=জামালপুর সদর|Madarganj=মাদারগঞ্জ|Melandaha=মেলান্দহ|Sarishabari=সরিষাবাড়ী
jashore|Abhaynagar=অভয়নগর|Bagherpara=বাঘারপাড়া|Chaugachha=চৌগাছা|Jhikargachha=ঝিকরগাছা|Keshabpur=কেশবপুর|Jashore Sadar=যশোর সদর|Manirampur=মণিরামপুর|Sharsha=শার্শা
jhalokathi|Jhalokati Sadar=ঝালকাঠি সদর|Kanthalia=কাঠালিয়া|Nalchity=নলছিটি|Rajapur=রাজাপুর
jhenaidah|Harinakunda=হরিণাকুন্ডু|Jhenaidah Sadar=ঝিনাইদহ সদর|Kaliganj=কালীগঞ্জ|Kotchandpur=কোটচাঁদপুর|Maheshpur=মহেশপুর|Shailkupa=শৈলকুপা
joypurhat|Akkelpur=আক্কেলপুর|Joypurhat Sadar=জয়পুরহাট সদর|Kalai=কালাই|Khetlal=ক্ষেতলাল|Panchbibi=পাঁচবিবি
khagrachhari|Dighinala=দীঘিনালা|Khagrachhari Sadar=খাগড়াছড়ি সদর|Lakshmichhari=লক্ষ্মীছড়ি|Mahalchhari=মহালছড়ি|Manikchhari=মানিকছড়ি|Matiranga=মাটিরাঙ্গা|Panchhari=পানছড়ি|Ramgarh=রামগড়
khulna|Batiaghata=বটিয়াঘাটা|Dacope=দাকোপ|Daulatpur=দৌলতপুর|Dighalia=দিঘলিয়া|Dumuria=ডুমুরিয়া|Khalishpur=খালিশপুর|Khan Jahan Ali=খানজাহান আলী|Khulna Sadar=খুলনা সদর|Koyra=কয়রা|Paikgachha=পাইকগাছা|Phultala=ফুলতলা|Rupsa=রূপসা|Sonadanga=সোনাডাঙ্গা|Terokhada=তেরখাদা
kishoreganj|Austagram=অষ্টগ্রাম|Bajitpur=বাজিতপুর|Bhairab=ভৈরব|Hossainpur=হোসেনপুর|Itna=ইটনা|Karimganj=করিমগঞ্জ|Katiadi=কটিয়াদী|Kishoreganj Sadar=কিশোরগঞ্জ সদর|Kuliarchar=কুলিয়ারচর|Mithamain=মিঠামইন|Nikli=নিকলী|Pakundia=পাকুন্দিয়া|Tarail=তাড়াইল
kurigram|Bhurungamari=ভূরুঙ্গামারী|Char Rajibpur=চর রাজিবপুর|Chilmari=চিলমারী|Kurigram Sadar=কুড়িগ্রাম সদর|Nageshwari=নাগেশ্বরী|Phulbari=ফুলবাড়ী|Rajarhat=রাজারহাট|Raumari=রৌমারী|Ulipur=উলিপুর
kushtia|Bheramara=ভেড়ামারা|Daulatpur=দৌলতপুর|Khoksa=খোকসা|Kumarkhali=কুমারখালী|Kushtia Sadar=কুষ্টিয়া সদর|Mirpur=মিরপুর
lakshmipur|Kamalnagar=কমলনগর|Lakshmipur Sadar=লক্ষ্মীপুর সদর|Ramganj=রামগঞ্জ|Ramgati=রামগতি|Roypur=রায়পুর
lalmonirhat|Aditmari=আদিতমারী|Hatibandha=হাতীবান্ধা|Kaliganj=কালীগঞ্জ|Lalmonirhat Sadar=লালমনিরহাট সদর|Patgram=পাটগ্রাম
madaripur|Kalkini=কালকিনি|Madaripur Sadar=মাদারীপুর সদর|Rajoir=রাজৈর|Shibchar=শিবচর
magura|Magura Sadar=মাগুরা সদর|Mohammadpur=মহম্মদপুর|Shalikha=শালিখা|Sreepur=শ্রীপুর
manikganj|Daulatpur=দৌলতপুর|Ghior=ঘিওর|Harirampur=হরিরামপুর|Manikganj Sadar=মানিকগঞ্জ সদর|Saturia=সাটুরিয়া|Shibalaya=শিবালয়|Singair=সিঙ্গাইর
meherpur|Gangni=গাংনী|Meherpur Sadar=মেহেরপুর সদর|Mujibnagar=মুজিবনগর
moulvibazar|Barlekha=বড়লেখা|Juri=জুড়ী|Kamalganj=কমলগঞ্জ|Kulaura=কুলাউড়া|Moulvibazar Sadar=মৌলভীবাজার সদর|Rajnagar=রাজনগর|Sreemangal=শ্রীমঙ্গল
munshiganj|Gazaria=গজারিয়া|Lohajang=লৌহজং|Munshiganj Sadar=মুন্সীগঞ্জ সদর|Serajdikhan=সিরাজদিখান|Sreenagar=শ্রীনগর|Tongibari=টংগিবাড়ী
mymensingh|Bhaluka=ভালুকা|Dhobaura=ধোবাউড়া|Fulbaria=ফুলবাড়ীয়া|Gaffargaon=গফরগাঁও|Gauripur=গৌরীপুর|Haluaghat=হালুয়াঘাট|Ishwarganj=ঈশ্বরগঞ্জ|Muktagachha=মুক্তাগাছা|Mymensingh Sadar=ময়মনসিংহ সদর|Nandail=নান্দাইল|Phulpur=ফুলপুর|Trishal=ত্রিশাল
naogaon|Atrai=আত্রাই|Badalgachhi=বদলগাছী|Dhamoirhat=ধামইরহাট|Mahadebpur=মহাদেবপুর|Manda=মান্দা|Naogaon Sadar=নওগাঁ সদর|Niamatpur=নিয়ামতপুর|Patnitala=পত্নীতলা|Porsha=পোরশা|Raninagar=রাণীনগর|Sapahar=সাপাহার
narail|Kalia=কালিয়া|Lohagara=লোহাগড়া|Narail Sadar=নড়াইল সদর
narayanganj|Araihazar=আড়াইহাজার|Bandar=বন্দর|Narayanganj Sadar=নারায়ণগঞ্জ সদর|Rupganj=রূপগঞ্জ|Sonargaon=সোনারগাঁও
narsingdi|Belabo=বেলাবো|Manohardi=মনোহরদী|Narsingdi Sadar=নরসিংদী সদর|Palash=পলাশ|Roypura=রায়পুরা|Shibpur=শিবপুর
natore|Bagatipara=বাগাতিপাড়া|Baraigram=বড়াইগ্রাম|Gurudaspur=গুরুদাসপুর|Lalpur=লালপুর|Natore Sadar=নাটোর সদর|Singra=সিংড়া
netrokona|Atpara=আটপাড়া|Barhatta=বারহাট্টা|Durgapur=দুর্গাপুর|Kalmakanda=কলমাকান্দা|Kendua=কেন্দুয়া|Khaliajuri=খালিয়াজুড়ি|Madan=মদন|Mohanganj=মোহনগঞ্জ|Netrokona Sadar=নেত্রকোণা সদর|Purbadhala=পূর্বধলা
nilphamari|Dimla=ডিমলা|Domar=ডোমার|Jaldhaka=জলঢাকা|Kishoreganj=কিশোরগঞ্জ|Nilphamari Sadar=নীলফামারী সদর|Saidpur=সৈয়দপুর
noakhali|Begumganj=বেগমগঞ্জ|Chatkhil=চাটখিল|Companiganj=কোম্পানীগঞ্জ|Hatiya=হাতিয়া|Kabirhat=কবিরহাট|Noakhali Sadar=নোয়াখালী সদর|Senbagh=সেনবাগ|Sonaimuri=সোনাইমুড়ি|Subarnachar=সুবর্ণচর
pabna|Atgharia=আটঘরিয়া|Bera=বেড়া|Bhangura=ভাঙ্গুড়া|Chatmohar=চাটমোহর|Faridpur=ফরিদপুর|Ishwardi=ঈশ্বরদী|Pabna Sadar=পাবনা সদর|Santhia=সাঁথিয়া|Sujanagar=সুজানগর
panchagarh|Atwari=আটোয়ারী|Boda=বোদা|Debiganj=দেবীগঞ্জ|Panchagarh Sadar=পঞ্চগড় সদর|Tentulia=তেঁতুলিয়া
patuakhali|Bauphal=বাউফল|Dashmina=দশমিনা|Dumki=দুমকি|Galachipa=গলাচিপা|Kalapara=কলাপাড়া|Mirzaganj=মির্জাগঞ্জ|Patuakhali Sadar=পটুয়াখালী সদর
pirojpur|Bhandaria=ভান্ডারিয়া|Kawkhali=কাউখালী|Mathbaria=মঠবাড়িয়া|Nazirpur=নাজিরপুর|Nesarabad=নেছারাবাদ|Pirojpur Sadar=পিরোজপুর সদর|Zianagar=জিয়ানগর
rajbari|Baliakandi=বালিয়াকান্দি|Goalanda=গোয়ালন্দ|Kalukhali=কালুখালী|Pangsha=পাংশা|Rajbari Sadar=রাজবাড়ী সদর
rajshahi|Bagha=বাঘা|Baghmara=বাগমারা|Boalia=বোয়ালিয়া|Charghat=চারঘাট|Durgapur=দুর্গাপুর|Godagari=গোদাগাড়ী|Matihar=মতিহার|Mohanpur=মোহনপুর|Paba=পবা|Puthia=পুঠিয়া|Rajpara=রাজপাড়া|Shah Makhdum=শাহ মখদুম|Tanore=তানোর
rangamati|Baghai Chhari=বাঘাইছড়ি|Barkal=বরকল|Belaichhari=বিলাইছড়ি|Juraichhari=জুরাছড়ি|Kaptai=কাপ্তাই|Kawkhali=কাউখালী|Langadu=লংগদু|Naniarchar=নানিয়ারচর|Rajasthali=রাজস্থলী|Rangamati Sadar=রাঙ্গামাটি সদর
rangpur|Badarganj=বদরগঞ্জ|Gangachara=গংগাচড়া|Kaunia=কাউনিয়া|Mithapukur=মিঠাপুকুর|Pirgachha=পীরগাছা|Pirganj=পীরগঞ্জ|Rangpur Sadar=রংপুর সদর|Taraganj=তারাগঞ্জ
satkhira|Assasuni=আশাশুনি|Debhata=দেবহাটা|Kalaroa=কলারোয়া|Kaliganj=কালীগঞ্জ|Satkhira Sadar=সাতক্ষীরা সদর|Shyamnagar=শ্যামনগর|Tala=তালা
shariatpur|Bhedarganj=ভেদরগঞ্জ|Damudya=ডামুড্যা|Gosairhat=গোসাইরহাট|Naria=নড়িয়া|Shariatpur Sadar=শরীয়তপুর সদর|Zajira=জাজিরা
sherpur|Jhenaigati=ঝিনাইগাতী|Nakla=নকলা|Nalitabari=নালিতাবাড়ী|Sherpur Sadar=শেরপুর সদর|Sreebardi=শ্রীবরদী
sirajganj|Belkuchi=বেলকুচি|Chauhali=চৌহালী|Kamarkhanda=কামারখন্দ|Kazipur=কাজিপুর|Royganj=রায়গঞ্জ|Shahjadpur=শাহজাদপুর|Sirajganj Sadar=সিরাজগঞ্জ সদর|Tarash=তাড়াশ|Ullahpara=উল্লাপাড়া
sunamganj|Bishwamvarpur=বিশ্বম্ভরপুর|Chhatak=ছাতক|Derai=দিরাই|Dharampasha=ধর্মপাশা|Dowarabazar=দোয়ারাবাজার|Jagannathpur=জগন্নাথপুর|Jamalganj=জামালগঞ্জ|Shantiganj=শান্তিগঞ্জ|Sulla=শাল্লা|Sunamganj Sadar=সুনামগঞ্জ সদর|Tahirpur=তাহিরপুর
sylhet|Balaganj=বালাগঞ্জ|Beanibazar=বিয়ানীবাজার|Bishwanath=বিশ্বনাথ|Companiganj=কোম্পানীগঞ্জ|Dakshin Surma=দক্ষিণ সুরমা|Fenchuganj=ফেঞ্চুগঞ্জ|Golapganj=গোলাপগঞ্জ|Gowainghat=গোয়াইনঘাট|Jaintiapur=জৈন্তাপুর|Kanaighat=কানাইঘাট|Sylhet Sadar=সিলেট সদর|Zakiganj=জকিগঞ্জ
tangail|Basail=বাসাইল|Bhuapur=ভূঞাপুর|Delduar=দেলদুয়ার|Dhanbari=ধনবাড়ী|Ghatail=ঘাটাইল|Gopalpur=গোপালপুর|Kalihati=কালিহাতী|Madhupur=মধুপুর|Mirzapur=মির্জাপুর|Nagarpur=নাগরপুর|Sakhipur=সখিপুর|Tangail Sadar=টাঙ্গাইল সদর
thakurgaon|Baliadangi=বালিয়াডাঙ্গী|Haripur=হরিপুর|Pirganj=পীরগঞ্জ|Ranisankail=রাণীশংকৈল|Thakurgaon Sadar=ঠাকুরগাঁও সদর`;

export const AREAS = Object.fromEntries(RAW.trim().split("\n").map((line) => {
  const [district, ...names] = line.split("|");
  return [district, names.map((n) => {
    const [en, bn] = n.split("=");
    return { slug: en.toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), en, bn };
  })];
}));
