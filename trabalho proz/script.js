let currentUser = "";

function login(event){
  event.preventDefault();
  const user = document.getElementById("user").value;
  const pass = document.getElementById("password").value;
  if(user==="Tomaz" && pass==="1234"){
    currentUser = user;
    document.getElementById("welcome-msg").textContent = currentUser;
    openDashboard();
  } else {
    alert("Usuário ou senha incorretos.");
  }
}

function recover(event){
  event.preventDefault();
  alert("Um link de recuperação foi enviado para " + document.getElementById("email").value);
  showLogin();
}

function register(event){
  event.preventDefault();
  currentUser = document.getElementById("newuser").value;
  document.getElementById("welcome-msg").textContent = currentUser;
  alert("Conta criada com sucesso!");
  openDashboard();
}

function setScreen(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}
function showLogin(){ setScreen("login-screen"); }
function showForgot(){ setScreen("forgot-screen"); }
function showRegister(){ setScreen("register-screen"); }

function openDashboard(){
  setScreen("dashboard-screen");
  createChart();
}

function createChart(){
  const ctx = document.getElementById('balanceChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
      datasets: [{
        label: 'Gastos Mensais',
        data: [1200, 950, 800, 1450, 900, 1100],
        backgroundColor: '#1052b6'
      }]
    },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
  });
}

document.getElementById("pix")?.addEventListener("click", () => alert("Iniciando Pix..."));
document.getElementById("transfer")?.addEventListener("click", () => alert("Iniciando Transferência..."));
document.getElementById("payment")?.addEventListener("click", () => alert("Iniciando Pagamento..."));
document.getElementById("invest")?.addEventListener("click", () => alert("Abrindo Investimentos..."));
document.querySelectorAll(".widget").forEach((widget,index)=>{
  const mensagens=["Workshops: Participe de eventos","Investimentos Populares","Indique e Ganhe","Segurança","Cripto"];
  widget.addEventListener("click",()=>alert(mensagens[index]));
});
document.querySelector(".credit-card")?.addEventListener("click",()=>alert("Cartão Cyberbank\nLimite: R$ 5.000,00"));
document.querySelector(".debit-card")?.addEventListener("click",()=>alert("Cartão Débito\nSaldo disponível: R$ 8.200"));
document.querySelector(".upgrade")?.addEventListener("click",()=>alert("Plano Pro ativado!"));

// Olho animado
const balanceEl = document.getElementById("accountBalance");
const toggleBtn = document.getElementById("toggleBalance");
let visible = true;

toggleBtn.addEventListener("click", () => {
  toggleBtn.style.animation = "eyeBlink 0.5s ease";
  setTimeout(() => {
    visible = !visible;
    balanceEl.textContent = visible ? "R$ 12.340,50" : "••••••";
    toggleBtn.textContent = visible ? "👁️" : "👁️‍🗨️";
    toggleBtn.style.animation = "";
  }, 250);
});
