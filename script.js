// Gerenciador do Formulário de Postagem
document.getElementById('postForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Impede a página de recarregar

    // Coleta dos dados digitados
    const title = document.getElementById('postTitle').value;
    const category = document.getElementById('postCategory').value;
    const description = document.getElementById('postDescription').value;
    const mediaFile = document.getElementById('postMedia').files[0];

    if (!mediaFile) return;

    // Converte o arquivo de foto/vídeo carregado localmente em uma URL temporária legível pelo navegador
    const mediaURL = URL.createObjectURL(mediaFile);
    const isVideo = mediaFile.type.startsWith('video/');

    // Define a classe do badge com base no curso selecionado
    let badgeClass = 'badge-farmacia';
    if (category === 'Estética') badgeClass = 'badge-estetica';
    if (category === 'Enfermagem') badgeClass = 'badge-enfermagem';

    // Criação do elemento HTML do novo Card
    const newCard = document.createElement('div');
    newCard.classList.add('post-card');
    newCard.setAttribute('data-category', category);

    // Estrutura de mídia (se for vídeo usa a tag <video>, se for foto usa <img>)
    let mediaHTML = `<img src="${mediaURL}" alt="Imagem do Post">`;
    if (isVideo) {
        mediaHTML = `<video src="${mediaURL}" controls></video>`;
    }

    // Montagem interna do card
    newCard.innerHTML = `
        <div class="media-placeholder">
            ${mediaHTML}
        </div>
        <div class="post-content">
            <span class="badge ${badgeClass}">${category}</span>
            <h3>${title}</h3>
            <p>${description}</p>
            <span class="post-date">Postado Agora</span>
        </div>
    `;

    // Insere o novo post no topo do Grid de posts
    const blogGrid = document.getElementById('blogGrid');
    blogGrid.insertBefore(newCard, blogGrid.firstChild);

    // Limpa o formulário e rola a tela de volta para o feed do blog
    document.getElementById('postForm').reset();
    window.location.hash = '#blog';
});

// Lógica de Filtros do Blog (Filtrar por Curso)
function filtrarPosts(categoria) {
    // Altera a classe ativa dos botões de filtro
    const botoes = document.querySelectorAll('.filter-btn');
    botoes.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Mostra ou esconde os cards baseado no atributo 'data-category'
    const cards = document.querySelectorAll('.post-card');
    cards.forEach(card => {
        const categoryAttr = card.getAttribute('data-category');
        if (categoria === 'todos' || categoryAttr === categoria) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}