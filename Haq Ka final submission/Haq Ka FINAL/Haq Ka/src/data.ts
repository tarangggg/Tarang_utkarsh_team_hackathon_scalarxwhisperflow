export type Scheme = {
  id: string
  name: string
  shortName: string
  category: string
  description: string
  eligibility: string
  benefits: string[]
  criteria: string[]
  documents: string[]
  process: string[]
  keywords: string[]
  website: string
  color: string
  icon: 'leaf' | 'health' | 'home' | 'education' | 'work' | 'women' | 'senior' | 'access'
  questions: { key: string; label: string; type: 'number' | 'choice' | 'text'; options?: string[] }[]
}

export const schemes: Scheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM Kisan Samman Nidhi',
    shortName: 'PM Kisan',
    category: 'Agriculture',
    description: 'Income support for eligible landholding farmer families across India.',
    eligibility: 'Landholding farmer families, subject to scheme exclusions.',
    benefits: ['₹6,000 per year in three equal instalments', 'Direct transfer to a verified bank account'],
    criteria: ['Must be an eligible landholding farmer family', 'Aadhaar and bank details should be available', 'Institutional landholders and listed higher-income groups are excluded'],
    documents: ['Aadhaar card', 'Landholding records', 'Bank passbook', 'Mobile number'],
    process: ['Register through the PM-KISAN portal or local CSC', 'Complete Aadhaar and land verification', 'Track beneficiary status online'],
    keywords: ['farmer', 'farm', 'rural', 'income', 'land'],
    website: 'https://pmkisan.gov.in/',
    color: 'mint',
    icon: 'leaf',
    questions: [
      { key: 'age', label: 'What is your age?', type: 'number' },
      { key: 'occupation', label: 'What is your occupation?', type: 'choice', options: ['Farmer', 'Daily wage worker', 'Salaried', 'Other'] },
      { key: 'land', label: 'Does your family own cultivable land?', type: 'choice', options: ['Yes', 'No', 'Not sure'] },
      { key: 'state', label: 'Which state do you live in?', type: 'text' },
    ],
  },
  {
    id: 'ayushman',
    name: 'Ayushman Bharat PM-JAY',
    shortName: 'Ayushman Bharat',
    category: 'Health',
    description: 'Health cover for eligible vulnerable families for secondary and tertiary care.',
    eligibility: 'Eligible families identified under PM-JAY beneficiary criteria.',
    benefits: ['Cashless hospital cover up to ₹5 lakh per family per year', 'Portable treatment at empanelled hospitals'],
    criteria: ['Household must be present in the eligible beneficiary database', 'No restriction on family size, age, or gender for eligible families'],
    documents: ['Aadhaar or government photo ID', 'Ration card or family ID', 'Mobile number'],
    process: ['Check eligibility on the official portal or helpline', 'Create or verify Ayushman card', 'Visit an empanelled hospital'],
    keywords: ['hospital', 'medical', 'insurance', 'family', 'treatment'],
    website: 'https://pmjay.gov.in/',
    color: 'peach',
    icon: 'health',
    questions: [
      { key: 'income', label: 'What is your annual family income?', type: 'choice', options: ['Below ₹1 lakh', '₹1–2.5 lakh', 'Above ₹2.5 lakh', 'Not sure'] },
      { key: 'ration', label: 'Does your family have a ration card?', type: 'choice', options: ['Yes', 'No', 'Not sure'] },
      { key: 'state', label: 'Which state do you live in?', type: 'text' },
    ],
  },
  {
    id: 'pm-awas',
    name: 'Pradhan Mantri Awas Yojana',
    shortName: 'PM Awas Yojana',
    category: 'Housing',
    description: 'Housing assistance for eligible families without a permanent home.',
    eligibility: 'Households without a pucca house, subject to income and scheme rules.',
    benefits: ['Financial assistance toward an eligible home', 'Additional support through convergence with basic amenities'],
    criteria: ['Family should not own a pucca house anywhere in India', 'Must fall within the applicable income category', 'Subject to local beneficiary verification'],
    documents: ['Aadhaar card', 'Income certificate', 'Bank details', 'Address proof'],
    process: ['Apply through the official portal or local body', 'Complete household verification', 'Track approval and instalment status'],
    keywords: ['house', 'home', 'urban', 'rural', 'housing'],
    website: 'https://pmay-urban.gov.in/',
    color: 'blue',
    icon: 'home',
    questions: [
      { key: 'home', label: 'Does your family own a pucca house?', type: 'choice', options: ['Yes', 'No', 'Not sure'] },
      { key: 'income', label: 'What is your annual family income?', type: 'choice', options: ['Below ₹3 lakh', '₹3–6 lakh', 'Above ₹6 lakh', 'Not sure'] },
      { key: 'state', label: 'Which state do you live in?', type: 'text' },
    ],
  },
  {
    id: 'scholarship',
    name: 'National Scholarship Portal',
    shortName: 'National Scholarship',
    category: 'Students',
    description: 'A single portal for central and state scholarship opportunities for students.',
    eligibility: 'Students meeting academic, income, and category rules of a listed scholarship.',
    benefits: ['Access to multiple scholarship programmes', 'Direct benefit transfer for approved applications'],
    criteria: ['Must be enrolled in a recognized institution', 'Income and academic criteria vary by scholarship', 'Only one eligible scholarship may apply at a time'],
    documents: ['Student Aadhaar', 'Income certificate', 'Mark sheets', 'Bank details', 'Institution verification'],
    process: ['Create an account on NSP', 'Choose an eligible scholarship', 'Submit documents and complete institute verification'],
    keywords: ['student', 'college', 'school', 'study', 'education'],
    website: 'https://scholarships.gov.in/',
    color: 'lavender',
    icon: 'education',
    questions: [
      { key: 'age', label: 'What is your age?', type: 'number' },
      { key: 'student', label: 'Are you currently studying?', type: 'choice', options: ['Yes', 'No'] },
      { key: 'income', label: 'What is your annual family income?', type: 'choice', options: ['Below ₹1 lakh', '₹1–2.5 lakh', 'Above ₹2.5 lakh', 'Not sure'] },
      { key: 'state', label: 'Which state do you live in?', type: 'text' },
    ],
  },
  {
    id: 'mgnrega',
    name: 'MGNREGA',
    shortName: 'MGNREGA',
    category: 'Daily Wage Workers',
    description: 'Up to 100 days of wage employment for eligible rural households.',
    eligibility: 'Adult members of rural households willing to do unskilled manual work.',
    benefits: ['Demand-based wage employment', 'Local work with legal wage and transparency safeguards'],
    criteria: ['Applicant must be at least 18', 'Household must live in a rural area', 'Applicant must be willing to do unskilled manual work'],
    documents: ['Aadhaar card', 'Address proof', 'Photograph', 'Bank or post-office account'],
    process: ['Request a job card at the Gram Panchayat', 'Submit a written or oral demand for work', 'Receive dated acknowledgement and work allocation'],
    keywords: ['job', 'work', 'village', 'wage', 'labour'],
    website: 'https://nrega.nic.in/',
    color: 'coral',
    icon: 'work',
    questions: [
      { key: 'age', label: 'What is your age?', type: 'number' },
      { key: 'rural', label: 'Do you live in a rural area?', type: 'choice', options: ['Yes', 'No', 'Not sure'] },
      { key: 'work', label: 'Are you willing to do unskilled manual work?', type: 'choice', options: ['Yes', 'No'] },
      { key: 'state', label: 'Which state do you live in?', type: 'text' },
    ],
  },
  {
    id: 'ujjwala',
    name: 'Pradhan Mantri Ujjwala Yojana',
    shortName: 'PM Ujjwala',
    category: 'Women',
    description: 'LPG connections for adult women from eligible low-income households.',
    eligibility: 'Adult women from eligible households without an existing LPG connection.',
    benefits: ['Deposit-free LPG connection', 'Support for the first refill and stove, subject to current scheme terms'],
    criteria: ['Applicant must be an adult woman', 'No LPG connection should already exist in the household', 'Household must meet applicable deprivation criteria'],
    documents: ['Aadhaar card', 'Ration card', 'Bank details', 'Address proof'],
    process: ['Apply through an LPG distributor or online', 'Submit KYC and household declaration', 'Distributor verifies and issues the connection'],
    keywords: ['women', 'gas', 'cooking', 'lpg', 'home'],
    website: 'https://www.pmuy.gov.in/',
    color: 'peach',
    icon: 'women',
    questions: [
      { key: 'gender', label: 'How do you identify?', type: 'choice', options: ['Woman', 'Man', 'Prefer not to say'] },
      { key: 'age', label: 'What is your age?', type: 'number' },
      { key: 'lpg', label: 'Does your household already have an LPG connection?', type: 'choice', options: ['Yes', 'No', 'Not sure'] },
    ],
  },
  {
    id: 'old-age',
    name: 'Indira Gandhi National Old Age Pension',
    shortName: 'Old Age Pension',
    category: 'Senior Citizens',
    description: 'Pension assistance for eligible older persons from low-income households.',
    eligibility: 'Older persons meeting age and low-income eligibility rules.',
    benefits: ['Monthly pension support', 'State top-ups may apply'],
    criteria: ['Applicant should meet the applicable minimum age', 'Household must meet low-income eligibility rules'],
    documents: ['Age proof', 'Aadhaar card', 'Income or BPL proof', 'Bank details'],
    process: ['Apply through the state social welfare portal or local office', 'Complete document verification', 'Track sanction with the local authority'],
    keywords: ['senior', 'pension', 'elderly', 'old age'],
    website: 'https://nsap.nic.in/',
    color: 'lavender',
    icon: 'senior',
    questions: [
      { key: 'age', label: 'What is your age?', type: 'number' },
      { key: 'income', label: 'What is your annual family income?', type: 'choice', options: ['Below ₹1 lakh', '₹1–2.5 lakh', 'Above ₹2.5 lakh', 'Not sure'] },
      { key: 'state', label: 'Which state do you live in?', type: 'text' },
    ],
  },
  {
    id: 'disability',
    name: 'Scholarships for Students with Disabilities',
    shortName: 'Disability Scholarship',
    category: 'Persons with Disabilities',
    description: 'Education support for eligible students with benchmark disabilities.',
    eligibility: 'Students with qualifying disability and income criteria.',
    benefits: ['Maintenance allowance and fee support', 'Additional disability allowance where applicable'],
    criteria: ['Student must meet disability percentage requirements', 'Must meet course and family income rules'],
    documents: ['Disability certificate', 'Income certificate', 'Academic records', 'Bank details'],
    process: ['Register on the National Scholarship Portal', 'Select the applicable disability scholarship', 'Complete institute and document verification'],
    keywords: ['disability', 'student', 'education', 'accessible'],
    website: 'https://scholarships.gov.in/',
    color: 'blue',
    icon: 'access',
    questions: [
      { key: 'student', label: 'Are you currently studying?', type: 'choice', options: ['Yes', 'No'] },
      { key: 'certificate', label: 'Do you have a government disability certificate?', type: 'choice', options: ['Yes', 'No', 'In process'] },
      { key: 'income', label: 'What is your annual family income?', type: 'choice', options: ['Below ₹2.5 lakh', 'Above ₹2.5 lakh', 'Not sure'] },
    ],
  },
]

