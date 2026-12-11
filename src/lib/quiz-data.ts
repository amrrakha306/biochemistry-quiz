// Quiz data — each case is its own quiz part (33 parts)
// Source language: English (questions/answers/explanations kept as-is)

export interface Question {
  id: string;
  question: string;
  questionAr: string;
  type: 'multiple-choice' | 'true-false' | 'image' | 'fill-blank' | 'matching';
  options: string[];
  optionsAr: string[];
  correctAnswer: number;
  explanation: string;
  explanationAr: string;
  image?: string;
  matchingItems?: {
    left: string[];
    right: string[];
    correctMatches: number[];
  };
}

// Case titles (part titles)
export const caseTitles: string[] = [
  'Student with weight loss',
  'Obese woman with thirst',
  'Fainting at work (Mahmoud)',
  'Pregnancy screening (OGTT)',
  'Before the bench: the clinical biochemistry laboratory',
  'Yellow eyes after fever',
  'Pain after fatty food',
  'Jaundice after fava beans',
  'Jaundiced newborn',
  'Edema and long PT',
  'Enlarged fatty liver',
  'Reading a liver panel',
  'Plasma proteins and the bilirubin journey',
  'Edema with heavy proteinuria',
  'Low urine after accident',
  'Renal patient in coma',
  'Painful big toe',
  'Severe loin pain',
  'Urine analysis findings',
  'The urine report',
  'Blood tests of renal function and tumor markers',
  'Cramps after milk (Hamed)',
  'Doll-like face infant',
  'Child failing to walk and talk',
  'White hair and skin',
  'High ammonia newborn',
  'A metabolic emergency',
  'Heat intolerance',
  'Puffy face and dry skin',
  'Infant with short stature',
  'Moon face on steroids',
  'Dark skin and weakness',
  'The gland map',
];

// Case 1: Student with weight loss (8 questions)
export const quizPart1: Question[] = [
  {
    id: 'q1',
    image: '/biochemistry-quiz/questions/case1.jpg',
    question: 'What is your provisional diagnosis? ________',
    questionAr: 'What is your provisional diagnosis? ________',
    type: 'fill-blank',
    options: ['Type 1 DM'],
    optionsAr: ['Type 1 DM'],
    correctAnswer: 0,
    explanation: 'The young age, weight loss and the classic symptoms point to insulin-dependent DM, caused by autoimmune destruction of the pancreatic beta cells. Insulin level is low or absent; autoantibodies are formed against the pancreas; it occurs at a young age and the patient is usually thin.',
    explanationAr: 'The young age, weight loss and the classic symptoms point to insulin-dependent DM, caused by autoimmune destruction of the pancreatic beta cells. Insulin level is low or absent; autoantibodies are formed against the pancreas; it occurs at a young age and the patient is usually thin.'
  },
  {
    id: 'q2',
    image: '/biochemistry-quiz/questions/case1.jpg',
    question: 'Suggest the suitable biochemical tests to perform: ________',
    questionAr: 'Suggest the suitable biochemical tests to perform: ________',
    type: 'fill-blank',
    options: ['Fasting blood glucose, 2h blood glucose during OGTT, HbA1c'],
    optionsAr: ['Fasting blood glucose, 2h blood glucose during OGTT, HbA1c'],
    correctAnswer: 0,
    explanation: 'These are the initial tests listed in the lecture case report.',
    explanationAr: 'These are the initial tests listed in the lecture case report.'
  },
  {
    id: 'q3',
    image: '/biochemistry-quiz/questions/case1.jpg',
    question: 'Enumerate the manifestations of diabetes mellitus: ________',
    questionAr: 'Enumerate the manifestations of diabetes mellitus: ________',
    type: 'fill-blank',
    options: ['Polyuria, polydipsia, polyphagia'],
    optionsAr: ['Polyuria, polydipsia, polyphagia'],
    correctAnswer: 0,
    explanation: 'Increased urination, increased thirst and increased appetite.',
    explanationAr: 'Increased urination, increased thirst and increased appetite.'
  },
  {
    id: 'q4',
    image: '/biochemistry-quiz/questions/case1.jpg',
    question: 'All of the following regarding type 1 DM are true EXCEPT:',
    questionAr: 'All of the following regarding type 1 DM are true EXCEPT:',
    type: 'multiple-choice',
    options: ['Autoantibodies are formed against the pancreas', 'It occurs at young age', 'It is treated by oral hypoglycemic drugs', 'Insulin level is low or absent'],
    optionsAr: ['Autoantibodies are formed against the pancreas', 'It occurs at young age', 'It is treated by oral hypoglycemic drugs', 'Insulin level is low or absent'],
    correctAnswer: 2,
    explanation: 'Type 1 DM is treated by insulin injections; oral hypoglycemic drugs are used for type 2 DM.',
    explanationAr: 'Type 1 DM is treated by insulin injections; oral hypoglycemic drugs are used for type 2 DM.'
  },
  {
    id: 'q5',
    image: '/biochemistry-quiz/questions/case1.jpg',
    question: 'The normal fasting blood glucose level is:',
    questionAr: 'The normal fasting blood glucose level is:',
    type: 'multiple-choice',
    options: ['Less than 50 mg/dl', '140-200 mg/dl', 'More than 200 mg/dl', '70-110 mg/dl'],
    optionsAr: ['Less than 50 mg/dl', '140-200 mg/dl', 'More than 200 mg/dl', '70-110 mg/dl'],
    correctAnswer: 3,
    explanation: 'Normal fasting glucose (after 8-12 hours) is 70-110 mg/dl. Levels above are hyperglycemia, below are hypoglycemia.',
    explanationAr: 'Normal fasting glucose (after 8-12 hours) is 70-110 mg/dl. Levels above are hyperglycemia, below are hypoglycemia.'
  },
  {
    id: 'q6',
    image: '/biochemistry-quiz/questions/case1.jpg',
    question: 'The only hypoglycemic hormone is:',
    questionAr: 'The only hypoglycemic hormone is:',
    type: 'multiple-choice',
    options: ['Glucagon', 'Insulin', 'Growth hormone', 'Cortisol'],
    optionsAr: ['Glucagon', 'Insulin', 'Growth hormone', 'Cortisol'],
    correctAnswer: 1,
    explanation: 'Insulin is the only hormone that lowers blood glucose.',
    explanationAr: 'Insulin is the only hormone that lowers blood glucose.'
  },
  {
    id: 'q7',
    image: '/biochemistry-quiz/questions/case1.jpg',
    question: 'List hormones which increase blood glucose level: ________',
    questionAr: 'List hormones which increase blood glucose level: ________',
    type: 'fill-blank',
    options: ['Glucagon, adrenaline, cortisol, growth hormone, thyroid hormone'],
    optionsAr: ['Glucagon, adrenaline, cortisol, growth hormone, thyroid hormone'],
    correctAnswer: 0,
    explanation: 'These are the anti-insulin (hyperglycemic) hormones of the lecture.',
    explanationAr: 'These are the anti-insulin (hyperglycemic) hormones of the lecture.'
  },
  {
    id: 'q8',
    image: '/biochemistry-quiz/questions/case1.jpg',
    question: 'The fasting blood glucose of a diabetic person is:',
    questionAr: 'The fasting blood glucose of a diabetic person is:',
    type: 'multiple-choice',
    options: ['More than 126 mg/dl', '70-110 mg/dl', 'Less than 70 mg/dl', '110-126 mg/dl'],
    optionsAr: ['More than 126 mg/dl', '70-110 mg/dl', 'Less than 70 mg/dl', '110-126 mg/dl'],
    correctAnswer: 0,
    explanation: 'FBG of 126 mg/dl or more (after 8-12 hours) is a diagnostic criterion of DM.',
    explanationAr: 'FBG of 126 mg/dl or more (after 8-12 hours) is a diagnostic criterion of DM.'
  },
];

// Case 2: Obese woman with thirst (7 questions)
export const quizPart2: Question[] = [
  {
    id: 'q9',
    image: '/biochemistry-quiz/questions/case2.jpg',
    question: 'What is your professional diagnosis? ________',
    questionAr: 'What is your professional diagnosis? ________',
    type: 'fill-blank',
    options: ['Type 2 DM'],
    optionsAr: ['Type 2 DM'],
    correctAnswer: 0,
    explanation: 'The older, obese patient: insulin resistance or defective insulin secretion (non-insulin-dependent DM).',
    explanationAr: 'The older, obese patient: insulin resistance or defective insulin secretion (non-insulin-dependent DM).'
  },
  {
    id: 'q10',
    image: '/biochemistry-quiz/questions/case2.jpg',
    question: 'What is your advice to the patient? ________',
    questionAr: 'What is your advice to the patient? ________',
    type: 'fill-blank',
    options: ['Oral hypoglycemic drugs'],
    optionsAr: ['Oral hypoglycemic drugs'],
    correctAnswer: 0,
    explanation: 'Type 2 DM is treated with oral hypoglycemic drugs, with follow-up of blood glucose control by HbA1c over the last 2-3 months.',
    explanationAr: 'Type 2 DM is treated with oral hypoglycemic drugs, with follow-up of blood glucose control by HbA1c over the last 2-3 months.'
  },
  {
    id: 'q11',
    image: '/biochemistry-quiz/questions/case2.jpg',
    question: 'The insulin level in type 2 DM may be:',
    questionAr: 'The insulin level in type 2 DM may be:',
    type: 'multiple-choice',
    options: ['Always increased', 'Always decreased', 'Normal, decreased or increased', 'Always absent'],
    optionsAr: ['Always increased', 'Always decreased', 'Normal, decreased or increased', 'Always absent'],
    correctAnswer: 2,
    explanation: 'The main problem is insulin resistance: muscle, fat and liver cells do not respond well to insulin.',
    explanationAr: 'The main problem is insulin resistance: muscle, fat and liver cells do not respond well to insulin.'
  },
  {
    id: 'q12',
    image: '/biochemistry-quiz/questions/case2.jpg',
    question: 'The renal threshold for glucose is:',
    questionAr: 'The renal threshold for glucose is:',
    type: 'multiple-choice',
    options: ['170 mg/dl', '180 mg/dl', '150 mg/dl', '200 mg/dl'],
    optionsAr: ['170 mg/dl', '180 mg/dl', '150 mg/dl', '200 mg/dl'],
    correctAnswer: 1,
    explanation: 'Renal tubules reabsorb glucose from the glomerular filtrate up to 180 mg/dl; above that glucosuria appears.',
    explanationAr: 'Renal tubules reabsorb glucose from the glomerular filtrate up to 180 mg/dl; above that glucosuria appears.'
  },
  {
    id: 'q13',
    image: '/biochemistry-quiz/questions/case2.jpg',
    question: 'Which of the following is an acute complication of DM?',
    questionAr: 'Which of the following is an acute complication of DM?',
    type: 'multiple-choice',
    options: ['Hypoglycemic coma', 'Diabetic nephropathy', 'Diabetic retinopathy', 'Cataract'],
    optionsAr: ['Hypoglycemic coma', 'Diabetic nephropathy', 'Diabetic retinopathy', 'Cataract'],
    correctAnswer: 0,
    explanation: 'The two acute complications are hypoglycemic coma and DKA coma; nephropathy, retinopathy and cataract are chronic.',
    explanationAr: 'The two acute complications are hypoglycemic coma and DKA coma; nephropathy, retinopathy and cataract are chronic.'
  },
  {
    id: 'q14',
    image: '/biochemistry-quiz/questions/case2.jpg',
    question: 'Enumerate chronic complications of DM: ________',
    questionAr: 'Enumerate chronic complications of DM: ________',
    type: 'fill-blank',
    options: ['Diabetic retinopathy and cataract, diabetic nephropathy, diabetic neuropathy'],
    optionsAr: ['Diabetic retinopathy and cataract, diabetic nephropathy, diabetic neuropathy'],
    correctAnswer: 0,
    explanation: 'These are the long-term complications listed in the lecture.',
    explanationAr: 'These are the long-term complications listed in the lecture.'
  },
  {
    id: 'q15',
    image: '/biochemistry-quiz/questions/case2.jpg',
    question: 'Type 2 DM is mainly caused by: ________',
    questionAr: 'Type 2 DM is mainly caused by: ________',
    type: 'fill-blank',
    options: ['Insulin resistance'],
    optionsAr: ['Insulin resistance'],
    correctAnswer: 0,
    explanation: 'Muscle, fat and liver cells cannot easily take up glucose from the blood.',
    explanationAr: 'Muscle, fat and liver cells cannot easily take up glucose from the blood.'
  },
];

