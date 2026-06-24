const passwordEl = document.getElementById('password');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const historyList = document.getElementById('historyList');

const upper = document.getElementById('upper');
const lower = document.getElementById('lower');
const numbers = document.getElementById('numbers');
const symbols = document.getElementById('symbols');

let history = [];

function generatePassword() {
  const length = parseInt(lengthSlider.value);
  let chars = '';
  
  if (upper.checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (lower.checked) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (numbers.checked) chars += '0123456789';
  if (symbols.checked) chars += '!@#$%^&*()_+[]{}<>?';

  if (chars === '') {
    passwordEl.textContent = "Selecione pelo menos uma opção!";
    return;
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  passwordEl.textContent = password;
  updateStrength(password);
  addToHistory(password);
}

function updateStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const percentage = (score / 5) * 100;
  strengthBar.style.width = `${percentage}%`;

  if (score <= 2) {
    strengthBar.style.background = '#ff3366';
    strengthText.textContent = 'FORÇA: FRACA';
  } else if (score <= 3) {
    strengthBar.style.background = '#ffaa00';
    strengthText.textContent = 'FORÇA: MÉDIA';
  } else {
    strengthBar.style.background = '#00ff88';
    strengthText.textContent = 'FORÇA: FORTE';
  }
}

function addToHistory(password) {
  history.unshift(password);
  if (history.length > 5) history.pop();

  historyList.innerHTML = '';
  history.forEach(pw => {
    const div = document.createElement('div');
    div.className = 'history-item';
    div.textContent = pw;
    div.onclick = () => {
      passwordEl.textContent = pw;
      updateStrength(pw);
    };
    historyList.appendChild(div);
  });
}

function copyPassword() {
  const password = passwordEl.textContent;
  if (password && password !== "Gerando...") {
    navigator.clipboard.writeText(password).then(() => {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = 'COPIADO!';
      copyBtn.style.background = '#00ff88';
      
      setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.background = '';
      }, 2000);
    });
  }
}

// Eventos
lengthSlider.addEventListener('input', () => {
  lengthValue.textContent = lengthSlider.value;
});

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

// Gerar senha inicial
window.onload = () => {
  generatePassword();
};
