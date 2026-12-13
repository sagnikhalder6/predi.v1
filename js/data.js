// Knowledge base for Predi. Symptom profiles are curated, simplified summaries
// used to generate training cases. They are NOT derived from patient records.

export const AREAS = [
  { id: 'general', label: 'Whole body' },
  { id: 'head', label: 'Head, eyes, nose and throat' },
  { id: 'chest', label: 'Chest and breathing' },
  { id: 'gut', label: 'Stomach and gut' },
  { id: 'skin', label: 'Skin' },
  { id: 'urinary', label: 'Urine and thirst' },
  { id: 'joints', label: 'Joints' },
];

export const SYMPTOMS = [
  // whole body
  { id: 'fever', label: 'Fever', area: 'general' },
  { id: 'high_fever', label: 'High fever', area: 'general' },
  { id: 'chills', label: 'Chills', area: 'general' },
  { id: 'fatigue', label: 'Tiredness', area: 'general' },
  { id: 'body_ache', label: 'Body aches', area: 'general' },
  { id: 'sweating', label: 'Heavy sweating', area: 'general' },
  { id: 'night_sweats', label: 'Night sweats', area: 'general' },
  { id: 'weight_loss', label: 'Weight loss', area: 'general' },
  { id: 'loss_of_appetite', label: 'Loss of appetite', area: 'general' },
  { id: 'swollen_glands', label: 'Swollen glands', area: 'general' },
  // head
  { id: 'headache', label: 'Headache', area: 'head' },
  { id: 'light_sensitivity', label: 'Sensitivity to light', area: 'head' },
  { id: 'dizziness', label: 'Dizziness', area: 'head' },
  { id: 'blurred_vision', label: 'Blurred vision', area: 'head' },
  { id: 'pain_behind_eyes', label: 'Pain behind the eyes', area: 'head' },
  { id: 'eye_redness', label: 'Red eyes', area: 'head' },
  { id: 'watery_eyes', label: 'Watery eyes', area: 'head' },
  { id: 'sore_throat', label: 'Sore throat', area: 'head' },
  { id: 'runny_nose', label: 'Runny nose', area: 'head' },
  { id: 'sneezing', label: 'Sneezing', area: 'head' },
  { id: 'congestion', label: 'Blocked nose', area: 'head' },
  { id: 'loss_of_smell', label: 'Loss of smell or taste', area: 'head' },
  // chest
  { id: 'cough', label: 'Cough', area: 'chest' },
  { id: 'phlegm', label: 'Phlegm', area: 'chest' },
  { id: 'shortness_of_breath', label: 'Shortness of breath', area: 'chest' },
  { id: 'chest_pain', label: 'Chest pain', area: 'chest' },
  { id: 'wheezing', label: 'Wheezing', area: 'chest' },
  // gut
  { id: 'nausea', label: 'Nausea', area: 'gut' },
  { id: 'vomiting', label: 'Vomiting', area: 'gut' },
  { id: 'diarrhoea', label: 'Diarrhoea', area: 'gut' },
  { id: 'abdominal_pain', label: 'Stomach pain', area: 'gut' },
  { id: 'bloating', label: 'Bloating', area: 'gut' },
  { id: 'heartburn', label: 'Heartburn', area: 'gut' },
  { id: 'constipation', label: 'Constipation', area: 'gut' },
  // skin
  { id: 'rash', label: 'Rash', area: 'skin' },
  { id: 'itching', label: 'Itching', area: 'skin' },
  { id: 'blisters', label: 'Blisters', area: 'skin' },
  { id: 'yellow_skin', label: 'Yellow skin or eyes', area: 'skin' },
  // urinary
  { id: 'burning_urination', label: 'Burning when urinating', area: 'urinary' },
  { id: 'frequent_urination', label: 'Frequent urination', area: 'urinary' },
  { id: 'increased_thirst', label: 'Unusual thirst', area: 'urinary' },
  { id: 'dark_urine', label: 'Dark urine', area: 'urinary' },
  // joints
  { id: 'joint_pain', label: 'Joint pain', area: 'joints' },
];