// Case 3: Fainting at work (Mahmoud) (7 questions)
export const quizPart3: Question[] = [
  {
    id: 'q16',
    image: '/biochemistry-quiz/questions/case3.jpg',
    question: 'What type of coma did Mahmoud have? ________',
    questionAr: 'What type of coma did Mahmoud have? ________',
    type: 'fill-blank',
    options: ['Hypoglycemic coma'],
    optionsAr: ['Hypoglycemic coma'],
    correctAnswer: 0,
    explanation: 'He took insulin without eating, so blood glucose fell below normal.',
    explanationAr: 'He took insulin without eating, so blood glucose fell below normal.'
  },
  {
    id: 'q17',
    image: '/biochemistry-quiz/questions/case3.jpg',
    question: 'Enumerate types of diabetic coma: ________',
    questionAr: 'Enumerate types of diabetic coma: ________',
    type: 'fill-blank',
    options: ['DKA coma, hypoglycemic coma'],
    optionsAr: ['DKA coma, hypoglycemic coma'],
    correctAnswer: 0,
    explanation: 'These are the two acute diabetic comas (the acute complications of DM).',
    explanationAr: 'These are the two acute diabetic comas (the acute complications of DM).'
  },
  {
    id: 'q18',
    image: '/biochemistry-quiz/questions/case3.jpg',
    question: 'Mention symptoms of hypoglycemia: ________',
    questionAr: 'Mention symptoms of hypoglycemia: ________',
    type: 'fill-blank',
    options: ['Sweating, shaking (tremors), dizziness, palpitations, hunger, anxiety, fast heartbeat, impaired vision, fatigue, headache, irritability'],
    optionsAr: ['Sweating, shaking (tremors), dizziness, palpitations, hunger, anxiety, fast heartbeat, impaired vision, fatigue, headache, irritability'],
    correctAnswer: 0,
    explanation: 'Sweating, shaking (tremors), dizziness, palpitations, hunger, anxiety, fast heartbeat, impaired vision, fatigue, headache, irritability',
    explanationAr: 'Sweating, shaking (tremors), dizziness, palpitations, hunger, anxiety, fast heartbeat, impaired vision, fatigue, headache, irritability'
  },
  {
    id: 'q19',
    image: '/biochemistry-quiz/questions/case3.jpg',
    question: 'Which of the following tests is used to monitor blood glucose control over the last 2-3 months?',
    questionAr: 'Which of the following tests is used to monitor blood glucose control over the last 2-3 months?',
    type: 'multiple-choice',
    options: ['Fasting blood glucose', '2-hour post-prandial glucose', 'Fructosamine', 'Hemoglobin A1c'],
    optionsAr: ['Fasting blood glucose', '2-hour post-prandial glucose', 'Fructosamine', 'Hemoglobin A1c'],
    correctAnswer: 3,
    explanation: 'Glucose binds hemoglobin non-enzymatically; RBCs live 90-120 days, so HbA1c reflects the average glucose of the last 2-3 months. Option set now matches the official sheet.',
    explanationAr: 'Glucose binds hemoglobin non-enzymatically; RBCs live 90-120 days, so HbA1c reflects the average glucose of the last 2-3 months. Option set now matches the official sheet.'
  },
  {
    id: 'q20',
    image: '/biochemistry-quiz/questions/case3.jpg',
    question: 'Insulin hormone controls metabolism of:',
    questionAr: 'Insulin hormone controls metabolism of:',
    type: 'multiple-choice',
    options: ['Protein', 'Carbohydrates', 'Lipids', 'All of the above'],
    optionsAr: ['Protein', 'Carbohydrates', 'Lipids', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Insulin regulates the metabolism of carbohydrates, lipids and proteins.',
    explanationAr: 'Insulin regulates the metabolism of carbohydrates, lipids and proteins.'
  },
  {
    id: 'q21',
    image: '/biochemistry-quiz/questions/case3.jpg',
    question: 'Fasting hypoglycemia occurs in response to fasting for:',
    questionAr: 'Fasting hypoglycemia occurs in response to fasting for:',
    type: 'multiple-choice',
    options: ['5-6 hours', '12-16 hours', '3-4 hours', '1-2 hours'],
    optionsAr: ['5-6 hours', '12-16 hours', '3-4 hours', '1-2 hours'],
    correctAnswer: 1,
    explanation: 'Reactive hypoglycemia occurs in response to other stimuli.',
    explanationAr: 'Reactive hypoglycemia occurs in response to other stimuli.'
  },
  {
    id: 'q22',
    image: '/biochemistry-quiz/questions/case3.jpg',
    question: 'A plasma glucose of 30 means hypoglycemia if the unit is:',
    questionAr: 'A plasma glucose of 30 means hypoglycemia if the unit is:',
    type: 'multiple-choice',
    options: ['mmol/L', 'g/L', 'mg/dl', 'mol/L'],
    optionsAr: ['mmol/L', 'g/L', 'mg/dl', 'mol/L'],
    correctAnswer: 2,
    explanation: '30 mg/dl = 1.7 mmol/L (hypoglycemic coma); but 30 mmol/L = 540 mg/dl (hyperglycemic coma). Wrong assumptions about units can be rapidly fatal.',
    explanationAr: '30 mg/dl = 1.7 mmol/L (hypoglycemic coma); but 30 mmol/L = 540 mg/dl (hyperglycemic coma). Wrong assumptions about units can be rapidly fatal.'
  },
];

// Case 4: Pregnancy screening (OGTT) (9 questions)
export const quizPart4: Question[] = [
  {
    id: 'q23',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'The ability of the body to utilize a given load of glucose is called: ________',
    questionAr: 'The ability of the body to utilize a given load of glucose is called: ________',
    type: 'fill-blank',
    options: ['Glucose tolerance'],
    optionsAr: ['Glucose tolerance'],
    correctAnswer: 0,
    explanation: 'It is the definition given in the lecture.',
    explanationAr: 'It is the definition given in the lecture.'
  },
  {
    id: 'q24',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'How many hours of fasting are needed before OGTT? ________',
    questionAr: 'How many hours of fasting are needed before OGTT? ________',
    type: 'fill-blank',
    options: ['8 hours'],
    optionsAr: ['8 hours'],
    correctAnswer: 0,
    explanation: 'A zero-time blood and urine sample is taken after 8 hours fasting, then the patient drinks a measured dose of glucose; blood and urine samples are collected every 30 minutes over 2.5 hours and graphed against time.',
    explanationAr: 'A zero-time blood and urine sample is taken after 8 hours fasting, then the patient drinks a measured dose of glucose; blood and urine samples are collected every 30 minutes over 2.5 hours and graphed against time.'
  },
  {
    id: 'q25',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'In a normal curve, blood glucose reaches its peak at about:',
    questionAr: 'In a normal curve, blood glucose reaches its peak at about:',
    type: 'multiple-choice',
    options: ['Zero time', 'Three hours', 'Two and a half hours', 'One hour'],
    optionsAr: ['Zero time', 'Three hours', 'Two and a half hours', 'One hour'],
    correctAnswer: 3,
    explanation: 'At about one hour the rate of glucose absorption exceeds its rate of utilization; after one hour the level begins to fall as tissues take up and utilize glucose.',
    explanationAr: 'At about one hour the rate of glucose absorption exceeds its rate of utilization; after one hour the level begins to fall as tissues take up and utilize glucose.'
  },
  {
    id: 'q26',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'A 2h blood glucose during OGTT diagnostic of DM is:',
    questionAr: 'A 2h blood glucose during OGTT diagnostic of DM is:',
    type: 'multiple-choice',
    options: ['More than 140 mg/dl', 'More than 200 mg/dl', 'More than 110 mg/dl', 'More than 126 mg/dl'],
    optionsAr: ['More than 140 mg/dl', 'More than 200 mg/dl', 'More than 110 mg/dl', 'More than 126 mg/dl'],
    correctAnswer: 1,
    explanation: 'This is the diagnostic cut-off of the 2-hour OGTT value.',
    explanationAr: 'This is the diagnostic cut-off of the 2-hour OGTT value.'
  },
  {
    id: 'q27',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'The stage between normal and diabetes is called: ________',
    questionAr: 'The stage between normal and diabetes is called: ________',
    type: 'fill-blank',
    options: ['Pre-diabetes (impaired glucose tolerance, IGT)'],
    optionsAr: ['Pre-diabetes (impaired glucose tolerance, IGT)'],
    correctAnswer: 0,
    explanation: 'Blood glucose levels are between normal and diabetic; people with IGT have a higher risk of developing DM.',
    explanationAr: 'Blood glucose levels are between normal and diabetic; people with IGT have a higher risk of developing DM.'
  },
  {
    id: 'q28',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'Mention the criteria for diagnosis of DM: ________',
    questionAr: 'Mention the criteria for diagnosis of DM: ________',
    type: 'fill-blank',
    options: ['HbA1c of 6.5% or more, fasting blood glucose of 126 mg/dl or more, 2h blood glucose during OGTT of 200 mg/dl or more, random blood glucose of 200 mg/dl or more (on more than one testing time)'],
    optionsAr: ['HbA1c of 6.5% or more, fasting blood glucose of 126 mg/dl or more, 2h blood glucose during OGTT of 200 mg/dl or more, random blood glucose of 200 mg/dl or more (on more than one testing time)'],
    correctAnswer: 0,
    explanation: 'If the initial result from one of these tests is abnormal, the test should be repeated on another day.',
    explanationAr: 'If the initial result from one of these tests is abnormal, the test should be repeated on another day.'
  },
  {
    id: 'q29',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'Normal 2h post-prandial blood glucose is:',
    questionAr: 'Normal 2h post-prandial blood glucose is:',
    type: 'multiple-choice',
    options: ['Up to 300 mg/dl', 'Up to 200 mg/dl', 'Up to 250 mg/dl', 'Up to 140 mg/dl'],
    optionsAr: ['Up to 300 mg/dl', 'Up to 200 mg/dl', 'Up to 250 mg/dl', 'Up to 140 mg/dl'],
    correctAnswer: 3,
    explanation: '200 mg/dl is a diagnostic value for diabetes, not a normal value. Note: one sheet page shows a mark on 200 mg/dl, but the lecture and the other sheet page both give up to 140 mg/dl, which is the correct answer.',
    explanationAr: '200 mg/dl is a diagnostic value for diabetes, not a normal value. Note: one sheet page shows a mark on 200 mg/dl, but the lecture and the other sheet page both give up to 140 mg/dl, which is the correct answer.'
  },
  {
    id: 'q30',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'Normal HbA1c range is:',
    questionAr: 'Normal HbA1c range is:',
    type: 'multiple-choice',
    options: ['2% - 3%', '7% - 8%', '4% - 5.6%', '6.5% - 7%'],
    optionsAr: ['2% - 3%', '7% - 8%', '4% - 5.6%', '6.5% - 7%'],
    correctAnswer: 2,
    explanation: '6.5% or more indicates diabetes.',
    explanationAr: '6.5% or more indicates diabetes.'
  },
  {
    id: 'q31',
    image: '/biochemistry-quiz/questions/case4.jpg',
    question: 'OGTT is a valuable diagnostic aid in:',
    questionAr: 'OGTT is a valuable diagnostic aid in:',
    type: 'multiple-choice',
    options: ['Diagnosis of diabetes mellitus', 'Screening for gestational diabetes in pregnant women', 'Both A and B', 'None of the above'],
    optionsAr: ['Diagnosis of diabetes mellitus', 'Screening for gestational diabetes in pregnant women', 'Both A and B', 'None of the above'],
    correctAnswer: 2,
    explanation: 'The two uses of the OGTT stated in the lecture.',
    explanationAr: 'The two uses of the OGTT stated in the lecture.'
  },
];

// Case 5: Before the bench: the clinical biochemistry laboratory (7 questions)
export const quizPart5: Question[] = [
  {
    id: 'q32',
    image: '/biochemistry-quiz/questions/case5.jpg',
    question: 'The results of biochemistry tests may be used in:',
    questionAr: 'The results of biochemistry tests may be used in:',
    type: 'multiple-choice',
    options: ['Screening for disease in asymptomatic individuals', 'Diagnosis to establish or exclude disease', 'Management of patients and assessing prognosis', 'All of the above, plus research and clinical trials'],
    optionsAr: ['Screening for disease in asymptomatic individuals', 'Diagnosis to establish or exclude disease', 'Management of patients and assessing prognosis', 'All of the above, plus research and clinical trials'],
    correctAnswer: 3,
    explanation: 'The lecture also lists research into the biochemical basis of disease and clinical trials (discovery) of new drugs.',
    explanationAr: 'The lecture also lists research into the biochemical basis of disease and clinical trials (discovery) of new drugs.'
  },
  {
    id: 'q33',
    image: '/biochemistry-quiz/questions/case5.jpg',
    question: 'Core (emergency) biochemical tests include:',
    questionAr: 'Core (emergency) biochemical tests include:',
    type: 'multiple-choice',
    options: ['Hormones', 'DNA analysis', 'Urea, creatinine, glucose, electrolytes and blood gases', 'Vitamins'],
    optionsAr: ['Hormones', 'DNA analysis', 'Urea, creatinine, glucose, electrolytes and blood gases', 'Vitamins'],
    correctAnswer: 2,
    explanation: 'Core tests also include plasma proteins and albumin, bilirubin and alkaline phosphatase, ALT and AST. Hormones, drugs, lipids, lipoproteins, special proteins, vitamins and DNA analysis are specialized tests.',
    explanationAr: 'Core tests also include plasma proteins and albumin, bilirubin and alkaline phosphatase, ALT and AST. Hormones, drugs, lipids, lipoproteins, special proteins, vitamins and DNA analysis are specialized tests.'
  },
  {
    id: 'q34',
    image: '/biochemistry-quiz/questions/case5.jpg',
    question: 'Among the biological fluids employed in the clinical biochemistry laboratory, the most frequently used for investigations is:',
    questionAr: 'Among the biological fluids employed in the clinical biochemistry laboratory, the most frequently used for investigations is:',
    type: 'multiple-choice',
    options: ['Saliva', 'Blood', 'Sputum', 'Feces'],
    optionsAr: ['Saliva', 'Blood', 'Sputum', 'Feces'],
    correctAnswer: 1,
    explanation: 'The fluids employed include blood, urine, saliva, sputum, feces, CSF, peritoneal, synovial and pleural fluids, and stones; blood is the most frequently used.',
    explanationAr: 'The fluids employed include blood, urine, saliva, sputum, feces, CSF, peritoneal, synovial and pleural fluids, and stones; blood is the most frequently used.'
  },
  {
    id: 'q35',
    image: '/biochemistry-quiz/questions/case5.jpg',
    question: 'Types of laboratory tests include on-off tests, biochemical profiles, dynamic function tests, screening tests and metabolic work-up tests. OGTT and liver function tests are examples of:',
    questionAr: 'Types of laboratory tests include on-off tests, biochemical profiles, dynamic function tests, screening tests and metabolic work-up tests. OGTT and liver function tests are examples of:',
    type: 'multiple-choice',
    options: ['On-off tests', 'Biochemical profiles', 'Dynamic function tests', 'Screening tests'],
    optionsAr: ['On-off tests', 'Biochemical profiles', 'Dynamic function tests', 'Screening tests'],
    correctAnswer: 2,
    explanation: 'On-off tests: urea, glucose. Biochemical profiles: lipid profile. Screening tests: alkaptonuria. Metabolic work-up: endocrinological disorders.',
    explanationAr: 'On-off tests: urea, glucose. Biochemical profiles: lipid profile. Screening tests: alkaptonuria. Metabolic work-up: endocrinological disorders.'
  },
  {
    id: 'q36',
    image: '/biochemistry-quiz/questions/case5.jpg',
    question: 'A plasma glucose of "30" in a known diabetic admitted in coma indicates:',
    questionAr: 'A plasma glucose of "30" in a known diabetic admitted in coma indicates:',
    type: 'multiple-choice',
    options: ['Always hyperglycemic coma', 'Always hypoglycemic coma', 'Hyperglycemic coma if in mmol/L, hypoglycemic coma if in mg/dl', 'Neither'],
    optionsAr: ['Always hyperglycemic coma', 'Always hypoglycemic coma', 'Hyperglycemic coma if in mmol/L, hypoglycemic coma if in mg/dl', 'Neither'],
    correctAnswer: 2,
    explanation: '30 mmol/L = 540 mg/dl (hyperglycemic); 30 mg/dl = 1.7 mmol/L (hypoglycemic). Inappropriate therapy based on an incorrect assumption about units could be rapidly fatal.',
    explanationAr: '30 mmol/L = 540 mg/dl (hyperglycemic); 30 mg/dl = 1.7 mmol/L (hypoglycemic). Inappropriate therapy based on an incorrect assumption about units could be rapidly fatal.'
  },
  {
    id: 'q37',
    image: '/biochemistry-quiz/questions/case5.jpg',
    question: 'Enumerate the factors that influence collection and storage of specimens: ________',
    questionAr: 'Enumerate the factors that influence collection and storage of specimens: ________',
    type: 'fill-blank',
    options: ['Place and time of sample collection, preservation of the sample, influence of nutrition and drugs before sampling, choice and correct use of anticoagulants, transport media, care of specimen identification, influence of temperature and freezing/thawing'],
    optionsAr: ['Place and time of sample collection, preservation of the sample, influence of nutrition and drugs before sampling, choice and correct use of anticoagulants, transport media, care of specimen identification, influence of temperature and freezing/thawing'],
    correctAnswer: 0,
    explanation: 'Place and time of sample collection, preservation of the sample, influence of nutrition and drugs before sampling, choice and correct use of anticoagulants, transport media, care of specimen identification, influence of temperature and freezing/thawing',
    explanationAr: 'Place and time of sample collection, preservation of the sample, influence of nutrition and drugs before sampling, choice and correct use of anticoagulants, transport media, care of specimen identification, influence of temperature and freezing/thawing'
  },
  {
    id: 'q38',
    image: '/biochemistry-quiz/questions/case5.jpg',
    question: 'Useful conversions between conventional and SI units for glucose:',
    questionAr: 'Useful conversions between conventional and SI units for glucose:',
    type: 'multiple-choice',
    options: ['30 mg/dl = 1.7 mmol/L', '80 mg/dl = 4.4 mmol/L', '250 mg/dl = 14.0 mmol/L', 'All of these (also 150 = 8.3, 400 = 22.2, 540 = 30.0)'],
    optionsAr: ['30 mg/dl = 1.7 mmol/L', '80 mg/dl = 4.4 mmol/L', '250 mg/dl = 14.0 mmol/L', 'All of these (also 150 = 8.3, 400 = 22.2, 540 = 30.0)'],
    correctAnswer: 3,
    explanation: 'All of these (also 150 = 8.3, 400 = 22.2, 540 = 30.0)',
    explanationAr: 'All of these (also 150 = 8.3, 400 = 22.2, 540 = 30.0)'
  },
];

// Case 6: Yellow eyes after fever (9 questions)
export const quizPart6: Question[] = [
  {
    id: 'q39',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'What is your provisional diagnosis? ________',
    questionAr: 'What is your provisional diagnosis? ________',
    type: 'fill-blank',
    options: ['Hepatic jaundice (acute viral hepatitis)'],
    optionsAr: ['Hepatic jaundice (acute viral hepatitis)'],
    correctAnswer: 0,
    explanation: 'Fever, street food and very high transaminases. Serum bilirubin is a true test of liver function.',
    explanationAr: 'Fever, street food and very high transaminases. Serum bilirubin is a true test of liver function.'
  },
  {
    id: 'q40',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'In this case serum bilirubin shows:',
    questionAr: 'In this case serum bilirubin shows:',
    type: 'multiple-choice',
    options: ['Increase of indirect only', 'Normal total bilirubin', 'Increase of both direct and indirect', 'Increase of direct only'],
    optionsAr: ['Increase of indirect only', 'Normal total bilirubin', 'Increase of both direct and indirect', 'Increase of direct only'],
    correctAnswer: 2,
    explanation: 'The hepatocyte cannot take up, conjugate and excrete bilirubin properly.',
    explanationAr: 'The hepatocyte cannot take up, conjugate and excrete bilirubin properly.'
  },
  {
    id: 'q41',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'Enumerate causes of hepatocellular (hepatic) jaundice: ________',
    questionAr: 'Enumerate causes of hepatocellular (hepatic) jaundice: ________',
    type: 'fill-blank',
    options: ['Viral hepatitis (infections), toxic chemicals such as alcohol and chloroform, certain drugs, cancer of the liver'],
    optionsAr: ['Viral hepatitis (infections), toxic chemicals such as alcohol and chloroform, certain drugs, cancer of the liver'],
    correctAnswer: 0,
    explanation: 'Viral hepatitis (infections), toxic chemicals such as alcohol and chloroform, certain drugs, cancer of the liver',
    explanationAr: 'Viral hepatitis (infections), toxic chemicals such as alcohol and chloroform, certain drugs, cancer of the liver'
  },
  {
    id: 'q42',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'ALT increases in all the following EXCEPT:',
    questionAr: 'ALT increases in all the following EXCEPT:',
    type: 'multiple-choice',
    options: ['Alcoholic liver disease', 'Hepatitis', 'Liver cirrhosis', 'Muscle disease'],
    optionsAr: ['Alcoholic liver disease', 'Hepatitis', 'Liver cirrhosis', 'Muscle disease'],
    correctAnswer: 3,
    explanation: 'ALT (SGPT) is the specific enzyme for liver disease.',
    explanationAr: 'ALT (SGPT) is the specific enzyme for liver disease.'
  },
  {
    id: 'q43',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'Which test assesses the excretory function of the liver?',
    questionAr: 'Which test assesses the excretory function of the liver?',
    type: 'multiple-choice',
    options: ['Bilirubin', 'Albumin', 'ALT', 'AST'],
    optionsAr: ['Bilirubin', 'Albumin', 'ALT', 'AST'],
    correctAnswer: 0,
    explanation: 'Albumin tests synthesis; ALT and AST indicate cell injury (integrity).',
    explanationAr: 'Albumin tests synthesis; ALT and AST indicate cell injury (integrity).'
  },
  {
    id: 'q44',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'Aminotransferases rise more than 10 times in:',
    questionAr: 'Aminotransferases rise more than 10 times in:',
    type: 'multiple-choice',
    options: ['Acute viral hepatitis', 'Chronic viral hepatitis', 'Fatty liver', 'Liver fibrosis'],
    optionsAr: ['Acute viral hepatitis', 'Chronic viral hepatitis', 'Fatty liver', 'Liver fibrosis'],
    correctAnswer: 0,
    explanation: 'Mild rises (less than 5 times) occur in fatty liver (NASH), chronic viral hepatitis and autoimmune hepatitis; very high rises (more than 50 times) in ischemic and toxic hepatitis.',
    explanationAr: 'Mild rises (less than 5 times) occur in fatty liver (NASH), chronic viral hepatitis and autoimmune hepatitis; very high rises (more than 50 times) in ischemic and toxic hepatitis.'
  },
  {
    id: 'q45',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'Give the reference ranges of ALT and AST: ________',
    questionAr: 'Give the reference ranges of ALT and AST: ________',
    type: 'fill-blank',
    options: ['ALT 10-50 U/L, AST 10-40 U/L'],
    optionsAr: ['ALT 10-50 U/L, AST 10-40 U/L'],
    correctAnswer: 0,
    explanation: 'ALT is also called SGPT and AST is called SGOT.',
    explanationAr: 'ALT is also called SGPT and AST is called SGOT.'
  },
  {
    id: 'q46',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'Which of the following is considered a normal total bilirubin level?',
    questionAr: 'Which of the following is considered a normal total bilirubin level?',
    type: 'multiple-choice',
    options: ['0.5 mg/dl', '1.5 mg/dl', '2.5 mg/dl', '3.5 mg/dl'],
    optionsAr: ['0.5 mg/dl', '1.5 mg/dl', '2.5 mg/dl', '3.5 mg/dl'],
    correctAnswer: 0,
    explanation: 'Normal plasma bilirubin is 0.2-1.2 mg/dl; 0.5 is the only value inside the normal range (question taken from the official sheet, marked answer A). Above 1.2 is hyperbilirubinemia; jaundice appears at about 2.5.',
    explanationAr: 'Normal plasma bilirubin is 0.2-1.2 mg/dl; 0.5 is the only value inside the normal range (question taken from the official sheet, marked answer A). Above 1.2 is hyperbilirubinemia; jaundice appears at about 2.5.'
  },
  {
    id: 'q47',
    image: '/biochemistry-quiz/questions/case6.jpg',
    question: 'Mild rises of aminotransferases (less than 5 times) are seen in all EXCEPT:',
    questionAr: 'Mild rises of aminotransferases (less than 5 times) are seen in all EXCEPT:',
    type: 'multiple-choice',
    options: ['Fatty liver (NASH)', 'Chronic viral hepatitis', 'Autoimmune hepatitis', 'Acute viral hepatitis'],
    optionsAr: ['Fatty liver (NASH)', 'Chronic viral hepatitis', 'Autoimmune hepatitis', 'Acute viral hepatitis'],
    correctAnswer: 3,
    explanation: 'Acute viral hepatitis gives high rises (more than 10 times).',
    explanationAr: 'Acute viral hepatitis gives high rises (more than 10 times).'
  },
];

// Case 7: Pain after fatty food (8 questions)
export const quizPart7: Question[] = [
  {
    id: 'q48',
    image: '/biochemistry-quiz/questions/case7.jpg',
    question: 'What is your professional diagnosis? ________',
    questionAr: 'What is your professional diagnosis? ________',
    type: 'fill-blank',
    options: ['Obstructive jaundice (cholestasis)'],
    optionsAr: ['Obstructive jaundice (cholestasis)'],
    correctAnswer: 0,
    explanation: 'The stone stops conjugated bilirubin from reaching the intestine; cholestasis is obstruction of biliary flow.',
    explanationAr: 'The stone stops conjugated bilirubin from reaching the intestine; cholestasis is obstruction of biliary flow.'
  },
  {
    id: 'q49',
    image: '/biochemistry-quiz/questions/case7.jpg',
    question: 'What is your advice to the patient? ________',
    questionAr: 'What is your advice to the patient? ________',
    type: 'fill-blank',
    options: ['Avoid fatty food'],
    optionsAr: ['Avoid fatty food'],
    correctAnswer: 0,
    explanation: 'Avoid fatty food because the pain worsens after fatty meals, and see a doctor for treatment of the duct stone.',
    explanationAr: 'Avoid fatty food because the pain worsens after fatty meals, and see a doctor for treatment of the duct stone.'
  },
  {
    id: 'q50',
    image: '/biochemistry-quiz/questions/case7.jpg',
    question: 'Enumerate causes of obstructive jaundice: ________',
    questionAr: 'Enumerate causes of obstructive jaundice: ________',
    type: 'fill-blank',
    options: ['Gall stones, cancer of the head of the pancreas, cancer of the bile duct, cystic fibrosis, biliary stricture'],
    optionsAr: ['Gall stones, cancer of the head of the pancreas, cancer of the bile duct, cystic fibrosis, biliary stricture'],
    correctAnswer: 0,
    explanation: 'Gall stones, cancer of the head of the pancreas, cancer of the bile duct, cystic fibrosis, biliary stricture',
    explanationAr: 'Gall stones, cancer of the head of the pancreas, cancer of the bile duct, cystic fibrosis, biliary stricture'
  },
  {
    id: 'q51',
    image: '/biochemistry-quiz/questions/case7.jpg',
    question: 'Which tests are used to diagnose biliary obstruction?',
    questionAr: 'Which tests are used to diagnose biliary obstruction?',
    type: 'multiple-choice',
    options: ['ALP, AST and albumin', 'Albumin, prothrombin time and ALT', 'Prothrombin time, ALP and ALT', 'Gamma-GT, ALP and bilirubin'],
    optionsAr: ['ALP, AST and albumin', 'Albumin, prothrombin time and ALT', 'Prothrombin time, ALP and ALT', 'Gamma-GT, ALP and bilirubin'],
    correctAnswer: 3,
    explanation: 'Also total and conjugated bilirubin; this option set comes from the liver lecture.',
    explanationAr: 'Also total and conjugated bilirubin; this option set comes from the liver lecture.'
  },
  {
    id: 'q52',
    image: '/biochemistry-quiz/questions/case7.jpg',
    question: 'All of the following regarding GGT are true EXCEPT:',
    questionAr: 'All of the following regarding GGT are true EXCEPT:',
    type: 'multiple-choice',
    options: ['It is a sensitive test for alcoholic liver disease', 'It increases in bone disease', 'It increases in obstructive jaundice', 'It is a liver function test'],
    optionsAr: ['It is a sensitive test for alcoholic liver disease', 'It increases in bone disease', 'It increases in obstructive jaundice', 'It is a liver function test'],
    correctAnswer: 1,
    explanation: 'In bone disease only ALP rises; GGT stays normal.',
    explanationAr: 'In bone disease only ALP rises; GGT stays normal.'
  },
  {
    id: 'q53',
    image: '/biochemistry-quiz/questions/case7.jpg',
    question: 'High ALP with normal GGT indicates:',
    questionAr: 'High ALP with normal GGT indicates:',
    type: 'multiple-choice',
    options: ['Hemolysis', 'Bone disease', 'Alcoholic liver disease', 'Bile duct obstruction'],
    optionsAr: ['Hemolysis', 'Bone disease', 'Alcoholic liver disease', 'Bile duct obstruction'],
    correctAnswer: 1,
    explanation: 'If both ALP and GGT are high, think of bile duct disease. GGT is used to determine the cause of an elevated ALP.',
    explanationAr: 'If both ALP and GGT are high, think of bile duct disease. GGT is used to determine the cause of an elevated ALP.'
  },
  {
    id: 'q54',
    image: '/biochemistry-quiz/questions/case7.jpg',
    question: 'The pattern of enzymes in cholestasis is predominant elevation of:',
    questionAr: 'The pattern of enzymes in cholestasis is predominant elevation of:',
    type: 'multiple-choice',
    options: ['AST only', 'ALT and AST', 'LDH only', 'ALP and GGT'],
    optionsAr: ['AST only', 'ALT and AST', 'LDH only', 'ALP and GGT'],
    correctAnswer: 3,
    explanation: 'Hepatocellular disease raises mainly AST and ALT; a mixed pattern elevates both groups.',
    explanationAr: 'Hepatocellular disease raises mainly AST and ALT; a mixed pattern elevates both groups.'
  },
  {
    id: 'q55',
    image: '/biochemistry-quiz/questions/case7.jpg',
    question: 'Enumerate the characteristic symptoms of obstructive jaundice: ________',
    questionAr: 'Enumerate the characteristic symptoms of obstructive jaundice: ________',
    type: 'fill-blank',
    options: ['Jaundice, dark urine, pale (clay-colored) stools'],
    optionsAr: ['Jaundice, dark urine, pale (clay-colored) stools'],
    correctAnswer: 0,
    explanation: 'Conjugated bilirubin cannot reach the gut, so no stercobilin is formed and the stool loses its brown color; serum direct (conjugated) bilirubin rises and appears in urine (bilirubinuria).',
    explanationAr: 'Conjugated bilirubin cannot reach the gut, so no stercobilin is formed and the stool loses its brown color; serum direct (conjugated) bilirubin rises and appears in urine (bilirubinuria).'
  },
];

// Case 8: Jaundice after fava beans (6 questions)
export const quizPart8: Question[] = [
  {
    id: 'q56',
    image: '/biochemistry-quiz/questions/case8.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Favism (hemolytic jaundice)'],
    optionsAr: ['Favism (hemolytic jaundice)'],
    correctAnswer: 0,
    explanation: 'Low G6PD makes RBCs hemolyze easily after fava beans; favism is the most common disorder of the pentose phosphate pathway.',
    explanationAr: 'Low G6PD makes RBCs hemolyze easily after fava beans; favism is the most common disorder of the pentose phosphate pathway.'
  },
  {
    id: 'q57',
    image: '/biochemistry-quiz/questions/case8.jpg',
    question: 'The direct bilirubin level in this case is:',
    questionAr: 'The direct bilirubin level in this case is:',
    type: 'multiple-choice',
    options: ['At normal level', 'Extremely increased', 'Higher than indirect', 'Extremely decreased'],
    optionsAr: ['At normal level', 'Extremely increased', 'Higher than indirect', 'Extremely decreased'],
    correctAnswer: 0,
    explanation: 'The rise is mainly in indirect (unconjugated) bilirubin.',
    explanationAr: 'The rise is mainly in indirect (unconjugated) bilirubin.'
  },
  {
    id: 'q58',
    image: '/biochemistry-quiz/questions/case8.jpg',
    question: 'Bilirubin is a waste product released during the breakdown of:',
    questionAr: 'Bilirubin is a waste product released during the breakdown of:',
    type: 'multiple-choice',
    options: ['Platelets', 'RBCs', 'Plasma cells', 'WBCs'],
    optionsAr: ['Platelets', 'RBCs', 'Plasma cells', 'WBCs'],
    correctAnswer: 1,
    explanation: 'It comes from hemoglobin of RBCs lysed after about 120 days.',
    explanationAr: 'It comes from hemoglobin of RBCs lysed after about 120 days.'
  },
  {
    id: 'q59',
    image: '/biochemistry-quiz/questions/case8.jpg',
    question: 'Unconjugated bilirubin is carried in blood bound to:',
    questionAr: 'Unconjugated bilirubin is carried in blood bound to:',
    type: 'multiple-choice',
    options: ['Albumin', 'Globulin', 'Transferrin', 'Haptoglobin'],
    optionsAr: ['Albumin', 'Globulin', 'Transferrin', 'Haptoglobin'],
    correctAnswer: 0,
    explanation: 'It is water-insoluble; the liver conjugates it with glucuronic acid to become water-soluble.',
    explanationAr: 'It is water-insoluble; the liver conjugates it with glucuronic acid to become water-soluble.'
  },
  {
    id: 'q60',
    image: '/biochemistry-quiz/questions/case8.jpg',
    question: 'Enumerate causes of hemolytic jaundice: ________',
    questionAr: 'Enumerate causes of hemolytic jaundice: ________',
    type: 'fill-blank',
    options: ['G6PD deficiency (favism), sickle cell anemia, hemolytic anemia, mismatched blood transfusion'],
    optionsAr: ['G6PD deficiency (favism), sickle cell anemia, hemolytic anemia, mismatched blood transfusion'],
    correctAnswer: 0,
    explanation: 'G6PD deficiency (favism), sickle cell anemia, hemolytic anemia, mismatched blood transfusion',
    explanationAr: 'G6PD deficiency (favism), sickle cell anemia, hemolytic anemia, mismatched blood transfusion'
  },
  {
    id: 'q61',
    image: '/biochemistry-quiz/questions/case8.jpg',
    question: 'Which is NOT a hepatic cause of jaundice?',
    questionAr: 'Which is NOT a hepatic cause of jaundice?',
    type: 'multiple-choice',
    options: ['Alcoholic liver disease', 'Viral hepatitis', 'Liver cirrhosis', 'ABO incompatibility'],
    optionsAr: ['Alcoholic liver disease', 'Viral hepatitis', 'Liver cirrhosis', 'ABO incompatibility'],
    correctAnswer: 3,
    explanation: 'ABO incompatibility is a pre-hepatic (hemolytic) cause.',
    explanationAr: 'ABO incompatibility is a pre-hepatic (hemolytic) cause.'
  },
];

// Case 9: Jaundiced newborn (5 questions)
export const quizPart9: Question[] = [
  {
    id: 'q62',
    image: '/biochemistry-quiz/questions/case9.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Physiological jaundice of the newborn'],
    optionsAr: ['Physiological jaundice of the newborn'],
    correctAnswer: 0,
    explanation: 'A transient condition occurring in some newborn infants, especially if premature.',
    explanationAr: 'A transient condition occurring in some newborn infants, especially if premature.'
  },
  {
    id: 'q63',
    image: '/biochemistry-quiz/questions/case9.jpg',
    question: 'Mention two causes: ________',
    questionAr: 'Mention two causes: ________',
    type: 'fill-blank',
    options: ['Accelerated hemolysis of RBCs after birth, decreased activity of conjugation at birth (immature liver)'],
    optionsAr: ['Accelerated hemolysis of RBCs after birth, decreased activity of conjugation at birth (immature liver)'],
    correctAnswer: 0,
    explanation: 'Accelerated hemolysis of RBCs after birth, decreased activity of conjugation at birth (immature liver)',
    explanationAr: 'Accelerated hemolysis of RBCs after birth, decreased activity of conjugation at birth (immature liver)'
  },
  {
    id: 'q64',
    image: '/biochemistry-quiz/questions/case9.jpg',
    question: 'Its duration in premature infants is about:',
    questionAr: 'Its duration in premature infants is about:',
    type: 'multiple-choice',
    options: ['3 weeks', '6 days', '2 months', '2-3 days'],
    optionsAr: ['3 weeks', '6 days', '2 months', '2-3 days'],
    correctAnswer: 1,
    explanation: 'It lasts 2-3 days in full-term infants and about 6 days in premature infants.',
    explanationAr: 'It lasts 2-3 days in full-term infants and about 6 days in premature infants.'
  },
  {
    id: 'q65',
    image: '/biochemistry-quiz/questions/case9.jpg',
    question: 'Normal plasma bilirubin ranges from:',
    questionAr: 'Normal plasma bilirubin ranges from:',
    type: 'multiple-choice',
    options: ['3-7 mg/dl', '0.2-1.2 mg/dl', '2-4 mg/dl', '5-10 mg/dl'],
    optionsAr: ['3-7 mg/dl', '0.2-1.2 mg/dl', '2-4 mg/dl', '5-10 mg/dl'],
    correctAnswer: 1,
    explanation: 'Above 1.2 is hyperbilirubinemia; jaundice appears at about 2.5 mg/dl.',
    explanationAr: 'Above 1.2 is hyperbilirubinemia; jaundice appears at about 2.5 mg/dl.'
  },
  {
    id: 'q66',
    image: '/biochemistry-quiz/questions/case9.jpg',
    question: 'Yellow discoloration of skin and sclera is called: ________',
    questionAr: 'Yellow discoloration of skin and sclera is called: ________',
    type: 'fill-blank',
    options: ['Jaundice'],
    optionsAr: ['Jaundice'],
    correctAnswer: 0,
    explanation: 'It is the definition given in the lecture.',
    explanationAr: 'It is the definition given in the lecture.'
  },
];

