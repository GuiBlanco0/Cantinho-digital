/* =========================================================
   1. SUAS FOTOS
   -----------------------------------------------------------
   Edite esta lista para adicionar, remover ou trocar fotos.

   - src   : caminho da imagem (coloque os arquivos na pasta /images)
   - date  : data que aparece no verso do card
   - caption: legenda curta que aparece embaixo da foto (frente)
   - note  : o texto que aparece no verso (até ~10 linhas)

   Enquanto a imagem não existir, o card mostra um espaço reservado
   avisando o caminho esperado — assim dá pra montar o site antes
   de ter todas as fotos prontas.
========================================================= */
const PHOTOS = [
  {
    src: "images/Carros.jpeg",
    date: "25 de Julho de 2026",
    caption: "A coisa mais linda, era você",
    note: "Adorei o fato da gente ter se adiantado demais em ir nesse evento, a gente ficou juntos no carro, conversando e simplesmente aproveitando a companhia um do outro. Me lembro de ver vários carros lindos e legais, mas o verdadeiro motivo da minha felicidade, estava em todas as fotos, mesmo com carros diferentes..."
  },
  {
    src: "images/Graal.jpeg",
    date: "29 de Julho de 2026",
    caption: "Com você, qualquer lugar fica perfeito",
    note: "A gente resolveu voltar para o GRAAL que a gente tinha ido antes, e eu NUNCA tinha imaginado ter um date num POSTO DE GASOLINA. E mesmo assim, foi perfeito. Foi perfeito porque você estava lá."
  },
  {
    src: "images/lib1.jpeg",
    date: "01 de Agosto de 2026",
    caption: "Perdi a postura de malandro",
    note: "Aqui eu já tinha me entregado, virei completamente seu, assumidamente te amando e te querendo sempre perto de mim. Você tentou me enganar e pagar a conta, mas jamais pagará enquanto eu tiver, quando eu não tiver, eu te falo e a gente se resolve. Mas sempre que eu puder, eu vou te tratar como minha princesa."
  },
  {
    src: "images/Lib 2.jpeg",
    date: "01 de Agosto de 2026",
    caption: "Fofinhos num coração fofo",
    note: "A gente estava procurando a cabine pra tirar foto, e mentiram pra gente sobre o lugar. Aqui a gente já tinha tomado o golpe de R$1 por aluno da sala daquele malandro. Ainda bem que a gente não sai de casa, porque definitivamente somos os otários"
  },
  {
    src: "images/lib3.jpeg",
    date: "01 de Agosto de 2026",
    caption: "Só porque ficamos lindos",
    note: "Achamos a cabine de fotos e as fotos ficaram MARAVILHOSAS! Não tenho elas aqui, mas tenho essa, em que eu fiquei Ok! e você ficou maravilhosamente absurda como a deusa grega egípcia que você é."
  },
  {
    src: "images/dentes.jpeg",
    date: "07 de agosto de 2026",
    caption: "Entrou pra familia",
    note: "Depois de um pouco de insitência da minha parte, você conheceu minha família, e então passamos a ficar cada vez mais juntos, e cada vez mais próximos. Ficamos na minha casa, dormimos, assistimos filmes, jogamos e muito mais na verdade. Meu deus eu te amo tanto!"
  },
  {
    src: "images/shop.jpeg",
    date: "08 de agosto de 2026",
    caption: "Filme extremamente nojento!",
    note: "A gente foi no Patties que você tinha comentado comigo sobre, e realmente é muito bom! A gente passou o dia juntos e simplesmente foi uma delícia. Pena que o filme fez os dois ficarmos meio enjoados porque pqp que filme nojento do krl"
  },
];

