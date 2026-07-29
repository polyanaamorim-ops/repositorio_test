// Dados dos posts do Blog
const posts = [
    {
        id: 1,
        title: "As Habilidades Mágicas de Cleo, Drica e Rikki",
        summary: "Cada sereia tem um poder único controlado pela água. Veja o que cada uma consegue fazer!",
        content: "Além de ganharem caudas de sereia quando entram em contato com a água, as garotas têm poderes incríveis:<br><br><b>Cleo:</b> Consegue moldar e mover a água.<br><b>Rikki:</b> Consegue aquecer e ferver a água.<br><b>Drica (Emma):</b> Consegue congelar a água em segundos!"
    },
    {
        id: 2,
        title: "O Mistério da Piscina da Lua na Ilha Mako",
        summary: "Como um passeio aparentemente inofensivo transformou a vida das três garotas para sempre.",
        content: "Localizada dentro do vulcão inativo da Ilha Mako, a Piscina da Lua é a fonte da magia das sereias. Quando a lua cheia passa por cima do vulcão, qualquer garota que estiver na água é transformada em sereia!"
    },
    {
        id: 3,
        title: "O Perigo da Lua Cheia",
        summary: "Por que as garotas devem evitar olhar diretamente para a lua cheia?",
        content: "A lua cheia não traz apenas magia, traz também confusão! Quando uma das garotas olha para a lua cheia (ou para o seu reflexo), ela entra num estado hipnótico e perde o controle de seus poderes e ações até a lua se pôr."
    }
];

// Função para renderizar os posts na tela
function carregarPosts() {
    const container = document.getElementById('blog-posts');
    container.innerHTML = '';

    posts.forEach(post => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <div>
                <h3>${post.title}</h3>
                <p>${post.summary}</p>
            </div>
            <button onclick="abrirModal(${post.id})">Ler Mais ✨</button>
        `;

        container.appendChild(card);
    });
}

// Funções do Modal
const modal = document.getElementById('post-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-btn');

function abrirModal(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        modalTitle.innerText = post.title;
        modalBody.innerHTML = `<p>${post.content}</p>`;
        modal.style.display = 'flex';
    }
}

closeBtn.onclick = () => {
    modal.style.display = 'none';
};

window.onclick = (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

// Inicializa o blog
carregarPosts();