// Case 10: Edema and long PT (10 questions)
export const quizPart10: Question[] = [
  {
    id: 'q67',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'What is your provisional diagnosis? ________',
    questionAr: 'What is your provisional diagnosis? ________',
    type: 'fill-blank',
    options: ['Liver cirrhosis'],
    optionsAr: ['Liver cirrhosis'],
    correctAnswer: 0,
    explanation: 'Low albumin, high globulins and prolonged PT show failed hepatic synthesis.',
    explanationAr: 'Low albumin, high globulins and prolonged PT show failed hepatic synthesis.'
  },
  {
    id: 'q68',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'A reversed albumin/globulin ratio is characteristic of:',
    questionAr: 'A reversed albumin/globulin ratio is characteristic of:',
    type: 'multiple-choice',
    options: ['Hemolysis', 'Acute viral hepatitis', 'Autoimmune hepatitis', 'Liver cirrhosis'],
    optionsAr: ['Hemolysis', 'Acute viral hepatitis', 'Autoimmune hepatitis', 'Liver cirrhosis'],
    correctAnswer: 3,
    explanation: 'In cirrhosis albumin falls (markedly, as it is a chronic disease) and globulins rise.',
    explanationAr: 'In cirrhosis albumin falls (markedly, as it is a chronic disease) and globulins rise.'
  },
  {
    id: 'q69',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'Edema in this patient is due to low:',
    questionAr: 'Edema in this patient is due to low:',
    type: 'multiple-choice',
    options: ['Albumin', 'Globulin', 'Glucose', 'Sodium'],
    optionsAr: ['Albumin', 'Globulin', 'Glucose', 'Sodium'],
    correctAnswer: 0,
    explanation: 'Albumin is the main protein maintaining colloidal osmotic pressure; its fall drives water into tissues.',
    explanationAr: 'Albumin is the main protein maintaining colloidal osmotic pressure; its fall drives water into tissues.'
  },
  {
    id: 'q70',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'The earliest test to detect a defect in hepatic synthetic function is:',
    questionAr: 'The earliest test to detect a defect in hepatic synthetic function is:',
    type: 'multiple-choice',
    options: ['Prothrombin time', 'Serum albumin', 'Direct bilirubin', 'Alpha-fetoprotein'],
    optionsAr: ['Prothrombin time', 'Serum albumin', 'Direct bilirubin', 'Alpha-fetoprotein'],
    correctAnswer: 0,
    explanation: 'Albumin has a long half-life (about 20 days), so PT rises first. Normal PT is 10-14 seconds and INR about 1.1.',
    explanationAr: 'Albumin has a long half-life (about 20 days), so PT rises first. Normal PT is 10-14 seconds and INR about 1.1.'
  },
  {
    id: 'q71',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'Enumerate causes of decreased serum albumin: ________',
    questionAr: 'Enumerate causes of decreased serum albumin: ________',
    type: 'fill-blank',
    options: ['Decreased production: chronic liver cell failure (and severe acute liver damage), Decreased intake: kwashiorkor and starvation, Loss via the kidney: nephrotic syndrome and chronic kidney disease, Loss via the GIT: protein-losing enteropathy'],
    optionsAr: ['Decreased production: chronic liver cell failure (and severe acute liver damage), Decreased intake: kwashiorkor and starvation, Loss via the kidney: nephrotic syndrome and chronic kidney disease, Loss via the GIT: protein-losing enteropathy'],
    correctAnswer: 0,
    explanation: 'Decreased production: chronic liver cell failure (and severe acute liver damage), Decreased intake: kwashiorkor and starvation, Loss via the kidney: nephrotic syndrome and chronic kidney disease, Loss via the GIT: protein-losing enteropathy',
    explanationAr: 'Decreased production: chronic liver cell failure (and severe acute liver damage), Decreased intake: kwashiorkor and starvation, Loss via the kidney: nephrotic syndrome and chronic kidney disease, Loss via the GIT: protein-losing enteropathy'
  },
  {
    id: 'q72',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'The tumor marker for hepatocellular carcinoma is:',
    questionAr: 'The tumor marker for hepatocellular carcinoma is:',
    type: 'multiple-choice',
    options: ['Alpha-fetoprotein', 'Albumin', 'GGT', 'Ceruloplasmin'],
    optionsAr: ['Alpha-fetoprotein', 'Albumin', 'GGT', 'Ceruloplasmin'],
    correctAnswer: 0,
    explanation: 'AFP is synthesized by the fetal liver; it is increased in 80-90% of hepatocellular carcinoma cases and is used as a tumor marker.',
    explanationAr: 'AFP is synthesized by the fetal liver; it is increased in 80-90% of hepatocellular carcinoma cases and is used as a tumor marker.'
  },
  {
    id: 'q73',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'Enumerate functions of the liver: ________',
    questionAr: 'Enumerate functions of the liver: ________',
    type: 'fill-blank',
    options: ['Excretory (bile pigments and bile salts), synthetic (albumin, globulins and all blood clotting factors), metabolic (carbohydrates, proteins and lipids), protective and detoxification (ammonia to urea; steroids and xenobiotics), storage (glycogen, iron, vitamins A, D, E, K and B12)'],
    optionsAr: ['Excretory (bile pigments and bile salts), synthetic (albumin, globulins and all blood clotting factors), metabolic (carbohydrates, proteins and lipids), protective and detoxification (ammonia to urea; steroids and xenobiotics), storage (glycogen, iron, vitamins A, D, E, K and B12)'],
    correctAnswer: 0,
    explanation: 'Excretory (bile pigments and bile salts), synthetic (albumin, globulins and all blood clotting factors), metabolic (carbohydrates, proteins and lipids), protective and detoxification (ammonia to urea; steroids and xenobiotics), storage (glycogen, iron, vitamins A, D, E, K and B12)',
    explanationAr: 'Excretory (bile pigments and bile salts), synthetic (albumin, globulins and all blood clotting factors), metabolic (carbohydrates, proteins and lipids), protective and detoxification (ammonia to urea; steroids and xenobiotics), storage (glycogen, iron, vitamins A, D, E, K and B12)'
  },
  {
    id: 'q74',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'High prothrombin time is seen in all EXCEPT:',
    questionAr: 'High prothrombin time is seen in all EXCEPT:',
    type: 'multiple-choice',
    options: ['Warfarin (anticoagulant) therapy', 'Vitamin K deficiency', 'Severe liver disease', 'Females on birth control pills'],
    optionsAr: ['Warfarin (anticoagulant) therapy', 'Vitamin K deficiency', 'Severe liver disease', 'Females on birth control pills'],
    correctAnswer: 3,
    explanation: 'High PT also occurs in DIC and inherited bleeding disorders. Low PT (usually not significant) is seen in cancer and in females on birth control pills.',
    explanationAr: 'High PT also occurs in DIC and inherited bleeding disorders. Low PT (usually not significant) is seen in cancer and in females on birth control pills.'
  },
  {
    id: 'q75',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'Prothrombin time (PT) and APTT assess which pathways of coagulation?',
    questionAr: 'Prothrombin time (PT) and APTT assess which pathways of coagulation?',
    type: 'multiple-choice',
    options: ['PT: extrinsic; APTT: intrinsic', 'PT: intrinsic; APTT: extrinsic', 'Both: extrinsic', 'Both: intrinsic'],
    optionsAr: ['PT: extrinsic; APTT: intrinsic', 'PT: intrinsic; APTT: extrinsic', 'Both: extrinsic', 'Both: intrinsic'],
    correctAnswer: 0,
    explanation: 'PT: extrinsic; APTT: intrinsic',
    explanationAr: 'PT: extrinsic; APTT: intrinsic'
  },
  {
    id: 'q76',
    image: '/biochemistry-quiz/questions/case10.jpg',
    question: 'True or false: immunoglobulins are synthesized in the liver.',
    questionAr: 'True or false: immunoglobulins are synthesized in the liver.',
    type: 'true-false',
    options: ['True', 'False'],
    optionsAr: ['True', 'False'],
    correctAnswer: 1,
    explanation: 'Immunoglobulins (gamma-globulins) are synthesized by plasma cells in the bone marrow; almost all other plasma proteins are synthesized in the liver (and almost all plasma proteins are glycoproteins except albumin).',
    explanationAr: 'Immunoglobulins (gamma-globulins) are synthesized by plasma cells in the bone marrow; almost all other plasma proteins are synthesized in the liver (and almost all plasma proteins are glycoproteins except albumin).'
  },
];

// Case 11: Enlarged fatty liver (5 questions)
export const quizPart11: Question[] = [
  {
    id: 'q77',
    image: '/biochemistry-quiz/questions/case11.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Fatty liver'],
    optionsAr: ['Fatty liver'],
    correctAnswer: 0,
    explanation: 'Normal liver fat is about 5% of its weight (mainly phospholipid); in fatty liver it reaches 20-30% (mainly fat). The fatty liver is slightly enlarged, yellow in color, shiny and greasy in appearance.',
    explanationAr: 'Normal liver fat is about 5% of its weight (mainly phospholipid); in fatty liver it reaches 20-30% (mainly fat). The fatty liver is slightly enlarged, yellow in color, shiny and greasy in appearance.'
  },
  {
    id: 'q78',
    image: '/biochemistry-quiz/questions/case11.jpg',
    question: 'Enumerate causes of fatty liver: ________',
    questionAr: 'Enumerate causes of fatty liver: ________',
    type: 'fill-blank',
    options: ['Increased fat in the diet, over-feeding, increased mobilization of fat from adipose tissue to the liver (as in DM), decreased mobilization of fat from the liver to blood, decreased oxidation of fat, liver poisons'],
    optionsAr: ['Increased fat in the diet, over-feeding, increased mobilization of fat from adipose tissue to the liver (as in DM), decreased mobilization of fat from the liver to blood, decreased oxidation of fat, liver poisons'],
    correctAnswer: 0,
    explanation: 'Increased fat in the diet, over-feeding, increased mobilization of fat from adipose tissue to the liver (as in DM), decreased mobilization of fat from the liver to blood, decreased oxidation of fat, liver poisons',
    explanationAr: 'Increased fat in the diet, over-feeding, increased mobilization of fat from adipose tissue to the liver (as in DM), decreased mobilization of fat from the liver to blood, decreased oxidation of fat, liver poisons'
  },
  {
    id: 'q79',
    image: '/biochemistry-quiz/questions/case11.jpg',
    question: 'Enumerate lipotropic factors: ________',
    questionAr: 'Enumerate lipotropic factors: ________',
    type: 'fill-blank',
    options: ['Methionine, choline, inositol, folic acid and vitamin B12, vitamin E and selenium, an adequate high-protein diet'],
    optionsAr: ['Methionine, choline, inositol, folic acid and vitamin B12, vitamin E and selenium, an adequate high-protein diet'],
    correctAnswer: 0,
    explanation: 'The lecture\'s full list now included and it matches the answers written on the case sheet (folic acid and B12, selenium and vitamin E, inositol, high protein diet). Lipotropic factors are the substances needed for phospholipid synthesis, which mobilize fat out of the liver and protect against and cure fatty liver.',
    explanationAr: 'The lecture\'s full list now included and it matches the answers written on the case sheet (folic acid and B12, selenium and vitamin E, inositol, high protein diet). Lipotropic factors are the substances needed for phospholipid synthesis, which mobilize fat out of the liver and protect against and cure fatty liver.'
  },
  {
    id: 'q80',
    image: '/biochemistry-quiz/questions/case11.jpg',
    question: 'What is your advice? ________',
    questionAr: 'What is your advice? ________',
    type: 'fill-blank',
    options: ['Weight loss and exercise; avoid fried and high-fat food and carbonated drinks'],
    optionsAr: ['Weight loss and exercise; avoid fried and high-fat food and carbonated drinks'],
    correctAnswer: 0,
    explanation: 'Weight loss and exercise; avoid fried and high-fat food and carbonated drinks',
    explanationAr: 'Weight loss and exercise; avoid fried and high-fat food and carbonated drinks'
  },
  {
    id: 'q81',
    image: '/biochemistry-quiz/questions/case11.jpg',
    question: 'What are the stages of liver damage? ________',
    questionAr: 'What are the stages of liver damage? ________',
    type: 'fill-blank',
    options: ['Fatty liver, then fibrosis, then cirrhosis'],
    optionsAr: ['Fatty liver, then fibrosis, then cirrhosis'],
    correctAnswer: 0,
    explanation: 'The full sequence: healthy liver, fatty, fibrosis, cirrhosis, cancer.',
    explanationAr: 'The full sequence: healthy liver, fatty, fibrosis, cirrhosis, cancer.'
  },
];

// Case 12: Reading a liver panel (12 questions)
export const quizPart12: Question[] = [
  {
    id: 'q82',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'Mention the clinical applications of LFTs: ________',
    questionAr: 'Mention the clinical applications of LFTs: ________',
    type: 'fill-blank',
    options: ['Accurate diagnosis of specific liver disorders, assessing severity and prognosis, treatment and follow-up, routine preoperative investigation'],
    optionsAr: ['Accurate diagnosis of specific liver disorders, assessing severity and prognosis, treatment and follow-up, routine preoperative investigation'],
    correctAnswer: 0,
    explanation: 'Accurate diagnosis of specific liver disorders, assessing severity and prognosis, treatment and follow-up, routine preoperative investigation',
    explanationAr: 'Accurate diagnosis of specific liver disorders, assessing severity and prognosis, treatment and follow-up, routine preoperative investigation'
  },
  {
    id: 'q83',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'Classify the liver function tests: ________',
    questionAr: 'Classify the liver function tests: ________',
    type: 'fill-blank',
    options: ['Tests of liver cell integrity (injury): ALT and AST, Tests of biliary obstruction (cholestasis): ALP, GGT and bilirubin (total and conjugated), Tests of synthetic function: total protein, serum albumin and A/G ratio, prothrombin time (preferred) and alpha-fetoprotein'],
    optionsAr: ['Tests of liver cell integrity (injury): ALT and AST, Tests of biliary obstruction (cholestasis): ALP, GGT and bilirubin (total and conjugated), Tests of synthetic function: total protein, serum albumin and A/G ratio, prothrombin time (preferred) and alpha-fetoprotein'],
    correctAnswer: 0,
    explanation: 'ALT and AST rise in hepatitis, cirrhosis, alcoholic liver disease and liver cancer; AST also rises in heart, muscle and brain disorders, so it is less specific.',
    explanationAr: 'ALT and AST rise in hepatitis, cirrhosis, alcoholic liver disease and liver cancer; AST also rises in heart, muscle and brain disorders, so it is less specific.'
  },
  {
    id: 'q84',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'All of the following are tests used to assess the synthetic function of the liver EXCEPT:',
    questionAr: 'All of the following are tests used to assess the synthetic function of the liver EXCEPT:',
    type: 'multiple-choice',
    options: ['Gamma-GT', 'Serum total protein', 'Prothrombin time', 'Serum albumin'],
    optionsAr: ['Gamma-GT', 'Serum total protein', 'Prothrombin time', 'Serum albumin'],
    correctAnswer: 0,
    explanation: 'Gamma-GT is a marker of cholestasis, not of synthesis.',
    explanationAr: 'Gamma-GT is a marker of cholestasis, not of synthesis.'
  },
  {
    id: 'q85',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'One of the following tests is used to assess the integrity of liver cells:',
    questionAr: 'One of the following tests is used to assess the integrity of liver cells:',
    type: 'multiple-choice',
    options: ['Alanine transaminase', 'L-amino acid oxidase', 'Glutamate dehydrogenase', 'Alkaline phosphatase'],
    optionsAr: ['Alanine transaminase', 'L-amino acid oxidase', 'Glutamate dehydrogenase', 'Alkaline phosphatase'],
    correctAnswer: 0,
    explanation: 'Alanine transaminase',
    explanationAr: 'Alanine transaminase'
  },
  {
    id: 'q86',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'Serum alkaline phosphatase elevation may indicate:',
    questionAr: 'Serum alkaline phosphatase elevation may indicate:',
    type: 'multiple-choice',
    options: ['Prostate or bone disease', 'Bone or liver disease', 'Liver or prostate disease', 'Prostate or heart disease'],
    optionsAr: ['Prostate or bone disease', 'Bone or liver disease', 'Liver or prostate disease', 'Prostate or heart disease'],
    correctAnswer: 1,
    explanation: 'ALP is present in all human tissues; hepatic ALP synthesis increases in bile duct obstruction by stone or tumor.',
    explanationAr: 'ALP is present in all human tissues; hepatic ALP synthesis increases in bile duct obstruction by stone or tumor.'
  },
  {
    id: 'q87',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'The following blood tests can be used for diagnosing biliary obstruction:',
    questionAr: 'The following blood tests can be used for diagnosing biliary obstruction:',
    type: 'multiple-choice',
    options: ['ALP, AST and albumin', 'Albumin, PT and ALT', 'PT, ALP and ALT', 'Gamma-GT, ALP and bilirubin'],
    optionsAr: ['ALP, AST and albumin', 'Albumin, PT and ALT', 'PT, ALP and ALT', 'Gamma-GT, ALP and bilirubin'],
    correctAnswer: 3,
    explanation: 'Gamma-GT, ALP and bilirubin',
    explanationAr: 'Gamma-GT, ALP and bilirubin'
  },
  {
    id: 'q88',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'In this panel the predominant rise is in ALT and AST with a normal GGT. This pattern is:',
    questionAr: 'In this panel the predominant rise is in ALT and AST with a normal GGT. This pattern is:',
    type: 'multiple-choice',
    options: ['Cholestatic pattern', 'Hepatocellular pattern', 'Mixed pattern', 'Normal'],
    optionsAr: ['Cholestatic pattern', 'Hepatocellular pattern', 'Mixed pattern', 'Normal'],
    correctAnswer: 1,
    explanation: 'Hepatocellular disease raises mainly AST and ALT; cholestatic disease raises ALP with GGT (with or without bilirubin); a mixed pattern elevates both groups.',
    explanationAr: 'Hepatocellular disease raises mainly AST and ALT; cholestatic disease raises ALP with GGT (with or without bilirubin); a mixed pattern elevates both groups.'
  },
  {
    id: 'q89',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'True or false: SGPT is elevated in viral infections of the liver.',
    questionAr: 'True or false: SGPT is elevated in viral infections of the liver.',
    type: 'true-false',
    options: ['True', 'False'],
    optionsAr: ['True', 'False'],
    correctAnswer: 0,
    explanation: 'SGPT (ALT) is the specific liver enzyme and rises in hepatitis.',
    explanationAr: 'SGPT (ALT) is the specific liver enzyme and rises in hepatitis.'
  },
  {
    id: 'q90',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'True or false: SGOT elevation is a specific indicator of liver injury.',
    questionAr: 'True or false: SGOT elevation is a specific indicator of liver injury.',
    type: 'true-false',
    options: ['True', 'False'],
    optionsAr: ['True', 'False'],
    correctAnswer: 1,
    explanation: 'AST (SGOT) also increases in acute heart attack, acute hemolytic anemia and acute pancreatitis, so it is less specific in the liver.',
    explanationAr: 'AST (SGOT) also increases in acute heart attack, acute hemolytic anemia and acute pancreatitis, so it is less specific in the liver.'
  },
  {
    id: 'q91',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'In which organs is glycogen mainly stored?',
    questionAr: 'In which organs is glycogen mainly stored?',
    type: 'multiple-choice',
    options: ['Kidney', 'Brain', 'Intestine', 'Liver and muscle', 'Bone'],
    optionsAr: ['Kidney', 'Brain', 'Intestine', 'Liver and muscle', 'Bone'],
    correctAnswer: 3,
    explanation: 'Liver and muscle',
    explanationAr: 'Liver and muscle'
  },
  {
    id: 'q92',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'Synthesis of glucose from non-carbohydrate sources is known as:',
    questionAr: 'Synthesis of glucose from non-carbohydrate sources is known as:',
    type: 'multiple-choice',
    options: ['Glycolysis', 'Glycogenesis', 'Gluconeogenesis', 'Glycogenolysis'],
    optionsAr: ['Glycolysis', 'Glycogenesis', 'Gluconeogenesis', 'Glycogenolysis'],
    correctAnswer: 2,
    explanation: 'The liver converts pentoses, galactose and fructose to glucose, stores glycogen, and performs gluconeogenesis.',
    explanationAr: 'The liver converts pentoses, galactose and fructose to glucose, stores glycogen, and performs gluconeogenesis.'
  },
  {
    id: 'q93',
    image: '/biochemistry-quiz/questions/case12.jpg',
    question: 'The liver can store which of the following?',
    questionAr: 'The liver can store which of the following?',
    type: 'multiple-choice',
    options: ['Cholesterol', 'Glycogen and hem', 'Glycogen and vitamin D', 'Bile', 'Chylomicron'],
    optionsAr: ['Cholesterol', 'Glycogen and hem', 'Glycogen and vitamin D', 'Bile', 'Chylomicron'],
    correctAnswer: 2,
    explanation: 'The liver stores glycogen, iron and the vitamins A, D, E, K and B12.',
    explanationAr: 'The liver stores glycogen, iron and the vitamins A, D, E, K and B12.'
  },
];