// Colloquial phrases mapped to medical symptom ids (symptom preprocessing).
export const SYNONYMS = {
  fever: ['fever', 'temperature', 'feverish', 'running a temperature', 'febrile', 'pyrexia'],
  high_fever: ['high fever', 'very high fever', 'high temperature', 'burning up', 'fever above 102', 'severe fever'],
  chills: ['chills', 'shivering', 'shivers', 'feeling cold and shaky', 'rigors', 'shaking'],
  fatigue: ['tired', 'tiredness', 'fatigue', 'exhausted', 'exhaustion', 'weak', 'weakness', 'no energy', 'low energy', 'lethargic', 'drained'],
  body_ache: ['body ache', 'body aches', 'body pain', 'body pains', 'aching body', 'achy', 'aching all over', 'sore all over', 'muscle pain', 'muscle ache', 'muscle aches', 'myalgia'],
  sweating: ['sweating', 'sweaty', 'heavy sweating', 'excessive sweating', 'drenched in sweat'],
  night_sweats: ['night sweats', 'sweating at night', 'sweat at night', 'waking up sweaty'],
  weight_loss: ['weight loss', 'losing weight', 'lost weight', 'unexplained weight loss'],
  loss_of_appetite: ['loss of appetite', 'no appetite', 'not hungry', 'not feeling hungry', 'poor appetite', 'off my food', 'dont feel like eating', "don't feel like eating", 'cant eat', "can't eat"],
  swollen_glands: ['swollen glands', 'swollen lymph nodes', 'lumps in neck', 'swollen neck glands', 'swollen nodes'],
  headache: ['headache', 'headaches', 'head ache', 'head pain', 'head hurts', 'head is pounding', 'throbbing head', 'migraine pain'],
  light_sensitivity: ['sensitive to light', 'light sensitivity', 'light hurts my eyes', 'photophobia', 'bright light hurts', 'bothered by light'],
  dizziness: ['dizzy', 'dizziness', 'lightheaded', 'light headed', 'giddy', 'room spinning', 'vertigo', 'feel faint', 'faint'],
  blurred_vision: ['blurred vision', 'blurry vision', 'blurry eyes', 'cant see clearly', "can't see clearly", 'vision is blurry', 'fuzzy vision'],
  pain_behind_eyes: ['pain behind eyes', 'pain behind the eyes', 'pain behind my eyes', 'behind the eyes', 'eye socket pain', 'retro orbital pain', 'eyes hurt when moving'],
  eye_redness: ['red eyes', 'red eye', 'pink eye', 'bloodshot eyes', 'eyes are red', 'eye redness'],
  watery_eyes: ['watery eyes', 'watering eyes', 'teary eyes', 'eyes watering', 'tearing'],
  sore_throat: ['sore throat', 'throat pain', 'throat hurts', 'scratchy throat', 'painful swallowing', 'pain when swallowing', 'itchy throat', 'throat irritation'],
  runny_nose: ['runny nose', 'running nose', 'nose running', 'nasal discharge', 'dripping nose', 'snot', 'sniffles'],
  sneezing: ['sneezing', 'sneeze', 'sneezes', 'sneezy', 'keep sneezing'],
  congestion: ['blocked nose', 'stuffy nose', 'nasal congestion', 'congestion', 'congested', 'stuffed up', 'nose is blocked', 'clogged nose'],
  loss_of_smell: ['loss of smell', 'cant smell', "can't smell", 'no sense of smell', 'lost my smell', 'loss of taste', 'cant taste', "can't taste", 'lost taste', 'anosmia'],
  cough: ['cough', 'coughing', 'dry cough', 'wet cough', 'hacking cough', 'persistent cough', 'cough that wont go away'],
  phlegm: ['phlegm', 'mucus', 'sputum', 'chesty cough', 'coughing up mucus', 'productive cough', 'coughing up phlegm'],
  shortness_of_breath: ['shortness of breath', 'short of breath', 'breathless', 'breathlessness', 'difficulty breathing', 'trouble breathing', 'hard to breathe', 'cant breathe', "can't breathe", 'out of breath', 'breathing difficulty'],
  chest_pain: ['chest pain', 'chest hurts', 'pain in chest', 'pain in my chest', 'chest tightness', 'tight chest', 'chest pressure', 'pressure in chest'],
  wheezing: ['wheezing', 'wheeze', 'whistling breath', 'whistling sound when breathing'],
  nausea: ['nausea', 'nauseous', 'queasy', 'feel sick', 'feeling sick', 'sick to my stomach', 'want to vomit'],
  vomiting: ['vomiting', 'vomit', 'vomited', 'throwing up', 'threw up', 'puking', 'throw up'],
  diarrhoea: ['diarrhoea', 'diarrhea', 'loose motions', 'loose motion', 'loose stools', 'loose stool', 'watery stools', 'runny stomach', 'upset stomach'],
  abdominal_pain: ['stomach pain', 'stomach ache', 'stomachache', 'tummy ache', 'tummy pain', 'belly pain', 'belly ache', 'abdominal pain', 'abdominal cramps', 'stomach cramps', 'cramps', 'pain in stomach', 'pain in my stomach', 'pain in belly'],
  bloating: ['bloating', 'bloated', 'gassy', 'gas', 'swollen stomach', 'swollen belly', 'full stomach'],
  heartburn: ['heartburn', 'acid reflux', 'acidity', 'acid in throat', 'burning in chest', 'sour belching', 'indigestion', 'acid'],
  constipation: ['constipation', 'constipated', 'cant poop', "can't poop", 'hard stools', 'not passing stool', 'difficulty passing stool'],
  rash: ['rash', 'rashes', 'skin rash', 'red spots', 'spots on skin', 'skin eruptions', 'red patches'],
  itching: ['itching', 'itchy', 'itch', 'itchy skin', 'scratching'],
  blisters: ['blisters', 'blister', 'fluid filled bumps', 'fluid-filled spots', 'pox', 'vesicles'],
  yellow_skin: ['yellow skin', 'yellow eyes', 'yellowing', 'jaundice', 'yellowish eyes', 'skin turning yellow', 'eyes turning yellow'],
  burning_urination: ['burning urination', 'burning when urinating', 'burning while peeing', 'burning pee', 'painful urination', 'pain when peeing', 'pain while urinating', 'burning sensation while urinating', 'stinging urine'],
  frequent_urination: ['frequent urination', 'peeing a lot', 'urinating a lot', 'urinating frequently', 'need to pee often', 'going to the toilet a lot', 'frequent peeing', 'pee often'],
  increased_thirst: ['thirsty', 'excessive thirst', 'increased thirst', 'very thirsty', 'always thirsty', 'unusual thirst', 'dry mouth'],
  dark_urine: ['dark urine', 'dark pee', 'dark coloured urine', 'dark colored urine', 'tea coloured urine', 'brown urine'],
  joint_pain: ['joint pain', 'joint pains', 'joints hurt', 'aching joints', 'painful joints', 'bone pain', 'knee pain', 'arthralgia', 'joint ache'],
};

