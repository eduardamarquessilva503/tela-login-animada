const signInButton = document.getElementById('signIn');
const signUpButton = document.getElementById('signUp');
const card = document.getElementById('card');

// Remove a classe para mostrar o Login
signInButton.addEventListener('click', () => {
    card.classList.remove('cadastro-active');
});

// Adiciona a classe para mostrar o Cadastro
signUpButton.addEventListener('click', () => {
    card.classList.add('cadastro-active');
});

// --- Lógica do Efeito 3D com o Mouse ---
document.addEventListener('mousemove', (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 30; 
    let yAxis = (window.innerHeight / 2 - e.pageY) / 30;
    
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Reseta a posição quando o mouse sai da tela
document.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    card.style.transition = `transform 0.5s ease`; 
});

document.addEventListener('mouseenter', () => {
    card.style.transition = `none`; 
});