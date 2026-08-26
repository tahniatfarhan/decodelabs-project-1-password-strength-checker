/* ============================================================
   Password Strength Checker — evaluation logic
   DecodeLabs Cyber Security Internship — Project 1

   OFFICIAL REQUIREMENTS (from DecodeLabs brief, per README):
     - Check password length
     - Check use of numbers
     - Check symbols
     - Check uppercase letters
     - Display password strength result

   ENHANCEMENTS (additional defensive features):
     - Lowercase detection
     - Character variety scoring
     - Common-password detection (local list only)
     - Repeated-character detection
     - Sequential-pattern detection
     - Estimated entropy approximation
     - Security recommendations

   Scoring rubric:
     Core checks (length>=8, uppercase, lowercase, number, symbol)
     = 5 base checks, plus enhanced analysis modifiers
     Final score mapped to Weak / Medium / Strong
   ============================================================ */

const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggleBtn');
const strengthLabel = document.getElementById('strengthLabel');
const meterFill = document.getElementById('meterFill');
const meterTrack = document.getElementById('meterTrack');
const feedback = document.getElementById('feedback');
const checkItems = document.querySelectorAll('#checks li');
const enhancedItems = document.querySelectorAll('#enhancedChecks li');
const scoreValue = document.getElementById('scoreValue');
const detailLength = document.getElementById('detailLength');
const detailTypes = document.getElementById('detailTypes');
const detailUnique = document.getElementById('detailUnique');
const detailEntropy = document.getElementById('detailEntropy');
const recommendations = document.getElementById('recommendations');
const recList = document.getElementById('recList');

/* Small local common-password list — educational only, never transmitted */
const COMMON_PASSWORDS = [
  'password', '123456', '12345678', 'qwerty', 'abc123', 'monkey', 'master',
  'dragon', '111111', 'baseball', 'iloveyou', 'trustno1', 'sunshine',
  'letmein', 'football', 'shadow', 'michael', 'login', 'starwars',
  'passw0rd', 'hello', 'charlie', 'donald', 'password1', '123456789',
  'qwerty123', '1q2w3e4r', 'admin', 'welcome', 'solo', 'princess',
  'ashley', 'nicole', 'jessica', 'password123', '000000', 'admin123',
  'abcdef', 'abcd1234', '1234', 'p@ssw0rd', 'test', 'test123',
  'changeme', 'secret', 'qazwsx', '654321', '1234567890'
];

const LEVELS = {
  weak:   { color: '#f87171', percent: 25,  label: 'WEAK',   text: 'Weak — this password is easily guessable. See recommendations below.' },
  medium: { color: '#fbbf24', percent: 60,  label: 'MEDIUM', text: 'Medium — meets some criteria but has room for improvement.' },
  strong: { color: '#5eead4', percent: 100, label: 'STRONG', text: 'Strong — meets all core requirements and enhanced checks.' },
};

toggleBtn.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  toggleBtn.textContent = isHidden ? 'hide' : 'show';
  toggleBtn.setAttribute('aria-pressed', String(isHidden));
});

passwordInput.addEventListener('input', evaluate);

function evaluate() {
  const value = passwordInput.value;

  if (value.length === 0) {
    resetUI();
    return;
  }

  /* Core requirement checks (official) */
  const reqs = {
    length: value.length >= 8,
    upper: /[A-Z]/.test(value),
    lower: /[a-z]/.test(value),
    number: /[0-9]/.test(value),
    symbol: /[^A-Za-z0-9]/.test(value),
  };

  /* Character type count */
  const typeCount = [reqs.upper, reqs.lower, reqs.number, reqs.symbol].filter(Boolean).length;

  /* Enhanced checks */
  const hasRepeat = /(.)\1{2,}/.test(value);
  const hasSequence = detectSequence(value);
  const isCommon = COMMON_PASSWORDS.includes(value.toLowerCase());
  const uniqueChars = new Set(value).size;

  const enhanced = {
    variety: typeCount >= 3,
    noRepeat: !hasRepeat,
    noSequence: !hasSequence,
    notCommon: !isCommon,
    longEnough: value.length >= 12,
  };

  /* Update requirement check UI */
  checkItems.forEach(item => {
    const key = item.dataset.req;
    const passed = reqs[key];
    item.classList.toggle('ok', passed);
    item.querySelector('.mark').textContent = passed ? '●' : '○';
  });

  enhancedItems.forEach(item => {
    const key = item.dataset.req;
    const passed = enhanced[key];
    item.classList.toggle('ok', passed);
    item.querySelector('.mark').textContent = passed ? '●' : '○';
  });

  /* Score calculation */
  const coreScore = Object.values(reqs).filter(Boolean).length; // 0-5
  const enhancedScore = Object.values(enhanced).filter(Boolean).length; // 0-5

  /* Weighted score out of 100 */
  const baseScore = (coreScore / 5) * 60; // Core is 60% of score
  const bonusScore = (enhancedScore / 5) * 30; // Enhanced is 30%
  const lengthBonus = Math.min(value.length / 20, 1) * 10; // Length bonus 10%
  const totalScore = Math.round(Math.min(baseScore + bonusScore + lengthBonus, 100));

  /* Penalty for common passwords */
  const finalScore = isCommon ? Math.min(totalScore, 15) : totalScore;

  /* Entropy estimation */
  let poolSize = 0;
  if (reqs.lower) poolSize += 26;
  if (reqs.upper) poolSize += 26;
  if (reqs.number) poolSize += 10;
  if (reqs.symbol) poolSize += 33;
  const entropy = poolSize > 0 ? Math.round(value.length * Math.log2(poolSize)) : 0;

  /* Update detail cards */
  detailLength.textContent = value.length;
  detailTypes.textContent = typeCount + '/4';
  detailUnique.textContent = uniqueChars;
  detailEntropy.textContent = entropy + ' bits';

  /* Update score display */
  scoreValue.textContent = finalScore;

  /* Classify */
  let level;
  if (finalScore <= 35) level = 'weak';
  else if (finalScore <= 70) level = 'medium';
  else level = 'strong';

  render(level);
  generateRecommendations(reqs, enhanced, value, isCommon, hasRepeat, hasSequence);
}