// urgency: 'low' | 'moderate' | 'high' (how soon someone should get checked)
export const DISEASES = [
  {
    id: 'cold', name: 'Common Cold', urgency: 'low',
    description: 'A mild viral infection of the nose and throat. It usually clears up on its own within a week to ten days.',
    precautions: ['Rest and drink plenty of fluids', 'Over-the-counter decongestants or paracetamol for comfort', 'Wash hands often and avoid close contact with others', 'Warm salt-water gargles can ease a sore throat'],
    seek: 'See a doctor if symptoms last more than ten days, a fever stays above 38.5 °C, or breathing becomes difficult.',
    p: { runny_nose: .9, sneezing: .8, congestion: .8, sore_throat: .6, cough: .6, headache: .3, fatigue: .3, body_ache: .2, fever: .2, watery_eyes: .2 },
  },
  {
    id: 'flu', name: 'Influenza', urgency: 'moderate',
    description: 'A contagious viral illness that comes on suddenly with fever, aches and exhaustion. It is harder on older adults, young children and people with long-term conditions.',
    precautions: ['Rest at home and drink fluids', 'Paracetamol for fever and aches', 'Stay away from others until the fever has gone', 'Ask a doctor about antiviral treatment, which works best in the first two days'],
    seek: 'See a doctor promptly if you are over 60, have a long-term condition, or have breathing trouble or chest pain.',
    p: { fever: .9, high_fever: .5, chills: .7, body_ache: .85, fatigue: .85, headache: .7, cough: .75, sore_throat: .4, runny_nose: .4, congestion: .3, loss_of_appetite: .4, sweating: .3 },
  },
  {
    id: 'malaria', name: 'Malaria', urgency: 'high',
    description: 'A mosquito-borne parasite infection that causes cycles of high fever with shaking chills and sweating. It needs a blood test and prompt treatment.',
    precautions: ['Get a blood test (rapid test or smear) as soon as possible', 'Sleep under a mosquito net and use repellent', 'Drink fluids and take paracetamol for fever only', 'Do not take antimalarial medicines without a prescription'],
    seek: 'Get tested within 24 hours of a fever if you live in or have travelled to a malaria area. Confusion, repeated vomiting or dark urine need emergency care.',
    p: { high_fever: .85, fever: .9, chills: .9, sweating: .8, headache: .6, nausea: .5, vomiting: .4, body_ache: .5, fatigue: .6, joint_pain: .2, diarrhoea: .15, abdominal_pain: .15 },
  },
  {
    id: 'dengue', name: 'Dengue Fever', urgency: 'high',
    description: 'A mosquito-borne viral fever with severe aches, pain behind the eyes and sometimes a rash. Some people develop dangerous bleeding or low platelets in the second week.',
    precautions: ['Rest and drink plenty of oral fluids', 'Use paracetamol only; avoid aspirin and ibuprofen', 'Get a blood test (NS1 or platelet count) from a doctor', 'Remove standing water and use mosquito repellent'],
    seek: 'Go to a hospital if you have bleeding gums, black stools, severe stomach pain, repeated vomiting or extreme weakness.',
    p: { high_fever: .9, fever: .9, headache: .7, pain_behind_eyes: .7, joint_pain: .75, body_ache: .7, rash: .45, nausea: .5, vomiting: .35, fatigue: .6, loss_of_appetite: .4, abdominal_pain: .2 },
  },
  {
    id: 'typhoid', name: 'Typhoid Fever', urgency: 'high',
    description: 'A bacterial infection spread by contaminated food and water. Fever rises step by step over several days, often with stomach pain and constipation or diarrhoea.',
    precautions: ['See a doctor for a blood test and antibiotics', 'Drink only boiled or bottled water', 'Eat freshly cooked food and wash hands before meals', 'Rest and keep up fluids and nutrition'],
    seek: 'See a doctor within a day or two. Severe stomach pain, confusion or blood in stools need emergency care.',
    p: { fever: .9, high_fever: .5, abdominal_pain: .6, headache: .6, fatigue: .6, loss_of_appetite: .6, constipation: .35, diarrhoea: .35, nausea: .35, body_ache: .3, rash: .15, cough: .2, weight_loss: .15 },
  },
  {
    id: 'migraine', name: 'Migraine', urgency: 'low',
    description: 'A recurring, often one-sided throbbing headache, commonly with nausea and sensitivity to light and sound.',
    precautions: ['Rest in a quiet, dark room', 'Drink water and apply a cool cloth to the forehead', 'Take a simple painkiller early in the attack', 'Keep a diary of triggers such as sleep loss, skipped meals or stress'],
    seek: 'See a doctor for a sudden, worst-ever headache, a headache with stiff neck or fever, or weakness, confusion or trouble speaking.',
    p: { headache: .98, light_sensitivity: .75, nausea: .6, vomiting: .3, dizziness: .35, blurred_vision: .3, fatigue: .2 },
  },
  {
    id: 'gastro', name: 'Gastroenteritis', urgency: 'moderate',
    description: 'An infection of the stomach and bowel, often from food or water, causing diarrhoea, vomiting and cramps. Dehydration is the main risk.',
    precautions: ['Sip oral rehydration solution (ORS) often', 'Eat small, bland meals once vomiting settles', 'Wash hands with soap after the toilet and before eating', 'Avoid anti-diarrhoea medicines unless a doctor advises them'],
    seek: 'See a doctor if you cannot keep fluids down, see blood in stools, have a high fever, or symptoms last more than three days. Infants and older adults need care sooner.',
    p: { diarrhoea: .9, vomiting: .75, nausea: .8, abdominal_pain: .75, fever: .4, fatigue: .4, loss_of_appetite: .5, headache: .15, bloating: .2, body_ache: .2 },
  },
  {
    id: 'pneumonia', name: 'Pneumonia', urgency: 'high',
    description: 'An infection of the lungs that can cause cough with phlegm, fever and breathlessness. It needs medical assessment and sometimes antibiotics.',
    precautions: ['See a doctor for a chest examination or X-ray', 'Rest and drink plenty of fluids', 'Take medicines exactly as prescribed', 'Do not smoke and avoid smoky air'],
    seek: 'Get care today. Go to an emergency department for fast breathing, blue lips, chest pain or confusion.',
    p: { cough: .9, phlegm: .7, fever: .8, high_fever: .4, chills: .5, shortness_of_breath: .7, chest_pain: .5, fatigue: .6, loss_of_appetite: .3, sweating: .3 },
  },
  {
    id: 'asthma', name: 'Asthma', urgency: 'moderate',
    description: 'A long-term condition where the airways narrow and swell, causing wheezing, cough and breathlessness, often worse at night or with triggers.',
    precautions: ['Use your reliever inhaler as prescribed', 'Move away from triggers such as smoke, dust or cold air', 'Sit upright and breathe slowly and calmly', 'Ask a doctor about a written asthma action plan'],
    seek: 'Call emergency services if you cannot speak a full sentence, your reliever is not helping, or your lips turn blue.',
    p: { wheezing: .9, shortness_of_breath: .9, cough: .7, chest_pain: .4, fatigue: .2 },
  },
  {
    id: 'uti', name: 'Urinary Tract Infection', urgency: 'moderate',
    description: 'A bacterial infection of the bladder or urinary tract that causes burning and frequent urination. It usually needs antibiotics.',
    precautions: ['Drink plenty of water', 'See a doctor for a urine test and treatment', 'Do not hold urine for long periods', 'Use a heat pack for lower-belly discomfort'],
    seek: 'See a doctor within a day or two. Fever, back or side pain or vomiting can mean the infection has reached the kidneys.',
    p: { burning_urination: .9, frequent_urination: .85, abdominal_pain: .4, fever: .25, dark_urine: .2, nausea: .15, fatigue: .2 },
  },
  {
    id: 'diabetes', name: 'Type 2 Diabetes', urgency: 'moderate',
    description: 'A long-term condition in which blood sugar runs too high. Early signs include thirst, frequent urination and tiredness, but a blood test is needed to confirm it.',
    precautions: ['Book a fasting blood sugar or HbA1c test', 'Cut back on sugary drinks and refined carbohydrates', 'Walk or exercise for about 30 minutes most days', 'Check your feet and vision regularly if you are diagnosed'],
    seek: 'See a doctor within a week for testing. Vomiting, deep fast breathing or drowsiness with high thirst need emergency care.',
    p: { increased_thirst: .85, frequent_urination: .85, fatigue: .6, blurred_vision: .5, weight_loss: .4, itching: .25, dizziness: .15 },
  },
  {
    id: 'hepatitis', name: 'Hepatitis A', urgency: 'high',
    description: 'A viral liver infection spread through contaminated food or water. It causes yellow skin or eyes, dark urine, nausea and deep tiredness.',
    precautions: ['See a doctor for liver blood tests', 'Rest and eat light, low-fat meals', 'Avoid alcohol and medicines that strain the liver', 'Wash hands carefully and use separate utensils at home'],
    seek: 'See a doctor within a day or two. Confusion, bleeding or constant vomiting need emergency care.',
    p: { yellow_skin: .8, dark_urine: .75, fatigue: .7, nausea: .6, loss_of_appetite: .7, abdominal_pain: .55, fever: .45, vomiting: .4, itching: .3, diarrhoea: .25 },
  },
  {
    id: 'covid', name: 'COVID-19', urgency: 'moderate',
    description: 'A respiratory viral illness that can look like a cold or flu. Loss of smell or taste is a distinctive sign.',
    precautions: ['Take a COVID-19 test and stay home until you know the result', 'Wear a mask around other people', 'Rest, drink fluids and use paracetamol for fever', 'Monitor your breathing and oxygen level if you have a pulse oximeter'],
    seek: 'Get care if breathing becomes difficult, your oxygen level drops below 94%, or you are over 60 or have a long-term condition.',
    p: { fever: .7, cough: .7, fatigue: .6, loss_of_smell: .5, sore_throat: .4, headache: .45, body_ache: .5, shortness_of_breath: .3, congestion: .3, diarrhoea: .15, chills: .3 },
  },
  {
    id: 'chickenpox', name: 'Chickenpox', urgency: 'moderate',
    description: 'A highly contagious viral illness with an itchy rash of fluid-filled blisters that crust over, usually with mild fever.',
    precautions: ['Stay home until all blisters have crusted over', 'Keep nails short and avoid scratching', 'Calamine lotion or cool baths can ease itching', 'Use paracetamol for fever; avoid aspirin'],
    seek: 'See a doctor if you are an adult, pregnant, have a weak immune system, or the rash becomes red, swollen and sore.',
    p: { rash: .9, blisters: .85, itching: .85, fever: .6, fatigue: .4, headache: .3, loss_of_appetite: .3 },
  },
  {
    id: 'tb', name: 'Tuberculosis', urgency: 'high',
    description: 'A bacterial infection that mainly affects the lungs. A cough lasting weeks, with night sweats and weight loss, is the classic pattern.',
    precautions: ['See a doctor for a sputum test and chest X-ray', 'Cover your mouth when coughing and keep rooms ventilated', 'If treated, finish the whole course of medicines', 'Eat a nutritious diet and avoid smoking'],
    seek: 'See a doctor this week. Coughing blood or severe breathlessness needs emergency care.',
    p: { cough: .9, phlegm: .6, night_sweats: .65, weight_loss: .6, fever: .5, fatigue: .6, chest_pain: .35, loss_of_appetite: .5, shortness_of_breath: .25 },
  },
  {
    id: 'gerd', name: 'Acid Reflux (GERD)', urgency: 'low',
    description: 'Stomach acid flows back into the food pipe, causing a burning feeling behind the breastbone, often after meals or when lying down.',
    precautions: ['Eat smaller meals and avoid lying down for 2–3 hours after eating', 'Cut back on spicy, fried and fatty foods, caffeine and alcohol', 'Raise the head of your bed', 'Ask a pharmacist about antacids'],
    seek: 'Chest pain can also come from the heart. Get urgent care if it spreads to the arm or jaw, or comes with sweating or breathlessness.',
    p: { heartburn: .9, chest_pain: .4, bloating: .4, nausea: .3, cough: .2, sore_throat: .2, abdominal_pain: .3 },
  },
  {
    id: 'conjunctivitis', name: 'Conjunctivitis (Pink Eye)', urgency: 'low',
    description: 'Inflammation of the thin layer over the eye and eyelid, from infection or allergy. It causes redness, watering and grittiness.',
    precautions: ['Do not touch or rub your eyes', 'Clean discharge with a clean, damp cloth', 'Wash hands often and do not share towels', 'Stop wearing contact lenses until it clears'],
    seek: 'See a doctor if you have eye pain, reduced vision, strong light sensitivity, or no improvement after a few days.',
    p: { eye_redness: .95, watery_eyes: .7, itching: .5, light_sensitivity: .3, headache: .1, runny_nose: .1 },
  },
  {
    id: 'allergy', name: 'Allergic Rhinitis', urgency: 'low',
    description: 'An allergic reaction to dust, pollen or pets that causes sneezing, a runny or blocked nose, and itchy, watery eyes.',
    precautions: ['Avoid known triggers such as dust, pollen or pet hair', 'Rinse your nose with saline', 'Ask a pharmacist about an antihistamine', 'Wash bedding in hot water weekly'],
    seek: 'See a doctor if symptoms last for weeks, disturb your sleep, or come with wheezing or breathlessness.',
    p: { sneezing: .9, runny_nose: .85, watery_eyes: .7, itching: .6, congestion: .6, headache: .2, cough: .2, eye_redness: .3 },
  },
  {
    id: 'hypertension', name: 'High Blood Pressure', urgency: 'moderate',
    description: 'Blood pressure that stays too high. It often causes no symptoms, but headaches, dizziness and blurred vision can appear when it is very high.',
    precautions: ['Have your blood pressure measured, ideally at home over several days', 'Reduce salt and processed food', 'Exercise regularly and keep to a healthy weight', 'Do not stop prescribed medicines without advice'],
    seek: 'Get urgent care for a severe headache with chest pain, breathlessness, weakness on one side or trouble speaking.',
    p: { headache: .5, dizziness: .5, blurred_vision: .3, chest_pain: .15, shortness_of_breath: .15, fatigue: .3 },
  },
];

