/* ==========================================================================
   RANKERS TUTORIALS — CLASSES 9 & 10 NCERT MATHS & SCIENCE QUESTION BANK
   Covers all 51 latest rationalized NCERT/CBSE chapters across Easy/Medium/Hard.
   ========================================================================== */

window.RANKERS_QUIZ_DATA = window.RANKERS_QUIZ_DATA || {};

window.RANKERS_QUIZ_DATA['9'] = {
  maths: [
    {
      id: 'c9m_ch1',
      name: '1. Number Systems',
      easy: [
        { id: 'c9m1_e1', q: 'Which of the following is an irrational number?', opts: ['√16', '22/7', '√7', '0.375'], ans: 2, exp: '7 is not a perfect square, so √7 is non-terminating non-recurring (irrational).' },
        { id: 'c9m1_e2', q: 'Every rational number is:', opts: ['A natural number', 'An integer', 'A real number', 'A whole number'], ans: 2, exp: 'Real numbers include both rational and irrational numbers.' },
        { id: 'c9m1_e3', q: 'What is the value of (3 + √3)(3 - √3)?', opts: ['3', '6', '9', '12'], ans: 1, exp: '(a+b)(a-b) = a^2 - b^2 = 9 - 3 = 6.' }
      ],
      medium: [
        { id: 'c9m1_m1', q: 'Express 0.666... (0.6̅) in p/q form.', opts: ['2/3', '3/5', '6/10', '1/3'], ans: 0, exp: 'Let x = 0.666..., 10x - x = 6 -> 9x = 6 -> x = 2/3.' },
        { id: 'c9m1_m2', q: 'Rationalise the denominator of 1 / (√7 - √6).', opts: ['√7 - √6', '√7 + √6', '(√7 + √6)/13', '√13'], ans: 1, exp: 'Multiply by (√7 + √6): (√7 + √6)/(7 - 6) = √7 + √6.' },
        { id: 'c9m1_m3', q: 'Evaluate: 125^(-1/3)', opts: ['5', '-5', '1/5', '1/25'], ans: 2, exp: '(5^3)^(-1/3) = 5^(-1) = 1/5.' }
      ],
      hard: [
        { id: 'c9m1_h1', q: 'If x = 3 + 2√2, find x + 1/x.', opts: ['6', '4√2', '3', '2'], ans: 0, exp: '1/x = 1/(3 + 2√2) = 3 - 2√2. So x + 1/x = (3 + 2√2) + (3 - 2√2) = 6.' },
        { id: 'c9m1_h2', q: 'Express 0.47̅ (7 repeating) as p/q.', opts: ['43/90', '47/99', '47/90', '43/99'], ans: 0, exp: '10x = 4.777..., 100x = 47.777... Subtracting: 90x = 43 -> x = 43/90.' },
        { id: 'c9m1_h3', q: 'Simplify: (16)^(3/4)', opts: ['4', '8', '12', '32'], ans: 1, exp: '(2^4)^(3/4) = 2^3 = 8.' }
      ]
    },
    {
      id: 'c9m_ch2',
      name: '2. Polynomials',
      easy: [
        { id: 'c9m2_e1', q: 'What is the degree of the polynomial 5x^3 + 4x^2 + 7x?', opts: ['1', '2', '3', '7'], ans: 2, exp: 'Highest power of variable x is 3.' },
        { id: 'c9m2_e2', q: 'Find the zero of the polynomial p(x) = 2x + 5.', opts: ['5/2', '-5/2', '2/5', '-2/5'], ans: 1, exp: '2x + 5 = 0 -> x = -5/2.' },
        { id: 'c9m2_e3', q: 'Find p(1) for p(x) = x^2 - x + 1.', opts: ['0', '1', '2', '3'], ans: 1, exp: '1 - 1 + 1 = 1.' }
      ],
      medium: [
        { id: 'c9m2_m1', q: 'If (x - 1) is a factor of 4x^3 + 3x^2 - 4x + k, find k.', opts: ['3', '-3', '0', '1'], ans: 1, exp: 'By Factor Theorem, p(1) = 0: 4 + 3 - 4 + k = 0 -> k = -3.' },
        { id: 'c9m2_m2', q: 'Factorise: 6x^2 + 5x - 6', opts: ['(2x + 3)(3x - 2)', '(2x - 3)(3x + 2)', '(6x - 1)(x + 6)', '(3x + 3)(2x - 2)'], ans: 0, exp: '6x^2 + 9x - 4x - 6 = 3x(2x + 3) - 2(2x + 3) = (2x + 3)(3x - 2).' },
        { id: 'c9m2_m3', q: 'What is the coefficient of x^2 in (x - 1)(x + 3)?', opts: ['1', '2', '-3', '3'], ans: 0, exp: 'x^2 + 2x - 3 -> coefficient of x^2 is 1.' }
      ],
      hard: [
        { id: 'c9m2_h1', q: 'If x + y + z = 0, what is x^3 + y^3 + z^3?', opts: ['0', 'xyz', '3xyz', 'x^2 + y^2 + z^2'], ans: 2, exp: 'When x + y + z = 0, identity gives x^3 + y^3 + z^3 = 3xyz.' },
        { id: 'c9m2_h2', q: 'Without actually cubing, find (-12)^3 + (7)^3 + (5)^3.', opts: ['-1260', '1260', '-420', '0'], ans: 0, exp: '-12 + 7 + 5 = 0, so sum = 3(-12)(7)(5) = -1260.' },
        { id: 'c9m2_h3', q: 'Factorise: 27x^3 + y^3 + z^3 - 9xyz', opts: ['(3x+y+z)(9x^2+y^2+z^2-3xy-yz-3zx)', '(3x-y-z)^3', '(3x+y+z)^3', '3xyz(x+y+z)'], ans: 0, exp: 'Using a^3+b^3+c^3-3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca) with a = 3x.' }
      ]
    },
    {
      id: 'c9m_ch3',
      name: '3. Coordinate Geometry',
      easy: [
        { id: 'c9m3_e1', q: 'What are the coordinates of the origin?', opts: ['(1, 1)', '(0, 0)', '(0, 1)', '(1, 0)'], ans: 1, exp: 'The x and y axes intersect at origin (0, 0).' },
        { id: 'c9m3_e2', q: 'In which quadrant does the point (-3, 5) lie?', opts: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], ans: 1, exp: 'Negative x and positive y (-, +) lies in Quadrant II.' },
        { id: 'c9m3_e3', q: 'The x-coordinate of a point is also called its:', opts: ['Ordinate', 'Abscissa', 'Origin', 'Slope'], ans: 1, exp: 'x-coordinate = abscissa; y-coordinate = ordinate.' }
      ],
      medium: [
        { id: 'c9m3_m1', q: 'A point lies on the y-axis at a distance of 4 units below the x-axis. Coordinates?', opts: ['(4, 0)', '(-4, 0)', '(0, 4)', '(0, -4)'], ans: 3, exp: 'On y-axis, x = 0; 4 units below x-axis means y = -4 -> (0, -4).' },
        { id: 'c9m3_m2', q: 'What is the perpendicular distance of point P(5, -7) from the x-axis?', opts: ['5 units', '7 units', '-7 units', '12 units'], ans: 1, exp: 'Distance from x-axis equals |y| = |-7| = 7 units.' },
        { id: 'c9m3_m3', q: 'Where do all points with ordinate 0 lie?', opts: ['On the y-axis', 'On the x-axis', 'In Quadrant I', 'In Quadrant IV'], ans: 1, exp: 'Every point on the x-axis has form (x, 0).' }
      ],
      hard: [
        { id: 'c9m3_h1', q: 'If points A(3, 0), B(3, 4), C(0, 4) and O(0, 0) are joined, what shape is formed and its area?', opts: ['Square, 16 sq units', 'Rectangle, 12 sq units', 'Triangle, 6 sq units', 'Rhombus, 10 sq units'], ans: 1, exp: 'Base = 3, height = 4 -> Rectangle of area 3 × 4 = 12 sq units.' },
        { id: 'c9m3_h2', q: 'If (x + 2, 4) = (5, y - 2), find x + y.', opts: ['7', '9', '5', '11'], ans: 1, exp: 'x + 2 = 5 -> x = 3; y - 2 = 4 -> y = 6. x + y = 3 + 6 = 9.' },
        { id: 'c9m3_h3', q: 'Which quadrant contains points whose abscissa and ordinate have opposite signs?', opts: ['I and II', 'II and IV', 'I and III', 'III and IV'], ans: 1, exp: 'Quadrant II is (-, +) and Quadrant IV is (+, -).' }
      ]
    },
    {
      id: 'c9m_ch4',
      name: '4. Linear Equations in Two Variables',
      easy: [
        { id: 'c9m4_e1', q: 'How many solutions does a linear equation ax + by + c = 0 have?', opts: ['One unique solution', 'Two solutions', 'Infinitely many solutions', 'No solution'], ans: 2, exp: 'Every point on the line represented by ax + by + c = 0 is a solution.' },
        { id: 'c9m4_e2', q: 'Which point is a solution of x + 2y = 6?', opts: ['(2, 2)', '(1, 2)', '(3, 1)', '(0, 6)'], ans: 0, exp: '2 + 2(2) = 6, so (2, 2) satisfies the equation.' },
        { id: 'c9m4_e3', q: 'Write y = 3x + 5 in standard form ax + by + c = 0.', opts: ['3x - y + 5 = 0', '3x + y + 5 = 0', '3x - y - 5 = 0', 'x - 3y + 5 = 0'], ans: 0, exp: 'Moving y to RHS gives 3x - y + 5 = 0.' }
      ],
      medium: [
        { id: 'c9m4_m1', q: 'If (2, 0) is a solution of 2x + 3y = k, find k.', opts: ['2', '4', '6', '0'], ans: 1, exp: '2(2) + 3(0) = k -> k = 4.' },
        { id: 'c9m4_m2', q: 'At what point does the graph of 2x + 3y = 12 cut the y-axis?', opts: ['(6, 0)', '(0, 4)', '(0, 3)', '(4, 0)'], ans: 1, exp: 'On y-axis, x = 0 -> 3y = 12 -> y = 4 -> (0, 4).' },
        { id: 'c9m4_m3', q: 'Equation of the x-axis is:', opts: ['x = 0', 'y = 0', 'x = y', 'x + y = 0'], ans: 1, exp: 'Every point on the x-axis has y = 0.' }
      ],
      hard: [
        { id: 'c9m4_h1', q: 'If point (3, 4) lies on the graph of 3y = ax + 7, find a.', opts: ['5/3', '3/5', '4', '1'], ans: 0, exp: '3(4) = a(3) + 7 -> 12 = 3a + 7 -> 3a = 5 -> a = 5/3.' },
        { id: 'c9m4_h2', q: 'The cost of a notebook is twice the cost of a pen. Taking notebook = ₹x and pen = ₹y, linear equation is:', opts: ['x + 2y = 0', 'x - 2y = 0', '2x - y = 0', 'x + y = 2'], ans: 1, exp: 'x = 2y -> x - 2y = 0.' },
        { id: 'c9m4_h3', q: 'Line x = -5 is parallel to:', opts: ['x-axis', 'y-axis at distance 5 units left', 'y-axis at distance 5 units right', 'Passes through origin'], ans: 1, exp: 'x = c is always parallel to y-axis; x = -5 lies 5 units left of y-axis.' }
      ]
    },
    {
      id: 'c9m_ch5',
      name: '5. Introduction to Euclid’s Geometry',
      easy: [
        { id: 'c9m5_e1', q: 'According to Euclid, a line has:', opts: ['Length and breadth', 'Breadthless length', 'Thickness only', 'No dimensions'], ans: 1, exp: 'Euclid defined a line as breadthless length.' },
        { id: 'c9m5_e2', q: 'How many lines can pass through two distinct points?', opts: ['Zero', 'Exactly one', 'Two', 'Infinitely many'], ans: 1, exp: 'Given two distinct points, there is a unique line passing through them.' },
        { id: 'c9m5_e3', q: 'Which of Euclid’s axioms states: "The whole is greater than the part"?', opts: ['Axiom 1', 'Axiom 4', 'Axiom 5', 'Postulate 5'], ans: 2, exp: 'Euclid’s 5th Axiom states: The whole is greater than the part.' }
      ],
      medium: [
        { id: 'c9m5_m1', q: 'If a = b and b = c, then a = c. Which Euclid axiom is this?', opts: ['Things equal to the same thing are equal to one another', 'Halves of equals are equal', 'Coinciding things are equal', 'Whole is greater than part'], ans: 0, exp: 'Euclid’s 1st Axiom: Things equal to the same thing are equal to one another.' },
        { id: 'c9m5_m2', q: 'According to Euclid’s Postulate 4:', opts: ['A terminated line can be produced indefinitely', 'All right angles are equal to one another', 'A circle can be drawn with any centre', 'Points have no part'], ans: 1, exp: 'Postulate 4 states that all right angles are equal to one another.' },
        { id: 'c9m5_m3', q: 'If point C lies between A and B such that AC = BC, then AC equals:', opts: ['2AB', '1/2 AB', 'AB', '1/3 AB'], ans: 1, exp: 'AC + BC = AB and AC = BC -> 2AC = AB -> AC = 1/2 AB.' }
      ],
      hard: [
        { id: 'c9m5_h1', q: 'In Euclid’s Postulate 5, if interior angles on the same side sum to LESS than two right angles (180°), the lines:', opts: ['Stay parallel forever', 'Meet on that side when produced indefinitely', 'Meet at 90° on opposite side', 'Are perpendicular'], ans: 1, exp: 'The two straight lines intersect on the side where sum of interior angles < 180°.' },
        { id: 'c9m5_h2', q: 'Boundaries of surfaces are:', opts: ['Surfaces', 'Curves (Lines)', 'Points', 'Solids'], ans: 1, exp: 'Solids -> Surfaces -> Lines -> Points (boundaries of surfaces are lines/curves).' },
        { id: 'c9m5_h3', q: 'Which ancient Indian text gave rules for geometric altars (like Śri Yantra)?', opts: ['Sulbasutras', 'Aryabhatiya', 'Siddhanta Shiromani', 'Lilavati'], ans: 0, exp: 'Baudhayana and Apastamba Sulbasutras contained geometric constructions for Vedic altars.' }
      ]
    },
    {
      id: 'c9m_ch6',
      name: '6. Lines and Angles',
      easy: [
        { id: 'c9m6_e1', q: 'If two lines intersect, vertically opposite angles are:', opts: ['Unequal', 'Equal', 'Complementary', 'Always 90°'], ans: 1, exp: 'Intersecting lines always form equal vertically opposite angles.' },
        { id: 'c9m6_e2', q: 'Angles forming a linear pair add up to:', opts: ['90°', '180°', '270°', '360°'], ans: 1, exp: 'A linear pair on a straight line sums to 180°.' },
        { id: 'c9m6_e3', q: 'If two parallel lines are cut by a transversal, alternate interior angles are:', opts: ['Supplementary', 'Equal', 'Complementary', '60°'], ans: 1, exp: 'Alternate interior angles between parallel lines are equal.' }
      ],
      medium: [
        { id: 'c9m6_m1', q: 'Two angles of a linear pair are (2x + 10)° and (x + 20)°. Find x.', opts: ['40', '50', '60', '30'], ans: 1, exp: '3x + 30 = 180 -> 3x = 150 -> x = 50.' },
        { id: 'c9m6_m2', q: 'Lines parallel to the same line are:', opts: ['Perpendicular', 'Parallel to each other', 'Intersecting', 'Skew'], ans: 1, exp: 'Theorem: Lines parallel to the same line are parallel to one another.' },
        { id: 'c9m6_m3', q: 'An angle is 20° less than its complement. Find the angle.', opts: ['35°', '55°', '45°', '25°'], ans: 0, exp: 'x = (90 - x) - 20 -> 2x = 70 -> x = 35°.' }
      ],
      hard: [
        { id: 'c9m6_h1', q: 'In a triangle PQR, ∠P : ∠Q : ∠R = 2 : 3 : 4. Find the exterior angle at R.', opts: ['80°', '100°', '120°', '60°'], ans: 1, exp: '9k = 180° -> k = 20°. ∠R = 4×20° = 80°. Exterior at R = 180° - 80° = 100°.' },
        { id: 'c9m6_h2', q: 'If PQ || RS, ∠MXQ = 135° and ∠MYR = 40° (M between lines), find reflex/interior ∠XMY.', opts: ['85°', '95°', '75°', '105°'], ans: 0, exp: 'Through M draw line parallel to PQ: (180-135) + 40 = 45 + 40 = 85°.' },
        { id: 'c9m6_h3', q: 'Bisectors of two adjacent supplementary angles always include an angle of:', opts: ['45°', '90°', '60°', '180°'], ans: 1, exp: '1/2 (∠A + ∠B) = 1/2 (180°) = 90°.' }
      ]
    },
    {
      id: 'c9m_ch7',
      name: '7. Triangles',
      easy: [
        { id: 'c9m7_e1', q: 'Which of these is NOT a valid congruence criterion for triangles?', opts: ['SAS', 'ASA', 'SSS', 'AAA'], ans: 3, exp: 'AAA ensures similarity, not congruence (triangles can differ in size).' },
        { id: 'c9m7_e2', q: 'Angles opposite to equal sides of an isosceles triangle are:', opts: ['Unequal', 'Equal', '90°', 'Supplementary'], ans: 1, exp: 'Angles opposite to equal sides of a triangle are equal.' },
        { id: 'c9m7_e3', q: 'Each angle of an equilateral triangle measures:', opts: ['45°', '60°', '90°', '30°'], ans: 1, exp: '180° / 3 = 60°.' }
      ],
      medium: [
        { id: 'c9m7_m1', q: 'If △ABC ≅ △FDE with AB = 5 cm, ∠B = 40°, ∠A = 80°, then what is DF and ∠E?', opts: ['DF = 5 cm, ∠E = 60°', 'DF = 5 cm, ∠E = 40°', 'EF = 5 cm, ∠E = 80°', 'DE = 5 cm, ∠F = 80°'], ans: 0, exp: 'Wait carefully: A↔F, B↔D, C↔E. So AB = FD = 5 cm, and ∠E = ∠C = 180 - 40 - 80 = 60°.' },
        { id: 'c9m7_m2', q: 'In △ABC, AB = AC and ∠B = 50°. Find ∠A.', opts: ['50°', '80°', '100°', '65°'], ans: 1, exp: '∠C = ∠B = 50°. ∠A = 180° - 100° = 80°.' },
        { id: 'c9m7_m3', q: 'RHS congruence rule applies strictly to:', opts: ['Equilateral triangles', 'Right-angled triangles', 'Obtuse triangles', 'Scalene triangles'], ans: 1, exp: 'RHS = Right angle, Hypotenuse, Side.' }
      ],
      hard: [
        { id: 'c9m7_h1', q: 'In △PQR, ∠P = 70° and ∠R = 30°. Which side is the longest?', opts: ['PQ', 'QR', 'PR', 'Cannot decide'], ans: 2, exp: '∠Q = 180° - (70°+30°) = 80° (largest angle). Side opposite largest angle ∠Q is PR.' },
        { id: 'c9m7_h2', q: 'In △ABC, AD is perpendicular bisector of BC. Then △ABC must be:', opts: ['Right angled at A', 'Isosceles with AB = AC', 'Scalene', 'Obtuse'], ans: 1, exp: '△ABD ≅ △ACD by SAS (BD=CD, 90°, AD common) -> AB = AC.' },
        { id: 'c9m7_h3', q: 'If altitudes from two vertices of a triangle to opposite sides are equal, the triangle is:', opts: ['Scalene', 'Isosceles', 'Right angled only', 'Obtuse'], ans: 1, exp: 'Equal altitudes give congruent right triangles by AAS, proving two sides equal.' }
      ]
    },
    {
      id: 'c9m_ch8',
      name: '8. Quadrilaterals',
      easy: [
        { id: 'c9m8_e1', q: 'A diagonal of a parallelogram divides it into two:', opts: ['Unequal triangles', 'Congruent triangles', 'Squares', 'Right triangles only'], ans: 1, exp: 'Theorem 8.1: Diagonal of a parallelogram divides it into two congruent triangles.' },
        { id: 'c9m8_e2', q: 'If diagonals of a quadrilateral bisect each other, it is a:', opts: ['Trapezium', 'Parallelogram', 'Kite only', 'Pentagon'], ans: 1, exp: 'Bisecting diagonals is a defining property of a parallelogram.' },
        { id: 'c9m8_e3', q: 'What figure is formed by joining mid-points of adjacent sides of ANY quadrilateral?', opts: ['Square', 'Parallelogram', 'Trapezium', 'Circle'], ans: 1, exp: 'By Mid-Point Theorem, joining mid-points of any quadrilateral always forms a parallelogram.' }
      ],
      medium: [
        { id: 'c9m8_m1', q: 'According to the Mid-Point Theorem, the line segment joining mid-points of two sides of a triangle is:', opts: ['Perpendicular to third side', 'Parallel to third side and half of it', 'Equal to third side', 'Double the third side'], ans: 1, exp: 'DE || BC and DE = 1/2 BC.' },
        { id: 'c9m8_m2', q: 'If diagonals of a parallelogram are EQUAL and bisect at right angles, it is a:', opts: ['Rhombus', 'Rectangle', 'Square', 'Trapezium'], ans: 2, exp: 'Equal diagonals (rectangle property) + perpendicular diagonals (rhombus property) = Square.' },
        { id: 'c9m8_m3', q: 'In △ABC, D, E, F are mid-points of AB, BC, CA. Ratio of perimeter of △DEF to △ABC is:', opts: ['1 : 4', '1 : 2', '1 : 3', '2 : 3'], ans: 1, exp: 'Each side of △DEF is half of the corresponding side of △ABC -> ratio 1 : 2.' }
      ],
      hard: [
        { id: 'c9m8_h1', q: 'Joining the mid-points of the sides of a rectangle always produces a:', opts: ['Rectangle', 'Rhombus', 'Trapezium', 'Kite'], ans: 1, exp: 'Diagonals of a rectangle are equal, so half-diagonal sides of inner parallelogram are all equal -> Rhombus.' },
        { id: 'c9m8_h2', q: 'Joining the mid-points of the sides of a rhombus produces a:', opts: ['Rhombus', 'Rectangle', 'Trapezium', 'Pentagon'], ans: 1, exp: 'Diagonals of a rhombus meet at 90°, making adjacent sides of inner parallelogram perpendicular -> Rectangle.' },
        { id: 'c9m8_h3', q: 'ABCD is a parallelogram; E is mid-point of AB and line through E parallel to BC meets AC at F. If BC = 10 cm, EF = ?', opts: ['5 cm', '10 cm', '2.5 cm', '20 cm'], ans: 0, exp: 'By converse of mid-point theorem, F is mid-point of AC and EF = 1/2 BC = 5 cm.' }
      ]
    },
    {
      id: 'c9m_ch9',
      name: '9. Circles',
      easy: [
        { id: 'c9m9_e1', q: 'Equal chords of a circle subtend ____ angles at the centre.', opts: ['Unequal', 'Equal', 'Supplementary', 'Right'], ans: 1, exp: 'Theorem 9.1: Equal chords subtend equal angles at the centre.' },
        { id: 'c9m9_e2', q: 'The angle subtended by a diameter (semicircle) at any point on the circle is:', opts: ['45°', '60°', '90°', '180°'], ans: 2, exp: 'Angle in a semicircle is always 90°.' },
        { id: 'c9m9_e3', q: 'Sum of either pair of opposite angles of a cyclic quadrilateral is:', opts: ['90°', '180°', '270°', '360°'], ans: 1, exp: 'Opposite angles of a cyclic quadrilateral are supplementary (180°).' }
      ],
      medium: [
        { id: 'c9m9_m1', q: 'The angle subtended by an arc at the centre is ____ the angle subtended by it at any point on remaining circle.', opts: ['Half', 'Double', 'Equal to', 'Triple'], ans: 1, exp: 'Theorem 9.7: Central angle = 2 × inscribed angle.' },
        { id: 'c9m9_m2', q: 'A chord of length 24 cm is at a distance of 5 cm from the centre. Find the radius.', opts: ['12 cm', '13 cm', '17 cm', '19 cm'], ans: 1, exp: 'Perpendicular bisects chord: half-chord = 12 cm. r = √(12^2 + 5^2) = 13 cm.' },
        { id: 'c9m9_m3', q: 'Angles in the same segment of a circle are:', opts: ['Supplementary', 'Equal', 'Complementary', '90°'], ans: 1, exp: 'Angles subtended by the same chord in the same segment are equal.' }
      ],
      hard: [
        { id: 'c9m9_h1', q: 'A, B, C lie on a circle with centre O such that ∠AOB = 70° and ∠BOC = 30° (in order). Find ∠ADC where D is on major arc.', opts: ['40°', '50°', '100°', '60°'], ans: 1, exp: '∠AOC = 70° + 30° = 100°. Inscribed ∠ADC = 1/2 × 100° = 50°.' },
        { id: 'c9m9_h2', q: 'If a cyclic parallelogram is inscribed in a circle, it MUST be a:', opts: ['Rhombus', 'Rectangle', 'Trapezium', 'Kite'], ans: 1, exp: 'Opposite angles are equal (parallelogram) and sum to 180° (cyclic) -> each is 90° -> Rectangle.' },
        { id: 'c9m9_h3', q: 'ABCD is a cyclic quadrilateral. If ∠DBC = 55° and ∠BAC = 45°, find ∠BCD.', opts: ['80°', '100°', '70°', '90°'], ans: 0, exp: '∠BDC = ∠BAC = 45° (same segment). In △BCD, ∠BCD = 180° - (55° + 45°) = 80°.' }
      ]
    },
    {
      id: 'c9m_ch10',
      name: '10. Heron’s Formula',
      easy: [
        { id: 'c9m10_e1', q: 'In Heron’s formula, what does "s" stand for?', opts: ['Side length', 'Semi-perimeter = (a+b+c)/2', 'Slant height', 'Sum of angles'], ans: 1, exp: 's = (a + b + c) / 2 is the semi-perimeter of the triangle.' },
        { id: 'c9m10_e2', q: 'Find the semi-perimeter of a triangle with sides 6 cm, 8 cm, 10 cm.', opts: ['24 cm', '12 cm', '14 cm', '48 cm'], ans: 1, exp: 's = (6 + 8 + 10)/2 = 24/2 = 12 cm.' },
        { id: 'c9m10_e3', q: 'Area of an equilateral triangle of side a using Heron’s formula is:', opts: ['(√3/2)a^2', '(√3/4)a^2', 'a^2/2', '3a^2/4'], ans: 1, exp: 'Area = (√3 / 4) a^2.' }
      ],
      medium: [
        { id: 'c9m10_m1', q: 'Find the area of a triangle with sides 13 cm, 14 cm, 15 cm.', opts: ['84 sq cm', '42 sq cm', '96 sq cm', '70 sq cm'], ans: 0, exp: 's = 21. Area = √(21 × 8 × 7 × 6) = √7056 = 84 sq cm.' },
        { id: 'c9m10_m2', q: 'Sides of a triangular plot are in ratio 3 : 5 : 7 and perimeter is 300 m. Largest side?', opts: ['60 m', '100 m', '140 m', '150 m'], ans: 2, exp: '15x = 300 -> x = 20. Largest side = 7 × 20 = 140 m.' },
        { id: 'c9m10_m3', q: 'An isosceles triangle has perimeter 30 cm and each equal side is 12 cm. Find its third side.', opts: ['6 cm', '8 cm', '10 cm', '12 cm'], ans: 0, exp: '30 - (12 + 12) = 6 cm.' }
      ],
      hard: [
        { id: 'c9m10_h1', q: 'Find the area of the above isosceles triangle (sides 12 cm, 12 cm, 6 cm).', opts: ['9√15 sq cm', '18√15 sq cm', '9√5 sq cm', '36 sq cm'], ans: 0, exp: 's = 15. Area = √(15 × 3 × 3 × 9) = 3 × 3 × √15 = 9√15 sq cm.' },
        { id: 'c9m10_h2', q: 'If every side of a triangle is doubled, by what percentage does its area increase?', opts: ['100%', '200%', '300%', '400%'], ans: 2, exp: 'Area becomes 4A, so increase = 4A - A = 3A = 300%.' },
        { id: 'c9m10_h3', q: 'Perimeter of an equilateral triangle is 60 m. Find its area.', opts: ['100√3 sq m', '200√3 sq m', '50√3 sq m', '400√3 sq m'], ans: 0, exp: 'Side a = 60/3 = 20 m. Area = (√3/4)(20^2) = 100√3 sq m.' }
      ]
    },
    {
      id: 'c9m_ch11',
      name: '11. Surface Areas and Volumes',
      easy: [
        { id: 'c9m11_e1', q: 'Curved surface area of a right circular cone of radius r and slant height l is:', opts: ['πr^2l', 'πrl', '2πrl', '1/3 πr^2h'], ans: 1, exp: 'CSA of cone = πrl.' },
        { id: 'c9m11_e2', q: 'Surface area of a sphere of radius r is:', opts: ['2πr^2', '3πr^2', '4πr^2', '4/3 πr^3'], ans: 2, exp: 'SA of sphere = 4πr^2.' },
        { id: 'c9m11_e3', q: 'Volume of a right circular cone of radius r and height h is:', opts: ['πr^2h', '1/3 πr^2h', '2/3 πr^2h', '4/3 πr^3'], ans: 1, exp: 'Volume of cone = 1/3 πr^2h.' }
      ],
      medium: [
        { id: 'c9m11_m1', q: 'Height of a cone is 12 cm and base radius is 5 cm. Find slant height l.', opts: ['13 cm', '17 cm', '10 cm', '14 cm'], ans: 0, exp: 'l = √(r^2 + h^2) = √(25 + 144) = 13 cm.' },
        { id: 'c9m11_m2', q: 'Find total surface area of a hemisphere of radius 10 cm (use π = 3.14).', opts: ['628 sq cm', '942 sq cm', '314 sq cm', '1256 sq cm'], ans: 1, exp: 'TSA of hemisphere = 3πr^2 = 3 × 3.14 × 100 = 942 sq cm.' },
        { id: 'c9m11_m3', q: 'Find volume of a sphere of radius 3 cm (in terms of π).', opts: ['27π', '36π', '12π', '108π'], ans: 1, exp: 'V = (4/3)π(3^3) = 4 × 9π = 36π cu cm.' }
      ],
      hard: [
        { id: 'c9m11_h1', q: 'Radius of a spherical balloon increases from 7 cm to 14 cm when pumped. Ratio of surface areas?', opts: ['1 : 2', '1 : 4', '1 : 8', '2 : 3'], ans: 1, exp: 'SA ∝ r^2, so (7/14)^2 = (1/2)^2 = 1 : 4.' },
        { id: 'c9m11_h2', q: 'A conical tent is 10 m high and base radius is 24 m. Slant height and canvas cost rate?', opts: ['Slant height = 26 m', 'Slant height = 25 m', 'Slant height = 34 m', 'Slant height = 28 m'], ans: 0, exp: 'l = √(24^2 + 10^2) = √(576 + 100) = √676 = 26 m.' },
        { id: 'c9m11_h3', q: 'Find the volume of a conical vessel with radius 7 cm and slant height 25 cm (π = 22/7).', opts: ['1232 cu cm', '1540 cu cm', '3696 cu cm', '616 cu cm'], ans: 0, exp: 'h = √(25^2 - 7^2) = 24 cm. V = (1/3)(22/7)(49)(24) = 22 × 7 × 8 = 1232 cu cm.' }
      ]
    },
    {
      id: 'c9m_ch12',
      name: '12. Statistics',
      easy: [
        { id: 'c9m12_e1', q: 'Class mark of the class interval 20–30 is:', opts: ['20', '25', '30', '10'], ans: 1, exp: 'Class mark = (Lower limit + Upper limit)/2 = (20 + 30)/2 = 25.' },
        { id: 'c9m12_e2', q: 'In a histogram with equal class widths, the height of each bar represents:', opts: ['Class mark', 'Frequency', 'Upper limit', 'Range'], ans: 1, exp: 'For uniform class widths, bar height is proportional to class frequency.' },
        { id: 'c9m12_e3', q: 'What is the width (class size) of interval 15–25?', opts: ['5', '10', '20', '15'], ans: 1, exp: 'Class size = 25 - 15 = 10.' }
      ],
      medium: [
        { id: 'c9m12_m1', q: 'In a frequency polygon, frequencies are plotted against:', opts: ['Lower limits', 'Upper limits', 'Class marks (mid-points)', 'Cumulative frequencies'], ans: 2, exp: 'Frequency polygons plot (class mark, frequency).' },
        { id: 'c9m12_m2', q: 'In a histogram with VARYING class widths, bar heights are adjusted proportionally to:', opts: ['Frequency × width', 'Adjusted frequency = (Frequency / Class width) × Min width', 'Class mark', 'Half the frequency'], ans: 1, exp: 'Area of rectangle must stay proportional to frequency, so height = frequency density × standard width.' },
        { id: 'c9m12_m3', q: 'If the class mark of an interval is 15 and class size is 10, find the interval.', opts: ['5–15', '10–20', '15–25', '10–15'], ans: 1, exp: 'Limits = 15 ± 10/2 -> 10 to 20.' }
      ],
      hard: [
        { id: 'c9m12_h1', q: 'A continuous grouped table has intervals 1–10, 11–20, 21–30. What are the true continuous limits of 11–20?', opts: ['10.5–20.5', '11–20', '10–21', '10.5–19.5'], ans: 0, exp: 'Gap is 11 - 10 = 1; half-gap = 0.5. Subtract 0.5 from lower and add 0.5 to upper -> 10.5–20.5.' },
        { id: 'c9m12_h2', q: 'If interval 20–30 has frequency 12 and interval 30–50 has frequency 16, what is adjusted height for 30–50 (min width = 10)?', opts: ['16', '8', '32', '10'], ans: 1, exp: 'Adjusted height = (16 / 20) × 10 = 8.' },
        { id: 'c9m12_h3', q: 'What is the difference between a bar graph and a histogram?', opts: ['Bar graph has gaps between bars for discrete categories; histogram has adjacent bars for continuous intervals', 'Histogram uses circles', 'Bar graph has no labels', 'They are identical'], ans: 0, exp: 'Histograms represent continuous grouped numerical data with touching rectangles.' }
      ]
    }
  ],
  science: [
    {
      id: 'c9s_ch1',
      name: '1. Matter in Our Surroundings',
      easy: [
        { id: 'c9s1_e1', q: 'What is the SI unit of temperature?', opts: ['Celsius (°C)', 'Kelvin (K)', 'Fahrenheit (°F)', 'Joule (J)'], ans: 1, exp: 'Kelvin (K) is the SI unit of temperature (K = °C + 273.15).' },
        { id: 'c9s1_e2', q: 'Convert 27°C to Kelvin.', opts: ['246 K', '273 K', '300 K', '310 K'], ans: 2, exp: '27 + 273 = 300 K.' },
        { id: 'c9s1_e3', q: 'Direct change of solid into gas without turning liquid is called:', opts: ['Evaporation', 'Sublimation', 'Condensation', 'Fusion'], ans: 1, exp: 'Camphor, naphthalene, and dry ice undergo sublimation directly from solid to gas.' }
      ],
      medium: [
        { id: 'c9s1_m1', q: 'Why does an earthen pot (matka) keep water cool in summer?', opts: ['Clay makes ice', 'Water seeps through tiny pores and evaporates, absorbing latent heat from inside water', 'Matka reflects sunlight only', 'Air heats water'], ans: 1, exp: 'Evaporation causes cooling by taking latent heat of vaporisation from the remaining water.' },
        { id: 'c9s1_m2', q: 'Why do clothes dry slower on a rainy humid day?', opts: ['Temperature is 0°C', 'High humidity means air already holds lots of water vapour, slowing evaporation', 'Wind stops completely', 'Water becomes heavier'], ans: 1, exp: 'Higher humidity decreases the rate of evaporation.' },
        { id: 'c9s1_m3', q: 'Which causes more severe burns: boiling water at 100°C or steam at 100°C?', opts: ['Boiling water', 'Steam, because it holds extra latent heat of vaporisation', 'Both equal', 'Neither'], ans: 1, exp: 'Steam at 100°C has absorbed additional latent heat of vaporisation (~22.6×10^5 J/kg) compared to water at 100°C.' }
      ],
      hard: [
        { id: 'c9s1_h1', q: 'Why does temperature remain constant at 0°C while ice melts even though heat is supplied?', opts: ['Thermometer breaks', 'Supplied heat (latent heat of fusion) is used up in overcoming forces of attraction between particles', 'Ice reflects heat', 'Air absorbs all heat'], ans: 1, exp: 'Heat energy breaks inter-particle bonds during phase change without raising kinetic energy/temperature.' },
        { id: 'c9s1_h2', q: 'How can gases like CO2 be liquefied?', opts: ['Raising temperature and lowering pressure', 'Applying high pressure and lowering temperature', 'Boiling at 100°C', 'Shaking rapidly'], ans: 1, exp: 'High pressure brings particles closer and low temperature slows them down, enabling liquefaction.' },
        { id: 'c9s1_h3', q: 'Why does acetone (nail polish remover) feel icy cold on the palm?', opts: ['It is stored in ice', 'It evaporates very rapidly, absorbing heat energy from your palm', 'It freezes skin', 'It releases cold rays'], ans: 1, exp: 'Rapid evaporation draws latent heat directly from the skin, giving a cooling sensation.' }
      ]
    },
    {
      id: 'c9s_ch2',
      name: '2. Is Matter Around Us Pure?',
      easy: [
        { id: 'c9s2_e1', q: 'Which of the following is a homogeneous mixture?', opts: ['Sand in water', 'Salt dissolved in water', 'Oil and water', 'Chalk in water'], ans: 1, exp: 'Salt water has uniform composition throughout (true solution).' },
        { id: 'c9s2_e2', q: 'Scattering of a beam of light by colloidal particles is called:', opts: ['Sublimation', 'Tyndall effect', 'Chromatography', 'Distillation'], ans: 1, exp: 'Colloids like milk or fog scatter light, making the path visible (Tyndall effect).' },
        { id: 'c9s2_e3', q: 'Brass (copper + zinc) is an example of:', opts: ['A compound', 'A solid homogeneous alloy mixture', 'A suspension', 'An element'], ans: 1, exp: 'Alloys are homogeneous mixtures of metals/non-metals that cannot be separated physically.' }
      ],
      medium: [
        { id: 'c9s2_m1', q: 'A solution has 40 g common salt in 320 g water. Find mass-by-mass percentage.', opts: ['12.5%', '11.1%', '10%', '14.2%'], ans: 1, exp: 'Total mass of solution = 40 + 320 = 360 g. Concentration = (40/360) × 100 = 11.11%.' },
        { id: 'c9s2_m2', q: 'Which property distinguishes a compound (FeS) from a mixture (Fe + S)?', opts: ['Mixture separates with a magnet; compound has totally new properties and fixed composition', 'Both dissolve in CS2', 'Compounds never react', 'Mixtures always glow'], ans: 0, exp: 'Compounds form chemically with fixed proportions and new properties; mixtures retain constituent properties.' },
        { id: 'c9s2_m3', q: 'Milk is an example of which type of colloid?', opts: ['Foam', 'Emulsion (liquid dispersed in liquid)', 'Aerosol', 'Sol'], ans: 1, exp: 'Tiny fat globules (liquid) dispersed in water (liquid) form an emulsion.' }
      ],
      hard: [
        { id: 'c9s2_h1', q: 'Which of these is a chemical change?', opts: ['Melting of butter', 'Boiling of water to form steam', 'Burning of paper and wood', 'Dissolving common salt in water'], ans: 2, exp: 'Burning forms new chemical substances (ash, CO2, gases) irreversibly.' },
        { id: 'c9s2_h2', q: 'Why do particles of a true solution NOT scatter light while colloidal particles do?', opts: ['True solution particles are < 1 nm, too small to scatter visible light', 'True solutions block light', 'Colloids are always black', 'Solutions have no mass'], ans: 0, exp: 'True solution solute size (< 1 nm) is too tiny to deflect light waves; colloids (1–1000 nm) scatter them.' },
        { id: 'c9s2_h3', q: 'Which of the following are metalloids showing properties of both metals and non-metals?', opts: ['Sodium, Potassium', 'Boron, Silicon, Germanium', 'Gold, Silver', 'Oxygen, Nitrogen'], ans: 1, exp: 'Boron, silicon, and germanium are classic metalloids.' }
      ]
    },
    {
      id: 'c9s_ch3',
      name: '3. Atoms and Molecules',
      easy: [
        { id: 'c9s3_e1', q: 'Who proposed the Law of Conservation of Mass?', opts: ['John Dalton', 'Antoine Lavoisier', 'J.J. Thomson', 'Niels Bohr'], ans: 1, exp: 'Antoine Lavoisier established that mass can neither be created nor destroyed in a chemical reaction.' },
        { id: 'c9s3_e2', q: 'In water (H2O), what is the constant ratio by mass of hydrogen to oxygen?', opts: ['2 : 1', '1 : 8', '1 : 16', '1 : 4'], ans: 1, exp: '2×1 : 16 = 2 : 16 = 1 : 8.' },
        { id: 'c9s3_e3', q: 'What is the chemical formula of Calcium Carbonate?', opts: ['CaO', 'CaCO3', 'CaCl2', 'Ca(OH)2'], ans: 1, exp: 'Ca^(2+) and CO3^(2-) combine in 1:1 ratio -> CaCO3.' }
      ],
      medium: [
        { id: 'c9s3_m1', q: 'Calculate the molecular mass of HNO3 (H=1, N=14, O=16).', opts: ['47 u', '63 u', '53 u', '65 u'], ans: 1, exp: '1 + 14 + 3×16 = 15 + 48 = 63 u.' },
        { id: 'c9s3_m2', q: 'Write the chemical formula of Aluminium Oxide (Al valency 3, O valency 2).', opts: ['AlO', 'Al2O3', 'Al3O2', 'AlO2'], ans: 1, exp: 'Crisscross valencies Al^(3+) and O^(2-) -> Al2O3.' },
        { id: 'c9s3_m3', q: 'What is the atomicity of Phosphorus (P4) and Ozone (O3)?', opts: ['4 and 3', '1 and 2', '2 and 3', '4 and 2'], ans: 0, exp: 'Phosphorus molecule has 4 atoms (tetra-atomic) and ozone has 3 atoms (triatomic).' }
      ],
      hard: [
        { id: 'c9s3_h1', q: '5.3 g of sodium carbonate reacted with 6 g of acetic acid forming 2.2 g CO2, 0.9 g water and sodium acetate. Mass of sodium acetate?', opts: ['8.2 g', '11.3 g', '7.2 g', '9.1 g'], ans: 0, exp: 'Reactants = 5.3 + 6 = 11.3 g. Products = 2.2 + 0.9 + x = 11.3 -> x = 8.2 g.' },
        { id: 'c9s3_h2', q: 'Calculate the formula unit mass of CaCl2 (Ca=40, Cl=35.5).', opts: ['75.5 u', '111 u', '115.5 u', '71 u'], ans: 1, exp: '40 + 2 × 35.5 = 40 + 71 = 111 u.' },
        { id: 'c9s3_h3', q: 'Which chemical symbol is derived from its Latin name "Natrium"?', opts: ['N', 'Na', 'K', 'Fe'], ans: 1, exp: 'Sodium (Na) comes from Latin Natrium; Potassium (K) comes from Kalium.' }
      ]
    },
    {
      id: 'c9s_ch4',
      name: '4. Structure of the Atom',
      easy: [
        { id: 'c9s4_e1', q: 'Who discovered the neutron in 1932?', opts: ['J.J. Thomson', 'Rutherford', 'J. Chadwick', 'Goldstein'], ans: 2, exp: 'James Chadwick discovered neutral neutrons inside the nucleus.' },
        { id: 'c9s4_e2', q: 'Maximum number of electrons that can fit in the M shell (n = 3) using 2n^2 is:', opts: ['8', '18', '32', '2'], ans: 1, exp: '2 × 3^2 = 2 × 9 = 18 electrons.' },
        { id: 'c9s4_e3', q: 'What is the valency of an atom with atomic number 12 (Magnesium)?', opts: ['1', '2', '3', '4'], ans: 1, exp: 'Configuration is 2, 8, 2. Losing 2 outer electrons gives valency 2.' }
      ],
      medium: [
        { id: 'c9s4_m1', q: 'Isotopes are atoms of the SAME element having:', opts: ['Same mass number, different atomic number', 'Same atomic number, different mass numbers', 'Different protons and neutrons', 'Same neutrons only'], ans: 1, exp: 'Isotopes have identical proton count (atomic number Z) but different neutron count (mass A).' },
        { id: 'c9s4_m2', q: 'Rutherford’s alpha-particle scattering experiment led to the discovery of:', opts: ['Electron', 'Atomic nucleus', 'Neutron', 'Valence shell'], ans: 1, exp: 'A tiny fraction of alpha particles bounced straight back, proving a dense positively charged nucleus.' },
        { id: 'c9s4_m3', q: 'If an element has 17 protons and 18 neutrons, find its mass number and valency.', opts: ['Mass = 35, Valency = 1', 'Mass = 17, Valency = 7', 'Mass = 35, Valency = 7', 'Mass = 18, Valency = 1'], ans: 0, exp: 'A = 17 + 18 = 35. Configuration 2, 8, 7 needs 1 electron for octet -> Valency = 1.' }
      ],
      hard: [
        { id: 'c9s4_h1', q: 'Chlorine occurs in nature as 35Cl (75%) and 37Cl (25%). Average atomic mass?', opts: ['36 u', '35.5 u', '35.2 u', '36.5 u'], ans: 1, exp: '35×(3/4) + 37×(1/4) = 105/4 + 37/4 = 142/4 = 35.5 u.' },
        { id: 'c9s4_h2', q: 'How does Bohr’s model overcome Rutherford’s stability defect?', opts: ['Electrons stop moving', 'Electrons revolve only in discrete stationary orbits without radiating energy', 'Protons leave nucleus', 'Atom has no empty space'], ans: 1, exp: 'Discrete energy levels prevent electrons from spiralling into the nucleus.' },
        { id: 'c9s4_h3', q: 'Which isotope is used in the treatment of cancer and which for goitre?', opts: ['Cobalt-60 for cancer; Iodine-131 for goitre', 'Uranium-235 for goitre', 'Carbon-14 for cancer', 'Deuterium for both'], ans: 0, exp: 'Isotope of cobalt treats cancer; isotope of iodine treats goitre.' }
      ]
    },
    {
      id: 'c9s_ch5',
      name: '5. The Fundamental Unit of Life',
      easy: [
        { id: 'c9s5_e1', q: 'Which organelle is called the "powerhouse of the cell"?', opts: ['Golgi apparatus', 'Mitochondria', 'Lysosome', 'Ribosome'], ans: 1, exp: 'Mitochondria release energy in the form of ATP molecules.' },
        { id: 'c9s5_e2', q: 'Which organelle is known as the "suicide bag" of a cell?', opts: ['Vacuole', 'Lysosome', 'Plastid', 'Centrosome'], ans: 1, exp: 'Lysosomes contain strong digestive enzymes that can digest the damaged cell itself.' },
        { id: 'c9s5_e3', q: 'Who discovered the cell in 1665 while observing thin cork slices?', opts: ['Leeuwenhoek', 'Robert Hooke', 'Robert Brown', 'Virchow'], ans: 1, exp: 'Robert Hooke coined the term "cell" in 1665.' }
      ],
      medium: [
        { id: 'c9s5_m1', q: 'What happens when a living plant cell is kept in a hypertonic (very salty) solution?', opts: ['It swells and bursts', 'Water leaves via exosmosis and cell contents shrink away from cell wall (plasmolysis)', 'Nothing happens', 'Cell wall dissolves'], ans: 1, exp: 'Plasmolysis occurs as water exits down the concentration gradient.' },
        { id: 'c9s5_m2', q: 'Which organelles have their OWN DNA and ribosomes?', opts: ['Golgi and Lysosome', 'Mitochondria and Plastids', 'Vacuoles and ER', 'Centrioles only'], ans: 1, exp: 'Both mitochondria and plastids can synthesize some of their own proteins.' },
        { id: 'c9s5_m3', q: 'Why does a plant cell NOT burst when placed in pure hypotonic water, unlike an RBC?', opts: ['Plants lack cytoplasm', 'Rigid cellulose cell wall exerts equal opposite wall pressure', 'Plant membrane is plastic', 'Vacuole pumps water out'], ans: 1, exp: 'The sturdy cell wall prevents bursting when the cell becomes turgid.' }
      ],
      hard: [
        { id: 'c9s5_h1', q: 'Distinguish between Rough ER (RER) and Smooth ER (SER).', opts: ['RER has ribosomes making proteins; SER lacks ribosomes and synthesizes lipids/detoxifies poisons', 'SER makes DNA', 'RER digests bacteria', 'Both are identical'], ans: 0, exp: 'RER bears ribosomes for protein synthesis; SER helps manufacture fats/lipids and membrane biogenesis.' },
        { id: 'c9s5_h2', q: 'Which cell division produces gametes with HALF the chromosome number (haploid)?', opts: ['Mitosis', 'Meiosis', 'Binary fission', 'Amitosis'], ans: 1, exp: 'Meiosis reduces chromosome count by half across two consecutive divisions.' },
        { id: 'c9s5_h3', q: 'How does a prokaryotic cell differ from a eukaryotic cell?', opts: ['Prokaryotes lack a nuclear membrane and membrane-bound organelles', 'Eukaryotes lack DNA', 'Prokaryotes are multicellular only', 'Prokaryotes have mitochondria'], ans: 0, exp: 'Prokaryotes have a poorly defined nuclear region (nucleoid) without a nuclear membrane.' }
      ]
    },
    {
      id: 'c9s_ch6',
      name: '6. Tissues',
      easy: [
        { id: 'c9s6_e1', q: 'Which meristematic tissue is located at the growing tips of stems and roots?', opts: ['Lateral meristem', 'Apical meristem', 'Intercalary meristem', 'Parenchyma'], ans: 1, exp: 'Apical meristem increases the length of roots and stems.' },
        { id: 'c9s6_e2', q: 'Which simple permanent tissue makes coconut husk tough and stiff?', opts: ['Parenchyma', 'Collenchyma', 'Sclerenchyma', 'Aerenchyma'], ans: 2, exp: 'Sclerenchyma cells are dead, narrow, and thickened with lignin.' },
        { id: 'c9s6_e3', q: 'Blood is an example of which animal tissue?', opts: ['Epithelial', 'Muscular', 'Connective tissue', 'Nervous'], ans: 2, exp: 'Blood is a fluid connective tissue with a plasma matrix.' }
      ],
      medium: [
        { id: 'c9s6_m1', q: 'Which tissue gives flexibility to young stems and leaf stalks so they bend without breaking?', opts: ['Sclerenchyma', 'Collenchyma', 'Xylem', 'Cork'], ans: 1, exp: 'Collenchyma has corners thickened with pectin/cellulose, providing mechanical support + flexibility.' },
        { id: 'c9s6_m2', q: 'Differentiate between Tendon and Ligament.', opts: ['Tendon joins muscle to bone; Ligament joins bone to bone', 'Ligament joins muscle to bone', 'Both join skin to nerve', 'Tendon is liquid'], ans: 0, exp: 'Tendons connect muscles to bones (fibrous, limited flexibility); ligaments connect bones to bones (elastic).' },
        { id: 'c9s6_m3', q: 'Which muscle tissue is cylindrical, branched, uninucleate, and involuntary?', opts: ['Skeletal muscle', 'Smooth muscle', 'Cardiac muscle', 'Tendon'], ans: 2, exp: 'Cardiac muscles rhythmically contract and relax throughout life without fatigue.' }
      ],
      hard: [
        { id: 'c9s6_h1', q: 'Which chemical substance in cork cell walls makes them impervious to gases and water?', opts: ['Lignin', 'Suberin', 'Chitin', 'Pectin'], ans: 1, exp: 'Suberin coats cork cells, sealing out water and air.' },
        { id: 'c9s6_h2', q: 'In phloem, which living cells have perforated walls to transport food?', opts: ['Tracheids', 'Sieve tubes', 'Vessels', 'Phloem fibres'], ans: 1, exp: 'Sieve tubes (tubular cells with perforated sieve plates) transport sugars with companion cells.' },
        { id: 'c9s6_h3', q: 'Why do desert plants have a thick waxy coating on their epidermis?', opts: ['To attract insects', 'Cutin waxy coating prevents excess water loss by transpiration', 'To conduct current', 'To store nitrogen'], ans: 1, exp: 'Cuticle made of waterproof cutin minimizes moisture loss and fungal entry.' }
      ]
    },
    {
      id: 'c9s_ch7',
      name: '7. Motion',
      easy: [
        { id: 'c9s7_e1', q: 'What is the SI unit of acceleration?', opts: ['m/s', 'm/s^2', 'km/h', 'm·s'], ans: 1, exp: 'Rate of change of velocity = (m/s)/s = m/s^2.' },
        { id: 'c9s7_e2', q: 'If an athlete completes one full circle of radius r and returns to start, displacement is:', opts: ['2πr', 'πr^2', '0', '2r'], ans: 2, exp: 'Initial and final positions coincide, so net displacement = 0.' },
        { id: 'c9s7_e3', q: 'The area under a velocity-time graph gives:', opts: ['Acceleration', 'Distance / Displacement', 'Force', 'Mass'], ans: 1, exp: 'Area under v-t curve = v × t = displacement.' }
      ],
      medium: [
        { id: 'c9s7_m1', q: 'A car accelerates uniformly from 18 km/h to 36 km/h in 5 s. Find its acceleration.', opts: ['1 m/s^2', '2 m/s^2', '3.6 m/s^2', '0.5 m/s^2'], ans: 0, exp: 'u = 5 m/s, v = 10 m/s. a = (10 - 5)/5 = 1 m/s^2.' },
        { id: 'c9s7_m2', q: 'A train starts from rest and attains a velocity of 40 m/s in 10 s with uniform acceleration. Find its acceleration.', opts: ['4 m/s^2', '2 m/s^2', '400 m/s^2', '0.25 m/s^2'], ans: 0, exp: 'a = (40 - 0)/10 = 4 m/s^2.' },
        { id: 'c9s7_m3', q: 'Why is uniform circular motion called accelerated motion even at constant speed?', opts: ['Mass increases', 'Direction of velocity continuously changes at every point', 'Radius grows', 'Gravity turns off'], ans: 1, exp: 'Velocity is a vector; continuous change in direction causes centripetal acceleration.' }
      ],
      hard: [
        { id: 'c9s7_h1', q: 'Abdul drives to school at 20 km/h and returns along the same route at 30 km/h. Average speed?', opts: ['25 km/h', '24 km/h', '26 km/h', '22 km/h'], ans: 1, exp: 'For equal distances, v_avg = 2v1v2/(v1+v2) = (2×20×30)/(20+30) = 1200/50 = 24 km/h.' },
        { id: 'c9s7_h2', q: 'A ball is gently dropped from height 20 m with g = 10 m/s^2. Velocity on hitting ground?', opts: ['10 m/s', '20 m/s', '40 m/s', '200 m/s'], ans: 1, exp: 'v^2 = u^2 + 2as = 0 + 2(10)(20) = 400 -> v = 20 m/s.' },
        { id: 'c9s7_h3', q: 'A scooter moving at 10 m/s is brought to rest by brakes producing -0.5 m/s^2 deceleration. Distance before stopping?', opts: ['50 m', '100 m', '200 m', '20 m'], ans: 1, exp: '0 = 10^2 + 2(-0.5)s -> s = 100 / 1 = 100 m.' }
      ]
    },
    {
      id: 'c9s_ch8',
      name: '8. Force and Laws of Motion',
      easy: [
        { id: 'c9s8_e1', q: 'Inertia of an object depends directly on its:', opts: ['Velocity', 'Mass', 'Volume', 'Colour'], ans: 1, exp: 'Mass is the quantitative measure of inertia.' },
        { id: 'c9s8_e2', q: 'What is the SI unit of momentum (p = mv)?', opts: ['kg·m/s^2', 'kg·m/s', 'N/m', 'Joule'], ans: 1, exp: 'Momentum = mass × velocity -> kg·m/s.' },
        { id: 'c9s8_e3', q: 'Action and reaction forces in Newton’s Third Law always act on:', opts: ['The same object', 'Two different objects', 'Only moving objects', 'Zero mass objects'], ans: 1, exp: 'Action and reaction are equal and opposite, acting on two distinct interacting bodies.' }
      ],
      medium: [
        { id: 'c9s8_m1', q: 'Calculate force needed to accelerate a 4 kg mass at 3 m/s^2.', opts: ['7 N', '12 N', '1.33 N', '24 N'], ans: 1, exp: 'F = m × a = 4 × 3 = 12 N.' },
        { id: 'c9s8_m2', q: 'Why does a cricketer pull his hands backward while catching a fast ball?', opts: ['To look cool', 'To increase catch time, reducing rate of change of momentum and impact force', 'To increase force', 'To stop gravity'], ans: 1, exp: 'F = Δp / Δt. Increasing time Δt reduces impact force on palms.' },
        { id: 'c9s8_m3', q: 'When a bus starts suddenly, standing passengers fall backward due to:', opts: ['Inertia of motion', 'Inertia of rest', 'Friction', 'Centrifugal pull'], ans: 1, exp: 'Feet move with the bus floor while the upper body tends to remain at rest.' }
      ],
      hard: [
        { id: 'c9s8_h1', q: 'A bullet of mass 20 g (0.02 kg) is fired at 150 m/s from a 2 kg pistol. Recoil velocity of pistol?', opts: ['1.5 m/s opposite', '3 m/s opposite', '0.5 m/s', '15 m/s'], ans: 0, exp: 'By conservation of momentum: 0.02×150 + 2×v = 0 -> v = -3/2 = -1.5 m/s.' },
        { id: 'c9s8_h2', q: 'A force of 5 N gives mass m1 acceleration 10 m/s^2 and mass m2 acceleration 20 m/s^2. Acceleration if tied together?', opts: ['6.67 m/s^2', '15 m/s^2', '30 m/s^2', '5 m/s^2'], ans: 0, exp: 'm1 = 0.5 kg, m2 = 0.25 kg. Total M = 0.75 kg. a = 5 / 0.75 = 6.67 m/s^2.' },
        { id: 'c9s8_h3', q: 'A motorcar of mass 1200 kg changes velocity from 90 km/h to 18 km/h in 4 s. Magnitude of unbalanced force?', opts: ['6000 N', '4500 N', '3000 N', '1200 N'], ans: 0, exp: 'u = 25 m/s, v = 5 m/s. a = (5-25)/4 = -5 m/s^2. |F| = 1200 × 5 = 6000 N.' }
      ]
    },
    {
      id: 'c9s_ch9',
      name: '9. Gravitation',
      easy: [
        { id: 'c9s9_e1', q: 'Value of universal gravitational constant G is:', opts: ['9.8 m/s^2', '6.67 × 10^(-11) N·m^2/kg^2', '6.4 × 10^6 m', '1.6 m/s^2'], ans: 1, exp: 'G = 6.673 × 10^(-11) N·m^2/kg^2 everywhere in the universe.' },
        { id: 'c9s9_e2', q: 'What is the SI unit of weight?', opts: ['Kilogram', 'Newton', 'Pascal', 'Joule'], ans: 1, exp: 'Weight is gravitational force W = mg, measured in Newtons (N).' },
        { id: 'c9s9_e3', q: 'Why does an iron nail sink while a cork floats in water?', opts: ['Iron has higher density than water; cork has lower density', 'Water pulls iron chemically', 'Cork has zero mass', 'Gravity skips cork'], ans: 0, exp: 'Objects denser than liquid sink; less dense objects float due to buoyant upthrust.' }
      ],
      medium: [
        { id: 'c9s9_m1', q: 'An object weighs 60 N on Earth. What is its weight on the Moon?', opts: ['60 N', '10 N', '360 N', '6 N'], ans: 1, exp: 'g_moon ≈ 1/6 g_earth, so weight on Moon = 60 / 6 = 10 N (while mass stays unchanged).' },
        { id: 'c9s9_m2', q: 'If distance between two masses is doubled, gravitational force between them becomes:', opts: ['Half', 'One-fourth', 'Double', 'Four times'], ans: 1, exp: 'F ∝ 1/d^2 -> doubling d reduces force to 1/4.' },
        { id: 'c9s9_m3', q: 'A stone is thrown vertically upward with 19.6 m/s (g = 9.8 m/s^2). Maximum height reached?', opts: ['9.8 m', '19.6 m', '39.2 m', '4.9 m'], ans: 1, exp: 'h = u^2 / (2g) = (19.6 × 19.6) / 19.6 = 19.6 m.' }
      ],
      hard: [
        { id: 'c9s9_h1', q: 'Relative density of silver is 10.8 and water density is 10^3 kg/m^3. Density of silver in SI units?', opts: ['10.8 kg/m^3', '10,800 kg/m^3', '108 kg/m^3', '1.08 kg/m^3'], ans: 1, exp: 'Density = Relative density × Water density = 10.8 × 1000 = 10,800 kg/m^3.' },
        { id: 'c9s9_h2', q: 'Why is weight of an object slightly greater at the Poles than at the Equator?', opts: ['Earth is flattened at poles so polar radius R is smaller, making g = GM/R^2 larger', 'Air is thicker at equator', 'Moon pulls poles', 'Mass grows in cold'], ans: 0, exp: 'Since g = GM/R^2 and R_pole < R_equator, g is higher at poles.' },
        { id: 'c9s9_h3', q: 'Volume of a 500 g sealed packet is 350 cm^3. Will it float or sink in water (density 1 g/cm^3)?', opts: ['Float', 'Sink, because density is 1.43 g/cm^3 > 1', 'Stay suspended mid-water', 'Dissolve'], ans: 1, exp: 'Density = 500/350 ≈ 1.43 g/cm^3 > 1 g/cm^3, so it sinks.' }
      ]
    },
    {
      id: 'c9s_ch10',
      name: '10. Work and Energy',
      easy: [
        { id: 'c9s10_e1', q: 'SI unit of work and energy is:', opts: ['Watt', 'Joule', 'Newton', 'Pascal'], ans: 1, exp: '1 Joule = 1 Newton × 1 metre.' },
        { id: 'c9s10_e2', q: 'Formula for Kinetic Energy of mass m moving at speed v is:', opts: ['mv', '1/2 mv^2', 'mgh', 'mv^2'], ans: 1, exp: 'KE = 1/2 mv^2.' },
        { id: 'c9s10_e3', q: 'What is 1 kilowatt-hour (1 kWh) in Joules?', opts: ['3.6 × 10^5 J', '3.6 × 10^6 J', '1000 J', '3600 J'], ans: 1, exp: '1 kWh = 1000 W × 3600 s = 3.6 × 10^6 J.' }
      ],
      medium: [
        { id: 'c9s10_m1', q: 'A porter holds a 20 kg suitcase stationary on his head for 30 minutes. Work done against gravity?', opts: ['600 J', '0 J', '196 J', '6000 J'], ans: 1, exp: 'Displacement is zero (or horizontal perpendicular to gravity), so W = 0 J.' },
        { id: 'c9s10_m2', q: 'If velocity of an object is tripled, its kinetic energy becomes:', opts: ['3 times', '6 times', '9 times', '1/9 times'], ans: 2, exp: 'KE ∝ v^2 -> (3v)^2 = 9v^2 -> 9 times.' },
        { id: 'c9s10_m3', q: 'Find Potential Energy of a 10 kg body raised to height 6 m (g = 9.8 m/s^2).', opts: ['588 J', '60 J', '58.8 J', '600 J'], ans: 0, exp: 'PE = mgh = 10 × 9.8 × 6 = 588 J.' }
      ],
      hard: [
        { id: 'c9s10_h1', q: 'Calculate work required to stop a 1500 kg car moving at 60 km/h (50/3 m/s).', opts: ['2.08 × 10^5 J', '2.7 × 10^6 J', '1.5 × 10^5 J', '4.16 × 10^5 J'], ans: 0, exp: 'ΔKE = 1/2 × 1500 × (50/3)^2 = 750 × 2500/9 ≈ 208,333 J = 2.08 × 10^5 J.' },
        { id: 'c9s10_h2', q: 'An electric bulb of 60 W is used for 6 hours per day. Units (kWh) consumed in 1 day?', opts: ['3.6 units', '0.36 units', '36 units', '0.06 units'], ans: 1, exp: 'E = 0.06 kW × 6 h = 0.36 kWh = 0.36 units.' },
        { id: 'c9s10_h3', q: 'A girl of mass 40 kg climbs a rope 8 m high in 20 s (g = 10 m/s^2). Power developed?', opts: ['160 W', '320 W', '80 W', '640 W'], ans: 0, exp: 'W = mgh = 40×10×8 = 3200 J. P = 3200 / 20 = 160 W.' }
      ]
    },
    {
      id: 'c9s_ch11',
      name: '11. Sound',
      easy: [
        { id: 'c9s11_e1', q: 'Sound waves in air are:', opts: ['Transverse waves', 'Longitudinal mechanical waves', 'Electromagnetic waves', 'Light waves'], ans: 1, exp: 'Air particles vibrate parallel to wave propagation (compressions and rarefactions).' },
        { id: 'c9s11_e2', q: 'Relation between wave speed v, frequency ν, and wavelength λ is:', opts: ['v = ν / λ', 'v = λ ν', 'λ = v ν', 'v = ν + λ'], ans: 1, exp: 'Wave speed v = wavelength λ × frequency ν.' },
        { id: 'c9s11_e3', q: 'What are sound waves with frequency ABOVE 20,000 Hz called?', opts: ['Infrasonic', 'Ultrasonic (Ultrasound)', 'Audible', 'Subsonic'], ans: 1, exp: 'Frequencies > 20 kHz are ultrasound (used by bats, dolphins, and SONAR).' }
      ],
      medium: [
        { id: 'c9s11_m1', q: 'Minimum distance from a reflecting wall to hear a clear echo at 22°C (speed = 344 m/s, persistence 0.1 s)?', opts: ['34.4 m', '17.2 m', '8.6 m', '10 m'], ans: 1, exp: '2d = 344 × 0.1 = 34.4 m -> d = 17.2 m.' },
        { id: 'c9s11_m2', q: 'Calculate wavelength of a 220 Hz sound wave moving at 440 m/s.', opts: ['0.5 m', '2 m', '220 m', '96,800 m'], ans: 1, exp: 'λ = v / ν = 440 / 220 = 2 m.' },
        { id: 'c9s11_m3', q: 'Persistence of sound in a large hall due to repeated reflections is called:', opts: ['Echo', 'Reverberation', 'Refraction', 'Resonance'], ans: 1, exp: 'Excessive reverberation blurs speech, so auditorium walls use sound-absorbing panels.' }
      ],
      hard: [
        { id: 'c9s11_h1', q: 'A SONAR pulse on a ship returns from seabed after 3.42 s (speed in seawater = 1531 m/s). Sea depth?', opts: ['2618 m', '5236 m', '1309 m', '3062 m'], ans: 0, exp: 'd = (v × t)/2 = (1531 × 3.42)/2 ≈ 2618 m.' },
        { id: 'c9s11_h2', q: 'A stone is dropped into a well 44.1 m deep (g = 9.8 m/s^2, speed of sound = 340 m/s). Splash heard after?', opts: ['3.00 s', '3.13 s', '2.50 s', '4.13 s'], ans: 1, exp: 'Fall time t1 = √(2h/g) = √(88.2/9.8) = √9 = 3 s. Sound time t2 = 44.1/340 ≈ 0.13 s. Total = 3.13 s.' },
        { id: 'c9s11_h3', q: 'Why does sound travel faster in steel (~5960 m/s) than in air (~344 m/s)?', opts: ['Steel is heavier', 'Steel is much more elastic/rigid with tightly packed atoms transmitting vibrations rapidly', 'Air has high temperature', 'Steel is magnetic'], ans: 1, exp: 'Higher stiffness (elasticity) in solids speeds up mechanical wave propagation.' }
      ]
    },
    {
      id: 'c9s_ch12',
      name: '12. Improvement in Food Resources',
      easy: [
        { id: 'c9s12_e1', q: 'Which nutrient do pulses (gram, pea, lentil) mainly provide?', opts: ['Fats', 'Proteins', 'Carbohydrates', 'Vitamin C'], ans: 1, exp: 'Pulses are rich sources of dietary proteins.' },
        { id: 'c9s12_e2', q: 'Growing two or more crops simultaneously in definite row patterns on the same field is:', opts: ['Mixed cropping', 'Inter-cropping', 'Crop rotation', 'Monoculture'], ans: 1, exp: 'Inter-cropping alternates rows (e.g., soybean + maize) to maximize nutrient use and block pests.' },
        { id: 'c9s12_e3', q: 'Rearing of honeybees for honey and wax is called:', opts: ['Pisciculture', 'Apiculture', 'Sericulture', 'Horticulture'], ans: 1, exp: 'Apiculture = beekeeping; Pisciculture = fish farming.' }
      ],
      medium: [
        { id: 'c9s12_m1', q: 'How many macronutrients do plants require from soil, air, and water (total 16 essential, 13 from soil)?', opts: ['6 soil macronutrients (N, P, K, Ca, Mg, S)', '16 macronutrients', '2 macronutrients', '13 micronutrients'], ans: 0, exp: 'Soil supplies 6 macronutrients (N, P, K, Ca, Mg, S) and 7 micronutrients.' },
        { id: 'c9s12_m2', q: 'Why is the Italian bee (Apis mellifera) widely used in commercial honey production?', opts: ['Stings more', 'High honey collection, gentle nature, stays in hive longer, breeds well', 'Needs no flowers', 'Makes black honey'], ans: 1, exp: 'Italian bees yield more honey and sting less.' },
        { id: 'c9s12_m3', q: 'Why does Composite Fish Culture combine Catla, Rohu, and Mrigal in one pond?', opts: ['They look similar', 'They feed at different depth zones (surface, middle, bottom) without competing', 'They eat each other', 'To shrink pond'], ans: 1, exp: 'Catla (surface), Rohu (middle), and Mrigal/Common Carp (bottom) use all pond food efficiently.' }
      ],
      hard: [
        { id: 'c9s12_h1', q: 'Why is organic manure preferred over excessive synthetic fertilisers in long-term farming?', opts: ['Manure kills all bacteria', 'Manure enriches soil humus, improves water-holding in sandy soil and drainage in clay without harming microbes', 'Fertilisers have no NPK', 'Manure works instantly in 1 hour'], ans: 1, exp: 'Manure builds soil structure and microbial health; excess fertilisers cause waterlogging/eutrophication.' },
        { id: 'c9s12_h2', q: 'In poultry farming, distinguish Broilers from Layers.', opts: ['Broilers are raised for meat (high protein/fat feed); Layers are raised for eggs', 'Layers are for meat', 'Both are fish', 'Broilers lay 2 eggs daily'], ans: 0, exp: 'Broilers grow rapidly for meat; layers are maintained for egg production.' },
        { id: 'c9s12_h3', q: 'How does Xanthium (gokhroo) or Parthenium harm crop yields?', opts: ['They add nitrogen', 'They are weeds competing with crops for nutrients, sunlight, water, and space', 'They pollinate wheat', 'They kill pests'], ans: 1, exp: 'Unwanted weeds steal soil nutrients and light, lowering harvest yield.' }
      ]
    }
  ]
};

