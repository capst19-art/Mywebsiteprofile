// ACTIVE NAVBAR LINK ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
      let current = "";

      sections.forEach((sec) => {
            const top = window.scrollY;
            const offset = sec.offsetTop - 150;
            const height = sec.offsetHeight;

            if (top >= offset && top < offset + height) {
                  current = sec.getAttribute("id");
            }
      });

      navLinks.forEach((a) => {
            a.classList.remove("active");

            if (a.getAttribute("href") === `#${current}`) {
                  a.classList.add("active");
            }
      });
});

// Select elements
const calculatorWrap = document.querySelector('.wrap');
const calcBtn = document.querySelector('button'); // "Use Calculator" button
const closeBtn = document.querySelector('.close-calculator');

// Show calculator on button click
calcBtn.addEventListener('click', () => {
    calculatorWrap.style.display = 'block';
});

// Hide calculator on close button click
closeBtn.addEventListener('click', () => {
    calculatorWrap.style.display = 'none';
});

(function(){
  const resultEl = document.getElementById('result');
  const keys = document.getElementById('keys');

  let expr = '';
  let lastResult = null;

  function sanitizeForEval(s){
    // allow digits, operators, parentheses, dot, percent and spaces only
    if (!/^[0-9+\-*/().%\s]*$/.test(s)) return null;
    return s;
  }

  function formatDisplay(s){
    return s || '0';
  }

  function setExpr(v){
    expr = v;
    resultEl.textContent = formatDisplay(expr);
  }

  function handleInput(value){
    // append value intelligently
    if (value === '%'){
      // convert percent e.g. 50% -> (50/100)
      expr += '%';
    } else {
      expr += value;
    }
    setExpr(expr);
  }

  function backspace(){
    if (!expr) return;
    expr = expr.slice(0,-1);
    setExpr(expr);
  }

  function allClear(){ expr=''; setExpr(''); lastResult = null }

  function evaluateExpression(){
    const sanitized = sanitizeForEval(expr.replace(/×/g,'*').replace(/÷/g,'/'));
    if (sanitized === null) { resultEl.textContent = 'Error'; return }

    try {
      // Convert % occurrences: replace number% with (number/100)
      const withPercent = sanitized.replace(/(\d+\.?\d*)%/g, '($1/100)');
      // Use Function to evaluate safely-ish after sanitization
      const fn = new Function('return ' + withPercent);
      const val = fn();
      if (Number.isFinite(val)){
        lastResult = val;
        expr = String(val);
        setExpr(expr);
      } else {
        resultEl.textContent = 'Error';
      }
    } catch(e){
      resultEl.textContent = 'Error';
    }
  }

  keys.addEventListener('click', (e)=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const act = btn.dataset.action; const val = btn.dataset.value;
    if (act === 'clear') allClear();
    else if (act === 'back') backspace();
    else if (act === 'eval') evaluateExpression();
    else if (val !== undefined) handleInput(val);
  });

  // Keyboard support
  window.addEventListener('keydown', (e)=>{
    if (e.key >= '0' && e.key <= '9') return handleInput(e.key);
    if (e.key === '.') return handleInput('.');
    if (['+','-','/','*','(',')'].includes(e.key)) return handleInput(e.key);
    if (e.key === '%') return handleInput('%');
    if (e.key === 'Enter') { e.preventDefault(); return evaluateExpression(); }
    if (e.key === 'Backspace') return backspace();
    if (e.key === 'Escape') return allClear();
  });

  // initialize
  setExpr('');

})();