// Case 13: Plasma proteins and the bilirubin journey (8 questions)
export const quizPart13: Question[] = [
  {
    id: 'q94',
    image: '/biochemistry-quiz/questions/case13.jpg',
    question: 'Enumerate the functions of plasma proteins: ________',
    questionAr: 'Enumerate the functions of plasma proteins: ________',
    type: 'fill-blank',
    options: ['Osmotic regulation (maintaining blood volume and water content of tissues), transport of lipids, hormones, vitamins and minerals, protective function (immune system), blood clotting, buffering capacity'],
    optionsAr: ['Osmotic regulation (maintaining blood volume and water content of tissues), transport of lipids, hormones, vitamins and minerals, protective function (immune system), blood clotting, buffering capacity'],
    correctAnswer: 0,
    explanation: 'Osmotic regulation (maintaining blood volume and water content of tissues), transport of lipids, hormones, vitamins and minerals, protective function (immune system), blood clotting, buffering capacity',
    explanationAr: 'Osmotic regulation (maintaining blood volume and water content of tissues), transport of lipids, hormones, vitamins and minerals, protective function (immune system), blood clotting, buffering capacity'
  },
  {
    id: 'q95',
    image: '/biochemistry-quiz/questions/case13.jpg',
    question: 'Transferrin, ceruloplasmin, lipoproteins, haptoglobin and thyroxine-binding globulin transport, respectively:',
    questionAr: 'Transferrin, ceruloplasmin, lipoproteins, haptoglobin and thyroxine-binding globulin transport, respectively:',
    type: 'multiple-choice',
    options: ['Iron, copper, lipids, free hemoglobin and thyroxine', 'Copper, iron, thyroxine, lipids and hemoglobin', 'Iron, lipids, copper, thyroxine and hemoglobin', 'Lipids, iron, hemoglobin, copper and thyroxine'],
    optionsAr: ['Iron, copper, lipids, free hemoglobin and thyroxine', 'Copper, iron, thyroxine, lipids and hemoglobin', 'Iron, lipids, copper, thyroxine and hemoglobin', 'Lipids, iron, hemoglobin, copper and thyroxine'],
    correctAnswer: 0,
    explanation: 'Albumin is a non-specific transporter for fatty acids, bilirubin, calcium and drugs.',
    explanationAr: 'Albumin is a non-specific transporter for fatty acids, bilirubin, calcium and drugs.'
  },
  {
    id: 'q96',
    image: '/biochemistry-quiz/questions/case13.jpg',
    question: 'The total protein content of normal plasma is:',
    questionAr: 'The total protein content of normal plasma is:',
    type: 'multiple-choice',
    options: ['3-5 g/dl', '6-8 g/dl', '9-12 g/dl', '12-15 g/dl'],
    optionsAr: ['3-5 g/dl', '6-8 g/dl', '9-12 g/dl', '12-15 g/dl'],
    correctAnswer: 1,
    explanation: 'It consists of albumin (3.5-5 g/dl), globulins (2.5-3.5 g/dl) and fibrinogen (200-400 mg/dl).',
    explanationAr: 'It consists of albumin (3.5-5 g/dl), globulins (2.5-3.5 g/dl) and fibrinogen (200-400 mg/dl).'
  },
  {
    id: 'q97',
    image: '/biochemistry-quiz/questions/case13.jpg',
    question: 'Almost all plasma proteins are synthesized in the liver EXCEPT:',
    questionAr: 'Almost all plasma proteins are synthesized in the liver EXCEPT:',
    type: 'multiple-choice',
    options: ['Albumin', 'Fibrinogen', 'Immunoglobulins (gamma-globulins)', 'Transferrin'],
    optionsAr: ['Albumin', 'Fibrinogen', 'Immunoglobulins (gamma-globulins)', 'Transferrin'],
    correctAnswer: 2,
    explanation: 'They are synthesized by plasma cells in the bone marrow. Also: almost all plasma proteins are glycoproteins except albumin, and albumin has a half-life of about 20 days.',
    explanationAr: 'They are synthesized by plasma cells in the bone marrow. Also: almost all plasma proteins are glycoproteins except albumin, and albumin has a half-life of about 20 days.'
  },
  {
    id: 'q98',
    image: '/biochemistry-quiz/questions/case13.jpg',
    question: 'Conjugated (direct) bilirubin secreted in the bile is converted in the intestine to:',
    questionAr: 'Conjugated (direct) bilirubin secreted in the bile is converted in the intestine to:',
    type: 'multiple-choice',
    options: ['Urobilinogen, then stercobilin', 'Biliverdin', 'Urobilin only', 'Unconjugated bilirubin'],
    optionsAr: ['Urobilinogen, then stercobilin', 'Biliverdin', 'Urobilin only', 'Unconjugated bilirubin'],
    correctAnswer: 0,
    explanation: 'Gut bacteria hydrolyze conjugated bilirubin to urobilinogen, which is oxidized to stercobilin; stercobilin gives the feces their characteristic brown color.',
    explanationAr: 'Gut bacteria hydrolyze conjugated bilirubin to urobilinogen, which is oxidized to stercobilin; stercobilin gives the feces their characteristic brown color.'
  },
  {
    id: 'q99',
    image: '/biochemistry-quiz/questions/case13.jpg',
    question: 'In biliary obstruction the stool becomes pale because:',
    questionAr: 'In biliary obstruction the stool becomes pale because:',
    type: 'multiple-choice',
    options: ['Bilirubin production stops', 'No stercobilin is formed in the gut', 'Urobilinogen increases in the gut', 'The liver takes back all bilirubin'],
    optionsAr: ['Bilirubin production stops', 'No stercobilin is formed in the gut', 'Urobilinogen increases in the gut', 'The liver takes back all bilirubin'],
    correctAnswer: 1,
    explanation: 'Conjugated bilirubin cannot reach the intestine, so no stercobilin is formed; bilirubin regurgitates into blood causing dark urine and jaundice.',
    explanationAr: 'Conjugated bilirubin cannot reach the intestine, so no stercobilin is formed; bilirubin regurgitates into blood causing dark urine and jaundice.'
  },
  {
    id: 'q100',
    image: '/biochemistry-quiz/questions/case13.jpg',
    question: 'Bile acids and bile salts are formed in the liver from:',
    questionAr: 'Bile acids and bile salts are formed in the liver from:',
    type: 'multiple-choice',
    options: ['Glucose', 'Cholesterol', 'Amino acids', 'Bilirubin'],
    optionsAr: ['Glucose', 'Cholesterol', 'Amino acids', 'Bilirubin'],
    correctAnswer: 1,
    explanation: 'Bile acids are conjugated with amino acids to form bile salts, which are involved in the digestion and absorption of lipids.',
    explanationAr: 'Bile acids are conjugated with amino acids to form bile salts, which are involved in the digestion and absorption of lipids.'
  },
  {
    id: 'q101',
    image: '/biochemistry-quiz/questions/case13.jpg',
    question: 'Which plasma protein is the most important in regulating colloidal osmotic pressure?',
    questionAr: 'Which plasma protein is the most important in regulating colloidal osmotic pressure?',
    type: 'multiple-choice',
    options: ['Globulins', 'Fibrinogen', 'Albumin', 'Immunoglobulins'],
    optionsAr: ['Globulins', 'Fibrinogen', 'Albumin', 'Immunoglobulins'],
    correctAnswer: 2,
    explanation: 'A decrease in albumin results in loss of water from blood into interstitial fluids, causing edema.',
    explanationAr: 'A decrease in albumin results in loss of water from blood into interstitial fluids, causing edema.'
  },
];

// Case 14: Edema with heavy proteinuria (8 questions)
export const quizPart14: Question[] = [
  {
    id: 'q102',
    image: '/biochemistry-quiz/questions/case14.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Nephrotic syndrome'],
    optionsAr: ['Nephrotic syndrome'],
    correctAnswer: 0,
    explanation: 'Proteinuria exceeding 3.5 g/day with low serum albumin and edema; damage to the glomeruli increases their permeability to plasma proteins.',
    explanationAr: 'Proteinuria exceeding 3.5 g/day with low serum albumin and edema; damage to the glomeruli increases their permeability to plasma proteins.'
  },
  {
    id: 'q103',
    image: '/biochemistry-quiz/questions/case14.jpg',
    question: 'Mention causes of nephrotic syndrome: ________',
    questionAr: 'Mention causes of nephrotic syndrome: ________',
    type: 'fill-blank',
    options: ['Infections, chemical damage, immunological and hereditary disorders, diabetes mellitus'],
    optionsAr: ['Infections, chemical damage, immunological and hereditary disorders, diabetes mellitus'],
    correctAnswer: 0,
    explanation: 'Infections, chemical damage, immunological and hereditary disorders, diabetes mellitus',
    explanationAr: 'Infections, chemical damage, immunological and hereditary disorders, diabetes mellitus'
  },
  {
    id: 'q104',
    image: '/biochemistry-quiz/questions/case14.jpg',
    question: 'What are the clinical findings?: ________',
    questionAr: 'What are the clinical findings?: ________',
    type: 'fill-blank',
    options: ['Proteinuria, low serum albumin, edema'],
    optionsAr: ['Proteinuria, low serum albumin, edema'],
    correctAnswer: 0,
    explanation: 'Tests: urine analysis, proteinuria and serum albumin (decreased).',
    explanationAr: 'Tests: urine analysis, proteinuria and serum albumin (decreased).'
  },
  {
    id: 'q105',
    image: '/biochemistry-quiz/questions/case14.jpg',
    question: 'Proteinuria is the presence of ...... in urine:',
    questionAr: 'Proteinuria is the presence of ...... in urine:',
    type: 'multiple-choice',
    options: ['Pus', 'Glucose', 'Blood', 'Protein'],
    optionsAr: ['Pus', 'Glucose', 'Blood', 'Protein'],
    correctAnswer: 3,
    explanation: 'Mainly loss of albumin.',
    explanationAr: 'Mainly loss of albumin.'
  },
  {
    id: 'q106',
    image: '/biochemistry-quiz/questions/case14.jpg',
    question: 'Normal urine protein level is:',
    questionAr: 'Normal urine protein level is:',
    type: 'multiple-choice',
    options: ['300 mg/day', '150 mg/day', '500 mg/day', '700 mg/day'],
    optionsAr: ['300 mg/day', '150 mg/day', '500 mg/day', '700 mg/day'],
    correctAnswer: 1,
    explanation: 'The answer marked in the lecture slides. Increased amounts of protein in urine are never considered normal.',
    explanationAr: 'The answer marked in the lecture slides. Increased amounts of protein in urine are never considered normal.'
  },
  {
    id: 'q107',
    image: '/biochemistry-quiz/questions/case14.jpg',
    question: 'Microalbuminuria means urine albumin of:',
    questionAr: 'Microalbuminuria means urine albumin of:',
    type: 'multiple-choice',
    options: ['More than 3.5 g/day', 'Less than 30 mg/day', '300-3000 mg/day', '30-300 mg/day'],
    optionsAr: ['More than 3.5 g/day', 'Less than 30 mg/day', '300-3000 mg/day', '30-300 mg/day'],
    correctAnswer: 3,
    explanation: 'A routine dipstick is not sensitive enough to detect it (a negative dipstick does NOT rule out pathological albuminuria). It is an important prognostic marker in hypertension, DM, infections, tumors (multiple myeloma), smoking and drugs.',
    explanationAr: 'A routine dipstick is not sensitive enough to detect it (a negative dipstick does NOT rule out pathological albuminuria). It is an important prognostic marker in hypertension, DM, infections, tumors (multiple myeloma), smoking and drugs.'
  },
  {
    id: 'q108',
    image: '/biochemistry-quiz/questions/case14.jpg',
    question: 'The filtration process takes place in the:',
    questionAr: 'The filtration process takes place in the:',
    type: 'multiple-choice',
    options: ['Glomerulus', 'Heart', 'Proximal tubules', 'Spleen'],
    optionsAr: ['Glomerulus', 'Heart', 'Proximal tubules', 'Spleen'],
    correctAnswer: 0,
    explanation: 'Filtration is done by the glomeruli (which work like a sieve); reabsorption and secretion are done by the tubules. Each kidney contains about one million nephrons.',
    explanationAr: 'Filtration is done by the glomeruli (which work like a sieve); reabsorption and secretion are done by the tubules. Each kidney contains about one million nephrons.'
  },
  {
    id: 'q109',
    image: '/biochemistry-quiz/questions/case14.jpg',
    question: 'The level of urinary protein in frank proteinuria is:',
    questionAr: 'The level of urinary protein in frank proteinuria is:',
    type: 'multiple-choice',
    options: ['More than 300 mg/day', 'More than 500 mg/day', 'Less than 100 mg/day', 'Less than 50 mg/day'],
    optionsAr: ['More than 300 mg/day', 'More than 500 mg/day', 'Less than 100 mg/day', 'Less than 50 mg/day'],
    correctAnswer: 0,
    explanation: 'More than 300 mg/day',
    explanationAr: 'More than 300 mg/day'
  },
];

// Case 15: Low urine after accident (8 questions)
export const quizPart15: Question[] = [
  {
    id: 'q110',
    image: '/biochemistry-quiz/questions/case15.jpg',
    question: 'Based on the lab investigations and patient condition, what is your professional diagnosis? ________',
    questionAr: 'Based on the lab investigations and patient condition, what is your professional diagnosis? ________',
    type: 'fill-blank',
    options: ['Acute renal failure'],
    optionsAr: ['Acute renal failure'],
    correctAnswer: 0,
    explanation: 'Sudden loss of renal function after blood loss and shock, with reduced urine output; mortality rates are high.',
    explanationAr: 'Sudden loss of renal function after blood loss and shock, with reduced urine output; mortality rates are high.'
  },
  {
    id: 'q111',
    image: '/biochemistry-quiz/questions/case15.jpg',
    question: 'List causes of acute renal failure: ________',
    questionAr: 'List causes of acute renal failure: ________',
    type: 'fill-blank',
    options: ['Pre-renal: heart failure, blood loss and shock, Intra-renal: infections, toxins and drugs, direct trauma, Post-renal: factors preventing urine excretion (urinary tract obstruction, e.g., a stone)'],
    optionsAr: ['Pre-renal: heart failure, blood loss and shock, Intra-renal: infections, toxins and drugs, direct trauma, Post-renal: factors preventing urine excretion (urinary tract obstruction, e.g., a stone)'],
    correctAnswer: 0,
    explanation: 'Pre-renal: heart failure, blood loss and shock, Intra-renal: infections, toxins and drugs, direct trauma, Post-renal: factors preventing urine excretion (urinary tract obstruction, e.g., a stone)',
    explanationAr: 'Pre-renal: heart failure, blood loss and shock, Intra-renal: infections, toxins and drugs, direct trauma, Post-renal: factors preventing urine excretion (urinary tract obstruction, e.g., a stone)'
  },
  {
    id: 'q112',
    image: '/biochemistry-quiz/questions/case15.jpg',
    question: '150 ml urine in 24 hours is called:',
    questionAr: '150 ml urine in 24 hours is called:',
    type: 'multiple-choice',
    options: ['Normal volume', 'Anuria', 'Oliguria', 'Polyuria'],
    optionsAr: ['Normal volume', 'Anuria', 'Oliguria', 'Polyuria'],
    correctAnswer: 2,
    explanation: 'Oliguria is under 400 ml/day; anuria is under 100 ml/day. Oliguria is seen in dehydration, shock and renal failure.',
    explanationAr: 'Oliguria is under 400 ml/day; anuria is under 100 ml/day. Oliguria is seen in dehydration, shock and renal failure.'
  },
  {
    id: 'q113',
    image: '/biochemistry-quiz/questions/case15.jpg',
    question: 'Anuria occurs in:',
    questionAr: 'Anuria occurs in:',
    type: 'multiple-choice',
    options: ['Diabetes mellitus', 'Increased water intake', 'Renal failure', 'Diabetes insipidus'],
    optionsAr: ['Diabetes mellitus', 'Increased water intake', 'Renal failure', 'Diabetes insipidus'],
    correctAnswer: 2,
    explanation: 'Diabetes mellitus causes polyuria (more than 2.5 L/day), not anuria.',
    explanationAr: 'Diabetes mellitus causes polyuria (more than 2.5 L/day), not anuria.'
  },
  {
    id: 'q114',
    image: '/biochemistry-quiz/questions/case15.jpg',
    question: 'Enumerate causes of increased serum creatinine: ________',
    questionAr: 'Enumerate causes of increased serum creatinine: ________',
    type: 'fill-blank',
    options: ['Impaired renal function, very high protein diet, anabolic steroid users, very large muscle mass (body builders, giants, acromegaly patients)'],
    optionsAr: ['Impaired renal function, very high protein diet, anabolic steroid users, very large muscle mass (body builders, giants, acromegaly patients)'],
    correctAnswer: 0,
    explanation: 'Impaired renal function, very high protein diet, anabolic steroid users, very large muscle mass (body builders, giants, acromegaly patients)',
    explanationAr: 'Impaired renal function, very high protein diet, anabolic steroid users, very large muscle mass (body builders, giants, acromegaly patients)'
  },
  {
    id: 'q115',
    image: '/biochemistry-quiz/questions/case15.jpg',
    question: 'Polydipsia means:',
    questionAr: 'Polydipsia means:',
    type: 'multiple-choice',
    options: ['Increased urine amount', 'Increased appetite', 'Increased water intake', 'Decreased appetite'],
    optionsAr: ['Increased urine amount', 'Increased appetite', 'Increased water intake', 'Decreased appetite'],
    correctAnswer: 2,
    explanation: 'Polyuria means increased urine output (above 2.5 L/day), seen in increased water ingestion and DM.',
    explanationAr: 'Polyuria means increased urine output (above 2.5 L/day), seen in increased water ingestion and DM.'
  },
  {
    id: 'q116',
    image: '/biochemistry-quiz/questions/case15.jpg',
    question: 'Why is her creatinine (9.5 mg/dl) so high? ________',
    questionAr: 'Why is her creatinine (9.5 mg/dl) so high? ________',
    type: 'fill-blank',
    options: ['Plasma creatinine is inversely related to GFR: when filtration fails, creatinine is retained. Plasma creatinine is the most reliable simple biochemical test of glomerular function, more sensitive and specific than urea'],
    optionsAr: ['Plasma creatinine is inversely related to GFR: when filtration fails, creatinine is retained. Plasma creatinine is the most reliable simple biochemical test of glomerular function, more sensitive and specific than urea'],
    correctAnswer: 0,
    explanation: 'Plasma creatinine is inversely related to GFR: when filtration fails, creatinine is retained. It is the most reliable simple biochemical test of glomerular function.',
    explanationAr: 'Plasma creatinine is inversely related to GFR: when filtration fails, creatinine is retained. It is the most reliable simple biochemical test of glomerular function.'
  },
  {
    id: 'q117',
    image: '/biochemistry-quiz/questions/case15.jpg',
    question: 'The raised urea (45.7 mg/dl) here is best explained by:',
    questionAr: 'The raised urea (45.7 mg/dl) here is best explained by:',
    type: 'multiple-choice',
    options: ['High protein diet only', 'Impaired renal function after shock and renal hypoperfusion', 'Increased water intake', 'Liver failure'],
    optionsAr: ['High protein diet only', 'Impaired renal function after shock and renal hypoperfusion', 'Increased water intake', 'Liver failure'],
    correctAnswer: 1,
    explanation: 'Azotemia due to impaired renal function — the lecture\'s causes: shock and renal hypoperfusion, acute tubular necrosis, and obstruction of urinary flow.',
    explanationAr: 'Azotemia due to impaired renal function — the lecture\'s causes: shock and renal hypoperfusion, acute tubular necrosis, and obstruction of urinary flow.'
  },
];

// Case 16: Renal patient in coma (11 questions)
export const quizPart16: Question[] = [
  {
    id: 'q118',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'What is your provisional diagnosis? ________',
    questionAr: 'What is your provisional diagnosis? ________',
    type: 'fill-blank',
    options: ['CKD (chronic renal failure)'],
    optionsAr: ['CKD (chronic renal failure)'],
    correctAnswer: 0,
    explanation: 'Gradual, irreversible deterioration of renal function leading finally to established end-stage renal failure (ERF).',
    explanationAr: 'Gradual, irreversible deterioration of renal function leading finally to established end-stage renal failure (ERF).'
  },
  {
    id: 'q119',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'Mention causes of chronic renal failure: ________',
    questionAr: 'Mention causes of chronic renal failure: ________',
    type: 'fill-blank',
    options: ['Diabetes mellitus, hypertension, inflammatory, immunological or hereditary diseases, may follow acute renal failure'],
    optionsAr: ['Diabetes mellitus, hypertension, inflammatory, immunological or hereditary diseases, may follow acute renal failure'],
    correctAnswer: 0,
    explanation: 'Diabetes mellitus, hypertension, inflammatory, immunological or hereditary diseases, may follow acute renal failure',
    explanationAr: 'Diabetes mellitus, hypertension, inflammatory, immunological or hereditary diseases, may follow acute renal failure'
  },
  {
    id: 'q120',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'Enumerate functions of the kidney: ________',
    questionAr: 'Enumerate functions of the kidney: ________',
    type: 'fill-blank',
    options: ['Excretory: excretion of urine and toxic substances (waste), Homeostatic: regulation of blood volume, pH and serum electrolytes, Endocrine: secretion of erythropoietin and activation of vitamin D, Metabolic: important in gluconeogenesis'],
    optionsAr: ['Excretory: excretion of urine and toxic substances (waste), Homeostatic: regulation of blood volume, pH and serum electrolytes, Endocrine: secretion of erythropoietin and activation of vitamin D, Metabolic: important in gluconeogenesis'],
    correctAnswer: 0,
    explanation: 'Excretory: excretion of urine and toxic substances (waste), Homeostatic: regulation of blood volume, pH and serum electrolytes, Endocrine: secretion of erythropoietin and activation of vitamin D, Metabolic: important in gluconeogenesis',
    explanationAr: 'Excretory: excretion of urine and toxic substances (waste), Homeostatic: regulation of blood volume, pH and serum electrolytes, Endocrine: secretion of erythropoietin and activation of vitamin D, Metabolic: important in gluconeogenesis'
  },
  {
    id: 'q121',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'Renal function tests include all the following EXCEPT:',
    questionAr: 'Renal function tests include all the following EXCEPT:',
    type: 'multiple-choice',
    options: ['Excretion of metabolic waste', 'Regulation of electrolytes and water', 'Production of bilirubin', 'Endocrine function'],
    optionsAr: ['Excretion of metabolic waste', 'Regulation of electrolytes and water', 'Production of bilirubin', 'Endocrine function'],
    correctAnswer: 2,
    explanation: 'Bilirubin production is not a kidney function.',
    explanationAr: 'Bilirubin production is not a kidney function.'
  },
  {
    id: 'q122',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'Enumerate kidney function tests: ________',
    questionAr: 'Enumerate kidney function tests: ________',
    type: 'fill-blank',
    options: ['Urine analysis, blood examination (serum creatinine, urea, uric acid and electrolytes), glomerular function tests (creatinine clearance / GFR), tubular function tests (urine concentration, dilution and acidification)'],
    optionsAr: ['Urine analysis, blood examination (serum creatinine, urea, uric acid and electrolytes), glomerular function tests (creatinine clearance / GFR), tubular function tests (urine concentration, dilution and acidification)'],
    correctAnswer: 0,
    explanation: 'Urine analysis, blood examination (serum creatinine, urea, uric acid and electrolytes), glomerular function tests (creatinine clearance / GFR), tubular function tests (urine concentration, dilution and acidification)',
    explanationAr: 'Urine analysis, blood examination (serum creatinine, urea, uric acid and electrolytes), glomerular function tests (creatinine clearance / GFR), tubular function tests (urine concentration, dilution and acidification)'
  },
  {
    id: 'q123',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'The best overall indicator of glomerular function is:',
    questionAr: 'The best overall indicator of glomerular function is:',
    type: 'multiple-choice',
    options: ['GFR', 'Urine pH', 'Serum uric acid', 'Urine color'],
    optionsAr: ['GFR', 'Urine pH', 'Serum uric acid', 'Urine color'],
    correctAnswer: 0,
    explanation: 'The volume of fluid filtered from the renal glomerular capillaries into the Bowman\'s capsule per unit time; measured by the clearance of a substance freely filtered and neither reabsorbed nor secreted (creatinine clearance), normally 90-120 ml/min.',
    explanationAr: 'The volume of fluid filtered from the renal glomerular capillaries into the Bowman\'s capsule per unit time; measured by the clearance of a substance freely filtered and neither reabsorbed nor secreted (creatinine clearance), normally 90-120 ml/min.'
  },
  {
    id: 'q124',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'A warning sign of kidney disease is GFR lower than:',
    questionAr: 'A warning sign of kidney disease is GFR lower than:',
    type: 'multiple-choice',
    options: ['100 ml/min/1.73m2', '90 ml/min/1.73m2', '120 ml/min/1.73m2', '60 ml/min/1.73m2'],
    optionsAr: ['100 ml/min/1.73m2', '90 ml/min/1.73m2', '120 ml/min/1.73m2', '60 ml/min/1.73m2'],
    correctAnswer: 3,
    explanation: 'Below 15 ml/min indicates kidney failure (high risk of needing treatment).',
    explanationAr: 'Below 15 ml/min indicates kidney failure (high risk of needing treatment).'
  },
  {
    id: 'q125',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'Mention causes of decreased serum creatinine: ________',
    questionAr: 'Mention causes of decreased serum creatinine: ________',
    type: 'fill-blank',
    options: ['Pregnancy, low muscle mass (also low-protein diet and liver disease)'],
    optionsAr: ['Pregnancy, low muscle mass (also low-protein diet and liver disease)'],
    correctAnswer: 0,
    explanation: 'Pregnancy, low muscle mass (also low-protein diet and liver disease)',
    explanationAr: 'Pregnancy, low muscle mass (also low-protein diet and liver disease)'
  },
  {
    id: 'q126',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'The reabsorption process takes place in the:',
    questionAr: 'The reabsorption process takes place in the:',
    type: 'multiple-choice',
    options: ['Glomerulus', 'Proximal tubules', 'Heart', 'Spleen'],
    optionsAr: ['Glomerulus', 'Proximal tubules', 'Heart', 'Spleen'],
    correctAnswer: 1,
    explanation: 'Filtration occurs in the glomerulus; reabsorption and secretion occur in the tubules.',
    explanationAr: 'Filtration occurs in the glomerulus; reabsorption and secretion occur in the tubules.'
  },
  {
    id: 'q127',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'Normal creatinine clearance for an adult male is:',
    questionAr: 'Normal creatinine clearance for an adult male is:',
    type: 'multiple-choice',
    options: ['90-120 ml/min', '70-100 ml/min', '50-80 ml/min', '60-80 ml/min'],
    optionsAr: ['90-120 ml/min', '70-100 ml/min', '50-80 ml/min', '60-80 ml/min'],
    correctAnswer: 0,
    explanation: '90-120 ml/min',
    explanationAr: '90-120 ml/min'
  },
  {
    id: 'q128',
    image: '/biochemistry-quiz/questions/case16.jpg',
    question: 'Serum creatinine does not increase above normal until GFR falls below:',
    questionAr: 'Serum creatinine does not increase above normal until GFR falls below:',
    type: 'multiple-choice',
    options: ['100 ml/min', '75 ml/min', '50 ml/min', '25 ml/min'],
    optionsAr: ['100 ml/min', '75 ml/min', '50 ml/min', '25 ml/min'],
    correctAnswer: 2,
    explanation: '50 ml/min',
    explanationAr: '50 ml/min'
  },
];