// Region and season data for location-aware warnings.
const REGION_KEYWORDS = {
  east: ['kolkata', 'calcutta', 'howrah', 'west bengal', 'bengal', 'siliguri', 'durgapur', 'asansol', 'bhubaneswar', 'odisha', 'orissa', 'cuttack', 'patna', 'bihar', 'ranchi', 'jharkhand', 'guwahati', 'assam', 'agartala', 'tripura', 'shillong', 'imphal', 'darjeeling'],
  north: ['delhi', 'new delhi', 'noida', 'gurgaon', 'gurugram', 'faridabad', 'ghaziabad', 'lucknow', 'kanpur', 'varanasi', 'agra', 'jaipur', 'jodhpur', 'chandigarh', 'punjab', 'amritsar', 'ludhiana', 'haryana', 'uttar pradesh', 'uttarakhand', 'dehradun', 'rajasthan', 'himachal', 'shimla', 'srinagar', 'jammu', 'kashmir'],
  south: ['chennai', 'madras', 'bengaluru', 'bangalore', 'hyderabad', 'kochi', 'cochin', 'thiruvananthapuram', 'trivandrum', 'kozhikode', 'kerala', 'tamil nadu', 'karnataka', 'telangana', 'andhra', 'visakhapatnam', 'vizag', 'mysuru', 'mysore', 'coimbatore', 'madurai', 'puducherry'],
  west: ['mumbai', 'bombay', 'pune', 'nagpur', 'nashik', 'ahmedabad', 'surat', 'vadodara', 'gujarat', 'maharashtra', 'goa', 'panaji', 'indore', 'bhopal', 'madhya pradesh', 'raipur'],
};