window.RANKERS_QUIZ_DATA['10'] = {
  maths: [
    {
      id: 'c10m_ch1',
      name: '1. Real Numbers',
      easy: [
        { id: 'c10m1_e1', q: 'By Fundamental Theorem of Arithmetic, every composite number can be factorised as a product of:', opts: ['Even numbers', 'Primes uniquely (apart from order)', 'Odd numbers', 'Decimals'], ans: 1, exp: 'Prime factorisation of a composite number is unique up to the order of prime factors.' },
        { id: 'c10m1_e2', q: 'Find the HCF of 26 and 91.', opts: ['7', '13', '26', '182'], ans: 1, exp: '26 = 2 × 13, 91 = 7 × 13 -> HCF = 13.' },
        { id: 'c10m1_e3', q: 'If HCF(a, b) = 9 and a × b = 2700, find LCM(a, b).', opts: ['300', '270', '900', '243'], ans: 0, exp: 'HCF × LCM = a × b -> LCM = 2700 / 9 = 300.' }
      ],
      medium: [
        { id: 'c10m1_m1', q: 'For any positive integer n, 6^n NEVER ends with digit 0 because:', opts: ['6^n is always odd', 'Prime factorisation 2^n × 3^n lacks prime factor 5', '6 is composite', 'It ends in 5'], ans: 1, exp: 'Ending in 0 requires both 2 and 5 as prime factors; 6 = 2 × 3 has no 5.' },
        { id: 'c10m1_m2', q: 'If two positive integers p and q are written as p = a^3b^2 and q = ab^3 (a, b prime), find HCF(p, q).', opts: ['ab', 'ab^2', 'a^3b^3', 'a^2b^2'], ans: 1, exp: 'HCF takes the smallest powers of common primes: a^1 × b^2 = ab^2.' },
        { id: 'c10m1_m3', q: 'Why is (7 × 11 × 13 + 13) a composite number?', opts: ['It is even', '13 × (77 + 1) = 13 × 78 has factors other than 1 and itself', 'It ends in 3', 'It is negative'], ans: 1, exp: 'Factoring out 13 gives 13 × 78, clearly composite.' }
      ],
      hard: [
        { id: 'c10m1_h1', q: 'Sonia takes 18 min and Ravi takes 12 min to drive one round of a circular field. Starting together, when do they meet again at start?', opts: ['6 min', '36 min', '72 min', '24 min'], ans: 1, exp: 'LCM(18, 12) = 36 minutes.' },
        { id: 'c10m1_h2', q: 'Largest number that divides 70 and 125 leaving remainders 5 and 8 respectively?', opts: ['13', '65', '875', '17'], ans: 0, exp: 'HCF(70 - 5, 125 - 8) = HCF(65, 117) = 13.' },
        { id: 'c10m1_h3', q: 'Product of a non-zero rational number and an irrational number is ALWAYS:', opts: ['Rational', 'Irrational', 'Integer', 'Whole number'], ans: 1, exp: 'Non-zero rational × irrational is always irrational.' }
      ]
    },
    {
      id: 'c10m_ch2',
      name: '2. Polynomials',
      easy: [
        { id: 'c10m2_e1', q: 'Maximum number of zeroes a quadratic polynomial can have is:', opts: ['1', '2', '3', 'Infinite'], ans: 1, exp: 'A degree-2 polynomial has at most 2 zeroes.' },
        { id: 'c10m2_e2', q: 'For ax^2 + bx + c, sum of zeroes α + β equals:', opts: ['c/a', '-b/a', 'b/a', '-c/a'], ans: 1, exp: 'α + β = -b/a and αβ = c/a.' },
        { id: 'c10m2_e3', q: 'Find the zeroes of x^2 - 3.', opts: ['±3', '±√3', '3 only', '0 and 3'], ans: 1, exp: 'x^2 = 3 -> x = +√3 and -√3.' }
      ],
      medium: [
        { id: 'c10m2_m1', q: 'Find a quadratic polynomial whose sum of zeroes is 1/4 and product is -1.', opts: ['4x^2 - x - 4', '4x^2 + x - 4', 'x^2 - 4x + 1', '4x^2 - x + 4'], ans: 0, exp: 'k[x^2 - (1/4)x - 1] -> taking k = 4 gives 4x^2 - x - 4.' },
        { id: 'c10m2_m2', q: 'If one zero of 2x^2 + 3x + k is reciprocal of the other, find k.', opts: ['1', '2', '3', '-2'], ans: 1, exp: 'Product α × (1/α) = 1 = c/a = k/2 -> k = 2.' },
        { id: 'c10m2_m3', q: 'If the graph of y = p(x) touches the x-axis at 2 points and crosses at 1 point, how many zeroes?', opts: ['1', '2', '3', '4'], ans: 2, exp: 'Each distinct x-intercept gives a real zero: 2 + 1 = 3 zeroes.' }
      ],
      hard: [
        { id: 'c10m2_h1', q: 'If α and β are zeroes of x^2 - 5x + 6, find α^2 + β^2.', opts: ['13', '25', '19', '11'], ans: 0, exp: 'α+β = 5, αβ = 6. α^2 + β^2 = (α+β)^2 - 2αβ = 25 - 12 = 13.' },
        { id: 'c10m2_h2', q: 'If zeroes of x^2 + (a+1)x + b are 2 and -3, find a and b.', opts: ['a = 0, b = -6', 'a = 2, b = -6', 'a = -1, b = 6', 'a = 5, b = -1'], ans: 0, exp: 'Sum: 2 + (-3) = -1 = -(a+1) -> a = 0. Product: 2(-3) = -6 = b.' },
        { id: 'c10m2_h3', q: 'For x^2 - p(x+1) - c = 0 with zeroes α, β, find (α+1)(β+1).', opts: ['1 - c', '1 + c', 'c', '-c'], ans: 0, exp: 'x^2 - px - (p+c) -> α+β = p, αβ = -(p+c). (α+1)(β+1) = αβ + α + β + 1 = -p - c + p + 1 = 1 - c.' }
      ]
    },
    {
      id: 'c10m_ch3',
      name: '3. Pair of Linear Equations in Two Variables',
      easy: [
        { id: 'c10m3_e1', q: 'Two lines representing a pair of equations intersect at one point. The system has:', opts: ['No solution', 'Unique solution (consistent)', 'Infinitely many solutions', 'Zero lines'], ans: 1, exp: 'Intersecting lines (a1/a2 ≠ b1/b2) have exactly one unique solution.' },
        { id: 'c10m3_e2', q: 'Condition for two lines a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0 to be PARALLEL (no solution):', opts: ['a1/a2 ≠ b1/b2', 'a1/a2 = b1/b2 ≠ c1/c2', 'a1/a2 = b1/b2 = c1/c2', 'a1 + a2 = 0'], ans: 1, exp: 'Equal slopes with different intercepts give parallel lines.' },
        { id: 'c10m3_e3', q: 'Solve: x + y = 14 and x - y = 4.', opts: ['x=9, y=5', 'x=10, y=4', 'x=8, y=6', 'x=5, y=9'], ans: 0, exp: 'Adding gives 2x = 18 -> x = 9; y = 14 - 9 = 5.' }
      ],
      medium: [
        { id: 'c10m3_m1', q: 'For what value of k will kx + 3y - (k-3) = 0 and 12x + ky - k = 0 have infinitely many solutions?', opts: ['k = 6', 'k = -6', 'k = 4', 'k = 12'], ans: 0, exp: 'k/12 = 3/k = (k-3)/k -> k^2 = 36 -> k = ±6; checking (k-3)/k = 3/k gives k - 3 = 3 -> k = 6.' },
        { id: 'c10m3_m2', q: 'For what value of p does the pair 4x + py + 8 = 0 and 2x + 2y + 2 = 0 have a UNIQUE solution?', opts: ['p = 4', 'All values except p = 4', 'Only p = 2', 'p = 0 only'], ans: 1, exp: '4/2 ≠ p/2 -> p ≠ 4.' },
        { id: 'c10m3_m3', q: 'Five years hence, age of Jacob will be 3 times his son. Five years ago, Jacob was 7 times his son. Jacob’s present age?', opts: ['35 yrs', '40 yrs', '45 yrs', '30 yrs'], ans: 1, exp: 'J+5 = 3(S+5) and J-5 = 7(S-5) -> S = 10, J = 40 years.' }
      ],
      hard: [
        { id: 'c10m3_h1', q: 'A 2-digit number’s digits sum to 9. Also 9 times this number is twice the number obtained by reversing digits. Number?', opts: ['18', '27', '36', '81'], ans: 0, exp: 'x + y = 9 and 9(10x + y) = 2(10y + x) -> 88x = 11y -> y = 8x -> x = 1, y = 8 -> 18.' },
        { id: 'c10m3_h2', q: 'A fraction becomes 9/11 if 2 is added to both numerator and denominator, and 5/6 if 3 is added to both. Fraction?', opts: ['7/9', '5/7', '3/5', '7/11'], ans: 0, exp: '(7+2)/(9+2) = 9/11 and (7+3)/(9+3) = 10/12 = 5/6.' },
        { id: 'c10m3_h3', q: 'If 217x + 131y = 913 and 131x + 217y = 827, find x + y.', opts: ['5', '4', '6', '7'], ans: 0, exp: 'Adding both equations: 348(x + y) = 1740 -> x + y = 1740 / 348 = 5.' }
      ]
    },
    {
      id: 'c10m_ch4',
      name: '4. Quadratic Equations',
      easy: [
        { id: 'c10m4_e1', q: 'What is the discriminant D of ax^2 + bx + c = 0?', opts: ['b^2 + 4ac', 'b^2 - 4ac', '4ac - b^2', '-b/2a'], ans: 1, exp: 'Discriminant D = b^2 - 4ac determines the nature of roots.' },
        { id: 'c10m4_e2', q: 'If D = 0, the quadratic equation has:', opts: ['No real roots', 'Two equal real roots', 'Two distinct irrational roots', 'Imaginary roots'], ans: 1, exp: 'When b^2 - 4ac = 0, both roots equal -b/(2a).' },
        { id: 'c10m4_e3', q: 'Find the roots of x^2 - 5x + 6 = 0.', opts: ['2 and 3', '-2 and -3', '1 and 6', '-1 and 6'], ans: 0, exp: '(x - 2)(x - 3) = 0 -> x = 2, 3.' }
      ],
      medium: [
        { id: 'c10m4_m1', q: 'Find k if 2x^2 + kx + 3 = 0 has two equal real roots.', opts: ['±2√6', '±6', '±√6', '±4'], ans: 0, exp: 'D = k^2 - 4(2)(3) = 0 -> k^2 = 24 -> k = ±2√6.' },
        { id: 'c10m4_m2', q: 'Sum of two numbers is 27 and product is 182. Find the numbers.', opts: ['13 and 14', '12 and 15', '11 and 16', '9 and 18'], ans: 0, exp: 'x^2 - 27x + 182 = 0 -> (x - 13)(x - 14) = 0 -> 13 and 14.' },
        { id: 'c10m4_m3', q: 'Find the nature of roots of 2x^2 - 3x + 5 = 0.', opts: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'One real root'], ans: 2, exp: 'D = (-3)^2 - 4(2)(5) = 9 - 40 = -31 < 0 -> No real roots.' }
      ],
      hard: [
        { id: 'c10m4_h1', q: 'A train travels 360 km at uniform speed. If speed were 5 km/h more, it takes 1 hour less. Original speed?', opts: ['35 km/h', '40 km/h', '45 km/h', '50 km/h'], ans: 1, exp: '360/v - 360/(v+5) = 1 -> v^2 + 5v - 1800 = 0 -> (v+45)(v-40) = 0 -> v = 40 km/h.' },
        { id: 'c10m4_h2', q: 'Altitude of a right triangle is 7 cm less than its base. If hypotenuse is 13 cm, find base.', opts: ['5 cm', '12 cm', '10 cm', '8 cm'], ans: 1, exp: 'x^2 + (x - 7)^2 = 169 -> x^2 - 7x - 60 = 0 -> (x - 12)(x + 5) = 0 -> base = 12 cm.' },
        { id: 'c10m4_h3', q: 'Find roots of 1/x - 1/(x - 2) = 3 (x ≠ 0, 2).', opts: ['(3 ± √3)/3', '(2 ± √3)/3', '(3 ± √6)/3', '1 and 3'], ans: 0, exp: '-2 / [x(x-2)] = 3 -> 3x^2 - 6x + 2 = 0 -> x = (6 ± √12)/6 = (3 ± √3)/3.' }
      ]
    },
    {
      id: 'c10m_ch5',
      name: '5. Arithmetic Progressions',
      easy: [
        { id: 'c10m5_e1', q: 'What is the nth term formula a_n of an AP with first term a and common difference d?', opts: ['a + nd', 'a + (n - 1)d', 'a + (n + 1)d', 'n/2 (a + d)'], ans: 1, exp: 'a_n = a + (n - 1)d.' },
        { id: 'c10m5_e2', q: 'Find the common difference d of AP: 3, 1, -1, -3, ...', opts: ['2', '-2', '-3', '4'], ans: 1, exp: 'd = 1 - 3 = -2.' },
        { id: 'c10m5_e3', q: 'Find the 10th term of AP: 2, 7, 12, ...', opts: ['42', '47', '52', '45'], ans: 1, exp: 'a_10 = 2 + 9(5) = 47.' }
      ],
      medium: [
        { id: 'c10m5_m1', q: 'Which term of AP 21, 18, 15, ... is -81?', opts: ['33rd', '34th', '35th', '36th'], ans: 2, exp: '-81 = 21 + (n - 1)(-3) -> -102 = -3(n - 1) -> n - 1 = 34 -> n = 35th.' },
        { id: 'c10m5_m2', q: 'How many 2-digit numbers are divisible by 3?', opts: ['29', '30', '31', '33'], ans: 1, exp: '12, 15, ..., 99: 99 = 12 + (n-1)3 -> 87 = 3(n-1) -> n = 30.' },
        { id: 'c10m5_m3', q: 'Find the sum of first 20 positive integers (1 + 2 + ... + 20).', opts: ['200', '210', '220', '190'], ans: 1, exp: 'n(n+1)/2 = (20 × 21)/2 = 210.' }
      ],
      hard: [
        { id: 'c10m5_h1', q: 'Find the 11th term from the LAST term (towards first) of AP: 10, 7, 4, ..., -62.', opts: ['-32', '-29', '-35', '-28'], ans: 0, exp: 'Reverse AP has a = -62, d = +3. 11th term = -62 + 10(3) = -32.' },
        { id: 'c10m5_h2', q: 'Sum of first n terms of an AP is S_n = 4n - n^2. What is the 10th term a_10?', opts: ['-15', '-13', '-17', '15'], ans: 0, exp: 'a_10 = S_10 - S_9 = (40 - 100) - (36 - 81) = -60 - (-45) = -15.' },
        { id: 'c10m5_h3', q: 'The 17th term of an AP exceeds its 10th term by 7. Find the common difference.', opts: ['1', '2', '7', '-1'], ans: 0, exp: '(a + 16d) - (a + 9d) = 7 -> 7d = 7 -> d = 1.' }
      ]
    },
    {
      id: 'c10m_ch6',
      name: '6. Triangles',
      easy: [
        { id: 'c10m6_e1', q: 'All circles and all squares are always:', opts: ['Congruent', 'Similar', 'Equal in area', 'Equilateral'], ans: 1, exp: 'All circles (and all squares) have the exact same shape regardless of size, hence similar.' },
        { id: 'c10m6_e2', q: 'According to Thales (BPT) theorem, a line parallel to one side of a triangle divides the other two sides:', opts: ['Equally', 'In the same ratio', 'At right angles', 'In 1:2 ratio always'], ans: 1, exp: 'Basic Proportionality Theorem: AD/DB = AE/EC.' },
        { id: 'c10m6_e3', q: 'Which is a valid similarity criterion for two triangles?', opts: ['AAA / AA', 'SSA', 'ASA only', 'All equal perimeters'], ans: 0, exp: 'AAA (or AA), SSS, and SAS are valid similarity criteria.' }
      ],
      medium: [
        { id: 'c10m6_m1', q: 'In △ABC, DE || BC with AD = 1.5 cm, DB = 3 cm, AE = 1 cm. Find EC.', opts: ['1.5 cm', '2 cm', '3 cm', '2.5 cm'], ans: 1, exp: '1.5/3 = 1/EC -> 1/2 = 1/EC -> EC = 2 cm.' },
        { id: 'c10m6_m2', q: 'If △ABC ~ △PQR with AB/PQ = 1/3 and perimeter of △ABC is 18 cm, find perimeter of △PQR.', opts: ['6 cm', '54 cm', '27 cm', '36 cm'], ans: 1, exp: 'Ratio of perimeters equals ratio of corresponding sides: 18 × 3 = 54 cm.' },
        { id: 'c10m6_m3', q: 'A vertical pole of length 6 m casts a 4 m shadow while a tower casts a 28 m shadow. Height of tower?', opts: ['36 m', '42 m', '48 m', '21 m'], ans: 1, exp: 'Similar triangles: h/28 = 6/4 -> h = 7 × 6 = 42 m.' }
      ],
      hard: [
        { id: 'c10m6_h1', q: 'Diagonals of trapezium ABCD (AB || DC) intersect at O. If AB = 2CD, find AO/OC.', opts: ['1 : 2', '2 : 1', '4 : 1', '1 : 4'], ans: 1, exp: '△AOB ~ △COD by AA similarity -> AO/OC = AB/CD = 2/1.' },
        { id: 'c10m6_h2', q: 'D is a point on BC of △ABC such that ∠ADC = ∠BAC. Which relation holds?', opts: ['CA^2 = CB × CD', 'AB^2 = BC × CD', 'AD^2 = BD × CD', 'CA = CB + CD'], ans: 0, exp: '△ABC ~ △DAC by AA similarity -> CA/CD = CB/CA -> CA^2 = CB × CD.' },
        { id: 'c10m6_h3', q: 'If △ABC ~ △DEF such that 2AB = DE and BC = 8 cm, find EF.', opts: ['4 cm', '16 cm', '12 cm', '8 cm'], ans: 1, exp: 'AB/DE = 1/2 = BC/EF -> EF = 2 × 8 = 16 cm.' }
      ]
    },
    {
      id: 'c10m_ch7',
      name: '7. Coordinate Geometry',
      easy: [
        { id: 'c10m7_e1', q: 'Find the distance of point P(6, 8) from the origin (0, 0).', opts: ['14', '10', '√14', '48'], ans: 1, exp: '√(6^2 + 8^2) = √(36 + 64) = √100 = 10 units.' },
        { id: 'c10m7_e2', q: 'Find the midpoint of the segment joining (2, 6) and (4, 8).', opts: ['(3, 7)', '(6, 14)', '(2, 2)', '(3, 14)'], ans: 0, exp: '((2+4)/2, (6+8)/2) = (3, 7).' },
        { id: 'c10m7_e3', q: 'Find the distance between (2, 3) and (4, 1).', opts: ['2√2', '4', '√2', '8'], ans: 0, exp: '√((4-2)^2 + (1-3)^2) = √(4 + 4) = √8 = 2√2.' }
      ],
      medium: [
        { id: 'c10m7_m1', q: 'Find y for which the distance between P(2, -3) and Q(10, y) is 10 units.', opts: ['3 or -9', '3 or 9', '-3 or 9', '5 or -5'], ans: 0, exp: '(10-2)^2 + (y+3)^2 = 100 -> 64 + (y+3)^2 = 100 -> y+3 = ±6 -> y = 3 or -9.' },
        { id: 'c10m7_m2', q: 'Find the point on the x-axis equidistant from (2, -5) and (-2, 9).', opts: ['(-7, 0)', '(7, 0)', '(0, -7)', '(-2, 0)'], ans: 0, exp: '(x-2)^2 + 25 = (x+2)^2 + 81 -> -4x + 29 = 4x + 85 -> -8x = 56 -> x = -7 -> (-7, 0).' },
        { id: 'c10m7_m3', q: 'In what ratio does the y-axis divide the line segment joining (5, -6) and (-1, -4)?', opts: ['5 : 1', '1 : 5', '3 : 2', '2 : 3'], ans: 0, exp: 'On y-axis x = 0: (-k + 5)/(k + 1) = 0 -> k = 5 -> ratio 5 : 1.' }
      ],
      hard: [
        { id: 'c10m7_h1', q: 'Find the coordinates of point dividing join of (-1, 7) and (4, -3) in ratio 2 : 3.', opts: ['(1, 3)', '(3, 1)', '(2, 3)', '(1, 4)'], ans: 0, exp: 'x = (2×4 + 3×(-1))/5 = 5/5 = 1; y = (2×(-3) + 3×7)/5 = 15/5 = 3 -> (1, 3).' },
        { id: 'c10m7_h2', q: 'If (1, 2), (4, y), (x, 6) and (3, 5) are vertices of a parallelogram taken in order, find x and y.', opts: ['x = 6, y = 3', 'x = 3, y = 6', 'x = 5, y = 4', 'x = 6, y = 4'], ans: 0, exp: 'Midpoints of diagonals coincide: (1+x)/2 = (4+3)/2 -> x=6; (2+6)/2 = (y+5)/2 -> y=3.' },
        { id: 'c10m7_h3', q: 'Find coordinates of point A where AB is diameter of circle with centre (2, -3) and B(1, 4).', opts: ['(3, -10)', '(-3, 10)', '(3, 10)', '(1.5, 0.5)'], ans: 0, exp: '(x+1)/2 = 2 -> x = 3; (y+4)/2 = -3 -> y = -10 -> (3, -10).' }
      ]
    },
    {
      id: 'c10m_ch8',
      name: '8. Introduction to Trigonometry',
      easy: [
        { id: 'c10m8_e1', q: 'In a right triangle, sin θ equals:', opts: ['Base / Hypotenuse', 'Perpendicular / Hypotenuse', 'Perpendicular / Base', 'Hypotenuse / Base'], ans: 1, exp: 'Pandit Badri Prasad / Har Har Bole -> Sin = P/H.' },
        { id: 'c10m8_e2', q: 'What is the value of tan 45° + cos 60°?', opts: ['1', '3/2', '2', '1/2'], ans: 1, exp: 'tan 45° = 1 and cos 60° = 1/2 -> 1 + 1/2 = 3/2.' },
        { id: 'c10m8_e3', q: 'What is the fundamental identity sin^2 θ + cos^2 θ equal to?', opts: ['0', '1', '-1', 'tan^2 θ'], ans: 1, exp: 'sin^2 θ + cos^2 θ = 1 for all θ.' }
      ],
      medium: [
        { id: 'c10m8_m1', q: 'If sin A = 3/4, calculate cos A.', opts: ['√7 / 4', '4 / 3', '5 / 4', '1 / 4'], ans: 0, exp: 'B = √(4^2 - 3^2) = √7 -> cos A = B/H = √7 / 4.' },
        { id: 'c10m8_m2', q: 'Evaluate: 9 sec^2 A - 9 tan^2 A', opts: ['1', '9', '8', '0'], ans: 1, exp: '9(sec^2 A - tan^2 A) = 9(1) = 9.' },
        { id: 'c10m8_m3', q: 'Evaluate: 2 tan^2 45° + cos^2 30° - sin^2 60°', opts: ['0', '1', '2', '3'], ans: 2, exp: '2(1)^2 + (√3/2)^2 - (√3/2)^2 = 2.' }
      ],
      hard: [
        { id: 'c10m8_h1', q: 'If tan(A + B) = √3 and tan(A - B) = 1/√3 (0° < A+B ≤ 90°), find A and B.', opts: ['A = 45°, B = 15°', 'A = 60°, B = 30°', 'A = 30°, B = 15°', 'A = 50°, B = 10°'], ans: 0, exp: 'A + B = 60° and A - B = 30° -> 2A = 90° -> A = 45°, B = 15°.' },
        { id: 'c10m8_h2', q: 'Simplify: (sec A + tan A)(1 - sin A)', opts: ['sec A', 'sin A', 'cos A', 'cosec A'], ans: 2, exp: '[(1 + sin A)/cos A] × (1 - sin A) = (1 - sin^2 A)/cos A = cos^2 A / cos A = cos A.' },
        { id: 'c10m8_h3', q: 'If sin θ + cos θ = √2, then what is tan θ + cot θ?', opts: ['1', '2', '√2', '4'], ans: 1, exp: 'Squaring gives 1 + 2sinθcosθ = 2 -> sinθcosθ = 1/2. tanθ + cotθ = 1/(sinθcosθ) = 2.' }
      ]
    },
    {
      id: 'c10m_ch9',
      name: '9. Some Applications of Trigonometry',
      easy: [
        { id: 'c10m9_e1', q: 'When you look UP at the top of a tower from the ground, the angle formed with horizontal is:', opts: ['Angle of depression', 'Angle of elevation', 'Right angle', 'Reflex angle'], ans: 1, exp: 'Looking upward above horizontal line of sight forms an angle of elevation.' },
        { id: 'c10m9_e2', q: 'A tower is 10√3 m high and you stand 10 m from its base. Angle of elevation of top?', opts: ['30°', '45°', '60°', '90°'], ans: 2, exp: 'tan θ = (10√3)/10 = √3 -> θ = 60°.' },
        { id: 'c10m9_e3', q: 'If shadow length of a pole equals the pole’s height, the Sun’s altitude is:', opts: ['30°', '45°', '60°', '90°'], ans: 1, exp: 'tan θ = h / h = 1 -> θ = 45°.' }
      ],
      medium: [
        { id: 'c10m9_m1', q: 'A kite flies at 60 m height with string inclined at 60° to ground (no slack). String length?', opts: ['40√3 m', '60√3 m', '120 m', '30√3 m'], ans: 0, exp: 'sin 60° = 60 / L -> √3/2 = 60/L -> L = 120/√3 = 40√3 m.' },
        { id: 'c10m9_m2', q: 'Angle of elevation of top of a tower from a point 30 m away from its foot is 30°. Height of tower?', opts: ['10√3 m', '30√3 m', '15 m', '15√3 m'], ans: 0, exp: 'h = 30 × tan 30° = 30 / √3 = 10√3 m.' },
        { id: 'c10m9_m3', q: 'From top of a 75 m lighthouse, angle of depression of a ship is 45°. Distance of ship from base?', opts: ['75√3 m', '75 m', '75/√3 m', '150 m'], ans: 1, exp: 'tan 45° = 75/d = 1 -> d = 75 m.' }
      ],
      hard: [
        { id: 'c10m9_h1', q: 'A tree breaks due to storm; top touches ground at 30° angle, 8 m from foot. Original total height of tree?', opts: ['8√3 m', '16√3 m', '24 m', '8(√3 + 1) m'], ans: 0, exp: 'Standing part = 8 tan 30° = 8/√3; broken part = 8 / cos 30° = 16/√3. Total = 24/√3 = 8√3 m.' },
        { id: 'c10m9_h2', q: 'From a 7 m high building, angle of elevation of top of cable tower is 60° and depression of foot is 45°. Tower height?', opts: ['7(√3 + 1) m', '7√3 m', '14 m', '7(√3 - 1) m'], ans: 0, exp: 'Horizontal dist = 7 cot 45° = 7 m. Upper part = 7 tan 60° = 7√3 m. Total = 7 + 7√3 = 7(√3 + 1) m.' },
        { id: 'c10m9_h3', q: 'A 1.5 m boy walks toward a 30 m building; elevation of top changes from 30° to 60°. Distance walked?', opts: ['19√3 m', '28.5 m', '15√3 m', '57/√3 m'], ans: 0, exp: 'Height above eyes = 28.5 m. Walk = 28.5(cot 30° - cot 60°) = 28.5(√3 - 1/√3) = 28.5 × (2/√3) = 19√3 m.' }
      ]
    },
    {
      id: 'c10m_ch10',
      name: '10. Circles',
      easy: [
        { id: 'c10m10_e1', q: 'How many tangents can a circle have in total?', opts: ['1', '2', '4', 'Infinitely many'], ans: 3, exp: 'A tangent can be drawn at every single point on the circle.' },
        { id: 'c10m10_e2', q: 'The angle between a tangent and the radius through the point of contact is always:', opts: ['45°', '60°', '90°', '180°'], ans: 2, exp: 'Theorem 10.1: Tangent is perpendicular to radius at point of contact.' },
        { id: 'c10m10_e3', q: 'How many tangents can be drawn from an external point to a circle?', opts: ['1', '2', '3', 'Infinitely many'], ans: 1, exp: 'Exactly 2 tangents of equal length can be drawn from an external point.' }
      ],
      medium: [
        { id: 'c10m10_m1', q: 'From point Q, tangent length to a circle is 24 cm and distance from centre is 25 cm. Radius of circle?', opts: ['7 cm', '12 cm', '15 cm', '1 cm'], ans: 0, exp: 'r = √(25^2 - 24^2) = √(625 - 576) = √49 = 7 cm.' },
        { id: 'c10m10_m2', q: 'If tangents PA and PB from P to circle with centre O are inclined at 80° to each other, find ∠POA.', opts: ['50°', '60°', '70°', '80°'], ans: 0, exp: '∠AOB = 180° - 80° = 100°. OP bisects ∠AOB -> ∠POA = 50°.' },
        { id: 'c10m10_m3', q: 'A quadrilateral ABCD circumscribes a circle. If AB=6 cm, BC=7 cm, CD=4 cm, find AD.', opts: ['3 cm', '4 cm', '5 cm', '2 cm'], ans: 0, exp: 'AB + CD = BC + AD -> 6 + 4 = 7 + AD -> AD = 3 cm.' }
      ],
      hard: [
        { id: 'c10m10_h1', q: 'Two concentric circles have radii 5 cm and 3 cm. Length of chord of larger circle touching smaller circle?', opts: ['4 cm', '8 cm', '6 cm', '10 cm'], ans: 1, exp: 'Half-chord = √(5^2 - 3^2) = 4 cm. Full chord = 2 × 4 = 8 cm.' },
        { id: 'c10m10_h2', q: 'If TP and TQ are two tangents to a circle with centre O so that ∠POQ = 110°, find ∠PTQ.', opts: ['60°', '70°', '80°', '90°'], ans: 1, exp: '∠OPT = ∠OQT = 90°, so ∠PTQ = 180° - 110° = 70°.' },
        { id: 'c10m10_h3', q: 'What kind of parallelogram circumscribes a circle?', opts: ['Any rectangle', 'A rhombus', 'Only a kite', 'Trapezium'], ans: 1, exp: 'AB + CD = BC + AD and AB=CD, BC=AD -> 2AB = 2BC -> all sides equal -> Rhombus.' }
      ]
    },
    {
      id: 'c10m_ch11',
      name: '11. Areas Related to Circles',
      easy: [
        { id: 'c10m11_e1', q: 'Area of a sector of angle θ in a circle of radius r is:', opts: ['(θ/180)πr^2', '(θ/360)πr^2', '(θ/360)2πr', 'πr^2/θ'], ans: 1, exp: 'Area of sector = (θ / 360°) × πr^2.' },
        { id: 'c10m11_e2', q: 'Length of an arc of sector angle θ is:', opts: ['(θ/360) × 2πr', '(θ/360) × πr^2', '(θ/180) × πr^2', '2πr'], ans: 0, exp: 'Arc length l = (θ / 360°) × 2πr.' },
        { id: 'c10m11_e3', q: 'Area of a quadrant (θ = 90°) of a circle of radius 14 cm (π = 22/7)?', opts: ['154 sq cm', '616 sq cm', '77 sq cm', '308 sq cm'], ans: 0, exp: '1/4 × (22/7) × 14 × 14 = 154 sq cm.' }
      ],
      medium: [
        { id: 'c10m11_m1', q: 'Find area of a sector of radius 6 cm if angle of sector is 60° (in terms of π).', opts: ['6π sq cm', '12π sq cm', '36π sq cm', '3π sq cm'], ans: 0, exp: '(60/360) × π × 36 = 6π sq cm.' },
        { id: 'c10m11_m2', q: 'Minute hand of a clock is 14 cm long. Area swept in 5 minutes (π = 22/7)?', opts: ['51.33 sq cm', '154 sq cm', '77 sq cm', '102.67 sq cm'], ans: 0, exp: '5 min = 30°. Area = (30/360) × (22/7) × 196 = 154/3 = 51.33 sq cm.' },
        { id: 'c10m11_m3', q: 'If perimeter and area of a circle are numerically equal, what is its radius?', opts: ['1 unit', '2 units', 'π units', '4 units'], ans: 1, exp: '2πr = πr^2 -> r = 2 units.' }
      ],
      hard: [
        { id: 'c10m11_h1', q: 'Chord of a circle of radius 10 cm subtends a right angle (90°) at centre. Area of minor segment (π = 3.14)?', opts: ['28.5 sq cm', '78.5 sq cm', '50 sq cm', '31.4 sq cm'], ans: 0, exp: 'Sector = 1/4 × 3.14 × 100 = 78.5; Triangle = 1/2 × 10 × 10 = 50. Segment = 78.5 - 50 = 28.5 sq cm.' },
        { id: 'c10m11_h2', q: 'An umbrella has 8 equally spaced ribs; assume flat circle of radius 45 cm. Area between two consecutive ribs (in π)?', opts: ['2025π / 8 sq cm', '45π sq cm', '405π / 4 sq cm', '2025π / 4 sq cm'], ans: 0, exp: '1/8 × π × 45^2 = 2025π / 8 sq cm.' },
        { id: 'c10m11_h3', q: 'Area of sector is 1/12 of area of circle. Central angle θ of the sector is:', opts: ['15°', '30°', '45°', '60°'], ans: 1, exp: '360° / 12 = 30°.' }
      ]
    },
    {
      id: 'c10m_ch12',
      name: '12. Surface Areas and Volumes',
      easy: [
        { id: 'c10m12_e1', q: 'When two cubes each of volume 64 cm^3 are joined end to end, what is the length of resulting cuboid?', opts: ['4 cm', '8 cm', '12 cm', '16 cm'], ans: 1, exp: 'Side of cube = ∛64 = 4 cm. Joined end-to-end length = 4 + 4 = 8 cm.' },
        { id: 'c10m12_e2', q: 'For the above resulting cuboid (8 × 4 × 4 cm), find its surface area.', opts: ['160 sq cm', '128 sq cm', '192 sq cm', '96 sq cm'], ans: 0, exp: '2(8×4 + 4×4 + 4×8) = 2(32 + 16 + 32) = 160 sq cm.' },
        { id: 'c10m12_e3', q: 'A solid toy is a cone mounted on a hemisphere of same radius. Total surface area formula:', opts: ['πrl + 2πr^2', 'πrl + 3πr^2', '2πrh + 2πr^2', '1/3 πr^2h + 2/3 πr^3'], ans: 0, exp: 'CSA of cone (πrl) + CSA of hemisphere (2πr^2) — common circular base is hidden inside.' }
      ],
      medium: [
        { id: 'c10m12_m1', q: 'A solid is a cone standing on a hemisphere, both radius 1 cm, cone height = radius = 1 cm. Total volume?', opts: ['π cu cm', '2π cu cm', '4/3 π cu cm', '2/3 π cu cm'], ans: 0, exp: 'V_cone + V_hemi = (1/3)π(1)^2(1) + (2/3)π(1)^3 = π/3 + 2π/3 = π cu cm.' },
        { id: 'c10m12_m2', q: 'A cubical block of side 7 cm is surmounted by a hemisphere. Greatest diameter the hemisphere can have?', opts: ['3.5 cm', '7 cm', '14 cm', '10.5 cm'], ans: 1, exp: 'The hemisphere can just fit within the 7 cm square face -> max diameter = 7 cm.' },
        { id: 'c10m12_m3', q: 'A cylinder and a cone have equal base radii and equal heights. Ratio of their volumes?', opts: ['1 : 3', '3 : 1', '2 : 1', '3 : 2'], ans: 1, exp: 'πr^2h : (1/3)πr^2h = 3 : 1.' }
      ],
      hard: [
        { id: 'c10m12_h1', q: 'A medicine capsule is a cylinder with two hemispheres stuck to each end. Total length 14 mm, diameter 5 mm. Surface area (π=22/7)?', opts: ['220 sq mm', '110 sq mm', '440 sq mm', '165 sq mm'], ans: 0, exp: 'r = 2.5 mm; cylinder length h = 14 - 5 = 9 mm. SA = 2πrh + 4πr^2 = 2πr(h + 2r) = 2×(22/7)×2.5×14 = 220 sq mm.' },
        { id: 'c10m12_h2', q: 'A hollow hemispherical vessel has radius 7 cm, surmounted by a hollow cylinder; total height 13 cm (π=22/7). Inner surface area?', opts: ['572 sq cm', '616 sq cm', '528 sq cm', '308 sq cm'], ans: 0, exp: 'Cyl h = 13 - 7 = 6 cm. Inner SA = 2πr(r + h) = 2×(22/7)×7×(7 + 6) = 44 × 13 = 572 sq cm.' },
        { id: 'c10m12_h3', q: 'From a solid cylinder of height 2.4 cm and diameter 1.4 cm, a conical cavity of same height and diameter is hollowed out. Total SA of remaining solid?', opts: ['17.6 sq cm (≈18 sq cm)', '15.4 sq cm', '22 sq cm', '12.2 sq cm'], ans: 0, exp: 'r = 0.7, h = 2.4 -> l = 2.5. SA = 2πrh + πr^2 + πrl = πr(2h + r + l) = 2.2 × (4.8 + 0.7 + 2.5) = 2.2 × 8 = 17.6 sq cm.' }
      ]
    },
    {
      id: 'c10m_ch13',
      name: '13. Statistics',
      easy: [
        { id: 'c10m13_e1', q: 'What is the empirical relationship between Mean, Median, and Mode?', opts: ['Mode = 3 Median - 2 Mean', '3 Mode = Median + 2 Mean', 'Mean = 3 Median - 2 Mode', 'Median = 3 Mode - 2 Mean'], ans: 0, exp: '3 Median = Mode + 2 Mean -> Mode = 3 Median - 2 Mean.' },
        { id: 'c10m13_e2', q: 'Which class is called the MODAL class of grouped data?', opts: ['Middle class', 'Class having maximum frequency', 'First class', 'Last class'], ans: 1, exp: 'Modal class is the interval with the highest frequency.' },
        { id: 'c10m13_e3', q: 'In Assumed Mean method, d_i stands for:', opts: ['x_i + a', 'x_i - a', 'f_i - a', '(x_i - a)/h'], ans: 1, exp: 'Deviation d_i = x_i - a, where a is the assumed mean.' }
      ],
      medium: [
        { id: 'c10m13_m1', q: 'If Mean = 26 and Median = 28, estimate Mode using the empirical formula.', opts: ['32', '30', '24', '34'], ans: 0, exp: 'Mode = 3(28) - 2(26) = 84 - 52 = 32.' },
        { id: 'c10m13_m2', q: 'While finding Median of grouped data with total N = 60, we look for cumulative frequency just greater than:', opts: ['60', '30', '15', '120'], ans: 1, exp: 'Median class has cf just greater than N/2 = 60/2 = 30.' },
        { id: 'c10m13_m3', q: 'For Step-Deviation method: x̅ = a + h × (Σf_i u_i / Σf_i). Here u_i equals:', opts: ['(x_i - a) / h', '(x_i + a) / h', 'x_i / h', 'f_i / h'], ans: 0, exp: 'u_i = (x_i - a) / h.' }
      ],
      hard: [
        { id: 'c10m13_h1', q: 'Mean of grouped data is 18. If Σf_i x_i = 700 + 20p and Σf_i = 40 + p, find p.', opts: ['5', '10', '15', '20'], ans: 1, exp: '18(40 + p) = 700 + 20p -> 720 + 18p = 700 + 20p -> 2p = 20 -> p = 10.' },
        { id: 'c10m13_h2', q: 'In Mode formula l + [(f1 - f0)/(2f1 - f0 - f2)] × h, what is f0?', opts: ['Frequency of modal class', 'Frequency of class preceding modal class', 'Frequency of class succeeding modal class', 'Total frequency'], ans: 1, exp: 'f1 = modal class freq, f0 = preceding class freq, f2 = succeeding class freq.' },
        { id: 'c10m13_h3', q: 'Find the sum of lower limit of median class and upper limit of modal class if median class is 20–30 and modal class is 30–40.', opts: ['50', '60', '70', '40'], ans: 1, exp: 'Lower limit of median class (20) + upper limit of modal class (40) = 60.' }
      ]
    },
    {
      id: 'c10m_ch14',
      name: '14. Probability',
      easy: [
        { id: 'c10m14_e1', q: 'Which of the following CANNOT be the probability of an event?', opts: ['2/3', '0.7', '15%', '-1.5'], ans: 3, exp: 'Probability always satisfies 0 ≤ P(E) ≤ 1; it can never be negative.' },
        { id: 'c10m14_e2', q: 'If P(E) = 0.05, what is the probability of "not E"?', opts: ['0.05', '0.95', '0.5', '1.05'], ans: 1, exp: 'P(not E) = 1 - P(E) = 1 - 0.05 = 0.95.' },
        { id: 'c10m14_e3', q: 'A die is thrown once. Probability of getting an even number?', opts: ['1/6', '1/3', '1/2', '2/3'], ans: 2, exp: 'Even outcomes {2, 4, 6} = 3 out of 6 -> 3/6 = 1/2.' }
      ],
      medium: [
        { id: 'c10m14_m1', q: 'A bag has 3 red and 5 black balls. Probability of drawing a red ball?', opts: ['3/5', '3/8', '5/8', '1/3'], ans: 1, exp: 'Total balls = 8. P(Red) = 3/8.' },
        { id: 'c10m14_m2', q: 'Two coins are tossed simultaneously. Probability of getting AT LEAST one head?', opts: ['1/4', '1/2', '3/4', '1'], ans: 2, exp: 'Outcomes: {HH, HT, TH, TT}. At least 1 head = 3 outcomes -> 3/4.' },
        { id: 'c10m14_m3', q: 'One card is drawn from a well-shuffled deck of 52 cards. Probability of getting a red face card?', opts: ['3/26', '6/26', '1/13', '3/52'], ans: 0, exp: 'Red face cards (J, Q, K of Hearts and Diamonds) = 6. 6/52 = 3/26.' }
      ],
      hard: [
        { id: 'c10m14_h1', q: 'Two dice are thrown together. Probability that the sum of two numbers is 8?', opts: ['5/36', '1/6', '1/9', '7/36'], ans: 0, exp: 'Pairs summing to 8: (2,6),(3,5),(4,4),(5,3),(6,2) -> 5 out of 36.' },
        { id: 'c10m14_h2', q: 'What is the probability that a non-leap year has 53 Sundays?', opts: ['1/7', '2/7', '53/365', '1/53'], ans: 0, exp: '365 days = 52 weeks + 1 extra day (can be any of 7 days) -> 1/7.' },
        { id: 'c10m14_h3', q: 'A box contains 90 discs numbered 1 to 90. Probability of drawing a 2-digit number?', opts: ['81/90 = 9/10', '80/90', '89/90', '1/9'], ans: 0, exp: '2-digit numbers from 10 to 90 = 81 numbers. 81/90 = 9/10.' }
      ]
    }
  ],
  science: [
    {
      id: 'c10s_ch1',
      name: '1. Chemical Reactions and Equations',
      easy: [
        { id: 'c10s1_e1', q: 'Why should a magnesium ribbon be cleaned with sandpaper before burning?', opts: ['To make it heavier', 'To remove the protective magnesium oxide layer on its surface', 'To coat it with carbon', 'To cool it'], ans: 1, exp: 'Removing surface MgO allows magnesium to burn readily in oxygen.' },
        { id: 'c10s1_e2', q: 'Reaction CaO + H2O -> Ca(OH)2 + Heat is an example of:', opts: ['Decomposition and Endothermic', 'Combination and Exothermic', 'Displacement', 'Double displacement'], ans: 1, exp: 'Two reactants combine into single product releasing large heat.' },
        { id: 'c10s1_e3', q: 'Which gas is flushed into potato chips bags to prevent rancidity?', opts: ['Oxygen', 'Nitrogen', 'Hydrogen', 'Chlorine'], ans: 1, exp: 'Inert nitrogen prevents oxidation of fats/oils in chips.' }
      ],
      medium: [
        { id: 'c10s1_m1', q: 'Heating ferrous sulphate crystals (FeSO4·7H2O) produces:', opts: ['Fe2O3 + SO2 + SO3', 'FeO + H2', 'FeS + O2', 'Only steam'], ans: 0, exp: 'Thermal decomposition: 2FeSO4(s) -> Fe2O3(s) + SO2(g) + SO3(g) with smell of burning sulphur.' },
        { id: 'c10s1_m2', q: 'In reaction MnO2 + 4HCl -> MnCl2 + 2H2O + Cl2, which substance is reduced?', opts: ['HCl', 'MnO2', 'Cl2', 'H2O'], ans: 1, exp: 'MnO2 loses oxygen to become MnCl2, so MnO2 is reduced (and acts as oxidising agent).' },
        { id: 'c10s1_m3', q: 'Mixing Na2SO4(aq) and BaCl2(aq) forms a white precipitate of:', opts: ['NaCl', 'BaSO4 (Barium sulphate)', 'Na2S', 'BaO'], ans: 1, exp: 'Double displacement produces insoluble white BaSO4 precipitate.' }
      ],
      hard: [
        { id: 'c10s1_h1', q: 'Why are silver chloride (AgCl) and silver bromide (AgBr) stored in dark coloured bottles?', opts: ['To keep them warm', 'They undergo photolytic decomposition in sunlight into Ag and halogen', 'To stop evaporation', 'They react with plastic'], ans: 1, exp: 'Sunlight decomposes 2AgBr -> 2Ag + Br2 (reaction used in black & white photography).' },
        { id: 'c10s1_h2', q: 'What brown fumes evolve when Lead Nitrate Pb(NO3)2 is heated strongly?', opts: ['SO2', 'Nitrogen dioxide (NO2)', 'CO2', 'Ammonia'], ans: 1, exp: '2Pb(NO3)2 -> 2PbO + 4NO2 (brown fumes) + O2.' },
        { id: 'c10s1_h3', q: 'In electrolysis of water, why is gas volume collected at one electrode double the other?', opts: ['Water has 2 atoms of H per 1 atom of O (H2O), so H2 gas is double O2', 'Oxygen dissolves completely', 'Cathode is bigger', 'Water evaporates twice'], ans: 0, exp: '2H2O -> 2H2 (cathode) + O2 (anode) -> 2:1 volume ratio.' }
      ]
    },
    {
      id: 'c10s_ch2',
      name: '2. Acids, Bases and Salts',
      easy: [
        { id: 'c10s2_e1', q: 'What is the pH of a neutral aqueous solution at 25°C?', opts: ['0', '7', '14', '5'], ans: 1, exp: 'pH = 7 is neutral; < 7 acidic; > 7 basic.' },
        { id: 'c10s2_e2', q: 'Which chemical is Bleaching Powder?', opts: ['NaHCO3', 'CaOCl2', 'Na2CO3·10H2O', 'CaSO4·1/2H2O'], ans: 1, exp: 'Calcium oxychloride (CaOCl2) is bleaching powder.' },
        { id: 'c10s2_e3', q: 'Tooth decay starts when mouth pH drops below:', opts: ['7.0', '5.5', '8.2', '6.8'], ans: 1, exp: 'Mouth bacteria make acid from sugar; below pH 5.5, tooth enamel (calcium hydroxyapatite) corrodes.' }
      ],
      medium: [
        { id: 'c10s2_m1', q: 'Plaster of Paris is formed by heating gypsum at 373 K. Its formula is:', opts: ['CaSO4·2H2O', 'CaSO4·1/2 H2O', 'CaCO3', 'CaO'], ans: 1, exp: 'Calcium sulphate hemihydrate (CaSO4·½H2O) is Plaster of Paris.' },
        { id: 'c10s2_m2', q: 'Why should acid ALWAYS be added slowly to water (never water to concentrated acid) while diluting?', opts: ['Acid freezes', 'Dissolution of acid is highly exothermic; adding water to acid can splash hot acid out', 'Water evaporates into hydrogen', 'Glass turns blue'], ans: 1, exp: 'Large water volume safely absorbs the exothermic heat released on dilution.' },
        { id: 'c10s2_m3', q: 'Which gas is produced when zinc granules react with dilute H2SO4 or NaOH?', opts: ['Oxygen', 'Hydrogen (burns with pop sound)', 'Carbon dioxide', 'Chlorine'], ans: 1, exp: 'Zn + H2SO4 -> ZnSO4 + H2↑; burns with a pop sound.' }
      ],
      hard: [
        { id: 'c10s2_h1', q: 'During the Chlor-Alkali process (electrolysis of brine), which products form at anode, cathode, and near cathode?', opts: ['Cl2 at anode, H2 at cathode, NaOH solution near cathode', 'O2 at anode, Na at cathode', 'H2 at anode, Cl2 at cathode', 'Only HCl'], ans: 0, exp: '2NaCl + 2H2O -> 2NaOH + Cl2(anode) + H2(cathode).' },
        { id: 'c10s2_h2', q: 'Why do HCl and HNO3 show acidic character in water while alcohol and glucose do NOT?', opts: ['Alcohol lacks carbon', 'HCl/HNO3 ionize in water to release H+(aq)/H3O+ ions; glucose/alcohol do not', 'Glucose is solid', 'Alcohol has pH 14'], ans: 1, exp: 'Acidic behaviour requires free H+(aq) ions in aqueous solution.' },
        { id: 'c10s2_h3', q: 'Heating blue hydrated copper sulphate (CuSO4·5H2O) turns it white. Why?', opts: ['It decomposes to Cu', 'Loss of 5 water of crystallisation molecules forms anhydrous white CuSO4', 'It absorbs nitrogen', 'It rusts'], ans: 1, exp: 'Adding a drop of water restores the blue colour immediately.' }
      ]
    },
    {
      id: 'c10s_ch3',
      name: '3. Metals and Non-metals',
      easy: [
        { id: 'c10s3_e1', q: 'Which metal is liquid at room temperature?', opts: ['Gallium', 'Mercury', 'Sodium', 'Lead'], ans: 1, exp: 'Mercury is a liquid metal at room temperature (bromine is a liquid non-metal).' },
        { id: 'c10s3_e2', q: 'Which non-metal conducts electricity well?', opts: ['Diamond', 'Graphite', 'Sulphur', 'Iodine'], ans: 1, exp: 'Graphite (carbon allotrope) conducts electricity due to free delocalised electrons.' },
        { id: 'c10s3_e3', q: 'Which metals react violently with cold water and are stored under kerosene oil?', opts: ['Iron and Zinc', 'Sodium and Potassium', 'Copper and Silver', 'Gold and Platinum'], ans: 1, exp: 'Na and K are super reactive and catch fire in air/water, so kept under kerosene.' }
      ],
      medium: [
        { id: 'c10s3_m1', q: 'Oxides like Al2O3 and ZnO that react with BOTH acids and bases to form salt and water are:', opts: ['Neutral oxides', 'Amphoteric oxides', 'Acidic oxides', 'Peroxides'], ans: 1, exp: 'Aluminium oxide and zinc oxide exhibit both acidic and basic behaviour (amphoteric).' },
        { id: 'c10s3_m2', q: 'What is Aqua Regia that dissolves gold and platinum?', opts: ['3 parts conc. HCl + 1 part conc. HNO3', '3 parts H2SO4 + 1 part HCl', 'Pure nitric acid', 'Molten NaCl'], ans: 0, exp: 'Freshly prepared 3:1 mixture of concentrated HCl and HNO3.' },
        { id: 'c10s3_m3', q: 'Distinguish Roasting from Calcination.', opts: ['Roasting heats sulphide ores in excess air; Calcination heats carbonate ores in limited air', 'Roasting uses water', 'Calcination uses sulphur', 'Both are identical'], ans: 0, exp: 'Sulphides -> Roasting (O2 needed); Carbonates -> Calcination (limited/no O2).' }
      ],
      hard: [
        { id: 'c10s3_h1', q: 'In Thermit reaction used to join railway tracks: Fe2O3 + 2Al -> 2Fe + Al2O3 + Heat. Role of Al?', opts: ['Oxidising agent', 'Reducing agent (more reactive than Fe, reduces Fe2O3 to molten iron)', 'Catalyst only', 'Electrolyte'], ans: 1, exp: 'Highly exothermic displacement yields molten iron to weld cracked rails.' },
        { id: 'c10s3_h2', q: 'Why do ionic compounds like NaCl conduct electricity ONLY when molten or dissolved, NOT when solid?', opts: ['Solid NaCl has no ions', 'In solids, ions are rigidly locked in crystal lattice and cannot move', 'Water creates electrons', 'Solid NaCl melts air'], ans: 1, exp: 'Electrostatic forces lock solid ions in place; melting or dissolving frees ions to move.' },
        { id: 'c10s3_h3', q: 'In electrolytic refining of impure copper, the pure copper strip is made:', opts: ['Anode', 'Cathode (pure Cu deposits onto cathode from CuSO4 bath)', 'Electrolyte', 'Insulator'], ans: 1, exp: 'Impure Cu is Anode; pure thin Cu strip is Cathode; impurities settle below anode as anode mud.' }
      ]
    },
    {
      id: 'c10s_ch4',
      name: '4. Carbon and its Compounds',
      easy: [
        { id: 'c10s4_e1', q: 'Self-linking property of carbon atoms to form long chains or rings is called:', opts: ['Isomerism', 'Catenation', 'Saponification', 'Esterification'], ans: 1, exp: 'Strong C–C covalent bonds enable extensive catenation.' },
        { id: 'c10s4_e2', q: 'General formula of Alkenes (with one C=C double bond) is:', opts: ['C_n H_(2n+2)', 'C_n H_(2n)', 'C_n H_(2n-2)', 'C_n H_(2n+1)'], ans: 1, exp: 'Alkanes: C_n H_(2n+2); Alkenes: C_n H_2n; Alkynes: C_n H_(2n-2).' },
        { id: 'c10s4_e3', q: 'Which functional group is present in Butanone?', opts: ['-OH (Alcohol)', '-CHO (Aldehyde)', '>C=O (Ketone)', '-COOH (Carboxylic acid)'], ans: 2, exp: 'Suffix "-one" denotes a ketone functional group (>C=O).' }
      ],
      medium: [
        { id: 'c10m4_s_m1', q: 'How many covalent bonds does Ethane (C2H6) contain?', opts: ['6', '7', '8', '5'], ans: 1, exp: 'Six C–H single bonds + one C–C single bond = 7 covalent bonds.' },
        { id: 'c10m4_s_m2', q: 'Heating ethanol with excess conc. H2SO4 at 443 K yields:', opts: ['Ethane', 'Ethene (dehydration)', 'Ethanoic acid', 'Methane'], ans: 1, exp: 'Conc. H2SO4 acts as dehydrating agent: CH3CH2OH -> CH2=CH2 + H2O.' },
        { id: 'c10m4_s_m3', q: 'Why do detergents clean clothes effectively in hard water while soaps form scum?', opts: ['Detergents dissolve Ca2+/Mg2+ ions cleanly without forming insoluble precipitates', 'Soaps contain plastic', 'Detergents freeze water', 'Hard water has no salts'], ans: 0, exp: 'Charged ends of synthetic detergents do not form insoluble Ca/Mg salts in hard water.' }
      ],
      hard: [
        { id: 'c10s4_h1', q: 'Sweet-smelling compound formed when ethanoic acid reacts with ethanol in presence of acid catalyst:', opts: ['Soap', 'Ester (Ethyl ethanoate)', 'Ketone', 'Aldehyde'], ans: 1, exp: 'CH3COOH + C2H5OH -> CH3COOC2H5 (ester) + H2O (Esterification).' },
        { id: 'c10s4_h2', q: 'Why does carbon neither easily lose 4 electrons (C^4+) nor gain 4 electrons (C^4-)?', opts: ['Nuclear energy constraints: removing 4 e- takes huge energy and holding 10 e- on 6 protons is unstable', 'Carbon has 0 valence e-', 'Carbon is a metal', 'Carbon has 2 protons'], ans: 0, exp: 'Hence carbon completes its octet by sharing valence electrons via covalent bonds.' },
        { id: 'c10s4_h3', q: 'What catalyst converts unsaturated vegetable oils into saturated fats (hydrogenation)?', opts: ['Sodium', 'Nickel or Palladium', 'Iron oxide', 'Copper'], ans: 1, exp: 'H2 adds across C=C double bonds in presence of Ni/Pd catalyst.' }
      ]
    },
    {
      id: 'c10s_ch5',
      name: '5. Life Processes',
      easy: [
        { id: 'c10s5_e1', q: 'In plants, carbohydrates not used immediately are stored in the form of:', opts: ['Glycogen', 'Starch', 'Protein', 'Cellulose'], ans: 1, exp: 'Plants store reserve glucose as starch; animals store it as glycogen.' },
        { id: 'c10s5_e2', q: 'Which enzyme in saliva begins breaking down starch into simple sugars?', opts: ['Pepsin', 'Salivary amylase', 'Trypsin', 'Lipase'], ans: 1, exp: 'Salivary amylase (ptyalin) initiates starch digestion in the buccal cavity.' },
        { id: 'c10s5_e3', q: 'Structural and functional filtration unit of the kidney is:', opts: ['Neuron', 'Nephron', 'Alveolus', 'Villus'], ans: 1, exp: 'Each kidney has ~1 million nephrons filtering blood to form urine.' }
      ],
      medium: [
        { id: 'c10s5_m1', q: 'Why is the small intestine MUCH longer in herbivores (like cows) than in carnivores (like tigers)?', opts: ['Cows drink more water', 'Plant cellulose takes longer to digest completely than meat', 'Tigers lack intestines', 'Cows have slower blood'], ans: 1, exp: 'Digesting tough cellulose requires a longer tract for complete enzymatic & microbial breakdown.' },
        { id: 'c10s5_m2', q: 'Why do ventricles of the human heart have thicker muscular walls than atria?', opts: ['Atria pump to brain', 'Ventricles must pump blood forcefully to lungs and the entire body', 'Atria hold air', 'Ventricles store urine'], ans: 1, exp: 'Left ventricle pumps oxygenated blood to the whole body under high pressure.' },
        { id: 'c10s5_m3', q: 'What is the role of HCl secreted by gastric glands in the stomach?', opts: ['Digests fat directly', 'Creates acidic medium for pepsin to work and kills swallowed bacteria', 'Neutralizes bile', 'Absorbs glucose'], ans: 1, exp: 'Pepsin requires low pH (~1.5–2) activated by HCl to digest proteins.' }
      ],
      hard: [
        { id: 'c10s5_h1', q: 'Compare blood circulation in fishes vs humans.', opts: ['Fishes have 2-chambered heart with single circulation; humans have 4-chambered heart with double circulation', 'Both have 4 chambers', 'Fishes have double circulation', 'Humans have 3 chambers'], ans: 0, exp: 'In fish, blood passes through heart once per cycle; birds/mammals separate oxygenated & deoxygenated blood completely for high energy needs.' },
        { id: 'c10s5_h2', q: 'During cellular respiration, pyruvate (3-carbon) breaks down in mitochondria with O2 to give:', opts: ['Ethanol + CO2', 'CO2 + Water + 38 ATP (Energy)', 'Lactic acid only', 'Glucose'], ans: 1, exp: 'Aerobic breakdown inside mitochondria yields maximum energy + CO2 + H2O.' },
        { id: 'c10s5_h3', q: 'Why do desert plants open their stomata at night instead of daytime?', opts: ['To see moonlight', 'They absorb CO2 at night and form an intermediate, minimizing daytime water loss', 'Daylight freezes stomata', 'Roots sleep in day'], ans: 1, exp: 'Night CO2 uptake keeps stomata shut under harsh desert sun.' }
      ]
    },
    {
      id: 'c10s_ch6',
      name: '6. Control and Coordination',
      easy: [
        { id: 'c10s6_e1', q: 'Microscopic gap between axon terminal of one neuron and dendrite of the next is:', opts: ['Axon', 'Synapse', 'Myelin', 'Receptor'], ans: 1, exp: 'Electrical impulse triggers neurotransmitter chemical release across the synapse.' },
        { id: 'c10s6_e2', q: 'Which part of the brain maintains posture, balance, and precision of voluntary actions?', opts: ['Medulla', 'Cerebellum', 'Pons', 'Olfactory lobe'], ans: 1, exp: 'Cerebellum (hindbrain) coordinates balance (e.g., riding a bicycle, picking a pencil).' },
        { id: 'c10s6_e3', q: 'Which plant hormone promotes cell division rapidly in fruits and seeds?', opts: ['Abscisic acid', 'Cytokinin', 'Adrenaline', 'Insulin'], ans: 1, exp: 'Cytokinins promote cell division; Abscisic acid inhibits growth (wilting).' }
      ],
      medium: [
        { id: 'c10s6_m1', q: 'Which plant hormone causes stems to bend toward sunlight (phototropism)?', opts: ['Gibberellin', 'Auxin (accumulates on shady side stimulating faster cell elongation)', 'Abscisic acid', 'Ethylene'], ans: 1, exp: 'Auxin diffuses to the shady side, elongating cells there so the shoot bends toward light.' },
        { id: 'c10s6_m2', q: 'Which endocrine gland secretes insulin, and what deficiency disease occurs if it is low?', opts: ['Thyroid — Goitre', 'Pancreas — Diabetes mellitus (high blood sugar)', 'Adrenal — Dwarfism', 'Pituitary — Scurvy'], ans: 1, exp: 'Insulin from pancreas regulates blood sugar level.' },
        { id: 'c10s6_m3', q: 'Where are reflex arcs formed for instant protective response (like pulling hand from hot pan)?', opts: ['Cerebrum first', 'Spinal cord (also sending info onward to brain)', 'Cerebellum', 'Kidneys'], ans: 1, exp: 'Spinal cord processes fast reflex arcs to avoid tissue damage before conscious thought.' }
      ],
      hard: [
        { id: 'c10s6_h1', q: 'How does the "Touch-me-not" (Mimosa pudica) plant fold its leaves instantly without nerves or muscles?', opts: ['Auxin melts leaves', 'Electrical-chemical signals cause specialised cells to change water amount, changing turgor/shape', 'Wind blows them', 'Roots pull stems'], ans: 1, exp: 'Rapid water movement out of pulvinus cells causes leaflets to droop (nastic movement).' },
        { id: 'c10s6_h2', q: 'Which hormone prepares the body for "fight or flight" emergencies?', opts: ['Thyroxin', 'Adrenaline (increases heart rate, breathing, blood flow to muscles)', 'Insulin', 'Oestrogen'], ans: 1, exp: 'Adrenal gland releases adrenaline directly into blood during stress.' },
        { id: 'c10s6_h3', q: 'Why is growth of a pollen tube towards ovules an example of chemotropism?', opts: ['It follows sunlight', 'It grows in response to chemical signals secreted by ovules', 'It follows gravity only', 'It follows water'], ans: 1, exp: 'Directional growth triggered by chemicals is chemotropism.' }
      ]
    },
    {
      id: 'c10s_ch7',
      name: '7. How do Organisms Reproduce?',
      easy: [
        { id: 'c10s7_e1', q: 'Which organism undergoes multiple fission producing many daughter cells at once inside a cyst?', opts: ['Amoeba', 'Plasmodium (malarial parasite)', 'Hydra', 'Yeast'], ans: 1, exp: 'Plasmodium divides its nucleus repeatedly inside a cyst via multiple fission.' },
        { id: 'c10s7_e2', q: 'Bryophyllum reproduces vegetatively through:', opts: ['Roots', 'Leaf margin buds', 'Seeds only', 'Spores'], ans: 1, exp: 'Notches along Bryophyllum leaf margins sprout tiny plantlets.' },
        { id: 'c10s7_e3', q: 'In a flower, which parts form the female reproductive organ (pistil/carpel)?', opts: ['Anther and Filament', 'Stigma, Style, and Ovary', 'Sepals and Petals', 'Stamen'], ans: 1, exp: 'Stigma receives pollen, style connects to ovary containing ovules.' }
      ],
      medium: [
        { id: 'c10s7_m1', q: 'After fertilisation in flowering plants, the ovule develops into ____ and the ovary ripens into ____.', opts: ['Fruit; Seed', 'Seed; Fruit', 'Petal; Stem', 'Pollen; Zygote'], ans: 1, exp: 'Ovule -> Seed; Ovary -> Fruit.' },
        { id: 'c10s7_m2', q: 'Why are testes located outside the abdominal cavity in the scrotum?', opts: ['For more space', 'Sperm formation requires temperature 2–2.5°C lower than normal body temperature', 'To stay warm', 'For blood pressure'], ans: 1, exp: 'Lower temperature in scrotum is essential for healthy spermatogenesis.' },
        { id: 'c10s7_m3', q: 'How does a developing human embryo obtain nutrition and oxygen inside the mother’s uterus?', opts: ['Through amniotic fluid drinking', 'Through the disc-like Placenta tissue via umbilical cord', 'Directly through skin', 'From yolk sac only'], ans: 1, exp: 'Placenta has villi on embryo side and blood spaces on mother’s side for nutrient/gas exchange.' }
      ],
      hard: [
        { id: 'c10s7_h1', q: 'Why is DNA copying accompanied by small variations essential for a species?', opts: ['To clone identically always', 'Variations help some individuals survive sudden environmental/temperature shifts (evolutionary stability)', 'To double chromosome count each generation', 'To destroy cells'], ans: 1, exp: 'Minor DNA variations provide raw adaptability if ecological niches change.' },
        { id: 'c10s7_h2', q: 'How does sexual reproduction keep chromosome number constant across generations (e.g., 46 in humans)?', opts: ['Gametes undergo meiosis halving chromosomes (23); fertilisation restores 46', 'Embryo deletes half DNA', 'Sperms have 46 chromosomes', 'Ovum has 0 chromosomes'], ans: 0, exp: 'Halving during germ-cell formation (23+23 = 46) maintains species chromosome count.' },
        { id: 'c10s7_h3', q: 'Which contraception method also protects against Sexually Transmitted Diseases (STDs)?', opts: ['Oral pills', 'Copper-T', 'Barrier method (Condoms)', 'Tubectomy'], ans: 2, exp: 'Mechanical barrier condoms prevent fluid contact, lowering STD transmission.' }
      ]
    },
    {
      id: 'c10s_ch8',
      name: '8. Heredity',
      easy: [
        { id: 'c10s8_e1', q: 'Who is known as the Father of Genetics for his experiments on garden pea (Pisum sativum)?', opts: ['Charles Darwin', 'Gregor Johann Mendel', 'Watson', 'Morgan'], ans: 1, exp: 'Mendel formulated the laws of inheritance using pea traits.' },
        { id: 'c10s8_e2', q: 'In a monohybrid cross TT × tt, what are ALL F1 generation plants?', opts: ['Dwarf', 'Tall (Tt)', 'Half tall, half dwarf', 'Medium height'], ans: 1, exp: 'Tall (T) is dominant over dwarf (t), so all Tt F1 plants appear tall.' },
        { id: 'c10s8_e3', q: 'Which chromosome pair determines a biological male child in humans?', opts: ['XX', 'XY', 'YY', 'XO'], ans: 1, exp: 'Males carry XY; females carry XX.' }
      ],
      medium: [
        { id: 'c10s8_m1', q: 'In Mendel’s monohybrid F2 generation (Tt × Tt), what is the phenotypic ratio and genotypic ratio?', opts: ['Phenotypic 3:1; Genotypic 1:2:1', 'Phenotypic 1:2:1; Genotypic 3:1', 'Both 9:3:3:1', '2:1 and 1:1'], ans: 0, exp: '3 Tall : 1 Dwarf (phenotypic); 1 TT : 2 Tt : 1 tt (genotypic).' },
        { id: 'c10s8_m2', q: 'In a dihybrid cross (RRYY × rryy), what is the F2 phenotypic ratio proving independent assortment?', opts: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1'], ans: 2, exp: '9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green.' },
        { id: 'c10s8_m3', q: 'Why is the sex of a human child determined by the father and NOT the mother?', opts: ['Mothers produce only X ova; fathers produce 50% X and 50% Y sperms', 'Mothers have XY', 'Fathers carry two eggs', 'Temperature decides'], ans: 0, exp: 'A child inheriting father’s X becomes XX (girl); father’s Y becomes XY (boy).' }
      ],
      hard: [
        { id: 'c10s8_h1', q: 'A man with blood group A marries a woman with blood group O and their daughter has blood group O. Which trait is dominant?', opts: ['Insufficient data unless both parental genotypes known — here A (I^A i) is dominant over O (ii)', 'O is dominant', 'Both co-dominant with B', 'Daughter must be A'], ans: 0, exp: 'Father must be heterozygous I^A i and mother ii; daughter receives i from each -> O (ii), confirming A > O.' },
        { id: 'c10s8_h2', q: 'How do genes actually control a trait like plant tallness?', opts: ['Genes physically stretch stems', 'Genes code for enzymes; efficient enzyme makes more growth hormone -> tall plant', 'Genes contain starch', 'Genes absorb soil'], ans: 1, exp: 'DNA section (gene) directs protein/enzyme synthesis regulating hormone output.' },
        { id: 'c10s8_h3', q: 'Why did Mendel choose pea plants over slow-growing trees?', opts: ['Peas glow at night', 'Short life cycle, clear contrasting traits, self-pollinating yet easy to cross-pollinate', 'Peas have 100 chromosomes', 'Peas grow without sun'], ans: 1, exp: 'Distinct traits (tall/dwarf, round/wrinkled) and fast generations made statistical ratios clear.' }
      ]
    },
    {
      id: 'c10s_ch9',
      name: '9. Light – Reflection and Refraction',
      easy: [
        { id: 'c10s9_e1', q: 'What is the mirror formula relating object distance u, image distance v, and focal length f?', opts: ['1/v - 1/u = 1/f', '1/v + 1/u = 1/f', 'v + u = f', '1/u - 1/v = 1/f'], ans: 1, exp: 'MIRROR formula has PLUS: 1/v + 1/u = 1/f.' },
        { id: 'c10s9_e2', q: 'What is the SI unit of power of a lens?', opts: ['Watt', 'Dioptre (D)', 'Metre', 'Hertz'], ans: 1, exp: 'Power P = 1/f (in metres), measured in Dioptre (D).' },
        { id: 'c10s9_e3', q: 'Radius of curvature of a spherical mirror is 20 cm. What is its focal length?', opts: ['40 cm', '10 cm', '20 cm', '5 cm'], ans: 1, exp: 'f = R / 2 = 20 / 2 = 10 cm.' }
      ],
      medium: [
        { id: 'c10s9_m1', q: 'Find the power of a concave lens of focal length 50 cm (f = -0.5 m).', opts: ['+2 D', '-2 D', '-0.5 D', '+0.5 D'], ans: 1, exp: 'Concave lens has negative f = -0.5 m. P = 1 / (-0.5) = -2 D.' },
        { id: 'c10s9_m2', q: 'Refractive index of diamond is 2.42. What does this mean?', opts: ['Light travels 2.42× faster in diamond', 'Speed of light in diamond is 1/2.42 times its speed in vacuum/air', 'Diamond reflects 242% light', 'Diamond bends light by 2.42°'], ans: 1, exp: 'n = c / v -> v = c / 2.42.' },
        { id: 'c10s9_m3', q: 'Where should an object be placed in front of a convex lens to get a REAL image of the SAME size?', opts: ['At F1', 'At 2F1', 'At infinity', 'Between F1 and O'], ans: 1, exp: 'Object at 2F1 forms a real, inverted, same-size image at 2F2.' }
      ],
      hard: [
        { id: 'c10s9_h1', q: 'A concave mirror produces 3× magnified REAL image of an object placed at 10 cm in front. Image location?', opts: ['-30 cm (30 cm in front of mirror)', '+30 cm', '-15 cm', '-3.33 cm'], ans: 0, exp: 'Real image -> m = -3 = -v/u. With u = -10 cm: -3 = -v/(-10) -> v = -30 cm.' },
        { id: 'c10s9_h2', q: 'Object placed at 15 cm before convex lens of focal length 10 cm. Image distance v?', opts: ['+30 cm', '-30 cm', '+6 cm', '+25 cm'], ans: 0, exp: '1/v = 1/f + 1/u = 1/10 + 1/(-15) = (3 - 2)/30 = 1/30 -> v = +30 cm.' },
        { id: 'c10s9_h3', q: 'If magnification of a mirror is m = +1/3, identify the mirror.', opts: ['Concave mirror', 'Convex mirror (always virtual, erect, diminished)', 'Plane mirror', 'Glass slab'], ans: 1, exp: 'Positive m < 1 means virtual, erect, diminished image — unique to a convex mirror.' }
      ]
    },
    {
      id: 'c10s_ch10',
      name: '10. The Human Eye and the Colourful World',
      easy: [
        { id: 'c10s10_e1', q: 'What is the least distance of distinct vision (near point) for a young adult with normal vision?', opts: ['2.5 cm', '25 cm', '25 m', 'Infinity'], ans: 1, exp: 'Near point is 25 cm; far point is infinity.' },
        { id: 'c10s10_e2', q: 'Which defect of vision is corrected using a CONCAVE lens?', opts: ['Hypermetropia (far-sightedness)', 'Myopia (near-sightedness)', 'Presbyopia only', 'Cataract'], ans: 1, exp: 'Myopia (cannot see distant objects clearly) is corrected by a diverging concave lens.' },
        { id: 'c10s10_e3', q: 'Which colour of white light bends the LEAST through a glass prism?', opts: ['Violet', 'Blue', 'Green', 'Red'], ans: 3, exp: 'Red has the longest wavelength, so it travels fastest in glass and bends the least.' }
      ],
      medium: [
        { id: 'c10s10_m1', q: 'Why do stars twinkle while planets do NOT twinkle?', opts: ['Stars turn on and off', 'Stars act as distant point sources whose light flickers under atmospheric refraction; planets are extended discs averaging out flickers', 'Planets emit red light', 'Stars move faster'], ans: 1, exp: 'Point-like star light fluctuates rapidly due to shifting air density layers.' },
        { id: 'c10s10_m2', q: 'Why does the clear sky appear blue during the day?', opts: ['Oceans reflect up', 'Fine air molecules scatter shorter blue wavelengths much more strongly than red (Rayleigh scattering)', 'Ozone is blue liquid', 'Sun emits only blue'], ans: 1, exp: 'Shorter wavelengths (blue/violet) scatter intensely across the sky.' },
        { id: 'c10s10_m3', q: 'What causes Presbyopia in old age and how is it often corrected?', opts: ['Weakening ciliary muscles and stiff eye lens; corrected with bifocal lenses', 'Longer eyeball', 'Retina tear', 'Excess tears'], ans: 0, exp: 'Bifocal lenses combine upper concave (distant) and lower convex (reading) parts.' }
      ],
      hard: [
        { id: 'c10s10_h1', q: 'Far point of a myopic person is 80 cm in front of the eye. Power of corrective lens needed?', opts: ['-1.25 D', '+1.25 D', '-0.8 D', '-2.5 D'], ans: 0, exp: 'To image u = -∞ at v = -0.8 m: f = -0.8 m. P = 1 / (-0.8) = -1.25 D.' },
        { id: 'c10s10_h2', q: 'Near point of a hypermetropic eye is 1 m. Power of lens required to read at 25 cm?', opts: ['+3.0 D', '-3.0 D', '+4.0 D', '+1.0 D'], ans: 0, exp: 'u = -0.25 m, v = -1 m. 1/f = -1 - (-4) = +3 m^-1 -> P = +3.0 D.' },
        { id: 'c10s10_h3', q: 'Which optical phenomena combine to form a natural rainbow in the sky?', opts: ['Dispersion, Refraction, and Internal Reflection in water droplets', 'Polarisation and Diffraction only', 'Mirage only', 'Scattering only'], ans: 0, exp: 'Sunlight refracts + disperses on entering raindrop, reflects internally off back, and refracts out.' }
      ]
    },
    {
      id: 'c10s_ch11',
      name: '11. Electricity',
      easy: [
        { id: 'c10s11_e1', q: 'According to Ohm’s Law at constant temperature:', opts: ['V = I / R', 'V = I × R', 'I = V × R', 'R = V × I'], ans: 1, exp: 'V = I × R (Voltage = Current × Resistance).' },
        { id: 'c10s11_e2', q: 'What is the SI unit of electrical resistivity (ρ)?', opts: ['Ohm (Ω)', 'Ohm-metre (Ω·m)', 'Volt/Ampere', 'Watt'], ans: 1, exp: 'R = ρL/A -> ρ = RA/L -> Ω·m.' },
        { id: 'c10s11_e3', q: 'How is a voltmeter connected in a circuit to measure potential difference across a resistor?', opts: ['In series', 'In parallel', 'Before the battery only', 'Either way'], ans: 1, exp: 'Voltmeter has high resistance and connects in parallel; Ammeter connects in series.' }
      ],
      medium: [
        { id: 'c10s11_m1', q: 'Three resistors of 2 Ω, 3 Ω, and 6 Ω are connected in PARALLEL. Equivalent resistance?', opts: ['11 Ω', '1 Ω', '2 Ω', '0.5 Ω'], ans: 1, exp: '1/R = 1/2 + 1/3 + 1/6 = (3+2+1)/6 = 6/6 = 1 -> R = 1 Ω.' },
        { id: 'c10s11_m2', q: 'A wire of resistance 8 Ω is doubled on itself (length halved, area doubled). New resistance?', opts: ['4 Ω', '2 Ω', '16 Ω', '32 Ω'], ans: 1, exp: 'R ∝ L/A. Halving L and doubling A reduces R by 4x: 8/4 = 2 Ω.' },
        { id: 'c10s11_m3', q: 'Calculate heat produced in a 5 Ω resistor carrying 2 A current for 10 seconds.', opts: ['100 J', '200 J', '50 J', '400 J'], ans: 1, exp: 'H = I^2 R t = 4 × 5 × 10 = 200 J.' }
      ],
      hard: [
        { id: 'c10s11_h1', q: 'An electric bulb is rated 220 V and 100 W. When operated at 110 V, power consumed is:', opts: ['50 W', '25 W', '75 W', '100 W'], ans: 1, exp: 'P = V^2/R. Halving V reduces power to (1/2)^2 = 1/4 of 100 W = 25 W.' },
        { id: 'c10s11_h2', q: 'How many 176 Ω resistors in parallel are required to carry 5 A on a 220 V line?', opts: ['2', '4', '6', '8'], ans: 1, exp: 'Needed R_eq = V/I = 220/5 = 44 Ω. 176/n = 44 -> n = 4 resistors.' },
        { id: 'c10s11_h3', q: 'Why are domestic home appliances connected in PARALLEL rather than series?', opts: ['Parallel saves wire', 'Each appliance gets full 220 V and independent ON/OFF switch; one failing does not shut off others', 'Series gives too high voltage', 'Parallel increases resistance'], ans: 1, exp: 'Parallel ensures constant voltage and independent circuit operation.' }
      ]
    },
    {
      id: 'c10s_ch12',
      name: '12. Magnetic Effects of Electric Current',
      easy: [
        { id: 'c10s12_e1', q: 'Inside a long current-carrying solenoid, the magnetic field lines are:', opts: ['Circular loops', 'Parallel straight lines (uniform magnetic field)', 'Zero', 'Radial outward'], ans: 1, exp: 'Magnetic field inside a solenoid is uniform everywhere along its core.' },
        { id: 'c10s12_e2', q: 'Which rule gives the direction of magnetic field around a straight current-carrying wire?', opts: ['Fleming’s Left-Hand Rule', 'Right-Hand Thumb Rule', 'Ohm’s Law', 'Snell’s Law'], ans: 1, exp: 'Thumb along current -> curled fingers point along magnetic field lines.' },
        { id: 'c10s12_e3', q: 'In India, what is the standard frequency of AC mains supply?', opts: ['60 Hz', '50 Hz', '100 Hz', '220 Hz'], ans: 1, exp: 'Indian AC supply has frequency 50 Hz (reversing direction 100 times/s) at 220 V.' }
      ],
      medium: [
        { id: 'c10s12_m1', q: 'Which rule finds the direction of FORCE acting on a current-carrying conductor in a magnetic field?', opts: ['Right-Hand Thumb Rule', 'Fleming’s Left-Hand Rule', 'Snell’s Law', 'Lenz Law'], ans: 1, exp: 'Left hand: Thumb = Motion/Force, Forefinger = Field, Middle finger = Current (FBI).' },
        { id: 'c10s12_m2', q: 'Standard insulation colours for Live, Neutral, and Earth wires in domestic Indian wiring:', opts: ['Red (Live), Black (Neutral), Green (Earth)', 'Blue, White, Yellow', 'Black (Live), Red (Neutral)', 'Green (Live), Red (Earth)'], ans: 0, exp: 'Red = Live (+220V), Black = Neutral (0V), Green = Earth safety wire.' },
        { id: 'c10s12_m3', q: 'Why do two magnetic field lines NEVER intersect each other?', opts: ['They repel', 'Intersection would mean a compass needle points in two directions simultaneously at one point, which is impossible', 'Magnet stops working', 'Field vanishes'], ans: 1, exp: 'Magnetic field at any point has a single unique direction.' }
      ],
      hard: [
        { id: 'c10s12_h1', q: 'A positively charged alpha particle projected towards WEST is deflected towards NORTH by a magnetic field. What is the direction of the magnetic field?', opts: ['Upward', 'Downward', 'East', 'South'], ans: 0, exp: 'By Fleming’s Left-Hand Rule: Current = West (middle finger), Force = North (thumb) -> Forefinger (Field) points Upward!' },
        { id: 'c10s12_h2', q: 'What is the purpose of the green Earth wire connected to metallic bodies of irons/fridges?', opts: ['Boosts heating', 'Provides a low-resistance path to ground if live wire touches metal casing, preventing severe shock', 'Stores backup energy', 'Reduces bill'], ans: 1, exp: 'Keeps appliance body at earth potential (0 V) and trips the fuse if leakage occurs.' },
        { id: 'c10s12_h3', q: 'How does Short Circuiting happen and what happens to current instantly?', opts: ['Live and neutral wires touch directly -> resistance drops near zero -> current surges enormously, melting fuse/tripping MCB', 'Wire cuts off -> current stops', 'Earth wire heats water', 'Voltage drops to 1 V'], ans: 0, exp: 'Sudden massive current surge can cause sparking and fire unless fuse breaks circuit.' }
      ]
    },
    {
      id: 'c10s_ch13',
      name: '13. Our Environment',
      easy: [
        { id: 'c10s13_e1', q: 'According to the 10% Law, if producers hold 10,000 J of energy, how much reaches secondary consumers (3rd trophic level)?', opts: ['1,000 J', '100 J', '10 J', '10,000 J'], ans: 1, exp: 'Producers 10,000 J -> Primary consumers 1,000 J -> Secondary consumers 100 J.' },
        { id: 'c10s13_e2', q: 'Which gas layer in the upper stratosphere shields Earth from harmful UV radiation?', opts: ['Nitrogen', 'Ozone (O3)', 'Methane', 'Carbon monoxide'], ans: 1, exp: 'Stratospheric ozone absorbs harmful UV-B rays.' },
        { id: 'c10s13_e3', q: 'Which of these is biodegradable?', opts: ['Plastic bottle', 'Glass jar', 'Vegetable peels and paper', 'DDT'], ans: 2, exp: 'Microbial enzymes can break down organic kitchen waste and paper.' }
      ],
      medium: [
        { id: 'c10s13_m1', q: 'Progressive buildup of non-biodegradable toxins (like DDT) at higher trophic levels is called:', opts: ['Eutrophication', 'Biological magnification (Biomagnification)', 'Decomposers', 'Nitrification'], ans: 1, exp: 'Since humans occupy the top trophic level, toxin concentration is highest in humans.' },
        { id: 'c10s13_m2', q: 'Which man-made chemicals were the primary cause of ozone hole depletion?', opts: ['CO2', 'Chlorofluorocarbons (CFCs)', 'Oxygen', 'Nitrogen'], ans: 1, exp: 'CFCs used in old refrigerators/aerosols broke down O3 in the stratosphere (curbed via Montreal Protocol).' },
        { id: 'c10s13_m3', q: 'Why do food chains generally have only 3 or 4 trophic levels?', opts: ['Animals stop eating', 'Only 10% energy transfers to the next level, leaving very little usable energy after 4 steps', 'Plants stop growing', 'Oxygen finishes'], ans: 1, exp: '90% of energy at each trophic level is lost as heat/life processes.' }
      ],
      hard: [
        { id: 'c10s13_h1', q: 'Why is energy flow in an ecosystem UNIDIRECTIONAL while nutrient flow is cyclic?', opts: ['Sun eats plants', 'Heat lost to environment cannot return to plants, whereas decomposers recycle minerals back to soil', 'Water stops flowing', 'Consumers produce sunlight'], ans: 1, exp: 'Energy moves Sun -> Producers -> Consumers -> Heat (never reverses).' },
        { id: 'c10s13_h2', q: 'If ALL decomposers vanished from an ecosystem, what would happen first?', opts: ['Plants grow twice faster', 'Dead organic waste would pile up and mineral replenishment to soil would stop, collapsing plant life', 'Oxygen triples', 'Rivers freeze'], ans: 1, exp: 'Decomposers unlock locked minerals from dead matter back into the nutrient pool.' },
        { id: 'c10s13_h3', q: 'What happens to a food chain if all primary consumers (deer) are removed?', opts: ['Plants grow unchecked and carnivores (lions) starve', 'Lions eat grass', 'Plants die immediately', 'Nothing changes'], ans: 0, exp: 'Removing an intermediate trophic level destabilizes both lower and higher populations.' }
      ]
    }
  ]
};