// Case 17: Painful big toe (9 questions)
export const quizPart17: Question[] = [
  {
    id: 'q129',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'What is your provisional diagnosis? ________',
    questionAr: 'What is your provisional diagnosis? ________',
    type: 'fill-blank',
    options: ['Gout'],
    optionsAr: ['Gout'],
    correctAnswer: 0,
    explanation: 'The big toe is the classic site; gout prevails mainly in adult males and is rarely encountered in premenopausal women. Pain is severe; the joint is inflamed, swollen, red and hot.',
    explanationAr: 'The big toe is the classic site; gout prevails mainly in adult males and is rarely encountered in premenopausal women. Pain is severe; the joint is inflamed, swollen, red and hot.'
  },
  {
    id: 'q130',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'Hyperuricemia occurs due to:',
    questionAr: 'Hyperuricemia occurs due to:',
    type: 'multiple-choice',
    options: ['Increased production of uric acid only', 'Decreased excretion of uric acid only', 'Both increased production and decreased excretion', 'Increased urea'],
    optionsAr: ['Increased production of uric acid only', 'Decreased excretion of uric acid only', 'Both increased production and decreased excretion', 'Increased urea'],
    correctAnswer: 2,
    explanation: 'Either one or both together.',
    explanationAr: 'Either one or both together.'
  },
  {
    id: 'q131',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'Uric acid is the end product of the metabolism of:',
    questionAr: 'Uric acid is the end product of the metabolism of:',
    type: 'multiple-choice',
    options: ['Purines', 'Glucose', 'Fatty acids', 'Pyrimidines'],
    optionsAr: ['Purines', 'Glucose', 'Fatty acids', 'Pyrimidines'],
    correctAnswer: 0,
    explanation: 'Purines come from catabolism of dietary nucleic acids and degradation of endogenous nucleic acids.',
    explanationAr: 'Purines come from catabolism of dietary nucleic acids and degradation of endogenous nucleic acids.'
  },
  {
    id: 'q132',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'Give normal serum uric acid levels: ________',
    questionAr: 'Give normal serum uric acid levels: ________',
    type: 'fill-blank',
    options: ['Male 3.4-7.0 mg/dl, female 2.4-6.0 mg/dl'],
    optionsAr: ['Male 3.4-7.0 mg/dl, female 2.4-6.0 mg/dl'],
    correctAnswer: 0,
    explanation: 'Hyperuricemia is above 7.0 in males and 6.0 in females.',
    explanationAr: 'Hyperuricemia is above 7.0 in males and 6.0 in females.'
  },
  {
    id: 'q133',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'Normal serum uric acid is about:',
    questionAr: 'Normal serum uric acid is about:',
    type: 'multiple-choice',
    options: ['2-4 mg/dl', '3-7 mg/dl', '9-11 mg/dl', '8-10 mg/dl'],
    optionsAr: ['2-4 mg/dl', '3-7 mg/dl', '9-11 mg/dl', '8-10 mg/dl'],
    correctAnswer: 1,
    explanation: '3-7 mg/dl',
    explanationAr: '3-7 mg/dl'
  },
  {
    id: 'q134',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'What diet advice do you give? ________',
    questionAr: 'What diet advice do you give? ________',
    type: 'fill-blank',
    options: ['A low-purine diet'],
    optionsAr: ['A low-purine diet'],
    correctAnswer: 0,
    explanation: 'A low-purine diet',
    explanationAr: 'A low-purine diet'
  },
  {
    id: 'q135',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'Urate deposits in soft tissues are called: ________',
    questionAr: 'Urate deposits in soft tissues are called: ________',
    type: 'fill-blank',
    options: ['Tophi'],
    optionsAr: ['Tophi'],
    correctAnswer: 0,
    explanation: 'They are sodium urate crystals deposited in the soft tissues, particularly the joints, in severe hyperuricemia; they look like swollen bulbous growths just under the skin.',
    explanationAr: 'They are sodium urate crystals deposited in the soft tissues, particularly the joints, in severe hyperuricemia; they look like swollen bulbous growths just under the skin.'
  },
  {
    id: 'q136',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'Enumerate causes of hyperuricemia: ________',
    questionAr: 'Enumerate causes of hyperuricemia: ________',
    type: 'fill-blank',
    options: ['Defective excretion of uric acid in renal disease, inherited disorders of purine metabolism (gout), purine-rich diet, side effects of chemotherapy, irradiation'],
    optionsAr: ['Defective excretion of uric acid in renal disease, inherited disorders of purine metabolism (gout), purine-rich diet, side effects of chemotherapy, irradiation'],
    correctAnswer: 0,
    explanation: 'Defective excretion of uric acid in renal disease, inherited disorders of purine metabolism (gout), purine-rich diet, side effects of chemotherapy, irradiation',
    explanationAr: 'Defective excretion of uric acid in renal disease, inherited disorders of purine metabolism (gout), purine-rich diet, side effects of chemotherapy, irradiation'
  },
  {
    id: 'q137',
    image: '/biochemistry-quiz/questions/case17.jpg',
    question: 'Serum uric acid is not used as a primary test of kidney function because:',
    questionAr: 'Serum uric acid is not used as a primary test of kidney function because:',
    type: 'multiple-choice',
    options: ['It is too expensive', 'Creatinine and urea serve this purpose much better', 'It never rises in kidney disease', 'It is a protein'],
    optionsAr: ['It is too expensive', 'Creatinine and urea serve this purpose much better', 'It never rises in kidney disease', 'It is a protein'],
    correctAnswer: 1,
    explanation: 'Uric acid is commonly elevated in CKD and urate deposition in the kidney may lead to renal failure, but creatinine and urea are the primary kidney function markers.',
    explanationAr: 'Uric acid is commonly elevated in CKD and urate deposition in the kidney may lead to renal failure, but creatinine and urea are the primary kidney function markers.'
  },
];

// Case 18: Severe loin pain (7 questions)
export const quizPart18: Question[] = [
  {
    id: 'q138',
    image: '/biochemistry-quiz/questions/case18.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Kidney stones'],
    optionsAr: ['Kidney stones'],
    correctAnswer: 0,
    explanation: 'A crystalline mass in the urinary tract with severe pain; stones affect 12% of men and 5% of women.',
    explanationAr: 'A crystalline mass in the urinary tract with severe pain; stones affect 12% of men and 5% of women.'
  },
  {
    id: 'q139',
    image: '/biochemistry-quiz/questions/case18.jpg',
    question: 'Enumerate types of kidney stones: ________',
    questionAr: 'Enumerate types of kidney stones: ________',
    type: 'fill-blank',
    options: ['Calcium oxalate stones (most common), uric acid stones, infection (triple phosphate) stones, cystine stones'],
    optionsAr: ['Calcium oxalate stones (most common), uric acid stones, infection (triple phosphate) stones, cystine stones'],
    correctAnswer: 0,
    explanation: 'Calcium oxalate stones (most common), uric acid stones, infection (triple phosphate) stones, cystine stones',
    explanationAr: 'Calcium oxalate stones (most common), uric acid stones, infection (triple phosphate) stones, cystine stones'
  },
  {
    id: 'q140',
    image: '/biochemistry-quiz/questions/case18.jpg',
    question: 'The most common type is:',
    questionAr: 'The most common type is:',
    type: 'multiple-choice',
    options: ['Calcium oxalate', 'Cystine', 'Uric acid', 'Infection stones'],
    optionsAr: ['Calcium oxalate', 'Cystine', 'Uric acid', 'Infection stones'],
    correctAnswer: 0,
    explanation: 'Marked as the most common type in the lecture.',
    explanationAr: 'Marked as the most common type in the lecture.'
  },
  {
    id: 'q141',
    image: '/biochemistry-quiz/questions/case18.jpg',
    question: 'What is the advice for calcium oxalate stones? ________',
    questionAr: 'What is the advice for calcium oxalate stones? ________',
    type: 'fill-blank',
    options: ['Reduce intake of oxalate (e.g., spinach) and avoid vitamin C supplements'],
    optionsAr: ['Reduce intake of oxalate (e.g., spinach) and avoid vitamin C supplements'],
    correctAnswer: 0,
    explanation: 'Reduce intake of oxalate (e.g., spinach) and avoid vitamin C supplements',
    explanationAr: 'Reduce intake of oxalate (e.g., spinach) and avoid vitamin C supplements'
  },
  {
    id: 'q142',
    image: '/biochemistry-quiz/questions/case18.jpg',
    question: 'Enumerate causes of kidney stones related to diet: ________',
    questionAr: 'Enumerate causes of kidney stones related to diet: ________',
    type: 'fill-blank',
    options: ['Oxalate-rich foods (spinach), purine-rich food, high salt intake'],
    optionsAr: ['Oxalate-rich foods (spinach), purine-rich food, high salt intake'],
    correctAnswer: 0,
    explanation: 'Oxalate-rich foods (spinach), purine-rich food, high salt intake',
    explanationAr: 'Oxalate-rich foods (spinach), purine-rich food, high salt intake'
  },
  {
    id: 'q143',
    image: '/biochemistry-quiz/questions/case18.jpg',
    question: 'Triple phosphate crystals are usually associated with:',
    questionAr: 'Triple phosphate crystals are usually associated with:',
    type: 'multiple-choice',
    options: ['Diabetes insipidus', 'Liver disease', 'Urinary tract infection', 'Gout'],
    optionsAr: ['Diabetes insipidus', 'Liver disease', 'Urinary tract infection', 'Gout'],
    correctAnswer: 2,
    explanation: 'They are magnesium ammonium phosphate crystals, prism-like, found in alkaline urine with bacterial growth.',
    explanationAr: 'They are magnesium ammonium phosphate crystals, prism-like, found in alkaline urine with bacterial growth.'
  },
  {
    id: 'q144',
    image: '/biochemistry-quiz/questions/case18.jpg',
    question: 'Uric acid crystals in urine are found in:',
    questionAr: 'Uric acid crystals in urine are found in:',
    type: 'multiple-choice',
    options: ['Normal urine after a protein-rich diet only', 'Gout only', 'Normal urine after a protein-rich diet and in gout', 'UTI only'],
    optionsAr: ['Normal urine after a protein-rich diet only', 'Gout only', 'Normal urine after a protein-rich diet and in gout', 'UTI only'],
    correctAnswer: 2,
    explanation: 'Normal urine after a protein-rich diet and in gout',
    explanationAr: 'Normal urine after a protein-rich diet and in gout'
  },
];

// Case 19: Urine analysis findings (10 questions)
export const quizPart19: Question[] = [
  {
    id: 'q145',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'Fruity odor of urine indicates:',
    questionAr: 'Fruity odor of urine indicates:',
    type: 'multiple-choice',
    options: ['Bilirubinuria', 'Normal urine', 'Ketonuria', 'Pus'],
    optionsAr: ['Bilirubinuria', 'Normal urine', 'Ketonuria', 'Pus'],
    correctAnswer: 2,
    explanation: 'Sweet odor suggests diabetes; foul (offensive) odor suggests pus or inflammation. Normal urine odor is aromatic, due to volatile fatty acids; on long standing it becomes ammoniacal (decomposition of urea).',
    explanationAr: 'Sweet odor suggests diabetes; foul (offensive) odor suggests pus or inflammation. Normal urine odor is aromatic, due to volatile fatty acids; on long standing it becomes ammoniacal (decomposition of urea).'
  },
  {
    id: 'q146',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'Normal urine pH is about:',
    questionAr: 'Normal urine pH is about:',
    type: 'multiple-choice',
    options: ['8 - 9', '9 - 10', '6 - 6.5', '2 - 3'],
    optionsAr: ['8 - 9', '9 - 10', '6 - 6.5', '2 - 3'],
    correctAnswer: 2,
    explanation: 'Normal urine is slightly acidic; tested by litmus paper, pH paper or dipsticks. Very acidic urine (below 4.5) occurs in metabolic acidosis and DKA; alkaline urine (above 8) is associated with UTI.',
    explanationAr: 'Normal urine is slightly acidic; tested by litmus paper, pH paper or dipsticks. Very acidic urine (below 4.5) occurs in metabolic acidosis and DKA; alkaline urine (above 8) is associated with UTI.'
  },
  {
    id: 'q147',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'Ketones on dipstick are significant in:',
    questionAr: 'Ketones on dipstick are significant in:',
    type: 'multiple-choice',
    options: ['DKA and prolonged fasting', 'Gout', 'Hepatitis only', 'Nephrotic syndrome'],
    optionsAr: ['DKA and prolonged fasting', 'Gout', 'Hepatitis only', 'Nephrotic syndrome'],
    correctAnswer: 0,
    explanation: 'DKA and prolonged fasting',
    explanationAr: 'DKA and prolonged fasting'
  },
  {
    id: 'q148',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'Leukocyte esterase on dipstick indicates:',
    questionAr: 'Leukocyte esterase on dipstick indicates:',
    type: 'multiple-choice',
    options: ['Glucosuria', 'Hematuria', 'Proteinuria', 'Pyuria'],
    optionsAr: ['Glucosuria', 'Hematuria', 'Proteinuria', 'Pyuria'],
    correctAnswer: 3,
    explanation: 'It indicates pus and acute inflammation.',
    explanationAr: 'It indicates pus and acute inflammation.'
  },
  {
    id: 'q149',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'The presence of blood in urine is called:',
    questionAr: 'The presence of blood in urine is called:',
    type: 'multiple-choice',
    options: ['Hematuria', 'Pyuria', 'Glucosuria', 'Proteinuria'],
    optionsAr: ['Hematuria', 'Pyuria', 'Glucosuria', 'Proteinuria'],
    correctAnswer: 0,
    explanation: 'Causes include glomerular damage, tumors, trauma, stones and infection (dipstick blood may also reflect hemoglobinuria in hemolysis).',
    explanationAr: 'Causes include glomerular damage, tumors, trauma, stones and infection (dipstick blood may also reflect hemoglobinuria in hemolysis).'
  },
  {
    id: 'q150',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'Which urine specimen is preferred for culture and sensitivity? ________',
    questionAr: 'Which urine specimen is preferred for culture and sensitivity? ________',
    type: 'fill-blank',
    options: ['Midstream clean-catch specimen'],
    optionsAr: ['Midstream clean-catch specimen'],
    correctAnswer: 0,
    explanation: 'Cleansing the urethral area and passing the first part of urine to the toilet significantly reduces contaminants entering the urine stream.',
    explanationAr: 'Cleansing the urethral area and passing the first part of urine to the toilet significantly reduces contaminants entering the urine stream.'
  },
  {
    id: 'q151',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'In 24-hour urine collection, the first morning urine is: ________',
    questionAr: 'In 24-hour urine collection, the first morning urine is: ________',
    type: 'fill-blank',
    options: ['Discarded'],
    optionsAr: ['Discarded'],
    correctAnswer: 0,
    explanation: 'Then all urine voided within 24 hours is collected in a large container containing a preservative and mixed gently each time (for chemical analysis and quantitative results).',
    explanationAr: 'Then all urine voided within 24 hours is collected in a large container containing a preservative and mixed gently each time (for chemical analysis and quantitative results).'
  },
  {
    id: 'q152',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'Urea is decreased in:',
    questionAr: 'Urea is decreased in:',
    type: 'multiple-choice',
    options: ['Urinary obstruction', 'Late pregnancy and starvation', 'High protein diet', 'Shock'],
    optionsAr: ['Urinary obstruction', 'Late pregnancy and starvation', 'High protein diet', 'Shock'],
    correctAnswer: 1,
    explanation: 'Normal urea is 20-40 mg/dl; it also falls with a low-protein diet and severe liver disease.',
    explanationAr: 'Normal urea is 20-40 mg/dl; it also falls with a low-protein diet and severe liver disease.'
  },
  {
    id: 'q153',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'Enumerate abnormal urine colors and their causes: ________',
    questionAr: 'Enumerate abnormal urine colors and their causes: ________',
    type: 'fill-blank',
    options: ['Colorless: diabetes and diuretics, Deep yellow: concentrated urine, or excess bile pigments (jaundice), Greenish: bacterial infection, Reddish: blood'],
    optionsAr: ['Colorless: diabetes and diuretics, Deep yellow: concentrated urine, or excess bile pigments (jaundice), Greenish: bacterial infection, Reddish: blood'],
    correctAnswer: 0,
    explanation: 'Normal color is pale yellow due to the pigments urochrome, urobilin and uroerythrin.',
    explanationAr: 'Normal color is pale yellow due to the pigments urochrome, urobilin and uroerythrin.'
  },
  {
    id: 'q154',
    image: '/biochemistry-quiz/questions/case19.jpg',
    question: 'If a urine sample cannot be delivered to the lab within an hour, it should be:',
    questionAr: 'If a urine sample cannot be delivered to the lab within an hour, it should be:',
    type: 'multiple-choice',
    options: ['Kept at room temperature', 'Refrigerated at about 4 C for no longer than 24 hours', 'Frozen', 'Heated'],
    optionsAr: ['Kept at room temperature', 'Refrigerated at about 4 C for no longer than 24 hours', 'Frozen', 'Heated'],
    correctAnswer: 1,
    explanation: 'Refrigerated at about 4 C for no longer than 24 hours',
    explanationAr: 'Refrigerated at about 4 C for no longer than 24 hours'
  },
];

// Case 20: The urine report (10 questions)
export const quizPart20: Question[] = [
  {
    id: 'q155',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'Enumerate the types of urine samples that can be collected: ________',
    questionAr: 'Enumerate the types of urine samples that can be collected: ________',
    type: 'fill-blank',
    options: ['Random specimen (most common; collected at any time), first morning (8-hour) specimen, fasting specimen (the second voided specimen after a period of fasting), 2-hour postprandial specimen (used for monitoring of glucose), 24-hour (timed) sample, midstream clean-catch specimen'],
    optionsAr: ['Random specimen (most common; collected at any time), first morning (8-hour) specimen, fasting specimen (the second voided specimen after a period of fasting), 2-hour postprandial specimen (used for monitoring of glucose), 24-hour (timed) sample, midstream clean-catch specimen'],
    correctAnswer: 0,
    explanation: 'The first morning specimen is the most concentrated (it stayed in the bladder for an extended period), which enhances detection of cellular elements and protein.',
    explanationAr: 'The first morning specimen is the most concentrated (it stayed in the bladder for an extended period), which enhances detection of cellular elements and protein.'
  },
  {
    id: 'q156',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'Urine analysis (the most easily performed test for evaluation of renal functions) is divided into:',
    questionAr: 'Urine analysis (the most easily performed test for evaluation of renal functions) is divided into:',
    type: 'multiple-choice',
    options: ['Physical and chemical examination only', 'Physical, chemical and microscopic examination', 'Microscopic only', 'Chemical and bacteriological only'],
    optionsAr: ['Physical and chemical examination only', 'Physical, chemical and microscopic examination', 'Microscopic only', 'Chemical and bacteriological only'],
    correctAnswer: 1,
    explanation: 'Physical: volume, color, odor, pH and specific gravity. Chemical (dipstick): protein, glucose, ketones, blood, bilirubin, urobilinogen, bile salts, leukocyte esterase and nitrite. Microscopic: cells, casts and crystals.',
    explanationAr: 'Physical: volume, color, odor, pH and specific gravity. Chemical (dipstick): protein, glucose, ketones, blood, bilirubin, urobilinogen, bile salts, leukocyte esterase and nitrite. Microscopic: cells, casts and crystals.'
  },
  {
    id: 'q157',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'The composition of urine is:',
    questionAr: 'The composition of urine is:',
    type: 'multiple-choice',
    options: ['95% water and 5% solids', '80% water and 20% solids', '99% water and 1% solids', '50% each'],
    optionsAr: ['95% water and 5% solids', '80% water and 20% solids', '99% water and 1% solids', '50% each'],
    correctAnswer: 0,
    explanation: 'About 95-96% water and about 5% solids (about 50 g/day): inorganic salts (mainly NaCl, 15 g/day) and organic compounds (35 g/day): NPN compounds (urea 25 g/day, uric acid 0.6 g/day, creatine and creatinine 1.4 g/day), organic acids (citric, lactic, aromatic), sugars (pentoses, glucuronic acid), and small amounts of enzymes and hormones. Urea and uric acid are the main solids excreted; increased solids increase urination.',
    explanationAr: 'About 95-96% water and about 5% solids (about 50 g/day): inorganic salts (mainly NaCl, 15 g/day) and organic compounds (35 g/day): NPN compounds (urea 25 g/day, uric acid 0.6 g/day, creatine and creatinine 1.4 g/day), organic acids (citric, lactic, aromatic), sugars (pentoses, glucuronic acid), and small amounts of enzymes and hormones. Urea and uric acid are the main solids excreted; increased solids increase urination.'
  },
  {
    id: 'q158',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'What are the NPN (non-protein nitrogenous) compounds?',
    questionAr: 'What are the NPN (non-protein nitrogenous) compounds?',
    type: 'multiple-choice',
    options: ['All nitrogen constituents of blood except protein', 'All plasma proteins', 'Only urea and uric acid', 'All amino acids of tissues'],
    optionsAr: ['All nitrogen constituents of blood except protein', 'All plasma proteins', 'Only urea and uric acid', 'All amino acids of tissues'],
    correctAnswer: 0,
    explanation: 'They are: urea, uric acid, ammonia, amino acids, and creatine and creatinine.',
    explanationAr: 'They are: urea, uric acid, ammonia, amino acids, and creatine and creatinine.'
  },
  {
    id: 'q159',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'Urine formation involves three processes. Filtration, selective reabsorption and secretion are done by, respectively:',
    questionAr: 'Urine formation involves three processes. Filtration, selective reabsorption and secretion are done by, respectively:',
    type: 'multiple-choice',
    options: ['Tubules, glomeruli, tubules', 'Glomeruli, tubules, tubules', 'Glomeruli, tubules, glomeruli', 'Tubules, tubules, glomeruli'],
    optionsAr: ['Tubules, glomeruli, tubules', 'Glomeruli, tubules, tubules', 'Glomeruli, tubules, glomeruli', 'Tubules, tubules, glomeruli'],
    correctAnswer: 1,
    explanation: 'Reabsorption: water, salts, glucose and amino acids. Secretion: K, uric acid, organic acids and H ions.',
    explanationAr: 'Reabsorption: water, salts, glucose and amino acids. Secretion: K, uric acid, organic acids and H ions.'
  },
  {
    id: 'q160',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'Plenty of pus cells in urine means:',
    questionAr: 'Plenty of pus cells in urine means:',
    type: 'multiple-choice',
    options: ['Kidney stones', 'Inflammation or infection along the urinary or genital tract', 'Diabetes mellitus', 'Glomerular damage only'],
    optionsAr: ['Kidney stones', 'Inflammation or infection along the urinary or genital tract', 'Diabetes mellitus', 'Glomerular damage only'],
    correctAnswer: 1,
    explanation: 'WBCs in high numbers indicate inflammation/infection; this urine also shows leukocyte esterase positive (pyuria) with nitrite positive; a midstream urine specimen is the preferred sample for culture and sensitivity testing.',
    explanationAr: 'WBCs in high numbers indicate inflammation/infection; this urine also shows leukocyte esterase positive (pyuria) with nitrite positive; a midstream urine specimen is the preferred sample for culture and sensitivity testing.'
  },
  {
    id: 'q161',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'Casts in urine indicate:',
    questionAr: 'Casts in urine indicate:',
    type: 'multiple-choice',
    options: ['Normal finding', 'Kidney disease', 'Diabetes only', 'Liver disease'],
    optionsAr: ['Normal finding', 'Kidney disease', 'Diabetes only', 'Liver disease'],
    correctAnswer: 1,
    explanation: 'Casts are cylindrical aggregations of particles that form in the distal nephron, dislodge and pass into urine.',
    explanationAr: 'Casts are cylindrical aggregations of particles that form in the distal nephron, dislodge and pass into urine.'
  },
  {
    id: 'q162',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'Bilirubin appears in urine (bilirubinuria) when:',
    questionAr: 'Bilirubin appears in urine (bilirubinuria) when:',
    type: 'multiple-choice',
    options: ['Serum indirect bilirubin is increased', 'Serum direct (conjugated) bilirubin is increased', 'Hemolysis occurs', 'Albumin is lost'],
    optionsAr: ['Serum indirect bilirubin is increased', 'Serum direct (conjugated) bilirubin is increased', 'Hemolysis occurs', 'Albumin is lost'],
    correctAnswer: 1,
    explanation: 'Unconjugated bilirubin is albumin-bound and water-insoluble, so it does not appear in urine (urine bilirubin is negative in hemolytic jaundice).',
    explanationAr: 'Unconjugated bilirubin is albumin-bound and water-insoluble, so it does not appear in urine (urine bilirubin is negative in hemolytic jaundice).'
  },
  {
    id: 'q163',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'The glucose dipstick:',
    questionAr: 'The glucose dipstick:',
    type: 'multiple-choice',
    options: ['Detects all sugars', 'Detects glucose only, after the renal threshold (180 mg/dl) is passed', 'Detects glucose and proteins', 'Works below the renal threshold'],
    optionsAr: ['Detects all sugars', 'Detects glucose only, after the renal threshold (180 mg/dl) is passed', 'Detects glucose and proteins', 'Works below the renal threshold'],
    correctAnswer: 1,
    explanation: 'Significance: diabetes mellitus and renal glycosuria; limitation: it only measures glucose and not other sugars.',
    explanationAr: 'Significance: diabetes mellitus and renal glycosuria; limitation: it only measures glucose and not other sugars.'
  },
  {
    id: 'q164',
    image: '/biochemistry-quiz/questions/case20.jpg',
    question: 'Normal urine volume is 1-2.5 L/day. Oliguria, anuria and polyuria are, respectively:',
    questionAr: 'Normal urine volume is 1-2.5 L/day. Oliguria, anuria and polyuria are, respectively:',
    type: 'multiple-choice',
    options: ['Less than 400, less than 100, more than 2500 ml/day', 'Less than 100, less than 400, more than 1500', 'More than 2500, less than 400, less than 100', 'Less than 500, less than 200, more than 2000'],
    optionsAr: ['Less than 400, less than 100, more than 2500 ml/day', 'Less than 100, less than 400, more than 1500', 'More than 2500, less than 400, less than 100', 'Less than 500, less than 200, more than 2000'],
    correctAnswer: 0,
    explanation: 'Oliguria: dehydration, shock and renal failure. Polyuria: increased water ingestion and DM. Anuria: renal failure.',
    explanationAr: 'Oliguria: dehydration, shock and renal failure. Polyuria: increased water ingestion and DM. Anuria: renal failure.'
  },
];