const REGION_LABEL = { east: 'eastern India', north: 'northern India', south: 'southern India', west: 'western India', world: 'your area' };

const SEASONS = {
  east: [
    [[12, 1, 2], 'Colder season: watch for cold and flu symptoms. Elderly people and infants are at higher risk.'],
    [[3, 4, 5], 'Hot, humid season: dehydration, heat exhaustion and food- or water-borne illness such as typhoid and gastroenteritis are common. Drink safe water.'],
    [[6, 7, 8, 9], 'Monsoon season: mosquito-borne (dengue, malaria) and water-borne illness rise. Avoid standing water and use repellent.'],
    [[10, 11], 'Post-monsoon season: dengue and viral fevers peak. Keep surroundings free of standing water.'],
  ],
  north: [
    [[12, 1, 2], 'Cold season with heavy smog: coughs, flu and breathing problems increase. Elderly people, infants and people with asthma are at higher risk.'],
    [[3], 'Season change: allergies, colds and viral fevers are common.'],
    [[4, 5, 6], 'Extreme heat: heat stroke, dehydration and food poisoning are common. Drink water often and avoid midday sun.'],
    [[7, 8, 9], 'Monsoon season: dengue, malaria and stomach infections rise. Avoid standing water.'],
    [[10, 11], 'Post-monsoon season with poor air quality: dengue and breathing problems are common.'],
  ],
  south: [
    [[12, 1, 2], 'Mild season: viral fevers and allergies are common, and cooler mornings can set off coughs and colds.'],
    [[3, 4, 5], 'Hot season: heat exhaustion, dehydration and food-borne illness are common.'],
    [[6, 7, 8, 9], 'Southwest monsoon: dengue, chikungunya and water-borne illness rise, especially on the west coast. Avoid standing water.'],
    [[10, 11], 'Northeast monsoon: dengue and leptospirosis can rise after heavy rain. Avoid walking through floodwater.'],
  ],
  west: [
    [[12, 1, 2], 'Mild, drier season: colds and flu are common, and air quality can dip in cities.'],
    [[3, 4, 5], 'Hot season: heat exhaustion, dehydration and food poisoning are common.'],
    [[6, 7, 8, 9], 'Monsoon season: dengue, malaria, leptospirosis and gastroenteritis rise. Avoid floodwater and use repellent.'],
    [[10, 11], 'Post-monsoon season: dengue and viral fevers peak.'],
  ],
  world: [
    [[12, 1, 2], 'Winter in much of the northern hemisphere: colds, flu and other respiratory infections are common. Elderly people and infants are at higher risk.'],
    [[3, 4, 5], 'Spring: allergies and seasonal colds are common.'],
    [[6, 7, 8], 'Summer: dehydration, heat illness and food-borne infections are more common.'],
    [[9, 10, 11], 'Autumn: respiratory infections and flu start to rise again.'],
  ],
};

