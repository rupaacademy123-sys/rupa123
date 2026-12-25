export type DivisionId = 'music' | 'academics' | 'yoga'

export type CourseLevel = {
  label: string
  detail: string
}

export type Course = {
  slug: string
  division: DivisionId
  name: string
  badge: string
  tagline: string
  summary: string
  description: string[]
  objectives: string[]
  levelsLabel?: string
  levels: CourseLevel[]
  suitableFor: string[]
  image?: string
  imageAlt?: string
  featured?: boolean
  note?: string
}

export const courses: Course[] = [
  {
    slug: 'veena',
    division: 'music',
    name: 'Veena',
    badge: 'Music Academy',
    tagline: 'The instrument of Saraswati, learnt one string at a time.',
    summary:
      'A structured journey into the Saraswati veena — from posture and a clean pluck to rendering ragas with confidence.',
    description: [
      'Classes begin with posture and finger placement, then move steadily through சரளி வரிசை, ஜண்டை and அலங்காரம் before entering கீதம், வர்ணம் and கீர்த்தனை.',
    ],
    objectives: [
      'Sit and hold the veena with healthy, balanced posture',
      'Learn சரளி வரிசை, ஜண்டை and அலங்காரம் in basic ragas',
      'Understand sruti, swara sthana and tala',
      'Progress to கீதம், வர்ணம் and simple கீர்த்தனைகள்',
    ],
    levels: [
      { label: 'Beginner', detail: 'Posture, string handling, first notes and simple சரளி வரிசை.' },
      { label: 'Intermediate', detail: 'ஜண்டை வரிசை, அலங்காரம், கீதம் and the first வர்ணம்.' },
      { label: 'Advanced', detail: 'வர்ணம், கீர்த்தனை, gamaka and raga bhava.' },
    ],
    suitableFor: [
      'Children beginning their first instrument',
      'Adults returning to music after a break',
      'Students preparing for music examinations',
    ],
    image: '/images/course-veena-saraswati.png',
    imageAlt:
      'A carved wooden Saraswati veena resting on a woven jute mat beside navy silk with a gold border',
    featured: true,
  },
  {
    slug: 'carnatic-vocal',
    division: 'music',
    name: 'Carnatic Vocal',
    badge: 'Music Academy',
    tagline: 'Find your voice in the living tradition of South Indian classical singing.',
    summary:
      'From voice culture and swara exercises to the soulful rendering of கீர்த்தனைகள் — a complete path for the Carnatic vocal student.',
    description: [
      'Training begins with breath, sruti and an easy, open tone, then moves through the classic exercises before compositions — always at a pace that suits the student.',
    ],
    objectives: [
      'Build breath support, pitch accuracy and voice culture',
      'Practise சரளி, ஜண்டை, அலங்காரம் and தாட்டு வரிசை',
      'Sing கீதம், வர்ணம் and கீர்த்தனை with confidence',
      'Keep tala and develop raga, gamaka and bhava',
    ],
    levels: [
      { label: 'Beginner', detail: 'Voice culture, sruti alignment, சரளி and ஜண்டை exercises.' },
      { label: 'Intermediate', detail: 'அலங்காரம், கீதம், சுவரஜாதி and simple வர்ணம்.' },
      { label: 'Advanced', detail: 'கீர்த்தனை, raga ஆலாபனை, கல்பனா ஸ்வரம் and concert practice.' },
    ],
    suitableFor: [
      'Children beginning Carnatic music',
      'Adults who wish to sing for pleasure or the stage',
      'Students preparing for music examinations',
    ],
    image: '/images/course-vocal-tanpura.png',
    imageAlt:
      'A tanpura standing upright on a woven mat beside brass talam cymbals and a small brass oil lamp',
    featured: true,
  },
  {
    slug: 'keyboard',
    division: 'music',
    name: 'Keyboard',
    badge: 'Music Academy',
    tagline: 'From your first scale to the songs you love.',
    summary:
      'Solid keyboard fundamentals — keys, notation, finger technique and rhythm — then melodies you enjoy playing.',
    description: [
      'Lessons start with hand position and finger independence, with theory introduced gently alongside playing. Scales and chords then open the door to film, devotional and classical melodies.',
    ],
    objectives: [
      'Understand the keyboard layout and basic notation',
      'Develop hand position and finger coordination',
      'Play scales and accompany singing with chords',
      'Play a varied repertoire of melodies you enjoy',
    ],
    levels: [
      { label: 'Beginner', detail: 'Keyboard basics, finger exercises and simple melodies.' },
      { label: 'Intermediate', detail: 'Scales, chords, rhythm patterns and complete songs.' },
      { label: 'Advanced', detail: 'Accompaniment, improvisation and performance pieces.' },
    ],
    suitableFor: [
      'Children and adults learning their first instrument',
      'Students who want to play songs and accompany singing',
      'Anyone looking for a practical introduction to music',
    ],
    image: '/images/course-keyboard-notes.png',
    imageAlt:
      'An electronic keyboard on a wooden stand with an open book of staff notation and a brass lamp',
  },
  {
    slug: 'tamil-ilakkanam',
    division: 'academics',
    name: 'தமிழ் இலக்கணம்',
    badge: 'Language · Tamil Grammar',
    tagline: 'Tamil grammar, taught with clarity and structure.',
    summary:
      'A clear, step-by-step grounding in Tamil grammar — the letters, words and rules that make reading and writing Tamil feel natural.',
    description: [
      'Taught in its classical sequence — எழுத்து, சொல் and பொருள் — with every rule explained through everyday examples and practice.',
    ],
    objectives: [
      'Write உயிர், மெய் and உயிர்மெய் letters with confidence',
      'Understand வல்லினம், மெல்லினம் and இடையினம்',
      'Identify noun, verb, வேற்றுமை உருபுகள் and sentence structure',
      'Approach school Tamil examinations with confidence',
    ],
    levelsLabel: 'Stages',
    levels: [
      { label: 'Foundation', detail: 'எழுத்து, உயிர்மெய் combinations and word formation.' },
      { label: 'Grammar core', detail: 'Rules, வேற்றுமை உருபுகள் and sentence structure.' },
      { label: 'Examination practice', detail: 'School syllabus, exercises and revision.' },
    ],
    suitableFor: [
      'School students learning Tamil grammar',
      'Students who want clear explanations of grammar rules',
      'Parents looking for structured grammar coaching',
    ],
  },
  {
    slug: 'tamil-mozhi',
    division: 'academics',
    name: 'தமிழ் மொழி',
    badge: 'Language · Tamil Language',
    tagline: 'Reading, writing and loving the Tamil language.',
    summary:
      'For learners at every stage — build reading fluency, writing confidence and a rich, natural Tamil vocabulary.',
    description: [
      'Lessons combine reading passages, dictation, vocabulary and guided writing, adapted to the learner’s current level.',
    ],
    objectives: [
      'Read Tamil passages aloud fluently',
      'Write neatly and spell correctly',
      'Compose paragraphs, letters and short essays',
      'Speak and express thoughts clearly in Tamil',
    ],
    levelsLabel: 'Stages',
    levels: [
      { label: 'Foundation', detail: 'Letters, reading simple words and sentences.' },
      { label: 'Developing', detail: 'Reading passages, spelling, dictation and short writing.' },
      { label: 'Fluent', detail: 'Comprehension, composition, essays and confident speech.' },
    ],
    suitableFor: [
      'School students strengthening their Tamil',
      'Non-Tamil speakers learning to read and speak Tamil',
      'Adults reconnecting with their mother tongue',
    ],
    image: '/images/course-tamil-mozhi-books.png',
    imageAlt:
      'A stack of cloth-bound books, a blank slate, a brass inkwell and jasmine flowers on a wooden desk',
  },
  {
    slug: 'mathematics-10-12',
    division: 'academics',
    name: 'Mathematics (Classes 10, 11 & 12)',
    badge: 'School level · Classes 10–12',
    tagline: 'School mathematics made clear, from Class 10 through Class 12.',
    summary:
      'Focused coaching for Classes 10, 11 and 12 — building concepts, problem-solving skill and examination confidence.',
    description: [
      'Aligned with the student’s board and textbook, each chapter starts with the idea behind it, followed by worked examples and graded practice.',
    ],
    objectives: [
      'Strengthen core concepts chapter by chapter',
      'Practise graded problems up to examination level',
      'Work through previous-year question papers',
      'Replace mathematics fear with steady confidence',
    ],
    levelsLabel: 'Classes covered',
    levels: [
      { label: 'Class 10', detail: 'Algebra, geometry, trigonometry, mensuration and statistics.' },
      { label: 'Class 11', detail: 'Functions, trigonometry, coordinate geometry and limits.' },
      { label: 'Class 12', detail: 'Matrices, calculus, differential equations and probability.' },
    ],
    suitableFor: [
      'Students of Classes 10, 11 and 12',
      'Students preparing for board examinations',
      'Parents looking for concept-led coaching',
    ],
    image: '/images/course-mathematics.png',
    imageAlt: 'A navy chalkboard with white chalk geometry diagrams, algebra and a geometry box on the ledge',
    featured: true,
  },
  {
    slug: 'engineering-mathematics',
    division: 'academics',
    name: 'Engineering Mathematics',
    badge: 'University level · Engineering',
    tagline: 'University-level mathematics for engineering students.',
    summary:
      'Coaching for engineering students in the Mathematics papers of their degree — conceptual clarity with plenty of problem-solving.',
    description: [
      'Sessions follow the university syllabus — calculus, linear algebra, differential equations, transforms and numerical methods — with practice on exam-pattern problems.',
    ],
    objectives: [
      'Understand engineering calculus and linear algebra',
      'Build a reliable, step-by-step problem-solving approach',
      'Solve university-pattern questions',
      'Revise effectively before semester examinations',
    ],
    levelsLabel: 'Support at every stage',
    levels: [
      { label: 'First year', detail: 'Calculus, matrices, differential equations and vector calculus.' },
      { label: 'Higher semesters', detail: 'Transforms, numerical methods, probability and discrete maths.' },
      { label: 'Exam support', detail: 'Revision and university-level question practice.' },
    ],
    suitableFor: [
      'Undergraduate engineering students',
      'Students who need extra support with a maths paper',
      'Students revising before semester or arrear exams',
    ],
    image: '/images/course-engineering-mathematics.png',
    imageAlt: 'A drafting desk with graph paper, compass, scientific calculator, textbook and a cup of chai',
  },
  {
    slug: 'yoga-special-needs',
    division: 'yoga',
    name: 'Yoga for Children with Special Needs',
    badge: 'Special Program',
    tagline: 'A gentle, welcoming space where every child can move, breathe and feel confident.',
    summary:
      'A supportive yoga program for children with special needs — paced to the child, with gentle movement, breathing, play and relaxation.',
    description: [
      'Sessions are gentle, unhurried and adapted to each child’s comfort and abilities. We learn about the child’s likes and routines from parents before beginning.',
    ],
    objectives: [
      'Comfort and familiarity with gentle movement',
      'Simple, playful breathing exercises',
      'Body awareness and coordination at the child’s pace',
      'Confidence, self-expression and calm',
    ],
    levelsLabel: 'How sessions are shaped',
    levels: [
      { label: 'Paced to the child', detail: 'No rush and no pressure.' },
      { label: 'Gentle and age-appropriate', detail: 'Simple stretches, breathing games and quiet time.' },
      { label: 'Built on encouragement', detail: 'Familiar routines and praise for every effort.' },
    ],
    suitableFor: [
      'Children with special needs who enjoy calm activities',
      'Parents looking for an inclusive, patient activity',
      'Caregivers who want simple practices for home',
    ],
    image: '/images/yoga-studio.png',
    imageAlt:
      'A sunlit yoga room with colourful mats, cushions and yoga blocks laid out on a wooden floor',
    featured: true,
    note: 'Yoga sessions are educational and recreational, not medical or therapeutic treatment. Please consult your child’s doctor or therapist about participation.',
  },
]

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug)
}

export function getCoursesByDivision(division: DivisionId): Course[] {
  return courses.filter((course) => course.division === division)
}

export const featuredCourses: Course[] = courses.filter((course) => course.featured)

export const divisionPages: Record<DivisionId, { href: string; label: string }> = {
  music: { href: '/music', label: 'Music Academy' },
  academics: { href: '/academics', label: 'Academic Education' },
  yoga: { href: '/yoga', label: 'Special Programs' },
}

export function courseDetailHref(course: Course): string {
  return `${divisionPages[course.division].href}#${course.slug}`
}