// Case 21: Blood tests of renal function and tumor markers (15 questions)
export const quizPart21: Question[] = [
  {
    id: 'q165',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Blood markers of renal function (routine blood analysis) include:',
    questionAr: 'Blood markers of renal function (routine blood analysis) include:',
    type: 'multiple-choice',
    options: ['Creatinine, urea, uric acid and electrolytes', 'ALT, AST and ALP', 'Glucose and ketones only', 'Bilirubin and albumin only'],
    optionsAr: ['Creatinine, urea, uric acid and electrolytes', 'ALT, AST and ALP', 'Glucose and ketones only', 'Bilirubin and albumin only'],
    correctAnswer: 0,
    explanation: 'They are substances normally excreted by the kidney; their blood level increases in kidney dysfunction.',
    explanationAr: 'They are substances normally excreted by the kidney; their blood level increases in kidney dysfunction.'
  },
  {
    id: 'q166',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Mention normal blood urea and define azotemia. ________',
    questionAr: 'Mention normal blood urea and define azotemia. ________',
    type: 'fill-blank',
    options: ['Normal blood urea (BUN) is 20-40 mg/dl'],
    optionsAr: ['Normal blood urea (BUN) is 20-40 mg/dl'],
    correctAnswer: 0,
    explanation: 'Azotemia is increased BUN. Urea is a non-toxic end product of protein (amino acid) breakdown and a sensitive indicator of renal disease.',
    explanationAr: 'Azotemia is increased BUN. Urea is a non-toxic end product of protein (amino acid) breakdown and a sensitive indicator of renal disease.'
  },
  {
    id: 'q167',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Enumerate the causes of azotemia (increased blood urea): ________',
    questionAr: 'Enumerate the causes of azotemia (increased blood urea): ________',
    type: 'fill-blank',
    options: ['Increased protein catabolism: increased dietary protein; severe stress (MI, fever); hypersecretion of adrenal steroids; injection of corticosteroids, Impaired renal function: shock and renal hypoperfusion; acute tubular necrosis; obstruction of urinary flow'],
    optionsAr: ['Increased protein catabolism: increased dietary protein; severe stress (MI, fever); hypersecretion of adrenal steroids; injection of corticosteroids, Impaired renal function: shock and renal hypoperfusion; acute tubular necrosis; obstruction of urinary flow'],
    correctAnswer: 0,
    explanation: 'Increased protein catabolism: increased dietary protein; severe stress (MI, fever); hypersecretion of adrenal steroids; injection of corticosteroids, Impaired renal function: shock and renal hypoperfusion; acute tubular necrosis; obstruction of urinary flow',
    explanationAr: 'Increased protein catabolism: increased dietary protein; severe stress (MI, fever); hypersecretion of adrenal steroids; injection of corticosteroids, Impaired renal function: shock and renal hypoperfusion; acute tubular necrosis; obstruction of urinary flow'
  },
  {
    id: 'q168',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Serum urea is decreased in:',
    questionAr: 'Serum urea is decreased in:',
    type: 'multiple-choice',
    options: ['Upper GI bleeding', 'Dehydration', 'Severe liver disease', 'High protein diets'],
    optionsAr: ['Upper GI bleeding', 'Dehydration', 'Severe liver disease', 'High protein diets'],
    correctAnswer: 2,
    explanation: 'Urea is made in the liver; it also falls in late pregnancy, starvation and low-protein diet.',
    explanationAr: 'Urea is made in the liver; it also falls in late pregnancy, starvation and low-protein diet.'
  },
  {
    id: 'q169',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'A post-renal cause that increases serum urea is:',
    questionAr: 'A post-renal cause that increases serum urea is:',
    type: 'multiple-choice',
    options: ['Bladder tumor', 'Nephrosis', 'Malignant hypertension', 'AGN'],
    optionsAr: ['Bladder tumor', 'Nephrosis', 'Malignant hypertension', 'AGN'],
    correctAnswer: 0,
    explanation: 'It obstructs the urinary flow (post-renal cause).',
    explanationAr: 'It obstructs the urinary flow (post-renal cause).'
  },
  {
    id: 'q170',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Why is plasma creatinine preferred over urea as a renal function test? ________',
    questionAr: 'Why is plasma creatinine preferred over urea as a renal function test? ________',
    type: 'fill-blank',
    options: ['Creatinine is the breakdown product of creatine-phosphate in muscle, released at a steady rate depending on muscle mass (females produce less than males), so its level does not depend on diet. It is the most reliable simple biochemical test of glomerular function, more sensitive and specific than BUN, and is inversely related to GFR'],
    optionsAr: ['Creatinine is the breakdown product of creatine-phosphate in muscle, released at a steady rate depending on muscle mass (females produce less than males), so its level does not depend on diet. It is the most reliable simple biochemical test of glomerular function, more sensitive and specific than BUN, and is inversely related to GFR'],
    correctAnswer: 0,
    explanation: 'Creatinine is released at a steady rate depending on muscle mass, so its level does not depend on diet. It is more sensitive and specific than BUN, and is inversely related to GFR.',
    explanationAr: 'Creatinine is released at a steady rate depending on muscle mass, so its level does not depend on diet. It is more sensitive and specific than BUN, and is inversely related to GFR.'
  },
  {
    id: 'q171',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'According to the National Kidney Foundation, the serum creatinine indicating a kidney problem in males is:',
    questionAr: 'According to the National Kidney Foundation, the serum creatinine indicating a kidney problem in males is:',
    type: 'multiple-choice',
    options: ['0.5 mg/dL', '0.7 mg/dL', 'More than 1.4 mg/dL', '1 mg/dL'],
    optionsAr: ['0.5 mg/dL', '0.7 mg/dL', 'More than 1.4 mg/dL', '1 mg/dL'],
    correctAnswer: 2,
    explanation: 'More than 1.4 mg/dL',
    explanationAr: 'More than 1.4 mg/dL'
  },
  {
    id: 'q172',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Define creatinine clearance and mention the normal values. ________',
    questionAr: 'Define creatinine clearance and mention the normal values. ________',
    type: 'fill-blank',
    options: ['Creatinine clearance is the volume of plasma completely cleared of creatinine by the kidneys per minute: CCr = (Ucr x V) / Pcr. Normal: male 85-'],
    optionsAr: ['Creatinine clearance is the volume of plasma completely cleared of creatinine by the kidneys per minute: CCr = (Ucr x V) / Pcr. Normal: male 85-'],
    correctAnswer: 0,
    explanation: '125, female 75-115 ml/min (overall 90-120) It is performed on a 24-hour urine specimen plus a blood specimen taken within the collection period. It helps estimate GFR; as kidney disease worsens, the GFR number goes down.',
    explanationAr: '125, female 75-115 ml/min (overall 90-120) It is performed on a 24-hour urine specimen plus a blood specimen taken within the collection period. It helps estimate GFR; as kidney disease worsens, the GFR number goes down.'
  },
  {
    id: 'q173',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Glomerular function tests include:',
    questionAr: 'Glomerular function tests include:',
    type: 'multiple-choice',
    options: ['Urine concentration test', 'Dilution test', 'Acidification test', 'Clearance test'],
    optionsAr: ['Urine concentration test', 'Dilution test', 'Acidification test', 'Clearance test'],
    correctAnswer: 3,
    explanation: 'Clearance test',
    explanationAr: 'Clearance test'
  },
  {
    id: 'q174',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'True or false: the most commonly used endogenous marker for assessment of glomerular function is creatinine.',
    questionAr: 'True or false: the most commonly used endogenous marker for assessment of glomerular function is creatinine.',
    type: 'true-false',
    options: ['True', 'False'],
    optionsAr: ['True', 'False'],
    correctAnswer: 0,
    explanation: 'True',
    explanationAr: 'True'
  },
  {
    id: 'q175',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'True or false: measurement of serum urea is used to assay the tubular function of the kidney.',
    questionAr: 'True or false: measurement of serum urea is used to assay the tubular function of the kidney.',
    type: 'true-false',
    options: ['True', 'False'],
    optionsAr: ['True', 'False'],
    correctAnswer: 1,
    explanation: 'Urea reflects glomerular filtration and pre-renal/perfusion factors, not tubular function.',
    explanationAr: 'Urea reflects glomerular filtration and pre-renal/perfusion factors, not tubular function.'
  },
  {
    id: 'q176',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'True or false: acute renal failure is diagnosed when serum creatinine increases by 0.5 mg/dL or more within 2 weeks or less.',
    questionAr: 'True or false: acute renal failure is diagnosed when serum creatinine increases by 0.5 mg/dL or more within 2 weeks or less.',
    type: 'true-false',
    options: ['True', 'False'],
    optionsAr: ['True', 'False'],
    correctAnswer: 0,
    explanation: 'True',
    explanationAr: 'True'
  },
  {
    id: 'q177',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'True or false: in chronic kidney disease sodium is decreased and potassium is increased; phosphate is decreased. ________',
    questionAr: 'True or false: in chronic kidney disease sodium is decreased and potassium is increased; phosphate is decreased. ________',
    type: 'fill-blank',
    options: ['The first statement is true; the second is false'],
    optionsAr: ['The first statement is true; the second is false'],
    correctAnswer: 0,
    explanation: 'The first statement about sodium and potassium is true; the second statement about phosphate is false.',
    explanationAr: 'The first statement about sodium and potassium is true; the second statement about phosphate is false.'
  },
  {
    id: 'q178',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Classify tumor markers according to their biochemical properties and functionality: ________',
    questionAr: 'Classify tumor markers according to their biochemical properties and functionality: ________',
    type: 'fill-blank',
    options: ['Oncofetal proteins (e.g., alpha-fetoprotein), hormones, enzymes, tumor-associated antigens, special proteins, tissue-bound receptors, genes'],
    optionsAr: ['Oncofetal proteins (e.g., alpha-fetoprotein), hormones, enzymes, tumor-associated antigens, special proteins, tissue-bound receptors, genes'],
    correctAnswer: 0,
    explanation: 'Oncofetal proteins (e.g., alpha-fetoprotein), hormones, enzymes, tumor-associated antigens, special proteins, tissue-bound receptors, genes',
    explanationAr: 'Oncofetal proteins (e.g., alpha-fetoprotein), hormones, enzymes, tumor-associated antigens, special proteins, tissue-bound receptors, genes'
  },
  {
    id: 'q179',
    image: '/biochemistry-quiz/questions/case21.jpg',
    question: 'Give one tumor marker of hepatocellular carcinoma. ________',
    questionAr: 'Give one tumor marker of hepatocellular carcinoma. ________',
    type: 'fill-blank',
    options: ['Alpha-fetoprotein'],
    optionsAr: ['Alpha-fetoprotein'],
    correctAnswer: 0,
    explanation: 'Increased in 80-90% of cases.',
    explanationAr: 'Increased in 80-90% of cases.'
  },
];

// Case 22: Cramps after milk (Hamed) (6 questions)
export const quizPart22: Question[] = [
  {
    id: 'q180',
    image: '/biochemistry-quiz/questions/case22.jpg',
    question: 'What is your provisional diagnosis? ________',
    questionAr: 'What is your provisional diagnosis? ________',
    type: 'fill-blank',
    options: ['Lactose intolerance'],
    optionsAr: ['Lactose intolerance'],
    correctAnswer: 0,
    explanation: 'A disease associated with impaired absorption (lactase deficiency) — item IV of the lecture\'s inborn errors of carbohydrate metabolism.',
    explanationAr: 'A disease associated with impaired absorption (lactase deficiency) — item IV of the lecture\'s inborn errors of carbohydrate metabolism.'
  },
  {
    id: 'q181',
    image: '/biochemistry-quiz/questions/case22.jpg',
    question: 'What foods should be avoided in this condition? ________',
    questionAr: 'What foods should be avoided in this condition? ________',
    type: 'fill-blank',
    options: ['Milk and dairy products'],
    optionsAr: ['Milk and dairy products'],
    correctAnswer: 0,
    explanation: 'Or take medicines containing the lactase enzyme before eating them.',
    explanationAr: 'Or take medicines containing the lactase enzyme before eating them.'
  },
  {
    id: 'q182',
    image: '/biochemistry-quiz/questions/case22.jpg',
    question: 'In the lecture\'s classification of IEM of carbohydrate metabolism, lactose intolerance (lactase deficiency) is listed as:',
    questionAr: 'In the lecture\'s classification of IEM of carbohydrate metabolism, lactose intolerance (lactase deficiency) is listed as:',
    type: 'multiple-choice',
    options: ['A disease associated with impaired absorption', 'A glycogen storage disease', 'A pentose phosphate pathway defect', 'A pyruvate kinase deficiency'],
    optionsAr: ['A disease associated with impaired absorption', 'A glycogen storage disease', 'A pentose phosphate pathway defect', 'A pyruvate kinase deficiency'],
    correctAnswer: 0,
    explanation: 'The lecture\'s four carbohydrate groups: glycogen storage diseases, pyruvate kinase deficiency (hemolytic anemia), favism (G6PD deficiency) and impaired absorption — lactose intolerance (lactase deficiency).',
    explanationAr: 'The lecture\'s four carbohydrate groups: glycogen storage diseases, pyruvate kinase deficiency (hemolytic anemia), favism (G6PD deficiency) and impaired absorption — lactose intolerance (lactase deficiency).'
  },
  {
    id: 'q183',
    image: '/biochemistry-quiz/questions/case22.jpg',
    question: 'Inborn errors of carbohydrate metabolism include all of the following EXCEPT:',
    questionAr: 'Inborn errors of carbohydrate metabolism include all of the following EXCEPT:',
    type: 'multiple-choice',
    options: ['Von Gierke disease', 'Favism', 'Lactose intolerance', 'Hyperammonemia'],
    optionsAr: ['Von Gierke disease', 'Favism', 'Lactose intolerance', 'Hyperammonemia'],
    correctAnswer: 3,
    explanation: 'Hyperammonemia belongs to the IEM of protein and amino acid metabolism (with PKU and albinism). People with lactose intolerance may need to avoid dairy products or take medicines containing the lactase enzyme.',
    explanationAr: 'Hyperammonemia belongs to the IEM of protein and amino acid metabolism (with PKU and albinism). People with lactose intolerance may need to avoid dairy products or take medicines containing the lactase enzyme.'
  },
  {
    id: 'q184',
    image: '/biochemistry-quiz/questions/case22.jpg',
    question: 'Enumerate inborn errors of carbohydrate metabolism: ________',
    questionAr: 'Enumerate inborn errors of carbohydrate metabolism: ________',
    type: 'fill-blank',
    options: ['Favism (G6PD deficiency), lactose intolerance (lactase deficiency), glycogen storage disease (Von Gierke) and pyruvate kinase deficiency (also galactosemia and fructose intolerance)'],
    optionsAr: ['Favism (G6PD deficiency), lactose intolerance (lactase deficiency), glycogen storage disease (Von Gierke) and pyruvate kinase deficiency (also galactosemia and fructose intolerance)'],
    correctAnswer: 0,
    explanation: 'Favism (G6PD deficiency), lactose intolerance (lactase deficiency), glycogen storage disease (Von Gierke) and pyruvate kinase deficiency (also galactosemia and fructose intolerance)',
    explanationAr: 'Favism (G6PD deficiency), lactose intolerance (lactase deficiency), glycogen storage disease (Von Gierke) and pyruvate kinase deficiency (also galactosemia and fructose intolerance)'
  },
  {
    id: 'q185',
    image: '/biochemistry-quiz/questions/case22.jpg',
    question: 'Enumerate inborn errors of amino acid metabolism: ________',
    questionAr: 'Enumerate inborn errors of amino acid metabolism: ________',
    type: 'fill-blank',
    options: ['Hyperammonemia, phenylketonuria (PKU), albinism'],
    optionsAr: ['Hyperammonemia, phenylketonuria (PKU), albinism'],
    correctAnswer: 0,
    explanation: 'The lecture\'s list is hyperammonemia, PKU and albinism; the catabolic-pathway slide also shows alkaptonuria (homogentisate 1,2-dioxygenase deficiency).',
    explanationAr: 'The lecture\'s list is hyperammonemia, PKU and albinism; the catabolic-pathway slide also shows alkaptonuria (homogentisate 1,2-dioxygenase deficiency).'
  },
];

// Case 23: Doll-like face infant (5 questions)
export const quizPart23: Question[] = [
  {
    id: 'q186',
    image: '/biochemistry-quiz/questions/case23.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Von Gierke disease'],
    optionsAr: ['Von Gierke disease'],
    correctAnswer: 0,
    explanation: 'The classical hepatorenal glycogen storage disease (type I).',
    explanationAr: 'The classical hepatorenal glycogen storage disease (type I).'
  },
  {
    id: 'q187',
    image: '/biochemistry-quiz/questions/case23.jpg',
    question: 'The deficient enzyme is:',
    questionAr: 'The deficient enzyme is:',
    type: 'multiple-choice',
    options: ['Glucose-6-phosphatase', 'Pyruvate kinase', 'Glucose-6-phosphate dehydrogenase', 'Lactase'],
    optionsAr: ['Glucose-6-phosphatase', 'Pyruvate kinase', 'Glucose-6-phosphate dehydrogenase', 'Lactase'],
    correctAnswer: 0,
    explanation: 'Phosphatase here; dehydrogenase in favism.',
    explanationAr: 'Phosphatase here; dehydrogenase in favism.'
  },
  {
    id: 'q188',
    image: '/biochemistry-quiz/questions/case23.jpg',
    question: 'Mention its features: ________',
    questionAr: 'Mention its features: ________',
    type: 'fill-blank',
    options: ['Fasting hypoglycemia, lactic acidemia, hyperlipidemia, hyperuricemia (with gouty arthritis)'],
    optionsAr: ['Fasting hypoglycemia, lactic acidemia, hyperlipidemia, hyperuricemia (with gouty arthritis)'],
    correctAnswer: 0,
    explanation: 'Fasting hypoglycemia, lactic acidemia, hyperlipidemia, hyperuricemia (with gouty arthritis)',
    explanationAr: 'Fasting hypoglycemia, lactic acidemia, hyperlipidemia, hyperuricemia (with gouty arthritis)'
  },
  {
    id: 'q189',
    image: '/biochemistry-quiz/questions/case23.jpg',
    question: 'Pyruvate kinase deficiency causes:',
    questionAr: 'Pyruvate kinase deficiency causes:',
    type: 'multiple-choice',
    options: ['Mental retardation only', 'Albinism', 'Gout', 'Hemolytic anemia'],
    optionsAr: ['Mental retardation only', 'Albinism', 'Gout', 'Hemolytic anemia'],
    correctAnswer: 3,
    explanation: 'Failure of the pyruvate kinase reaction decreases ATP production, leading to hemolysis of red cells, which depend completely on glycolysis for ATP.',
    explanationAr: 'Failure of the pyruvate kinase reaction decreases ATP production, leading to hemolysis of red cells, which depend completely on glycolysis for ATP.'
  },
  {
    id: 'q190',
    image: '/biochemistry-quiz/questions/case23.jpg',
    question: 'Glycogen storage diseases are:',
    questionAr: 'Glycogen storage diseases are:',
    type: 'multiple-choice',
    options: ['Acquired liver diseases', 'A group of diseases resulting from genetic defects of certain enzymes', 'Immune disorders', 'Infectious diseases'],
    optionsAr: ['Acquired liver diseases', 'A group of diseases resulting from genetic defects of certain enzymes', 'Immune disorders', 'Infectious diseases'],
    correctAnswer: 1,
    explanation: 'A group of diseases resulting from genetic defects of certain enzymes',
    explanationAr: 'A group of diseases resulting from genetic defects of certain enzymes'
  },
];

// Case 24: Child failing to walk and talk (5 questions)
export const quizPart24: Question[] = [
  {
    id: 'q191',
    image: '/biochemistry-quiz/questions/case24.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['PKU'],
    optionsAr: ['PKU'],
    correctAnswer: 0,
    explanation: 'The most common clinically significant inborn error of amino acid metabolism (of phenylalanine metabolism). Untreated patients show symptoms by the age of one year.',
    explanationAr: 'The most common clinically significant inborn error of amino acid metabolism (of phenylalanine metabolism). Untreated patients show symptoms by the age of one year.'
  },
  {
    id: 'q192',
    image: '/biochemistry-quiz/questions/case24.jpg',
    question: 'The deficient enzyme is:',
    questionAr: 'The deficient enzyme is:',
    type: 'multiple-choice',
    options: ['Tyrosinase', 'Homogentisate oxidase', 'Tyrosine aminotransferase', 'Phenylalanine hydroxylase'],
    optionsAr: ['Tyrosinase', 'Homogentisate oxidase', 'Tyrosine aminotransferase', 'Phenylalanine hydroxylase'],
    correctAnswer: 3,
    explanation: 'Phenylalanine cannot be converted to tyrosine; phenylalanine and its metabolites inhibit the uptake of other amino acids by the brain, leading to mental retardation.',
    explanationAr: 'Phenylalanine cannot be converted to tyrosine; phenylalanine and its metabolites inhibit the uptake of other amino acids by the brain, leading to mental retardation.'
  },
  {
    id: 'q193',
    image: '/biochemistry-quiz/questions/case24.jpg',
    question: 'When is newborn screening for PKU done? ________',
    questionAr: 'When is newborn screening for PKU done? ________',
    type: 'fill-blank',
    options: ['Within the first week of life, by measuring blood phenylalanine twice: the first time after birth and the second time 48 hours after feeding milk (taking protein)'],
    optionsAr: ['Within the first week of life, by measuring blood phenylalanine twice: the first time after birth and the second time 48 hours after feeding milk (taking protein)'],
    correctAnswer: 0,
    explanation: 'Screening is done within the first week of life by measuring blood phenylalanine twice: after birth and 48 hours after feeding milk.',
    explanationAr: 'Screening is done within the first week of life by measuring blood phenylalanine twice: after birth and 48 hours after feeding milk.'
  },
  {
    id: 'q194',
    image: '/biochemistry-quiz/questions/case24.jpg',
    question: 'What is the treatment? ________',
    questionAr: 'What is the treatment? ________',
    type: 'fill-blank',
    options: ['A milk formula low in phenylalanine and rich in tyrosine'],
    optionsAr: ['A milk formula low in phenylalanine and rich in tyrosine'],
    correctAnswer: 0,
    explanation: 'A milk formula low in phenylalanine and rich in tyrosine',
    explanationAr: 'A milk formula low in phenylalanine and rich in tyrosine'
  },
  {
    id: 'q195',
    image: '/biochemistry-quiz/questions/case24.jpg',
    question: 'Mention the CNS symptoms of PKU: ________',
    questionAr: 'Mention the CNS symptoms of PKU: ________',
    type: 'fill-blank',
    options: ['Tremors and convulsions, failure to walk and talk, hyperactivity and agitation'],
    optionsAr: ['Tremors and convulsions, failure to walk and talk, hyperactivity and agitation'],
    correctAnswer: 0,
    explanation: 'Tremors and convulsions, failure to walk and talk, hyperactivity and agitation',
    explanationAr: 'Tremors and convulsions, failure to walk and talk, hyperactivity and agitation'
  },
];

