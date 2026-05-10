// Grade points for Nigerian 5.0 system
export const GRADE_POINTS = { A: 5.0, B: 4.0, C: 3.0, D: 2.0, E: 1.0, F: 0.0 };

export const CLASSIFICATIONS = [
  { min: 4.50, max: 5.00, label: 'First Class Honours', short: '1st Class', color: 'var(--cls-first)', hex: '#34d399', emoji: '🥇', cls: 'cls-first' },
  { min: 3.50, max: 4.49, label: 'Second Class Upper', short: '2:1 (Upper)', color: 'var(--cls-upper)', hex: '#60a5fa', emoji: '🥈', cls: 'cls-upper' },
  { min: 2.40, max: 3.49, label: 'Second Class Lower', short: '2:2 (Lower)', color: 'var(--cls-lower)', hex: '#fbbf24', emoji: '🥉', cls: 'cls-lower' },
  { min: 1.50, max: 2.39, label: 'Third Class', short: '3rd Class', color: 'var(--cls-third)', hex: '#fb923c', emoji: '📘', cls: 'cls-third' },
  { min: 1.00, max: 1.49, label: 'Pass', short: 'Pass', color: 'var(--cls-pass)', hex: '#f87171', emoji: '📄', cls: 'cls-pass' },
  { min: 0.00, max: 0.99, label: 'Fail', short: 'Fail', color: 'var(--cls-fail)', hex: '#6b7280', emoji: '❌', cls: 'cls-fail' },
];

export const SEMESTER_NAMES = [
  '100L — 1st Semester', '100L — 2nd Semester',
  '200L — 1st Semester', '200L — 2nd Semester',
  '300L — 1st Semester', '300L — 2nd Semester',
  '400L — 1st Semester', '400L — 2nd Semester',
  '500L — 1st Semester', '500L — 2nd Semester',
];

export const FAQS = [
  { 
    q: 'How is my GPA calculated exactly?', 
    a: 'Your Grade Point Average (GPA) is determined by dividing your Total Quality Points by your Total Credit Units for a semester. Quality Points are calculated by multiplying the credit units of a course by the Grade Point equivalent of your score (A=5, B=4, C=3, D=2, E=1, F=0). For example, scoring an A in a 3-unit course yields 15 Quality Points (3 x 5).' 
  },
  { 
    q: 'What is the difference between GPA and CGPA?', 
    a: 'GPA represents your academic performance for a single, specific semester. CGPA (Cumulative Grade Point Average) is an ongoing average of your performance across ALL completed semesters. It is calculated by dividing your total cumulative Quality Points by your total cumulative Credit Units since 100 Level.' 
  },
  { 
    q: 'What CGPA is required to graduate with a First Class?', 
    a: 'In the standard Nigerian 5.0 grading system used by FUTA and most universities, you need a minimum CGPA of 4.50 to graduate with First Class Honours. Second Class Upper is 3.50 - 4.49, Second Class Lower is 2.40 - 3.49, and Third Class is 1.50 - 2.39.' 
  },
  { 
    q: 'How can I predict my future CGPA?', 
    a: 'Use our built-in GPA Projector! Simply input your target GPA and the total credit units for your upcoming semester. The projector will analyze your currently saved data and instantly calculate what your new CGPA will be, helping you set realistic goals.' 
  },
  { 
    q: 'Is this calculator accurate for my university?', 
    a: 'Yes, absolutely. This calculator strictly adheres to the standard 5-point grading system approved by the National Universities Commission (NUC). It is perfectly accurate for FUTA, UNILAG, UI, OAU, UNIBEN, and almost all other Nigerian universities.' 
  },
  { 
    q: 'What happens if I make a mistake while entering grades?', 
    a: 'No problem! You can easily edit any course unit, score, or grade inline. Your GPA and CGPA will instantly recalculate in real-time. If you want to start fresh, simply click the trash icon or the "Clear Semester" button.' 
  },
  { 
    q: 'Where is my data saved? Is it secure?', 
    a: 'Your privacy is 100% guaranteed. This application runs entirely in your browser. Your grades and course history are stored securely in your device\'s local storage. We do not use servers, databases, or tracking, meaning nobody else can ever see your data.' 
  },
  { 
    q: 'How can I save a backup of my results?', 
    a: 'To keep a permanent copy, use the "Export" button located in the top navigation bar. This will format your entire academic history into a clean, printable document that you can save as a PDF for your personal records.' 
  },
  {
    q: 'How do carryovers affect my CGPA?',
    a: 'When you fail a course (score below 40 or 45 depending on the university), it results in 0 Quality Points for that course, but the Credit Units are still added to your Total Credit Units. When you retake the course, the new Credit Units and new Quality Points are added again to your cumulative totals. This is why carryovers significantly reduce your CGPA.'
  },
  {
    q: 'Are SIWES and IT graded?',
    a: 'Yes! In FUTA and most universities, the Student Industrial Work Experience Scheme (SIWES) or IT is heavily weighted—often carrying up to 6 or 15 credit units depending on the duration. Securing an A in your IT semester can cause a massive positive spike in your CGPA.'
  },
  {
    q: 'What is the Dean\'s List?',
    a: 'The Dean\'s List is a prestigious academic award given to students who achieve an exceptional GPA (usually 4.00 or 4.50 and above) in a single academic year. Maintaining First Class or strong Second Class Upper grades consistently will usually qualify you.'
  },
  {
    q: 'Can I delete a saved semester if I made a mistake?',
    a: 'Absolutely. You can navigate to any saved semester via the tabs and use the "Clear Semester" button to delete it completely. The calculator will automatically recalculate your CGPA across the remaining semesters.'
  },
  {
    q: 'Does this calculator round up my CGPA?',
    a: 'The calculator displays your CGPA to two decimal places without altering the mathematical truth of your grades, strictly following standard NUC computational rules. Note that universities typically do not "round up" a 4.49 to a 4.50 for classification purposes.'
  }
];

export function getClassification(cgpa) {
  return CLASSIFICATIONS.find(c => cgpa >= c.min && cgpa <= c.max) || null;
}

export function scoreToGrade(score) {
  if (score >= 70) return 'A';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C';
  if (score >= 45) return 'D';
  if (score >= 40) return 'E';
  return 'F';
}

export function gpaClass(gpa) {
  if (gpa >= 4.50) return 'cls-first';
  if (gpa >= 3.50) return 'cls-upper';
  if (gpa >= 2.40) return 'cls-lower';
  if (gpa >= 1.50) return 'cls-third';
  if (gpa >= 1.00) return 'cls-pass';
  return 'cls-fail';
}

export function gpaColorHex(gpa) {
  if (gpa >= 4.50) return '#34d399';
  if (gpa >= 3.50) return '#60a5fa';
  if (gpa >= 2.40) return '#fbbf24';
  if (gpa >= 1.50) return '#fb923c';
  if (gpa >= 1.00) return '#f87171';
  return '#6b7280';
}

export function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}