export const languages = ['English', 'Hindi', 'Gujarati', 'Bengali', 'Tamil', 'Telugu', 'Marathi', 'Kannada', 'Malayalam', 'Punjabi', 'Odia']

export const translations: Record<string, Record<string, string>> = {
  English: { home: 'Home', explore: 'Explore', applied: 'Applied', profile: 'Profile', greeting: 'Namaste!', tagline: 'Your rightful schemes, now easier.', popular: 'Popular Schemes', seeAll: 'See all', search: 'Search for a scheme...', categories: 'Explore by category', allSchemes: 'All Schemes', voice: 'Tap and tell us about yourself', saved: 'Saved Schemes', applications: 'My Applications', language: 'Language', notifications: 'Notifications', help: 'Help & Support', about: 'About Haq Ka', logout: 'Logout' },
  Hindi: { home: 'होम', explore: 'खोजें', applied: 'आवेदन', profile: 'प्रोफ़ाइल', greeting: 'नमस्ते!', tagline: 'अपने हक़ की योजना, अब और आसान।', popular: 'लोकप्रिय योजनाएं', seeAll: 'सभी देखें', search: 'योजना खोजें...', categories: 'श्रेणी से खोजें', allSchemes: 'सभी योजनाएं', voice: 'टैप करें और अपने बारे में बताएं', saved: 'सहेजी गई योजनाएं', applications: 'मेरे आवेदन', language: 'भाषा', notifications: 'सूचनाएं', help: 'सहायता', about: 'Haq Ka के बारे में', logout: 'लॉग आउट' },
  Gujarati: { home: 'હોમ', explore: 'શોધો', applied: 'અરજીઓ', profile: 'પ્રોફાઇલ', greeting: 'નમસ્તે!', tagline: 'તમારા હકની યોજના, હવે વધુ સરળ.', popular: 'લોકપ્રિય યોજનાઓ', seeAll: 'બધી જુઓ', search: 'યોજના શોધો...', categories: 'શ્રેણી દ્વારા શોધો', allSchemes: 'બધી યોજનાઓ', voice: 'ટૅપ કરો અને તમારા વિશે કહો', saved: 'સાચવેલી યોજનાઓ', applications: 'મારી અરજીઓ', language: 'ભાષા', notifications: 'સૂચનાઓ', help: 'મદદ અને સહાય', about: 'Haq Ka વિશે', logout: 'લૉગ આઉટ' },
  Bengali: { home: 'হোম', explore: 'খুঁজুন', applied: 'আবেদন', profile: 'প্রোফাইল', greeting: 'নমস্কার!', tagline: 'আপনার অধিকারের প্রকল্প, এখন আরও সহজ।', popular: 'জনপ্রিয় প্রকল্প', seeAll: 'সব দেখুন', search: 'প্রকল্প খুঁজুন...', categories: 'বিভাগ অনুসারে খুঁজুন', allSchemes: 'সব প্রকল্প', voice: 'ট্যাপ করে নিজের সম্পর্কে বলুন', saved: 'সংরক্ষিত প্রকল্প', applications: 'আমার আবেদন', language: 'ভাষা', notifications: 'বিজ্ঞপ্তি', help: 'সহায়তা', about: 'Haq Ka সম্পর্কে', logout: 'লগ আউট' },
  Tamil: { home: 'முகப்பு', explore: 'தேடல்', applied: 'விண்ணப்பம்', profile: 'சுயவிவரம்', greeting: 'வணக்கம்!', tagline: 'உங்கள் உரிமைத் திட்டங்கள், இப்போது எளிதாக.', popular: 'பிரபல திட்டங்கள்', seeAll: 'அனைத்தும்', search: 'திட்டத்தைத் தேடுங்கள்...', categories: 'வகை வாரியாகத் தேடுங்கள்', allSchemes: 'அனைத்து திட்டங்கள்', voice: 'தட்டி உங்களைப் பற்றி சொல்லுங்கள்', saved: 'சேமித்த திட்டங்கள்', applications: 'என் விண்ணப்பங்கள்', language: 'மொழி', notifications: 'அறிவிப்புகள்', help: 'உதவி', about: 'Haq Ka பற்றி', logout: 'வெளியேறு' },
  Telugu: { home: 'హోమ్', explore: 'వెతకండి', applied: 'దరఖాస్తులు', profile: 'ప్రొఫైల్', greeting: 'నమస్తే!', tagline: 'మీ హక్కు పథకాలు, ఇప్పుడు మరింత సులభం.', popular: 'ప్రసిద్ధ పథకాలు', seeAll: 'అన్నీ చూడండి', search: 'పథకాన్ని వెతకండి...', categories: 'వర్గం ద్వారా వెతకండి', allSchemes: 'అన్ని పథకాలు', voice: 'ట్యాప్ చేసి మీ గురించి చెప్పండి', saved: 'సేవ్ చేసిన పథకాలు', applications: 'నా దరఖాస్తులు', language: 'భాష', notifications: 'నోటిఫికేషన్లు', help: 'సహాయం', about: 'Haq Ka గురించి', logout: 'లాగ్ అవుట్' },
  Marathi: { home: 'मुख्यपृष्ठ', explore: 'शोधा', applied: 'अर्ज', profile: 'प्रोफाइल', greeting: 'नमस्कार!', tagline: 'आपल्या हक्काची योजना, आता अधिक सोपी.', popular: 'लोकप्रिय योजना', seeAll: 'सर्व पहा', search: 'योजना शोधा...', categories: 'श्रेणीनुसार शोधा', allSchemes: 'सर्व योजना', voice: 'टॅप करा आणि स्वतःबद्दल सांगा', saved: 'जतन केलेल्या योजना', applications: 'माझे अर्ज', language: 'भाषा', notifications: 'सूचना', help: 'मदत', about: 'Haq Ka बद्दल', logout: 'लॉग आउट' },
  Kannada: { home: 'ಮುಖಪುಟ', explore: 'ಹುಡುಕಿ', applied: 'ಅರ್ಜಿಗಳು', profile: 'ಪ್ರೊಫೈಲ್', greeting: 'ನಮಸ್ತೆ!', tagline: 'ನಿಮ್ಮ ಹಕ್ಕಿನ ಯೋಜನೆಗಳು, ಈಗ ಇನ್ನಷ್ಟು ಸುಲಭ.', popular: 'ಜನಪ್ರಿಯ ಯೋಜನೆಗಳು', seeAll: 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ', search: 'ಯೋಜನೆ ಹುಡುಕಿ...', categories: 'ವರ್ಗದ ಮೂಲಕ ಹುಡುಕಿ', allSchemes: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು', voice: 'ಟ್ಯಾಪ್ ಮಾಡಿ ನಿಮ್ಮ ಬಗ್ಗೆ ಹೇಳಿ', saved: 'ಉಳಿಸಿದ ಯೋಜನೆಗಳು', applications: 'ನನ್ನ ಅರ್ಜಿಗಳು', language: 'ಭಾಷೆ', notifications: 'ಅಧಿಸೂಚನೆಗಳು', help: 'ಸಹಾಯ', about: 'Haq Ka ಕುರಿತು', logout: 'ಲಾಗ್ ಔಟ್' },
  Malayalam: { home: 'ഹോം', explore: 'തിരയുക', applied: 'അപേക്ഷകൾ', profile: 'പ്രൊഫൈൽ', greeting: 'നമസ്കാരം!', tagline: 'നിങ്ങളുടെ അവകാശ പദ്ധതികൾ, ഇപ്പോൾ കൂടുതൽ എളുപ്പം.', popular: 'ജനപ്രിയ പദ്ധതികൾ', seeAll: 'എല്ലാം കാണുക', search: 'പദ്ധതി തിരയുക...', categories: 'വിഭാഗം അനുസരിച്ച് തിരയുക', allSchemes: 'എല്ലാ പദ്ധതികളും', voice: 'ടാപ്പ് ചെയ്ത് നിങ്ങളെക്കുറിച്ച് പറയൂ', saved: 'സേവ് ചെയ്ത പദ്ധതികൾ', applications: 'എന്റെ അപേക്ഷകൾ', language: 'ഭാഷ', notifications: 'അറിയിപ്പുകൾ', help: 'സഹായം', about: 'Haq Ka കുറിച്ച്', logout: 'ലോഗ് ഔട്ട്' },
  Punjabi: { home: 'ਹੋਮ', explore: 'ਖੋਜੋ', applied: 'ਅਰਜ਼ੀਆਂ', profile: 'ਪ੍ਰੋਫਾਈਲ', greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ!', tagline: 'ਤੁਹਾਡੇ ਹੱਕ ਦੀਆਂ ਯੋਜਨਾਵਾਂ, ਹੁਣ ਹੋਰ ਆਸਾਨ।', popular: 'ਪ੍ਰਸਿੱਧ ਯੋਜਨਾਵਾਂ', seeAll: 'ਸਭ ਦੇਖੋ', search: 'ਯੋਜਨਾ ਖੋਜੋ...', categories: 'ਸ਼੍ਰੇਣੀ ਰਾਹੀਂ ਖੋਜੋ', allSchemes: 'ਸਾਰੀਆਂ ਯੋਜਨਾਵਾਂ', voice: 'ਟੈਪ ਕਰੋ ਅਤੇ ਆਪਣੇ ਬਾਰੇ ਦੱਸੋ', saved: 'ਸੰਭਾਲੀਆਂ ਯੋਜਨਾਵਾਂ', applications: 'ਮੇਰੀਆਂ ਅਰਜ਼ੀਆਂ', language: 'ਭਾਸ਼ਾ', notifications: 'ਸੂਚਨਾਵਾਂ', help: 'ਮਦਦ', about: 'Haq Ka ਬਾਰੇ', logout: 'ਲੌਗ ਆਊਟ' },
  Odia: { home: 'ହୋମ୍', explore: 'ଖୋଜନ୍ତୁ', applied: 'ଆବେଦନ', profile: 'ପ୍ରୋଫାଇଲ୍', greeting: 'ନମସ୍କାର!', tagline: 'ଆପଣଙ୍କ ଅଧିକାରର ଯୋଜନା, ଏବେ ଆହୁରି ସହଜ।', popular: 'ଲୋକପ୍ରିୟ ଯୋଜନା', seeAll: 'ସବୁ ଦେଖନ୍ତୁ', search: 'ଯୋଜନା ଖୋଜନ୍ତୁ...', categories: 'ବିଭାଗ ଅନୁସାରେ ଖୋଜନ୍ତୁ', allSchemes: 'ସମସ୍ତ ଯୋଜନା', voice: 'ଟ୍ୟାପ୍ କରି ନିଜ ବିଷୟରେ କୁହନ୍ତୁ', saved: 'ସଞ୍ଚିତ ଯୋଜନା', applications: 'ମୋ ଆବେଦନ', language: 'ଭାଷା', notifications: 'ବିଜ୍ଞପ୍ତି', help: 'ସହାୟତା', about: 'Haq Ka ବିଷୟରେ', logout: 'ଲଗ୍ ଆଉଟ୍' },
}