// Case 25: White hair and skin (5 questions)
export const quizPart25: Question[] = [
  {
    id: 'q196',
    image: '/biochemistry-quiz/questions/case25.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Albinism'],
    optionsAr: ['Albinism'],
    correctAnswer: 0,
    explanation: 'A defect in tyrosine metabolism (deficiency of tyrosinase activity) results in deficiency of melanin production, i.e., partial or full absence of pigment (hypomelanosis) from skin, hair and eyes.',
    explanationAr: 'A defect in tyrosine metabolism (deficiency of tyrosinase activity) results in deficiency of melanin production, i.e., partial or full absence of pigment (hypomelanosis) from skin, hair and eyes.'
  },
  {
    id: 'q197',
    image: '/biochemistry-quiz/questions/case25.jpg',
    question: 'The deficient enzyme is:',
    questionAr: 'The deficient enzyme is:',
    type: 'multiple-choice',
    options: ['Lactase', 'Tyrosinase', 'Glucose-6-phosphatase', 'Phenylalanine hydroxylase'],
    optionsAr: ['Lactase', 'Tyrosinase', 'Glucose-6-phosphatase', 'Phenylalanine hydroxylase'],
    correctAnswer: 1,
    explanation: 'Without tyrosinase there is no melanin.',
    explanationAr: 'Without tyrosinase there is no melanin.'
  },
  {
    id: 'q198',
    image: '/biochemistry-quiz/questions/case25.jpg',
    question: 'Alkaptonuria is due to deficiency of:',
    questionAr: 'Alkaptonuria is due to deficiency of:',
    type: 'multiple-choice',
    options: ['Pyruvate kinase', 'Phenylalanine hydroxylase', 'Tyrosinase', 'Homogentisate 1,2-dioxygenase'],
    optionsAr: ['Pyruvate kinase', 'Phenylalanine hydroxylase', 'Tyrosinase', 'Homogentisate 1,2-dioxygenase'],
    correctAnswer: 3,
    explanation: 'Homogentisic acid accumulates (in the catabolic pathway of phenylalanine and tyrosine).',
    explanationAr: 'Homogentisic acid accumulates (in the catabolic pathway of phenylalanine and tyrosine).'
  },
  {
    id: 'q199',
    image: '/biochemistry-quiz/questions/case25.jpg',
    question: 'Mention modes of inheritance in IEM: ________',
    questionAr: 'Mention modes of inheritance in IEM: ________',
    type: 'fill-blank',
    options: ['Autosomal recessive, autosomal dominant, X-linked'],
    optionsAr: ['Autosomal recessive, autosomal dominant, X-linked'],
    correctAnswer: 0,
    explanation: 'Autosomal recessive, autosomal dominant, X-linked',
    explanationAr: 'Autosomal recessive, autosomal dominant, X-linked'
  },
  {
    id: 'q200',
    image: '/biochemistry-quiz/questions/case25.jpg',
    question: 'Outline the management of IEM: ________',
    questionAr: 'Outline the management of IEM: ________',
    type: 'fill-blank',
    options: ['Restriction of the offending substance (phenylalanine in PKU, galactose in galactosemia, fructose in fructose intolerance, proteins in organic acidemia), co-enzyme treatment, replacement of the deficient enzyme, genetic counseling and family support, bone marrow, cord blood or stem cell transplant, liver transplant, gene therapy'],
    optionsAr: ['Restriction of the offending substance (phenylalanine in PKU, galactose in galactosemia, fructose in fructose intolerance, proteins in organic acidemia), co-enzyme treatment, replacement of the deficient enzyme, genetic counseling and family support, bone marrow, cord blood or stem cell transplant, liver transplant, gene therapy'],
    correctAnswer: 0,
    explanation: 'Restriction of the offending substance (phenylalanine in PKU, galactose in galactosemia, fructose in fructose intolerance, proteins in organic acidemia), co-enzyme treatment, replacement of the deficient enzyme, genetic counseling and family support, bone marrow, cord blood or stem cell transplant, liver transplant, gene therapy',
    explanationAr: 'Restriction of the offending substance (phenylalanine in PKU, galactose in galactosemia, fructose in fructose intolerance, proteins in organic acidemia), co-enzyme treatment, replacement of the deficient enzyme, genetic counseling and family support, bone marrow, cord blood or stem cell transplant, liver transplant, gene therapy'
  },
];

// Case 26: High ammonia newborn (5 questions)
export const quizPart26: Question[] = [
  {
    id: 'q201',
    image: '/biochemistry-quiz/questions/case26.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Hyperammonemia'],
    optionsAr: ['Hyperammonemia'],
    correctAnswer: 0,
    explanation: 'The hereditary type is due to urea cycle enzyme defects; the acquired type is due to liver disease. It is common in patients with hepatic failure and kidney failure.',
    explanationAr: 'The hereditary type is due to urea cycle enzyme defects; the acquired type is due to liver disease. It is common in patients with hepatic failure and kidney failure.'
  },
  {
    id: 'q202',
    image: '/biochemistry-quiz/questions/case26.jpg',
    question: 'Normal serum ammonia level is:',
    questionAr: 'Normal serum ammonia level is:',
    type: 'multiple-choice',
    options: ['100-200 µmol/L', '500-1000 µmol/L', 'More than 1000 µmol/L', '5-50 µmol/L'],
    optionsAr: ['100-200 µmol/L', '500-1000 µmol/L', 'More than 1000 µmol/L', '5-50 µmol/L'],
    correctAnswer: 3,
    explanation: 'When liver function is compromised, blood levels may exceed 1000 µmol/L.',
    explanationAr: 'When liver function is compromised, blood levels may exceed 1000 µmol/L.'
  },
  {
    id: 'q203',
    image: '/biochemistry-quiz/questions/case26.jpg',
    question: 'Mention symptoms: ________',
    questionAr: 'Mention symptoms: ________',
    type: 'fill-blank',
    options: ['Tremor, vomiting, cerebral edema, blurred vision, slurred speech'],
    optionsAr: ['Tremor, vomiting, cerebral edema, blurred vision, slurred speech'],
    correctAnswer: 0,
    explanation: 'Ammonia is toxic to the central nervous system; at very high concentrations it can be lethal.',
    explanationAr: 'Ammonia is toxic to the central nervous system; at very high concentrations it can be lethal.'
  },
  {
    id: 'q204',
    image: '/biochemistry-quiz/questions/case26.jpg',
    question: 'What is the treatment?: ________',
    questionAr: 'What is the treatment?: ________',
    type: 'fill-blank',
    options: ['Limiting dietary proteins, administering compounds that bind to amino acids so they are excreted in urine'],
    optionsAr: ['Limiting dietary proteins, administering compounds that bind to amino acids so they are excreted in urine'],
    correctAnswer: 0,
    explanation: 'Limiting dietary proteins, administering compounds that bind to amino acids so they are excreted in urine',
    explanationAr: 'Limiting dietary proteins, administering compounds that bind to amino acids so they are excreted in urine'
  },
  {
    id: 'q205',
    image: '/biochemistry-quiz/questions/case26.jpg',
    question: 'Give an example of a disorder of lipid (lipoprotein) metabolism. ________',
    questionAr: 'Give an example of a disorder of lipid (lipoprotein) metabolism. ________',
    type: 'fill-blank',
    options: ['Familial hypercholesterolemia (a hyperlipoproteinemia)'],
    optionsAr: ['Familial hypercholesterolemia (a hyperlipoproteinemia)'],
    correctAnswer: 0,
    explanation: 'Hypolipoproteinemias also exist, e.g., hypobetalipoproteinemia and familial alpha-lipoprotein deficiency.',
    explanationAr: 'Hypolipoproteinemias also exist, e.g., hypobetalipoproteinemia and familial alpha-lipoprotein deficiency.'
  },
];

// Case 27: A metabolic emergency (6 questions)
export const quizPart27: Question[] = [
  {
    id: 'q206',
    image: '/biochemistry-quiz/questions/case27.jpg',
    question: 'Define metabolism and the role of enzymes in it. ________',
    questionAr: 'Define metabolism and the role of enzymes in it. ________',
    type: 'fill-blank',
    options: ['Metabolism is the chemical reactions constituting the process of breakdown (catabolism) and synthesis (anabolism). Enzymes serve as catalysts in the conversion of one chemical (metabolite) to another, the energy coming from a suitable high-energy source such as ATP'],
    optionsAr: ['Metabolism is the chemical reactions constituting the process of breakdown (catabolism) and synthesis (anabolism). Enzymes serve as catalysts in the conversion of one chemical (metabolite) to another, the energy coming from a suitable high-energy source such as ATP'],
    correctAnswer: 0,
    explanation: 'Metabolism is the chemical reactions of breakdown (catabolism) and synthesis (anabolism). Enzymes act as catalysts using energy from sources such as ATP.',
    explanationAr: 'Metabolism is the chemical reactions of breakdown (catabolism) and synthesis (anabolism). Enzymes act as catalysts using energy from sources such as ATP.'
  },
  {
    id: 'q207',
    image: '/biochemistry-quiz/questions/case27.jpg',
    question: 'Enumerate the common mechanisms of disease (pathogenesis) of IEM: ________',
    questionAr: 'Enumerate the common mechanisms of disease (pathogenesis) of IEM: ________',
    type: 'fill-blank',
    options: ['Accumulation of toxic compounds causing intoxication (organic acidurias, sugar intolerances, metals), Disorders due to deficiency of energy production or utilization (congenital lactic acidemias, respiratory chain disorders, ketone body disorders, gluconeogenesis/glycolysis defects), Disorders involving complex molecules (synthesis or catabolism): lysosomes, peroxisomes, cholesterol'],
    optionsAr: ['Accumulation of toxic compounds causing intoxication (organic acidurias, sugar intolerances, metals), Disorders due to deficiency of energy production or utilization (congenital lactic acidemias, respiratory chain disorders, ketone body disorders, gluconeogenesis/glycolysis defects), Disorders involving complex molecules (synthesis or catabolism): lysosomes, peroxisomes, cholesterol'],
    correctAnswer: 0,
    explanation: 'Accumulation of toxic compounds causing intoxication (organic acidurias, sugar intolerances, metals), Disorders due to deficiency of energy production or utilization (congenital lactic acidemias, respiratory chain disorders, ketone body disorders, gluconeogenesis/glycolysis defects), Disorders involving complex molecules (synthesis or catabolism): lysosomes, peroxisomes, cholesterol',
    explanationAr: 'Accumulation of toxic compounds causing intoxication (organic acidurias, sugar intolerances, metals), Disorders due to deficiency of energy production or utilization (congenital lactic acidemias, respiratory chain disorders, ketone body disorders, gluconeogenesis/glycolysis defects), Disorders involving complex molecules (synthesis or catabolism): lysosomes, peroxisomes, cholesterol'
  },
  {
    id: 'q208',
    image: '/biochemistry-quiz/questions/case27.jpg',
    question: 'Enumerate the clinical presentations of IEM: ________',
    questionAr: 'Enumerate the clinical presentations of IEM: ________',
    type: 'fill-blank',
    options: ['Antenatal: abortion, stillbirth, Neonatal/infantile: neurological deterioration (coma, lethargy), seizures, hypotonia, hepatic and cardiac presentation, Late-onset acute (intermittent): coma-strokes-vomiting with lethargy, acute ataxia, psychiatric symptoms, sudden death, attacks of dehydration, abdominal pain, acute cardiac failure and heart-beat disorders, metabolic acidosis, ketosis, hypoglycemia, hyperlactacidemia, hyperammonemia'],
    optionsAr: ['Antenatal: abortion, stillbirth, Neonatal/infantile: neurological deterioration (coma, lethargy), seizures, hypotonia, hepatic and cardiac presentation, Late-onset acute (intermittent): coma-strokes-vomiting with lethargy, acute ataxia, psychiatric symptoms, sudden death, attacks of dehydration, abdominal pain, acute cardiac failure and heart-beat disorders, metabolic acidosis, ketosis, hypoglycemia, hyperlactacidemia, hyperammonemia'],
    correctAnswer: 0,
    explanation: 'Antenatal: abortion, stillbirth, Neonatal/infantile: neurological deterioration (coma, lethargy), seizures, hypotonia, hepatic and cardiac presentation, Late-onset acute (intermittent): coma-strokes-vomiting with lethargy, acute ataxia, psychiatric symptoms, sudden death, attacks of dehydration, abdominal pain, acute cardiac failure and heart-beat disorders, metabolic acidosis, ketosis, hypoglycemia, hyperlactacidemia, hyperammonemia',
    explanationAr: 'Antenatal: abortion, stillbirth, Neonatal/infantile: neurological deterioration (coma, lethargy), seizures, hypotonia, hepatic and cardiac presentation, Late-onset acute (intermittent): coma-strokes-vomiting with lethargy, acute ataxia, psychiatric symptoms, sudden death, attacks of dehydration, abdominal pain, acute cardiac failure and heart-beat disorders, metabolic acidosis, ketosis, hypoglycemia, hyperlactacidemia, hyperammonemia'
  },
  {
    id: 'q209',
    image: '/biochemistry-quiz/questions/case27.jpg',
    question: 'Enumerate important findings on clinical examination of a suspected IEM patient: ________',
    questionAr: 'Enumerate important findings on clinical examination of a suspected IEM patient: ________',
    type: 'fill-blank',
    options: ['Dysmorphic features, eye changes (corneal opacity, cataract, cherry-red macula), growth failure, hair changes, macro/microcephaly, hepatosplenomegaly, skeletal deformities, skin lesions, hypotonia or spasticity'],
    optionsAr: ['Dysmorphic features, eye changes (corneal opacity, cataract, cherry-red macula), growth failure, hair changes, macro/microcephaly, hepatosplenomegaly, skeletal deformities, skin lesions, hypotonia or spasticity'],
    correctAnswer: 0,
    explanation: 'Dysmorphic features, eye changes (corneal opacity, cataract, cherry-red macula), growth failure, hair changes, macro/microcephaly, hepatosplenomegaly, skeletal deformities, skin lesions, hypotonia or spasticity',
    explanationAr: 'Dysmorphic features, eye changes (corneal opacity, cataract, cherry-red macula), growth failure, hair changes, macro/microcephaly, hepatosplenomegaly, skeletal deformities, skin lesions, hypotonia or spasticity'
  },
  {
    id: 'q210',
    image: '/biochemistry-quiz/questions/case27.jpg',
    question: 'Enumerate the work-up for IEM: ________',
    questionAr: 'Enumerate the work-up for IEM: ________',
    type: 'fill-blank',
    options: ['Laboratory: complete blood count and blood film; blood gases; ammonia level; lactic acid; glucose; liver enzymes and function tests; muscle enzymes, Radiological evaluation: skeletal survey; echocardiogram; abdominal ultrasound; MRI brain'],
    optionsAr: ['Laboratory: complete blood count and blood film; blood gases; ammonia level; lactic acid; glucose; liver enzymes and function tests; muscle enzymes, Radiological evaluation: skeletal survey; echocardiogram; abdominal ultrasound; MRI brain'],
    correctAnswer: 0,
    explanation: 'Laboratory: complete blood count and blood film; blood gases; ammonia level; lactic acid; glucose; liver enzymes and function tests; muscle enzymes, Radiological evaluation: skeletal survey; echocardiogram; abdominal ultrasound; MRI brain',
    explanationAr: 'Laboratory: complete blood count and blood film; blood gases; ammonia level; lactic acid; glucose; liver enzymes and function tests; muscle enzymes, Radiological evaluation: skeletal survey; echocardiogram; abdominal ultrasound; MRI brain'
  },
  {
    id: 'q211',
    image: '/biochemistry-quiz/questions/case27.jpg',
    question: 'The modes of inheritance of IEM are:',
    questionAr: 'The modes of inheritance of IEM are:',
    type: 'multiple-choice',
    options: ['Autosomal recessive only', 'Autosomal dominant only', 'X-linked only', 'Autosomal recessive, autosomal dominant and X-linked'],
    optionsAr: ['Autosomal recessive only', 'Autosomal dominant only', 'X-linked only', 'Autosomal recessive, autosomal dominant and X-linked'],
    correctAnswer: 3,
    explanation: 'Autosomal recessive, autosomal dominant and X-linked',
    explanationAr: 'Autosomal recessive, autosomal dominant and X-linked'
  },
];

// Case 28: Heat intolerance (8 questions)
export const quizPart28: Question[] = [
  {
    id: 'q212',
    image: '/biochemistry-quiz/questions/case28.jpg',
    question: 'What is your probable diagnosis? ________',
    questionAr: 'What is your probable diagnosis? ________',
    type: 'fill-blank',
    options: ['Graves\' disease (diffuse toxic goiter)'],
    optionsAr: ['Graves\' disease (diffuse toxic goiter)'],
    correctAnswer: 0,
    explanation: 'Exophthalmos (eyes may look enlarged) is typical; tremors and increased BMR with weight loss despite increased appetite.',
    explanationAr: 'Exophthalmos (eyes may look enlarged) is typical; tremors and increased BMR with weight loss despite increased appetite.'
  },
  {
    id: 'q213',
    image: '/biochemistry-quiz/questions/case28.jpg',
    question: 'Suggest the biochemical investigations to confirm your diagnosis: ________',
    questionAr: 'Suggest the biochemical investigations to confirm your diagnosis: ________',
    type: 'fill-blank',
    options: ['Serum T3 and T4 (high), thyroid antibodies'],
    optionsAr: ['Serum T3 and T4 (high), thyroid antibodies'],
    correctAnswer: 0,
    explanation: 'Free T3 and T4 are preferred for a more reliable diagnosis. Thyroid function tests measure the products secreted by the thyroid, evaluate the hypothalamic-pituitary-thyroid axis and detect the cause of dysfunction. Other investigations: radioactive iodine uptake, ultrasonography and fine-needle aspiration biopsy.',
    explanationAr: 'Free T3 and T4 are preferred for a more reliable diagnosis. Thyroid function tests measure the products secreted by the thyroid, evaluate the hypothalamic-pituitary-thyroid axis and detect the cause of dysfunction. Other investigations: radioactive iodine uptake, ultrasonography and fine-needle aspiration biopsy.'
  },
  {
    id: 'q214',
    image: '/biochemistry-quiz/questions/case28.jpg',
    question: 'Graves\' disease is what type of disorder? ________',
    questionAr: 'Graves\' disease is what type of disorder? ________',
    type: 'fill-blank',
    options: ['Autoimmune'],
    optionsAr: ['Autoimmune'],
    correctAnswer: 0,
    explanation: 'Antibodies against the TSH receptor stimulate the thyroid gland, causing it to enlarge and make too much thyroid hormone. It mostly affects young or middle-aged women and often runs in families.',
    explanationAr: 'Antibodies against the TSH receptor stimulate the thyroid gland, causing it to enlarge and make too much thyroid hormone. It mostly affects young or middle-aged women and often runs in families.'
  },
  {
    id: 'q215',
    image: '/biochemistry-quiz/questions/case28.jpg',
    question: 'The most common cause of hyperthyroidism is:',
    questionAr: 'The most common cause of hyperthyroidism is:',
    type: 'multiple-choice',
    options: ['Thyroiditis', 'Iodine deficiency', 'Toxic adenoma', 'Graves\' disease'],
    optionsAr: ['Thyroiditis', 'Iodine deficiency', 'Toxic adenoma', 'Graves\' disease'],
    correctAnswer: 3,
    explanation: 'The commonest cause in the lecture. Hyperthyroidism = excessive production of thyroid hormones by the gland due to gland hyperfunction.',
    explanationAr: 'The commonest cause in the lecture. Hyperthyroidism = excessive production of thyroid hormones by the gland due to gland hyperfunction.'
  },
  {
    id: 'q216',
    image: '/biochemistry-quiz/questions/case28.jpg',
    question: 'Enumerate the other causes of hyperthyroidism (with gland hyperfunction): ________',
    questionAr: 'Enumerate the other causes of hyperthyroidism (with gland hyperfunction): ________',
    type: 'fill-blank',
    options: ['Hyperfunctioning nodule(s) in multinodular goiter (toxic nodular goiter / Plummer syndrome, in older individuals), hyperfunctioning (toxic) adenoma (a benign tumor), malignant tumors of the thyroid'],
    optionsAr: ['Hyperfunctioning nodule(s) in multinodular goiter (toxic nodular goiter / Plummer syndrome, in older individuals), hyperfunctioning (toxic) adenoma (a benign tumor), malignant tumors of the thyroid'],
    correctAnswer: 0,
    explanation: 'Hyperfunctioning nodule(s) in multinodular goiter (toxic nodular goiter / Plummer syndrome, in older individuals), hyperfunctioning (toxic) adenoma (a benign tumor), malignant tumors of the thyroid',
    explanationAr: 'Hyperfunctioning nodule(s) in multinodular goiter (toxic nodular goiter / Plummer syndrome, in older individuals), hyperfunctioning (toxic) adenoma (a benign tumor), malignant tumors of the thyroid'
  },
  {
    id: 'q217',
    image: '/biochemistry-quiz/questions/case28.jpg',
    question: 'Mention causes of thyrotoxicosis without hyperthyroidism: ________',
    questionAr: 'Mention causes of thyrotoxicosis without hyperthyroidism: ________',
    type: 'fill-blank',
    options: ['Thyroiditis (initial phase), struma ovarii (ovarian neoplasm stimulating thyroid tissue), factitious thyrotoxicosis (exogenous thyroxine intake)'],
    optionsAr: ['Thyroiditis (initial phase), struma ovarii (ovarian neoplasm stimulating thyroid tissue), factitious thyrotoxicosis (exogenous thyroxine intake)'],
    correctAnswer: 0,
    explanation: 'Thyroiditis (initial phase), struma ovarii (ovarian neoplasm stimulating thyroid tissue), factitious thyrotoxicosis (exogenous thyroxine intake)',
    explanationAr: 'Thyroiditis (initial phase), struma ovarii (ovarian neoplasm stimulating thyroid tissue), factitious thyrotoxicosis (exogenous thyroxine intake)'
  },
  {
    id: 'q218',
    image: '/biochemistry-quiz/questions/case28.jpg',
    question: 'Free T3 and T4 are:',
    questionAr: 'Free T3 and T4 are:',
    type: 'multiple-choice',
    options: ['Secreted by the pituitary', 'Protein bound and inactive', 'Not useful in diagnosis', 'Non-protein bound and physiologically active'],
    optionsAr: ['Secreted by the pituitary', 'Protein bound and inactive', 'Not useful in diagnosis', 'Non-protein bound and physiologically active'],
    correctAnswer: 3,
    explanation: 'Free hormones give a more reliable diagnosis than total T4 and T3.',
    explanationAr: 'Free hormones give a more reliable diagnosis than total T4 and T3.'
  },
  {
    id: 'q219',
    image: '/biochemistry-quiz/questions/case28.jpg',
    question: 'Enumerate the manifestations of thyrotoxicosis by system: ________',
    questionAr: 'Enumerate the manifestations of thyrotoxicosis by system: ________',
    type: 'fill-blank',
    options: ['CNS: nervousness, irritability, anxiety, insomnia, tremors, CVS: tachycardia, hypertension, Metabolism: heat intolerance, increased sweating, moist skin, weight loss, Menstrual: amenorrhea, Muscle: weakness, GIT: diarrhea, Goiter: enlargement of the thyroid gland'],
    optionsAr: ['CNS: nervousness, irritability, anxiety, insomnia, tremors, CVS: tachycardia, hypertension, Metabolism: heat intolerance, increased sweating, moist skin, weight loss, Menstrual: amenorrhea, Muscle: weakness, GIT: diarrhea, Goiter: enlargement of the thyroid gland'],
    correctAnswer: 0,
    explanation: 'CNS: nervousness, irritability, anxiety, insomnia, tremors, CVS: tachycardia, hypertension, Metabolism: heat intolerance, increased sweating, moist skin, weight loss, Menstrual: amenorrhea, Muscle: weakness, GIT: diarrhea, Goiter: enlargement of the thyroid gland',
    explanationAr: 'CNS: nervousness, irritability, anxiety, insomnia, tremors, CVS: tachycardia, hypertension, Metabolism: heat intolerance, increased sweating, moist skin, weight loss, Menstrual: amenorrhea, Muscle: weakness, GIT: diarrhea, Goiter: enlargement of the thyroid gland'
  },
];

