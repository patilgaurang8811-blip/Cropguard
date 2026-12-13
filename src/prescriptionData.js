// ============================================================
// CROPGUARD AGRONOMIC PRESCRIPTION & DOSAGE REPOSITORY
// Formatted for Indian Krishi Seva Kendras & Agriculture Centers
// Technical chemical molecules, bio-fungicides & standard CIBRC dosages
// ============================================================

export const PRESCRIPTION_DATABASE = {
  // ------------------------------------------------------------
  // TOMATO & POTATO BLIGHTS & LEAF SPOTS
  // ------------------------------------------------------------
  "early blight": {
    diseaseEn: "Early Blight (Alternaria solani)",
    diseaseHi: "अगेती झुलसा (अल्टरनेरिया सोलानी)",
    diseaseMr: "लवकर येणारा करपा (अल्टरनेरिया सोलानी)",
    schedule: [
      {
        category: "Contact Fungicide",
        categoryHi: "स्पर्शजन्य बफूंदनाशक",
        categoryMr: "स्पर्शजन्य बुरशीनाशक",
        molecule: "Mancozeb 75% WP (Dithane M-45 / Indofil M-45)",
        moleculeHi: "मैंकोजेब 75% डब्ल्यूपी (डाइथेन एम-45)",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी (डायथेन एम-४५)",
        dosage: "2.5 g / Liter water (500 g / acre)",
        dosageHi: "2.5 ग्राम / लीटर पानी (500 ग्राम / एकड़)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (५०० ग्रॅम / एकर)",
        timing: "Foliar spray at initial onset of concentric brown rings. Thorough foliage coverage.",
        timingHi: "पत्तियों पर भूरे छल्ले दिखने पर तुरंत छिड़काव करें। पत्तों को अच्छी तरह भिगोएं।",
        timingMr: "पानांवर गोल तपकिरी कडे दिसताच तत्काळ फवारणी करावी. संपूर्ण झाडावर समान फवारणी करावी."
      },
      {
        category: "Systemic Curative",
        categoryHi: "अंतःप्रवाही बफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top)",
        moleculeHi: "एज़ोक्सीस्ट्रोबिन 18.2% + डाइफेनोकोनाज़ोल 11.4% एससी (एमिस्टार टॉप)",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन १८.२% + डायफेनोकोनॅझोल ११.४% एससी (अमिस्टार टॉप)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Curative spray if lesions spread to upper leaves. Repeat in 12-14 days.",
        timingHi: "यदि रोग ऊपरी पत्तियों में फैले तो छिड़काव करें। 12-14 दिन बाद दोहराएं।",
        timingMr: "रोग वरच्या पानांवर पसरल्यास उपचारात्मक फवारणी करावी. १२-१४ दिवसांनी पुन्हा मारावे."
      },
      {
        category: "Organic / Bio-Agent",
        categoryHi: "जैविक बफूंदनाशक",
        categoryMr: "जैविक बुरशीनाशक",
        molecule: "Trichoderma viride 1.5% WP or Harzianum",
        moleculeHi: "ट्राइकोडर्मा विरिडी 1.5% डब्ल्यूपी",
        moleculeMr: "ट्रायकोडर्मा व्हिरिडी १.५% डब्ल्यूपी",
        dosage: "5.0 g / Liter water (1 kg / acre soil/foliar)",
        dosageHi: "5.0 ग्राम / लीटर पानी (1 किग्रा / एकड़)",
        dosageMr: "५.० ग्रॅम / लिटर पाणी (१ किलो / एकर)",
        timing: "Preventative spray or soil root drenching to build systemic fungal resistance.",
        timingHi: "रोग रोकथाम हेतु पत्तियों व जड़ क्षेत्र में ड्रेंचिंग करें।",
        timingMr: "रोग प्रतिबंधासाठी पानांवर फवारणी किंवा मुळांशी ड्रेन्चिंग करावी."
      }
    ],
    precautions: [
      "Prune and destroy infected lower leaves touching damp soil.",
      "Avoid overhead sprinkler irrigation; prefer drip lines to keep canopy dry.",
      "Maintain a 14-day safety waiting period between chemical spray and fruit harvesting."
    ],
    precautionsHi: [
      "मिट्टी छूने वाले रोगग्रस्त निचले पत्तों को काटकर नष्ट करें।",
      "फव्वारा सिंचाई से बचें; पत्तों को सूखा रखने के लिए ड्रिप का उपयोग करें।",
      "दवा छिड़काव और फल तुड़ाई के बीच 14 दिन का अंतर अवश्य रखें।"
    ],
    precautionsMr: [
      "जमिनीला टेकलेली रोगट खालची पाने छाटून जाळून किंवा पुरून टाकावीत.",
      "तुषार सिंचन टाळावे; पाने सुकी राहण्यासाठी ठिबक सिंचनाचा वापर करावा.",
      "रासायनिक फवारणी आणि फळ तोडणीमध्ये १४ दिवसांचा सुरक्षित कालावधी ठेवावा."
    ]
  },

  "late blight": {
    diseaseEn: "Late Blight (Phytophthora infestans)",
    diseaseHi: "पछेती झुलसा (फाइटोफ्थोरा इनफेस्टांस)",
    diseaseMr: "उशिरा येणारा करपा / लेट ब्लाइट (फायटोप्थोरा)",
    schedule: [
      {
        category: "Systemic + Contact",
        categoryHi: "संयुक्त अंतःप्रवाही बफूंदनाशक",
        categoryMr: "संयुक्त आंतरप्रवाही बुरशीनाशक",
        molecule: "Metalaxyl 8% + Mancozeb 64% WP (Ridomil Gold MZ)",
        moleculeHi: "मेटालेक्सिल 8% + मैंकोजेब 64% डब्ल्यूपी (रिडोमिल गोल्ड)",
        moleculeMr: "मेटॅलॅक्सिल ८% + मॅन्कोझेब ६४% डब्ल्यूपी (रिडोमिल गोल्ड)",
        dosage: "2.5 g / Liter water (500 g / acre)",
        dosageHi: "2.5 ग्राम / लीटर पानी (500 ग्राम / एकड़)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (५०० ग्रॅम / एकर)",
        timing: "Immediate application upon seeing water-soaked dark lesions in cool, humid weather.",
        timingHi: "ठंडे व नम मौसम में काले पानीदार धब्बे दिखते ही तत्काल छिड़कें।",
        timingMr: "थंड व दमट हवामानात काळपट पाणथळ डाग दिसताच त्वरित फवारणी करावी."
      },
      {
        category: "Curative Anti-Oomycete",
        categoryHi: "तीव्र रोगनाशक",
        categoryMr: "तीव्र रोगनाशक आंतरप्रवाही",
        molecule: "Cymoxanil 8% + Mancozeb 64% WP (Curzate M8)",
        moleculeHi: "साइमोक्सानिल 8% + मैंकोजेब 64% डब्ल्यूपी (करजेट)",
        moleculeMr: "सायमॉकझॅनिल ८% + मॅन्कोझेब ६४% डब्ल्यूपी (कर्झेट)",
        dosage: "2.5 g / Liter water (500 g / acre)",
        dosageHi: "2.5 ग्राम / लीटर पानी (500 ग्राम / एकड़)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (५०० ग्रॅम / एकर)",
        timing: "Spray within 48 hours of infection to halt stem and fruit rot spread.",
        timingHi: "तने और फल के सड़न को रोकने के लिए 48 घंटे के भीतर छिड़काव करें।",
        timingMr: "फांद्या व फळे सडण्यापासून रोखण्यासाठी प्रादुर्भावाच्या ४८ तासांच्या आत फवारावे."
      },
      {
        category: "Protective Copper",
        categoryHi: "कॉपर सुरक्षा कवच",
        categoryMr: "कॉपर सुरक्षा कवच",
        molecule: "Copper Oxychloride 50% WP (Blitox 50)",
        moleculeHi: "कॉपर ऑक्सीक्लोराइड 50% डब्ल्यूपी (ब्लिटॉक्स 50)",
        moleculeMr: "कॉपर ऑक्सिक्लोराईड ५०% डब्ल्यूपी (ब्लिटॉक्स ५०)",
        dosage: "3.0 g / Liter water (600 g / acre)",
        dosageHi: "3.0 ग्राम / लीटर पानी (600 ग्राम / एकड़)",
        dosageMr: "३.० ग्रॅम / लिटर पाणी (६०० ग्रॅम / एकर)",
        timing: "Prophylactic barrier spray before continuous rain or thick morning fog.",
        timingHi: "लगातार बारिश या घने कोहरे से पहले सुरक्षात्मक छिड़काव करें।",
        timingMr: "सतत पाऊस किंवा दाट धुके पडण्यापूर्वी संरक्षणात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Extremely fast spreading fungal disease — spray within 24 to 48 hours of cloudy wet weather.",
      "Improve air drainage by trellising vines and pruning lower dense foliage.",
      "Do not compost or leave rotting leaves in field; burn or deeply bury immediately."
    ],
    precautionsHi: [
      "अत्यंत तेजी से फैलने वाला रोग — बादल और नमी वाले मौसम में 24-48 घंटे के भीतर छिड़कें।",
      "पौधों को बंधाई (ट्रेली) दें ताकि हवा का आवागमन बना रहे।",
      "संक्रमित सड़ी पत्तियों को खेत में न छोड़ें; तुरंत जलाएं या जमीन में गाड़ें।"
    ],
    precautionsMr: [
      "हा रोग अतिशय वेगाने पसरतो — ढगाळ व दमट वातावरणात २४ ते ४८ तासांत फवारणी करा.",
      "हवा खेळती राहण्यासाठी पिकाला आधार (स्टेकिंग/तार) द्या व खालची पाने छाटा.",
      "सडलेली रोगट पाने शेतात टाकू नयेत; त्वरित जाळून किंवा जमिनीत गाडून नष्ट करा."
    ]
  },

  "septoria leaf spot": {
    diseaseEn: "Septoria Leaf Spot (Septoria lycopersici)",
    diseaseHi: "सेप्टोरिया धब्बा रोग (सेप्टोरिया लाइकोपरसिकी)",
    diseaseMr: "सेप्टोरिया पानावरील ठिपके (सेप्टोरिया)",
    schedule: [
      {
        category: "Contact Fungicide",
        categoryHi: "स्पर्शजन्य बफूंदनाशक",
        categoryMr: "स्पर्शजन्य बुरशीनाशक",
        molecule: "Chlorothalonil 75% WP (Kavach)",
        moleculeHi: "क्लोरोथालोनिल 75% डब्ल्यूपी (कवच)",
        moleculeMr: "क्लोरोथॅलोनिल ७५% डब्ल्यूपी (कवच)",
        dosage: "2.0 g / Liter water (400 g / acre)",
        dosageHi: "2.0 ग्राम / लीटर पानी (400 ग्राम / एकड़)",
        dosageMr: "२.० ग्रॅम / लिटर पाणी (४०० ग्रॅम / एकर)",
        timing: "Spray upon seeing tiny water-soaked circular spots with dark brown margins.",
        timingHi: "गहरे भूरे किनारों वाले छोटे धब्बे दिखते ही छिड़काव करें।",
        timingMr: "तपकिरी कडा असलेले लहान गोल ठिपके दिसताच फवारणी करावी."
      },
      {
        category: "Systemic Broad-Spectrum",
        categoryHi: "अंतःप्रवाही बफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Tebuconazole 25.9% EC (Folicur)",
        moleculeHi: "टेबुकोनाज़ोल 25.9% ईसी (फॉलिक्योर)",
        moleculeMr: "टेबुकोनॅझोल २५.९% ईसी (फॉलिक्युर)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Apply if defoliation reaches mid-canopy. Provides long-lasting curative protection.",
        timingHi: "पत्ते तेजी से पीले होकर झड़ने लगें तो छिड़काव करें।",
        timingMr: "पाने पिवळी पडून गळत असल्यास उपचारात्मक फवारणी करावी."
      },
      {
        category: "Bio-Protectant",
        categoryHi: "जैविक रक्षक",
        categoryMr: "जैविक रक्षक",
        molecule: "Pseudomonas fluorescens 1.0% WP",
        moleculeHi: "स्यूडोमोनास फ्लोरेसेंस 1.0% डब्ल्यूपी",
        moleculeMr: "स्यूडोमोनास फ्लोरेसेन्स १.०% डब्ल्यूपी",
        dosage: "5.0 g / Liter water",
        dosageHi: "5.0 ग्राम / लीटर पानी",
        dosageMr: "५.० ग्रॅम / लिटर पाणी",
        timing: "Foliar spray to suppress spore germination on lower plant leaves.",
        timingHi: "निचले पत्तों पर बीजाणुओं को पनपने से रोकने के लिए छिड़काव करें।",
        timingMr: "खालच्या पानांवर बुरशीचे बीजाणू रोखण्यासाठी फवारणी करावी."
      }
    ],
    precautions: [
      "Avoid overhead sprinkler splash which propels spores upward from soil.",
      "Apply organic straw mulch around plant base to prevent rain splash infection.",
      "Wash hands and shears after pruning infected plants to prevent cross-contamination."
    ],
    precautionsHi: [
      "फव्वारा सिंचाई न करें जिससे मिट्टी से फफूंद ऊपर न उछले।",
      "बारिश के छींटों से बचाव के लिए पौधे की जड़ के पास पुआल की मल्चिंग करें।",
      "संक्रमित पौधे छूने के बाद औजारों और हाथों को अच्छी तरह धोएं।"
    ],
    precautionsMr: [
      "तुषार सिंचन टाळावे ज्यामुळे मातीतील बुरशी पानांवर उडणार नाही.",
      "मातीचे उडणारे थेंब रोखण्यासाठी खोडाभोवती गवताचे आच्छादन (मल्चिंग) करावे.",
      "रोगट पाने छाटल्यानंतर अवजारे व हात स्वच्छ धुवावेत."
    ]
  },

  "bacterial spot": {
    diseaseEn: "Bacterial Spot (Xanthomonas perforans)",
    diseaseHi: "जीवाणु धब्बा रोग (जैंथोमोनास)",
    diseaseMr: "जिवाणूजन्य ठिपके (झँथोमोनास)",
    schedule: [
      {
        category: "Bactericide + Copper",
        categoryHi: "जीवाणुनाशक + कॉपर",
        categoryMr: "जिवाणूनाशक + कॉपर",
        molecule: "Copper Hydroxide 77% WP (Kocide) + Streptocycline",
        moleculeHi: "कॉपर हाइड्रॉक्साइड 77% डब्ल्यूपी + स्ट्रेप्टोसाइक्लिन",
        moleculeMr: "कॉपर हायड्रॉक्साईड ७७% डब्ल्यूपी + स्ट्रेप्टोसायक्लिन",
        dosage: "Copper @ 2.0 g/L + Streptocycline @ 1.0 g / 10 Liters water",
        dosageHi: "कॉपर 2.0 ग्रा/ली + स्ट्रेप्टोसाइक्लिन 1.0 ग्रा / 10 ली पानी",
        dosageMr: "कॉपर २.० ग्रॅम/ली + स्ट्रेप्टोसायक्लिन १.० ग्रॅम / १० ली पाणी",
        timing: "Spray early morning or late afternoon. Thoroughly wet both sides of leaves.",
        timingHi: "सुबह या शाम के समय छिड़काव करें। पत्तों के दोनों तरफ अच्छी तरह लगाएं।",
        timingMr: "सकाळी किंवा संध्याकाळी फवारावे. पानांच्या दोन्ही बाजूंवर व्यवस्थित फवारावे."
      },
      {
        category: "Systemic Bio-Bactericide",
        categoryHi: "जैविक जीवाणु नियंत्रक",
        categoryMr: "जैविक जिवाणू नियंत्रक",
        molecule: "Bacillus subtilis (Serenade ASO / Bio-Shield)",
        moleculeHi: "बैसिलस सबटिलिस (बायो-शील्ड)",
        moleculeMr: "बॅसिलस सबटिलिस (बायो-शील्ड)",
        dosage: "3.0 ml / Liter water",
        dosageHi: "3.0 मिली / लीटर पानी",
        dosageMr: "३.० मिली / लिटर पाणी",
        timing: "Eco-friendly spray to compete against Xanthomonas bacterial colonies.",
        timingHi: "जीवाणुओं की वृद्धि रोकने हेतु पर्यावरण अनुकूल जैविक छिड़काव।",
        timingMr: "जिवाणूंची वाढ रोखण्यासाठी पर्यावरणपूरक जैविक फवारणी करावी."
      }
    ],
    precautions: [
      "Do NOT work in fields or cultivate when leaves are wet from dew or rain.",
      "Copper resistance can develop; alternate with biological Bacillus bactericides.",
      "Select certified disease-free treated hybrid seeds for next sowing."
    ],
    precautionsHi: [
      "ओस या बारिश से पत्तियां गीली होने पर खेत में काम न करें।",
      "कॉपर के साथ-साथ जैविक बैसिलस का भी समय-समय पर प्रयोग करें।",
      "अगली बुवाई के लिए केवल प्रमाणित उपचारित संकर बीज का ही चयन करें।"
    ],
    precautionsMr: [
      "पानांवर दव किंवा पावसाचे पाणी असताना शेतात काम करू नये.",
      "केवळ कॉपरवर अवलंबून न राहता जैविक बॅसिलसचा आलटून-पालटून वापर करावा.",
      "पुढील पेरणीसाठी प्रमाणित व प्रक्रिया केलेले बियाणेच वापरावे."
    ]
  },

  "spider mites": {
    diseaseEn: "Two-Spotted Spider Mites (Tetranychus urticae)",
    diseaseHi: "लाल मकड़ी / माइट्स (टेट्रानिकस)",
    diseaseMr: "लाल कोळी / माइट्स (टेट्रानिकस)",
    schedule: [
      {
        category: "Specific Acaricide",
        categoryHi: "विशिष्ट मकड़ीनाशक",
        categoryMr: "कोळीनाशक",
        molecule: "Propargite 57% EC (Omite) or Spiromesifen 22.9% SC (Oberon)",
        moleculeHi: "प्रोपारजाइट 57% ईसी या स्पाइरोमेसिफेन 22.9% एससी (ओबेरॉन)",
        moleculeMr: "प्रोपारगाइट ५७% ईसी किंवा स्पायरोमेसिफेन २२.९% एससी (ओबेरॉन)",
        dosage: "Spiromesifen @ 1.0 ml / L or Propargite @ 2.0 ml / L",
        dosageHi: "स्पाइरोमेसिफेन 1.0 मिली/ली या प्रोपारजाइट 2.0 मिली/ली",
        dosageMr: "स्पायरोमेसिफेन १.० मिली/ली किंवा प्रोपारगाइट २.० मिली/ली",
        timing: "Direct spray toward underside of leaves where webbing and yellow speckling appear.",
        timingHi: "पत्तियों के निचले हिस्से पर छिड़कें जहां जाले और पीले धब्बे होते हैं।",
        timingMr: "पानांच्या मागच्या बाजूला जिथे जाळे व पिवळे ठिपके असतात तिथे थेट फवारावे."
      },
      {
        category: "Bio-Acaricide / Sulfur",
        categoryHi: "सल्फर व नीम अर्क",
        categoryMr: "सल्फर व निंबोळी अर्क",
        molecule: "Wettable Sulfur 80% WDG (Sulfex) + Neem Oil 10,000 ppm",
        moleculeHi: "घुलनशील गंधक (सल्फर) 80% डब्ल्यूडीजी + नीम तेल",
        moleculeMr: "विद्राव्य गंधक (सल्फर) ८०% डब्ल्यूडीजी + निंबोळी तेल",
        dosage: "Sulfur @ 2.5 g/L + Neem Oil @ 2.0 ml/L",
        dosageHi: "सल्फर 2.5 ग्रा/ली + नीम तेल 2.0 मिली/ली",
        dosageMr: "सल्फर २.५ ग्रॅम/ली + निंबोळी तेल २.० मिली/ली",
        timing: "Apply during hot, dry weather to suffocate mite eggs and nymphs.",
        timingHi: "गर्म व शुष्क मौसम में अंडों व कीटों के खात्मे हेतु छिड़कें।",
        timingMr: "उष्ण व कोरड्या हवामानात कोळी व अंड्यांच्या नियंत्रणासाठी फवारावे."
      }
    ],
    precautions: [
      "Avoid excessive synthetic pyrethroids which kill beneficial predatory mite species.",
      "Maintain adequate soil irrigation; drought stress severely amplifies mite infestations."
    ],
    precautionsHi: [
      "अनावश्यक रासायनिक कीटनाशकों से बचें जो मित्र कीटों को मार देते हैं।",
      "खेत में नमी बनाए रखें; पानी की कमी से मकड़ी का प्रकोप बहुत बढ़ता है।"
    ],
    precautionsMr: [
      "अनावश्यक तीव्र कीटकनाशके टाळा ज्यामुळे मित्र कीटकांचा नाश होतो.",
      "जमिनीत पुरेसा ओलावा ठेवा; दुष्काळी ताणामुळे कोळीचा प्रादुर्भाव वेगाने वाढतो."
    ]
  },

  "leaf mold": {
    diseaseEn: "Leaf Mold (Passalora fulva)",
    diseaseHi: "पत्ता फफूंद / लीफ मोल्ड (पासालोरा)",
    diseaseMr: "पानावरील बुरशी / लीफ मोल्ड (पासालोरा)",
    schedule: [
      {
        category: "Systemic Triazole",
        categoryHi: "अंतःप्रवाही बफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Difenoconazole 25% EC (Score)",
        moleculeHi: "डाइफेनोकोनाज़ोल 25% ईसी (स्कोर)",
        moleculeMr: "डायफेनोकोनॅझोल २५% ईसी (स्कोअर)",
        dosage: "0.5 to 0.75 ml / Liter water",
        dosageHi: "0.5 से 0.75 मिली / लीटर पानी",
        dosageMr: "०.५ ते ०.७५ मिली / लिटर पाणी",
        timing: "Spray when pale green/yellow spots show on upper leaf with velvety olive mold below.",
        timingHi: "पत्ते के ऊपर पीले धब्बे और नीचे मखमली फफूंद दिखने पर छिड़कें।",
        timingMr: "पानाच्या वर पिवळसर डाग आणि खाली मखमली बुरशी दिसताच फवारावे."
      },
      {
        category: "Contact Protectant",
        categoryHi: "स्पर्शजन्य संरक्षक",
        categoryMr: "स्पर्शजन्य संरक्षक",
        molecule: "Carbendazim 12% + Mancozeb 63% WP (Saaf / Sixer)",
        moleculeHi: "कार्बेन्डाजिम 12% + मैंकोजेब 63% डब्ल्यूपी (साफ)",
        moleculeMr: "कार्बेंडाझिम १२% + मॅन्कोझेब ६३% डब्ल्यूपी (साफ)",
        dosage: "2.0 g / Liter water",
        dosageHi: "2.0 ग्राम / लीटर पानी",
        dosageMr: "२.० ग्रॅम / लिटर पाणी",
        timing: "Broad-spectrum follow up spray after 10-12 days.",
        timingHi: "10-12 दिन बाद सुरक्षात्मक छिड़काव करें।",
        timingMr: "१०-१२ दिवसांनी संरक्षणात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Ventilate polyhouses and greenhouses; keep relative humidity strictly below 85%.",
      "Prune dense foliage to allow sunlight penetration into canopy."
    ],
    precautionsHi: [
      "पॉलीहाउस में हवा का संचार बढ़ाएं; नमी 85% से कम रखें।",
      "घने पत्तों की छंटाई करें ताकि धूप पौधे के अंदर तक पहुंच सके।"
    ],
    precautionsMr: [
      "पॉलीहाऊस/शेडनेटमध्ये हवा खेळती ठेवा; आर्द्रता ८५% पेक्षा कमी ठेवावी.",
      "सूर्यप्रकाश झाडाच्या आतील भागापर्यंत पोहोचण्यासाठी अतिरिक्त पाने छाटावीत."
    ]
  },

  "target spot": {
    diseaseEn: "Target Spot (Corynespora cassiicola)",
    diseaseHi: "टारगेट स्पॉट / लक्षित धब्बा रोग",
    diseaseMr: "टार्गेट स्पॉट / गोलाकार ठिपके",
    schedule: [
      {
        category: "Strobilurin + Triazole",
        categoryHi: "संयुक्त बफूंदनाशक",
        categoryMr: "संयुक्त बुरशीनाशक",
        molecule: "Azoxystrobin 18.2% + Difenoconazole 11.4% SC",
        moleculeHi: "एज़ोक्सीस्ट्रोबिन 18.2% + डाइफेनोकोनाज़ोल 11.4% एससी",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन १८.२% + डायफेनोकोनॅझोल ११.४% एससी",
        dosage: "1.0 ml / Liter water",
        dosageHi: "1.0 मिली / लीटर पानी",
        dosageMr: "१.० मिली / लिटर पाणी",
        timing: "Apply at first sign of circular target lesions on leaves or stems.",
        timingHi: "पत्तियों या तनों पर गोल छल्लेदार धब्बे दिखने पर छिड़कें।",
        timingMr: "पानांवर किंवा खोडावर गोल कडे असलेले ठिपके दिसताच फवारावे."
      }
    ],
    precautions: [
      "Remove infected leaves before they touch fruit bunches.",
      "Rotate with non-host crops like maize or sorghum."
    ],
    precautionsHi: [
      "फलों को छूने से पहले रोगग्रस्त पत्तों को हटा दें।",
      "मक्का या ज्वार जैसी फसलों के साथ फसल चक्र अपनाएं।"
    ],
    precautionsMr: [
      "फळांना संसर्ग होण्यापूर्वी बाधित पाने काढून नष्ट करा.",
      "मका किंवा ज्वारीसारख्या पिकांसोबत फेरपालट करावी."
    ]
  },

  "tomato yellow leaf curl virus": {
    diseaseEn: "Tomato Yellow Leaf Curl Virus (TYLCV)",
    diseaseHi: "टमाटर लीफ कर्ल वायरस (पर्ण कुंचन विषाणु)",
    diseaseMr: "टोमॅटो पर्णगुच्छ / चुरडा-मुरडा विषाणू (TYLCV)",
    schedule: [
      {
        category: "Vector Insecticide (Whitefly)",
        categoryHi: "सफेद मक्खी कीटनाशक",
        categoryMr: "पांढरी माशी कीटकनाशक",
        molecule: "Diafenthiuron 50% WP (Pegasus) or Thiamethoxam 25% WG",
        moleculeHi: "डायफेन्थियुरॉन 50% डब्ल्यूपी (पेगासस) या थायमेथोक्सम 25% डब्ल्यूजी",
        moleculeMr: "डायफेन्थियुरॉन ५०% डब्ल्यूपी (पेगासस) किंवा थायामेथोक्साम २५% डब्ल्यूजी",
        dosage: "Diafenthiuron @ 1.25 g/L or Thiamethoxam @ 0.35 g/L",
        dosageHi: "डायफेन्थियुरॉन 1.25 ग्रा/ली या थायमेथोक्सम 0.35 ग्रा/ली",
        dosageMr: "डायफेन्थियुरॉन १.२५ ग्रॅम/ली किंवा थायामेथोक्साम ०.३५ ग्रॅम/ली",
        timing: "Spray to knock down whitefly vector populations that spread the virus.",
        timingHi: "वायरस फैलाने वाली सफेद मक्खी के खात्मे हेतु छिड़काव करें।",
        timingMr: "विषाणू पसरवणाऱ्या पांढऱ्या माशीच्या नियंत्रणासाठी फवारणी करावी."
      },
      {
        category: "Botanical Vector Repellent",
        categoryHi: "नीम अर्क निवारक",
        categoryMr: "निंबोळी अर्क प्रतिबंधक",
        molecule: "Neem Seed Kernel Extract (NSKE 5%) or Azadirachtin 10,000 ppm",
        moleculeHi: "नीम बीज अर्क (एनएसकेई 5%) या एज़ाडिराक्टिन 10000 पीपीएम",
        moleculeMr: "निंबोळी अर्क (NSKE ५%) किंवा अझाडिरॅक्टिन १०००० पीपीएम",
        dosage: "3.0 ml / Liter water",
        dosageHi: "3.0 मिली / लीटर पानी",
        dosageMr: "३.० मिली / लिटर पाणी",
        timing: "Regular spray every 7 days to repel feeding adult whiteflies.",
        timingHi: "सफेद मक्खियों को दूर रखने के लिए हर 7 दिन पर छिड़कें।",
        timingMr: "पांढऱ्या माशीला दूर ठेवण्यासाठी दर ७ दिवसांनी फवारावे."
      }
    ],
    precautions: [
      "Virus cannot be cured once inside plant — rogue out and burn severely stunted plants.",
      "Install 15-20 yellow sticky traps per acre to monitor and mass-trap whiteflies.",
      "Plant 2-3 border rows of maize or bajra as barrier against incoming whiteflies."
    ],
    precautionsHi: [
      "वायरस का इलाज संभव नहीं — अत्यधिक संक्रमित बौने पौधों को उखाड़कर नष्ट करें।",
      "सफेद मक्खी की रोकथाम हेतु प्रति एकड़ 15-20 पीले चिपचिपे ट्रैप लगाएं।",
      "खेत के चारों ओर मक्का या बाजरे की 2-3 पंक्तियों की बाड़ लगाएं।"
    ],
    precautionsMr: [
      "विषाणूचा थेट उपचार शक्य नाही — चुरडा झालेले खुजे झाड उपटून जाळून टाकावे.",
      "पांढऱ्या माशीच्या नियंत्रणासाठी एकरी १५-२० पिवळे चिकट सापळे लावावेत.",
      "शेताभोवती मका किंवा बाजरीच्या २-३ ओळींचे कुंपण लावावे."
    ]
  },

  "tomato mosaic virus": {
    diseaseEn: "Tomato Mosaic Virus (ToMV)",
    diseaseHi: "टमाटर मोजेक वायरस (चित्ती रोग)",
    diseaseMr: "टोमॅटो मोजॅक विषाणू (चित्ती रोग)",
    schedule: [
      {
        category: "Antiviral Plant Immunity Booster",
        categoryHi: "रोग प्रतिरोधक क्षमता वर्धक",
        categoryMr: "रोगप्रतिकारशक्ती वर्धक",
        molecule: "Chitosan or Salicylic Acid foliar formulation",
        moleculeHi: "काइटोसन या सैलिसिलिक एसिड फॉर्मूलेशन",
        moleculeMr: "कायटोसन किंवा सॅलिसिलिक ॲसिड घटक",
        dosage: "2.0 ml / Liter water",
        dosageHi: "2.0 मिली / लीटर पानी",
        dosageMr: "२.० मिली / लिटर पाणी",
        timing: "Spray to activate Systemic Acquired Resistance (SAR) in uninfected adjacent plants.",
        timingHi: "आसपास के स्वस्थ पौधों में रोग प्रतिरोधक क्षमता बढ़ाने हेतु छिड़कें।",
        timingMr: "शेजारील निरोगी झाडांमध्ये रोगप्रतिकारशक्ती वाढवण्यासाठी फवारावे."
      }
    ],
    precautions: [
      "Mechanically transmitted via hands, clothes, and pruning shears.",
      "Workers must dip hands and tools in 10% non-fat dry milk solution before pruning.",
      "Do NOT use tobacco products in or near the tomato field."
    ],
    precautionsHi: [
      "यह रोग हाथों, कपड़ों और कैंची के संपर्क से बहुत तेजी से फैलता है।",
      "छंटाई से पहले हाथों और औजारों को 10% दूध के घोल या साबुन से धोएं।",
      "खेत के अंदर या पास बीड़ी/तंबाकू का सेवन बिल्कुल न करें।"
    ],
    precautionsMr: [
      "हा विषाणू हात, कपडे व कात्री यांच्या संपर्कातून अत्यंत वेगाने पसरतो.",
      "छाटणी करण्यापूर्वी हात व अवजारे दुधाच्या १०% द्रावणाने किंवा साबणाने धुवा.",
      "शेतात किंवा आजूबाजूला तंबाखूचे सेवन पूर्णपणे टाळावे."
    ]
  },

  // ------------------------------------------------------------
  // CORN / MAIZE DISEASES
  // ------------------------------------------------------------
  "northern leaf blight": {
    diseaseEn: "Northern Corn Leaf Blight (Exserohilum turcicum)",
    diseaseHi: "मक्का उत्तरी झुलसा (टर्सिकम)",
    diseaseMr: "मक्यावरील तुरा करपा (टर्सिकम)",
    schedule: [
      {
        category: "Systemic Strobilurin + Triazole",
        categoryHi: "संयुक्त बफूंदनाशक",
        categoryMr: "संयुक्त आंतरप्रवाही बुरशीनाशक",
        molecule: "Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top)",
        moleculeHi: "एज़ोक्सीस्ट्रोबिन 18.2% + डाइफेनोकोनाज़ोल 11.4% एससी",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन १८.२% + डायफेनोकोनॅझोल ११.४% एससी",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Spray when long cigar-shaped gray-green lesions appear before tasseling.",
        timingHi: "भुट्टे बनने से पहले पत्तियों पर सिगार आकार के धब्बे दिखने पर छिड़कें।",
        timingMr: "मक्याला तुरा येण्यापूर्वी पानांवर लांबट करडे डाग दिसताच फवारणी करावी."
      },
      {
        category: "Contact Protectant",
        categoryHi: "स्पर्शजन्य संरक्षक",
        categoryMr: "स्पर्शजन्य बुरशीनाशक",
        molecule: "Mancozeb 75% WP",
        moleculeHi: "मैंकोजेब 75% डब्ल्यूपी",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी",
        dosage: "2.5 g / Liter water",
        dosageHi: "2.5 ग्राम / लीटर पानी",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी",
        timing: "Prophylactic spray during cloudy monsoon weather.",
        timingHi: "मानसून के बादलों वाले मौसम में सुरक्षात्मक छिड़काव करें।",
        timingMr: "पावसाळ्यातील ढगाळ वातावरणात संरक्षणात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Deep plow crop residues after harvest to bury overwintering fungal spores.",
      "Ensure balanced nitrogen fertilization; avoid excess nitrogen without potassium."
    ],
    precautionsHi: [
      "कटाई के बाद गहरी जुताई करें ताकि फफूंद के अवशेष जमीन में दब जाएं।",
      "संतुलित पोटाश और फॉस्फोरस का प्रयोग करें; केवल यूरिया का अधिक प्रयोग न करें।"
    ],
    precautionsMr: [
      "कापणीनंतर खोल नांगरट करून पिकाचे अवशेष जमिनीत गाडून टाकावेत.",
      "संतुलित खतांचा वापर करा; केवळ युरियाचा अतिरेकी वापर टाळावा."
    ]
  },

  "common rust": {
    diseaseEn: "Common Rust of Corn (Puccinia sorghi)",
    diseaseHi: "मक्का का सामान्य गेरुई / रतुआ (पक्सीनिया)",
    diseaseMr: "मक्यावरील तांबेरा (पक्सिनिया सोर्गी)",
    schedule: [
      {
        category: "Triazole Systemic",
        categoryHi: "गेरुईनाशक",
        categoryMr: "तांबेरानाशक",
        molecule: "Propiconazole 25% EC (Tilt) or Tebuconazole 25.9% EC",
        moleculeHi: "प्रोपिकोनाज़ोल 25% ईसी (टिल्ट) या टेबुकोनाज़ोल",
        moleculeMr: "प्रोपिकोनाझोल २५% ईसी (टिल्ट) किंवा टेबुकोनॅझोल",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Apply upon first appearance of golden-brown powdery pustules on both leaf surfaces.",
        timingHi: "पत्तियों के दोनों तरफ सुनहरे-भूरे दानेदार फफोले दिखते ही छिड़कें।",
        timingMr: "पानांच्या दोन्ही बाजूंस तांबूस-तपकिरी रंगाचे फोड दिसताच फवारणी करावी."
      }
    ],
    precautions: [
      "Cool humid temperatures (16-24°C) favor rapid pustule eruption.",
      "Plant rust-resistant hybrid varieties during late sowing windows."
    ],
    precautionsHi: [
      "16-24 डिग्री के ठंडे व नम मौसम में यह रोग तेजी से फैलता है।",
      "पछेती बुवाई में हमेशा तांबेरा-प्रतिरोधी संकर किस्मों का ही चयन करें।"
    ],
    precautionsMr: [
      "१६-२४ अंश सेल्सिअस थंड व दमट वातावरणात तांबेरा वेगाने पसरतो.",
      "उशिरा पेरणी करताना तांबेरा प्रतिकारक संकरित वाणांची निवड करावी."
    ]
  },

  // ------------------------------------------------------------
  // STRAWBERRY LEAF SCORCH
  // ------------------------------------------------------------
  "leaf scorch": {
    diseaseEn: "Strawberry Leaf Scorch (Diplocarpon earlianum)",
    diseaseHi: "स्ट्रॉबेरी पर्ण झुलसा / लीफ स्कॉर्च",
    diseaseMr: "स्ट्रॉबेरी पानावरील करपा / स्कॉर्च",
    schedule: [
      {
        category: "Contact + Systemic",
        categoryHi: "संयुक्त बफूंदनाशक",
        categoryMr: "संयुक्त बुरशीनाशक",
        molecule: "Captan 50% WP or Kresoxim-methyl 44.3% SC",
        moleculeHi: "कैप्टन 50% डब्ल्यूपी या क्रेसोक्सिम-मिथाइल",
        moleculeMr: "कॅप्टन ५०% डब्ल्यूपी किंवा क्रेसॉक्सिम-मिथाईल",
        dosage: "Captan @ 2.5 g/L or Kresoxim @ 0.75 ml/L",
        dosageHi: "कैप्टन 2.5 ग्रा/ली या क्रेसोक्सिम 0.75 मिली/ली",
        dosageMr: "कॅप्टन २.५ ग्रॅम/ली किंवा क्रेसॉक्सिम ०.७५ मिली/ली",
        timing: "Spray early in season before purple blotches coalesce into scorch necrosis.",
        timingHi: "पत्तियों पर बैंगनी धब्बे आपस में मिलकर सूखने से पहले छिड़कें।",
        timingMr: "जांभळट डाग पसरून पाने करपण्यापूर्वी सुरुवातीलाच फवारावे."
      }
    ],
    precautions: [
      "Space plants properly on raised beds with silver-black plastic mulch.",
      "Mow or renovate old beds post-harvest and discard dead foliage."
    ],
    precautionsHi: [
      "उठे हुए बेड्स और प्लास्टिक मल्चिंग पर उचित दूरी पर पौधे लगाएं।",
      "फसल चक्र पूरा होने पर पुरानी सूखी पत्तियों को खेत से बाहर करें।"
    ],
    precautionsMr: [
      "गादीवाफ्यावर प्लास्टिक मल्चिंग करून पिकात योग्य अंतर ठेवावे.",
      "हंगाम संपल्यानंतर जुनी सुकलेली पाने गोळा करून नष्ट करावीत."
    ]
  },

  // ------------------------------------------------------------
  // HEALTHY CROPS (PREVENTIVE PROPHYLAXIS)
  // ------------------------------------------------------------
  "healthy": {
    diseaseEn: "Healthy Crop (No Disease Detected)",
    diseaseHi: "स्वस्थ फसल (कोई रोग नहीं पाया गया)",
    diseaseMr: "निरोगी पीक (कोणताही रोग आढळला नाही)",
    schedule: [
      {
        category: "Prophylactic Bio-Fungicide",
        categoryHi: "रोग निवारक जैविक बफूंदनाशक",
        categoryMr: "प्रतिबंधात्मक जैविक बुरशीनाशक",
        molecule: "Trichoderma viride or Pseudomonas fluorescens 1.5% WP",
        moleculeHi: "ट्राइकोडर्मा विरिडी या स्यूडोमोनास 1.5% डब्ल्यूपी",
        moleculeMr: "ट्रायकोडर्मा व्हिरिडी किंवा स्यूडोमोनास १.५% डब्ल्यूपी",
        dosage: "4.0 to 5.0 g / Liter water (1 kg / acre)",
        dosageHi: "4.0 से 5.0 ग्राम / लीटर पानी (1 किग्रा / एकड़)",
        dosageMr: "४.० ते ५.० ग्रॅम / लिटर पाणी (१ किलो / एकर)",
        timing: "Foliar & root drench every 20 days to colonize foliage against fungal pathogens.",
        timingHi: "हर 20 दिन पर पत्तियों व जड़ों पर डालें ताकि बाहरी रोगजनक हमला न कर सकें।",
        timingMr: "दर २० दिवसांनी पानांवर व मुळांशी द्यावे ज्यामुळे बुरशीचे संक्रमण होत नाही."
      },
      {
        category: "Botanical Vector Barrier",
        categoryHi: "प्राकृतिक कीट सुरक्षा कवच",
        categoryMr: "नैसर्गिक कीड प्रतिबंधक",
        molecule: "Neem Oil (Azadirachtin 10,000 ppm formulation)",
        moleculeHi: "कोल्ड प्रेस्ड नीम तेल 10,000 पीपीएम",
        moleculeMr: "कोल्ड प्रेस्ड निंबोळी तेल १०,००० पीपीएम",
        dosage: "2.0 to 3.0 ml / Liter water",
        dosageHi: "2.0 से 3.0 मिली / लीटर पानी",
        dosageMr: "२.० ते ३.० मिली / लिटर पाणी",
        timing: "Regular prophylactic spray at dusk to deter sucking insects & fungal spores.",
        timingHi: "रसचूसक कीड़ों और फफूंद से बचाव हेतु शाम के समय नियमित छिड़काव करें।",
        timingMr: "रसशोषक किडी व बुरशीपासून संरक्षणासाठी संध्याकाळी नियमित फवारणी करावी."
      },
      {
        category: "Foliar Immunity & Micronutrient",
        categoryHi: "रोग प्रतिरोधक सूक्ष्म पोषक तत्व",
        categoryMr: "रोगप्रतिकारक सूक्ष्म अन्नद्रव्ये",
        molecule: "Chelated Multi-Micronutrient Grade-2 (Zinc + Boron + Ferrous)",
        moleculeHi: "चिलेटेड सूक्ष्म पोषक तत्व (जिंक + बोरॉन + आयरन)",
        moleculeMr: "चिलेटेड सूक्ष्म अन्नद्रव्ये (झिंक + बोरॉन + फेरस)",
        dosage: "1.5 g / Liter water",
        dosageHi: "1.5 ग्राम / लीटर पानी",
        dosageMr: "१.५ ग्रॅम / लिटर पाणी",
        timing: "Apply at vegetative and early flowering stage to strengthen cellular leaf walls.",
        timingHi: "पत्तियों की कोशिकाओं को मजबूत करने के लिए फूल आने से पूर्व छिड़कें।",
        timingMr: "पानांच्या पेशी मजबूत करण्यासाठी व फुलोऱ्यापूर्वी फवारणी करावी."
      }
    ],
    precautions: [
      "Maintain consistent soil moisture; avoid water stress during flowering and fruit set.",
      "Regularly inspect undersides of leaves twice a week for early pest detection.",
      "Maintain field sanitation and clear weeds along field borders."
    ],
    precautionsHi: [
      "खेत में नियमित नमी बनाए रखें; फूल और फल बनते समय पानी की कमी न होने दें।",
      "सप्ताह में दो बार पत्तियों के निचले हिस्से की बारीकी से जांच करें।",
      "खेत की मेड़ों को तणमुक्त और साफ-सुथरा रखें।"
    ],
    precautionsMr: [
      "जमिनीत सतत योग्य ओलावा ठेवा; फुलोरा व फळधारणेच्या काळात पाण्याचा ताण पडू देऊ नका.",
      "आठवड्यातून दोनदा पानांच्या मागच्या बाजूची बारकाईने पाहणी करावी.",
      "शेताचे बांध तणमुक्त आणि स्वच्छ ठेवावेत."
    ]
  },

  // ------------------------------------------------------------
  // RICE / PADDY (धान / भात)
  // ------------------------------------------------------------
  "rice leaf blast": {
    diseaseEn: "Rice Leaf Blast (Magnaporthe oryzae)",
    diseaseHi: "धान का झुलसा / ब्लास्ट रोग (मैग्नापोर्थे ओराइजी)",
    diseaseMr: "भातावरील करपा / ब्लास्ट (मॅग्नापोर्थे ओरायझी)",
    schedule: [
      {
        category: "Systemic Blasticide",
        categoryHi: "विशिष्ट अंतःप्रवाही ब्लास्टनाशक",
        categoryMr: "विशिष्ट आंतरप्रवाही ब्लास्टनाशक",
        molecule: "Tricyclazole 75% WP (Baan / Beam)",
        moleculeHi: "ट्राइसाइक्लाजोल 75% डब्ल्यूपी (बान / बीम)",
        moleculeMr: "ट्रायसायक्लॅझोल ७५% डब्ल्यूपी (बान / बीम)",
        dosage: "0.6 g / Liter water (120 g / acre)",
        dosageHi: "0.6 ग्राम / लीटर पानी (120 ग्राम / एकड़)",
        dosageMr: "०.६ ग्रॅम / लिटर पाणी (१२० ग्रॅम / एकर)",
        timing: "Apply at first spindle lesion appearance on leaves or neck emergence.",
        timingHi: "पत्तियों पर आंख के आकार के धब्बे दिखते ही या बाली निकलने पर तुरंत छिड़कें।",
        timingMr: "पानांवर डोळ्यासारखे किंवा तर्कूच्या आकाराचे डाग दिसताच तत्काळ फवारणी करावी."
      },
      {
        category: "Antibiotic Curative",
        categoryHi: "एंटीबायोटिक रोगनाशक",
        categoryMr: "अँटिबायोटिक उपचारात्मक",
        molecule: "Kasugamycin 3% SL (Kasu-B)",
        moleculeHi: "कासुगामाइसिन 3% एसएल (कासु-बी)",
        moleculeMr: "कासुगामायसिन ३% एसएल (कासू-बी)",
        dosage: "2.0 ml / Liter water (400 ml / acre)",
        dosageHi: "2.0 मिली / लीटर पानी (400 मिली / एकड़)",
        dosageMr: "२.० मिली / लिटर पाणी (४०० मिली / एकर)",
        timing: "Curative spray if blast rapidly spreads in cool, overcast weather.",
        timingHi: "ठंडे व बदली वाले मौसम में रोग तेजी से फैलने पर छिड़काव करें।",
        timingMr: "थंड व ढगाळ हवेत रोग वेगाने पसरत असल्यास उपचारात्मक फवारणी करावी."
      },
      {
        category: "Bio-Protection",
        categoryHi: "जैविक सुरक्षा",
        categoryMr: "जैविक संरक्षण",
        molecule: "Pseudomonas fluorescens 1% WP",
        moleculeHi: "स्यूडोमोनास फ्लोरोसेंट 1% डब्ल्यूपी",
        moleculeMr: "स्यूडोमोनास फ्लुरोसन्स १% डब्ल्यूपी",
        dosage: "5.0 g / Liter water (1 kg / acre)",
        dosageHi: "5.0 ग्राम / लीटर पानी (1 किग्रा / एकड़)",
        dosageMr: "५.० ग्रॅम / लिटर पाणी (१ किलो / एकर)",
        timing: "Prophylactic foliar spray at tillering stage.",
        timingHi: "कल्ले फूटने की अवस्था में सुरक्षात्मक छिड़काव करें।",
        timingMr: "फुटवे फुटण्याच्या अवस्थेत प्रतिबंधात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Temporarily drain field water for 2-3 days to reduce humidity.",
      "Stop top-dressing urea or excessive chemical nitrogen immediately.",
      "Treat seeds with Carbendazim (2g/kg seed) before next nursery sowing."
    ],
    precautionsHi: [
      "खेत का अतिरिक्त पानी 2-3 दिनों के लिए निकाल दें ताकि नमी घटे।",
      "यूरिया या रासायनिक नाइट्रोजन का छिड़काव तुरंत रोक दें।",
      "अगली बुवाई से पहले बीजों को कार्बेन्डाजिम (2 ग्राम/किग्रा) से उपचारित करें।"
    ],
    precautionsMr: [
      "शेतातील साचलेले पाणी २-३ दिवस काढून शेत मोकळे करा जेणेकरून आर्द्रता कमी होईल.",
      "युरिया किंवा रासायनिक नत्राचा अतिरिक्त वापर ताबडतोब थांबवावा.",
      "पुढील पेरणीपूर्वी बियाण्यांवर कार्बेन्डाझिम (२ ग्रॅम/किलो) ची बीजप्रक्रिया करा."
    ]
  },

  "rice bacterial leaf blight": {
    diseaseEn: "Rice Bacterial Leaf Blight (Xanthomonas oryzae)",
    diseaseHi: "धान का जीवाणु झुलसा (बैक्टीरियल ब्लाइट)",
    diseaseMr: "भातावरील जिवाणूजन्य करपा (बीएलबी)",
    schedule: [
      {
        category: "Bactericide + Copper",
        categoryHi: "जीवाणुनाशक एवं कॉपर",
        categoryMr: "जिवाणूनाशक आणि कॉपर",
        molecule: "Copper Hydroxide 77% WP (Kocide) + Streptocycline",
        moleculeHi: "कॉपर हाइड्रोक्साइड 77% डब्ल्यूपी + स्ट्रेप्टोसाइक्लिन",
        moleculeMr: "कॉपर हायड्रॉक्साईड ७७% डब्ल्यूपी + स्ट्रेप्टोसायक्लिन",
        dosage: "2.0 g / L (Copper) + 1.0 g / 10 L water (Streptocycline)",
        dosageHi: "2.0 ग्राम / ली (कॉपर) + 1.0 ग्राम / 10 ली पानी (स्ट्रेप्टोसाइक्लिन)",
        dosageMr: "२.० ग्रॅम / ली (कॉपर) + १.० ग्रॅम / १० ली पाणी (स्ट्रेप्टोसायक्लिन)",
        timing: "Apply as soon as wavy water-soaked leaf margin lesions appear.",
        timingHi: "पत्तियों के किनारों पर लहरदार पानीदार धब्बे दिखते ही छिड़कें।",
        timingMr: "पानांच्या कडांवर पिवळसर पांढरे लाटांसारखे डाग दिसताच फवारणी करावी."
      },
      {
        category: "Antibiotic",
        categoryHi: "कृषि एंटीबायोटिक",
        categoryMr: "शेती अँटिबायोटिक",
        molecule: "Plantomycin / Streptocycline",
        moleculeHi: "प्लान्टोमाइसिन / स्ट्रेप्टोसाइक्लिन",
        moleculeMr: "प्लँटोमायसिन / स्ट्रेप्टोसायक्लिन",
        dosage: "1.0 g / 10 Liter water",
        dosageHi: "1.0 ग्राम / 10 लीटर पानी",
        dosageMr: "१.० ग्रॅम / १० लिटर पाणी",
        timing: "Repeat after 10 days if humid monsoon weather continues.",
        timingHi: "यदि मानसून में नमी बनी रहे तो 10 दिन बाद पुनः छिड़कें।",
        timingMr: "दमट पावसाळी हवामान राहिल्यास १० दिवसांनी पुन्हा फवारणी करावी."
      }
    ],
    precautions: [
      "Avoid deep flooding; maintain 2-5 cm shallow water depth.",
      "Strictly avoid nitrogen top-dressing until disease halts.",
      "Sow BLB-resistant varieties like Improved Samba Mahsuri."
    ],
    precautionsHi: [
      "खेत में गहरा पानी न भरें; 2-5 सेमी उथला पानी ही रखें।",
      "रोग रुकने तक यूरिया का छिड़काव बिल्कुल न करें।",
      "उन्नत सांभा महसूरी जैसी बीएलबी प्रतिरोधी किस्में लगाएं।"
    ],
    precautionsMr: [
      "शेतात जास्त पाणी साचू देऊ नका; २-५ सेमी उथळ पाणी ठेवावे.",
      "रोग पूर्ण बरा होईपर्यंत नत्रयुक्त खते देणे टाळावे.",
      "सुधारित सांबा महसुरीसारख्या बीएलबी प्रतिकारक वाणांची निवड करावी."
    ]
  },

  "rice brown spot": {
    diseaseEn: "Rice Brown Spot (Bipolaris oryzae)",
    diseaseHi: "धान का भूरा धब्बा रोग (ब्राउन स्पॉट)",
    diseaseMr: "भातावरील तपकिरी ठिपके (ब्राऊन स्पॉट)",
    schedule: [
      {
        category: "Protective Fungicide",
        categoryHi: "सुरक्षात्मक फफूंदनाशक",
        categoryMr: "संरक्षणात्मक बुरशीनाशक",
        molecule: "Mancozeb 75% WP (Dithane M-45)",
        moleculeHi: "मैंकोजेब 75% डब्ल्यूपी (डाइथेन एम-45)",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी (डायथेन एम-४५)",
        dosage: "2.5 g / Liter water (500 g / acre)",
        dosageHi: "2.5 ग्राम / लीटर पानी (500 ग्राम / एकड़)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (५०० ग्रॅम / एकर)",
        timing: "Spray at early appearance of oval brown lesions on leaves.",
        timingHi: "पत्तियों पर अंडाकार भूरे धब्बे दिखने पर छिड़काव करें।",
        timingMr: "पानांवर लंबगोलाकार तपकिरी ठिपके दिसताच फवारणी करावी."
      },
      {
        category: "Systemic Triazole",
        categoryHi: "अंतःप्रवाही ट्रायजोल",
        categoryMr: "आंतरप्रवाही ट्रायझोल",
        molecule: "Propiconazole 25% EC (Tilt)",
        moleculeHi: "प्रोपिकोनाजोल 25% ईसी (टिल्ट)",
        moleculeMr: "प्रोपिकोनाझोल २५% ईसी (टिल्ट)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Curative spray at boot leaf stage to safeguard panicles.",
        timingHi: "बाली निकलने की अवस्था में सुरक्षा हेतु छिड़काव करें।",
        timingMr: "लोंबी निघण्याच्या अवस्थेत सुरक्षेसाठी फवारणी करावी."
      }
    ],
    precautions: [
      "Top-dress with Muriate of Potash (MOP) to correct potassium deficiency.",
      "Apply zinc sulfate (25 kg/ha) at field preparation.",
      "Prevent drought stress in rainfed soils."
    ],
    precautionsHi: [
      "पोटैशियम की कमी दूर करने के लिए पोटाश (MOP) का प्रयोग करें।",
      "खेत की तैयारी के समय जिंक सल्फेट (25 किग्रा/हेक्टेयर) डालें।",
      "असिंचित खेतों में सूखे का तनाव न आने दें।"
    ],
    precautionsMr: [
      "पोटॅशची कमतरता भरून काढण्यासाठी म्युरेट ऑफ पोटॅश (MOP) टाकावे.",
      "जमीन तयार करताना झिंक सल्फेट (२५ किलो/हेक्टर) वापरावे.",
      "कोरडवाहू जमिनीत पाण्याचा ताण पडू देऊ नये."
    ]
  },

  "rice sheath blight": {
    diseaseEn: "Rice Sheath Blight (Rhizoctonia solani)",
    diseaseHi: "धान का शीथ ब्लाइट (तने का झुलसा)",
    diseaseMr: "भातावरील शित ब्लाइट / खोड करपा",
    schedule: [
      {
        category: "Systemic Fungicide",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Hexaconazole 5% SC (Contaf Plus)",
        moleculeHi: "हेक्साकोनाजोल 5% एससी (कॉन्टाफ प्लस)",
        moleculeMr: "हेक्साकोनाझोल ५% एससी (कॉन्टाफ प्लस)",
        dosage: "2.0 ml / Liter water (400 ml / acre)",
        dosageHi: "2.0 मिली / लीटर पानी (400 मिली / एकड़)",
        dosageMr: "२.० मिली / लिटर पाणी (४०० मिली / एकर)",
        timing: "Direct spray towards the plant base and water-line sheath.",
        timingHi: "पौधों के आधार और पानी की सतह वाली शीथ पर सीधा छिड़काव करें।",
        timingMr: "रोपांच्या बुंध्याकडील भागात व पाण्याच्या पातळीवरील खोडावर फवारणी करावी."
      },
      {
        category: "Antibiotic Curative",
        categoryHi: "एंटीबायोटिक कवकनाशी",
        categoryMr: "अँटिबायोटिक बुरशीनाशक",
        molecule: "Validamycin 3% L (Sheathmar)",
        moleculeHi: "वैलिडामाइसिन 3% एल (शीथमार)",
        moleculeMr: "व्हॅलिडामायसिन ३% एल (शीथमार)",
        dosage: "2.5 ml / Liter water (500 ml / acre)",
        dosageHi: "2.5 मिली / लीटर पानी (500 मिली / एकड़)",
        dosageMr: "२.५ मिली / लिटर पाणी (५०० मिली / एकर)",
        timing: "Spray at first sign of snake-skin lesions on lower sheaths.",
        timingHi: "निचले तने पर सांप की केंचुली जैसे धब्बे दिखते ही छिड़कें।",
        timingMr: "खालच्या खोडावर नागमोडी डाग दिसताच फवारणी करावी."
      }
    ],
    precautions: [
      "Avoid overly dense planting; maintain 20 × 15 cm seedling spacing.",
      "Conduct deep summer plowing to bury soil-borne sclerotia.",
      "Keep bunds clean of wild grass weeds like Echinochloa."
    ],
    precautionsHi: [
      "अत्यधिक घनी रोपाई से बचें; 20 × 15 सेमी की दूरी रखें।",
      "मिट्टी में दबे फफूंद बीजाणुओं को नष्ट करने हेतु गहरी गर्मी की जुताई करें।",
      "मेड़ों को जंगली घास से मुक्त रखें।"
    ],
    precautionsMr: [
      "जास्त दाट पुनर्लागवड टाळावी; २० × १५ सेमी अंतर ठेवावे.",
      "जमिनीतील बुरशी नष्ट करण्यासाठी उन्हाळ्यात खोल नांगरट करावी.",
      "बांधावरील अनावश्यक गवत काढून शेत स्वच्छ ठेवावे."
    ]
  },

  // ------------------------------------------------------------
  // COTTON (कपास / कापूस)
  // ------------------------------------------------------------
  "cotton bacterial blight": {
    diseaseEn: "Cotton Bacterial Blight (Xanthomonas citri pv. malvacearum)",
    diseaseHi: "कपास का जीवाणु झुलसा / काला आर्म (बैक्टीरियल ब्लाइट)",
    diseaseMr: "कापसावरील जिवाणू करपा / काळा हात रोग",
    schedule: [
      {
        category: "Copper + Bactericide",
        categoryHi: "कॉपर एवं जीवाणुनाशक",
        categoryMr: "कॉपर आणि जिवाणूनाशक",
        molecule: "Copper Oxychloride 50% WP (Blitox 50) + Streptocycline",
        moleculeHi: "कॉपर ऑक्सीक्लोराइड 50% डब्ल्यूपी + स्ट्रेप्टोसाइक्लिन",
        moleculeMr: "कॉपर ऑक्सिक्लोराईड ५०% डब्ल्यूपी + स्ट्रेप्टोसायक्लिन",
        dosage: "2.5 g / L (Copper) + 1.0 g / 10 L water (Streptocycline)",
        dosageHi: "2.5 ग्राम / ली (कॉपर) + 1.0 ग्राम / 10 ली पानी (स्ट्रेप्टोसाइक्लिन)",
        dosageMr: "२.५ ग्रॅम / ली (कॉपर) + १.० ग्रॅम / १० ली पाणी (स्ट्रेप्टोसायक्लिन)",
        timing: "Spray at first onset of angular water-soaked leaf spots.",
        timingHi: "पत्तियों पर कोणीय पानीदार धब्बे दिखते ही छिड़काव करें।",
        timingMr: "पानांवर कोनीय पाणथळ डाग दिसताच त्वरित फवारणी करावी."
      },
      {
        category: "Bio-Protection",
        categoryHi: "जैविक रक्षक",
        categoryMr: "जैविक संरक्षण",
        molecule: "Pseudomonas fluorescens 1% WP",
        moleculeHi: "स्यूडोमोनास फ्लोरोसेंट 1% डब्ल्यूपी",
        moleculeMr: "स्यूडोमोनास फ्लुरोसन्स १% डब्ल्यूपी",
        dosage: "5.0 g / Liter water (1 kg / acre)",
        dosageHi: "5.0 ग्राम / लीटर पानी (1 किग्रा / एकड़)",
        dosageMr: "५.० ग्रॅम / लिटर पाणी (१ किलो / एकर)",
        timing: "Foliar spray to stimulate systemic plant defense.",
        timingHi: "रोग प्रतिरोधक क्षमता बढ़ाने हेतु पत्तियों पर छिड़कें।",
        timingMr: "झाडांची प्रतिकारशक्ती वाढवण्यासाठी फवारणी करावी."
      }
    ],
    precautions: [
      "Acid-delint seeds before sowing to eradicate seed-borne bacteria.",
      "Prune and destroy severely infected branches showing black arm lesions.",
      "Avoid overhead sprinkler irrigation; maintain row drainage."
    ],
    precautionsHi: [
      "बुवाई से पहले बीजों का तेजाब से शोधन (एसिड डीलिंटिंग) करें।",
      "काले धब्बे वाली गंभीर रोगग्रस्त टहनियों को काटकर नष्ट करें।",
      "फव्वारा सिंचाई से बचें और जल निकासी सुनिश्चित करें।"
    ],
    precautionsMr: [
      "पेरणीपूर्वी बियाण्यांची ॲसिडने प्रक्रिया (डीलिंटिंग) करावी.",
      "काळा हात लागलेल्या रोगट फांद्या छाटून नष्ट कराव्यात.",
      "तुषार सिंचन टाळावे व पाण्याचा निचरा योग्य ठेवावा."
    ]
  },

  "cotton leaf curl virus": {
    diseaseEn: "Cotton Leaf Curl Virus (CLCuV)",
    diseaseHi: "कपास का पत्ता मरोड़ विषाणु (लीफ कर्ल वायरस)",
    diseaseMr: "कापसावरील चुरडा-मुरडा / पाने आकसणे विषाणू",
    schedule: [
      {
        category: "Whitefly Vector Control",
        categoryHi: "सफेद मक्खी नियंत्रण कीटनाशक",
        categoryMr: "पांढरी माशी नियंत्रण कीटकनाशक",
        molecule: "Diafenthiuron 50% WP (Pegasus)",
        moleculeHi: "डायफेंथियूरॉन 50% डब्ल्यूपी (पेगासस)",
        moleculeMr: "डायफेन्थियुरॉन ५०% डब्ल्यूपी (पेगासस)",
        dosage: "1.25 g / Liter water (250 g / acre)",
        dosageHi: "1.25 ग्राम / लीटर पानी (250 ग्राम / एकड़)",
        dosageMr: "१.२५ ग्रॅम / लिटर पाणी (२५० ग्रॅम / एकर)",
        timing: "Immediate spray at initial signs of whitefly nymph colonization.",
        timingHi: "पत्तियों के नीचे सफेद मक्खी दिखते ही तत्काल छिड़कें।",
        timingMr: "पानांच्या मागे पांढरी माशी दिसताच तत्काळ फवारणी करावी."
      },
      {
        category: "Systemic Insecticide",
        categoryHi: "अंतःप्रवाही कीटनाशक",
        categoryMr: "आंतरप्रवाही कीटकनाशक",
        molecule: "Dinotefuran 20% SG (Token / Oshin)",
        moleculeHi: "डिनोटेफ्यूरॉन 20% एसजी (टोकन / ओशिन)",
        moleculeMr: "डिनोटेफ्युरॉन २०% एसजी (टोकन / ओशिन)",
        dosage: "0.4 g / Liter water (80 g / acre)",
        dosageHi: "0.4 ग्राम / लीटर पानी (80 ग्राम / एकड़)",
        dosageMr: "०.४ ग्रॅम / लिटर पाणी (८० ग्रॅम / एकर)",
        timing: "Alternate spray after 12-14 days for systemic vector suppression.",
        timingHi: "12-14 दिनों के अंतराल पर बदल कर छिड़काव करें।",
        timingMr: "१२-१४ दिवसांनंतर आलटून-पालटून फवारणी करावी."
      },
      {
        category: "Botanical Deterrent",
        categoryHi: "वानस्पतिक नीम अर्क",
        categoryMr: "सेंद्रिय निंबोळी अर्क",
        molecule: "Neem Oil 10,000 ppm / NSKE 5%",
        moleculeHi: "नीम तेल 10,000 पीपीएम / एनएसकेई 5%",
        moleculeMr: "निंबोळी तेल १०,००० पीपीएम / एनएसकेई ५%",
        dosage: "2.5 ml / Liter water",
        dosageHi: "2.5 मिली / लीटर पानी",
        dosageMr: "२.५ मिली / लिटर पाणी",
        timing: "Weekly preventative spray to deter vector oviposition.",
        timingHi: "सफेद मक्खी को अंडे देने से रोकने हेतु साप्ताहिक छिड़कें।",
        timingMr: "माशीला अंडी घालण्यापासून रोखण्यासाठी आठवड्यातून एकदा फवारावे."
      }
    ],
    precautions: [
      "Erect 20 yellow sticky traps per acre to monitor and trap whitefly adults.",
      "Rogue out and bury early infected stunted plants before vectors spread.",
      "Keep field borders clear of alternate weed hosts."
    ],
    precautionsHi: [
      "प्रति एकड़ 20 पीले चिपचिपे जाल (येलो स्टिकी ट्रैप) लगाएं।",
      "शुरुआती रोगी बौने पौधों को उखाड़कर तुरंत जमीन में दबा दें।",
      "खेत के किनारों से खरपतवार पूरी तरह साफ रखें।"
    ],
    precautionsMr: [
      "एकरी २० पिवळे चिकट सापळे लावून पांढऱ्या माशीची देखरेख करावी.",
      "सुरुवातीला बाधित खुंटलेली रोपे उपटून जमिनीत गाडून टाकावीत.",
      "शेताचे बांध तणमुक्त ठेवून पर्यायी आश्रयस्थाने नष्ट करावीत."
    ]
  },

  "cotton grey mildew": {
    diseaseEn: "Cotton Grey Mildew / Dahiya (Ramularia areola)",
    diseaseHi: "कपास का दहिया रोग (ग्रे मिल्ड्यू)",
    diseaseMr: "कापसावरील दहिया रोग / करडा भुरी",
    schedule: [
      {
        category: "Contact Sulphur",
        categoryHi: "घुलनशील गंधक",
        categoryMr: "पाण्यात विरघळणारे गंधक",
        molecule: "Wettable Sulphur 80% WDG (Sulfex)",
        moleculeHi: "घुलनशील सल्फर 80% डब्ल्यूडीजी (सल्फेक्स)",
        moleculeMr: "सल्फर ८०% डब्ल्यूडीजी (सल्फेक्स)",
        dosage: "3.0 g / Liter water (600 g / acre)",
        dosageHi: "3.0 ग्राम / लीटर पानी (600 ग्राम / एकड़)",
        dosageMr: "३.० ग्रॅम / लिटर पाणी (६०० ग्रॅम / एकर)",
        timing: "Spray underside of foliage at first appearance of frosted white patches.",
        timingHi: "पत्तियों की निचली सतह पर सफेद धब्बे दिखने पर छिड़कें।",
        timingMr: "पानांच्या खालच्या बाजूला पांढरे डाग दिसताच फवारणी करावी."
      },
      {
        category: "Systemic Strobilurin",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Kresoxim-methyl 44.3% SC (Ergon)",
        moleculeHi: "क्रेसोक्सिम-मिथाइल 44.3% एससी (एर्गॉन)",
        moleculeMr: "क्रेसॉक्सिम-मिथाईल ४४.३% एससी (एर्गॉन)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Curative spray for post-monsoon humid outbreaks.",
        timingHi: "मानसून के बाद अधिक नमी होने पर उपचारात्मक छिड़काव करें।",
        timingMr: "पावसाळ्यानंतर जास्त दमट हवेत उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Maintain 90 × 60 cm row spacing to allow sunlight penetration into canopy.",
      "Avoid excess moisture stagnation in black cotton soils.",
      "Collect and safely burn fallen infected leaves after harvest."
    ],
    precautionsHi: [
      "धूप के प्रवेश के लिए 90 × 60 सेमी की उचित दूरी रखें।",
      "काली मिट्टी में अत्यधिक जलभराव से बचें।",
      "कटाई के बाद गिरी हुई रोगग्रस्त पत्तियों को जलाकर नष्ट करें।"
    ],
    precautionsMr: [
      "सूर्यप्रकाश झाडांच्या खालीपर्यंत पोहोचण्यासाठी ९० × ६० सेमी अंतर ठेवावे.",
      "काळीच्या जमिनीत पाणी साचून राहणार नाही याची दक्षता घ्यावी.",
      "हंगाम संपल्यावर पडलेली रोगट पाने गोळा करून जाळून टाकावीत."
    ]
  },

  "cotton alternaria leaf spot": {
    diseaseEn: "Cotton Alternaria Leaf Spot (Alternaria macrospora)",
    diseaseHi: "कपास का अल्टरनेरिया पर्ण धब्बा रोग",
    diseaseMr: "कापसावरील अल्टरनेरिया करपा / ठिपके",
    schedule: [
      {
        category: "Contact / Protective Fungicide",
        categoryHi: "सुरक्षात्मक फफूंदनाशक",
        categoryMr: "संरक्षणात्मक बुरशीनाशक",
        molecule: "Mancozeb 75% WP (Dithane M-45)",
        moleculeHi: "मैंकोजेब 75% डब्ल्यूपी (डाइथेन एम-45)",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी (डायथेन एम-४५)",
        dosage: "2.5 g / Liter water (500 g / acre)",
        dosageHi: "2.5 ग्राम / लीटर पानी (500 ग्राम / एकड़)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (५०० ग्रॅम / एकर)",
        timing: "Spray at initial appearance of concentric target spots on lower leaves.",
        timingHi: "निचली पत्तियों पर गोल छल्लेदार धब्बे दिखने पर छिड़काव करें।",
        timingMr: "खालच्या पानांवर गोल चक्राकार ठिपके दिसताच फवारणी करावी."
      },
      {
        category: "Systemic Curative Triazole",
        categoryHi: "प्रणालीगत उपचारात्मक कवकनाशी",
        categoryMr: "आंतरप्रवाही उपचारात्मक बुरशीनाशक",
        molecule: "Propiconazole 25% EC (Tilt)",
        moleculeHi: "प्रोपिकोनाज़ोल 25% ईसी (टिल्ट)",
        moleculeMr: "प्रोपिकोनाझोल २५% ईसी (टिल्ट)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Apply if lesions coalesce causing shot-holes and defoliation.",
        timingHi: "धब्बे आपस में मिलकर छेद बनने और पत्तियां झड़ने पर छिड़कें।",
        timingMr: "ठिपके एकत्र येऊन पानांना छिद्रे पडू लागल्यास फवारणी करावी."
      }
    ],
    precautions: [
      "Seed treatment with Thiram 75% WP @ 3.0 g/kg seed before sowing.",
      "Maintain proper canopy aeration by weeding and recommended row spacing.",
      "Collect and burn crop debris after harvest to destroy overwintering conidia."
    ],
    precautionsHi: [
      "बुवाई से पहले थीरम 75% WP @ 3 ग्राम प्रति किग्रा बीज से बीज उपचार करें।",
      "निराई-गुड़ाई और उचित दूरी रखकर पौधों में हवा का संचार बनाए रखें।",
      "फसल कटाई के बाद अवशेषों को एकत्र कर जला दें।"
    ],
    precautionsMr: [
      "लागवडीपूर्वी थायरम ७५% डब्ल्यूपी @ ३ ग्रॅम प्रति किलो बियाण्यावर बीजप्रक्रिया करावी.",
      "योग्य अंतर व खुरपणी करून पिकात हवा खेळती राहील याची काळजी घ्यावी.",
      "कापणीनंतर पिकाचे अवशेष गोळा करून नष्ट करावेत."
    ]
  },

  // ------------------------------------------------------------
  // SUGARCANE (गन्ना / ऊस)
  // ------------------------------------------------------------
  "sugarcane red rot": {
    diseaseEn: "Sugarcane Red Rot (Colletotrichum falcatum)",
    diseaseHi: "गन्ने का लाल सड़न रोग (रेड रॉट)",
    diseaseMr: "उसाचा तांबेरा / लाल सड (रेड रॉट)",
    schedule: [
      {
        category: "Sett Treatment / Basal Drench",
        categoryHi: "बीज टुकड़ा उपचार एवं ड्रेंचिंग",
        categoryMr: "बेणे प्रक्रिया व आळवणी",
        molecule: "Carbendazim 50% WP (Bavistin)",
        moleculeHi: "कार्बेन्डाजिम 50% डब्ल्यूपी (बाविस्टिन)",
        moleculeMr: "कार्बेन्डाझिम ५०% डब्ल्यूपी (बाविस्टिन)",
        dosage: "2.0 g / Liter water (sett dip 15 min or stool drenching)",
        dosageHi: "2.0 ग्राम / लीटर पानी (15 मिनट बीज डुबोएं या जड़ों में डालें)",
        dosageMr: "२.० ग्रॅम / लिटर पाणी (१५ मिनिटे बेणे बुडवून ठेवा किंवा आळवणी करा)",
        timing: "Soak seed setts prior to planting; drench soil basin around affected clumps.",
        timingHi: "रोपाई से पूर्व बीज टुकड़ों को भिगोएं; रोगी थालों में मिट्टी पर डालें।",
        timingMr: "लागवडीपूर्वी बेणे प्रक्रिया करावी; रोगट उसाच्या बुंध्याशी आळवणी करावी."
      },
      {
        category: "Bio-Enriched Manure",
        categoryHi: "जैविक संवर्धित खाद",
        categoryMr: "जैविक समृद्ध खत",
        molecule: "Trichoderma viride @ 5 kg / ton FYM",
        moleculeHi: "ट्राइकोडर्मा विरिडी 5 किग्रा / टन गोबर खाद",
        moleculeMr: "ट्रायकोडर्मा व्हिरिडी ५ किलो / टन शेणखत",
        dosage: "Soil application @ 500 kg enriched FYM / acre",
        dosageHi: "500 किग्रा संवर्धित गोबर खाद प्रति एकड़ खेत में डालें",
        dosageMr: "५०० किलो समृद्ध शेणखत प्रति एकर जमिनीत मिसळावे",
        timing: "Apply at planting furrow to colonize rhizosphere.",
        timingHi: "बुवाई के समय नालियों में डालें।",
        timingMr: "लागवडीच्या सरीमध्ये शेणखतात मिसळून द्यावे."
      }
    ],
    precautions: [
      "Immediately uproot and burn entire affected sugarcane clumps.",
      "Never take a ratoon crop from a red rot affected plot.",
      "Practice 2-3 year crop rotation with paddy or sunnhemp green manure."
    ],
    precautionsHi: [
      "प्रभावित गन्ने के पूरे झुंड को जड़ सहित उखाड़कर जला दें।",
      "रोगग्रस्त खेत से पेड़ी (रतून) की फसल कभी न लें।",
      "धान या सनई की हरी खाद के साथ 2-3 साल का फसल चक्र अपनाएं।"
    ],
    precautionsMr: [
      "रोगट उसाचे संपूर्ण बेट मुळासकट उपटून जाळून टाकावे.",
      "रेड रॉट झालेल्या शेतात खोडवा पीक अजिबात घेऊ नये.",
      "भात किंवा तागाच्या हिरवळीच्या खतासह २-३ वर्षांची पिकांची फेरपालट करावी."
    ]
  },

  "sugarcane smut": {
    diseaseEn: "Sugarcane Whip Smut (Sporisorium scitamineum)",
    diseaseHi: "गन्ने का कंडुआ रोग (व्हिप स्मट)",
    diseaseMr: "उसाचा चाबूक काजळी रोग (स्मट)",
    schedule: [
      {
        category: "Systemic Triazole",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Triadimefon 25% WP (Bayleton)",
        moleculeHi: "ट्रायडाइमेफॉन 25% डब्ल्यूपी (बेलेटॉन)",
        moleculeMr: "ट्रायडायमेफॉन् २५% डब्ल्यूपी (बेलेटॉन)",
        dosage: "1.0 g / Liter water (sett dip 30 min / foliar spray)",
        dosageHi: "1.0 ग्राम / लीटर पानी (30 मिनट बीज डुबोएं या छिड़कें)",
        dosageMr: "१.० ग्रॅम / लिटर पाणी (३० मिनिटे बेणे बुडवा किंवा फवारा)",
        timing: "Sett treatment before planting; foliar spray if whip emerges.",
        timingHi: "बुवाई से पहले बीज उपचार करें; चाबुक दिखने पर छिड़कें।",
        timingMr: "लागवडीपूर्वी बेणे प्रक्रिया; चाबूक दिसल्यास फवारणी करावी."
      }
    ],
    precautions: [
      "Cover whip in a plastic bag before cutting off to prevent spore flight, then burn.",
      "Moist Hot Water Treatment (MHAT) of setts at 52°C for 30 minutes.",
      "Plant smut-resistant cultivars (e.g., Co 86032, CoM 0265)."
    ],
    precautionsHi: [
      "चाबुक को काटने से पहले प्लास्टिक थैली से ढकें ताकि बीजाणु न उड़ें, फिर जलाएं।",
      "बीज टुकड़ों का 52°C पर 30 मिनट गर्म पानी से उपचार करें।",
      "को 86032 जैसी रोग प्रतिरोधी किस्में लगाएं।"
    ],
    precautionsMr: [
      "चाबूक कापण्यापूर्वी त्यावर प्लास्टिक पिशवी घालावी जेणेकरून काजळी उडणार नाही, नंतर जाळावे.",
      "बेण्यांवर ५२° से. तापमानात ३० मिनिटे उष्णजल प्रक्रिया करावी.",
      "को ८६०३२ सारख्या काजळी-प्रतिकारक जातींची लागवड करावी."
    ]
  },

  "sugarcane rust": {
    diseaseEn: "Sugarcane Rust (Puccinia melanocephala)",
    diseaseHi: "गन्ने का गेरुई / रस्ट रोग",
    diseaseMr: "उसावरील तांबेरा (रस्ट)",
    schedule: [
      {
        category: "Contact / Protective",
        categoryHi: "सुरक्षात्मक फफूंदनाशक",
        categoryMr: "संरक्षणात्मक बुरशीनाशक",
        molecule: "Mancozeb 75% WP (Dithane M-45)",
        moleculeHi: "मैंकोजेब 75% डब्ल्यूपी (डाइथेन एम-45)",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी (डायथेन एम-४५)",
        dosage: "2.5 g / Liter water (500 g / acre)",
        dosageHi: "2.5 ग्राम / लीटर पानी (500 ग्राम / एकड़)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (५०० ग्रॅम / एकर)",
        timing: "Spray at first appearance of orange-brown pustules on leaves.",
        timingHi: "पत्तियों पर नारंगी-भूरे फफोले दिखने पर छिड़काव करें।",
        timingMr: "पानांवर नारंगी-तपकिरी रंगाचे फोड दिसताच फवारणी करावी."
      },
      {
        category: "Strobilurin Curative",
        categoryHi: "रोगनाशक फफूंदनाशक",
        categoryMr: "रोगनाशक बुरशीनाशक",
        molecule: "Azoxystrobin 23% SC (Amistar)",
        moleculeHi: "एज़ोक्सीस्ट्रोबिन 23% एससी (एमिस्टार)",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन २३% एससी (अमिस्टार)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Apply if rust spreads upward into canopy.",
        timingHi: "यदि रोग ऊपरी पत्तियों में फैले तो छिड़काव करें।",
        timingMr: "रोग वरच्या पानांवर पसरल्यास उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Strip off lower dry leaves (trash mulching) to improve airflow.",
      "Avoid excessive urea; balance with potash fertilization.",
      "Ensure proper drainage in furrows."
    ],
    precautionsHi: [
      "हवा के संचार हेतु निचली सूखी पत्तियों को निकालें।",
      "यूरिया का अधिक प्रयोग न करें; पोटाश संतुलित रखें।",
      "नालियों में जल निकासी सुनिश्चित करें।"
    ],
    precautionsMr: [
      "हवा खेळती राहण्यासाठी उसाची खालची सुकलेली पाचट काढावी.",
      "जास्त युरिया देणे टाळावे; पोटॅशचा संतुलित वापर करावा.",
      "सरींमध्ये पाण्याचा योग्य निचरा ठेवावा."
    ]
  },

  "sugarcane wilt": {
    diseaseEn: "Sugarcane Wilt (Cephalosporium / Fusarium sacchari)",
    diseaseHi: "गन्ने का उकठा / विल्ट रोग",
    diseaseMr: "उसाचा मर रोग (विल्ट)",
    schedule: [
      {
        category: "Systemic Soil & Stool Drench",
        categoryHi: "प्रणालीगत जड़-सींचन फफूंदनाशक",
        categoryMr: "मुळांशी आळवणी बुरशीनाशक",
        molecule: "Carbendazim 50% WP (Bavistin)",
        moleculeHi: "कार्बेन्डाजिम 50% डब्ल्यूपी (बाविस्टिन)",
        moleculeMr: "कार्बेन्डाझिम ५०% डब्ल्यूपी (बाविस्टीन)",
        dosage: "2.0 g / Liter water (Drench soil basin around affected stools)",
        dosageHi: "2.0 ग्राम / लीटर पानी (प्रभावित थालों में जड़ के पास सींचें)",
        dosageMr: "२.० ग्रॅम / लिटर पाणी (बाधित उसाच्या बुंध्याभोवती आळवणी करावी)",
        timing: "Apply at first signs of crown yellowing and stalk shriveling.",
        timingHi: "शीर्ष पत्तियां पीली पड़ने और तना सिकुड़ने पर तुरंत जड़ों में डालें।",
        timingMr: "शेंड्याची पाने पिवळी पडताच आणि कांडी सुकू लागताच आळवणी करावी."
      },
      {
        category: "Sett Treatment Protectant",
        categoryHi: "बीज-उपचार सुरक्षा",
        categoryMr: "बेणे प्रक्रिया संरक्षण",
        molecule: "Thiophanate Methyl 70% WP (Roko)",
        moleculeHi: "थियोफिनेट मिथाइल 70% डब्ल्यूपी (रोको)",
        moleculeMr: "थायोफॅनेट मिथाईल ७०% डब्ल्यूपी (रोको)",
        dosage: "1.5 g / Liter water (Sett dip for 15 minutes before planting)",
        dosageHi: "1.5 ग्राम / लीटर पानी (बुवाई से पूर्व 15 मिनट टुकड़ों को डुबोएं)",
        dosageMr: "१.५ ग्रॅम / लिटर पाणी (लागवडीपूर्वी १५ मिनिटे बेणे बुडवून ठेवावे)",
        timing: "Pre-planting sett dip for new planting seasons.",
        timingHi: "नई बुवाई के समय बेझ उपचार हेतु प्रयोग करें।",
        timingMr: "नवीन लागवडीच्या वेळी बेणे प्रक्रियेसाठी वापरावे."
      }
    ],
    precautions: [
      "Immediately rogue out and destroy severely wilted clumps including root systems.",
      "Avoid water stagnation in furrows; ensure adequate drainage.",
      "Do not take ratoon crops in wilt-affected field plots."
    ],
    precautionsHi: [
      "प्रभावित पौधों को जड़ों सहित तुरंत उखाड़कर नष्ट करें।",
      "खेत में पानी भरने न दें; जल निकासी का उचित प्रबंध करें।",
      "उकठा प्रभावित खेतों में पेड़ी (रतून) की फसल न लें।"
    ],
    precautionsMr: [
      "बाधित उसाचे खोडके मुळासकट उपटून नष्ट करावेत.",
      "शेतात पाणी साचू देऊ नये; योग्य निचरा ठेवावा.",
      "मर रोग पडलेल्या शेतात खोडवा पीक घेऊ नये."
    ]
  },

  "sugarcane grassy shoot": {
    diseaseEn: "Sugarcane Grassy Shoot Disease - GSD (Phytoplasma)",
    diseaseHi: "गन्ने का घासिया प्ररोह रोग (जीएसडी)",
    diseaseMr: "उसाचा गवताळ वाढ रोग (जीएसडी)",
    schedule: [
      {
        category: "Systemic Vector Control Insecticide",
        categoryHi: "प्रणालीगत कीट-वाहक नियंत्रक",
        categoryMr: "प्रणालीगत कीटक-वाहक नियंत्रक",
        molecule: "Imidacloprid 17.8% SL (Confidor)",
        moleculeHi: "इमिडाक्लोप्रिड 17.8% एसएल (कॉन्फिडोर)",
        moleculeMr: "इमिडाक्लोप्रिड १७.८% एसएल (कॉन्फिडॉर)",
        dosage: "0.5 ml / Liter water (100 ml / acre)",
        dosageHi: "0.5 मिली / लीटर पानी (100 मिली / एकड़)",
        dosageMr: "०.५ मिली / लिटर पाणी (१०० मिली / एकर)",
        timing: "Foliar spray to eliminate sap-sucking vector aphids (Melanaphis sacchari).",
        timingHi: "माहू और रस चूसक कीटों को समाप्त करने के लिए पत्तियों पर छिड़कें।",
        timingMr: "मावा व रस शोषक किडींच्या नियंत्रणासाठी पानांवर फवारणी करावी."
      },
      {
        category: "Alternative Vector Control",
        categoryHi: "वैकल्पिक वाहक नियंत्रक",
        categoryMr: "पर्यायी वाहक नियंत्रक",
        molecule: "Dimethoate 30% EC (Rogor)",
        moleculeHi: "डाइमेथोएट 30% ईसी (रोगोर)",
        moleculeMr: "डायमेथोएट ३०% ईसी (रोगोर)",
        dosage: "1.7 ml / Liter water (350 ml / acre)",
        dosageHi: "1.7 मिली / लीटर पानी (350 मिली / एकड़)",
        dosageMr: "१.७ मिली / लिटर पाणी (३५० मिली / एकर)",
        timing: "Spray at tillering stage if aphid colonies are detected.",
        timingHi: "कल्ले फूटते समय माहू कीट दिखने पर छिड़काव करें।",
        timingMr: "फुटवे फुटण्याच्या अवस्थेत मावा आढळल्यास फवारणी करावी."
      }
    ],
    precautions: [
      "Rogue out and burn bushy grassy shoot clumps as soon as detected.",
      "Hot water treatment (HWT) of seed setts at 52°C for 30 minutes destroys phytoplasma.",
      "Never harvest ratoon crops from infected fields.",
      "Use certified disease-free tissue-cultured plantlets."
    ],
    precautionsHi: [
      "घास जैसे पतले कल्ले वाले गुच्छों को तुरंत उखाड़कर जला दें।",
      "52°C पर 30 मिनट गर्म पानी उपचार (HWT) से फाइटोप्लाज्मा नष्ट होता है।",
      "प्रभावित खेत से कभी पेड़ी (रतून) न रखें।",
      "प्रमाणित टिशू कल्चर या ऊष्मा-उपचारित बेझ का ही उपयोग करें।"
    ],
    precautionsMr: [
      "गवतासारखे बारीक फुटवे आलेले खोडके तात्काळ उपटून जाळावेत.",
      "५२° से. तापमानात ३० मिनिटे उष्णजल प्रक्रिया केल्याने फायटोप्लाझ्मा नष्ट होतो.",
      "बाधित पिकाचा खोडवा अजिबात घेऊ नये.",
      "प्रमाणित टिश्यू कल्चर किंवा बीजप्रक्रिया केलेले बेणेच वापरावे."
    ]
  },

  // ------------------------------------------------------------
  // WHEAT (गेहूं / गहू)
  // ------------------------------------------------------------
  "wheat yellow rust": {
    diseaseEn: "Wheat Stripe / Yellow Rust (Puccinia striiformis)",
    diseaseHi: "गेहूं का पीला रतुआ / हल्दी रोग (येलो रस्ट)",
    diseaseMr: "गव्हावरील पिवळा तांबेरा / हळदी रोग (यलो रस्ट)",
    schedule: [
      {
        category: "Systemic Triazole (Gold Standard)",
        categoryHi: "विशिष्ट अंतःप्रवाही ट्रायजोल",
        categoryMr: "विशिष्ट आंतरप्रवाही ट्रायझोल",
        molecule: "Propiconazole 25% EC (Tilt / Bumper)",
        moleculeHi: "प्रोपिकोनाजोल 25% ईसी (टिल्ट / बंपर)",
        moleculeMr: "प्रोपिकोनाझोल २५% ईसी (टिल्ट / बंपर)",
        dosage: "1.0 ml / Liter water (200 ml in 200 L water / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली प्रति एकड़ 200 ली पानी में)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली प्रति एकर २०० ली पाण्यात)",
        timing: "Single timely spray halts rust completely within 48-72 hours. Apply immediately upon spotting yellow stripes.",
        timingHi: "पत्तियों पर पीली धारियां दिखते ही तुरंत छिड़कें। 48-72 घंटे में रोग पूरी तरह रुक जाता है।",
        timingMr: "पानांवर पिवळ्या पट्ट्या दिसताच तत्काळ फवारणी करावी. ४८-७२ तासांत रोग पूर्ण नियंत्रणात येतो."
      },
      {
        category: "Broad-Spectrum Triazole",
        categoryHi: "व्यापक असरकारक फफूंदनाशक",
        categoryMr: "व्यापक आंतरप्रवाही बुरशीनाशक",
        molecule: "Tebuconazole 25.9% EC (Folicur)",
        moleculeHi: "टेबुकोनाजोल 25.9% ईसी (फॉलिक्योर)",
        moleculeMr: "तेबुकोनाझोल २५.९% ईसी (फॉलिक्युअर)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Curative spray if yellow pustules spread across upper flag leaves.",
        timingHi: "झंडा पत्ती तक रोग फैलने पर उपचारात्मक छिड़काव करें।",
        timingMr: "ध्वजपानावर (वरच्या पानावर) रोग पसरल्यास उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Grow rust-resistant varieties (HD 2967, HD 3086, DBW 187, DBW 222).",
      "Avoid delayed sowing in Northern Plains & Himalayan foothills.",
      "Scout fields closely during cool, foggy days in Dec-Feb."
    ],
    precautionsHi: [
      "रोग प्रतिरोधी किस्में (HD 2967, HD 3086, DBW 187, DBW 222) ही बोएं।",
      "उत्तरी मैदानों में गेहूं की देर से बुवाई से बचें।",
      "दिसंबर से फरवरी के कोहरे वाले दिनों में खेतों का नियमित निरीक्षण करें।"
    ],
    precautionsMr: [
      "तांबेरा प्रतिकारक सुधारित जातींची (HD 2967, HD 3086, DBW 187) लागवड करावी.",
      "उशिरा पेरणी करणे टाळावे.",
      "थंडीच्या व धुक्याच्या दिवसांत शेताची नियमित पाहणी करावी."
    ]
  },

  "wheat brown rust": {
    diseaseEn: "Wheat Brown / Leaf Rust (Puccinia triticina)",
    diseaseHi: "गेहूं का भूरा रतुआ (ब्राउन रस्ट)",
    diseaseMr: "गव्हावरील तपकिरी तांबेरा (ब्राऊन रस्ट)",
    schedule: [
      {
        category: "Systemic Triazole",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Tebuconazole 25.9% EC or Propiconazole 25% EC",
        moleculeHi: "टेबुकोनाजोल 25.9% ईसी या प्रोपिकोनाजोल 25% ईसी",
        moleculeMr: "तेबुकोनाझोल २५.९% ईसी किंवा प्रोपिकोनाझोल २५% ईसी",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Spray at first sign of scattered orange-brown pustules.",
        timingHi: "पत्तियों पर बिखरे भूरे-नारंगी फफोले दिखते ही छिड़कें।",
        timingMr: "पानांवर विखुरलेले तपकिरी फोड दिसताच फवारणी करावी."
      }
    ],
    precautions: [
      "Plant recommended rust-resistant varieties for Central and South zones.",
      "Ensure balanced NPK fertilization; avoid excess urea nitrogen.",
      "Provide timely irrigation at CRI, tillering, and heading stages."
    ],
    precautionsHi: [
      "मध्य व दक्षिण भारत के लिए अनुशंसित प्रतिरोधी किस्में लगाएं।",
      "संतुलित खाद डालें; अत्यधिक यूरिया से बचें।",
      "क्राउन रूट और बाली बनते समय समय पर पानी दें।"
    ],
    precautionsMr: [
      "मध्य व दक्षिण भारतासाठी शिफारस केलेल्या प्रतिकारक जाती पेराव्यात.",
      "संतुलित खत व्यवस्थापन करा; अति नत्र टाळा.",
      "मुकुटमुळे फुटताना व पोटरीच्या वेळी वेळेवर पाणी द्या."
    ]
  },

  "wheat powdery mildew": {
    diseaseEn: "Wheat Powdery Mildew (Blumeria graminis)",
    diseaseHi: "गेहूं का चूर्णिल आसिता / छाछिया रोग (पाउडरी मिल्ड्यू)",
    diseaseMr: "गव्हावरील भुरी रोग (पावडरी मिल्ड्यू)",
    schedule: [
      {
        category: "Contact Sulphur",
        categoryHi: "घुलनशील गंधक",
        categoryMr: "पाण्यात विरघळणारे गंधक",
        molecule: "Wettable Sulphur 80% WDG (Sulfex)",
        moleculeHi: "घुलनशील सल्फर 80% डब्ल्यूडीजी (सल्फेक्स)",
        moleculeMr: "सल्फर ८०% डब्ल्यूडीजी (सल्फेक्स)",
        dosage: "3.0 g / Liter water (600 g / acre)",
        dosageHi: "3.0 ग्राम / लीटर पानी (600 ग्राम / एकड़)",
        dosageMr: "३.० ग्रॅम / लिटर पाणी (६०० ग्रॅम / एकर)",
        timing: "Spray at initial onset of white powdery patches on lower leaves.",
        timingHi: "निचली पत्तियों पर सफेद चूर्ण दिखते ही छिड़काव करें।",
        timingMr: "खालच्या पानांवर पांढरी भुकटी दिसताच फवारणी करावी."
      },
      {
        category: "Systemic Triazole",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Hexaconazole 5% EC (Contaf)",
        moleculeHi: "हेक्साकोनाजोल 5% ईसी (कॉन्टाफ)",
        moleculeMr: "हेक्साकोनाझोल ५% ईसी (कॉन्टाफ)",
        dosage: "1.5 ml / Liter water (300 ml / acre)",
        dosageHi: "1.5 मिली / लीटर पानी (300 मिली / एकड़)",
        dosageMr: "१.५ मिली / लिटर पाणी (३०० मिली / एकर)",
        timing: "Curative spray if white mildew advances to upper canopy.",
        timingHi: "रोग ऊपरी पत्तों पर फैलने पर उपचारात्मक छिड़काव करें।",
        timingMr: "रोग वरच्या पानांवर वाढल्यास उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Avoid overly dense sowing; maintain proper seed drill spacing.",
      "Do not over-irrigate during cold, foggy weather.",
      "Ensure balanced soil potassium levels."
    ],
    precautionsHi: [
      "अत्यधिक घनी बुवाई न करें; कतारों में उचित दूरी रखें।",
      "ठंड और कोहरे में अधिक सिंचाई न करें।",
      "मिट्टी में पोटाश की मात्रा संतुलित रखें।"
    ],
    precautionsMr: [
      "जास्त दाट पेरणी टाळावी; योग्य अंतर राखावे.",
      "थंडीच्या दिवसांत अतिरिक्त पाणी देणे टाळावे.",
      "जमिनीत पालाशचे प्रमाण योग्य ठेवावे."
    ]
  },

  // ------------------------------------------------------------
  // CHILLI (हरी मिर्च / मिरची)
  // ------------------------------------------------------------
  "chilli leaf curl": {
    diseaseEn: "Chilli Leaf Curl Virus / Murda Disease",
    diseaseHi: "मिर्च का पर्ण कुंचन / मुरड़ा रोग (लीफ कर्ल वायरस)",
    diseaseMr: "मिरचीवरील चुरडा-मुरडा / बोकड्या रोग (लीफ कर्ल)",
    schedule: [
      {
        category: "Vector Knock-Down Combination",
        categoryHi: "थ्रिप्स व माइट्स नाशक संयुक्त घोल",
        categoryMr: "थ्रिप्स व कोळी नाशक संयुक्त फवारणी",
        molecule: "Fipronil 5% SC (Regent) + Acetamiprid 20% SP (Pride)",
        moleculeHi: "फिप्रोनिल 5% एससी + एसिटामिप्रिड 20% एसपी",
        moleculeMr: "फिप्रोनिल ५% एससी + ॲसिटामिप्रिड २०% एसपी",
        dosage: "1.5 ml / L (Fipronil) + 0.5 g / L (Acetamiprid)",
        dosageHi: "1.5 मिली / ली (फिप्रोनिल) + 0.5 ग्राम / ली (एसिटामिप्रिड)",
        dosageMr: "१.५ मिली / ली (फिप्रोनिल) + ०.५ ग्रॅम / ली (ॲसिटामिप्रिड)",
        timing: "Apply at first sign of upward leaf cupping or thrips scraping.",
        timingHi: "पत्तियां ऊपर की ओर मुड़ने या खुरचन दिखते ही छिड़कें।",
        timingMr: "पाने वरच्या बाजूला वाटीसारखी वळू लागताच तत्काळ फवारावे."
      },
      {
        category: "Mite & Whitefly Specialist",
        categoryHi: "मकड़ी एवं सफेद मक्खी नाशक",
        categoryMr: "कोळी व पांढरी माशी नाशक",
        molecule: "Diafenthiuron 50% WP (Pegasus)",
        moleculeHi: "डायफेंथियूरॉन 50% डब्ल्यूपी (पेगासस)",
        moleculeMr: "डायफेन्थियुरॉन ५०% डब्ल्यूपी (पेगासस)",
        dosage: "1.25 g / Liter water (250 g / acre)",
        dosageHi: "1.25 ग्राम / लीटर पानी (250 ग्राम / एकड़)",
        dosageMr: "१.२५ ग्रॅम / लिटर पाणी (२५० ग्रॅम / एकर)",
        timing: "Alternate spray to suppress mite colonies on leaf undersides.",
        timingHi: "पत्तियों के नीचे मकड़ी के प्रकोप को रोकने हेतु छिड़कें।",
        timingMr: "पानांच्या मागच्या बाजूला कोळीच्या नियंत्रणासाठी आलटून फवारावे."
      },
      {
        category: "Botanical Repellent",
        categoryHi: "जैविक नीम अर्क",
        categoryMr: "सेंद्रिय निंबोळी अर्क",
        molecule: "Neem Oil 10,000 ppm formulation",
        moleculeHi: "नीम तेल 10,000 पीपीएम",
        moleculeMr: "निंबोळी तेल १०,००० पीपीएम",
        dosage: "3.0 ml / Liter water",
        dosageHi: "3.0 मिली / लीटर पानी",
        dosageMr: "३.० मिली / लिटर पाणी",
        timing: "Weekly evening spray to prevent vector re-infestation.",
        timingHi: "कीटों को दूर रखने हेतु प्रति सप्ताह शाम को छिड़कें।",
        timingMr: "किडींना दूर ठेवण्यासाठी दर आठवड्याला संध्याकाळी फवारावे."
      }
    ],
    precautions: [
      "Erect 25 yellow & blue sticky traps per acre (yellow for whitefly, blue for thrips).",
      "Grow 2 border rows of maize or bajra around chili plot as vector barrier.",
      "Rogue out and destroy early severely curled bushy plants."
    ],
    precautionsHi: [
      "प्रति एकड़ 25 पीले और नीले चिपचिपे ट्रैप लगाएं।",
      "खेत के चारों ओर मक्का या बाजरे की 2 कतारें लगाएं (कीट सुरक्षा घेरा)।",
      "शुरुआती रोगी मुड़े हुए पौधों को उखाड़कर नष्ट करें।"
    ],
    precautionsMr: [
      "एकरी २५ पिवळे व निळे चिकट सापळे लावावेत (पांढऱ्या माशी व थ्रिप्ससाठी).",
      "शेताभोवती मका किंवा बाजरीच्या २ ओळींचे संरक्षक कुंपण लावावे.",
      "सुरुवातीला बोकडलेली रोगट झाडे उपटून नष्ट करावीत."
    ]
  },

  "chilli anthracnose fruit rot": {
    diseaseEn: "Chilli Anthracnose & Dieback (Colletotrichum capsici)",
    diseaseHi: "मिर्च का फल सड़न एवं डाइबैक (एंथ्रेक्नोज)",
    diseaseMr: "मिरचीवरील फळकुज व शेंडा करपा (अँथ्रॅकनोज)",
    schedule: [
      {
        category: "Systemic Strobilurin Curative",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Azoxystrobin 23% SC (Amistar)",
        moleculeHi: "एज़ोक्सीस्ट्रोबिन 23% एससी (एमिस्टार)",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन २३% एससी (अमिस्टार)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Apply at flowering and green fruit stage to protect developing pods.",
        timingHi: "फूल आने और फल बनते समय फलों की सुरक्षा हेतु छिड़कें।",
        timingMr: "फुलोरा आणि फळधारणेच्या काळात फळांच्या संरक्षणासाठी फवारावे."
      },
      {
        category: "Protective Contact Mix",
        categoryHi: "सुरक्षात्मक संयुक्त कवकनाशी",
        categoryMr: "संरक्षणात्मक संयुक्त बुरशीनाशक",
        molecule: "Copper Oxychloride 50% WP + Mancozeb 75% WP",
        moleculeHi: "कॉपर ऑक्सीक्लोराइड 50% डब्ल्यूपी + मैंकोजेब 75% डब्ल्यूपी",
        moleculeMr: "कॉपर ऑक्सिक्लोराईड ५०% डब्ल्यूपी + मॅन्कोझेब ७५% डब्ल्यूपी",
        dosage: "2.0 g / L (Copper) + 2.0 g / L (Mancozeb)",
        dosageHi: "2.0 ग्राम / ली (कॉपर) + 2.0 ग्राम / ली (मैंकोजेब)",
        dosageMr: "२.० ग्रॅम / ली (कॉपर) + २.० ग्रॅम / ली (मॅन्कोझेब)",
        timing: "Spray before expected rainy periods to prevent fruit rot lesions.",
        timingHi: "बारिश से पूर्व फलों पर सड़न रोकने के लिए सुरक्षात्मक छिड़कें।",
        timingMr: "पावसाळ्यापूर्वी फळांवर कुज रोखण्यासाठी प्रतिबंधात्मक फवारावे."
      }
    ],
    precautions: [
      "Treat seeds with Thiram or Captan @ 3 g/kg seed before nursery sowing.",
      "Switch to root-zone drip irrigation; avoid overhead watering.",
      "Pick and safely destroy rotting fruits from the field."
    ],
    precautionsHi: [
      "नर्सरी से पहले बीजों को थीरम या कैप्टन (3 ग्राम/किग्रा) से उपचारित करें।",
      "ड्रिप सिंचाई अपनाएं; ऊपर से पानी छिड़कने से बचें।",
      "सड़ रहे फलों को तोड़कर खेत से दूर नष्ट करें।"
    ],
    precautionsMr: [
      "रोपवाटिकेपूर्वी बियाण्यांवर थायरम (३ ग्रॅम/किलो) ची बीजप्रक्रिया करावी.",
      "ठिबक सिंचन वापरावे; तुषार किंवा वरून पाणी देणे टाळावे.",
      "कुजलेली फळे गोळा करून नष्ट करावीत."
    ]
  },

  "chilli bacterial leaf spot": {
    diseaseEn: "Chilli Bacterial Leaf Spot (Xanthomonas campestris)",
    diseaseHi: "मिर्च का जीवाणु पत्ता धब्बा रोग",
    diseaseMr: "मिरचीवरील जिवाणूजन्य ठिपके",
    schedule: [
      {
        category: "Bactericide + Copper",
        categoryHi: "जीवाणुनाशक एवं कॉपर",
        categoryMr: "जिवाणूनाशक आणि कॉपर",
        molecule: "Copper Hydroxide 77% WP + Streptocycline",
        moleculeHi: "कॉपर हाइड्रोक्साइड 77% डब्ल्यूपी + स्ट्रेप्टोसाइक्लिन",
        moleculeMr: "कॉपर हायड्रॉक्साईड ७७% डब्ल्यूपी + स्ट्रेप्टोसायक्लिन",
        dosage: "2.0 g / L (Copper) + 1.0 g / 10 L water (Streptocycline)",
        dosageHi: "2.0 ग्राम / ली (कॉपर) + 1.0 ग्राम / 10 ली पानी (स्ट्रेप्टोसाइक्लिन)",
        dosageMr: "२.० ग्रॅम / ली (कॉपर) + १.० ग्रॅम / १० ली पाणी (स्ट्रेप्टोसायक्लिन)",
        timing: "Spray at first sign of water-soaked circular leaf spots.",
        timingHi: "पत्तियों पर पानीदार गोल धब्बे दिखते ही छिड़काव करें।",
        timingMr: "पानांवर पाणथळ गोल ठिपके दिसताच फवारणी करावी."
      }
    ],
    precautions: [
      "Use certified disease-free treated hybrid seeds.",
      "Do not enter or work in fields when foliage is wet from rain or dew.",
      "Ensure proper furrow drainage."
    ],
    precautionsHi: [
      "प्रमाणित रोगमुक्त उपचारित बीजों का ही उपयोग करें।",
      "पत्तियां गीली होने पर खेत में काम न करें ताकि रोग न फैले।",
      "नालियों में जल निकासी ठीक रखें।"
    ],
    precautionsMr: [
      "प्रमाणित आणि रोगमुक्त बियाण्यांचा वापर करावा.",
      "पाने ओली असताना शेतात काम करणे टाळावे.",
      "पाण्याचा निचरा सुरळीत ठेवावा."
    ]
  },

  "chilli powdery mildew": {
    diseaseEn: "Chilli Powdery Mildew (Leveillula taurica)",
    diseaseHi: "मिर्च का चूर्णिल आसिता / भुरी रोग",
    diseaseMr: "मिरचीवरील भुरी रोग",
    schedule: [
      {
        category: "Contact Sulphur Protective",
        categoryHi: "सम्पर्क फफूंदनाशक",
        categoryMr: "स्पर्शजन्य बुरशीनाशक",
        molecule: "Wettable Sulphur 80% WP (Sulfex)",
        moleculeHi: "वेटेबल सल्फर 80% डब्ल्यूपी (सल्फेक्स)",
        moleculeMr: "विद्राव्य गंधक ८०% डब्ल्यूपी (सल्फेक्स)",
        dosage: "3.0 g / L (750 g / acre in 250 L water)",
        dosageHi: "3.0 ग्राम / लीटर (750 ग्राम / एकड़ 250 लीटर पानी में)",
        dosageMr: "३.० ग्रॅम / लिटर (७५० ग्रॅम / एकर २५० लिटर पाण्यात)",
        timing: "Spray at first signs of white powdery patches under leaf surfaces.",
        timingHi: "पत्तियों की निचली सतह पर सफेद चूर्ण दिखते ही छिड़काव करें।",
        timingMr: "पानांच्या खालच्या बाजूला पांढरी बुरशी दिसताच फवारणी करावी."
      },
      {
        category: "Systemic Triazole / Strobilurin Curative",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Custodia)",
        moleculeHi: "एज़ोक्सीस्ट्रोबिन 18.2% + डाइफेनोकोनाजोल 11.4% एससी",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन १८.२% + डायफेनोकोनॅझोल ११.४% एससी",
        dosage: "1.0 ml / L (200 ml / acre in 200 L water)",
        dosageHi: "1.0 मिली / लीटर (200 मिली / एकड़ 200 लीटर पानी में)",
        dosageMr: "१.० मिली / लिटर (२०० मिली / एकर २०० लिटर पाण्यात)",
        timing: "Spray 10-12 days after first spray for persistent infection.",
        timingHi: "गंभीर संक्रमण में पहली फवारणी के 10-12 दिन बाद छिड़कें।",
        timingMr: "रोग जास्त असल्यास पहिल्या फवारणीनंतर १०-१२ दिवसांनी फवारावे."
      }
    ],
    precautions: [
      "Ensure thorough spray coverage on the lower surface of foliage where fungus sporulates.",
      "Avoid excess nitrogen applications which create lush, vulnerable canopies.",
      "Collect and destroy fallen infected leaves to reduce inoculum."
    ],
    precautionsHi: [
      "पत्तियों की निचली सतह पर दवा अच्छी तरह पहुंचे इसका ध्यान रखें।",
      "अधिक यूरिया का प्रयोग न करें जिससे पौधे अत्यधिक कोमल न हों।",
      "झड़ी हुई रोगी पत्तियों को इकट्ठा करके नष्ट करें।"
    ],
    precautionsMr: [
      "पानांच्या खालच्या बाजूला औषध व्यवस्थित पोहोचेल याची खात्री करा.",
      "जास्त नत्र (युरिया) खतांचा वापर टाळावा.",
      "गळून पडलेली रोगट पाने गोळा करून नष्ट करावीत."
    ]
  },

  // ------------------------------------------------------------
  // ONION (प्याज / कांदा)
  // ------------------------------------------------------------
  "onion purple blotch": {
    diseaseEn: "Onion Purple Blotch (Alternaria porri)",
    diseaseHi: "प्याज का बैंगनी धब्बा रोग (पर्पल ब्लॉच)",
    diseaseMr: "कांद्यावरील जांभळा करपा (पर्पल ब्लॉच)",
    schedule: [
      {
        category: "Protective Fungicide + Sticker",
        categoryHi: "सुरक्षात्मक कवकनाशी + स्टीकर",
        categoryMr: "संरक्षणात्मक बुरशीनाशक + स्टिकर",
        molecule: "Mancozeb 75% WP + Agricultural Sticker (Sandovit / Apsa-80)",
        moleculeHi: "मैंकोजेब 75% डब्ल्यूपी + स्टीकर (सैंडोविट)",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी + कृषी स्टिकर (सँडोविट)",
        dosage: "2.5 g / Liter water + 0.5 ml / Liter sticker",
        dosageHi: "2.5 ग्राम / लीटर पानी + 0.5 मिली / लीटर स्टीकर",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी + ०.५ मिली / लिटर स्टिकर",
        timing: "Always mix a sticker/spreader because onion leaves have a waxy cuticle. Spray at initial purple lesions.",
        timingHi: "प्याज की चिकनी पत्तियों पर दवा चिपकाने हेतु स्टीकर अवश्य मिलाएं। बैंगनी धब्बे दिखते ही छिड़कें।",
        timingMr: "कांद्याच्या गुळगुळीत पानांवर औषध चिटकण्यासाठी स्टिकर नक्की वापरावे. जांभळे डाग दिसताच फवारावे."
      },
      {
        category: "Systemic Triazole Curative",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Tebuconazole 25.9% EC (Folicur) + Sticker",
        moleculeHi: "टेबुकोनाजोल 25.9% ईसी (फॉलिक्योर) + स्टीकर",
        moleculeMr: "तेबुकोनाझोल २५.९% ईसी (फॉलिक्युअर) + स्टिकर",
        dosage: "1.0 ml / Liter water + 0.5 ml / L sticker (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी + 0.5 मिली / ली स्टीकर",
        dosageMr: "१.० मिली / लिटर पाणी + ०.५ मिली / ली स्टिकर",
        timing: "Curative spray if lesions cause foliage collapse.",
        timingHi: "पत्तियों के बीच से टूटने या झुकने पर उपचारात्मक छिड़कें।",
        timingMr: "पाने मधून मोडून पडत असल्यास उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Dip onion seedlings in Carbendazim solution (1g/L) for 15 min before transplanting.",
      "Adopt raised bed planting with 15 × 10 cm spacing for good air circulation.",
      "Stop irrigation 15 days before harvesting to prevent neck rot in storage."
    ],
    precautionsHi: [
      "रोपाई से पहले प्याज के पौधों को कार्बेन्डाजिम (1 ग्राम/लीटर) के घोल में 15 मिनट डुबोएं।",
      "हवा के संचार के लिए उभरी क्यारियों (बेड) पर 15 × 10 सेमी दूरी पर लगाएं।",
      "कटाई से 15 दिन पूर्व पानी देना बंद कर दें।"
    ],
    precautionsMr: [
      "पुनर्लागवडीपूर्वी कांद्याची रोपे कार्बेन्डाझिमच्या (१ ग्रॅम/लिटर) द्रावणात १५ मिनिटे बुडवावीत.",
      "गादीवाफ्यावर १५ × १० सेमी अंतरावर लागवड करावी जेणेकरून हवा खेळती राहील.",
      "काढणीपूर्वी १५ दिवस पाणी बंद करावे."
    ]
  },

  "onion stemphylium blight": {
    diseaseEn: "Onion Stemphylium Blight (Stemphylium vesicarium)",
    diseaseHi: "प्याज का स्टेमफिलियम झुलसा रोग",
    diseaseMr: "कांद्यावरील स्टेमफिलियम करपा",
    schedule: [
      {
        category: "Contact Protective + Sticker",
        categoryHi: "सुरक्षात्मक फफूंदनाशक + स्टीकर",
        categoryMr: "संरक्षणात्मक बुरशीनाशक + स्टिकर",
        molecule: "Chlorothalonil 75% WP (Kavach) + Sticker",
        moleculeHi: "क्लोरोथैलोनिल 75% डब्ल्यूपी (कवच) + स्टीकर",
        moleculeMr: "क्लोरोथॅलोनिल ७५% डब्ल्यूपी (कवच) + स्टिकर",
        dosage: "2.0 g / Liter water + 0.5 ml / L sticker",
        dosageHi: "2.0 ग्राम / लीटर पानी + 0.5 मिली / ली स्टीकर",
        dosageMr: "२.० ग्रॅम / लिटर पाणी + ०.५ मिली / ली स्टिकर",
        timing: "Spray at first sign of small yellow-orange flecks on leaf blades.",
        timingHi: "पत्तियों पर छोटे पीले-नारंगी धब्बे दिखते ही छिड़कें।",
        timingMr: "पानांवर पिवळसर-नारंगी ठिपके दिसताच फवारणी करावी."
      },
      {
        category: "Systemic Triazole",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Difenoconazole 25% EC (Score)",
        moleculeHi: "डाइफेनोकोनाजोल 25% ईसी (स्कोर)",
        moleculeMr: "डायफेनोकोनाझोल २५% ईसी (स्कोर)",
        dosage: "0.75 ml / Liter water + sticker",
        dosageHi: "0.75 मिली / लीटर पानी + स्टीकर",
        dosageMr: "०.७५ मिली / लिटर पाणी + स्टिकर",
        timing: "Apply if tips wither downward (dieback appearance).",
        timingHi: "पत्तियों की नोक ऊपर से नीचे सूखने पर छिड़कें।",
        timingMr: "पानांचे शेंडे सुकू लागल्यास उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Conduct deep summer plowing to eliminate fungal debris in soil.",
      "Rotate crops with non-alliaceous species (pulses, maize, soybean).",
      "Avoid late evening irrigation."
    ],
    precautionsHi: [
      "मिट्टी में फफूंद अवशेष नष्ट करने के लिए गर्मियों में गहरी जुताई करें।",
      "दलहन, मक्का या सोयाबीन के साथ फसल चक्र अपनाएं।",
      "शाम के समय अधिक पानी देने से बचें।"
    ],
    precautionsMr: [
      "उन्हाळ्यात खोल नांगरट करून जमिनीतील बुरशी नष्ट करावी.",
      "कडधान्य, मका किंवा सोयाबीनसोबत पिकांची फेरपालट करावी.",
      "संध्याकाळी उशिरा पाणी देणे टाळावे."
    ]
  },

  // ------------------------------------------------------------
  // GROUNDNUT / PEANUT (मूंगफली / भुईमूग)
  // ------------------------------------------------------------
  "groundnut tikka leaf spot": {
    diseaseEn: "Groundnut Tikka Leaf Spot (Cercospora arachidicola)",
    diseaseHi: "मूंगफली का टिक्का रोग (पर्ण धब्बा)",
    diseaseMr: "भुईमुगावरील टिक्का रोग (पानावरील ठिपके)",
    schedule: [
      {
        category: "Systemic Triazole (High Efficacy)",
        categoryHi: "अंतःप्रवाही ट्रायजोल फफूंदनाशक",
        categoryMr: "आंतरप्रवाही ट्रायझोल बुरशीनाशक",
        molecule: "Hexaconazole 5% EC (Contaf) or Tebuconazole 25.9% EC",
        moleculeHi: "हेक्साकोनाजोल 5% ईसी (कॉन्टाफ) या टेबुकोनाजोल 25.9% ईसी",
        moleculeMr: "हेक्साकोनाझोल ५% ईसी (कॉन्टाफ) किंवा तेबुकोनाझोल २५.९% ईसी",
        dosage: "1.5 ml / Liter water (Contaf) or 1.0 ml / L (Tebuconazole)",
        dosageHi: "1.5 मिली / ली (हेक्साकोनाजोल) या 1.0 मिली / ली (टेबुकोनाजोल)",
        dosageMr: "१.५ मिली / ली (हेक्साकोनाझोल) किंवा १.० मिली / ली (तेबुकोनाझोल)",
        timing: "First foliar spray at 35-40 days after sowing (vegetative/pegging); repeat in 15 days if necessary.",
        timingHi: "बुवाई के 35-40 दिन बाद (आर्या बनते समय) पहला छिड़काव करें; 15 दिन बाद आवश्यकतानुसार दोहराएं।",
        timingMr: "पेरणीनंतर ३५-४० दिवसांनी (आऱ्या सुटताना) पहिली फवारणी करावी; आवश्यकतेनुसार १५ दिवसांनी पुन्हा फवारावे."
      },
      {
        category: "Protective Barrier",
        categoryHi: "सुरक्षात्मक फफूंदनाशक",
        categoryMr: "संरक्षणात्मक बुरशीनाशक",
        molecule: "Mancozeb 75% WP or Chlorothalonil 75% WP",
        moleculeHi: "मैंकोजेब 75% डब्ल्यूपी या क्लोरोथैलोनिल 75% डब्ल्यूपी",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी किंवा क्लोरोथॅलोनिल ७५% डब्ल्यूपी",
        dosage: "2.5 g / Liter water (500 g / acre)",
        dosageHi: "2.5 ग्राम / लीटर पानी (500 ग्राम / एकड़)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (५०० ग्रॅम / एकर)",
        timing: "Prophylactic spray prior to monsoon humid spells to protect canopy.",
        timingHi: "मानसून की नमी से पूर्व सुरक्षात्मक रूप से छिड़कें।",
        timingMr: "पावसाळ्याच्या दमट हवेपूर्वी पानांच्या सुरक्षेसाठी फवारावे."
      }
    ],
    precautions: [
      "Seed treatment with Trichoderma viride @ 4 g/kg or Thiram @ 3 g/kg seed.",
      "Apply gypsum @ 200 kg/acre at 40-45 days (pegging stage) to boost calcium and pod health.",
      "Intercrop with pigeon pea (arhar) or pearl millet (bajra)."
    ],
    precautionsHi: [
      "बीज उपचार ट्राइकोडर्मा (4 ग्राम/किग्रा) या थीरम (3 ग्राम/किग्रा) से करें।",
      "आर्या बनते समय 40-45 दिन पर 200 किग्रा/एकड़ जिप्सम डालें।",
      "अरहर या बाजरे के साथ अंतर्वर्ती फसल (इंटरक्रॉपिंग) करें।"
    ],
    precautionsMr: [
      "पेरणीपूर्वी ट्रायकोडर्मा (४ ग्रॅम/किलो) किंवा थायरमची बीजप्रक्रिया करावी.",
      "आऱ्या सुटण्याच्या वेळी (४०-४५ दिवस) एकरी २०० किलो जिप्सम द्यावे.",
      "तूर किंवा बाजरीसोबत आंतरपीक पद्धत वापरावी."
    ]
  },

  "groundnut rust": {
    diseaseEn: "Groundnut Rust (Puccinia arachidis)",
    diseaseHi: "मूंगफली का गेरुई / रस्ट रोग",
    diseaseMr: "भुईमुगावरील तांबेरा रोग (रस्ट)",
    schedule: [
      {
        category: "Contact Sulphur",
        categoryHi: "घुलनशील गंधक",
        categoryMr: "पाण्यात विरघळणारे गंधक",
        molecule: "Wettable Sulphur 80% WDG (Sulfex)",
        moleculeHi: "घुलनशील सल्फर 80% डब्ल्यूडीजी (सल्फेक्स)",
        moleculeMr: "सल्फर ८०% डब्ल्यूडीजी (सल्फेक्स)",
        dosage: "3.0 g / Liter water (600 g / acre)",
        dosageHi: "3.0 ग्राम / लीटर पानी (600 ग्राम / एकड़)",
        dosageMr: "३.० ग्रॅम / लिटर पाणी (६०० ग्रॅम / एकर)",
        timing: "Spray lower leaf surface when small orange-brown blisters emerge.",
        timingHi: "पत्तियों के नीचे नारंगी-भूरे फफोले दिखने पर छिड़कें।",
        timingMr: "पानांच्या मागच्या बाजूला नारंगी-तपकिरी फोड दिसताच फवारणी करावी."
      },
      {
        category: "Joint Tikka & Rust Control",
        categoryHi: "टिक्का एवं रस्ट संयुक्त नियंत्रण",
        categoryMr: "टिक्का व तांबेरा संयुक्त नियंत्रण",
        molecule: "Propiconazole 25% EC (Tilt) @ 1.0 ml/L + Mancozeb @ 2.0 g/L",
        moleculeHi: "प्रोपिकोनाजोल 25% ईसी 1.0 मिली/ली + मैंकोजेब 2.0 ग्राम/ली",
        moleculeMr: "प्रोपिकोनाझोल २५% ईसी १.० मिली/ली + मॅन्कोझेब २.० ग्रॅम/ली",
        dosage: "1.0 ml / L (Tilt) + 2.0 g / L (Mancozeb)",
        dosageHi: "1.0 मिली / ली (टिल्ट) + 2.0 ग्राम / ली (मैंकोजेब)",
        dosageMr: "१.० मिली / ली (टिल्ट) + २.० ग्रॅम / ली (मॅन्कोझेब)",
        timing: "Tank mix for dual control if both Tikka and Rust are present together.",
        timingHi: "टिक्का और रस्ट दोनों साथ होने पर दोनों दवाएं मिलाकर छिड़कें।",
        timingMr: "टिक्का आणि तांबेरा दोन्ही रोग एकदम दिसल्यास एकत्र फवारावे."
      }
    ],
    precautions: [
      "Grow rust-tolerant cultivars (e.g., ICGV series, Kadiri 6).",
      "Avoid excess moisture stagnation in field.",
      "Clear infected wild legumes from field surroundings."
    ],
    precautionsHi: [
      "रस्ट प्रतिरोधी किस्में (कदिरी 6 आदि) लगाएं।",
      "खेत में पानी जमा न होने दें।",
      "खेत के आसपास उगे जंगली दलहनी पौधों को साफ करें।"
    ],
    precautionsMr: [
      "तांबेरा प्रतिकारक वाणांची (कदिरी ६ इ.) निवड करावी.",
      "शेतात पाणी साचणार नाही याची काळजी घ्यावी.",
      "शेताभोवती उगवलेली रानटी वनस्पती नष्ट करावी."
    ]
  },

  // ------------------------------------------------------------
  // SOYBEAN (सोयाबीन)
  // ------------------------------------------------------------
  "soybean yellow mosaic virus": {
    diseaseEn: "Soybean Yellow Mosaic Virus (MYMIV)",
    diseaseHi: "सोयाबीन का पीला मोज़ेक वायरस (पीली पत्ती रोग)",
    diseaseMr: "सोयाबीनवरील पिवळा मोझॅक / कावीळ रोग",
    schedule: [
      {
        category: "Vector Management (Whitefly Control)",
        categoryHi: "सफेद मक्खी वाहक नियंत्रण",
        categoryMr: "पांढरी माशी वाहक नियंत्रण",
        molecule: "Thiamethoxam 25% WG (Areva/Actara) or Diafenthiuron 50% WP (Pegasus)",
        moleculeHi: "थियामेथोक्सम 25% डब्ल्यूजी या डायफेंथियूरॉन 50% डब्ल्यूपी",
        moleculeMr: "थायमेथोक्साम २५% डब्ल्यूजी किंवा डायाफेन्थियुरॉन ५०% डब्ल्यूपी",
        dosage: "0.3 g / L water (60 g / acre) for Thiamethoxam OR 1.2 g / L for Diafenthiuron",
        dosageHi: "0.3 ग्राम / लीटर पानी (60 ग्राम / एकड़) या 1.2 ग्राम / लीटर पानी",
        dosageMr: "०.३ ग्रॅम / लिटर पाणी (६० ग्रॅम / एकर) किंवा १.२ ग्रॅम / लिटर पाणी",
        timing: "Foliar spray at 15-20 days after sowing at first sighting of whitefly vector; repeat after 12-15 days if vector persists.",
        timingHi: "बुवाई के 15-20 दिन बाद सफेद मक्खी दिखने पर छिड़कें; आवश्यकतानुसार 12-15 दिन बाद दोहराएं।",
        timingMr: "पेरणीनंतर १५-२० दिवसांनी पांढरी माशी दिसताच फवारावे; गरज भासल्यास १२-१५ दिवसांनी पुन्हा फवारावे."
      },
      {
        category: "Prophylactic Organic Repellent",
        categoryHi: "सुरक्षात्मक जैविक कीट निवारक",
        categoryMr: "संरक्षणात्मक सेंद्रिय कीटक प्रतिबंधक",
        molecule: "Neem Oil 1500 ppm (Azadirachtin)",
        moleculeHi: "नीम तेल 1500 पीपीएम (एजाडिराक्टिन)",
        moleculeMr: "निंबोळी अर्क / नीम तेल १५०० पीपीएम (अझाडिरॅक्टिन)",
        dosage: "3.0 - 5.0 ml / Liter water",
        dosageHi: "3.0 - 5.0 मिली / लीटर पानी",
        dosageMr: "३.० - ५.० मिली / लिटर पाणी",
        timing: "Spray early morning or evening to deter vector oviposition and feeding.",
        timingHi: "सफेद मक्खी को अंडे देने और रस चूसने से रोकने के लिए सुबह या शाम छिड़कें।",
        timingMr: "माशीला अंडी घालण्यापासून व रस शोषण्यापासून रोखण्यासाठी सकाळी किंवा संध्याकाळी फवारावे."
      }
    ],
    precautions: [
      "Prophylactic seed treatment with Thiamethoxam 30% FS @ 10 ml/kg seed or Imidacloprid 48% FS @ 1.25 ml/kg.",
      "Install yellow sticky traps @ 15-20 traps/acre at canopy level to monitor and mass-trap whiteflies.",
      "Rogue out and bury early-infected yellow plants within 30 days to halt secondary transmission.",
      "Sow tolerant varieties (JS 20-29, JS 20-69, NRC 86, MACS 1407, RVS 2001-4)."
    ],
    precautionsHi: [
      "बीज उपचार थियामेथोक्सम 30% एफएस (10 मिली/किग्रा) या इमिडाक्लोप्रिड (1.25 मिली/किग्रा) से करें।",
      "सफेद मक्खी की निगरानी हेतु 15-20 पीले चिपचिपे ट्रैप (Yellow Sticky Traps) प्रति एकड़ लगाएं।",
      "शुरुआती 30 दिनों में प्रभावित पीले पौधों को उखाड़कर नष्ट करें ताकि बीमारी आगे न फैले।",
      "रोग प्रतिरोधी किस्में (जेएस 20-29, जेएस 20-69, एनआरसी 86 आदि) लगाएं।"
    ],
    precautionsMr: [
      "पेरणीपूर्वी थायमेथोक्साम ३०% एफएस (१० मिली/किलो) किंवा इमिडाक्लोप्रिडची बीजप्रक्रिया करावी.",
      "पांढऱ्या माशीच्या नियंत्रणासाठी एकरी १५-२० पिवळे चिकट सापळे लावावेत.",
      "सुरुवातीच्या ३० दिवसांत रोगट पिवळी झाडे उपटून जमिनीत गाडून टाकावीत.",
      "रोग प्रतिकारक वाणांची (जेएस २०-२९, जेएस २०-६९, एनआरसी ८६ इ.) निवड करावी."
    ]
  },

  "soybean rust": {
    diseaseEn: "Soybean Rust (Phakopsora pachyrhizi)",
    diseaseHi: "सोयाबीन का गेरुई / रस्ट रोग (भूरा फफोला)",
    diseaseMr: "सोयाबीनवरील तांबेरा रोग (रस्ट)",
    schedule: [
      {
        category: "Systemic Triazole (Prophylactic & Curative)",
        categoryHi: "अंतःप्रवाही ट्रायजोल फफूंदनाशक",
        categoryMr: "आंतरप्रवाही ट्रायझोल बुरशीनाशक",
        molecule: "Hexaconazole 5% SC (Contaf) or Tebuconazole 25.9% EC (Folicur)",
        moleculeHi: "हेक्साकोनाजोल 5% एससी (कॉन्टाफ) या टेबुकोनाजोल 25.9% ईसी (फॉलीक्योर)",
        moleculeMr: "हेक्साकोनाझोल ५% एससी (कॉन्टाफ) किंवा तेबुकोनाझोल २५.९% ईसी (फॉलिक्युर)",
        dosage: "2.0 ml / Liter water (Contaf) or 1.25 ml / L (Tebuconazole)",
        dosageHi: "2.0 मिली / लीटर पानी (हेक्साकोनाजोल) या 1.25 मिली / लीटर पानी (टेबुकोनाजोल)",
        dosageMr: "२.० मिली / लिटर पाणी (हेक्साकोनाझोल) किंवा १.२५ मिली / लिटर पाणी (तेबुकोनाझोल)",
        timing: "First spray immediately at initial spotting or flowering stage (R1); repeat in 15 days if cloudy humid weather persists.",
        timingHi: "पत्तियों पर प्रारंभिक धब्बे दिखते ही या फूल आते समय पहला छिड़काव करें; 15 दिन बाद दोहराएं।",
        timingMr: "पानांवर सुरुवातीचे ठिपके दिसताच किंवा फुलोरा अवस्थेत पहिली फवारणी करावी; १५ दिवसांनी पुन्हा फवारावे."
      },
      {
        category: "Broad-Spectrum Strobilurin Premix",
        categoryHi: "व्यापक स्पेक्ट्रम स्ट्रोबिल्यूरिन संयुक्त फफूंदनाशक",
        categoryMr: "संयुक्त आंतरप्रवाही बुरशीनाशक",
        molecule: "Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top)",
        moleculeHi: "एजॉक्सीस्ट्रोबिन 18.2% + डाइफेनोकोनाजोल 11.4% एससी (एमीस्टार टॉप)",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन १८.२% + डायफेनोकोनाझोल ११.४% एससी (अमिस्टार टॉप)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Curative spray under heavy rust pressure or pod filling stage (R3-R4).",
        timingHi: "फली बनते समय गंभीर संक्रमण होने पर उपचारात्मक छिड़काव करें।",
        timingMr: "शेंगा भरण्याच्या अवस्थेत रोगाचा प्रादुर्भाव वाढल्यास फवारणी करावी."
      }
    ],
    precautions: [
      "Early sowing in mid-June with onset of monsoon to escape peak rust sporulation period.",
      "Grow rust-tolerant cultivars (DSb 21, JS 20-34, Phule Agrani, KDS 344).",
      "Ensure proper plant geometry (45 cm x 5 cm) to facilitate sunlight penetration and aerate canopy.",
      "Spray Mancozeb 75% WP @ 2.5 g/L prophylactically before continuous drizzling spells."
    ],
    precautionsHi: [
      "मानसून की पहली बारिश के साथ जून मध्य में समय पर बुवाई करें ताकि रस्ट के प्रकोप से बचा जा सके।",
      "रस्ट प्रतिरोधी किस्में (डीएसबी 21, जेएस 20-34, फुले अग्रणी, केडीएस 344 आदि) लगाएं।",
      "पौधों के बीच उचित दूरी (45 सेमी x 5 सेमी) रखें ताकि पत्तियों तक धूप और हवा पहुंचे।",
      "लगातार बादलों और रिमझिम बारिश से पहले मैंकोजेब 75% डब्ल्यूपी (2.5 ग्राम/ली) का सुरक्षात्मक छिड़काव करें।"
    ],
    precautionsMr: [
      "पावसाच्या आगमनानंतर जूनच्या मध्यात वेळेवर पेरणी करावी जेणेकरून तांबेरा रोगापासून बचाव होईल.",
      "तांबेरा प्रतिकारक वाणांची (डीएसबी २१, जेएस २०-३४, फुले अग्रणी, केडीएस ३४४ इ.) निवड करावी.",
      "दोन ओळींत ४५ सेमी व दोन झाडांत ५ सेमी अंतर ठेवावे जेणेकरून हवा व सूर्यप्रकाश खेळता राहील.",
      "ढगाळ हवामान असल्यास प्रतिबंधात्मक उपाय म्हणून मॅन्कोझेब ७५% डब्ल्यूपी (२.५ ग्रॅम/ली) फवारावे."
    ]
  },

  // ------------------------------------------------------------
  // GRAM / CHICKPEA (चना / हरभरा)
  // ------------------------------------------------------------
  "chickpea fusarium wilt": {
    diseaseEn: "Chickpea Fusarium Wilt (Fusarium oxysporum f. sp. ciceris)",
    diseaseHi: "चने का उकठा / विल्ट रोग (फ्यूजेरियम विल्ट)",
    diseaseMr: "हरभऱ्यावरील मर रोग / विल्ट (फ्युझॅरियम विल्ट)",
    schedule: [
      {
        category: "Biological & Chemical Seed Coating (Primary Defense)",
        categoryHi: "जैविक एवं रासायनिक बीज उपचार (प्राथमिक सुरक्षा)",
        categoryMr: "जैविक व रासायनिक बीजप्रक्रिया (प्राथमिक संरक्षण)",
        molecule: "Trichoderma viride 1% WP (10 g/kg) OR Carbendazim 50% WP (2.0 g/kg seed)",
        moleculeHi: "ट्राइकोडर्मा विरिडी 1% डब्ल्यूपी (10 ग्राम/किग्रा) या कार्बेन्डाजिम 50% डब्ल्यूपी (2.0 ग्राम/किग्रा)",
        moleculeMr: "ट्रायकोडर्मा विरिडी १% डब्ल्यूपी (१० ग्रॅम/किलो) किंवा कार्बेन्डाझिम ५०% डब्ल्यूपी (२.० ग्रॅम/किलो)",
        dosage: "Trichoderma @ 10 g/kg seed OR Carbendazim 50% WP @ 2.0 g/kg seed",
        dosageHi: "ट्राइकोडर्मा 10 ग्राम/किग्रा बीज या कार्बेन्डाजिम 2.0 ग्राम/किग्रा बीज",
        dosageMr: "ट्रायकोडर्मा १० ग्रॅम/किलो बियाणे किंवा कार्बेन्डाझिम २.० ग्रॅम/किलो बियाणे",
        timing: "Treat certified seeds 24 hours prior to sowing; dry in shade before planting.",
        timingHi: "बुवाई से 24 घंटे पहले बीजोपचार करें और छांव में सुखाकर बुवाई करें।",
        timingMr: "पेरणीपूर्वी २४ तास आधी बीजप्रक्रिया करून सावलीत सुकवून पेरणी करावी."
      },
      {
        category: "Soil Inoculation / Spot Drenching",
        categoryHi: "मृदा उपचार एवं ड्रेचिंग (जड़ों के पास छिड़काव)",
        categoryMr: "माती प्रक्रिया व बुंध्याभोवती आळवणी (ड्रेचिंग)",
        molecule: "Thiophanate Methyl 70% WP (Roko) OR Carbendazim 50% WP",
        moleculeHi: "थियोफेनेट मिथाइल 70% डब्ल्यूपी (रोको) या कार्बेन्डाजिम 50% डब्ल्यूपी",
        moleculeMr: "थायोफॅनेट मिथाईल ७०% डब्ल्यूपी (रोको) किंवा कार्बेन्डाझिम ५०% डब्ल्यूपी",
        dosage: "1.5 g / Liter water (Drench root zone of wilted and surrounding plants)",
        dosageHi: "1.5 ग्राम / लीटर पानी (उकठा प्रभावित एवं आसपास के पौधों की जड़ों में ड्रेचिंग करें)",
        dosageMr: "१.५ ग्रॅम / लिटर पाणी (बाधित व लगतच्या झाडांच्या मुळांभोवती आळवणी करावी)",
        timing: "Immediately upon noticing initial drooping/drying at seedling or flowering stage.",
        timingHi: "शाखाओं में प्रारंभिक मुरझान दिखते ही तुरंत जड़ों के पास घोल डालें।",
        timingMr: "झाडांची पाने कोमेजताना दिसताच तातडीने मुळांजवळ आळवणी करावी."
      }
    ],
    precautions: [
      "Grow wilt-resistant varieties: JG 11, JAKI 9218, Vijay, Digvijay, Vishal, Phule G 12, Pusa 372.",
      "Enrich soil: Mix 2.5 kg Trichoderma viride with 500 kg decomposed FYM, incubate 10 days in shade, apply per acre.",
      "Follow 3-year crop rotation with non-host crops (Sorghum, Pearl Millet, Wheat, Mustard); avoid continuous gram cropping.",
      "Deep summer ploughing in May-June to expose fungal resting spores to scorching solar heat."
    ],
    precautionsHi: [
      "उकठा प्रतिरोधी किस्में (जेजी 11, जाकी 9218, विजय, दिग्विजय, विशाल, फुले जी 12 आदि) ही लगाएं।",
      "ट्राइकोडर्मा विरिडी (2.5 किग्रा) को 500 किग्रा गोबर की खाद में मिलाकर 10 दिन छांव में रखें, फिर प्रति एकड़ मिट्टी में मिलाएं।",
      "ज्वार, बाजरा, गेहूं या सरसों के साथ 3-4 वर्षीय फसल चक्र अपनाएं; चने की लगातार खेती न करें।",
      "मई-जून में गहरी ग्रीष्मकालीन जुताई करें ताकि फफूंद के बीजाणु धूप में नष्ट हो जाएं।"
    ],
    precautionsMr: [
      "मर रोग प्रतिकारक वाणांची (जेजी ११, जाकी ९२१८, विजय, दिग्विजय, विशाल, फुले जी १२ इ.) निवड करावी.",
      "२.५ किलो ट्रायकोडर्मा ५०० किलो शेणखतात मिसळून १० दिवस सावलीत मुरवून पेरणीपूर्वी एकरी जमिनीत टाकावे.",
      "ज्वारी, बाजरी किंवा गव्हासारख्या पिकांसोबत ३ वर्षांचे फेरपालट करावे; सलग हरभरा घेणे टाळावे.",
      "उन्हाळ्यात जमिनीची खोल नांगरट करावी जेणेकरून जमिनीतील बुरशीचे बीजाणू प्रखर उन्हाने नष्ट होतील."
    ]
  },

  "chickpea ascochyta blight": {
    diseaseEn: "Chickpea Ascochyta Blight (Ascochyta rabiei)",
    diseaseHi: "चने का झुलसा / एस्कोकाइटा ब्लाइट (कवक जनित झुलसा)",
    diseaseMr: "हरभऱ्यावरील करपा / एस्कोकायटा ब्लाइट (बुरशीजन्य करपा)",
    schedule: [
      {
        category: "Protective Contact Fungicide",
        categoryHi: "सुरक्षात्मक स्पर्शजन्य फफूंदनाशक",
        categoryMr: "संरक्षक स्पर्शजन्य बुरशीनाशक",
        molecule: "Chlorothalonil 75% WP (Kavach) OR Mancozeb 75% WP",
        moleculeHi: "क्लोरोथैलोनिल 75% डब्ल्यूपी (कवच) या मैंकोजेब 75% डब्ल्यूपी",
        moleculeMr: "क्लोरोथॅलोनिल ७५% डब्ल्यूपी (कवच) किंवा मॅन्कोझेब ७५% डब्ल्यूपी",
        dosage: "2.0 g / Liter water (Kavach) or 2.5 g / Liter water (Mancozeb)",
        dosageHi: "2.0 ग्राम / लीटर पानी (क्लोरोथैलोनिल) या 2.5 ग्राम / लीटर पानी (मैंकोजेब)",
        dosageMr: "२.० ग्रॅम / लिटर पाणी (क्लोरोथॅलोनिल) किंवा २.५ ग्रॅम / लिटर पाणी (मॅन्कोझेब)",
        timing: "Prophylactic spray at initial circular spotting on leaves or pods, especially before overcast rains.",
        timingHi: "पत्तियों या फलियों पर गोल धब्बे दिखते ही या बारिश की संभावना से पहले छिड़कें।",
        timingMr: "पानांवर किंवा शेंगांवर गोल ठिपके दिसताच ढगाळ हवामानापूर्वी पहिली फवारणी करावी."
      },
      {
        category: "Systemic Broad-Spectrum Strobilurin Premix",
        categoryHi: "प्रणालीगत व्यापक स्पेक्ट्रम स्ट्रोबिल्यूरिन संयुक्त कवकनाशी",
        categoryMr: "आंतरप्रवाही संयुक्त बुरशीनाशक फवारणी",
        molecule: "Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top)",
        moleculeHi: "एजॉक्सीस्ट्रोबिन 18.2% + डाइफेनोकोनाजोल 11.4% एससी (एमीस्टार टॉप)",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन १८.२% + डायफेनोकोनाझोल ११.४% एससी (अमिस्टार टॉप)",
        dosage: "1.0 ml / Liter water (200 ml / acre)",
        dosageHi: "1.0 मिली / लीटर पानी (200 मिली / एकड़)",
        dosageMr: "१.० मिली / लिटर पाणी (२०० मिली / एकर)",
        timing: "Curative spray under active disease progression during cool, humid, cloudy weather.",
        timingHi: "शीतल, नम एवं बादलों वाले मौसम में रोग फैलने पर उपचारात्मक छिड़काव करें।",
        timingMr: "थंड व दमट हवामानात करपा वेगाने वाढत असल्यास तातडीने उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Use disease-free certified seeds treated with Tebuconazole 2% DS @ 1.5 g/kg seed or Carbendazim 50% WP @ 2.0 g/kg.",
      "Grow tolerant cultivars: GNG 1581, PBG 5, HC 5, Himachal Chana 1, Pusa 1105.",
      "Intercrop with Wheat or Barley (4:2 ratio) to provide physical barriers impeding spore splashing.",
      "Avoid overhead sprinkler irrigation during flowering and pod development; destroy crop debris after harvest."
    ],
    precautionsHi: [
      "प्रमाणित रोगमुक्त बीज उपयोग करें और टेबुकोनाजोल 2% डीएस (1.5 ग्राम/किग्रा) से बीजोपचार अवश्य करें।",
      "ब्लाइट प्रतिरोधी/सहनशील किस्में (जीएनजी 1581, पीबीजी 5, एचसी 5, पूसा 1105 आदि) लगाएं।",
      "गेहूं या जौ के साथ (4:2 अनुपात) अंतर्वर्ती खेती करें ताकि बीजाणुओं का फैलाव रुके।",
      "फूल और फली बनने के समय फव्वारा सिंचाई से बचें ताकि पत्तियों पर लंबे समय तक नमी न रहे।"
    ],
    precautionsMr: [
      "रोगमुक्त प्रमाणित बियाणे वापरावे व तेबुकोनाझोल २% डीएस (१.५ ग्रॅम/किलो) बुरशीनाशकाची बीजप्रक्रिया करावी.",
      "करपा प्रतिकारक वाणांची (जीएनजी १५८१, पीबीजी ५, एचसी ५, पुसा ११०५ इ.) निवड करावी.",
      "गहू किंवा बार्लीसोबत (४:२ प्रमाणात) आंतरपीक घ्यावे ज्यामुळे रोगाचा प्रसार रोखता येतो.",
      "फुलोरा व शेंगा धरण्याच्या काळात स्प्रिंकलरने पाणी देणे टाळावे जेणेकरून पानांवर ओलावा टिकून राहणार नाही."
    ]
  },

  // ------------------------------------------------------------
  // MUSTARD (सरसों / मोहरी)
  // ------------------------------------------------------------
  "mustard white rust": {
    diseaseEn: "Mustard White Rust (Albugo candida)",
    diseaseHi: "सरसों की सफेद गेरुई / व्हाइट रस्ट (अल्बुगो कैंडिडा)",
    diseaseMr: "मोहरीवरील पांढरा तांबेरा / व्हाईट रस्ट (अल्बुगो कॅन्डिडा)",
    schedule: [
      {
        category: "Systemic Oomycete / Peronosporales Seed Coating (Primary Defense)",
        categoryHi: "प्रणालीगत बीजोपचार कवकनाशी (प्राथमिक सुरक्षा)",
        categoryMr: "आंतरप्रवाही बुरशीनाशक बीजप्रक्रिया (प्राथमिक संरक्षण)",
        molecule: "Metalaxyl 35% WS (Apron 35 SD) @ 6.0 g/kg seed OR Trichoderma harzianum @ 10 g/kg seed",
        moleculeHi: "मेटालेक्सिल 35% डब्लूएस (6.0 ग्राम/किग्रा बीज) या ट्राइकोडर्मा हरजिएनम (10 ग्राम/किग्रा)",
        moleculeMr: "मेटालॅक्सिल ३५% डब्ल्यूएस (६.० ग्रॅम/किलो बियाणे) किंवा ट्रायकोडर्मा हरझियानम (१० ग्रॅम/किलो)",
        dosage: "6.0 g / kg seed (Metalaxyl) OR 10 g / kg seed (Trichoderma)",
        dosageHi: "6.0 ग्राम / किग्रा बीज (मेटालेक्सिल) अथवा 10 ग्राम / किग्रा बीज (ट्राइकोडर्मा)",
        dosageMr: "६.० ग्रॅम / किलो बियाणे (मेटालॅक्सिल) किंवा १० ग्रॅम / किलो बियाणे (ट्रायकोडर्मा)",
        timing: "Slurry treat certified seed before sowing to suppress seed-borne and early soil-borne oospores.",
        timingHi: "बुवाई से पहले बीज पर लेप लगाकर सुखाएं ताकि प्राथमिक संक्रमण से पूर्ण सुरक्षा मिले।",
        timingMr: "पेरणीपूर्वी बियाण्यास चोळून सावलीत सुकवावे जेणेकरून सुरुवातीचे संक्रमण रोखता येईल."
      },
      {
        category: "Contact Foliar Multi-Site Protectant",
        categoryHi: "संपर्क फोलियर बहु-स्थल सुरक्षात्मक कवकनाशी",
        categoryMr: "स्पर्शजन्य प्रतिबंधात्मक बुरशीनाशक फवारणी",
        molecule: "Mancozeb 75% WP (Dithane M-45 / Indofil M-45)",
        moleculeHi: "मैंकोजेब 75% डब्लूपी (डाइथेन एम-45 / इंडोफिल एम-45)",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी (डायथेन एम-४५ / इंडोफिल एम-४५)",
        dosage: "2.5 g / Liter water (500 g / acre in 200 L water)",
        dosageHi: "2.5 ग्राम / लीटर पानी (500 ग्राम / एकड़ 200 लीटर पानी में)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (५०० ग्रॅम / एकर २०० लिटर पाण्यात)",
        timing: "Prophylactic foliar spray at 40-50 days after sowing or when initial white pustules appear on lower leaves.",
        timingHi: "बुवाई के 40-50 दिन बाद या निचली पत्तियों पर सफेद फफोले दिखते ही पहली सुरक्षात्मक फवारणी करें।",
        timingMr: "पेरणीनंतर ४० ते ५० दिवसांनी किंवा खालच्या पानांवर पांढरे फोड दिसू लागताच पहिली फवारणी करावी."
      },
      {
        category: "Curative Systemic Acylalanine + Dithiocarbamate Premix",
        categoryHi: "उपचारात्मक प्रणालीगत संयुक्त कवकनाशी",
        categoryMr: "आंतरप्रवाही उपचारात्मक संयुक्त बुरशीनाशक",
        molecule: "Metalaxyl 8% + Mancozeb 64% WP (Ridomil Gold) OR Fenamidone 10% + Mancozeb 50% WG (Sectin)",
        moleculeHi: "मेटालेक्सिल 8% + मैंकोजेब 64% डब्लूपी (रिडोमिल गोल्ड) या फेनामिडोन 10% + मैंकोजेब 50% डब्ल्यूजी (सेक्टिन)",
        moleculeMr: "मेटालॅक्सिल ८% + मॅन्कोझेब ६४% डब्ल्यूपी (रिडोमिल गोल्ड) किंवा फेनॅमिडोन १०% + मॅन्कोझेब ५०% डब्ल्यूजी (सेक्टिन)",
        dosage: "2.0 g / Liter water (400-500 g / acre) OR Sectin @ 1.5 g / Liter water",
        dosageHi: "2.0 ग्राम / लीटर पानी (400-500 ग्राम / एकड़) अथवा सेक्टिन @ 1.5 ग्राम / लीटर",
        dosageMr: "२.० ग्रॅम / लिटर पाणी (४००-५०० ग्रॅम / एकर) किंवा सेक्टिन @ १.५ ग्रॅम / लिटर",
        timing: "Curative application upon widespread pustule eruption or early floral staghead malformation.",
        timingHi: "पत्तियों पर फफोले तेजी से फैलने या फूलों में विकृति (स्टैगहेड) शुरू होने पर उपचारात्मक छिड़काव करें।",
        timingMr: "पानांवर पांढऱ्या फोडांचा प्रादुर्भाव वाढल्यास किंवा फुलोऱ्यात विकृती दिसताच तातडीने उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Remove and destroy hypertrophied 'staghead' malformed inflorescences immediately to stop oospore accumulation.",
      "Sow timely (first fortnight of October in North & Central India) to escape peak downy/rust and aphid infection pressure.",
      "Grow tolerant/resistant varieties: DRMRIJ 31 (Giriraj), RH 0749, NRCHB 101, Pusa Mustard 25/27.",
      "Maintain 30 x 10 cm optimal spacing to avoid high-density canopy humidity and enhance sunlight penetration."
    ],
    precautionsHi: [
      "स्टैगहेड (विकृत सूजी हुई डंठल व फूलों) को समय रहते तोड़कर जला दें ताकि बीजाणुओं का फैलाव रुक सके।",
      "अक्टूबर के पहले पखवाड़े में समय पर बुवाई करें ताकि फसल रोग व माहू के प्रकोप से बच सके।",
      "सहनशील किस्में (डीआरएमआरआईजे 31 गिरिराज, आरएच 0749, एनआरसीएचबी 101, पूसा मस्टर्ड आदि) लगाएं।",
      "पौधों में 30 x 10 सेमी की दूरी रखें ताकि खेत में हवा और धूप अच्छी तरह लगे।"
    ],
    precautionsMr: [
      "विकृत झालेले फुलोरे व शेंगा (स्टॅगहेड) त्वरित खुडून नष्ट करावेत जेणेकरून पुढील प्रादुर्भाव थांबेल.",
      "ऑक्टोबरच्या पहिल्या पंधरवड्यात वेळेवर पेरणी करावी जेणेकरून तांबेरा व माव्याचा प्रादुर्भाव टाळता येईल.",
      "रोगप्रतिकारक वाणांची (गिरिराज, आरएच ०७४९, एनआरसीएचबी १०१ इ.) निवड करावी.",
      "दोन रोपांत ३० x १० सेंमी अंतर ठेवावे जेणेकरून हवा व सूर्यप्रकाश पिकाला योग्य प्रकारे मिळेल."
    ]
  },

  "mustard alternaria blight": {
    diseaseEn: "Mustard Alternaria Blight (Alternaria brassicae / brassicicola)",
    diseaseHi: "सरसों का अल्टरनेरिया झुलसा (अल्टरनेरिया ब्रैसिका)",
    diseaseMr: "मोहरीवरील अल्टरनेरिया करपा (अल्टरनेरिया ब्रासिका)",
    schedule: [
      {
        category: "Protectant Contact Broad-Spectrum Foliar Fungicide",
        categoryHi: "सुरक्षात्मक संपर्क व्यापक स्पेक्ट्रम कवकनाशी",
        categoryMr: "स्पर्शजन्य प्रतिबंधात्मक बुरशीनाशक फवारणी",
        molecule: "Mancozeb 75% WP (Dithane M-45) OR Propineb 70% WP (Antracol)",
        moleculeHi: "मैंकोजेब 75% डब्लूपी (डाइथेन एम-45) या प्रोपीनेब 70% डब्लूपी (एन्ट्राकोल)",
        moleculeMr: "मॅन्कोझेब ७५% डब्ल्यूपी (डायथेन एम-४५) किंवा प्रोपिनेब ७०% डब्ल्यूपी (अँट्राकॉल)",
        dosage: "2.5 g / Liter water (Mancozeb) OR 2.0 g / Liter water (Propineb)",
        dosageHi: "2.5 ग्राम / लीटर पानी (मैंकोजेब) या 2.0 ग्राम / लीटर (प्रोपीनेब)",
        dosageMr: "२.५ ग्रॅम / लिटर पाणी (मॅन्कोझेब) किंवा २.० ग्रॅम / लिटर (प्रोपिनेब)",
        timing: "First prophylactic spray at 45 days after sowing (flowering stage) or at appearance of first lower leaf spots.",
        timingHi: "बुवाई के 45 दिन बाद (फूल आने पर) या निचली पत्तियों पर गोल छल्लेदार धब्बे दिखते ही छिड़काव करें।",
        timingMr: "पेरणीनंतर ४५ दिवसांनी किंवा खालच्या पानांवर गोलाकार वलयांकित ठिपके दिसताच पहिली फवारणी करावी."
      },
      {
        category: "Curative Dicarboximide / Triazole Premix",
        categoryHi: "उपचारात्मक डाइकार्बोक्सीमाइड / ट्रायजोल संयुक्त कवकनाशी",
        categoryMr: "आंतरप्रवाही उपचारात्मक संयुक्त बुरशीनाशक",
        molecule: "Iprodione 50% WP (Rovral) @ 2.0 g/L OR Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top) @ 1.0 ml/L",
        moleculeHi: "इप्रोडियोन 50% डब्लूपी (रोवराल) @ 2.0 ग्राम/लीटर या एजॉक्सीस्ट्रोबिन + डाइफेनोकोनाजोल (एमीस्टार टॉप) @ 1.0 मिली/लीटर",
        moleculeMr: "इप्रोडिओन ५०% डब्ल्यूपी (रोव्हरल) @ २.० ग्रॅम/लिटर किंवा अझॉक्सीस्ट्रॉबिन + डायफेनोकोनाझोल @ १.० मिली/लिटर",
        dosage: "2.0 g / L (Iprodione) OR 1.0 ml / L (Azoxystrobin + Difenoconazole)",
        dosageHi: "2.0 ग्राम / लीटर (इप्रोडियोन) अथवा 1.0 मिली / लीटर (एमीस्टार टॉप)",
        dosageMr: "२.० ग्रॅम / लिटर (इप्रोडिओन) किंवा १.० मिली / लिटर (अमिस्टार टॉप)",
        timing: "Curative spray under active lesion coalescence on foliage and silique pod formation.",
        timingHi: "पत्तियों और फलियों पर कत्थई छल्लेदार धब्बे बढ़ने पर 12-15 दिन के अंतराल पर दोहराएं।",
        timingMr: "पानांवर व शेंगांवर करप्याचे ठिपके पसरत असल्यास १२-१५ दिवसांच्या अंतराने दुसरी फवारणी करावी."
      },
      {
        category: "Advanced Eradicant QoI Strobilurin",
        categoryHi: "उन्नत स्ट्रोबिल्यूरिन कवकनाशी",
        categoryMr: "प्रगत आंतरप्रवाही बुरशीनाशक",
        molecule: "Pyraclostrobin 20% WG (Headline / Opera)",
        moleculeHi: "पाइराक्लोस्ट्रोबिन 20% डब्ल्यूजी (हेडलाइन / ओपेरा)",
        moleculeMr: "पायरॅक्लोस्ट्रॉबिन २०% डब्ल्यूजी (हेडलाईन / ऑपेरा)",
        dosage: "1.0 g / Liter water (200 g / acre in 200 L water)",
        dosageHi: "1.0 ग्राम / लीटर पानी (200 ग्राम / एकड़)",
        dosageMr: "१.० ग्रॅम / लिटर पाणी (२०० ग्रॅम / एकर)",
        timing: "Apply at pod maturity stage if overcast weather continues, protecting siliques from black streak rot.",
        timingHi: "फलियां बनते समय बादल छाए रहने पर फलियों को सड़न व दाने सिकुड़ने से बचाने के लिए छिड़कें।",
        timingMr: "शेंगा भरण्याच्या अवस्थेत ढगाळ वातावरण राहिल्यास शेंगांवरील काळे डाग रोखण्यासाठी फवारणी करावी."
      }
    ],
    precautions: [
      "Treat seeds before sowing with Iprodione + Carbendazim (1:1) @ 2.0 g/kg seed to eradicate seed-borne mycelium.",
      "Collect and burn crop debris after harvest to prevent overwintering conidial survival in soil.",
      "Avoid excessive nitrogenous fertilizer application; apply recommended sulfur (20-40 kg S/ha) and potash.",
      "Irrigate strictly at critical stages (rosette and flowering) and avoid late-season flooding that keeps canopy wet."
    ],
    precautionsHi: [
      "इप्रोडियोन + कार्बेन्डाजिम (1:1) @ 2.0 ग्राम/किग्रा बीज की दर से बीजोपचार अवश्य करें।",
      "फसल कटाई के बाद खेत के अवशेष व सूखी पत्तियां जलाकर नष्ट करें ताकि कवक के बीजाणु समाप्त हों।",
      "नाइट्रोजन का अत्यधिक प्रयोग न करें; सल्फर (20-40 किग्रा/हेक्टेयर) व पोटाश की संतुलित मात्रा दें।",
      "फूल और फली बनते समय आवश्यकतानुसार ही सिंचाई करें, खेत में पानी जमा न रहने दें।"
    ],
    precautionsMr: [
      "इप्रोडिओन + कार्बेन्डाझिम (१:१) २.० ग्रॅम/किलो बियाणे या प्रमाणात बीजप्रक्रिया करावी.",
      "कापणीनंतर शेतातील धसकटे व वाळलेली पाने गोळा करून जाळावीत जेणेकरून बुरशीचे अवशेष नष्ट होतील.",
      "नत्राचा अतिरेक टाळावा; शिफारशीनुसार गंधक (२०-४० किलो/हेक्टर) व पालाशचा संतुलित वापर करावा.",
      "फुलोरा व शेंगा भरताना गरजेनुसारच पाणी द्यावे; शेतात पाणी साचू देऊ नये."
    ]
  },

  // ------------------------------------------------------------
  // OKRA / BHINDI (भिंडी / भेंडी)
  // ------------------------------------------------------------
  "okra yellow vein mosaic virus": {
    diseaseEn: "Okra Yellow Vein Mosaic Virus (YVMV)",
    diseaseHi: "भिंडी का पीत शिरा मोज़ेक वायरस (पीली नस रोग)",
    diseaseMr: "भेंडीवरील पिवळा शिरा मोझॅक विषाणू (कावीळ रोग)",
    schedule: [
      {
        category: "Whitefly Vector Management",
        categoryHi: "सफेद मक्खी नियंत्रण कीटनाशक",
        categoryMr: "पांढरी माशी नियंत्रण कीटकनाशक",
        molecule: "Diafenthiuron 50% WP (Pegasus)",
        moleculeHi: "डायफेंथियूरॉन 50% डब्ल्यूपी (पेगासस)",
        moleculeMr: "डायफेन्थियुरॉन ५०% डब्ल्यूपी (पेगासस)",
        dosage: "1.25 g / Liter water (250 g / acre)",
        dosageHi: "1.25 ग्राम / लीटर पानी (250 ग्राम / एकड़)",
        dosageMr: "१.२५ ग्रॅम / लिटर पाणी (२५० ग्रॅम / एकर)",
        timing: "Spray early in the season when vector whiteflies appear.",
        timingHi: "सफेद मक्खी का प्रकोप शुरू होते ही छिड़काव करें।",
        timingMr: "पांढरी माशी दिसताच सुरुवातीच्या काळातच फवारणी करावी."
      },
      {
        category: "Systemic Neonicotinoid",
        categoryHi: "अंतःप्रवाही कीटनाशक",
        categoryMr: "आंतरप्रवाही कीटकनाशक",
        molecule: "Thiamethoxam 25% WG (Actara)",
        moleculeHi: "थियामेथोक्सम 25% डब्ल्यूजी (अकटारा)",
        moleculeMr: "थायमेथोक्सम २५% डब्ल्यूजी (अॅक्टारा)",
        dosage: "0.35 g / Liter water (70 g / acre)",
        dosageHi: "0.35 ग्राम / लीटर पानी (70 ग्राम / एकड़)",
        dosageMr: "०.३५ ग्रॅम / लिटर पाणी (७० ग्रॅम / एकर)",
        timing: "Alternate spray after 12 days to break vector cycle.",
        timingHi: "12 दिन बाद बदल कर छिड़कें ताकि कीट चक्र टूटे।",
        timingMr: "१२ दिवसांनंतर आलटून-पालटून फवारावे."
      },
      {
        category: "Botanical Bio-Deterrent",
        categoryHi: "वानस्पतिक नीम अर्क",
        categoryMr: "सेंद्रिय निंबोळी अर्क",
        molecule: "Neem Seed Kernel Extract (NSKE 5%) or Azadirachtin 10,000 ppm",
        moleculeHi: "नीम बीज अर्क (एनएसकेई 5%) या नीम तेल 10,000 पीपीएम",
        moleculeMr: "निंबोळी अर्क (NSKE ५%) किंवा निंबोळी तेल १०,००० पीपीएम",
        dosage: "3.0 to 5.0 ml / Liter water",
        dosageHi: "3.0 से 5.0 मिली / लीटर पानी",
        dosageMr: "३.० ते ५.० मिली / लिटर पाणी",
        timing: "Regular 7-day spray starting from 15 days after germination.",
        timingHi: "अंकुरण के 15 दिन बाद से हर 7 दिन पर शाम को छिड़कें।",
        timingMr: "उगवणीनंतर १५ दिवसांपासून दर आठवड्याला नियमित फवारावे."
      }
    ],
    precautions: [
      "Grow YVMV-resistant hybrid varieties (Parbhani Kranti, Arka Anamika, Kashi Pragati).",
      "Install 15-20 yellow sticky traps per acre to intercept whiteflies.",
      "Rogue out and destroy infected yellow-veined plants immediately."
    ],
    precautionsHi: [
      "रोग प्रतिरोधी किस्में (परभणी क्रांति, अर्का अनामिका, काशी प्रगति) ही लगाएं।",
      "प्रति एकड़ 15-20 पीले चिपचिपे जाल लगाएं।",
      "पीली नसों वाले रोगी पौधों को तुरंत उखाड़कर नष्ट करें।"
    ],
    precautionsMr: [
      "कावीळ-प्रतिकारक जातींची (परभणी क्रांती, अर्का अनामिका, काशी प्रगती) लागवड करावी.",
      "एकरी १५-२० पिवळे चिकट सापळे लावावेत.",
      "पिवळ्या शिरा दिसणारी बाधित रोपे लगेच उपटून नष्ट करावीत."
    ]
  },

  "okra enation leaf curl": {
    diseaseEn: "Okra Enation Leaf Curl Virus (OELCV)",
    diseaseHi: "भिंडी का पत्ती मरोड़ रोग (इनेशन लीफ कर्ल)",
    diseaseMr: "भेंडीवरील पर्णगुच्छ रोग (इनेशन लीफ कर्ल)",
    schedule: [
      {
        category: "Insect Growth Regulator",
        categoryHi: "कीट वृद्धि नियंत्रक",
        categoryMr: "कीड वाढ नियंत्रक",
        molecule: "Pyriproxyfen 10% EC (Lano)",
        moleculeHi: "पायरीप्रॉक्सीफेन 10% ईसी (लैनो)",
        moleculeMr: "पायरीप्रॉक्सीफेन १०% ईसी (लॅनो)",
        dosage: "1.5 ml / Liter water (300 ml / acre)",
        dosageHi: "1.5 मिली / लीटर पानी (300 मिली / एकड़)",
        dosageMr: "१.५ मिली / लिटर पाणी (३०० मिली / एकर)",
        timing: "Knocks down whitefly eggs and nymphs on leaf undersides.",
        timingHi: "पत्तियों के नीचे सफेद मक्खी के अंडों और बच्चों को खत्म करने हेतु छिड़कें।",
        timingMr: "पानांच्या मागे पांढऱ्या माशीची अंडी व पिल्ले नष्ट करण्यासाठी फवारावे."
      }
    ],
    precautions: [
      "Use certified hybrid seeds with proven vigor.",
      "Eliminate weed hosts like Croton and Malvastrum from field borders."
    ],
    precautionsHi: [
      "प्रमाणित उन्नत संकर बीजों का ही उपयोग करें।",
      "खेत की मेड़ों से खरपतवार पूरी तरह नष्ट करें।"
    ],
    precautionsMr: [
      "प्रमाणित सुधारित संकरित बियाणे वापरावे.",
      "बांधावरील तण काढून टाकावे."
    ]
  },

  // ------------------------------------------------------------
  // MANGO (आम / आंबा)
  // ------------------------------------------------------------
  "mango anthracnose": {
    diseaseEn: "Mango Anthracnose & Blossom Blight (Colletotrichum gloeosporioides)",
    diseaseHi: "आम का एन्थ्रेक्नोज़ / बौर झुलसा रोग",
    diseaseMr: "आंब्यावरील करपा / मोहर करपा (अँथ्रॅकनोज)",
    schedule: [
      {
        category: "Protective Copper Fungicide",
        categoryHi: "सुरक्षात्मक कॉपर कवकनाशी",
        categoryMr: "संरक्षणात्मक कॉपर बुरशीनाशक",
        molecule: "Copper Oxychloride 50% WP (Blitox 50)",
        moleculeHi: "कॉपर ऑक्सीक्लोराइड 50% डब्ल्यूपी (ब्लिटॉक्स)",
        moleculeMr: "कॉपर ऑक्सिक्लोराईड ५०% डब्ल्यूपी (ब्लिटॉक्स)",
        dosage: "3.0 g / Liter water (thorough canopy spray)",
        dosageHi: "3.0 ग्राम / लीटर पानी (पेड़ को अच्छी तरह भिगोएं)",
        dosageMr: "३.० ग्रॅम / लिटर पाणी (झाडावर संपूर्ण फवारणी करावी)",
        timing: "First spray prior to flowering; second spray after monsoon rains.",
        timingHi: "बौर आने से पहले पहला छिड़काव; बारिश के बाद दूसरा छिड़काव करें।",
        timingMr: "मोहर येण्यापूर्वी पहिली फवारणी; पावसाळ्यानंतर दुसरी फवारणी करावी."
      },
      {
        category: "Systemic Curative",
        categoryHi: "अंतःप्रवाही रोगनाशक",
        categoryMr: "आंतरप्रवाही रोगनाशक",
        molecule: "Azoxystrobin 23% SC (Amistar) or Carbendazim 50% WP",
        moleculeHi: "एज़ोक्सीस्ट्रोबिन 23% एससी या कार्बेन्डाजिम 50% डब्ल्यूपी",
        moleculeMr: "अझॉक्सीस्ट्रॉबिन २३% एससी किंवा कार्बेन्डाझिम ५०% डब्ल्यूपी",
        dosage: "1.0 ml / L (Azoxystrobin) or 1.0 g / L (Carbendazim)",
        dosageHi: "1.0 मिली / ली (एज़ोक्सीस्ट्रोबिन) या 1.0 ग्राम / ली (कार्बेन्डाजिम)",
        dosageMr: "१.० मिली / ली (अझॉक्सीस्ट्रॉबिन) किंवा १.० ग्रॅम / ली (कार्बेन्डाझिम)",
        timing: "Spray at panicle emergence and pea-sized fruit stage to prevent blossom blight.",
        timingHi: "बौर निकलने और मटर के दाने के बराबर फल बनने पर छिड़कें।",
        timingMr: "मोहर फुटताना व वाटाण्याच्या आकाराची फळे असताना फवारणी करावी."
      }
    ],
    precautions: [
      "Post-harvest hot water treatment of mangoes at 52°C for 5 minutes.",
      "Prune dead and crisscross twigs after harvest; paint cuts with 10% Bordeaux paste.",
      "Collect and safely burn fallen diseased leaves and fruits."
    ],
    precautionsHi: [
      "तुड़ाई के बाद फलों को 52°C गर्म पानी में 5 मिनट उपचारित करें।",
      "कटाई के बाद सूखी टहनियां छांटें और कटे भाग पर बोर्डो पेस्ट लगाएं।",
      "गिरे हुए रोगग्रस्त पत्तों और फलों को जलाकर नष्ट करें।"
    ],
    precautionsMr: [
      "काढणीनंतर फळांवर ५२° से. गरम पाण्यात ५ मिनिटे प्रक्रिया करावी.",
      "छाटणीनंतर सुकलेल्या फांद्या काढून कापलेल्या भागावर बोर्डो पेस्ट लावावी.",
      "गळलेली रोगट पाने व फळे गोळा करून जाळून टाकावीत."
    ]
  },

  "mango powdery mildew": {
    diseaseEn: "Mango Powdery Mildew (Oidium mangiferae)",
    diseaseHi: "आम का चूर्णिल आसिता / दहिया रोग (पाउडरी मिल्ड्यू)",
    diseaseMr: "आंब्यावरील भुरी रोग (पावडरी मिल्ड्यू)",
    schedule: [
      {
        category: "Contact Sulphur",
        categoryHi: "घुलनशील गंधक",
        categoryMr: "पाण्यात विरघळणारे गंधक",
        molecule: "Wettable Sulphur 80% WDG (Sulfex)",
        moleculeHi: "घुलनशील सल्फर 80% डब्ल्यूडीजी (सल्फेक्स)",
        moleculeMr: "सल्फर ८०% डब्ल्यूडीजी (सल्फेक्स)",
        dosage: "3.0 g / Liter water (600 g / 200 L)",
        dosageHi: "3.0 ग्राम / लीटर पानी (600 ग्राम / 200 ली)",
        dosageMr: "३.० ग्रॅम / लिटर पाणी (६०० ग्रॅम / २०० ली)",
        timing: "First prophylactic spray when floral buds begin to swell.",
        timingHi: "बौर की कलियां फूलने के समय पहला सुरक्षात्मक छिड़काव करें।",
        timingMr: "मोहराच्या कळ्या फुगण्याच्या वेळी पहिली प्रतिबंधात्मक फवारणी करावी."
      },
      {
        category: "Systemic Triazole",
        categoryHi: "अंतःप्रवाही फफूंदनाशक",
        categoryMr: "आंतरप्रवाही बुरशीनाशक",
        molecule: "Hexaconazole 5% SC (Contaf Plus) or Dinocap 48% EC",
        moleculeHi: "हेक्साकोनाजोल 5% एससी (कॉन्टाफ प्लस) या डाइनोकैप 48% ईसी",
        moleculeMr: "हेक्साकोनाझोल ५% एससी (कॉन्टाफ प्लस) किंवा डायनोकॅप ४८% ईसी",
        dosage: "1.5 ml / Liter water (Contaf Plus)",
        dosageHi: "1.5 मिली / लीटर पानी (कॉन्टाफ प्लस)",
        dosageMr: "१.५ मिली / लिटर पाणी (कॉन्टाफ प्लस)",
        timing: "Curative spray if white powdery fluff covers flower panicles.",
        timingHi: "बौर पर सफेद चूर्ण दिखने पर तुरंत छिड़काव करें।",
        timingMr: "मोहरावर पांढरी भुकटी दिसताच तत्काळ उपचारात्मक फवारणी करावी."
      }
    ],
    precautions: [
      "Prune inner overcrowded branches to allow sunlight inside tree canopy.",
      "Avoid excessive chemical nitrogen applications right before flowering.",
      "Spray during calm early morning hours for complete flower coverage."
    ],
    precautionsHi: [
      "धूप अंदर तक जाने के लिए पेड़ के अंदर की घनी टहनियों को छांटें।",
      "फूल आने से ठीक पहले अत्यधिक यूरिया खाद न दें।",
      "सुबह के शांत समय पूरे बौर को अच्छी तरह भिगोकर छिड़कें।"
    ],
    precautionsMr: [
      "झाडाच्या आत सूर्यप्रकाश पोहोचण्यासाठी दाटीवाटीच्या फांद्या छाटाव्यात.",
      "मोहर येण्यापूर्वी अतिरिक्त नत्र खते देणे टाळावे.",
      "सकाळी शांत वातावरणात संपूर्ण मोहरावर व्यवस्थित फवारणी करावी."
    ]
  }
};

/**
 * Finds the prescription dosage schedule for any diagnosed condition
 */
export function getPrescriptionForDisease(diseaseName, cropName = "") {
  if (!diseaseName) return PRESCRIPTION_DATABASE["healthy"];
  const combined = `${cropName || ""} ${diseaseName || ""}`.toLowerCase().trim();
  const lower = diseaseName.toLowerCase().trim();

  if (combined.includes("healthy") || lower.includes("healthy")) return PRESCRIPTION_DATABASE["healthy"];

  // Direct Wheat pathology checks
  if (combined.includes("yellow rust") || combined.includes("stripe rust") || lower === "yellow rust" || lower === "yellow_rust") {
    return PRESCRIPTION_DATABASE["wheat yellow rust"];
  }
  if (combined.includes("brown rust") || lower === "brown rust" || lower === "brown_rust") {
    return PRESCRIPTION_DATABASE["wheat brown rust"];
  }
  if (combined.includes("powdery mildew") || lower === "powdery mildew" || lower === "powdery_mildew") {
    return PRESCRIPTION_DATABASE["wheat powdery mildew"];
  }

  // Indian Crops: Rice / Paddy
  if (combined.includes("rice") || combined.includes("paddy")) {
    if (combined.includes("blast")) return PRESCRIPTION_DATABASE["rice leaf blast"];
    if (combined.includes("bacterial") || combined.includes("blight")) return PRESCRIPTION_DATABASE["rice bacterial leaf blight"];
    if (combined.includes("brown spot")) return PRESCRIPTION_DATABASE["rice brown spot"];
    if (combined.includes("sheath")) return PRESCRIPTION_DATABASE["rice sheath blight"];
  }

  // Indian Crops: Cotton
  if (combined.includes("cotton")) {
    if (combined.includes("bacterial") || combined.includes("angular") || combined.includes("black arm")) return PRESCRIPTION_DATABASE["cotton bacterial blight"];
    if (combined.includes("curl")) return PRESCRIPTION_DATABASE["cotton leaf curl virus"];
    if (combined.includes("grey") || combined.includes("dahiya") || combined.includes("mildew")) return PRESCRIPTION_DATABASE["cotton grey mildew"];
    if (combined.includes("alternaria")) return PRESCRIPTION_DATABASE["cotton alternaria leaf spot"];
  }

  // Indian Crops: Sugarcane
  if (combined.includes("sugarcane") || combined.includes("cane")) {
    if (combined.includes("red rot") || combined.includes("rot")) return PRESCRIPTION_DATABASE["sugarcane red rot"];
    if (combined.includes("smut") || combined.includes("whip")) return PRESCRIPTION_DATABASE["sugarcane smut"];
    if (combined.includes("grassy") || combined.includes("shoot")) return PRESCRIPTION_DATABASE["sugarcane grassy shoot"];
    if (combined.includes("wilt")) return PRESCRIPTION_DATABASE["sugarcane wilt"];
    if (combined.includes("rust")) return PRESCRIPTION_DATABASE["sugarcane rust"];
  }

  // Indian Crops: Wheat
  if (combined.includes("wheat")) {
    if (combined.includes("yellow") || combined.includes("stripe")) return PRESCRIPTION_DATABASE["wheat yellow rust"];
    if (combined.includes("brown") || combined.includes("leaf rust")) return PRESCRIPTION_DATABASE["wheat brown rust"];
    if (combined.includes("powdery") || combined.includes("mildew")) return PRESCRIPTION_DATABASE["wheat powdery mildew"];
  }

  // Indian Crops: Chilli
  if (lower.includes("chilli") || lower.includes("chili")) {
    if (lower.includes("curl") || lower.includes("murda")) return PRESCRIPTION_DATABASE["chilli leaf curl"];
    if (lower.includes("powdery") || lower.includes("mildew")) return PRESCRIPTION_DATABASE["chilli powdery mildew"];
    if (lower.includes("anthracnose") || lower.includes("fruit rot") || lower.includes("dieback")) return PRESCRIPTION_DATABASE["chilli anthracnose fruit rot"];
    if (lower.includes("bacterial") || lower.includes("spot")) return PRESCRIPTION_DATABASE["chilli bacterial leaf spot"];
  }

  // Indian Crops: Onion
  if (lower.includes("onion")) {
    if (lower.includes("purple") || lower.includes("blotch")) return PRESCRIPTION_DATABASE["onion purple blotch"];
    if (lower.includes("stemphylium")) return PRESCRIPTION_DATABASE["onion stemphylium blight"];
  }

  // Indian Crops: Groundnut / Peanut
  if (lower.includes("groundnut") || lower.includes("peanut")) {
    if (lower.includes("tikka") || lower.includes("leaf spot") || lower.includes("cercospora")) return PRESCRIPTION_DATABASE["groundnut tikka leaf spot"];
    if (lower.includes("rust")) return PRESCRIPTION_DATABASE["groundnut rust"];
  }

  // Indian Crops: Soybean
  if (lower.includes("soybean") || lower.includes("soyabean") || lower.includes("soya")) {
    if (lower.includes("mosaic") || lower.includes("ymv")) return PRESCRIPTION_DATABASE["soybean yellow mosaic virus"];
    if (lower.includes("rust")) return PRESCRIPTION_DATABASE["soybean rust"];
  }

  // Indian Crops: Gram / Chickpea
  if (lower.includes("chickpea") || lower.includes("gram") || lower.includes("chana") || lower.includes("harbhara")) {
    if (lower.includes("wilt") || lower.includes("fusarium") || lower.includes("droop")) return PRESCRIPTION_DATABASE["chickpea fusarium wilt"];
    if (lower.includes("blight") || lower.includes("ascochyta") || lower.includes("spot")) return PRESCRIPTION_DATABASE["chickpea ascochyta blight"];
  }

  // Indian Crops: Mustard / Sarson / Mohari
  if (lower.includes("mustard") || lower.includes("sarson") || lower.includes("mohari") || lower.includes("rai")) {
    if (lower.includes("white rust") || lower.includes("rust") || lower.includes("albugo") || lower.includes("pustule")) return PRESCRIPTION_DATABASE["mustard white rust"];
    if (lower.includes("alternaria") || lower.includes("blight") || lower.includes("spot")) return PRESCRIPTION_DATABASE["mustard alternaria blight"];
  }

  // Indian Crops: Okra / Bhindi
  if (lower.includes("okra") || lower.includes("bhindi")) {
    if (lower.includes("yellow vein") || lower.includes("yvmv") || lower.includes("mosaic")) return PRESCRIPTION_DATABASE["okra yellow vein mosaic virus"];
    if (lower.includes("enation") || lower.includes("curl")) return PRESCRIPTION_DATABASE["okra enation leaf curl"];
  }

  // Indian Crops: Mango
  if (lower.includes("mango")) {
    if (lower.includes("anthracnose") || lower.includes("blossom")) return PRESCRIPTION_DATABASE["mango anthracnose"];
    if (lower.includes("powdery") || lower.includes("mildew")) return PRESCRIPTION_DATABASE["mango powdery mildew"];
  }

  // General diseases (Horticultural / PlantVillage)
  if (lower.includes("blast")) return PRESCRIPTION_DATABASE["rice leaf blast"];
  if (lower.includes("tikka")) return PRESCRIPTION_DATABASE["groundnut tikka leaf spot"];
  if (lower.includes("purple blotch")) return PRESCRIPTION_DATABASE["onion purple blotch"];
  if (lower.includes("early blight")) return PRESCRIPTION_DATABASE["early blight"];
  if (lower.includes("late blight")) return PRESCRIPTION_DATABASE["late blight"];
  if (lower.includes("septoria")) return PRESCRIPTION_DATABASE["septoria leaf spot"];
  if (lower.includes("bacterial spot")) return PRESCRIPTION_DATABASE["bacterial spot"];
  if (lower.includes("spider mite")) return PRESCRIPTION_DATABASE["spider mites"];
  if (lower.includes("leaf mold")) return PRESCRIPTION_DATABASE["leaf mold"];
  if (lower.includes("target spot")) return PRESCRIPTION_DATABASE["target spot"];
  if (lower.includes("yellow leaf curl")) return PRESCRIPTION_DATABASE["tomato yellow leaf curl virus"];
  if (lower.includes("leaf curl")) return PRESCRIPTION_DATABASE["chilli leaf curl"];
  if (lower.includes("mosaic virus")) return PRESCRIPTION_DATABASE["tomato mosaic virus"];
  if (lower.includes("northern leaf blight") || lower.includes("northern_leaf_blight")) return PRESCRIPTION_DATABASE["northern leaf blight"];
  if (lower.includes("rust")) return PRESCRIPTION_DATABASE["wheat yellow rust"] || PRESCRIPTION_DATABASE["common rust"];
  if (lower.includes("leaf scorch")) return PRESCRIPTION_DATABASE["leaf scorch"];

  // Default fallback for any other fungal blight or spot
  return PRESCRIPTION_DATABASE["early blight"];
}