export function regionAlert(location, age, month) {
  const loc = (location || '').toLowerCase();
  let region = 'world';
  for (const [r, words] of Object.entries(REGION_KEYWORDS)) {
    if (words.some((w) => loc.includes(w))) { region = r; break; }
  }
  const season = SEASONS[region].find(([months]) => months.includes(month));
  const parts = [season ? season[1] : 'No seasonal alert is available for this month.'];
  if (age != null && (age >= 60 || age <= 5)) {
    parts.push(age >= 60 ? 'At your age, infections can become serious faster, so seek care earlier.' : 'In young children, infections can become serious faster, so seek care earlier.');
  }
  return {
    region,
    regionLabel: REGION_LABEL[region],
    recognised: region !== 'world',
    text: parts.join(' '),
  };
}

// Combinations that warrant urgent care whatever the models say.
export const RED_FLAGS = [
  { test: (s) => s.has('chest_pain') && (s.has('shortness_of_breath') || s.has('sweating') || s.has('dizziness')), text: 'Chest pain together with breathlessness, sweating or dizziness can signal a heart or lung emergency.' },
  { test: (s) => s.has('shortness_of_breath') && (s.has('high_fever') || s.has('wheezing') || s.has('chest_pain')), text: 'Trouble breathing together with fever, wheezing or chest pain needs prompt medical assessment.' },
  { test: (s) => s.has('yellow_skin') && s.has('vomiting'), text: 'Yellow skin or eyes with vomiting can point to a liver problem that needs same-day care.' },
  { test: (s) => s.has('high_fever') && s.has('rash'), text: 'High fever with a rash needs a doctor to look at it the same day.' },
  { test: (s) => s.has('headache') && s.has('blurred_vision') && s.has('dizziness'), text: 'Severe headache with dizziness and vision changes should be checked urgently.' },
];