// Case 29: Puffy face and dry skin (6 questions)
export const quizPart29: Question[] = [
  {
    id: 'q220',
    image: '/biochemistry-quiz/questions/case29.jpg',
    question: 'What is your probable diagnosis? ________',
    questionAr: 'What is your probable diagnosis? ________',
    type: 'fill-blank',
    options: ['Myxedema (hypothyroidism in adults)'],
    optionsAr: ['Myxedema (hypothyroidism in adults)'],
    correctAnswer: 0,
    explanation: 'A hypometabolic state caused by decreased free T3 and T4; it results from long-term undiagnosed hypothyroidism, occurring in older children and adults.',
    explanationAr: 'A hypometabolic state caused by decreased free T3 and T4; it results from long-term undiagnosed hypothyroidism, occurring in older children and adults.'
  },
  {
    id: 'q221',
    image: '/biochemistry-quiz/questions/case29.jpg',
    question: 'Suggest the biochemical investigations to confirm your diagnosis. ________',
    questionAr: 'Suggest the biochemical investigations to confirm your diagnosis. ________',
    type: 'fill-blank',
    options: ['TSH (high) and T4 (low)'],
    optionsAr: ['TSH (high) and T4 (low)'],
    correctAnswer: 0,
    explanation: 'TSH is increased due to loss of feedback inhibition of TRH and TSH production, and it is the most sensitive screening test in primary hypothyroidism. Anti-thyroid peroxidase antibodies point to Hashimoto thyroiditis; thyroid imaging is done if a lump exists.',
    explanationAr: 'TSH is increased due to loss of feedback inhibition of TRH and TSH production, and it is the most sensitive screening test in primary hypothyroidism. Anti-thyroid peroxidase antibodies point to Hashimoto thyroiditis; thyroid imaging is done if a lump exists.'
  },
  {
    id: 'q222',
    image: '/biochemistry-quiz/questions/case29.jpg',
    question: 'Enumerate causes of hypothyroidism: ________',
    questionAr: 'Enumerate causes of hypothyroidism: ________',
    type: 'fill-blank',
    options: ['Iodine deficiency (the most common cause of primary hypothyroidism), Hashimoto thyroiditis (the most common where iodine intake is sufficient), radiation therapy, medications (lithium), pregnancy (postpartum), congenital thyroid disease, overtreatment of hyperthyroidism, secondary hypothyroidism (the pituitary does not make enough TSH)'],
    optionsAr: ['Iodine deficiency (the most common cause of primary hypothyroidism), Hashimoto thyroiditis (the most common where iodine intake is sufficient), radiation therapy, medications (lithium), pregnancy (postpartum), congenital thyroid disease, overtreatment of hyperthyroidism, secondary hypothyroidism (the pituitary does not make enough TSH)'],
    correctAnswer: 0,
    explanation: 'Iodine deficiency (the most common cause of primary hypothyroidism), Hashimoto thyroiditis (the most common where iodine intake is sufficient), radiation therapy, medications (lithium), pregnancy (postpartum), congenital thyroid disease, overtreatment of hyperthyroidism, secondary hypothyroidism (the pituitary does not make enough TSH)',
    explanationAr: 'Iodine deficiency (the most common cause of primary hypothyroidism), Hashimoto thyroiditis (the most common where iodine intake is sufficient), radiation therapy, medications (lithium), pregnancy (postpartum), congenital thyroid disease, overtreatment of hyperthyroidism, secondary hypothyroidism (the pituitary does not make enough TSH)'
  },
  {
    id: 'q223',
    image: '/biochemistry-quiz/questions/case29.jpg',
    question: 'Enumerate manifestations of myxedema: ________',
    questionAr: 'Enumerate manifestations of myxedema: ________',
    type: 'fill-blank',
    options: ['Decreased BMR (to about half), weight gain despite poor appetite, puffy face, cold intolerance, drowsiness and mental apathy, muscle weakness and pain, dry thickened skin, hoarseness of voice, bradycardia and hypotension, constipation, heavy menstruation, accumulation of mucopolysaccharides in the tissues gives non-pitting edema'],
    optionsAr: ['Decreased BMR (to about half), weight gain despite poor appetite, puffy face, cold intolerance, drowsiness and mental apathy, muscle weakness and pain, dry thickened skin, hoarseness of voice, bradycardia and hypotension, constipation, heavy menstruation, accumulation of mucopolysaccharides in the tissues gives non-pitting edema'],
    correctAnswer: 0,
    explanation: 'Decreased BMR (to about half), weight gain despite poor appetite, puffy face, cold intolerance, drowsiness and mental apathy, muscle weakness and pain, dry thickened skin, hoarseness of voice, bradycardia and hypotension, constipation, heavy menstruation, accumulation of mucopolysaccharides in the tissues gives non-pitting edema',
    explanationAr: 'Decreased BMR (to about half), weight gain despite poor appetite, puffy face, cold intolerance, drowsiness and mental apathy, muscle weakness and pain, dry thickened skin, hoarseness of voice, bradycardia and hypotension, constipation, heavy menstruation, accumulation of mucopolysaccharides in the tissues gives non-pitting edema'
  },
  {
    id: 'q224',
    image: '/biochemistry-quiz/questions/case29.jpg',
    question: 'The most common cause of hypothyroidism where iodine intake is sufficient is:',
    questionAr: 'The most common cause of hypothyroidism where iodine intake is sufficient is:',
    type: 'multiple-choice',
    options: ['Hashimoto thyroiditis', 'Toxic adenoma', 'Graves\' disease', 'Iodine deficiency'],
    optionsAr: ['Hashimoto thyroiditis', 'Toxic adenoma', 'Graves\' disease', 'Iodine deficiency'],
    correctAnswer: 0,
    explanation: 'Autoimmune disease with infiltration of the thyroid by T lymphocytes and auto-antibodies against thyroid peroxidase, thyroglobulin and the TSH receptor; may be associated with goiter.',
    explanationAr: 'Autoimmune disease with infiltration of the thyroid by T lymphocytes and auto-antibodies against thyroid peroxidase, thyroglobulin and the TSH receptor; may be associated with goiter.'
  },
  {
    id: 'q225',
    image: '/biochemistry-quiz/questions/case29.jpg',
    question: 'Mention the types of hypothyroidism: ________',
    questionAr: 'Mention the types of hypothyroidism: ________',
    type: 'fill-blank',
    options: ['Primary hypothyroidism (the thyroid gland itself), secondary hypothyroidism (the pituitary does not make enough TSH)'],
    optionsAr: ['Primary hypothyroidism (the thyroid gland itself), secondary hypothyroidism (the pituitary does not make enough TSH)'],
    correctAnswer: 0,
    explanation: 'Primary hypothyroidism (the thyroid gland itself), secondary hypothyroidism (the pituitary does not make enough TSH)',
    explanationAr: 'Primary hypothyroidism (the thyroid gland itself), secondary hypothyroidism (the pituitary does not make enough TSH)'
  },
];

// Case 30: Infant with short stature (6 questions)
export const quizPart30: Question[] = [
  {
    id: 'q226',
    image: '/biochemistry-quiz/questions/case30.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Cretinism'],
    optionsAr: ['Cretinism'],
    correctAnswer: 0,
    explanation: 'Hypothyroidism in infancy or early childhood (decreased thyroxine in infants and children).',
    explanationAr: 'Hypothyroidism in infancy or early childhood (decreased thyroxine in infants and children).'
  },
  {
    id: 'q227',
    image: '/biochemistry-quiz/questions/case30.jpg',
    question: 'Mention its causes: ________',
    questionAr: 'Mention its causes: ________',
    type: 'fill-blank',
    options: ['Iodine deficiency (endemic), congenital hypothyroidism (thyroid dysplasia or absent gland), maternal autoimmunization'],
    optionsAr: ['Iodine deficiency (endemic), congenital hypothyroidism (thyroid dysplasia or absent gland), maternal autoimmunization'],
    correctAnswer: 0,
    explanation: 'Iodine deficiency (endemic), congenital hypothyroidism (thyroid dysplasia or absent gland), maternal autoimmunization',
    explanationAr: 'Iodine deficiency (endemic), congenital hypothyroidism (thyroid dysplasia or absent gland), maternal autoimmunization'
  },
  {
    id: 'q228',
    image: '/biochemistry-quiz/questions/case30.jpg',
    question: 'The deficient hormone is:',
    questionAr: 'The deficient hormone is:',
    type: 'multiple-choice',
    options: ['Thyroxine', 'Cortisol', 'Parathyroid hormone', 'Insulin'],
    optionsAr: ['Thyroxine', 'Cortisol', 'Parathyroid hormone', 'Insulin'],
    correctAnswer: 0,
    explanation: 'Thyroid hormones play a major role in mental and physical development.',
    explanationAr: 'Thyroid hormones play a major role in mental and physical development.'
  },
  {
    id: 'q229',
    image: '/biochemistry-quiz/questions/case30.jpg',
    question: 'Name the hormones secreted by the thyroid gland: ________',
    questionAr: 'Name the hormones secreted by the thyroid gland: ________',
    type: 'fill-blank',
    options: ['T3 and T4 (from the follicular cells; increase metabolic rate), calcitonin (from the C cells; decreases calcium ion in body fluids)'],
    optionsAr: ['T3 and T4 (from the follicular cells; increase metabolic rate), calcitonin (from the C cells; decreases calcium ion in body fluids)'],
    correctAnswer: 0,
    explanation: 'T3 and T4 (from the follicular cells; increase metabolic rate), calcitonin (from the C cells; decreases calcium ion in body fluids)',
    explanationAr: 'T3 and T4 (from the follicular cells; increase metabolic rate), calcitonin (from the C cells; decreases calcium ion in body fluids)'
  },
  {
    id: 'q230',
    image: '/biochemistry-quiz/questions/case30.jpg',
    question: 'Parathyroid hormone:',
    questionAr: 'Parathyroid hormone:',
    type: 'multiple-choice',
    options: ['Decreases calcium', 'Increases metabolic rate', 'Increases calcium in body fluids', 'Increases blood glucose'],
    optionsAr: ['Decreases calcium', 'Increases metabolic rate', 'Increases calcium in body fluids', 'Increases blood glucose'],
    correctAnswer: 2,
    explanation: 'It acts opposite to calcitonin. PTH excess causes hypercalcemia (with kidney stones); its deficiency causes tetany.',
    explanationAr: 'It acts opposite to calcitonin. PTH excess causes hypercalcemia (with kidney stones); its deficiency causes tetany.'
  },
  {
    id: 'q231',
    image: '/biochemistry-quiz/questions/case30.jpg',
    question: 'Enumerate the features of cretinism: ________',
    questionAr: 'Enumerate the features of cretinism: ________',
    type: 'fill-blank',
    options: ['Mental retardation (impaired development of the CNS), short stature (dwarfism), protruding tongue, umbilical hernia, thick dry skin, enlarged abdomen'],
    optionsAr: ['Mental retardation (impaired development of the CNS), short stature (dwarfism), protruding tongue, umbilical hernia, thick dry skin, enlarged abdomen'],
    correctAnswer: 0,
    explanation: 'Mental retardation (impaired development of the CNS), short stature (dwarfism), protruding tongue, umbilical hernia, thick dry skin, enlarged abdomen',
    explanationAr: 'Mental retardation (impaired development of the CNS), short stature (dwarfism), protruding tongue, umbilical hernia, thick dry skin, enlarged abdomen'
  },
];

// Case 31: Moon face on steroids (4 questions)
export const quizPart31: Question[] = [
  {
    id: 'q232',
    image: '/biochemistry-quiz/questions/case31.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Cushing syndrome'],
    optionsAr: ['Cushing syndrome'],
    correctAnswer: 0,
    explanation: 'Excess cortisol (hypercortisolism).',
    explanationAr: 'Excess cortisol (hypercortisolism).'
  },
  {
    id: 'q233',
    image: '/biochemistry-quiz/questions/case31.jpg',
    question: 'Mention its causes: ________',
    questionAr: 'Mention its causes: ________',
    type: 'fill-blank',
    options: ['Use of glucocorticoid medications, pituitary tumors that make too much ACTH, adrenal cortical tumors, lung, pancreas, thyroid and thymus tumors'],
    optionsAr: ['Use of glucocorticoid medications, pituitary tumors that make too much ACTH, adrenal cortical tumors, lung, pancreas, thyroid and thymus tumors'],
    correctAnswer: 0,
    explanation: 'Use of glucocorticoid medications, pituitary tumors that make too much ACTH, adrenal cortical tumors, lung, pancreas, thyroid and thymus tumors',
    explanationAr: 'Use of glucocorticoid medications, pituitary tumors that make too much ACTH, adrenal cortical tumors, lung, pancreas, thyroid and thymus tumors'
  },
  {
    id: 'q234',
    image: '/biochemistry-quiz/questions/case31.jpg',
    question: 'Cushing syndrome is caused by excess:',
    questionAr: 'Cushing syndrome is caused by excess:',
    type: 'multiple-choice',
    options: ['Cortisol', 'Thyroxine', 'Aldosterone only', 'Adrenaline'],
    optionsAr: ['Cortisol', 'Thyroxine', 'Aldosterone only', 'Adrenaline'],
    correctAnswer: 0,
    explanation: 'Cortisol',
    explanationAr: 'Cortisol'
  },
  {
    id: 'q235',
    image: '/biochemistry-quiz/questions/case31.jpg',
    question: 'Mention other symptoms: ________',
    questionAr: 'Mention other symptoms: ________',
    type: 'fill-blank',
    options: ['Moon face, buffalo hump, central obesity with striae, acne, hypertension, slow wound healing, infections, fractures, depression, hirsutism'],
    optionsAr: ['Moon face, buffalo hump, central obesity with striae, acne, hypertension, slow wound healing, infections, fractures, depression, hirsutism'],
    correctAnswer: 0,
    explanation: 'Moon face, buffalo hump, central obesity with striae, acne, hypertension, slow wound healing, infections, fractures, depression, hirsutism',
    explanationAr: 'Moon face, buffalo hump, central obesity with striae, acne, hypertension, slow wound healing, infections, fractures, depression, hirsutism'
  },
];

// Case 32: Dark skin and weakness (5 questions)
export const quizPart32: Question[] = [
  {
    id: 'q236',
    image: '/biochemistry-quiz/questions/case32.jpg',
    question: 'What is your diagnosis? ________',
    questionAr: 'What is your diagnosis? ________',
    type: 'fill-blank',
    options: ['Addison disease'],
    optionsAr: ['Addison disease'],
    correctAnswer: 0,
    explanation: 'A chronic condition in which the adrenal glands produce too little hormone (the opposite of Cushing syndrome).',
    explanationAr: 'A chronic condition in which the adrenal glands produce too little hormone (the opposite of Cushing syndrome).'
  },
  {
    id: 'q237',
    image: '/biochemistry-quiz/questions/case32.jpg',
    question: 'Which hormones are deficient?: ________',
    questionAr: 'Which hormones are deficient?: ________',
    type: 'fill-blank',
    options: ['Cortisol, aldosterone'],
    optionsAr: ['Cortisol, aldosterone'],
    correctAnswer: 0,
    explanation: 'Cortisol, aldosterone',
    explanationAr: 'Cortisol, aldosterone'
  },
  {
    id: 'q238',
    image: '/biochemistry-quiz/questions/case32.jpg',
    question: 'Mention causes: ________',
    questionAr: 'Mention causes: ________',
    type: 'fill-blank',
    options: ['Autoimmune response (the most common; the immune system attacks the outer portion of the adrenal gland, also in inherited autoimmune polyendocrine syndromes APS type 1 and 2), tuberculosis (a major cause in the past, still prominent in developing countries)'],
    optionsAr: ['Autoimmune response (the most common; the immune system attacks the outer portion of the adrenal gland, also in inherited autoimmune polyendocrine syndromes APS type 1 and 2), tuberculosis (a major cause in the past, still prominent in developing countries)'],
    correctAnswer: 0,
    explanation: 'Autoimmune response (the most common; the immune system attacks the outer portion of the adrenal gland, also in inherited autoimmune polyendocrine syndromes APS type 1 and 2), tuberculosis (a major cause in the past, still prominent in developing countries)',
    explanationAr: 'Autoimmune response (the most common; the immune system attacks the outer portion of the adrenal gland, also in inherited autoimmune polyendocrine syndromes APS type 1 and 2), tuberculosis (a major cause in the past, still prominent in developing countries)'
  },
  {
    id: 'q239',
    image: '/biochemistry-quiz/questions/case32.jpg',
    question: 'Enumerate functions of the endocrine system: ________',
    questionAr: 'Enumerate functions of the endocrine system: ________',
    type: 'fill-blank',
    options: ['Regulation of total body metabolism, maintenance of the internal environment, control of energy production, regulation of growth and sexual reproduction'],
    optionsAr: ['Regulation of total body metabolism, maintenance of the internal environment, control of energy production, regulation of growth and sexual reproduction'],
    correctAnswer: 0,
    explanation: 'Regulation of total body metabolism, maintenance of the internal environment, control of energy production, regulation of growth and sexual reproduction',
    explanationAr: 'Regulation of total body metabolism, maintenance of the internal environment, control of energy production, regulation of growth and sexual reproduction'
  },
  {
    id: 'q240',
    image: '/biochemistry-quiz/questions/case32.jpg',
    question: 'Endocrine disorders may be due to:',
    questionAr: 'Endocrine disorders may be due to:',
    type: 'multiple-choice',
    options: ['Hyposecretion', 'Hormone resistance', 'Hypersecretion', 'All of the above'],
    optionsAr: ['Hyposecretion', 'Hormone resistance', 'Hypersecretion', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Too little hormone, too much hormone, or abnormal tissue response (insensitivity or resistance).',
    explanationAr: 'Too little hormone, too much hormone, or abnormal tissue response (insensitivity or resistance).'
  },
];

// Case 33: The gland map (8 questions)
export const quizPart33: Question[] = [
  {
    id: 'q241',
    image: '/biochemistry-quiz/questions/case33.jpg',
    question: 'Define the endocrine system. ________',
    questionAr: 'Define the endocrine system. ________',
    type: 'fill-blank',
    options: ['A system of ductless glands that regulates body functions via hormones secreted into the bloodstream'],
    optionsAr: ['A system of ductless glands that regulates body functions via hormones secreted into the bloodstream'],
    correctAnswer: 0,
    explanation: 'Animals depend on two systems for regulation: the nervous system and the endocrine system. The general scheme: endocrine gland, hormone, target cells, mechanism of action, action, function, regulation, and if disordered: disease.',
    explanationAr: 'Animals depend on two systems for regulation: the nervous system and the endocrine system. The general scheme: endocrine gland, hormone, target cells, mechanism of action, action, function, regulation, and if disordered: disease.'
  },
  {
    id: 'q242',
    image: '/biochemistry-quiz/questions/case33.jpg',
    question: 'Enumerate the major endocrine glands and their hormones: ________',
    questionAr: 'Enumerate the major endocrine glands and their hormones: ________',
    type: 'fill-blank',
    options: ['Hypothalamus: ADH and oxytocin, Thyroid gland: T3 and T4, Parathyroid gland: parathyroid hormone, Adrenal gland: adrenaline and noradrenaline, Pituitary gland: ACTH, TSH, FSH, LH and others'],
    optionsAr: ['Hypothalamus: ADH and oxytocin, Thyroid gland: T3 and T4, Parathyroid gland: parathyroid hormone, Adrenal gland: adrenaline and noradrenaline, Pituitary gland: ACTH, TSH, FSH, LH and others'],
    correctAnswer: 0,
    explanation: 'Hypothalamus: ADH and oxytocin, Thyroid gland: T3 and T4, Parathyroid gland: parathyroid hormone, Adrenal gland: adrenaline and noradrenaline, Pituitary gland: ACTH, TSH, FSH, LH and others',
    explanationAr: 'Hypothalamus: ADH and oxytocin, Thyroid gland: T3 and T4, Parathyroid gland: parathyroid hormone, Adrenal gland: adrenaline and noradrenaline, Pituitary gland: ACTH, TSH, FSH, LH and others'
  },
  {
    id: 'q243',
    image: '/biochemistry-quiz/questions/case33.jpg',
    question: 'Other organs that secrete hormones in addition to their other functions include:',
    questionAr: 'Other organs that secrete hormones in addition to their other functions include:',
    type: 'multiple-choice',
    options: ['Pancreas, kidney, placenta, testes and ovaries', 'Liver and lung only', 'Skin and bone only', 'None'],
    optionsAr: ['Pancreas, kidney, placenta, testes and ovaries', 'Liver and lung only', 'Skin and bone only', 'None'],
    correctAnswer: 0,
    explanation: 'Pancreas: insulin and glucagon; placenta: HCG, estrogen and progesterone; testes: male sex hormones; ovaries: female sex hormones; kidney: erythropoietin. The pineal gland secretes melatonin.',
    explanationAr: 'Pancreas: insulin and glucagon; placenta: HCG, estrogen and progesterone; testes: male sex hormones; ovaries: female sex hormones; kidney: erythropoietin. The pineal gland secretes melatonin.'
  },
  {
    id: 'q244',
    image: '/biochemistry-quiz/questions/case33.jpg',
    question: 'Hormones are ...... and are classified into ...... types:',
    questionAr: 'Hormones are ...... and are classified into ...... types:',
    type: 'multiple-choice',
    options: ['Chemical messengers; fat-soluble (steroid) and water-soluble', 'Enzymes; two types', 'Proteins only; one type', 'Nucleic acids; three types'],
    optionsAr: ['Chemical messengers; fat-soluble (steroid) and water-soluble', 'Enzymes; two types', 'Proteins only; one type', 'Nucleic acids; three types'],
    correctAnswer: 0,
    explanation: 'Hormones are chemical messengers secreted from glands into the bloodstream, affecting target cells. Water-soluble hormones are the non-steroid (protein and peptide) hormones.',
    explanationAr: 'Hormones are chemical messengers secreted from glands into the bloodstream, affecting target cells. Water-soluble hormones are the non-steroid (protein and peptide) hormones.'
  },
  {
    id: 'q245',
    image: '/biochemistry-quiz/questions/case33.jpg',
    question: 'The mechanism of action of hormones is:',
    questionAr: 'The mechanism of action of hormones is:',
    type: 'multiple-choice',
    options: ['Lock and key (target-cell receptors)', 'Simple diffusion into all cells', 'Phagocytosis', 'Passive transport in blood cells'],
    optionsAr: ['Lock and key (target-cell receptors)', 'Simple diffusion into all cells', 'Phagocytosis', 'Passive transport in blood cells'],
    correctAnswer: 0,
    explanation: 'Hormones work only on certain cells called target cells, which have special receptors that recognize the hormone and allow it to influence the cell; the hormone fits the receptor like a lock and a key.',
    explanationAr: 'Hormones work only on certain cells called target cells, which have special receptors that recognize the hormone and allow it to influence the cell; the hormone fits the receptor like a lock and a key.'
  },
  {
    id: 'q246',
    image: '/biochemistry-quiz/questions/case33.jpg',
    question: 'Types of hormone receptors include:',
    questionAr: 'Types of hormone receptors include:',
    type: 'multiple-choice',
    options: ['Internal only (nuclear)', 'External only (membrane)', 'Internal (nuclear and cytoplasmic) and external (cell membrane)', 'None'],
    optionsAr: ['Internal only (nuclear)', 'External only (membrane)', 'Internal (nuclear and cytoplasmic) and external (cell membrane)', 'None'],
    correctAnswer: 2,
    explanation: 'Internal (nuclear and cytoplasmic) and external (cell membrane)',
    explanationAr: 'Internal (nuclear and cytoplasmic) and external (cell membrane)'
  },
  {
    id: 'q247',
    image: '/biochemistry-quiz/questions/case33.jpg',
    question: 'The thyroid gland is:',
    questionAr: 'The thyroid gland is:',
    type: 'multiple-choice',
    options: ['The largest endocrine gland in the human body', 'A butterfly-shaped organ of two lobes', 'Located at the front of the neck, larger in women', 'All of the above'],
    optionsAr: ['The largest endocrine gland in the human body', 'A butterfly-shaped organ of two lobes', 'Located at the front of the neck, larger in women', 'All of the above'],
    correctAnswer: 3,
    explanation: 'It secretes T3, T4 and calcitonin and plays a major role in mental and physical development.',
    explanationAr: 'It secretes T3, T4 and calcitonin and plays a major role in mental and physical development.'
  },
  {
    id: 'q248',
    image: '/biochemistry-quiz/questions/case33.jpg',
    question: 'Enumerate the functions of the endocrine system: ________',
    questionAr: 'Enumerate the functions of the endocrine system: ________',
    type: 'fill-blank',
    options: ['Regulation of total body metabolism, maintenance of the internal environment, control of energy production, regulation of growth and sexual reproduction'],
    optionsAr: ['Regulation of total body metabolism, maintenance of the internal environment, control of energy production, regulation of growth and sexual reproduction'],
    correctAnswer: 0,
    explanation: 'Regulation of total body metabolism, maintenance of the internal environment, control of energy production, regulation of growth and sexual reproduction',
    explanationAr: 'Regulation of total body metabolism, maintenance of the internal environment, control of energy production, regulation of growth and sexual reproduction'
  },
];

// All parts in order
export const quizParts: Question[][] = [
  quizPart1,
  quizPart2,
  quizPart3,
  quizPart4,
  quizPart5,
  quizPart6,
  quizPart7,
  quizPart8,
  quizPart9,
  quizPart10,
  quizPart11,
  quizPart12,
  quizPart13,
  quizPart14,
  quizPart15,
  quizPart16,
  quizPart17,
  quizPart18,
  quizPart19,
  quizPart20,
  quizPart21,
  quizPart22,
  quizPart23,
  quizPart24,
  quizPart25,
  quizPart26,
  quizPart27,
  quizPart28,
  quizPart29,
  quizPart30,
  quizPart31,
  quizPart32,
  quizPart33,
];

export const allQuestions: Question[] = quizParts.flat();
