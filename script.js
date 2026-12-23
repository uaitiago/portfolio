// Idioma e filtro iniciais
let lang = 'pt';
let filter = 'all';
// Links dos vídeos do portfólio
const videos = {
    gaming: 'https://www.youtube.com/embed/16R1bPJV7pk',
    shorts: 'https://www.youtube.com/embed/plmLUw3uuBc',
    commercial: 'https://www.youtube.com/embed/s1VKH9jiX78',
    faceless: 'https://www.youtube.com/embed/DyCoIBFJp4U',
    events: '',
    realestate: 'https://www.youtube.com/embed/YphPeIM_gdI',
    longform: 'https://www.youtube.com/embed/ZzDK7iKHKPQ'
};

// Projetos: categoria, título PT, título EN, descrição PT, descrição EN, cor e ícone.

const data = [
    // 01 - Gameplay
    [
        'gaming',
        'Gaming & Gameplay',
        'Gaming & Gameplay',
        'Highlights, montagens, memes e cortes de lives.',
        'Highlights, montages, memes and stream clips.',
        '#673ab7',
        '🎮',
        videos.gaming
    ],

    // 02 - Reels, Shorts e TikTok
    [
        'social',
        'Reels, Shorts & TikTok',
        'Reels, Shorts & TikTok',
        'Cortes dinâmicos e legendas animadas.',
        'Dynamic cuts and animated captions.',
        '#a33758',
        '▣',
        videos.shorts
    ],

    // 03 - Publicidade
    [
        'commercial',
        'Vídeos publicitários',
        'Commercial Videos',
        'Conteúdo promocional para marcas e produtos.',
        'Promotional content for brands and products.',
        '#a55b29',
        '◈',
        videos.commercial
    ],

    // 04 - Canal Dark
    [
        'youtube',
        'Canais Dark',
        'Faceless YouTube',
        'Storytelling, curiosidades e imagens de apoio.',
        'Storytelling, documentaries and B-roll.',
        '#235f8d',
        '◎',
        videos.faceless
    ],

    // 05 - Eventos
    [
        'film',
        'Eventos & Filmmaking',
        'Events & Filmmaking',
        'Retrospectivas e edição cinematográfica.',
        'Event recaps and cinematic editing.',
        '#8b673c',
        '◉',
        videos.events
    ],

    // 06 - Imobiliário
    [
        'commercial',
        'Mercado imobiliário',
        'Real Estate',
        'Apresentação de imóveis e ambientes.',
        'Property tours and interiors.',
        '#36776c',
        '⌂',
        videos.realestate
    ],

    // 07 - YouTube
    [
        'youtube',
        'YouTube — Vídeos longos',
        'YouTube — Long Form',
        'Vlogs, tutoriais e entretenimento.',
        'Vlogs, tutorials and entertainment.',
        '#9c3d36',
        '▶',
        videos.longform
    ]
];


// Alterna o idioma
function setLang(l) {
    lang = l;
    render();
}

// Atualiza o conteúdo da página
function render() {
    const pt=lang==='pt';
    document.documentElement.lang=pt?'pt-BR':'en';
    document.getElementById('pt').className=pt?'active':'';
    document.getElementById('en').className=pt?'':'active';
    document.getElementById('main').innerHTML = `
        <section class="hero">
        <small>● ${pt?'DISPONÍVEL PARA FREELAS':'AVAILABLE FOR FREELANCE'}</small>
        <h1>TIAGO<br>ANTÔNIO<span class="accent">.</span>
        </h1>
        <small>VIDEO EDITOR / FILMMAKER</small>
        <h2>${pt?'Sua ideia. Meu próximo corte.':'Your vision. My next cut.'}</h2>
        <p>${pt?'Edição criativa para gamers, criadores de conteúdo, empresas e marcas.':'Creative editing for gamers, content creators, businesses and brands.'}</p>
        <a class="btn primary" href="#work">${pt?'Explorar serviços':'Explore services'}</a> <a class="btn" href="#contact">${pt?'Vamos conversar':'Let’s talk'}</a>
        <p>Goiânia, Brazil · ${pt?'Atendimento remoto':'Worldwide remote work'}</p>
        </section>
        <section id="work">
        <small>01 / PORTFOLIO</small>
        <h2>${pt?'Conteúdo para cada projeto.':'Content for every project.'}</h2>
        <div class="filters">${[['all',pt?'Todos':'All'],
    ['gaming','Gaming'],
    ['social','Social Media'],
    ['youtube','YouTube'],
    ['commercial',pt?'Comercial':'Commercial'],
    ['film','Filmmaking']].map(([v,t])=>`<button class="${filter===v?'active':''}" onclick="filter='${v}';render()">${t}</button>`).join('')}</div>
        <div class="grid">${data.filter(d=>filter==='all'||d[0]===filter).map(d=>`<article class="card">
        
${d[7] ? `
    <div class="video-container ${d[0] === 'social' ? 'vertical' : 'horizontal'}">
        <iframe
            src="${d[7]}"
            title="${d[pt ? 1 : 2]}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowfullscreen>
        </iframe>
    </div>
` : `
    <div class="thumb"
         style="background:linear-gradient(135deg,${d[5]},#101117)">
        ${d[6]}
    </div>
`}

        <div class="info">
        <h3>${d[pt?1:2]}</h3>
        <p>${d[pt?3:4]}</p>
        </div>
        </article>`).join('')}</div>
        <p>${pt?'Categorias de serviços. Vídeos demonstrativos em preparação.':'Service categories. Demo videos in preparation.'}</p>
        </section>
        <section>
        <small>02 / ${pt?'SOBRE MIM':'ABOUT ME'}</small>
        <h2>${pt?'Criatividade encontra tecnologia.':'Creativity meets technology.'}</h2>
        <p>${pt?'Sou Tiago Antônio, editor de vídeo com interesse em tecnologia, games, ciência e produção audiovisual. Minha proposta é combinar criatividade e conhecimento técnico para produzir conteúdos dinâmicos e personalizados.':'I’m Tiago Antônio, a video editor passionate about technology, gaming, science and audiovisual production. I combine creativity and technical knowledge to produce dynamic, tailored content.'}</p>
        </section>
        <section class="contact" id="contact">
        <small>03 / ${pt?'CONTATO':'CONTACT'}</small>
        <h2>${pt?'Vamos criar algo juntos?':'Let’s create something together?'}</h2>
        <p>${pt?'Disponível para projetos pontuais e parcerias recorrentes.':'Available for one-time projects and ongoing collaborations.'}</p>
        
        <a
            class="btn primary"
            href="https://wa.me/5562981827344"
            target="_blank"
            rel="noopener noreferrer"
        >
            WhatsApp ↗
        </a>
        <a
            class="btn"
            href="https://instagram.com/uai.tiago"
            target="_blank"
            rel="noopener noreferrer"
        >
            Instagram ↗
        </a>

        <a
            class="btn"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=tiago.antonio281@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
        >
            E-mail ↗
        </a>
        </section>
        <footer>© 2026 TIAGO ANTÔNIO · VIDEO EDITOR & FILMMAKER</footer>`;
}

// Carregamento inicial
render();