/* =========================================================
   2. RENDERIZAÇÃO DOS CARDS DE FOTO
========================================================= */
function createPhotoCard(photo){
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-face card-front">
        <div class="card-tape"></div>
        <div class="card-photo-wrap">
          <img src="${photo.src}" alt="${photo.caption}">
          <div class="card-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="3" y="5" width="18" height="14" rx="1.5"/>
              <circle cx="9" cy="10.5" r="1.6"/>
              <path d="M3 16.5l5-4.5 3.5 3 3-2.5L21 16.5"/>
            </svg>
            <span>coloque a foto em<br>${photo.src}</span>
          </div>
        </div>
        <p class="card-caption">${photo.caption}</p>
      </div>

      <div class="card-face card-back">
        <p class="card-back-date">${photo.date}</p>
        <p class="card-back-text">${photo.note}</p>
      </div>
    </div>
  `;

  // Se a imagem não carregar (ainda não foi adicionada), mostra o placeholder
  const wrap = card.querySelector(".card-photo-wrap");
  const img = card.querySelector("img");
  img.addEventListener("error", () => wrap.classList.add("no-image"));

  return card;
}

function renderGallery(){
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";
  PHOTOS.forEach(photo => gallery.appendChild(createPhotoCard(photo)));
}

/* =========================================================
   3. CARTAS (salvas no localStorage do navegador)
   -----------------------------------------------------------
   Obs: como é tudo local (sem servidor), as cartas ficam guardadas
   apenas neste navegador/computador. Se abrir o site em outro
   dispositivo, elas não aparecem lá.
========================================================= */
const LETTERS_KEY = "nossas-cartas";

function loadLetters(){
  try{
    const raw = localStorage.getItem(LETTERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.error("Não foi possível carregar as cartas:", e);
    return [];
  }
}

function saveLetters(letters){
  localStorage.setItem(LETTERS_KEY, JSON.stringify(letters));
}

function formatDate(iso){
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

function renderLetters(){
  const list = document.getElementById("letters-list");
  const empty = document.getElementById("letters-empty");
  const letters = loadLetters();

  list.innerHTML = "";

  if (letters.length === 0){
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  // mais recentes primeiro
  letters
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach(letter => {
      const btn = document.createElement("button");
      btn.className = "envelope";
      btn.innerHTML = `
        <div class="envelope-seal"></div>
        <p class="envelope-title">${escapeHtml(letter.title)}</p>
        <p class="envelope-date">${formatDate(letter.createdAt)}</p>
      `;
      btn.addEventListener("click", () => openLetter(letter.id));
      list.appendChild(btn);
    });
}

function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function addLetter(title, body){
  const letters = loadLetters();
  letters.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    title,
    body,
    createdAt: new Date().toISOString()
  });
  saveLetters(letters);
  renderLetters();
}

function deleteLetter(id){
  const letters = loadLetters().filter(l => l.id !== id);
  saveLetters(letters);
  renderLetters();
  closeLetterModal();
}

/* ---- Modal de leitura ---- */
const modal = document.getElementById("letter-modal");
const modalTitle = document.getElementById("modal-title");
const modalDate = document.getElementById("modal-date");
const modalBody = document.getElementById("modal-body");
const deleteBtn = document.getElementById("letter-delete");

let currentLetterId = null;

function openLetter(id){
  const letter = loadLetters().find(l => l.id === id);
  if (!letter) return;

  currentLetterId = id;
  modalTitle.textContent = letter.title;
  modalDate.textContent = formatDate(letter.createdAt);
  modalBody.textContent = letter.body;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeLetterModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  currentLetterId = null;
}

document.getElementById("letter-close").addEventListener("click", closeLetterModal);
document.getElementById("letter-modal-backdrop").addEventListener("click", closeLetterModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLetterModal();
});

deleteBtn.addEventListener("click", () => {
  if (currentLetterId && confirm("Tem certeza que quer apagar esta carta?")){
    deleteLetter(currentLetterId);
  }
});

/* ---- Formulário de nova carta ---- */
document.getElementById("letter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const titleInput = document.getElementById("letter-title");
  const bodyInput = document.getElementById("letter-body");

  const title = titleInput.value.trim();
  const body = bodyInput.value.trim();
  if (!title || !body) return;

  addLetter(title, body);
  titleInput.value = "";
  bodyInput.value = "";
  titleInput.focus();
});

/* =========================================================
   4. INICIALIZAÇÃO
========================================================= */
renderGallery();
renderLetters();