function detectSequence(pw) {
  const lower = pw.toLowerCase();
  const sequences = [
    'abcdefghijklmnopqrstuvwxyz',
    'zyxwvutsrqponmlkjihgfedcba',
    '01234567890',
    '09876543210',
    'qwertyuiop',
    'asdfghjkl',
    'zxcvbnm',
  ];
  for (const seq of sequences) {
    for (let i = 0; i <= seq.length - 3; i++) {
      if (lower.includes(seq.substring(i, i + 3))) return true;
    }
  }
  return false;
}

function generateRecommendations(reqs, enhanced, value, isCommon, hasRepeat, hasSequence) {
  const recs = [];

  if (isCommon) recs.push('This is a commonly known password — change it immediately.');
  if (!reqs.length) recs.push('Use at least 8 characters. Longer passwords are significantly harder to crack.');
  if (!reqs.upper) recs.push('Add uppercase letters (A–Z) to increase complexity.');
  if (!reqs.lower) recs.push('Add lowercase letters (a–z).');
  if (!reqs.number) recs.push('Include at least one digit (0–9).');
  if (!reqs.symbol) recs.push('Add a special character (!@#$%^&*) for stronger defense.');
  if (hasRepeat) recs.push('Avoid repeating the same character three or more times (e.g., "aaa").');
  if (hasSequence) recs.push('Avoid sequential patterns (e.g., "abc", "123", "qwerty").');
  if (!enhanced.longEnough) recs.push('Consider using 12+ characters — length is one of the strongest defenses.');
  if (value.length >= 8 && Object.values(reqs).every(Boolean) && recs.length === 0) {
    recs.push('Good password hygiene. Consider using a passphrase or password manager for even stronger security.');
  }

  if (recs.length > 0) {
    recommendations.style.display = 'block';
    recList.innerHTML = recs.map(r => '<li>' + r + '</li>').join('');
  } else {
    recommendations.style.display = 'none';
  }
}

function render(level) {
  const { color, percent, label, text } = LEVELS[level];
  strengthLabel.textContent = label;
  strengthLabel.className = 'strength-' + level;
  meterFill.style.width = percent + '%';
  meterFill.style.background = color;
  meterTrack.setAttribute('aria-valuenow', String(percent));
  feedback.textContent = text;
}

function resetUI() {
  strengthLabel.textContent = '\u2014 idle \u2014';
  strengthLabel.className = '';
  meterFill.style.width = '0%';
  meterFill.style.background = '#232c45';
  meterTrack.setAttribute('aria-valuenow', '0');
  feedback.textContent = 'Start typing to see a live evaluation. Nothing you type here is stored, logged, or sent anywhere \u2014 everything runs in this browser tab.';
  scoreValue.textContent = '\u2014';
  detailLength.textContent = '0';
  detailTypes.textContent = '0/4';
  detailUnique.textContent = '0';
  detailEntropy.textContent = '0 bits';
  recommendations.style.display = 'none';
  recList.innerHTML = '';

  checkItems.forEach(item => {
    item.classList.remove('ok');
    item.querySelector('.mark').textContent = '○';
  });
  enhancedItems.forEach(item => {
    item.classList.remove('ok');
    item.querySelector('.mark').textContent = '○';
  });
}
