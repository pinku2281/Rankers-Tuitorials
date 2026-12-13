/* ==========================================================================
   RANKERS TUTORIALS — CLASSES 6, 7, 8 NCERT MATHS & SCIENCE QUESTION BANK
   Every (Class, Subject, Chapter, Difficulty) pool contains verified MCQs.
   ========================================================================== */

window.RANKERS_QUIZ_DATA = window.RANKERS_QUIZ_DATA || {};

window.RANKERS_QUIZ_DATA['6'] = {
  maths: [
    {
      id: 'c6m_ch1',
      name: '1. Knowing Our Numbers & Patterns',
      easy: [
        { id: 'c6m1_e1', q: 'How many lakhs make 1 million?', opts: ['10 lakhs', '100 lakhs', '1 lakh', '1,000 lakhs'], ans: 0, exp: '1 million = 10,00,000, which equals 10 lakhs.' },
        { id: 'c6m1_e2', q: 'Which is the smallest 4-digit number formed using digits 3, 0, 7, 5 without repetition?', opts: ['3057', '0357', '3075', '3507'], ans: 0, exp: 'A 4-digit number cannot start with 0, so 3 comes first followed by 0, 5, 7 -> 3057.' },
        { id: 'c6m1_e3', q: 'What is the Roman numeral for 49?', opts: ['IL', 'XLIX', 'XXXXIX', 'LIX'], ans: 1, exp: '40 is XL and 9 is IX, so 49 = XLIX.' }
      ],
      medium: [
        { id: 'c6m1_m1', q: 'Find the difference between the place value and face value of 6 in 56,432.', opts: ['5994', '6000', '5940', '6006'], ans: 0, exp: 'Place value of 6 is 6000 and face value is 6. Difference = 6000 - 6 = 5994.' },
        { id: 'c6m1_m2', q: 'What is the next triangular number after 1, 3, 6, 10?', opts: ['14', '15', '16', '18'], ans: 1, exp: 'Differences increase by 1 (+2, +3, +4, +5). So 10 + 5 = 15.' },
        { id: 'c6m1_m3', q: 'Round 7,849 to the nearest hundred.', opts: ['7,800', '7,900', '8,000', '7,850'], ans: 0, exp: 'The tens digit is 4 (< 5), so 7,849 rounds down to 7,800.' }
      ],
      hard: [
        { id: 'c6m1_h1', q: 'How many 5-digit numbers exist in total in the number system?', opts: ['89,999', '90,000', '99,999', '10,000'], ans: 1, exp: 'From 10,000 to 99,999: (99,999 - 10,000) + 1 = 90,000.' },
        { id: 'c6m1_h2', q: 'A box of medicine weighs 4 kg 500 g. How many such boxes can a van carrying max 800 kg load?', opts: ['177', '178', '180', '175'], ans: 0, exp: '800 kg = 800,000 g; 4 kg 500 g = 4500 g. 800000 / 4500 = 177.77 -> max 177 full boxes.' },
        { id: 'c6m1_h3', q: 'What is the sum of the first 6 odd numbers (1 + 3 + 5 + 7 + 9 + 11)?', opts: ['35', '36', '42', '49'], ans: 1, exp: 'Sum of the first n odd numbers is n^2. Here n = 6, so 6^2 = 36.' }
      ]
    },
    {
      id: 'c6m_ch2',
      name: '2. Whole Numbers & Prime Time',
      easy: [
        { id: 'c6m2_e1', q: 'Which is the smallest whole number?', opts: ['1', '0', '-1', '2'], ans: 1, exp: 'Whole numbers start from 0 (0, 1, 2, 3...).' },
        { id: 'c6m2_e2', q: 'Which is the only even prime number?', opts: ['0', '2', '4', '6'], ans: 1, exp: '2 has only two factors (1 and 2), making it the only even prime number.' },
        { id: 'c6m2_e3', q: 'What is the predecessor of 10,000?', opts: ['9,999', '10,001', '9,990', '9,900'], ans: 0, exp: 'Predecessor = 10,000 - 1 = 9,999.' }
      ],
      medium: [
        { id: 'c6m2_m1', q: 'Which pair of numbers is co-prime?', opts: ['18 and 35', '15 and 25', '12 and 18', '21 and 28'], ans: 0, exp: '18 and 35 share only 1 as a common factor, so they are co-prime.' },
        { id: 'c6m2_m2', q: 'How many prime numbers lie between 1 and 20?', opts: ['7', '8', '9', '6'], ans: 1, exp: 'Primes between 1 and 20: 2, 3, 5, 7, 11, 13, 17, 19 -> 8 primes.' },
        { id: 'c6m2_m3', q: 'Find the value of 297 × 17 + 297 × 3 using distributivity.', opts: ['5940', '5490', '5900', '6040'], ans: 0, exp: '297 × (17 + 3) = 297 × 20 = 5940.' }
      ],
      hard: [
        { id: 'c6m2_h1', q: 'A number is divisible by both 5 and 12. By which other number will it ALWAYS be divisible?', opts: ['60', '24', '36', '17'], ans: 0, exp: '5 and 12 are co-prime, so the number must be divisible by 5 × 12 = 60.' },
        { id: 'c6m2_h2', q: 'What is the LCM of 12, 16, and 24?', opts: ['48', '72', '96', '36'], ans: 0, exp: '48 is the smallest positive multiple of 12, 16, and 24.' },
        { id: 'c6m2_h3', q: 'Three bells ring at intervals of 6, 8, and 12 minutes. If they ring together at 8:00 AM, when next?', opts: ['8:24 AM', '8:48 AM', '8:12 AM', '8:36 AM'], ans: 0, exp: 'LCM(6, 8, 12) = 24 minutes, so they ring together again at 8:24 AM.' }
      ]
    },
    {
      id: 'c6m_ch3',
      name: '3. Lines, Angles & Basic Geometry',
      easy: [
        { id: 'c6m3_e1', q: 'How many degrees are in a right angle?', opts: ['45°', '90°', '180°', '360°'], ans: 1, exp: 'A right angle measures exactly 90°.' },
        { id: 'c6m3_e2', q: 'An angle measuring 125° is called:', opts: ['Acute angle', 'Right angle', 'Obtuse angle', 'Reflex angle'], ans: 2, exp: 'Angles greater than 90° and less than 180° are obtuse.' },
        { id: 'c6m3_e3', q: 'A polygon with 6 sides is called a:', opts: ['Pentagon', 'Hexagon', 'Heptagon', 'Octagon'], ans: 1, exp: 'A 6-sided closed figure made of line segments is a hexagon.' }
      ],
      medium: [
        { id: 'c6m3_m1', q: 'Through what fraction of a clockwise revolution does the hour hand turn from 3 to 9?', opts: ['1/4', '1/2', '3/4', '1/3'], ans: 1, exp: 'From 3 to 9 is 6 hours out of 12, which is 6/12 = 1/2 revolution (180°).' },
        { id: 'c6m3_m2', q: 'How many diagonals does a regular pentagon have?', opts: ['3', '4', '5', '6'], ans: 2, exp: 'Number of diagonals = n(n-3)/2 = 5(2)/2 = 5.' },
        { id: 'c6m3_m3', q: 'Which direction will you face if you start facing North and make 3/4 of a revolution clockwise?', opts: ['East', 'South', 'West', 'North'], ans: 2, exp: '3/4 clockwise from North goes East (1/4) -> South (2/4) -> West (3/4).' }
      ],
      hard: [
        { id: 'c6m3_h1', q: 'What is the angle between the hands of a clock at 4:00?', opts: ['90°', '120°', '150°', '100°'], ans: 1, exp: 'Each hour mark is 360°/12 = 30°. At 4:00, angle = 4 × 30° = 120°.' },
        { id: 'c6m3_h2', q: 'How many right angles are turned when moving from North to South-East clockwise?', opts: ['1', '1.5', '2', '2.5'], ans: 1, exp: 'North to East is 90° (1 right angle) and East to South-East is 45° (0.5), total 1.5 right angles.' },
        { id: 'c6m3_h3', q: 'If two angles of a triangle are 65° and 45°, what is the third angle?', opts: ['60°', '70°', '80°', '75°'], ans: 1, exp: 'Sum of angles in a triangle is 180°. Third angle = 180° - (65° + 45°) = 70°.' }
      ]
    },
    {
      id: 'c6m_ch4',
      name: '4. Integers (The Other Side of Zero)',
      easy: [
        { id: 'c6m4_e1', q: 'Which integer is greater: -15 or -8?', opts: ['-15', '-8', 'Both equal', 'Cannot compare'], ans: 1, exp: 'On a number line, -8 lies to the right of -15, so -8 > -15.' },
        { id: 'c6m4_e2', q: 'What is the additive inverse of -23?', opts: ['-23', '0', '23', '1/23'], ans: 2, exp: '-23 + 23 = 0, so the additive inverse of -23 is +23.' },
        { id: 'c6m4_e3', q: 'A lift goes 3 floors below ground level. Which integer represents this floor?', opts: ['+3', '0', '-3', '-4'], ans: 2, exp: 'Below ground (zero) is represented by negative integers: -3.' }
      ],
      medium: [
        { id: 'c6m4_m1', q: 'Evaluate: (-12) + 19 + (-7)', opts: ['0', '14', '-14', '2'], ans: 0, exp: '(-12) + (-7) = -19; -19 + 19 = 0.' },
        { id: 'c6m4_m2', q: 'Find the value of (-20) - (-35).', opts: ['-55', '-15', '15', '55'], ans: 2, exp: 'Subtracting -35 equals adding +35: -20 + 35 = 15.' },
        { id: 'c6m4_m3', q: 'How many integers lie strictly between -5 and 3?', opts: ['6', '7', '8', '9'], ans: 1, exp: 'Integers between -5 and 3 are -4, -3, -2, -1, 0, 1, 2 (7 integers).' }
      ],
      hard: [
        { id: 'c6m4_h1', q: 'At sunrise the temperature was -6°C. By noon it rose by 11°C, then dropped by 8°C at night. Final temp?', opts: ['-3°C', '3°C', '-5°C', '1°C'], ans: 0, exp: '-6 + 11 - 8 = 5 - 8 = -3°C.' },
        { id: 'c6m4_h2', q: 'What integer must be added to -18 to get 12?', opts: ['-6', '6', '30', '-30'], ans: 2, exp: '12 - (-18) = 12 + 18 = 30.' },
        { id: 'c6m4_h3', q: 'Calculate: 1 - 2 + 3 - 4 + 5 - 6 + 7 - 8 + 9 - 10', opts: ['-5', '5', '-10', '0'], ans: 0, exp: 'Each pair (1-2), (3-4), (5-6), (7-8), (9-10) equals -1. Five pairs give -5.' }
      ]
    },
    {
      id: 'c6m_ch5',
      name: '5. Fractions & Decimals',
      easy: [
        { id: 'c6m5_e1', q: 'Which fraction is equivalent to 3/5?', opts: ['6/15', '9/15', '12/25', '6/8'], ans: 1, exp: 'Multiplying numerator and denominator of 3/5 by 3 gives 9/15.' },
        { id: 'c6m5_e2', q: 'Write 7/100 as a decimal.', opts: ['0.7', '0.07', '0.007', '7.0'], ans: 1, exp: '7 hundredths is written as 0.07.' },
        { id: 'c6m5_e3', q: 'What fraction of an hour is 15 minutes?', opts: ['1/2', '1/3', '1/4', '1/5'], ans: 2, exp: '15 / 60 = 1/4 of an hour.' }
      ],
      medium: [
        { id: 'c6m5_m1', q: 'Simplify: 2/3 + 1/6', opts: ['3/9', '5/6', '1/2', '7/6'], ans: 1, exp: '2/3 = 4/6, so 4/6 + 1/6 = 5/6.' },
        { id: 'c6m5_m2', q: 'Subtract 2.35 from 5.1.', opts: ['2.75', '2.85', '3.25', '2.65'], ans: 0, exp: '5.10 - 2.35 = 2.75.' },
        { id: 'c6m5_m3', q: 'Convert the mixed fraction 3 4/7 into an improper fraction.', opts: ['19/7', '25/7', '21/7', '14/7'], ans: 1, exp: '(3 × 7 + 4)/7 = 25/7.' }
      ],
      hard: [
        { id: 'c6m5_h1', q: 'Ravi walked 1 3/4 km in the morning and 2 2/5 km in the evening. Total distance walked?', opts: ['4 3/20 km', '3 5/9 km', '4 1/10 km', '3 17/20 km'], ans: 0, exp: '7/4 + 12/5 = (35 + 48)/20 = 83/20 = 4 3/20 km.' },
        { id: 'c6m5_h2', q: 'Which of these is the largest: 0.45, 9/20, 0.405, 2/5?', opts: ['0.45 and 9/20 are equal and largest', '0.405', '2/5', '9/20 is strictly larger than 0.45'], ans: 0, exp: '9/20 = 0.45 and 2/5 = 0.40, so 0.45 and 9/20 are equal and largest.' },
        { id: 'c6m5_h3', q: 'A wire of length 7/8 m broke into two pieces. One piece is 1/4 m. How long is the other piece?', opts: ['5/8 m', '3/4 m', '6/4 m', '3/8 m'], ans: 0, exp: '7/8 - 1/4 = 7/8 - 2/8 = 5/8 m.' }
      ]
    },
    {
      id: 'c6m_ch6',
      name: '6. Perimeter and Area (Mensuration)',
      easy: [
        { id: 'c6m6_e1', q: 'Find the perimeter of a square whose side is 7 cm.', opts: ['14 cm', '28 cm', '49 cm', '21 cm'], ans: 1, exp: 'Perimeter of square = 4 × side = 4 × 7 = 28 cm.' },
        { id: 'c6m6_e2', q: 'Area of a rectangle of length 9 cm and breadth 4 cm is:', opts: ['26 sq cm', '36 sq cm', '13 sq cm', '72 sq cm'], ans: 1, exp: 'Area = length × breadth = 9 × 4 = 36 sq cm.' },
        { id: 'c6m6_e3', q: 'Perimeter of an equilateral triangle with side 8 cm is:', opts: ['16 cm', '24 cm', '32 cm', '64 cm'], ans: 1, exp: 'All 3 sides are equal: 3 × 8 = 24 cm.' }
      ],
      medium: [
        { id: 'c6m6_m1', q: 'A rectangular park is 50 m long and 30 m wide. How much distance does Meena cover in 3 rounds?', opts: ['160 m', '480 m', '320 m', '4500 m'], ans: 1, exp: '1 round = 2(50 + 30) = 160 m. 3 rounds = 3 × 160 = 480 m.' },
        { id: 'c6m6_m2', q: 'The perimeter of a square is 64 cm. What is its area?', opts: ['256 sq cm', '128 sq cm', '64 sq cm', '512 sq cm'], ans: 0, exp: 'Side = 64 / 4 = 16 cm. Area = 16 × 16 = 256 sq cm.' },
        { id: 'c6m6_m3', q: 'Area of a rectangle is 120 sq m and its length is 15 m. Find its breadth.', opts: ['6 m', '8 m', '10 m', '9 m'], ans: 1, exp: 'Breadth = Area / Length = 120 / 15 = 8 m.' }
      ],
      hard: [
        { id: 'c6m6_h1', q: 'A wire in the shape of a square of side 10 cm is rebent into a rectangle of length 12 cm. Find its breadth.', opts: ['8 cm', '6 cm', '10 cm', '14 cm'], ans: 0, exp: 'Perimeter stays 4 × 10 = 40 cm. 2(12 + b) = 40 -> 12 + b = 20 -> b = 8 cm.' },
        { id: 'c6m6_h2', q: 'How many tiles of size 10 cm × 12 cm are needed to cover a floor 3 m × 4 m?', opts: ['100', '1000', '1200', '500'], ans: 1, exp: 'Floor area = 300 × 400 = 120,000 sq cm. Tile area = 120 sq cm. Tiles = 120,000 / 120 = 1000.' },
        { id: 'c6m6_h3', q: 'If the side of a square is doubled, its area becomes how many times the original area?', opts: ['2 times', '3 times', '4 times', '8 times'], ans: 2, exp: 'New area = (2s)^2 = 4s^2, which is 4 times the original area.' }
      ]
    },
    {
      id: 'c6m_ch7',
      name: '7. Algebra & Symmetry',
      easy: [
        { id: 'c6m7_e1', q: 'How many lines of symmetry does an equilateral triangle have?', opts: ['1', '2', '3', '0'], ans: 2, exp: 'An equilateral triangle has 3 equal sides and 3 lines of symmetry.' },
        { id: 'c6m7_e2', q: 'If each matchbox has 50 matchsticks, how many matchsticks are in m matchboxes?', opts: ['50 + m', '50 - m', '50m', '50 / m'], ans: 2, exp: 'Total matchsticks = 50 × m = 50m.' },
        { id: 'c6m7_e3', q: 'How many lines of symmetry does a circle have?', opts: ['2', '4', '8', 'Infinitely many'], ans: 3, exp: 'Every diameter is a line of symmetry, so a circle has infinitely many.' }
      ],
      medium: [
        { id: 'c6m7_m1', q: 'Rani is y years old now. What will be her age 5 years from now?', opts: ['5y', 'y - 5', 'y + 5', 'y / 5'], ans: 2, exp: 'After 5 years, her age increases by 5: y + 5.' },
        { id: 'c6m7_m2', q: 'Solve the equation: 3x = 24', opts: ['x = 6', 'x = 8', 'x = 21', 'x = 72'], ans: 1, exp: 'x = 24 / 3 = 8.' },
        { id: 'c6m7_m3', q: 'How many lines of symmetry does a rectangle (not a square) have?', opts: ['1', '2', '4', '0'], ans: 1, exp: 'A rectangle has 2 lines of symmetry (the two perpendicular bisectors of opposite sides).' }
      ],
      hard: [
        { id: 'c6m7_h1', q: 'If n matchstick squares are joined in a row sharing sides (4 for 1st, +3 for each next), how many sticks for n squares?', opts: ['4n', '3n + 1', '3n - 1', '4n - 1'], ans: 1, exp: '1st square takes 4 sticks; each extra square needs 3 more -> 3n + 1.' },
        { id: 'c6m7_h2', q: 'Which capital English letter has BOTH horizontal and vertical lines of symmetry?', opts: ['A', 'M', 'H', 'E'], ans: 2, exp: 'The letter H is symmetric about both horizontal and vertical midlines.' },
        { id: 'c6m7_h3', q: 'Write an expression for: "7 subtracted from 5 times a number p".', opts: ['7 - 5p', '5p - 7', '5(p - 7)', '5p + 7'], ans: 1, exp: '5 times p is 5p; 7 subtracted from it is 5p - 7.' }
      ]
    },
    {
      id: 'c6m_ch8',
      name: '8. Ratio, Proportion & Data Handling',
      easy: [
        { id: 'c6m8_e1', q: 'Find the simplest ratio of 25 to 100.', opts: ['1 : 4', '4 : 1', '1 : 5', '5 : 20'], ans: 0, exp: 'Dividing both 25 and 100 by 25 gives 1 : 4.' },
        { id: 'c6m8_e2', q: 'In a pictograph, if 1 symbol represents 10 books, how many symbols represent 60 books?', opts: ['5', '6', '10', '60'], ans: 1, exp: '60 / 10 = 6 symbols.' },
        { id: 'c6m8_e3', q: 'Are 4 : 6 and 8 : 12 in proportion?', opts: ['Yes', 'No', 'Only if reversed', 'Cannot say'], ans: 0, exp: 'Both simplify to 2 : 3, so they are in proportion.' }
      ],
      medium: [
        { id: 'c6m8_m1', q: 'Find the ratio of 40 cm to 2 m.', opts: ['20 : 1', '1 : 5', '2 : 100', '1 : 20'], ans: 1, exp: '2 m = 200 cm. Ratio = 40 : 200 = 1 : 5.' },
        { id: 'c6m8_m2', q: 'If 6 notebooks cost ₹90, what is the cost of 10 notebooks?', opts: ['₹120', '₹150', '₹180', '₹135'], ans: 1, exp: '1 notebook costs 90/6 = ₹15. 10 notebooks cost 10 × 15 = ₹150.' },
        { id: 'c6m8_m3', q: 'Find x if 3 : 5 :: 12 : x.', opts: ['15', '20', '25', '18'], ans: 1, exp: 'Product of means = product of extremes: 3x = 5 × 12 = 60 -> x = 20.' }
      ],
      hard: [
        { id: 'c6m8_h1', q: 'Divide ₹360 between Aman and Priya in the ratio 4 : 5. How much does Priya get?', opts: ['₹160', '₹200', '₹180', '₹220'], ans: 1, exp: 'Total parts = 4 + 5 = 9. Priya gets (5/9) × 360 = ₹200.' },
        { id: 'c6m8_h2', q: 'A car travels 180 km in 4 hours. How far will it travel in 7 hours at the same speed?', opts: ['305 km', '315 km', '320 km', '280 km'], ans: 1, exp: 'Speed = 180/4 = 45 km/h. In 7 hours: 45 × 7 = 315 km.' },
        { id: 'c6m8_h3', q: 'Present ages of father and son are 42 and 14 years. Ratio of father’s age to son’s age when son was 12?', opts: ['3 : 1', '10 : 3', '7 : 2', '21 : 6'], ans: 1, exp: '2 years ago, father was 40 and son was 12. Ratio 40 : 12 = 10 : 3.' }
      ]
    }
  ],
  science: [
    {
      id: 'c6s_ch1',
      name: '1. Components of Food & Mindful Eating',
      easy: [
        { id: 'c6s1_e1', q: 'Which nutrient gives quick energy to the body?', opts: ['Carbohydrates', 'Vitamins', 'Minerals', 'Roughage'], ans: 0, exp: 'Carbohydrates and fats are energy-giving foods; carbohydrates provide instant energy.' },
        { id: 'c6s1_e2', q: 'Deficiency of Vitamin C causes which disease?', opts: ['Rickets', 'Scurvy', 'Goitre', 'Beri-beri'], ans: 1, exp: 'Lack of Vitamin C causes scurvy (bleeding gums).' },
        { id: 'c6s1_e3', q: 'Which chemical solution tests the presence of starch in food?', opts: ['Copper sulphate', 'Iodine solution', 'Vinegar', 'Lime water'], ans: 1, exp: 'Dilute iodine turns blue-black in the presence of starch.' }
      ],
      medium: [
        { id: 'c6s1_m1', q: 'A food item turns violet when tested with copper sulphate and caustic soda. Which nutrient is present?', opts: ['Starch', 'Fat', 'Protein', 'Vitamin A'], ans: 2, exp: 'Biuret test (CuSO4 + NaOH) turns violet in the presence of protein.' },
        { id: 'c6s1_m2', q: 'Goitre (swollen neck gland) is caused by the deficiency of:', opts: ['Iron', 'Calcium', 'Iodine', 'Phosphorus'], ans: 2, exp: 'Iodine deficiency leads to improper thyroid function and goitre.' },
        { id: 'c6s1_m3', q: 'Why are millets like ragi and jowar called nutri-cereals?', opts: ['They contain only water', 'They are rich in minerals, fibre and vitamins', 'They have zero calories', 'They grow without soil'], ans: 1, exp: 'Millets provide high dietary fibre, iron, calcium, and essential vitamins.' }
      ],
      hard: [
        { id: 'c6s1_h1', q: 'A child has soft, bent leg bones. Which vitamin deficiency and food source apply?', opts: ['Vitamin D — Sunlight & Milk', 'Vitamin A — Carrots', 'Vitamin B1 — Rice', 'Vitamin C — Lemon'], ans: 0, exp: 'Rickets is caused by Vitamin D deficiency, which helps absorb calcium for bones.' },
        { id: 'c6s1_h2', q: 'Why does dietary fibre (roughage) matter even though it provides no nutrients?', opts: ['It builds muscles', 'It helps get rid of undigested food smoothly', 'It gives blue-black colour', 'It replaces water'], ans: 1, exp: 'Roughage adds bulk and helps our body eliminate undigested waste smoothly.' },
        { id: 'c6s1_h3', q: 'What are "food miles"?', opts: ['Calories burnt running', 'Distance food travels from farm to consumer', 'Shelf life in days', 'Length of small intestine'], ans: 1, exp: 'Food miles measure how far food travels from producer to your plate.' }
      ]
    },
    {
      id: 'c6s_ch2',
      name: '2. Sorting Materials Around Us',
      easy: [
        { id: 'c6s2_e1', q: 'Materials through which we can see clearly are called:', opts: ['Opaque', 'Translucent', 'Transparent', 'Lustrous'], ans: 2, exp: 'Transparent objects like clear glass allow light to pass clearly.' },
        { id: 'c6s2_e2', q: 'Which of the following dissolves completely in water?', opts: ['Sand', 'Chalk powder', 'Sugar', 'Sawdust'], ans: 2, exp: 'Sugar is soluble in water; sand, chalk, and sawdust are insoluble.' },
        { id: 'c6s2_e3', q: 'Freshly cut copper and aluminium show shine. This property is called:', opts: ['Hardness', 'Lustre', 'Solubility', 'Opacity'], ans: 1, exp: 'Metals typically have a shiny appearance called lustre.' }
      ],
      medium: [
        { id: 'c6s2_m1', q: 'Oiled paper is an example of which type of material?', opts: ['Transparent', 'Translucent', 'Opaque', 'Magnetic'], ans: 1, exp: 'Oiled paper lets light pass partially, making objects look blurry (translucent).' },
        { id: 'c6s2_m2', q: 'Why do shopkeepers keep biscuits and sweets in transparent glass jars?', opts: ['Glass is softer', 'Buyers can easily see the items inside', 'Glass heats food', 'To make jars heavier'], ans: 1, exp: 'Transparency lets customers see items inside without opening the jar.' },
        { id: 'c6s2_m3', q: 'Which liquid is immiscible with water and floats on top?', opts: ['Vinegar', 'Lemon juice', 'Mustard oil', 'Glycerine'], ans: 2, exp: 'Mustard oil does not mix with water and is less dense, so it floats.' }
      ],
      hard: [
        { id: 'c6s2_h1', q: 'Why is a dry leaf able to float on water while an iron nail sinks?', opts: ['Leaf is greener', 'Leaf has lower density / displaces enough water', 'Iron dissolves', 'Water pulls iron chemically'], ans: 1, exp: 'Objects less dense than water float; iron is much denser than water so the nail sinks.' },
        { id: 'c6s2_h2', q: 'Why do aquatic animals need oxygen dissolved in water?', opts: ['For swimming faster', 'For respiration underwater', 'For photosynthesis', 'To stay warm'], ans: 1, exp: 'Dissolved oxygen gas in water is essential for respiration in fish and aquatic life.' },
        { id: 'c6s2_h3', q: 'Why does a freshly rubbed iron rod shine while an old one looks dull?', opts: ['Air and moisture form a dull rust/oxide layer on top', 'Iron loses mass permanently', 'Old iron becomes wood', 'Light stops reflecting after a day'], ans: 0, exp: 'Exposure to air and moisture tarnishes the metal surface, hiding its lustre.' }
      ]
    },
    {
      id: 'c6s_ch3',
      name: '3. Separation of Substances',
      easy: [
        { id: 'c6s3_e1', q: 'Which method separates heavier grains from lighter husk using wind?', opts: ['Filtration', 'Winnowing', 'Sieving', 'Decantation'], ans: 1, exp: 'Winnowing uses wind or blowing air to separate lighter husk from heavier grain.' },
        { id: 'c6s3_e2', q: 'Tea leaves are separated from brewed tea using a strainer. This is:', opts: ['Threshing', 'Filtration', 'Evaporation', 'Winnowing'], ans: 1, exp: 'Straining insoluble solid tea leaves from liquid tea is filtration.' },
        { id: 'c6s3_e3', q: 'Common salt is obtained from sea water mainly by:', opts: ['Sieving', 'Evaporation', 'Churning', 'Handpicking'], ans: 1, exp: 'Water evaporates under sunlight leaving solid salt crystals behind.' }
      ],
      medium: [
        { id: 'c6s3_m1', q: 'Beating harvested stalks on a hard surface to separate seeds is called:', opts: ['Threshing', 'Winnowing', 'Condensation', 'Sieving'], ans: 0, exp: 'Threshing frees grain seeds from stalks.' },
        { id: 'c6s3_m2', q: 'What happens when a saturated salt solution is heated?', opts: ['No more salt can ever dissolve', 'It can dissolve some more salt', 'Salt turns to gas', 'Water freezes'], ans: 1, exp: 'Solubility of solids like salt generally increases on heating.' },
        { id: 'c6s3_m3', q: 'Allowing mud to settle at the bottom of water is called:', opts: ['Filtration', 'Sedimentation', 'Evaporation', 'Churning'], ans: 1, exp: 'Heavy insoluble particles settling down at the bottom is sedimentation.' }
      ],
      hard: [
        { id: 'c6s3_h1', q: 'Which sequence separates a mixture of sand, salt, and water?', opts: ['Evaporation then Sieving', 'Filtration then Evaporation', 'Winnowing then Condensation', 'Magnetism then Decantation'], ans: 1, exp: 'Filtration removes insoluble sand; evaporation recovers salt from the filtrate.' },
        { id: 'c6s3_h2', q: 'Why is filter paper better than a cloth piece for muddy water?', opts: ['It has much finer pores', 'It dissolves mud', 'It boils water', 'It adds salt'], ans: 0, exp: 'Filter paper has microscopic pores that trap even very fine suspended clay particles.' },
        { id: 'c6s3_h3', q: 'Water droplets appear on the outside of an ice-cold glass due to:', opts: ['Evaporation', 'Condensation', 'Sedimentation', 'Sublimation'], ans: 1, exp: 'Water vapour in warm air cools on the cold glass and condenses into liquid droplets.' }
      ]
    },
    {
      id: 'c6s_ch4',
      name: '4. Diversity in Living World & Habitats',
      easy: [
        { id: 'c6s4_e1', q: 'Plants with green, tender stems and short height are called:', opts: ['Trees', 'Shrubs', 'Herbs', 'Creepers'], ans: 2, exp: 'Herbs have soft green stems and are usually short (e.g., tomato, coriander).' },
        { id: 'c6s4_e2', q: 'Leaves with parallel lines on the leaf blade show:', opts: ['Reticulate venation', 'Parallel venation', 'Tap root', 'Transpiration'], ans: 1, exp: 'Grass, wheat, and banana leaves show parallel venation.' },
        { id: 'c6s4_e3', q: 'Which habitat has camels with padded feet and humps?', opts: ['Mountain', 'Desert', 'Marine', 'Grassland'], ans: 1, exp: 'Camels are adapted to hot desert conditions.' }
      ],
      medium: [
        { id: 'c6s4_m1', q: 'A plant has leaves with reticulate venation. Which root type will it most likely have?', opts: ['Fibrous root', 'Tap root', 'No roots', 'Aerial stem'], ans: 1, exp: 'Dicot plants with reticulate leaf venation generally possess a tap root system.' },
        { id: 'c6s4_m2', q: 'Why do cactus plants have spines instead of broad leaves?', opts: ['To attract birds', 'To reduce water loss by transpiration', 'To absorb moonlight', 'To float on water'], ans: 1, exp: 'Spines minimize surface area, greatly reducing transpiration in dry deserts.' },
        { id: 'c6s4_m3', q: 'Why are mountain trees like pine often cone-shaped with sloping branches?', opts: ['To absorb more snow', 'To let rainwater and snow slide off easily', 'To catch insects', 'To stop wind'], ans: 1, exp: 'Sloping branches prevent heavy snow from accumulating and breaking the tree.' }
      ],
      hard: [
        { id: 'c6s4_h1', q: 'Which feature helps aquatic plants with ribbon-like leaves survive in flowing rivers?', opts: ['Thick woody bark', 'Flexible hollow stems and narrow leaves that do not tear', 'Deep tap roots', 'Waxy spines'], ans: 1, exp: 'Narrow ribbon-like leaves bend with water currents without getting damaged.' },
        { id: 'c6s4_h2', q: 'How do dolphins and whales breathe even though they live in oceans?', opts: ['Through gills', 'Through blowholes/nostrils by surfacing to breathe air', 'Through skin', 'They do not breathe'], ans: 1, exp: 'Dolphins and whales are mammals with lungs; they surface to inhale air via blowholes.' },
        { id: 'c6s4_h3', q: 'Plants having two cotyledons in their seeds belong to:', opts: ['Monocots', 'Dicots', 'Fungi', 'Algae'], ans: 1, exp: 'Seeds that split into two halves (cotyledons) like gram and pea are dicots.' }
      ]
    },
    {
      id: 'c6s_ch5',
      name: '5. Motion & Measurement of Distances',
      easy: [
        { id: 'c6s5_e1', q: 'What is the SI unit of length?', opts: ['Centimetre', 'Kilometre', 'Metre', 'Inch'], ans: 2, exp: 'The standard international (SI) unit of length is metre (m).' },
        { id: 'c6s5_e2', q: 'How many centimetres make 1 metre?', opts: ['10', '100', '1000', '50'], ans: 1, exp: '1 metre = 100 centimetres.' },
        { id: 'c6s5_e3', q: 'Motion of a pendulum or a child on a swing is:', opts: ['Rectilinear', 'Circular', 'Periodic (Oscillatory)', 'Random'], ans: 2, exp: 'A pendulum repeats its motion at fixed intervals of time (periodic motion).' }
      ],
      medium: [
        { id: 'c6s5_m1', q: 'Convert 3.4 km into metres.', opts: ['340 m', '3400 m', '34 m', '34,000 m'], ans: 1, exp: '1 km = 1000 m, so 3.4 × 1000 = 3400 m.' },
        { id: 'c6s5_m2', q: 'Why are pace or handspan NOT reliable units of measurement?', opts: ['They are too long', 'Body sizes differ from person to person', 'They need electricity', 'They measure only liquids'], ans: 1, exp: 'Handspan and cubit vary among individuals, so standard units are required.' },
        { id: 'c6s5_m3', q: 'Which pair of motions does a spinning ceiling fan show?', opts: ['Rectilinear only', 'Circular & Periodic', 'Only Linear', 'Zigzag'], ans: 1, exp: 'Fan blades move in circles repeatedly at fixed time intervals.' }
      ],
      hard: [
        { id: 'c6s5_h1', q: 'While measuring a pencil using a broken scale starting at 2.5 cm, the other end reads 11.8 cm. Actual length?', opts: ['11.8 cm', '9.3 cm', '14.3 cm', '9.5 cm'], ans: 1, exp: 'Actual length = Final reading - Initial reading = 11.8 - 2.5 = 9.3 cm.' },
        { id: 'c6s5_h2', q: 'How do you measure the length of a curved line accurately in class?', opts: ['With a straight ruler directly', 'Using a thread along the curve, then measuring the thread on a ruler', 'By weighing it', 'By guessing'], ans: 1, exp: 'Trace the curve with a non-stretchable thread, mark ends, and stretch along a metre scale.' },
        { id: 'c6s5_h3', q: 'A wheel rolling on a straight road undergoes:', opts: ['Only circular motion', 'Only rectilinear motion', 'Both rotational and rectilinear motion', 'Periodic motion only'], ans: 2, exp: 'The wheel rotates about its axle while its centre moves forward in a straight line.' }
      ]
    },
    {
      id: 'c6s_ch6',
      name: '6. Light, Shadows & Reflections',
      easy: [
        { id: 'c6s6_e1', q: 'Objects that emit light of their own (like the Sun and a glowing bulb) are called:', opts: ['Opaque', 'Luminous', 'Translucent', 'Reflected'], ans: 1, exp: 'Luminous objects generate and emit their own light.' },
        { id: 'c6s6_e2', q: 'A shadow is formed when light is blocked by:', opts: ['A transparent glass', 'An opaque object', 'Clean air', 'Pure water'], ans: 1, exp: 'Opaque objects block light completely, creating a dark region (shadow) behind them.' },
        { id: 'c6s6_e3', q: 'What kind of image is formed by a pinhole camera?', opts: ['Upright (erect)', 'Upside down (inverted)', 'Always magnified', 'No image'], ans: 1, exp: 'Light rays travel in straight lines and cross at the pinhole, forming an inverted image.' }
      ],
      medium: [
        { id: 'c6s6_m1', q: 'If you wear a red shirt, what colour will your shadow be on a white wall?', opts: ['Red', 'Dark/Black', 'White', 'Blue'], ans: 1, exp: 'A shadow is simply absence of light and is always dark/black regardless of the object’s colour.' },
        { id: 'c6s6_m2', q: 'Which three things are needed to observe a shadow?', opts: ['Light source, opaque object, and a screen', 'Mirror, water, and lens', 'Transparent glass, dark room, and prism', 'Only a light source'], ans: 0, exp: 'Shadows require a light source, an opaque blocker, and a surface/screen.' },
        { id: 'c6s6_m3', q: 'Light travels in a:', opts: ['Curved path', 'Zigzag line', 'Straight line', 'Spiral'], ans: 2, exp: 'Rectilinear propagation means light travels in straight lines.' }
      ],
      hard: [
        { id: 'c6s6_h1', q: 'If you move an opaque ball closer to a small torch, what happens to its shadow on the wall?', opts: ['Shadow becomes smaller', 'Shadow becomes larger', 'Shadow disappears', 'Shadow turns white'], ans: 1, exp: 'Closer to the point source, the object blocks a wider cone of light, making the shadow bigger.' },
        { id: 'c6s6_h2', q: 'Why can we see the Moon shining at night if it is non-luminous?', opts: ['It generates electricity', 'It reflects sunlight towards Earth', 'It glows with stars inside', 'It emits X-rays'], ans: 1, exp: 'The Moon does not produce light; we see the sunlight reflected off its surface.' },
        { id: 'c6s6_h3', q: 'In a plane mirror, raising your right hand makes your image appear to raise its left hand. This is:', opts: ['Dispersion', 'Lateral inversion', 'Refraction', 'Diffraction'], ans: 1, exp: 'Left-right reversal in a plane mirror is called lateral inversion.' }
      ]
    },
    {
      id: 'c6s_ch7',
      name: '7. Electricity, Circuits & Magnets',
      easy: [
        { id: 'c6s7_e1', q: 'Which terminal is the metal cap of a dry electric cell?', opts: ['Negative (-)', 'Positive (+)', 'Neutral', 'Insulator'], ans: 1, exp: 'The raised metal cap is the positive (+) terminal and the flat base is negative (-).' },
        { id: 'c6s7_e2', q: 'Which of these is a magnetic material?', opts: ['Plastic', 'Wood', 'Iron', 'Glass'], ans: 2, exp: 'Iron, nickel, and cobalt are attracted by magnets.' },
        { id: 'c6s7_e3', q: 'Which material is a good conductor of electricity?', opts: ['Rubber', 'Copper', 'Plastic', 'Dry wood'], ans: 1, exp: 'Copper metal conducts electric current easily.' }
      ],
      medium: [
        { id: 'c6s7_m1', q: 'Where are the magnetic poles located in a bar magnet?', opts: ['Only in the middle', 'Near the two ends', 'Uniformly everywhere', 'On one side only'], ans: 1, exp: 'Magnetic attraction is strongest near the two ends (North and South poles).' },
        { id: 'c6s7_m2', q: 'Why do electricians wear rubber gloves while repairing wires?', opts: ['Rubber looks clean', 'Rubber is an insulator that prevents electric shock', 'Rubber increases voltage', 'Rubber conducts current'], ans: 1, exp: 'Rubber does not allow current to pass through, protecting the body from shock.' },
        { id: 'c6s7_m3', q: 'In a closed circuit, what happens when the filament of a bulb breaks?', opts: ['Bulb glows brighter', 'Circuit breaks (becomes open) and bulb stops glowing', 'Cell explodes', 'Switch turns on'], ans: 1, exp: 'A broken filament interrupts the path of current, creating an open (fused) circuit.' }
      ],
      hard: [
        { id: 'c6s7_h1', q: 'Two bar magnets are brought near each other and push away (repel). Which poles face each other?', opts: ['North and South', 'Like poles (N–N or S–S)', 'Unlike poles', 'Middle and end'], ans: 1, exp: 'Like poles repel each other while unlike poles attract.' },
        { id: 'c6s7_h2', q: 'How can a bar magnet lose its magnetic property?', opts: ['Keeping in a box with keepers', 'Heating strongly, hammering, or dropping repeatedly', 'Touching iron filings', 'Floating in cold water'], ans: 1, exp: 'Heating, hammering, or dropping disarranges magnetic domains and weakens the magnet.' },
        { id: 'c6s7_h3', q: 'What is the surest test for magnetism between two metal bars?', opts: ['Attraction', 'Repulsion', 'Colour test', 'Weight test'], ans: 1, exp: 'A magnet attracts both another magnet and plain iron, but only another magnet can repel it.' }
      ]
    },
    {
      id: 'c6s_ch8',
      name: '8. Air, Water & Nature’s Treasures',
      easy: [
        { id: 'c6s8_e1', q: 'Which gas makes up about 78% of Earth’s atmosphere?', opts: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'], ans: 1, exp: 'Air consists of ~78% nitrogen, ~21% oxygen, and ~1% other gases.' },
        { id: 'c6s8_e2', q: 'Which gas is essential for burning and respiration?', opts: ['Nitrogen', 'Oxygen', 'Helium', 'Neon'], ans: 1, exp: 'Oxygen supports combustion and respiration.' },
        { id: 'c6s8_e3', q: 'Collecting and storing rainwater for future recharge is called:', opts: ['Winnowing', 'Rainwater harvesting', 'Deforestation', 'Distillation'], ans: 1, exp: 'Rainwater harvesting captures rooftop/surface rainwater to replenish groundwater.' }
      ],
      medium: [
        { id: 'c6s8_m1', q: 'Why do earthworms come out of the soil during heavy rains?', opts: ['To sunbathe', 'Water fills soil air spaces so they come up to breathe', 'To eat leaves', 'Because soil freezes'], ans: 1, exp: 'Rainwater displaces air trapped in soil burrows, forcing earthworms up for oxygen.' },
        { id: 'c6s8_m2', q: 'Why do traffic policemen at busy crossings wear masks?', opts: ['To hide identity', 'To avoid inhaling smoke and fine dust particles', 'To keep warm', 'To speak louder'], ans: 1, exp: 'Vehicle exhaust contains harmful smoke and dust particles.' },
        { id: 'c6s8_m3', q: 'Which percentage of Earth’s air is oxygen?', opts: ['78%', '21%', '1%', '50%'], ans: 1, exp: 'Oxygen forms roughly 21% (about one-fifth) of atmospheric air.' }
      ],
      hard: [
        { id: 'c6s8_h1', q: 'When water is gently heated in a beaker, tiny bubbles appear on the inner walls before boiling. Why?', opts: ['Glass melts', 'Air dissolved in water escapes on heating', 'Water turns into nitrogen', 'Hydrogen burns'], ans: 1, exp: 'Warm water holds less dissolved gas, so dissolved air bubbles out first.' },
        { id: 'c6s8_h2', q: 'Why are trees called the "lungs of nature"?', opts: ['They absorb O2 and release CO2 only', 'They take in CO2 and release O2 via photosynthesis, balancing air gases', 'They stop wind completely', 'They store petrol'], ans: 1, exp: 'Green plants maintain the O2–CO2 balance through photosynthesis.' },
        { id: 'c6s8_h3', q: 'Which renewable resource rotates windmills to pump water or generate electricity?', opts: ['Coal', 'Moving air (Wind)', 'Petroleum', 'Natural gas'], ans: 1, exp: 'Wind is kinetic energy of moving air and is a clean renewable resource.' }
      ]
    }
  ]
};

window.RANKERS_QUIZ_DATA['7'] = {
  maths: [
    {
      id: 'c7m_ch1',
      name: '1. Integers',
      easy: [
        { id: 'c7m1_e1', q: 'What is (-5) × (-8)?', opts: ['-40', '40', '-13', '13'], ans: 1, exp: 'Product of two negative integers is positive: (-5) × (-8) = +40.' },
        { id: 'c7m1_e2', q: 'Evaluate: (-36) ÷ 9', opts: ['4', '-4', '-27', '27'], ans: 1, exp: 'Negative divided by positive gives negative: -36 / 9 = -4.' },
        { id: 'c7m1_e3', q: 'Which integer multiplied by (-1) gives 37?', opts: ['37', '-37', '0', '1'], ans: 1, exp: '(-37) × (-1) = +37.' }
      ],
      medium: [
        { id: 'c7m1_m1', q: 'Find: (-2) × (-3) × (-4) × (-1)', opts: ['-24', '24', '10', '-10'], ans: 1, exp: 'There are 4 (even) negative signs, so the product is positive: 2×3×4×1 = 24.' },
        { id: 'c7m1_m2', q: 'Evaluate using distributive property: 26 × (-48) + (-48) × (-36)', opts: ['480', '-480', '960', '-960'], ans: 0, exp: '(-48) × (26 - 36) = (-48) × (-10) = 480.' },
        { id: 'c7m1_m3', q: 'Division by zero (e.g., 5 ÷ 0) is:', opts: ['0', '5', '1', 'Not defined'], ans: 3, exp: 'Division by zero is undefined in mathematics.' }
      ],
      hard: [
        { id: 'c7m1_h1', q: 'In a test (+5) is given for every correct answer and (-2) for every wrong answer. Jay got 4 correct and 6 wrong. Total score?', opts: ['8', '20', '12', '-2'], ans: 0, exp: '4×5 + 6×(-2) = 20 - 12 = 8 marks.' },
        { id: 'c7m1_h2', q: 'An elevator descends into a mine shaft at 6 m/min from 10 m above ground. Time to reach -350 m?', opts: ['55 min', '60 min', '50 min', '65 min'], ans: 1, exp: 'Total distance = 10 - (-350) = 360 m. Time = 360 / 6 = 60 minutes.' },
        { id: 'c7m1_h3', q: 'Room temperature is 40°C and lowers by 5°C every hour. What is temperature after 10 hours?', opts: ['10°C', '-10°C', '0°C', '-15°C'], ans: 1, exp: '40 - (5 × 10) = 40 - 50 = -10°C.' }
      ]
    },
    {
      id: 'c7m_ch2',
      name: '2. Fractions & Decimals',
      easy: [
        { id: 'c7m2_e1', q: 'Find 2/3 of 27.', opts: ['9', '18', '12', '21'], ans: 1, exp: '(2/3) × 27 = 2 × 9 = 18.' },
        { id: 'c7m2_e2', q: 'What is the reciprocal of 5/9?', opts: ['9/5', '-5/9', '5/9', '4/9'], ans: 0, exp: 'Reciprocal flips numerator and denominator: 9/5.' },
        { id: 'c7m2_e3', q: 'Calculate: 0.4 × 0.2', opts: ['0.8', '0.08', '8.0', '0.008'], ans: 1, exp: '4 × 2 = 8, with 2 decimal places total -> 0.08.' }
      ],
      medium: [
        { id: 'c7m2_m1', q: 'Divide: 3/5 ÷ 6/5', opts: ['1/2', '2', '18/25', '9/10'], ans: 0, exp: '(3/5) × (5/6) = 3/6 = 1/2.' },
        { id: 'c7m2_m2', q: 'Evaluate: 15.6 ÷ 0.3', opts: ['5.2', '52', '0.52', '520'], ans: 1, exp: '15.6 / 0.3 = 156 / 3 = 52.' },
        { id: 'c7m2_m3', q: 'Find the area of a rectangle of length 5.7 cm and breadth 3 cm.', opts: ['17.1 sq cm', '15.1 sq cm', '8.7 sq cm', '17.4 sq cm'], ans: 0, exp: '5.7 × 3 = 17.1 sq cm.' }
      ],
      hard: [
        { id: 'c7m2_h1', q: 'A car covers 43.2 km in 2.4 litres of petrol. Distance covered in 1 litre?', opts: ['16 km', '18 km', '20 km', '14 km'], ans: 1, exp: '43.2 / 2.4 = 432 / 24 = 18 km.' },
        { id: 'c7m2_h2', q: 'Each side of a regular polygon is 2.5 cm and perimeter is 12.5 cm. How many sides?', opts: ['4', '5', '6', '8'], ans: 1, exp: 'Number of sides = 12.5 / 2.5 = 5 (a pentagon).' },
        { id: 'c7m2_h3', q: 'Sushant reads 1/3 part of a book in 1 hour. How much part will he read in 2 1/5 hours?', opts: ['11/15', '7/15', '3/5', '2/15'], ans: 0, exp: '(1/3) × (11/5) = 11/15.' }
      ]
    },
    {
      id: 'c7m_ch3',
      name: '3. Data Handling',
      easy: [
        { id: 'c7m3_e1', q: 'Find the mean of 4, 6, 8, 10, 12.', opts: ['6', '8', '10', '9'], ans: 1, exp: 'Sum = 40; count = 5. Mean = 40 / 5 = 8.' },
        { id: 'c7m3_e2', q: 'What is the mode of 2, 6, 5, 3, 6, 8, 6, 1?', opts: ['3', '5', '6', '8'], ans: 2, exp: '6 appears 3 times (most frequently), so mode = 6.' },
        { id: 'c7m3_e3', q: 'Range of data is defined as:', opts: ['Highest + Lowest', 'Highest - Lowest', 'Mean × 2', 'Middle value'], ans: 1, exp: 'Range = Highest observation - Lowest observation.' }
      ],
      medium: [
        { id: 'c7m3_m1', q: 'Find the median of: 17, 13, 25, 19, 21.', opts: ['25', '19', '21', '17'], ans: 1, exp: 'Ordered: 13, 17, 19, 21, 25. The middle value is 19.' },
        { id: 'c7m3_m2', q: 'A cricketer scored 58, 76, 40, 35, 46, 45, 0, 100 in 8 innings. Mean score?', opts: ['45', '50', '55', '48'], ans: 1, exp: 'Sum = 400; 400 / 8 = 50.' },
        { id: 'c7m3_m3', q: 'What is the range of ages: 23, 32, 41, 26, 54, 38?', opts: ['28', '31', '32', '15'], ans: 1, exp: 'Range = 54 - 23 = 31.' }
      ],
      hard: [
        { id: 'c7m3_h1', q: 'The mean of 5 numbers is 18. If one number is excluded, the mean becomes 16. Excluded number?', opts: ['24', '26', '28', '20'], ans: 1, exp: 'Sum of 5 = 5×18 = 90. Sum of 4 = 4×16 = 64. Excluded = 90 - 64 = 26.' },
        { id: 'c7m3_h2', q: 'Find the median of first 6 prime numbers (2, 3, 5, 7, 11, 13).', opts: ['5', '6', '7', '5.5'], ans: 1, exp: 'Middle pair is 5 and 7; median = (5 + 7)/2 = 6.' },
        { id: 'c7m3_h3', q: 'If the mean of x, x+2, x+4, x+6, x+8 is 11, find x.', opts: ['5', '7', '9', '11'], ans: 1, exp: 'Middle term of evenly spaced numbers is the mean: x + 4 = 11 -> x = 7.' }
      ]
    },
    {
      id: 'c7m_ch4',
      name: '4. Simple Equations',
      easy: [
        { id: 'c7m4_e1', q: 'Solve: x + 7 = 15', opts: ['8', '22', '-8', '7'], ans: 0, exp: 'x = 15 - 7 = 8.' },
        { id: 'c7m4_e2', q: 'Solve: 4m - 3 = 13', opts: ['2', '4', '3', '5'], ans: 1, exp: '4m = 16 -> m = 4.' },
        { id: 'c7m4_e3', q: 'Write equation for: "One-fifth of a number m minus 4 gives 3".', opts: ['m/5 - 4 = 3', '5m - 4 = 3', '4 - m/5 = 3', 'm/4 - 5 = 3'], ans: 0, exp: 'm/5 - 4 = 3.' }
      ],
      medium: [
        { id: 'c7m4_m1', q: 'Solve: 3(n - 5) = 21', opts: ['10', '12', '7', '8'], ans: 1, exp: 'n - 5 = 21/3 = 7 -> n = 12.' },
        { id: 'c7m4_m2', q: 'Find x if (5x / 2) = 15.', opts: ['3', '6', '10', '5'], ans: 1, exp: '5x = 30 -> x = 6.' },
        { id: 'c7m4_m3', q: 'Sum of three consecutive integers is 48. What is the middle integer?', opts: ['15', '16', '17', '14'], ans: 1, exp: '(x-1) + x + (x+1) = 48 -> 3x = 48 -> x = 16.' }
      ],
      hard: [
        { id: 'c7m4_h1', q: 'Laxmi’s father is 49 years old. He is 4 years older than three times Laxmi’s age. Laxmi’s age?', opts: ['12', '15', '17', '14'], ans: 1, exp: '3y + 4 = 49 -> 3y = 45 -> y = 15 years.' },
        { id: 'c7m4_h2', q: 'In an isosceles triangle, vertex angle is 40°. What are each of the base angles?', opts: ['60°', '70°', '80°', '50°'], ans: 1, exp: '2b + 40° = 180° -> 2b = 140° -> b = 70°.' },
        { id: 'c7m4_h3', q: 'Irfan says he has 7 marbles more than five times the marbles Parmit has. Irfan has 37. Parmit has:', opts: ['5', '6', '7', '8'], ans: 1, exp: '5m + 7 = 37 -> 5m = 30 -> m = 6.' }
      ]
    },
    {
      id: 'c7m_ch5',
      name: '5. Lines, Angles & Triangles',
      easy: [
        { id: 'c7m5_e1', q: 'Find the complement of 35°.', opts: ['55°', '145°', '65°', '45°'], ans: 0, exp: 'Complementary angles add up to 90°: 90° - 35° = 55°.' },
        { id: 'c7m5_e2', q: 'Find the supplement of 110°.', opts: ['70°', '20°', '80°', '90°'], ans: 0, exp: 'Supplementary angles add up to 180°: 180° - 110° = 70°.' },
        { id: 'c7m5_e3', q: 'Vertically opposite angles are always:', opts: ['Supplementary', 'Equal', 'Complementary', '90°'], ans: 1, exp: 'When two lines intersect, vertically opposite angles are equal.' }
      ],
      medium: [
        { id: 'c7m5_m1', q: 'An exterior angle of a triangle is 115° and one interior opposite angle is 45°. Find the other interior opposite angle.', opts: ['60°', '70°', '80°', '65°'], ans: 1, exp: 'Exterior angle = sum of interior opposite angles: 115° - 45° = 70°.' },
        { id: 'c7m5_m2', q: 'Can a triangle have sides 3 cm, 4 cm, and 8 cm?', opts: ['Yes', 'No', 'Only right triangle', 'Depends on angles'], ans: 1, exp: 'Sum of two sides 3 + 4 = 7 is NOT greater than 8, so no triangle is possible.' },
        { id: 'c7m5_m3', q: 'Find the angle which is equal to its own supplement.', opts: ['45°', '90°', '180°', '60°'], ans: 1, exp: 'x + x = 180° -> x = 90°.' }
      ],
      hard: [
        { id: 'c7m5_h1', q: 'In a right triangle, the hypotenuse is 13 cm and one leg is 5 cm. Find the other leg.', opts: ['8 cm', '10 cm', '12 cm', '11 cm'], ans: 2, exp: 'By Pythagoras theorem: √(13^2 - 5^2) = √(169 - 25) = √144 = 12 cm.' },
        { id: 'c7m5_h2', q: 'Two parallel lines are cut by a transversal. If one co-interior angle is 65°, what is the other?', opts: ['65°', '115°', '25°', '125°'], ans: 1, exp: 'Co-interior angles on the same side sum to 180°: 180° - 65° = 115°.' },
        { id: 'c7m5_h3', q: 'Angles of a triangle are in the ratio 1 : 2 : 3. What is the largest angle?', opts: ['60°', '90°', '120°', '75°'], ans: 1, exp: 'x + 2x + 3x = 180° -> 6x = 180° -> x = 30°. Largest = 3x = 90°.' }
      ]
    },
    {
      id: 'c7m_ch6',
      name: '6. Comparing Quantities (Percentage & Profit-Loss)',
      easy: [
        { id: 'c7m6_e1', q: 'Convert 3/4 into a percentage.', opts: ['25%', '50%', '75%', '80%'], ans: 2, exp: '(3/4) × 100% = 75%.' },
        { id: 'c7m6_e2', q: 'Find 15% of 200.', opts: ['20', '30', '25', '15'], ans: 1, exp: '(15/100) × 200 = 30.' },
        { id: 'c7m6_e3', q: 'If CP = ₹400 and SP = ₹460, find the profit.', opts: ['₹40', '₹60', '₹80', '₹15'], ans: 1, exp: 'Profit = SP - CP = 460 - 400 = ₹60.' }
      ],
      medium: [
        { id: 'c7m6_m1', q: 'A shirt bought for ₹500 is sold for ₹450. What is the loss percent?', opts: ['5%', '10%', '12%', '15%'], ans: 1, exp: 'Loss = ₹50. Loss% = (50 / 500) × 100 = 10%.' },
        { id: 'c7m6_m2', q: 'Find Simple Interest on ₹2,000 at 5% per annum for 3 years.', opts: ['₹250', '₹300', '₹350', '₹400'], ans: 1, exp: 'SI = (P × R × T)/100 = (2000 × 5 × 3)/100 = ₹300.' },
        { id: 'c7m6_m3', q: 'If 25% of x is 15, find x.', opts: ['45', '60', '75', '50'], ans: 1, exp: '0.25x = 15 -> x = 15 × 4 = 60.' }
      ],
      hard: [
        { id: 'c7m6_h1', q: 'Population of a city decreased from 25,000 to 24,500. Find the percentage decrease.', opts: ['2%', '4%', '5%', '1.5%'], ans: 0, exp: 'Decrease = 500. % decrease = (500 / 25000) × 100 = 2%.' },
        { id: 'c7m6_h2', q: 'Meena pays interest of ₹45 for 1 year at 9% p.a. What sum did she borrow?', opts: ['₹450', '₹500', '₹600', '₹400'], ans: 1, exp: 'P = (100 × SI)/(R × T) = (100 × 45)/(9 × 1) = ₹500.' },
        { id: 'c7m6_h3', q: 'Chalk contains calcium, carbon and oxygen in ratio 10 : 3 : 12. Percentage of carbon?', opts: ['10%', '12%', '15%', '20%'], ans: 1, exp: 'Total parts = 10 + 3 + 12 = 25. Carbon% = (3/25) × 100 = 12%.' }
      ]
    },
    {
      id: 'c7m_ch7',
      name: '7. Rational Numbers & Exponents',
      easy: [
        { id: 'c7m7_e1', q: 'What is the value of 2^5?', opts: ['10', '16', '32', '64'], ans: 2, exp: '2 × 2 × 2 × 2 × 2 = 32.' },
        { id: 'c7m7_e2', q: 'What is 7^0?', opts: ['0', '1', '7', '10'], ans: 1, exp: 'Any non-zero number raised to power 0 equals 1.' },
        { id: 'c7m7_e3', q: 'Write -18/24 in standard (simplest) form.', opts: ['-3/4', '3/4', '-9/12', '-6/8'], ans: 0, exp: 'Dividing numerator and denominator by 6 gives -3/4.' }
      ],
      medium: [
        { id: 'c7m7_m1', q: 'Simplify using laws of exponents: 3^4 × 3^5', opts: ['3^20', '3^9', '9^9', '3^1'], ans: 1, exp: 'a^m × a^n = a^(m+n) -> 3^(4+5) = 3^9.' },
        { id: 'c7m7_m2', q: 'Evaluate: (5^2)^3 ÷ 5^4', opts: ['5', '25', '125', '1'], ans: 1, exp: '5^(2×3) ÷ 5^4 = 5^6 ÷ 5^4 = 5^2 = 25.' },
        { id: 'c7m7_m3', q: 'Find: -5/6 + 2/3', opts: ['-1/6', '-3/9', '1/6', '-7/6'], ans: 0, exp: '-5/6 + 4/6 = -1/6.' }
      ],
      hard: [
        { id: 'c7m7_h1', q: 'Express 3,45,00,000 in standard (scientific) form.', opts: ['3.45 × 10^6', '3.45 × 10^7', '34.5 × 10^6', '0.345 × 10^8'], ans: 1, exp: 'Move decimal 7 places left: 3.45 × 10^7.' },
        { id: 'c7m7_h2', q: 'Simplify: (2^0 + 3^0) × 4^0', opts: ['0', '1', '2', '9'], ans: 2, exp: '(1 + 1) × 1 = 2 × 1 = 2.' },
        { id: 'c7m7_h3', q: 'The product of two rational numbers is -9. If one is -12, find the other.', opts: ['3/4', '-3/4', '4/3', '-4/3'], ans: 0, exp: '-9 ÷ (-12) = 9/12 = 3/4.' }
      ]
    },
    {
      id: 'c7m_ch8',
      name: '8. Perimeter, Area & Algebraic Expressions',
      easy: [
        { id: 'c7m8_e1', q: 'Area of a triangle with base 10 cm and height 6 cm is:', opts: ['60 sq cm', '30 sq cm', '16 sq cm', '120 sq cm'], ans: 1, exp: 'Area = 1/2 × base × height = 1/2 × 10 × 6 = 30 sq cm.' },
        { id: 'c7m8_e2', q: 'Formula for circumference of a circle of radius r is:', opts: ['πr^2', '2πr', 'πr', '4πr'], ans: 1, exp: 'Circumference C = 2πr.' },
        { id: 'c7m8_e3', q: 'What is the numerical coefficient of x in -7xy?', opts: ['-7', '7', '-7y', '1'], ans: 0, exp: 'The numerical factor multiplying the variables is -7.' }
      ],
      medium: [
        { id: 'c7m8_m1', q: 'Find the area of a circle of radius 7 cm (take π = 22/7).', opts: ['44 sq cm', '154 sq cm', '77 sq cm', '308 sq cm'], ans: 1, exp: 'Area = (22/7) × 7 × 7 = 22 × 7 = 154 sq cm.' },
        { id: 'c7m8_m2', q: 'Area of a parallelogram is 48 sq cm and base is 8 cm. Find height.', opts: ['4 cm', '6 cm', '8 cm', '12 cm'], ans: 1, exp: 'Height = Area / Base = 48 / 8 = 6 cm.' },
        { id: 'c7m8_m3', q: 'Simplify: (3a + 5b) - (a - 2b)', opts: ['2a + 3b', '2a + 7b', '4a + 3b', '2a - 7b'], ans: 1, exp: '3a + 5b - a + 2b = 2a + 7b.' }
      ],
      hard: [
        { id: 'c7m8_h1', q: 'If circumference of a circular sheet is 132 m (π = 22/7), find its radius.', opts: ['14 m', '21 m', '28 m', '10.5 m'], ans: 1, exp: '2 × (22/7) × r = 132 -> r = (132 × 7)/44 = 21 m.' },
        { id: 'c7m8_h2', q: 'What should be added to x^2 + xy + y^2 to obtain 2x^2 + 3xy?', opts: ['x^2 + 2xy - y^2', 'x^2 + 2xy + y^2', '3x^2 + 4xy', 'x^2 - 2xy - y^2'], ans: 0, exp: '(2x^2 + 3xy) - (x^2 + xy + y^2) = x^2 + 2xy - y^2.' },
        { id: 'c7m8_h3', q: 'Find the value of 2a^2 + b^2 + 1 when a = 2 and b = -3.', opts: ['16', '18', '14', '0'], ans: 1, exp: '2(4) + 9 + 1 = 8 + 9 + 1 = 18.' }
      ]
    }
  ],
  science: [
    {
      id: 'c7s_ch1',
      name: '1. Nutrition in Plants & Animals',
      easy: [
        { id: 'c7s1_e1', q: 'Which green pigment in leaves traps solar energy for photosynthesis?', opts: ['Haemoglobin', 'Chlorophyll', 'Insulin', 'Bile'], ans: 1, exp: 'Chlorophyll captures sunlight to synthesize food in green leaves.' },
        { id: 'c7s1_e2', q: 'Tiny pores on the underside of leaves for gas exchange are called:', opts: ['Villi', 'Stomata', 'Spiracles', 'Nephrons'], ans: 1, exp: 'Stomata surrounded by guard cells allow CO2 intake and O2 release.' },
        { id: 'c7s1_e3', q: 'Which organism is an example of a parasitic plant?', opts: ['Pitcher plant', 'Cuscuta (Amarbel)', 'Neem', 'Rose'], ans: 1, exp: 'Cuscuta lacks chlorophyll and steals ready food from a host plant.' }
      ],
      medium: [
        { id: 'c7s1_m1', q: 'Why does a pitcher plant trap insects even though it is green?', opts: ['To drink water', 'To fulfil its nitrogen requirement in poor soil', 'For pollination', 'Because it has no roots'], ans: 1, exp: 'Insectivorous plants digest insects mainly to get nitrogen lacking in boggy soil.' },
        { id: 'c7s1_m2', q: 'Where is bile juice produced and where does it act?', opts: ['Produced in stomach, acts in mouth', 'Produced in liver, stored in gall bladder, acts on fats in small intestine', 'Produced in pancreas', 'Produced in oesophagus'], ans: 1, exp: 'Liver secretes bile which breaks down fats into tiny droplets in the small intestine.' },
        { id: 'c7s1_m3', q: 'Finger-like projections in the small intestine that absorb digested food are:', opts: ['Cilia', 'Villi', 'Alveoli', 'Pseudopodia'], ans: 1, exp: 'Villi dramatically increase surface area for rapid nutrient absorption.' }
      ],
      hard: [
        { id: 'c7s1_h1', q: 'Which bacteria live in leguminous plant roots and fix atmospheric nitrogen?', opts: ['Lactobacillus', 'Rhizobium', 'Amoeba', 'Yeast'], ans: 1, exp: 'Rhizobium converts atmospheric N2 into soluble nitrogenous compounds in a symbiotic relationship.' },
        { id: 'c7s1_h2', q: 'Why do ruminants (like cows) digest cellulose while humans cannot?', opts: ['Cows have a large sac-like caecum with cellulose-digesting bacteria', 'Cows have 2 hearts', 'Humans lack teeth', 'Cellulose is liquid in cows'], ans: 0, exp: 'Special bacteria in the rumen/caecum break down tough plant cellulose.' },
        { id: 'c7s1_h3', q: 'In Amoeba, food is engulfed using false feet called:', opts: ['Tentacles', 'Pseudopodia', 'Flagella', 'Villi'], ans: 1, exp: 'Amoeba extends pseudopodia around food particles to form a food vacuole.' }
      ]
    },
    {
      id: 'c7s_ch2',
      name: '2. Heat & Temperature',
      easy: [
        { id: 'c7s2_e1', q: 'What is the normal temperature of a healthy human body?', opts: ['35°C', '37°C', '98.6°C', '40°C'], ans: 1, exp: 'Normal human body temperature is 37°C (98.6°F).' },
        { id: 'c7s2_e2', q: 'Heat transfers through solids primarily by:', opts: ['Convection', 'Conduction', 'Radiation', 'Evaporation'], ans: 1, exp: 'In solids, heat passes from hotter particles to cooler neighbors by conduction.' },
        { id: 'c7s2_e3', q: 'Heat from the Sun reaches Earth across vacuum by:', opts: ['Conduction', 'Convection', 'Radiation', 'Filtration'], ans: 2, exp: 'Radiation requires no medium and can travel through space vacuum.' }
      ],
      medium: [
        { id: 'c7s2_m1', q: 'Why does a clinical thermometer have a kink near the bulb?', opts: ['To hold more mercury', 'To prevent mercury level from falling on its own', 'To measure 100°C', 'For decoration'], ans: 1, exp: 'The kink prevents mercury from dropping before you read the patient’s temperature.' },
        { id: 'c7s2_m2', q: 'Sea breeze blows during the:', opts: ['Night from land to sea', 'Day from sea to land', 'Day from land to sea', 'Midnight only'], ans: 1, exp: 'Land heats faster during the day; warm air rises over land and cooler sea air rushes in.' },
        { id: 'c7s2_m3', q: 'What is the temperature range of a standard laboratory thermometer?', opts: ['35°C to 42°C', '-10°C to 110°C', '0°C to 50°C', '20°C to 80°C'], ans: 1, exp: 'Laboratory thermometers typically read from -10°C to 110°C.' }
      ],
      hard: [
        { id: 'c7s2_h1', q: 'Why are two thin blankets warmer than one thick blanket in winter?', opts: ['Thin cloth makes heat', 'Trapped layer of air between the two blankets acts as an insulator', 'Two blankets are heavier', 'Air creates radiation'], ans: 1, exp: 'Air is a poor conductor of heat and prevents body warmth from escaping.' },
        { id: 'c7s2_h2', q: 'Why are houses painted white in hot climates?', opts: ['White absorbs heat', 'White reflects most radiant heat falling on walls', 'White conducts electricity', 'White glows at night'], ans: 1, exp: 'Light colours reflect radiant heat, keeping interiors cooler.' },
        { id: 'c7s2_h3', q: 'Boiling water in a vessel heats throughout mainly by:', opts: ['Conduction in water', 'Convection currents', 'Radiation only', 'Sublimation'], ans: 1, exp: 'Hot water at the bottom rises while cooler water sinks, creating convection currents.' }
      ]
    },
    {
      id: 'c7s_ch3',
      name: '3. Acids, Bases and Salts',
      easy: [
        { id: 'c7s3_e1', q: 'Acids turn blue litmus paper to:', opts: ['Green', 'Red', 'Yellow', 'Colourless'], ans: 1, exp: 'Acids turn blue litmus red; bases turn red litmus blue.' },
        { id: 'c7s3_e2', q: 'Which acid is present in curd (yogurt)?', opts: ['Acetic acid', 'Lactic acid', 'Citric acid', 'Oxalic acid'], ans: 1, exp: 'Curd contains lactic acid formed by Lactobacillus bacteria.' },
        { id: 'c7s3_e3', q: 'Which indicator turns magenta (dark pink) in acidic solutions and green in basic solutions?', opts: ['Turmeric', 'China rose (Gudhal)', 'Litmus', 'Phenolphthalein'], ans: 1, exp: 'China rose indicator turns acidic solutions dark pink and basic solutions green.' }
      ],
      medium: [
        { id: 'c7s3_m1', q: 'Phenolphthalein indicator turns what colour in a basic solution like soap water?', opts: ['Colourless', 'Pink', 'Blue', 'Orange'], ans: 1, exp: 'Phenolphthalein stays colourless in acid/neutral and turns pink in base.' },
        { id: 'c7s3_m2', q: 'When an ant bites, it injects formic acid. Which household substance neutralizes it?', opts: ['Lemon juice', 'Baking soda (sodium hydrogencarbonate)', 'Vinegar', 'Salt water'], ans: 1, exp: 'Baking soda is mild base that neutralizes formic acid.' },
        { id: 'c7s3_m3', q: 'Why does a turmeric stain on a shirt turn red when washed with soap?', opts: ['Soap is acidic', 'Soap is basic, and turmeric turns red in bases', 'Water oxidizes turmeric', 'Cloth burns'], ans: 1, exp: 'Turmeric is a natural indicator that turns reddish-brown in basic solutions.' }
      ],
      hard: [
        { id: 'c7s3_h1', q: 'Reaction between an acid and a base produces:', opts: ['Only gas', 'Salt and water with evolution of heat', 'Only base', 'Hydrogen peroxide'], ans: 1, exp: 'Neutralization: Acid + Base -> Salt + Water (+ Heat).' },
        { id: 'c7s3_h2', q: 'Why is Milk of Magnesia (magnesium hydroxide) taken for indigestion?', opts: ['It increases acid', 'It is a base that neutralizes excess hydrochloric acid in stomach', 'It digests fats', 'It adds iron'], ans: 1, exp: 'Milk of Magnesia acts as an antacid to neutralize excess stomach acid.' },
        { id: 'c7s3_h3', q: 'If soil is too acidic for crops, farmers treat it with:', opts: ['Organic manure (acidic)', 'Quick lime (calcium oxide) or slaked lime', 'Sulphuric acid', 'Salt'], ans: 1, exp: 'Quick lime and slaked lime are bases used to neutralize acidic soil.' }
      ]
    },
    {
      id: 'c7s_ch4',
      name: '4. Physical and Chemical Changes',
      easy: [
        { id: 'c7s4_e1', q: 'Melting of ice is a:', opts: ['Chemical change', 'Physical change', 'Irreversible change', 'Nuclear change'], ans: 1, exp: 'Only the state changes from solid to liquid; no new substance is formed.' },
        { id: 'c7s4_e2', q: 'Rusting of iron occurs when iron reacts with:', opts: ['Nitrogen only', 'Both oxygen and water (moisture)', 'Dry air only', 'Carbon dioxide only'], ans: 1, exp: 'Both oxygen and water/moisture are essential for iron to rust.' },
        { id: 'c7s4_e3', q: 'Coating iron with a layer of zinc to prevent rusting is called:', opts: ['Crystallisation', 'Galvanisation', 'Sublimation', 'Distillation'], ans: 1, exp: 'Depositing a protective zinc layer on iron is galvanisation.' }
      ],
      medium: [
        { id: 'c7s4_m1', q: 'Passing CO2 gas through lime water turns it milky due to formation of:', opts: ['Calcium oxide', 'Calcium carbonate', 'Calcium chloride', 'Sodium carbonate'], ans: 1, exp: 'Ca(OH)2 + CO2 -> CaCO3 (white milky precipitate) + H2O.' },
        { id: 'c7s4_m2', q: 'Burning a magnesium ribbon produces white ash of:', opts: ['Magnesium chloride', 'Magnesium oxide', 'Magnesium hydroxide', 'Carbon'], ans: 1, exp: '2Mg + O2 -> 2MgO (Magnesium oxide).' },
        { id: 'c7s4_m3', q: 'Adding iron nails to blue copper sulphate solution turns it green due to:', opts: ['Iron sulphate formation', 'Rust melting', 'Water evaporating', 'Copper burning'], ans: 0, exp: 'Iron displaces copper forming green iron sulphate solution and brown copper deposit.' }
      ],
      hard: [
        { id: 'c7s4_h1', q: 'Why is crystallisation of copper sulphate considered a physical change?', opts: ['A new element forms', 'Only pure crystals separate from solution without altering chemical composition', 'Gas evolves', 'Colour vanishes permanently'], ans: 1, exp: 'Crystallisation obtains pure solid crystals of the same substance without forming a new chemical.' },
        { id: 'c7s4_h2', q: 'When vinegar reacts with baking soda, which gas is produced with hissing?', opts: ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Nitrogen'], ans: 2, exp: 'Acetic acid + NaHCO3 produces carbon dioxide gas (CO2).' },
        { id: 'c7s4_h3', q: 'Why do ships rust faster in ocean water than freshwater rivers?', opts: ['Sea water contains dissolved salts that speed up rusting', 'Sea water is colder', 'River water has no oxygen', 'Ships move faster in rivers'], ans: 0, exp: 'Salt water acts as a strong electrolyte, accelerating the rusting reaction.' }
      ]
    },
    {
      id: 'c7s_ch5',
      name: '5. Respiration in Organisms',
      easy: [
        { id: 'c7s5_e1', q: 'Respiration in the presence of oxygen is called:', opts: ['Anaerobic respiration', 'Aerobic respiration', 'Photosynthesis', 'Transpiration'], ans: 1, exp: 'Aerobic respiration uses oxygen to break down glucose completely.' },
        { id: 'c7s5_e2', q: 'Earthworms breathe mainly through their:', opts: ['Lungs', 'Gills', 'Moist skin', 'Spiracles'], ans: 2, exp: 'Gases pass easily through an earthworm’s moist, slimy skin.' },
        { id: 'c7s5_e3', q: 'Insects like cockroaches breathe through tiny air holes called:', opts: ['Stomata', 'Spiracles', 'Alveoli', 'Nostrils'], ans: 1, exp: 'Insects have a network of air tubes (tracheae) opening via spiracles.' }
      ],
      medium: [
        { id: 'c7s5_m1', q: 'Why do we get muscle cramps after heavy exercise?', opts: ['Lack of water', 'Accumulation of lactic acid from anaerobic respiration in muscles', 'Excess oxygen', 'Bone fracture'], ans: 1, exp: 'When oxygen runs short during vigorous exercise, muscle cells produce lactic acid.' },
        { id: 'c7s5_m2', q: 'What happens to the diaphragm when we inhale air?', opts: ['Moves upward', 'Moves downward (flattens)', 'Stays fixed', 'Contracts sideways only'], ans: 1, exp: 'Ribs move up/out and diaphragm moves down, expanding chest cavity space.' },
        { id: 'c7s5_m3', q: 'What products does yeast form during anaerobic respiration?', opts: ['Lactic acid only', 'Alcohol and carbon dioxide', 'Water and glucose', 'Oxygen'], ans: 1, exp: 'Yeast ferments glucose into alcohol, CO2, and energy.' }
      ],
      hard: [
        { id: 'c7s5_h1', q: 'Why is exhaled air roughly 4.4% CO2 while inhaled air is 0.04% CO2?', opts: ['Air creates CO2 in nose', 'Cells produce CO2 during cellular respiration and blood releases it into lungs', 'Dust turns to CO2', 'Nitrogen turns to CO2'], ans: 1, exp: 'Cellular oxidation of glucose produces CO2, which is transported back to lungs and exhaled.' },
        { id: 'c7s5_h2', q: 'Why does overwatering a potted plant kill it?', opts: ['Roots get too cold', 'Water replaces air pockets in soil, suffocating roots', 'Leaves burn', 'Stems dissolve'], ans: 1, exp: 'Root cells need oxygen from soil air spaces to respire and stay alive.' },
        { id: 'c7s5_h3', q: 'How does hot water bath or massage relieve muscle cramps?', opts: ['Dissolves bones', 'Improves blood circulation, supplying O2 to break down lactic acid', 'Freezes lactic acid', 'Stops respiration'], ans: 1, exp: 'Better circulation delivers oxygen so lactic acid breaks down completely into CO2 and water.' }
      ]
    },
    {
      id: 'c7s_ch6',
      name: '6. Transportation in Animals & Plants',
      easy: [
        { id: 'c7s6_e1', q: 'Which red pigment in RBCs carries oxygen to all body cells?', opts: ['Chlorophyll', 'Haemoglobin', 'Platelets', 'Plasma'], ans: 1, exp: 'Haemoglobin binds with oxygen and gives blood its red colour.' },
        { id: 'c7s6_e2', q: 'Which blood cells help in clotting blood at a wound?', opts: ['RBCs', 'WBCs', 'Platelets', 'Plasma'], ans: 2, exp: 'Platelets form blood clots to prevent excessive bleeding.' },
        { id: 'c7s6_e3', q: 'Which plant tissue transports water and minerals from roots to leaves?', opts: ['Phloem', 'Xylem', 'Stomata', 'Cortex'], ans: 1, exp: 'Xylem carries water upward; phloem transports prepared food.' }
      ],
      medium: [
        { id: 'c7s6_m1', q: 'Which blood vessel carries oxygen-poor blood from the heart to the lungs?', opts: ['Aorta', 'Pulmonary artery', 'Pulmonary vein', 'Vena cava'], ans: 1, exp: 'Pulmonary artery is the only artery carrying deoxygenated blood (heart -> lungs).' },
        { id: 'c7s6_m2', q: 'What is the main nitrogenous waste excreted in human urine?', opts: ['Ammonia', 'Urea', 'Uric acid', 'Glucose'], ans: 1, exp: 'Humans excrete urea dissolved in water as urine filtered by kidneys.' },
        { id: 'c7s6_m3', q: 'Why do arteries have thick elastic walls compared to veins?', opts: ['They carry blood slowly', 'Blood flows through arteries at high pressure from heart pumping', 'Veins have no blood', 'Arteries store food'], ans: 1, exp: 'Rapid, high-pressure blood pumped by ventricles requires thick elastic walls.' }
      ],
      hard: [
        { id: 'c7s6_h1', q: 'How does transpiration help tall trees lift water to the top?', opts: ['Roots push water like a pump only', 'Evaporation from leaves creates a suction pull drawing water up xylem', 'Gravity pulls water upward', 'Phloem pushes water down'], ans: 1, exp: 'Transpiration pull creates negative pressure at leaves, pulling the water column upward.' },
        { id: 'c7s6_h2', q: 'Why do veins have valves inside them while arteries do not?', opts: ['To speed up blood', 'To ensure blood flows only towards the heart without flowing backward', 'To filter germs', 'To make pulse beat'], ans: 1, exp: 'Low pressure in veins requires one-way valves to prevent backflow.' },
        { id: 'c7s6_h3', q: 'Why does sweating cool the body on a hot day?', opts: ['Sweat is icy cold', 'Evaporation of sweat absorbs latent heat from the skin', 'Sweat blocks air', 'Sweat heats blood'], ans: 1, exp: 'Sweat uses body heat to evaporate, cooling the skin surface.' }
      ]
    },
    {
      id: 'c7s_ch7',
      name: '7. Motion, Time & Electric Current',
      easy: [
        { id: 'c7s7_e1', q: 'What is the basic unit of speed?', opts: ['km/h', 'm/s', 'm/min', 'cm/s'], ans: 1, exp: 'Basic SI unit of distance is metre and time is second, so speed is m/s.' },
        { id: 'c7s7_e2', q: 'Which device measures total distance travelled by a vehicle?', opts: ['Speedometer', 'Odometer', 'Ammeter', 'Voltmeter'], ans: 1, exp: 'Odometer records distance; speedometer indicates instantaneous speed.' },
        { id: 'c7s7_e3', q: 'Which heating wire alloy is used in electric room heaters and irons?', opts: ['Copper', 'Nichrome', 'Aluminium', 'Silver'], ans: 1, exp: 'Nichrome has high resistance and does not oxidize easily when red hot.' }
      ],
      medium: [
        { id: 'c7s7_m1', q: 'A bus travels 180 km in 3 hours. What is its speed in m/s?', opts: ['60 m/s', '16.67 m/s', '20 m/s', '15 m/s'], ans: 1, exp: '180/3 = 60 km/h. Multiply by 5/18: 60 × 5/18 = 50/3 ≈ 16.67 m/s.' },
        { id: 'c7s7_m2', q: 'On what principle does an electric fuse work?', opts: ['Magnetic effect of current', 'Heating effect of electric current', 'Chemical effect', 'Reflection of light'], ans: 1, exp: 'Excessive current heats and melts the low-melting-point fuse wire, breaking the circuit.' },
        { id: 'c7s7_m3', q: 'Which effect of electric current makes an electric bell ring?', opts: ['Heating effect', 'Magnetic effect (electromagnet)', 'Solar effect', 'Sound wave only'], ans: 1, exp: 'An electromagnet attracts an iron strip repeatedly to strike the gong.' }
      ],
      hard: [
        { id: 'c7s7_h1', q: 'A simple pendulum takes 42 seconds to complete 20 oscillations. What is its time period?', opts: ['2.0 s', '2.1 s', '1.8 s', '2.5 s'], ans: 1, exp: 'Time period = Total time / Number of oscillations = 42 / 20 = 2.1 seconds.' },
        { id: 'c7s7_h2', q: 'On a distance-time graph, a horizontal line parallel to the time axis means the object is:', opts: ['Moving fast', 'At rest (zero speed)', 'Accelerating', 'Moving backward'], ans: 1, exp: 'Distance does not change as time passes, meaning the object is stationary.' },
        { id: 'c7s7_h3', q: 'Why is an MCB (Miniature Circuit Breaker) preferred over a traditional fuse?', opts: ['It never trips', 'It automatically switches off on excess current and can be reset without replacing wire', 'It increases voltage', 'It uses more power'], ans: 1, exp: 'MCBs trip safely during overload/short circuit and reset easily with a switch.' }
      ]
    },
    {
      id: 'c7s_ch8',
      name: '8. Light, Forests & Wastewater Story',
      easy: [
        { id: 'c7s8_e1', q: 'Which mirror always forms a virtual, erect, and diminished image (used as rear-view mirror)?', opts: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Prism'], ans: 2, exp: 'Convex mirrors give a wider field of view with upright smaller images.' },
        { id: 'c7s8_e2', q: 'How many colours make up white sunlight (Newton’s disc)?', opts: ['3', '5', '7', '9'], ans: 2, exp: 'White light consists of 7 colours: VIBGYOR.' },
        { id: 'c7s8_e3', q: 'Organisms that break down dead plants and animals into humus in forests are:', opts: ['Herbivores', 'Decomposers', 'Carnivores', 'Producers'], ans: 1, exp: 'Fungi and bacteria act as decomposers returning nutrients to forest soil.' }
      ],
      medium: [
        { id: 'c7s8_m1', q: 'Which mirror is used by dentists to see an enlarged image of teeth?', opts: ['Convex mirror', 'Concave mirror', 'Plane mirror', 'Cylindrical mirror'], ans: 1, exp: 'A concave mirror produces a magnified erect image when held close to the tooth.' },
        { id: 'c7s8_m2', q: 'What is the solid waste separated during wastewater (sewage) treatment called?', opts: ['Humus', 'Sludge', 'Aeration', 'Grit'], ans: 1, exp: 'Settled solids like faeces removed by scrapers form sludge, used to produce biogas.' },
        { id: 'c7s8_m3', q: 'Why does a convex lens act as a magnifying glass?', opts: ['It diverges light', 'It converges rays and forms enlarged virtual image of close objects', 'It reflects light', 'It blocks UV only'], ans: 1, exp: 'A convex lens is thicker in the middle and magnifies objects placed within its focal length.' }
      ],
      hard: [
        { id: 'c7s8_h1', q: 'If you stand 3 m in front of a plane mirror, what is the distance between you and your image?', opts: ['3 m', '6 m', '1.5 m', '9 m'], ans: 1, exp: 'Image forms 3 m behind the mirror, so total distance = 3 + 3 = 6 m.' },
        { id: 'c7s8_h2', q: 'Why should cooking oil and fats NOT be thrown down the kitchen drain?', opts: ['They freeze into ice', 'They harden and block pipes and clog soil pores', 'They clean drains', 'They evaporate instantly'], ans: 1, exp: 'Hardened oils block pipes and coat open soil pores reducing water filtration.' },
        { id: 'c7s8_h3', q: 'An image that cannot be obtained on a screen is called:', opts: ['Real image', 'Virtual image', 'Inverted image', 'Magnified image'], ans: 1, exp: 'Virtual images (like in a plane mirror) cannot be projected onto a screen.' }
      ]
    }
  ]
};

window.RANKERS_QUIZ_DATA['8'] = {
  maths: [
    {
      id: 'c8m_ch1',
      name: '1. Rational Numbers',
      easy: [
        { id: 'c8m1_e1', q: 'Which number is the multiplicative identity for rational numbers?', opts: ['0', '1', '-1', '10'], ans: 1, exp: 'a × 1 = a for every rational number a.' },
        { id: 'c8m1_e2', q: 'What is the additive inverse of 5/7?', opts: ['7/5', '-5/7', '-7/5', '0'], ans: 1, exp: '5/7 + (-5/7) = 0.' },
        { id: 'c8m1_e3', q: 'Which rational number does NOT have a reciprocal?', opts: ['1', '-1', '0', '1/2'], ans: 2, exp: '1/0 is undefined, so 0 has no reciprocal.' }
      ],
      medium: [
        { id: 'c8m1_m1', q: 'Which numbers are equal to their own reciprocals?', opts: ['0 and 1', '1 and -1', '1 and 2', '-1 and 0'], ans: 1, exp: '1/1 = 1 and 1/(-1) = -1.' },
        { id: 'c8m1_m2', q: 'Multiply 6/13 by the reciprocal of -7/16.', opts: ['-96/91', '96/91', '-42/208', '42/208'], ans: 0, exp: 'Reciprocal of -7/16 is -16/7. (6/13) × (-16/7) = -96/91.' },
        { id: 'c8m1_m3', q: 'How many rational numbers exist between 1/4 and 1/2?', opts: ['1', '4', '10', 'Infinitely many'], ans: 3, exp: 'Between any two distinct rational numbers, there are infinitely many rational numbers.' }
      ],
      hard: [
        { id: 'c8m1_h1', q: 'Evaluate using properties: (-4/5) × (3/7) × (15/16) × (-14/9)', opts: ['1/2', '-1/2', '3/4', '1'], ans: 0, exp: 'Pair (-4/5 × 15/16) = -3/4 and (3/7 × -14/9) = -2/3. Product = (-3/4)×(-2/3) = 1/2.' },
        { id: 'c8m1_h2', q: 'Is 0.3 the multiplicative inverse of 3 1/3?', opts: ['Yes, because 0.3 × 10/3 = 1', 'No, product is 0.9', 'No, product is -1', 'Only if negative'], ans: 0, exp: '0.3 = 3/10 and 3 1/3 = 10/3. Their product is (3/10)×(10/3) = 1.' },
        { id: 'c8m1_h3', q: 'Find a rational number exactly halfway between 1/3 and 1/2.', opts: ['2/5', '5/12', '7/12', '1/6'], ans: 1, exp: 'Midpoint = (1/3 + 1/2) / 2 = (5/6) / 2 = 5/12.' }
      ]
    },
    {
      id: 'c8m_ch2',
      name: '2. Linear Equations in One Variable',
      easy: [
        { id: 'c8m2_e1', q: 'Solve: 2x - 3 = x + 2', opts: ['1', '5', '-1', '3'], ans: 1, exp: '2x - x = 2 + 3 -> x = 5.' },
        { id: 'c8m2_e2', q: 'Find t if 5t - 3 = 3t - 5.', opts: ['1', '-1', '2', '-4'], ans: 1, exp: '2t = -2 -> t = -1.' },
        { id: 'c8m2_e3', q: 'Solve: 2y + 5/3 = 26/3 - y', opts: ['7/3', '3', '21/3 = 7', '1/3'], ans: 0, exp: '3y = 21/3 = 7 -> y = 7/3.' }
      ],
      medium: [
        { id: 'c8m2_m1', q: 'Solve: x/2 - 1/5 = x/3 + 1/4', opts: ['27/10', '9/10', '20/27', '13/10'], ans: 0, exp: 'x/2 - x/3 = 1/4 + 1/5 -> x/6 = 9/20 -> x = 54/20 = 27/10.' },
        { id: 'c8m2_m2', q: 'Solve: 3(t - 3) = 5(2t + 1)', opts: ['-2', '2', '-1', '1'], ans: 0, exp: '3t - 9 = 10t + 5 -> -7t = 14 -> t = -2.' },
        { id: 'c8m2_m3', q: 'Find x: (x - 5)/3 = (x - 3)/5', opts: ['6', '8', '4', '10'], ans: 1, exp: '5(x - 5) = 3(x - 3) -> 5x - 25 = 3x - 9 -> 2x = 16 -> x = 8.' }
      ],
      hard: [
        { id: 'c8m2_h1', q: 'Solve: n/2 - 3n/4 + 5n/6 = 21', opts: ['36', '24', '42', '18'], ans: 0, exp: 'LCM is 12: (6n - 9n + 10n)/12 = 21 -> 7n/12 = 21 -> n = 3 × 12 = 36.' },
        { id: 'c8m2_h2', q: 'Solve: 0.25(4f - 3) = 0.05(10f - 9)', opts: ['0.4', '0.6', '0.8', '1.2'], ans: 1, exp: 'f - 0.75 = 0.5f - 0.45 -> 0.5f = 0.30 -> f = 0.6.' },
        { id: 'c8m2_h3', q: 'Solve: m - (m - 1)/2 = 1 - (m - 2)/3', opts: ['5/7', '7/5', '3/5', '5/3'], ans: 1, exp: '(2m - m + 1)/2 = (3 - m + 2)/3 -> (m+1)/2 = (5-m)/3 -> 3m+3 = 10-2m -> 5m = 7 -> m = 7/5.' }
      ]
    },
    {
      id: 'c8m_ch3',
      name: '3. Understanding Quadrilaterals',
      easy: [
        { id: 'c8m3_e1', q: 'What is the sum of all interior angles of a quadrilateral?', opts: ['180°', '270°', '360°', '540°'], ans: 2, exp: 'Sum = (4 - 2) × 180° = 360°.' },
        { id: 'c8m3_e2', q: 'What is the sum of exterior angles of ANY convex polygon?', opts: ['180°', '360°', '540°', 'Depends on sides'], ans: 1, exp: 'The sum of exterior angles of any polygon is always 360°.' },
        { id: 'c8m3_e3', q: 'A quadrilateral with all sides equal and diagonals bisecting at 90° is a:', opts: ['Trapezium', 'Rhombus', 'Kite', 'Rectangle'], ans: 1, exp: 'A rhombus has 4 equal sides and perpendicular bisecting diagonals.' }
      ],
      medium: [
        { id: 'c8m3_m1', q: 'Find the measure of each exterior angle of a regular polygon of 9 sides.', opts: ['30°', '40°', '45°', '36°'], ans: 1, exp: '360° / 9 = 40°.' },
        { id: 'c8m3_m2', q: 'How many sides does a regular polygon have if each exterior angle is 24°?', opts: ['12', '15', '18', '20'], ans: 1, exp: 'Number of sides = 360° / 24° = 15.' },
        { id: 'c8m3_m3', q: 'Adjacent angles of a parallelogram are in ratio 3 : 2. Find their measures.', opts: ['108° and 72°', '120° and 60°', '100° and 80°', '110° and 70°'], ans: 0, exp: '3x + 2x = 180° -> 5x = 180° -> x = 36°. Angles are 108° and 72°.' }
      ],
      hard: [
        { id: 'c8m3_h1', q: 'Find the number of sides of a regular polygon whose each interior angle is 165°.', opts: ['20', '24', '18', '22'], ans: 1, exp: 'Exterior angle = 180° - 165° = 15°. Sides = 360° / 15° = 24.' },
        { id: 'c8m3_h2', q: 'In a rectangle RENT, diagonals meet at O. If OR = 2x + 4 and OT = 3x + 1, find x.', opts: ['2', '3', '4', '5'], ans: 1, exp: 'Diagonals of a rectangle are equal and bisect each other: 2x + 4 = 3x + 1 -> x = 3.' },
        { id: 'c8m3_h3', q: 'What is the sum of interior angles of an octagon (8 sides)?', opts: ['720°', '900°', '1080°', '1260°'], ans: 2, exp: '(8 - 2) × 180° = 6 × 180° = 1080°.' }
      ]
    },
    {
      id: 'c8m_ch4',
      name: '4. Squares, Square Roots & Cubes',
      easy: [
        { id: 'c8m4_e1', q: 'Which of these digits NEVER appears at the unit’s place of a perfect square?', opts: ['1', '4', '6', '7'], ans: 3, exp: 'Perfect squares never end in 2, 3, 7, or 8.' },
        { id: 'c8m4_e2', q: 'Find the square root of 625.', opts: ['15', '25', '35', '45'], ans: 1, exp: '25 × 25 = 625.' },
        { id: 'c8m4_e3', q: 'What is the cube root of 512?', opts: ['6', '7', '8', '9'], ans: 2, exp: '8 × 8 × 8 = 512.' }
      ],
      medium: [
        { id: 'c8m4_m1', q: 'How many natural numbers lie between 12^2 and 13^2?', opts: ['24', '25', '26', '12'], ans: 0, exp: 'Between n^2 and (n+1)^2 lie 2n natural numbers: 2 × 12 = 24.' },
        { id: 'c8m4_m2', q: 'Which Pythagorean triplet has 6 as its smallest member?', opts: ['6, 8, 10', '6, 9, 12', '6, 7, 11', '6, 10, 12'], ans: 0, exp: '6^2 + 8^2 = 36 + 64 = 100 = 10^2.' },
        { id: 'c8m4_m3', q: 'What is the smallest number by which 256 must be divided to obtain a perfect cube?', opts: ['2', '4', '8', '16'], ans: 1, exp: '256 = 2^8. Dividing by 2^2 = 4 leaves 64 = 4^3.' }
      ],
      hard: [
        { id: 'c8m4_h1', q: 'Find the square root of 7.29.', opts: ['2.3', '2.7', '2.9', '2.07'], ans: 1, exp: '27^2 = 729, so √7.29 = 2.7.' },
        { id: 'c8m4_h2', q: 'Find the smallest square number divisible by each of 4, 9, and 10.', opts: ['180', '360', '900', '1600'], ans: 2, exp: 'LCM(4, 9, 10) = 180 = 2^2 × 3^2 × 5. Multiply by 5 to make it square -> 900.' },
        { id: 'c8m4_h3', q: 'What is the Hardy-Ramanujan number (smallest expressible as sum of two cubes in two ways)?', opts: ['1729', '1728', '1331', '4104'], ans: 0, exp: '1729 = 1^3 + 12^3 = 9^3 + 10^3.' }
      ]
    },
    {
      id: 'c8m_ch5',
      name: '5. Comparing Quantities',
      easy: [
        { id: 'c8m5_e1', q: 'If Marked Price = ₹840 and Selling Price = ₹714, find the discount amount.', opts: ['₹116', '₹126', '₹136', '₹15%'], ans: 1, exp: 'Discount = MP - SP = 840 - 714 = ₹126.' },
        { id: 'c8m5_e2', q: '72% of 25 students are good in maths. How many are NOT good in maths?', opts: ['18', '7', '8', '5'], ans: 1, exp: '28% of 25 = (28/100) × 25 = 7 students.' },
        { id: 'c8m5_e3', q: 'A bill is ₹1,000 plus 18% GST. What is the final payable amount?', opts: ['₹1,018', '₹1,180', '₹1,800', '₹1,100'], ans: 1, exp: '1000 + 18% of 1000 = 1000 + 180 = ₹1,180.' }
      ],
      medium: [
        { id: 'c8m5_m1', q: 'A frock listed at ₹220 gets a 20% discount. Find its selling price.', opts: ['₹176', '₹180', '₹200', '₹166'], ans: 0, exp: 'Discount = 20% of 220 = ₹44. SP = 220 - 44 = ₹176.' },
        { id: 'c8m5_m2', q: 'Find Compound Interest on ₹10,000 for 2 years at 10% p.a. compounded annually.', opts: ['₹2,000', '₹2,100', '₹2,200', '₹1,900'], ans: 1, exp: 'A = 10000(1.1)^2 = 12,100. CI = 12,100 - 10,000 = ₹2,100.' },
        { id: 'c8m5_m3', q: 'A VCR and TV were bought for ₹8,000 each. VCR sold at 4% loss and TV at 8% profit. Net gain or loss?', opts: ['₹320 gain', '₹320 loss', '₹640 gain', 'No profit no loss'], ans: 0, exp: 'Loss = 4% of 8000 = 320; Gain = 8% of 8000 = 640. Net = +₹320 gain.' }
      ],
      hard: [
        { id: 'c8m5_h1', q: 'A TV was bought for ₹21,000. Its value depreciates by 5% per year. Value after 1 year?', opts: ['₹19,950', '₹20,000', '₹19,500', '₹18,950'], ans: 0, exp: '5% of 21,000 = 1,050. Value = 21,000 - 1,050 = ₹19,950.' },
        { id: 'c8m5_h2', q: 'I bought a hair dryer for ₹5,400 including 8% VAT. Find price before VAT.', opts: ['₹4,968', '₹5,000', '₹5,100', '₹4,800'], ans: 1, exp: '108% of P = 5400 -> P = 5400 × 100 / 108 = ₹5,000.' },
        { id: 'c8m5_h3', q: 'Arun bought skates at a 20% discount for ₹1,600. What was the marked price?', opts: ['₹1,920', '₹2,000', '₹1,800', '₹2,200'], ans: 1, exp: '80% of MP = 1600 -> MP = 1600 × 100 / 80 = ₹2,000.' }
      ]
    },
    {
      id: 'c8m_ch6',
      name: '6. Algebraic Expressions & Identities',
      easy: [
        { id: 'c8m6_e1', q: 'Expand: (a + b)^2', opts: ['a^2 + b^2', 'a^2 + 2ab + b^2', 'a^2 - 2ab + b^2', '2a + 2b'], ans: 1, exp: '(a + b)^2 = a^2 + 2ab + b^2.' },
        { id: 'c8m6_e2', q: 'Multiply the monomials: 4x and (-3xy)', opts: ['-12xy', '-12x^2y', '12x^2y', '-7x^2y'], ans: 1, exp: '4 × (-3) × x × x × y = -12x^2y.' },
        { id: 'c8m6_e3', q: 'Factorise using a^2 - b^2: x^2 - 49', opts: ['(x - 7)^2', '(x + 7)(x - 7)', '(x + 49)(x - 1)', '(x + 7)^2'], ans: 1, exp: 'x^2 - 7^2 = (x + 7)(x - 7).' }
      ],
      medium: [
        { id: 'c8m6_m1', q: 'Evaluate 99^2 using algebraic identity.', opts: ['9801', '9901', '9899', '9701'], ans: 0, exp: '(100 - 1)^2 = 10000 - 200 + 1 = 9801.' },
        { id: 'c8m6_m2', q: 'Evaluate 103 × 97 using (a+b)(a-b).', opts: ['9991', '9999', '10009', '9981'], ans: 0, exp: '(100 + 3)(100 - 3) = 10000 - 9 = 9991.' },
        { id: 'c8m6_m3', q: 'Factorise: p^2 + 6p + 8', opts: ['(p + 2)(p + 4)', '(p + 1)(p + 8)', '(p - 2)(p - 4)', '(p + 3)^2'], ans: 0, exp: '2 + 4 = 6 and 2 × 4 = 8, so (p + 2)(p + 4).' }
      ],
      hard: [
        { id: 'c8m6_h1', q: 'If x + 1/x = 5, find x^2 + 1/x^2.', opts: ['25', '23', '27', '21'], ans: 1, exp: '(x + 1/x)^2 = x^2 + 1/x^2 + 2 -> 25 - 2 = 23.' },
        { id: 'c8m6_h2', q: 'Simplify: (a + b)^2 - (a - b)^2', opts: ['2a^2 + 2b^2', '4ab', '2ab', '0'], ans: 1, exp: '(a^2 + 2ab + b^2) - (a^2 - 2ab + b^2) = 4ab.' },
        { id: 'c8m6_h3', q: 'Factorise completely: 16x^4 - 81', opts: ['(4x^2 + 9)(4x^2 - 9)', '(4x^2 + 9)(2x + 3)(2x - 3)', '(2x - 3)^4', '(4x^2 - 9)^2'], ans: 1, exp: '(4x^2)^2 - 9^2 = (4x^2 + 9)(4x^2 - 9) = (4x^2 + 9)(2x + 3)(2x - 3).' }
      ]
    },
    {
      id: 'c8m_ch7',
      name: '7. Mensuration (Area, Surface Area & Volume)',
      easy: [
        { id: 'c8m7_e1', q: 'Area of a trapezium with parallel sides a, b and height h is:', opts: ['(a + b)h', '1/2 (a + b)h', '1/2 abh', '2(a + b)h'], ans: 1, exp: 'Area of trapezium = 1/2 × (sum of parallel sides) × height.' },
        { id: 'c8m7_e2', q: 'Area of a rhombus whose diagonals are 10 cm and 8 cm is:', opts: ['80 sq cm', '40 sq cm', '20 sq cm', '18 sq cm'], ans: 1, exp: 'Area = 1/2 × d1 × d2 = 1/2 × 10 × 8 = 40 sq cm.' },
        { id: 'c8m7_e3', q: 'How many litres equal 1 cubic metre (1 m^3)?', opts: ['10 L', '100 L', '1000 L', '10,000 L'], ans: 2, exp: '1 m^3 = 1000 litres.' }
      ],
      medium: [
        { id: 'c8m7_m1', q: 'Total surface area of a cube of side 5 cm is:', opts: ['100 sq cm', '125 sq cm', '150 sq cm', '200 sq cm'], ans: 2, exp: 'TSA of cube = 6a^2 = 6 × 25 = 150 sq cm.' },
        { id: 'c8m7_m2', q: 'Volume of a cylinder of radius 7 cm and height 10 cm (π = 22/7) is:', opts: ['1540 cu cm', '440 cu cm', '770 cu cm', '3080 cu cm'], ans: 0, exp: 'V = πr^2h = (22/7) × 49 × 10 = 1540 cu cm.' },
        { id: 'c8m7_m3', q: 'Curved surface area of a cylinder of radius 7 cm and height 5 cm is:', opts: ['110 sq cm', '220 sq cm', '440 sq cm', '154 sq cm'], ans: 1, exp: 'CSA = 2πrh = 2 × (22/7) × 7 × 5 = 220 sq cm.' }
      ],
      hard: [
        { id: 'c8m7_h1', q: 'A road roller has diameter 84 cm and length 1 m. Area levelled in 1 revolution?', opts: ['2.64 sq m', '5.28 sq m', '1.32 sq m', '264 sq m'], ans: 0, exp: 'r = 42 cm = 0.42 m, h = 1 m. CSA = 2 × (22/7) × 0.42 × 1 = 2.64 sq m.' },
        { id: 'c8m7_h2', q: 'If each edge of a cube is tripled, how many times does its volume increase?', opts: ['3 times', '9 times', '27 times', '12 times'], ans: 2, exp: '(3a)^3 = 27a^3 -> 27 times.' },
        { id: 'c8m7_h3', q: 'A cuboid has dimensions 60 cm × 54 cm × 30 cm. How many cubes of side 6 cm fit inside?', opts: ['450', '350', '540', '270'], ans: 0, exp: '(60/6) × (54/6) × (30/6) = 10 × 9 × 5 = 450 cubes.' }
      ]
    },
    {
      id: 'c8m_ch8',
      name: '8. Exponents, Powers & Proportions',
      easy: [
        { id: 'c8m8_e1', q: 'What is the value of 3^(-2)?', opts: ['-9', '1/9', '-6', '9'], ans: 1, exp: 'a^(-m) = 1/a^m -> 3^(-2) = 1/3^2 = 1/9.' },
        { id: 'c8m8_e2', q: 'If x and y are in direct proportion, which ratio stays constant?', opts: ['x × y', 'x / y', 'x + y', 'x - y'], ans: 1, exp: 'In direct proportion, x/y = k (constant).' },
        { id: 'c8m8_e3', q: 'Speed and time for a fixed distance are in:', opts: ['Direct proportion', 'Inverse proportion', 'No relation', 'Equal ratio'], ans: 1, exp: 'Higher speed takes less time for the same distance (inverse proportion).' }
      ],
      medium: [
        { id: 'c8m8_m1', q: 'Write 0.0000072 in standard scientific form.', opts: ['7.2 × 10^(-6)', '7.2 × 10^(-5)', '7.2 × 10^6', '72 × 10^(-7)'], ans: 0, exp: 'Move decimal 6 places right: 7.2 × 10^(-6).' },
        { id: 'c8m8_m2', q: '15 workers can build a wall in 48 hours. How many workers are needed to finish it in 30 hours?', opts: ['20', '24', '28', '18'], ans: 1, exp: 'Inverse proportion: 15 × 48 = w × 30 -> w = 720 / 30 = 24 workers.' },
        { id: 'c8m8_m3', q: 'Evaluate: (1/2)^(-2) + (1/3)^(-2) + (1/4)^(-2)', opts: ['29', '14', '25', '1/29'], ans: 0, exp: '2^2 + 3^2 + 4^2 = 4 + 9 + 16 = 29.' }
      ],
      hard: [
        { id: 'c8m8_h1', q: 'Find m so that (-3)^(m+1) × (-3)^5 = (-3)^7.', opts: ['1', '2', '3', '-1'], ans: 0, exp: 'm + 1 + 5 = 7 -> m + 6 = 7 -> m = 1.' },
        { id: 'c8m8_h2', q: 'A fort had food for 100 soldiers for 20 days. After 2 days, 20 soldiers leave. How long will remaining food last?', opts: ['22.5 days', '20 days', '25 days', '18 days'], ans: 0, exp: 'After 2 days, food left is for 100 soldiers × 18 days. Remaining 80 soldiers: (100×18)/80 = 22.5 days.' },
        { id: 'c8m8_h3', q: 'Simplify: (3^(-5) × 10^(-5) × 125) / (5^(-7) × 6^(-5))', opts: ['5^5', '3125', 'Both 5^5 and 3125', '25'], ans: 2, exp: '3^(-5)×2^(-5)×5^(-5)×5^3 / (5^(-7)×2^(-5)×3^(-5)) = 5^(-2 - (-7)) = 5^5 = 3125.' }
      ]
    }
  ],
  science: [
    {
      id: 'c8s_ch1',
      name: '1. Crop Production & Microorganisms',
      easy: [
        { id: 'c8s1_e1', q: 'Which crops are sown in the rainy season (June to September) in India?', opts: ['Rabi crops', 'Kharif crops', 'Zaid crops', 'Winter crops'], ans: 1, exp: 'Paddy, maize, and soybean are Kharif crops grown in monsoon.' },
        { id: 'c8s1_e2', q: 'Which microorganism turns milk into curd?', opts: ['Yeast', 'Lactobacillus bacteria', 'Rhizobium', 'Amoeba'], ans: 1, exp: 'Lactobacillus multiplies in milk and converts it into curd.' },
        { id: 'c8s1_e3', q: 'Who discovered penicillin, the first antibiotic?', opts: ['Louis Pasteur', 'Alexander Fleming', 'Edward Jenner', 'Robert Koch'], ans: 1, exp: 'Alexander Fleming discovered penicillin in 1929 from Penicillium mould.' }
      ],
      medium: [
        { id: 'c8s1_m1', q: 'Which modern irrigation system delivers water drop-by-drop directly near roots?', opts: ['Moat', 'Drip system', 'Sprinkler', 'Rahat'], ans: 1, exp: 'Drip irrigation minimizes evaporation and water wastage, ideal for gardens/orchards.' },
        { id: 'c8s1_m2', q: 'Who discovered the smallpox vaccine in 1798?', opts: ['Louis Pasteur', 'Edward Jenner', 'Ronald Ross', 'Charles Darwin'], ans: 1, exp: 'Edward Jenner pioneered the smallpox vaccine.' },
        { id: 'c8s1_m3', q: 'Pasteurisation heats milk to ~70°C for 15–30 seconds and then:', opts: ['Adds sugar', 'Suddenly chills and stores it', 'Boils for 1 hour', 'Freezes it solid'], ans: 1, exp: 'Sudden chilling prevents harmful microbes from growing.' }
      ],
      hard: [
        { id: 'c8s1_h1', q: 'Why do farmers practise crop rotation with leguminous plants like peas?', opts: ['To increase pests', 'Rhizobium in root nodules replenishes soil nitrogen naturally', 'To harden the soil', 'To absorb oxygen'], ans: 1, exp: 'Leguminous crops host Rhizobium which restores nitrogen fertility naturally.' },
        { id: 'c8s1_h2', q: 'Why does dough rise when mixed with yeast and warm sugar solution?', opts: ['Yeast absorbs CO2', 'Yeast respires rapidly producing CO2 gas bubbles inside dough', 'Water evaporates', 'Flour expands with cold'], ans: 1, exp: 'Trapped CO2 bubbles produced during yeast respiration double the dough volume.' },
        { id: 'c8s1_h3', q: 'Why are sun-dried wheat grains stored with dried neem leaves in iron drums?', opts: ['For taste', 'Low moisture and neem repel pests, fungi, and bacteria', 'To increase germination', 'To add weight'], ans: 1, exp: 'Removing moisture prevents microbial attack and neem acts as a natural pest repellent.' }
      ]
    },
    {
      id: 'c8s_ch2',
      name: '2. Coal, Petroleum & Combustion',
      easy: [
        { id: 'c8s2_e1', q: 'The slow conversion of dead vegetation into coal under high pressure and heat is:', opts: ['Refining', 'Carbonisation', 'Distillation', 'Combustion'], ans: 1, exp: 'Carbonisation turned buried prehistoric forests into coal.' },
        { id: 'c8s2_e2', q: 'Which gas is essential for combustion to take place?', opts: ['Nitrogen', 'Oxygen', 'Argon', 'Helium'], ans: 1, exp: 'Oxygen acts as a supporter of combustion.' },
        { id: 'c8s2_e3', q: 'Which is the cleanest gaseous fossil fuel used in vehicles?', opts: ['Coal tar', 'CNG (Compressed Natural Gas)', 'Diesel', 'Kerosene'], ans: 1, exp: 'CNG burns cleanly with negligible smoke and harmful gases.' }
      ],
      medium: [
        { id: 'c8s2_m1', q: 'Which petroleum product is used for surfacing roads today instead of coal tar?', opts: ['Paraffin wax', 'Bitumen', 'Naphtha', 'Kerosene'], ans: 1, exp: 'Bitumen, a petroleum fraction, is widely used for road metalling.' },
        { id: 'c8s2_m2', q: 'What is the hottest zone of a candle flame?', opts: ['Innermost dark zone', 'Middle luminous yellow zone', 'Outermost non-luminous blue zone', 'Wick base'], ans: 2, exp: 'Complete combustion occurs in the outermost blue zone where oxygen is plentiful.' },
        { id: 'c8s2_m3', q: 'Why should water NEVER be used to extinguish electrical fires or oil fires?', opts: ['Water evaporates', 'Water conducts electricity (shock risk) and sinks under burning oil', 'Water creates oxygen', 'Oil dissolves in water'], ans: 1, exp: 'Water conducts current and sinks beneath lighter burning oil, spreading the fire.' }
      ],
      hard: [
        { id: 'c8s2_h1', q: 'A paper cup with water does not catch fire over a candle flame. Why?', opts: ['Water wets the outside', 'Heat is transferred from paper to water by conduction so paper never reaches ignition temperature', 'Candle cools paper', 'Paper is fireproof'], ans: 1, exp: 'Water absorbs the heat continuously, keeping paper below its ignition temperature.' },
        { id: 'c8s2_h2', q: 'What is the SI unit of calorific value of a fuel?', opts: ['kJ/kg', 'Joule', 'Watt', 'kcal/g'], ans: 0, exp: 'Calorific value is heat produced on complete burning of 1 kg of fuel (kJ/kg).' },
        { id: 'c8s2_h3', q: 'Why is CO2 the best fire extinguisher for electrical and petrol fires?', opts: ['It freezes wires', 'Being heavier than O2, it blankets the fire cutting oxygen supply without harming equipment', 'It burns fast', 'It reacts with copper'], ans: 1, exp: 'CO2 cuts off oxygen contact and cools the fuel without conducting electricity.' }
      ]
    },
    {
      id: 'c8s_ch3',
      name: '3. Conservation of Plants & Reproduction',
      easy: [
        { id: 'c8s3_e1', q: 'Species found exclusively in one particular geographical area are called:', opts: ['Extinct species', 'Endemic species', 'Migratory species', 'Invasive species'], ans: 1, exp: 'Endemic species (like Sal and Bison in Pachmarhi) exist naturally only in that region.' },
        { id: 'c8s3_e2', q: 'Which book keeps a record of all endangered animals and plants?', opts: ['Green Data Book', 'Red Data Book', 'Blue Book', 'Wildlife Atlas'], ans: 1, exp: 'IUCN Red Data Book documents threatened and endangered species.' },
        { id: 'c8s3_e3', q: 'How does Hydra reproduce asexually?', opts: ['Binary fission', 'Budding', 'Spore formation', 'Fragmentation'], ans: 1, exp: 'Hydra develops small outgrowths called buds that grow into new individuals.' }
      ],
      medium: [
        { id: 'c8s3_m1', q: 'What happens during fertilisation?', opts: ['Zygote splits into 10', 'Fusion of male gamete (sperm) and female gamete (ovum) to form a zygote', 'Larva turns to pupa', 'Cloning of stem cells'], ans: 1, exp: 'Fertilisation unites sperm and egg nuclei into a single-celled zygote.' },
        { id: 'c8s3_m2', q: 'External fertilisation is commonly seen in:', opts: ['Humans and dogs', 'Frogs and fishes', 'Birds and reptiles', 'Cows'], ans: 1, exp: 'Frogs and fish release eggs and sperms into water where fertilisation occurs externally.' },
        { id: 'c8s3_m3', q: 'Drastic transformation of a tadpole into an adult frog is called:', opts: ['Cloning', 'Metamorphosis', 'Budding', 'Germination'], ans: 1, exp: 'Metamorphosis transforms larva into adult through rapid body changes.' }
      ],
      hard: [
        { id: 'c8s3_h1', q: 'Why does deforestation lead to both drought and floods?', opts: ['Trees make clouds heavy', 'Fewer trees decrease transpiration (causing droughts) and reduce water holding capacity of soil (causing floods)', 'Soil turns to rock', 'Rivers freeze'], ans: 1, exp: 'Loss of tree roots reduces soil infiltration, increasing runoff floods, while lower moisture cuts rainfall.' },
        { id: 'c8s3_h2', q: 'How does a biosphere reserve differ from a wildlife sanctuary?', opts: ['It allows hunting', 'It is a large protected area conserving biodiversity AND local tribal culture', 'It holds only zoos', 'It has no plants'], ans: 1, exp: 'Biosphere reserves protect whole ecosystems including indigenous communities.' },
        { id: 'c8s3_h3', q: 'In binary fission of Amoeba, what divides first?', opts: ['Cytoplasm', 'The nucleus divides into two, followed by cytoplasm division', 'Cell wall', 'Pseudopodia'], ans: 1, exp: 'Nuclear division (karyokinesis) precedes cytoplasmic division (cytokinesis).' }
      ]
    },
    {
      id: 'c8s_ch4',
      name: '4. Force and Pressure',
      easy: [
        { id: 'c8s4_e1', q: 'What is the SI unit of force?', opts: ['Pascal', 'Newton', 'Joule', 'Watt'], ans: 1, exp: 'Force is measured in newtons (N).' },
        { id: 'c8s4_e2', q: 'Pressure is defined as:', opts: ['Force × Area', 'Force / Area', 'Area / Force', 'Mass × Acceleration'], ans: 1, exp: 'Pressure = Force acting per unit area (P = F/A), measured in Pascal (N/m^2).' },
        { id: 'c8s4_e3', q: 'Which of these is a non-contact force?', opts: ['Muscular force', 'Friction', 'Gravitational force', 'Normal push'], ans: 2, exp: 'Gravity, electrostatic, and magnetic forces act from a distance without physical touch.' }
      ],
      medium: [
        { id: 'c8s4_m1', q: 'Why do school bags have wide straps instead of thin strings?', opts: ['Wide straps look stylish', 'Larger area reduces pressure on shoulders', 'Wide straps increase force', 'Thin straps break easily only'], ans: 1, exp: 'Since P = F/A, increasing contact area A lowers pressure P for the same weight.' },
        { id: 'c8s4_m2', q: 'How does liquid pressure inside a container change with depth?', opts: ['Decreases with depth', 'Increases with depth', 'Remains zero', 'Only acts upward'], ans: 1, exp: 'Deeper inside a liquid, the taller column above exerts greater pressure.' },
        { id: 'c8s4_m3', q: 'Two forces of 15 N and 9 N act in opposite directions on a box. Net force?', opts: ['24 N', '6 N along the 15 N force', '0 N', '9 N'], ans: 1, exp: 'Opposite forces subtract: 15 - 9 = 6 N in the direction of the larger force.' }
      ],
      hard: [
        { id: 'c8s4_h1', q: 'A force of 200 N acts on an area of 0.5 m^2. Calculate the pressure.', opts: ['100 Pa', '400 Pa', '200 Pa', '1000 Pa'], ans: 1, exp: 'P = F/A = 200 / 0.5 = 400 Pa.' },
        { id: 'c8s4_h2', q: 'Why are our bodies NOT crushed by huge atmospheric pressure?', opts: ['Air weighs nothing', 'Internal blood and tissue pressure balances the external atmospheric pressure', 'Skin is steel-like', 'Gravity blocks air'], ans: 1, exp: 'Pressure inside our body fluids is equal to atmospheric pressure outside.' },
        { id: 'c8s4_h3', q: 'Why does a rubber sucker stick tightly when pressed onto a smooth tile?', opts: ['Glue forms', 'Air is squeezed out, and outside atmospheric pressure pushes it firmly against the tile', 'Magnetic pull', 'Friction pulls inward'], ans: 1, exp: 'Low pressure inside the cup lets external air pressure hold it fast.' }
      ]
    },
    {
      id: 'c8s_ch5',
      name: '5. Friction & Sound',
      easy: [
        { id: 'c8s5_e1', q: 'Friction always acts in a direction:', opts: ['Same as motion', 'Opposite to relative motion', 'Upward only', 'Perpendicular'], ans: 1, exp: 'Friction opposes the relative sliding or rolling motion between two surfaces.' },
        { id: 'c8s5_e2', q: 'Which type of friction is the smallest?', opts: ['Static friction', 'Sliding friction', 'Rolling friction', 'All equal'], ans: 2, exp: 'Rolling friction < Sliding friction < Static friction.' },
        { id: 'c8s5_e3', q: 'What is the SI unit of frequency of sound?', opts: ['Decibel', 'Hertz (Hz)', 'Metre', 'Second'], ans: 1, exp: '1 oscillation per second equals 1 Hertz (Hz).' }
      ],
      medium: [
        { id: 'c8s5_m1', q: 'What is the audible frequency range for human ears?', opts: ['2 Hz to 200 Hz', '20 Hz to 20,000 Hz', '200 Hz to 200,000 Hz', '0 Hz to 100 Hz'], ans: 1, exp: 'Humans normally hear sounds between 20 Hz and 20 kHz.' },
        { id: 'c8s5_m2', q: 'Loudness of a sound depends primarily on its:', opts: ['Frequency', 'Amplitude', 'Speed', 'Medium colour'], ans: 1, exp: 'Loudness is proportional to the square of amplitude; pitch depends on frequency.' },
        { id: 'c8s5_m3', q: 'Why do carrom players sprinkle fine talcum powder on the board?', opts: ['To increase friction', 'To reduce friction so the striker glides smoothly', 'To absorb sweat', 'To slow coins down'], ans: 1, exp: 'Fine powder fills tiny irregularities, acting as a dry lubricant to lower friction.' }
      ],
      hard: [
        { id: 'c8s5_h1', q: 'Why can astronauts NOT hear each other directly on the Moon?', opts: ['Moon is too cold', 'Sound needs a material medium to travel and Moon has no atmosphere', 'Suits block pitch', 'Gravity reflects sound'], ans: 1, exp: 'Sound cannot travel through vacuum; it requires solid, liquid, or gas particles.' },
        { id: 'c8s5_h2', q: 'Why are aeroplanes and ships given streamlined shapes?', opts: ['For decoration', 'To minimize fluid friction (drag) while moving through air or water', 'To add weight', 'To fly higher without wings'], ans: 1, exp: 'Streamlined bodies cut cleanly through fluids, drastically reducing drag.' },
        { id: 'c8s5_h3', q: 'A mosquito flaps wings 500 times per second. What is the frequency and how does it sound?', opts: ['500 Hz — high-pitched shrill buzz', '0.002 Hz — deep roar', '5000 Hz — silent', '50 Hz — bass'], ans: 0, exp: '500 oscillations/s = 500 Hz, giving a high-pitched buzzing sound.' }
      ]
    },
    {
      id: 'c8s_ch6',
      name: '6. Chemical Effects of Electric Current',
      easy: [
        { id: 'c8s6_e1', q: 'Why does an LED glow even with a very weak electric current?', opts: ['It heats a thick filament', 'It requires very tiny current to emit light', 'It has magnetic coils', 'It uses water'], ans: 1, exp: 'Light Emitting Diodes (LEDs) light up even at milliamperes where bulb filaments won’t glow.' },
        { id: 'c8s6_e2', q: 'Depositing a layer of a desired metal onto another material using electricity is called:', opts: ['Galvanisation only', 'Electroplating', 'Filtration', 'Sublimation'], ans: 1, exp: 'Electroplating coats metals (e.g., chromium on bike parts) using electric current.' },
        { id: 'c8s6_e3', q: 'Pure distilled water is a:', opts: ['Good conductor', 'Poor conductor of electricity', 'Superconductor', 'Strong acid'], ans: 1, exp: 'Distilled water lacks dissolved mineral ions, so it poorly conducts current.' }
      ],
      medium: [
        { id: 'c8s6_m1', q: 'In an LED, the longer lead is always connected to which battery terminal?', opts: ['Negative (-)', 'Positive (+)', 'Either terminal', 'Earth'], ans: 1, exp: 'Longer leg = Positive (+); shorter leg = Negative (-).' },
        { id: 'c8s6_m2', q: 'Which gas bubbles form at the negative electrode (cathode) during electrolysis of water?', opts: ['Oxygen', 'Hydrogen', 'Nitrogen', 'Chlorine'], ans: 1, exp: 'Hydrogen ions migrate to the negative cathode, releasing hydrogen gas; oxygen forms at anode.' },
        { id: 'c8s6_m3', q: 'Why are tin cans used for storing food electroplated with tin over iron?', opts: ['Tin is brighter', 'Tin is less reactive than iron so food does not spoil by reacting with iron', 'Tin melts easily', 'Iron is lighter'], ans: 1, exp: 'Tin shields food from coming in contact with more reactive iron.' }
      ],
      hard: [
        { id: 'c8s6_h1', q: 'When testing a potato with copper electrodes, a greenish-blue spot forms around which wire?', opts: ['Negative terminal wire', 'Positive terminal wire', 'Neither wire', 'Both equally'], ans: 1, exp: 'Chemical reaction with copper at the positive terminal forms the greenish-blue spot.' },
        { id: 'c8s6_h2', q: 'During copper electroplating using CuSO4 solution, the object to be coated should be connected to:', opts: ['Positive terminal (Anode)', 'Negative terminal (Cathode)', 'A plastic wire', 'Outside the beaker'], ans: 1, exp: 'Positive copper ions move toward and deposit onto the negative electrode (cathode).' },
        { id: 'c8s6_h3', q: 'Why does adding a pinch of lemon juice or salt make distilled water conduct electricity?', opts: ['It warms water', 'Acid/salt dissociates into free ions that carry electric charge', 'Water turns solid', 'Oxygen turns liquid'], ans: 1, exp: 'Free positive and negative ions enable conduction through the solution.' }
      ]
    },
    {
      id: 'c8s_ch7',
      name: '7. Some Natural Phenomena',
      easy: [
        { id: 'c8s7_e1', q: 'Like electric charges always:', opts: ['Attract each other', 'Repel each other', 'Cancel gravity', 'Stay neutral'], ans: 1, exp: 'Like charges repel; unlike charges attract.' },
        { id: 'c8s7_e2', q: 'Which device detects whether an object carries an electric charge?', opts: ['Barometer', 'Electroscope', 'Seismograph', 'Anemometer'], ans: 1, exp: 'A gold-leaf/aluminium-foil electroscope diverges its leaves when charged.' },
        { id: 'c8s7_e3', q: 'Which scale measures the destructive power (magnitude) of an earthquake?', opts: ['Celsius scale', 'Richter scale', 'pH scale', 'Decibel scale'], ans: 1, exp: 'Richter scale measures earthquake magnitude logarithmically.' }
      ],
      medium: [
        { id: 'c8s7_m1', q: 'What charge does a glass rod acquire when rubbed with a silk cloth (by convention)?', opts: ['Negative', 'Positive', 'Neutral', 'Magnetic'], ans: 1, exp: 'Glass rubbed with silk becomes positively charged; silk becomes negatively charged.' },
        { id: 'c8s7_m2', q: 'How does a lightning conductor protect a tall building?', opts: ['It absorbs clouds', 'It provides an easy low-resistance metallic path to carry charge safely into the ground', 'It pushes lightning away', 'It stores electricity in batteries'], ans: 1, exp: 'A thick copper rod connected to a buried metal plate grounds lightning safely.' },
        { id: 'c8s7_m3', q: 'Where are earthquakes most likely to occur on Earth?', opts: ['Deep ocean centres only', 'Boundaries of tectonic plates (fault zones)', 'Deserts only', 'Near the poles'], ans: 1, exp: 'Collision or brushing past of tectonic plates along fault zones triggers earthquakes.' }
      ],
      hard: [
        { id: 'c8s7_h1', q: 'If you are caught outdoors in an open field during a thunderstorm with no shelter, what is safest?', opts: ['Stand under a tall isolated tree', 'Hold a metal umbrella', 'Squat low on the ground with head between knees (avoiding flat lying)', 'Swim in a pond'], ans: 2, exp: 'Squatting low minimizes height and ground-contact area, lowering lightning strike risk.' },
        { id: 'c8s7_h2', q: 'Why is an earthquake of magnitude 6 NOT just 50% stronger than magnitude 4?', opts: ['Richter scale is linear', 'Each integer step means ~10× wave amplitude and ~32× energy, so 6 is 1000× more destructive than 4', 'Mag 4 is stronger', 'It depends on rainfall'], ans: 1, exp: 'Richter is non-linear (logarithmic); an increase of 2 steps corresponds to 1000× greater destructive energy.' },
        { id: 'c8s7_h3', q: 'What happens when you touch a charged electroscope with your hand?', opts: ['Leaves open wider', 'Charge flows through your body to Earth (earthing) and leaves collapse', 'Glass shatters', 'Leaves turn gold'], ans: 1, exp: 'Your body conducts the charge safely to Earth, discharging the electroscope.' }
      ]
    },
    {
      id: 'c8s_ch8',
      name: '8. Light',
      easy: [
        { id: 'c8s8_e1', q: 'According to the law of reflection, the angle of incidence is always equal to:', opts: ['90°', 'Angle of reflection', '0°', 'Angle of refraction'], ans: 1, exp: 'Angle of incidence (∠i) = Angle of reflection (∠r).' },
        { id: 'c8s8_e2', q: 'Which colourful part of the eye controls the size of the pupil?', opts: ['Retina', 'Iris', 'Cornea', 'Optic nerve'], ans: 1, exp: 'The iris adjusts the pupil size depending on surrounding brightness.' },
        { id: 'c8s8_e3', q: 'Where in the eye is the image of an object formed?', opts: ['Pupil', 'Retina', 'Blind spot', 'Cornea'], ans: 1, exp: 'The eye lens focuses light onto the light-sensitive retina.' }
      ],
      medium: [
        { id: 'c8s8_m1', q: 'How many images are formed when two plane mirrors are placed at 90° to each other?', opts: ['2', '3', '4', 'Infinite'], ans: 1, exp: 'Number of images = (360° / θ) - 1 = (360/90) - 1 = 3.' },
        { id: 'c8s8_m2', q: 'Which cells on the retina are sensitive to bright light and colours?', opts: ['Rods', 'Cones', 'White blood cells', 'Platelets'], ans: 1, exp: 'Cones sense bright light and colour; rods sense dim light.' },
        { id: 'c8s8_m3', q: 'If a light ray strikes a plane mirror along the normal (angle of incidence = 0°), the angle of reflection is:', opts: ['90°', '45°', '0°', '180°'], ans: 2, exp: '∠r = ∠i = 0°, so the ray bounces straight back along its path.' }
      ],
      hard: [
        { id: 'c8s8_h1', q: 'A ray makes an angle of 30° with the MIRROR SURFACE. What is its angle of reflection?', opts: ['30°', '60°', '90°', '15°'], ans: 1, exp: 'Normal is at 90° to surface, so ∠i = 90° - 30° = 60°, hence ∠r = 60°.' },
        { id: 'c8s8_h2', q: 'Why is diffused reflection from a rough wall NOT a failure of the laws of reflection?', opts: ['Rough surfaces absorb light', 'Each tiny surface point obeys ∠i = ∠r, but normals point in varied directions', 'Wall bends light', 'Light slows down'], ans: 1, exp: 'Parallel incoming rays strike differently angled micro-facets, reflecting in different directions while obeying ∠i = ∠r.' },
        { id: 'c8s8_h3', q: 'How does the Braille system help visually impaired persons read?', opts: ['Through sound waves', 'Using raised dot patterns arranged in 6-dot cells recognized by touch', 'Using mirrors', 'Using lenses'], ans: 1, exp: 'Louis Braille’s 6-dot tactile cell system gives 63 dot combinations representing letters and symbols.' }
      ]
    }
  ]
};
