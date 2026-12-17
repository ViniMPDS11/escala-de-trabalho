let dataAtual = new Date();

const mesesNome = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

const defaultConfig = {
  nomeUsuario: "",
  tipoEscala: "6x2",
  inicioEscala: "2026-03-11",
  faseEscala: "5x2",
  egoOffsetMin: 100,
  basOffsetMin: 70,
  arrumarOffsetMin: 60
};

let usuarioAtual = null;
let configAtual = carregarConfigLocal();
let cardExpandidoData = null;
let registroEditandoData = null;
let viagemEditandoId = null;
let viagensRegistros = carregarViagensLocal();
let pendenciasDataPdf = [];

function atualizarAlturaViewportVisivel() {
  const alturaViewport = window.visualViewport?.height || window.innerHeight;

  if (!alturaViewport) return;

  document.documentElement.style.setProperty("--app-visible-height", `${alturaViewport}px`);
}

atualizarAlturaViewportVisivel();
window.addEventListener("resize", atualizarAlturaViewportVisivel);
window.addEventListener("orientationchange", atualizarAlturaViewportVisivel);
window.visualViewport?.addEventListener("resize", atualizarAlturaViewportVisivel);
window.visualViewport?.addEventListener("scroll", atualizarAlturaViewportVisivel);

const brandLogo = document.getElementById("brandLogo");
const loginGoogleBtn = document.getElementById("loginGoogle");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");
const todayBtn = document.getElementById("todayBtn");
const pdfInput = document.getElementById("pdfInput");
const uploadHint = document.getElementById("uploadHint");

const settingsModal = document.getElementById("settingsModal");
const openSettingsBtn = document.getElementById("openSettings");
const closeSettingsBtn = document.getElementById("closeSettings");
const saveSettingsBtn = document.getElementById("saveSettings");
const logoutGoogleBtn = document.getElementById("logoutGoogle");
const applyRetroactiveInput = document.getElementById("applyRetroactive");
const lightModeToggle = document.getElementById("lightModeToggle");

const egoHoursInput = document.getElementById("egoHours");
const egoMinutesInput = document.getElementById("egoMinutes");
const basHoursInput = document.getElementById("basHours");
const basMinutesInput = document.getElementById("basMinutes");
const arrumarHoursInput = document.getElementById("arrumarHours");
const arrumarMinutesInput = document.getElementById("arrumarMinutes");
const nomeUsuarioInput = document.getElementById("nomeUsuario");
const tipoEscalaInput = document.getElementById("tipoEscala");
const inicioEscalaInput = document.getElementById("inicioEscala");
const faseEscalaInput = document.getElementById("faseEscala");
const faseEscalaLabel = document.getElementById("faseEscalaLabel");
const nomeAtualConfiguradoSpan = document.getElementById("nomeAtualConfigurado");
const filtroDiasKey = "escalaFiltroOcultarPassados";
const temaClaroKey = "escalaTemaClaro";
const editModal = document.getElementById("editModal");
const closeEditModalBtn = document.getElementById("closeEditModal");
const cancelEditModalBtn = document.getElementById("cancelEditModal");
const saveEditModalBtn = document.getElementById("saveEditModal");
const editDataInput = document.getElementById("editData");
const editStatusInput = document.getElementById("editStatus");
const editEntradaInput = document.getElementById("editEntrada");
const editSaidaInput = document.getElementById("editSaida");
const editLocalInput = document.getElementById("editLocal");
const editSairCasaInput = document.getElementById("editSairCasa");
const editArrumarInput = document.getElementById("editArrumar");
const pageEscala = document.getElementById("pageEscala");
const pageViagens = document.getElementById("pageViagens");
const routeMenuToggle = document.getElementById("routeMenuToggle");
const routeMenuList = document.getElementById("routeMenuList");
const routeMenuLabel = document.getElementById("routeMenuLabel");
const viagemForm = document.getElementById("viagemForm");
const viagemDataInput = document.getElementById("viagemData");
const viagemPrefixoInput = document.getElementById("viagemPrefixo");
const viagemTremIdInput = document.getElementById("viagemTremId");
const viagemEstacaoInicialInput = document.getElementById("viagemEstacaoInicial");
const viagemHoraInicioInput = document.getElementById("viagemHoraInicio");
const viagemEstacaoFinalInput = document.getElementById("viagemEstacaoFinal");
const viagemHoraFinalInput = document.getElementById("viagemHoraFinal");
const viagemObservacaoInput = document.getElementById("viagemObservacao");
const filtroDiaViagensInput = document.getElementById("filtroDiaViagens");
const viagensTabelaContainer = document.getElementById("viagensTabelaContainer");
const editViagemModal = document.getElementById("editViagemModal");
const closeEditViagemModalBtn = document.getElementById("closeEditViagemModal");
const cancelEditViagemModalBtn = document.getElementById("cancelEditViagemModal");
const saveEditViagemModalBtn = document.getElementById("saveEditViagemModal");
const editViagemDataInput = document.getElementById("editViagemData");
const editViagemPrefixoInput = document.getElementById("editViagemPrefixo");
const editViagemTremIdInput = document.getElementById("editViagemTremId");
const editViagemEstacaoInicialInput = document.getElementById("editViagemEstacaoInicial");
const editViagemHoraInicioInput = document.getElementById("editViagemHoraInicio");
const editViagemEstacaoFinalInput = document.getElementById("editViagemEstacaoFinal");
const editViagemHoraFinalInput = document.getElementById("editViagemHoraFinal");
const editViagemObservacaoInput = document.getElementById("editViagemObservacao");
const viewObservacaoModal = document.getElementById("viewObservacaoModal");
const closeViewObservacaoModalBtn = document.getElementById("closeViewObservacaoModal");
const okViewObservacaoModalBtn = document.getElementById("okViewObservacaoModal");
const observacaoConteudo = document.getElementById("observacaoConteudo");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const dataFallbackModal = document.getElementById("dataFallbackModal");
const closeDataFallbackModalBtn = document.getElementById("closeDataFallbackModal");
const cancelDataFallbackModalBtn = document.getElementById("cancelDataFallbackModal");
const saveDataFallbackModalBtn = document.getElementById("saveDataFallbackModal");
const dataFallbackTbody = document.getElementById("dataFallbackTbody");
const exportStartDateInput = document.getElementById("exportStartDate");
const exportEndDateInput = document.getElementById("exportEndDate");
const exportPdfBtn = document.getElementById("exportPdfBtn");
const exportImageBtn = document.getElementById("exportImageBtn");
const addDayBtn = document.getElementById("addDayBtn");


if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

brandLogo?.addEventListener("error", () => {
  brandLogo.style.display = "none";
  if (brandLogo.nextElementSibling) {
    brandLogo.nextElementSibling.style.display = "block";
  }
});

loginGoogleBtn?.addEventListener("click", login);
prevMonthBtn?.addEventListener("click", () => mudarMes(-1));
nextMonthBtn?.addEventListener("click", () => mudarMes(1));
todayBtn?.addEventListener("click", irParaHoje);
tipoEscalaInput?.addEventListener("change", atualizarCamposTipoEscala);

pdfInput.addEventListener("change", async (e) => {
  const files = [...e.target.files];

  if (!files.length) {
    uploadHint.innerText = "Toque para importar um ou mais arquivos";
    return;
  }

  uploadHint.innerText = `${files.length} arquivo${files.length > 1 ? "s" : ""} selecionado${files.length > 1 ? "s" : ""}`;

  pendenciasDataPdf = [];

  for (let file of files) {
    try {
      const pdfExtraido = await extrairTextoPDF(file);
      const dataNomeArquivo = extrairDataDoNomeArquivo(file.name);
      const registrosExtraidos = extrairRegistrosTabelaPDF(pdfExtraido);

      pendenciasDataPdf.push({
        nomeArquivo: file.name,
        texto: pdfExtraido.texto,
        paginas: pdfExtraido.paginas,
        registrosExtraidos,
        dataSugerida: dataNomeArquivo || ""
      });
    } catch (erro) {
      console.error("Erro ao ler PDF:", file.name, erro);
      pendenciasDataPdf.push({
        nomeArquivo: file.name,
        texto: "",
        dataSugerida: extrairDataDoNomeArquivo(file.name)
      });
    }
  }

  abrirModalDataFallback();
});

openSettingsBtn.addEventListener("click", abrirConfiguracoes);
closeSettingsBtn.addEventListener("click", fecharConfiguracoes);

settingsModal.addEventListener("click", (e) => {
  if (e.target === settingsModal) {
    fecharConfiguracoes();
  }
});

saveSettingsBtn.addEventListener("click", async () => {
  const novaConfig = lerConfigDoFormulario();

  if (!novaConfig) return;

  await salvarConfigUsuario(novaConfig);
  configAtual = novaConfig;

  const temaClaroAtivo = Boolean(lightModeToggle?.checked);
  salvarTemaLocal(temaClaroAtivo);
  aplicarTema(temaClaroAtivo);

  const aplicarRetroativo = applyRetroactiveInput.checked;

  saveSettingsBtn.disabled = true;
  saveSettingsBtn.innerText = aplicarRetroativo ? "Atualizando registros..." : "Salvando...";

  if (aplicarRetroativo) {
    await recalcularRegistrosAntigos();
  }

  await carregarDados();
  render();

  saveSettingsBtn.disabled = false;
  saveSettingsBtn.innerText = "Confirmar configurações";

  fecharConfiguracoes();
});

logoutGoogleBtn?.addEventListener("click", async () => {
  try {
    await firebase.auth().signOut();
    limparDadosEscalaLocal();
    render();
    fecharConfiguracoes();
  } catch (erro) {
    console.error("Erro ao deslogar do Google:", erro);
    alert("Não foi possível deslogar agora. Tente novamente.");
  }
});

closeEditModalBtn?.addEventListener("click", fecharModalEdicao);
cancelEditModalBtn?.addEventListener("click", fecharModalEdicao);

editModal?.addEventListener("click", (e) => {
  if (e.target === editModal) {
    fecharModalEdicao();
  }
});

saveEditModalBtn?.addEventListener("click", salvarEdicaoRegistro);
window.addEventListener("hashchange", aplicarRotaPelaHash);

routeMenuToggle?.addEventListener("click", () => {
  const aberto = routeMenuList?.classList.toggle("aberto");
  routeMenuToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
  routeMenuList?.setAttribute("aria-hidden", aberto ? "false" : "true");
});

document.addEventListener("click", (event) => {
  if (!routeMenuList || !routeMenuToggle) return;
  const container = routeMenuToggle.closest(".route-menu");
  if (!container?.contains(event.target)) {
    routeMenuList.classList.remove("aberto");
    routeMenuToggle.setAttribute("aria-expanded", "false");
    routeMenuList.setAttribute("aria-hidden", "true");
  }
});

document.querySelectorAll(".route-option").forEach((botao) => {
  botao.addEventListener("click", () => {
    navegarPara(botao.dataset.route);
    routeMenuList?.classList.remove("aberto");
    routeMenuToggle?.setAttribute("aria-expanded", "false");
    routeMenuList?.setAttribute("aria-hidden", "true");
  });
});

viagemForm?.addEventListener("submit", salvarNovaViagem);
filtroDiaViagensInput?.addEventListener("change", renderTabelaViagens);
closeEditViagemModalBtn?.addEventListener("click", fecharModalEdicaoViagem);
cancelEditViagemModalBtn?.addEventListener("click", fecharModalEdicaoViagem);
saveEditViagemModalBtn?.addEventListener("click", salvarEdicaoViagem);
closeViewObservacaoModalBtn?.addEventListener("click", fecharModalObservacao);
okViewObservacaoModalBtn?.addEventListener("click", fecharModalObservacao);
closeDataFallbackModalBtn?.addEventListener("click", fecharModalDataFallback);
cancelDataFallbackModalBtn?.addEventListener("click", fecharModalDataFallback);
saveDataFallbackModalBtn?.addEventListener("click", confirmarDatasFallback);
exportPdfBtn?.addEventListener("click", exportarEscalaPdf);
exportImageBtn?.addEventListener("click", exportarImagemMes);
addDayBtn?.addEventListener("click", abrirModalNovoDia);
lightModeToggle?.addEventListener("change", () => {
  const ativo = lightModeToggle.checked;
  aplicarTema(ativo);
  salvarTemaLocal(ativo);
});

viewObservacaoModal?.addEventListener("click", (e) => {
  if (e.target === viewObservacaoModal) {
    fecharModalObservacao();
  }
});
dataFallbackModal?.addEventListener("click", (e) => {
  if (e.target === dataFallbackModal) {
    fecharModalDataFallback();
  }
});


scrollTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", controlarBotaoTopo);
controlarBotaoTopo();
aplicarTema(carregarTemaLocal());

editViagemModal?.addEventListener("click", (e) => {
  if (e.target === editViagemModal) {
    fecharModalEdicaoViagem();
  }
});

[viagemHoraInicioInput, viagemHoraFinalInput, editViagemHoraInicioInput, editViagemHoraFinalInput].forEach((input) => {
  if (!input) return;
  input.addEventListener("input", () => aplicarMascaraHora(input));
});

function login() {
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ hd: "triviatrens.com.br" });
  firebase.auth().signInWithPopup(provider).catch((erro) => {
    console.error("Erro ao fazer login:", erro);
    alert("Não foi possível entrar com o Google agora. Tente novamente.");
  });
}

function emailCorporativoValido(user) {
  return (user?.email || "").toLowerCase().endsWith("@triviatrens.com.br");
}

firebase.auth().onAuthStateChanged(async user => {
  if (user) {
    if (!emailCorporativoValido(user)) {
      alert("Use seu email corporativo da Trivia Trens (@triviatrens.com.br) para entrar.");
      await firebase.auth().signOut();
      return;
    }
    usuarioAtual = user;
    document.querySelector(".btn-google").style.display = "none";
    if (logoutGoogleBtn) logoutGoogleBtn.style.display = "inline-flex";
    init();
  } else {
    usuarioAtual = null;
    document.querySelector(".btn-google").style.display = "flex";
    if (logoutGoogleBtn) logoutGoogleBtn.style.display = "none";
    limparDadosEscalaLocal();
    render();
  }
});

function chaveUsuarioLocal(nome) {
  return usuarioAtual?.uid ? `${nome}:${usuarioAtual.uid}` : nome;
}

function limparDadosEscalaLocal() {
  // O logout encerra a sessão, mas não deve apagar o cache persistido do usuário.
  viagensRegistros = [];
}

function colecaoUsuario(nome) {
  if (!usuarioAtual) return null;
  return db.collection("usuarios").doc(usuarioAtual.uid).collection(nome);
}

function lerEscalaLocal() {
  try {
    const dados = JSON.parse(localStorage.getItem(chaveUsuarioLocal("escala")) || "[]");
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    console.warn("Cache local da escala inválido. Iniciando com uma lista vazia.", erro);
    return [];
  }
}

function salvarEscalaLocal(dados) {
  localStorage.setItem(chaveUsuarioLocal("escala"), JSON.stringify(dados));
}

function lerPendenciasEscala() {
  try {
    const pendencias = JSON.parse(localStorage.getItem(chaveUsuarioLocal("escalaPendenciasSync")) || "[]");
    return Array.isArray(pendencias) ? pendencias : [];
  } catch {
    return [];
  }
}

function salvarPendenciasEscala(pendencias) {
  localStorage.setItem(chaveUsuarioLocal("escalaPendenciasSync"), JSON.stringify(pendencias));
}

function lerExclusoesEscalaPendentes() {
  try {
    const exclusoes = JSON.parse(localStorage.getItem(chaveUsuarioLocal("escalaExclusoesPendentes")) || "[]");
    return Array.isArray(exclusoes) ? exclusoes : [];
  } catch {
    return [];
  }
}

function salvarExclusoesEscalaPendentes(exclusoes) {
  localStorage.setItem(chaveUsuarioLocal("escalaExclusoesPendentes"), JSON.stringify([...new Set(exclusoes)]));
}

async function sincronizarExclusoesEscala(escalaRef) {
  const pendentes = lerExclusoesEscalaPendentes();
  const restantes = [];

  for (const data of pendentes) {
    try {
      await escalaRef.doc(data).delete();
    } catch (erro) {
      console.warn("Exclusão mantida na fila para sincronização posterior:", data, erro);
      restantes.push(data);
    }
  }

  salvarExclusoesEscalaPendentes(restantes);
}

async function sincronizarPendenciasEscala(escalaRef) {
  const pendencias = lerPendenciasEscala();
  const restantes = [];

  for (const registro of pendencias) {
    try {
      await escalaRef.doc(registro.data).set(registro);
    } catch (erro) {
      console.warn("Registro mantido na fila para sincronização posterior:", registro.data, erro);
      restantes.push(registro);
    }
  }

  salvarPendenciasEscala(restantes);
}

async function carregarDados() {
  const escalaRef = colecaoUsuario("escala");
  if (!escalaRef) return lerEscalaLocal();

  try {
    const snapshot = await escalaRef.get();
    const registrosRemotos = snapshot.docs.map((doc) => ({
      ...doc.data(),
      data: doc.data().data || doc.id
    }));
    const pendencias = lerPendenciasEscala();
    const exclusoesPendentes = lerExclusoesEscalaPendentes();
    const registrosPorData = new Map(registrosRemotos.map((registro) => [registro.data, registro]));

    // Alterações locais ainda não confirmadas na nuvem prevalecem sobre a cópia remota.
    pendencias.forEach((registro) => registrosPorData.set(registro.data, registro));
    exclusoesPendentes.forEach((data) => registrosPorData.delete(data));

    const dados = [...registrosPorData.values()]
      .sort((a, b) => (partesParaNumero(a.data) || 0) - (partesParaNumero(b.data) || 0));

    salvarEscalaLocal(dados);
    await sincronizarExclusoesEscala(escalaRef);
    await sincronizarPendenciasEscala(escalaRef);
    return dados;
  } catch (erro) {
    console.warn("Não foi possível carregar a escala da nuvem. Usando o cache local.", erro);
    return lerEscalaLocal();
  }
}

async function extrairTextoPDF(file) {
  const pdf = await pdfjsLib.getDocument(await file.arrayBuffer()).promise;

  let texto = "";
  const paginas = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const pagina = await pdf.getPage(i);
    const viewport = pagina.getViewport({ scale: 1 });
    const conteudo = await pagina.getTextContent();
    const itens = conteudo.items
      .filter((item) => (item.str || "").trim())
      .map((item) => ({
        texto: item.str.trim(),
        x: item.transform[4],
        y: viewport.height - item.transform[5],
        largura: item.width || 0,
        altura: item.height || 0
      }));

    itens.forEach(item => {
      texto += item.texto + " ";
    });
    paginas.push({ largura: viewport.width, altura: viewport.height, itens });
  }

  return { texto, paginas };
}

function extrairRegistrosTabelaPDF(pdfExtraido) {
  const nomeBusca = normalizarTextoPDF(configAtual.nomeUsuario || "");
  if (!nomeBusca || !pdfExtraido?.paginas?.length) return [];

  const registros = [];
  pdfExtraido.paginas.forEach((pagina) => {
    const itens = pagina.itens || [];
    const datas = itens
      .map((item) => ({ ...item, data: normalizarDataCabecalhoPDF(item.texto) }))
      .filter((item) => item.data)
      .sort((a, b) => a.x - b.x);

    if (!datas.length) return;

    const primeiraColunaHorarioX = datas[0].x - 8;
    const linhas = agruparItensPorLinhaPDF(itens);
    const linhaUsuario = encontrarLinhaUsuarioPDF(linhas, itens, nomeBusca, primeiraColunaHorarioX);
    if (!linhaUsuario) return;

    const faixaVerticalUsuario = linhaUsuario.faixaVertical || calcularFaixaVerticalLinhaUsuarioPDF(linhas, linhaUsuario);

    datas.forEach((cabecalho, index) => {
      const proximo = datas[index + 1];
      const minX = cabecalho.x - 8;
      const maxX = proximo ? proximo.x - 8 : cabecalho.x + Math.max(cabecalho.largura, 40) + 90;
      const textosCelula = itens
        .filter((item) => item.x >= minX && item.x < maxX)
        .filter((item) => item.y >= faixaVerticalUsuario.minY && item.y < faixaVerticalUsuario.maxY)
        .sort((a, b) => a.x - b.x)
        .map((item) => item.texto)
        .filter((texto) => !normalizarTextoPDF(texto).includes(nomeBusca));
      const textoCelula = textosCelula.join(" ").trim();
      const registro = montarRegistroEscala(cabecalho.data, textoCelula);
      if (registro) registros.push(registro);
    });
  });

  return removerRegistrosDuplicados(registros);
}

function encontrarLinhaUsuarioPDF(linhas, itens, nomeBusca, primeiraColunaHorarioX) {
  const candidatosPorCodigo = encontrarLinhasPorCodigoFuncionarioPDF(itens, primeiraColunaHorarioX);
  const candidatos = candidatosPorCodigo.length
    ? candidatosPorCodigo
    : linhas.map((linha) => ({ itens: linha, faixaVertical: calcularFaixaVerticalLinhaUsuarioPDF(linhas, linha) }));

  const candidatosComPontuacao = candidatos
    .map((linha) => {
      const itensNome = linha.itens
        .filter((item) => item.x < primeiraColunaHorarioX)
        .sort((a, b) => a.x - b.x);
      const textoNome = normalizarTextoPDF(itensNome.map((item) => item.texto).join(" "));
      const textosIndividuais = itensNome.map((item) => normalizarTextoPDF(item.texto));

      return {
        ...linha,
        pontuacao: calcularPontuacaoLinhaUsuarioPDF(textoNome, textosIndividuais, nomeBusca)
      };
    })
    .filter((linha) => linha.pontuacao > 0)
    .sort((a, b) => b.pontuacao - a.pontuacao);

  return candidatosComPontuacao[0] || null;
}

function encontrarLinhasPorCodigoFuncionarioPDF(itens, primeiraColunaHorarioX) {
  const codigoFuncionarioRegex = /^[A-Z]{1,3}\d{2,4}$/;
  const codigos = itens
    .filter((item) => item.x < primeiraColunaHorarioX)
    .filter((item) => codigoFuncionarioRegex.test(normalizarTextoPDF(item.texto)))
    .sort((a, b) => a.y - b.y);

  return codigos.map((codigo, index) => {
    const codigoAnterior = codigos[index - 1];
    const proximoCodigo = codigos[index + 1];
    const alturaMedia = Math.max(codigo.altura || 0, 10);
    const minY = codigoAnterior ? (codigoAnterior.y + codigo.y) / 2 : codigo.y - alturaMedia;
    const maxY = proximoCodigo ? (codigo.y + proximoCodigo.y) / 2 : codigo.y + alturaMedia;
    const itensLinha = itens
      .filter((item) => item.y >= minY && item.y < maxY)
      .sort((a, b) => a.x - b.x);

    return {
      itens: itensLinha,
      faixaVertical: { minY, maxY }
    };
  });
}

function calcularPontuacaoLinhaUsuarioPDF(textoNome, textosIndividuais, nomeBusca) {
  if (!textoNome.includes(nomeBusca)) return 0;

  const termosBusca = nomeBusca.split(" ").filter(Boolean);
  const contemTodosTermos = termosBusca.every((termo) => textoNome.includes(termo));
  if (!contemTodosTermos) return 0;

  let pontuacao = 10;

  if (textosIndividuais.some((texto) => texto === nomeBusca)) pontuacao += 100;
  if (textosIndividuais.some((texto) => texto.startsWith(`${nomeBusca} `))) pontuacao += 60;
  if (textosIndividuais.filter((texto) => texto.includes(nomeBusca)).length > 1) pontuacao += 30;
  if (new RegExp(`(^| )${escaparRegex(nomeBusca)}( |$)`).test(textoNome)) pontuacao += 20;

  return pontuacao;
}

function escaparRegex(valor) {
  return String(valor).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function calcularFaixaVerticalLinhaUsuarioPDF(linhas, linhaUsuario) {
  const itensLinhaUsuario = linhaUsuario.itens || linhaUsuario;
  const linhasOrdenadas = linhas
    .map((itens) => ({ y: mediaLinhaPDF(itens), itens }))
    .sort((a, b) => a.y - b.y);
  const yUsuario = mediaLinhaPDF(itensLinhaUsuario);
  const indice = linhasOrdenadas.findIndex((linha) => Math.abs(linha.y - yUsuario) <= 0.5);
  const linhaAnterior = indice > 0 ? linhasOrdenadas[indice - 1] : null;
  const proximaLinha = indice >= 0 && indice < linhasOrdenadas.length - 1 ? linhasOrdenadas[indice + 1] : null;
  const alturaMedia = Math.max(...itensLinhaUsuario.map((item) => item.altura || 0), 10);

  return {
    minY: linhaAnterior ? (linhaAnterior.y + yUsuario) / 2 : yUsuario - alturaMedia,
    maxY: proximaLinha ? (yUsuario + proximaLinha.y) / 2 : yUsuario + alturaMedia
  };
}

function mediaLinhaPDF(itens) {
  if (!itens?.length) return 0;
  return itens.reduce((total, item) => total + item.y, 0) / itens.length;
}

function agruparItensPorLinhaPDF(itens) {
  const linhas = [];
  [...itens].sort((a, b) => a.y - b.y || a.x - b.x).forEach((item) => {
    let linha = linhas.find((grupo) => Math.abs(grupo.y - item.y) <= 4);
    if (!linha) {
      linha = { y: item.y, itens: [] };
      linhas.push(linha);
    }
    linha.itens.push(item);
  });
  return linhas.map((linha) => linha.itens.sort((a, b) => a.x - b.x));
}

function normalizarTextoPDF(valor) {
  return (valor || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim().toUpperCase();
}

function normalizarDataCabecalhoPDF(valor) {
  const match = String(valor || "").match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
  if (!match) return "";
  const hoje = new Date();
  let ano = match[3] ? Number(match[3]) : hoje.getFullYear();
  if (ano < 100) ano += 2000;
  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const data = criarDataLocal(ano, mes, dia);
  if (Number.isNaN(data.getTime()) || data.getFullYear() !== ano || data.getMonth() + 1 !== mes || data.getDate() !== dia) return "";
  return formatKey(data);
}

function montarRegistroEscala(data, textoCelula) {
  const texto = normalizarTextoPDF(textoCelula);
  if (!data) return null;
  if (!texto || texto.includes("FOLGA")) return { data, status: "FOLGA" };

  const hora = texto.match(/\d{1,2}:\d{2}/)?.[0] || "-";
  const local = texto.match(/\b[A-Z]{2,4}\b/)?.[0] || "-";
  const sairCasa = calcularSaidaCasa(hora, local);
  const arrumar = calcularArrumar(sairCasa);

  return {
    data,
    entrada: hora,
    saida: calcularSaidaTurno(hora),
    local,
    sairCasa,
    arrumar,
    status: "TRABALHO"
  };
}

function removerRegistrosDuplicados(registros) {
  return [...new Map(registros.map((registro) => [registro.data, registro])).values()]
    .sort((a, b) => (partesParaNumero(a.data) || 0) - (partesParaNumero(b.data) || 0));
}

function criarDataLocal(yyyy, mm, dd) {
  return new Date(yyyy, mm - 1, dd);
}

function formatKey(date) {
  return date.getFullYear() + "-" +
    String(date.getMonth() + 1).padStart(2, "0") + "-" +
    String(date.getDate()).padStart(2, "0");
}

function parseDataEscala(data) {
  const partes = obterPartesData(data);
  if (!partes) return null;
  return new Date(partes.ano, partes.mes - 1, partes.dia);
}

function inicioDoDia(data = new Date()) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

function obterPartesData(data) {
  if (!data) return null;

  if (data instanceof Date) {
    if (Number.isNaN(data.getTime())) return null;
    return {
      ano: data.getFullYear(),
      mes: data.getMonth() + 1,
      dia: data.getDate()
    };
  }

  if (typeof data === "object" && Number.isFinite(data.seconds)) {
    return obterPartesData(new Date(data.seconds * 1000));
  }

  if (typeof data === "number") {
    return obterPartesData(new Date(data));
  }

  if (typeof data === "string") {
    const valor = data.trim();

    const isoMatch = valor.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (isoMatch) {
      const partesIso = {
        ano: Number(isoMatch[1]),
        mes: Number(isoMatch[2]),
        dia: Number(isoMatch[3])
      };
      return partesDataValidas(partesIso) ? partesIso : null;
    }

    // Formato americano vindo do Firestore: MM/DD/YYYY
    const usMatch = valor.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (usMatch) {
      const partesUs = {
        ano: Number(usMatch[3]),
        mes: Number(usMatch[1]),
        dia: Number(usMatch[2])
      };
      return partesDataValidas(partesUs) ? partesUs : null;
    }

    const parsed = new Date(valor);
    if (!Number.isNaN(parsed.getTime())) {
      const partesParse = obterPartesData(parsed);
      return partesParse && partesDataValidas(partesParse) ? partesParse : null;
    }
  }

  return null;
}

function partesDataValidas(partes) {
  if (!partes) return false;
  const { ano, mes, dia } = partes;

  if (!Number.isInteger(ano) || !Number.isInteger(mes) || !Number.isInteger(dia)) return false;
  if (ano < 1900 || ano > 3000) return false;
  if (mes < 1 || mes > 12) return false;

  const maxDia = new Date(ano, mes, 0).getDate();
  return dia >= 1 && dia <= maxDia;
}

function compararPartesData(a, b) {
  if (!a || !b) return 0;
  if (a.ano !== b.ano) return a.ano - b.ano;
  if (a.mes !== b.mes) return a.mes - b.mes;
  return a.dia - b.dia;
}

function partesParaNumero(data) {
  const partes = obterPartesData(data);
  if (!partes) return null;
  return partes.ano * 10000 + partes.mes * 100 + partes.dia;
}

async function processarTexto(texto, opcoes = {}) {
  const data = obterDataEscalaDoTexto(texto, opcoes.dataForcada);
  if (!data) return false;

  const nomeUsuarioConfigurado = (configAtual.nomeUsuario || "").trim().toUpperCase();
  if (!nomeUsuarioConfigurado) return false;
  const textoNormalizado = texto.toUpperCase();
  const indexNome = textoNormalizado.indexOf(nomeUsuarioConfigurado);

  if (indexNome === -1) {
    await salvar({ data, status: "FOLGA" });
    return true;
  }

  const resto = texto.slice(indexNome);
  const corte = resto.search(/\s\d{2,3}\s[A-Z]{2}\d{3}/);
  const trecho = corte !== -1 ? resto.slice(0, corte) : resto.slice(0, 200);

  const horas = trecho.match(/\d{1,2}:\d{2}/g) || [];
  const entrada = horas[0] || "-";
  const saida = calcularSaidaTurno(entrada);

  let local = trecho.includes("BAS") ? "BAS" :
    trecho.includes("EGO") ? "EGO" : "-";

  const sairCasa = calcularSaidaCasa(entrada, local);
  const arrumar = calcularArrumar(sairCasa);

  await salvar({
    data,
    entrada,
    saida,
    local,
    sairCasa,
    arrumar,
    status: "TRABALHO"
  });

  return true;
}

function obterDataEscalaDoTexto(texto, dataForcada = "") {
  return dataForcada || "";
}

function extrairDataDoNomeArquivo(nomeArquivo) {
  const ano = new Date().getFullYear();
  const match = nomeArquivo.match(/(\d{1,2})\.(\d{1,2})/);

  if (!match) return "";

  const dia = Number(match[1]);
  const mes = Number(match[2]);

  if (!dia || !mes || mes > 12 || dia > 31) return "";

  const data = criarDataLocal(ano, mes, dia);
  if (Number.isNaN(data.getTime())) return "";
  if (data.getMonth() + 1 !== mes || data.getDate() !== dia) return "";

  return formatKey(data);
}

function abrirModalDataFallback() {
  if (!dataFallbackModal || !dataFallbackTbody) return;

  if (saveDataFallbackModalBtn) {
    saveDataFallbackModalBtn.disabled = false;
    saveDataFallbackModalBtn.innerText = "Confirmar e importar";
  }

  dataFallbackTbody.innerHTML = pendenciasDataPdf.map((item, index) => {
    const valorInput = item.dataSugerida ? `value="${item.dataSugerida}"` : "";
    const detectados = item.registrosExtraidos?.length
      ? item.registrosExtraidos.map((registro) => formatarData(registro.data)).join(", ")
      : "Nenhum dia detectado automaticamente";
    const inputManual = item.registrosExtraidos?.length ? "" : `<input type="date" data-index="${index}" ${valorInput}>`;
    return `
      <tr>
        <td>${item.nomeArquivo}</td>
        <td>
          <div>${detectados}</div>
          ${inputManual}
        </td>
      </tr>
    `;
  }).join("");

  dataFallbackModal.classList.add("aberto");
  dataFallbackModal.setAttribute("aria-hidden", "false");
}

function fecharModalDataFallback() {
  if (!dataFallbackModal) return;

  dataFallbackModal.classList.remove("aberto");
  dataFallbackModal.setAttribute("aria-hidden", "true");
  pendenciasDataPdf = [];
  if (pdfInput) pdfInput.value = "";
}

async function confirmarDatasFallback() {
  if (!dataFallbackTbody) return;

  if (!configAtual.nomeUsuario) {
    alert("Configure o nome do usuário antes de confirmar a importação.");
    return;
  }

  const inputs = [...dataFallbackTbody.querySelectorAll("input[type='date']")];
  const datasSelecionadas = inputs.map((input) => input.value);

  if (datasSelecionadas.some((data) => !data)) {
    alert("Preencha uma data para todos os arquivos sem tabela detectada antes de continuar.");
    return;
  }

  if (saveDataFallbackModalBtn) {
    saveDataFallbackModalBtn.disabled = true;
    saveDataFallbackModalBtn.innerText = "Importando...";
  }

  let indiceManual = 0;
  for (let i = 0; i < pendenciasDataPdf.length; i++) {
    const item = pendenciasDataPdf[i];
    if (item.registrosExtraidos?.length) {
      for (const registro of item.registrosExtraidos) {
        await salvar(registro);
      }
      continue;
    }
    await processarTexto(item.texto, { dataForcada: datasSelecionadas[indiceManual] });
    indiceManual += 1;
  }

  await carregarDados();
  render();

  if (saveDataFallbackModalBtn) {
    saveDataFallbackModalBtn.disabled = false;
    saveDataFallbackModalBtn.innerText = "Confirmar e importar";
  }
  fecharModalDataFallback();
}

function calcularSaidaCasa(entrada, local) {
  if (entrada === "-") return "-";

  let [h, m] = entrada.split(":").map(Number);
  let d = new Date();
  d.setHours(h, m);

  if (local === "BAS") d.setMinutes(d.getMinutes() - configAtual.basOffsetMin);
  if (local === "EGO") d.setMinutes(d.getMinutes() - configAtual.egoOffsetMin);

  return d.toTimeString().slice(0, 5);
}

function calcularArrumar(sairCasa) {
  if (sairCasa === "-") return "-";

  let [h, m] = sairCasa.split(":").map(Number);
  let d = new Date();
  d.setHours(h, m - configAtual.arrumarOffsetMin);

  return d.toTimeString().slice(0, 5);
}

function calcularSaidaTurno(entrada) {
  if (!entrada || entrada === "-") return "-";

  const partes = entrada.split(":").map(Number);
  if (partes.length !== 2 || partes.some((parte) => !Number.isFinite(parte))) return "-";

  const [h, m] = partes;
  const d = new Date();
  d.setHours(h + 9, m, 0, 0);
  return d.toTimeString().slice(0, 5);
}

async function recalcularRegistrosAntigos() {
  const escalaRef = colecaoUsuario("escala");
  if (!escalaRef) return;
  const snapshot = await escalaRef.where("status", "==", "TRABALHO").get();
  const atualizacoes = [];
  const hojeNumero = partesParaNumero(new Date());

  snapshot.forEach((doc) => {
    const dado = doc.data();
    const dataRegistroNumero = partesParaNumero(dado.data);
    if (dataRegistroNumero === null || dataRegistroNumero < hojeNumero) return;

    const novoSairCasa = calcularSaidaCasa(dado.entrada || "-", dado.local || "-");
    const novoArrumar = calcularArrumar(novoSairCasa);

    atualizacoes.push(
      escalaRef.doc(doc.id).set({
        ...dado,
        saida: calcularSaidaTurno(dado.entrada || "-"),
        sairCasa: novoSairCasa,
        arrumar: novoArrumar
      })
    );
  });

  await Promise.all(atualizacoes);
}

async function excluirRegistroEscala(data) {
  if (!data) return false;

  salvarEscalaLocal(lerEscalaLocal().filter((registro) => registro.data !== data));
  salvarPendenciasEscala(lerPendenciasEscala().filter((registro) => registro.data !== data));

  const exclusoes = lerExclusoesEscalaPendentes();
  salvarExclusoesEscalaPendentes([...exclusoes, data]);

  const escalaRef = colecaoUsuario("escala");
  if (!escalaRef) return true;

  try {
    await escalaRef.doc(data).delete();
    salvarExclusoesEscalaPendentes(lerExclusoesEscalaPendentes().filter((item) => item !== data));
    return true;
  } catch (erro) {
    console.warn("Exclusão salva localmente e aguardando sincronização:", data, erro);
    return false;
  }
}

async function salvar(dado) {
  if (!dado?.data) return false;

  salvarExclusoesEscalaPendentes(lerExclusoesEscalaPendentes()
    .filter((data) => data !== dado.data));
  const dados = lerEscalaLocal();
  const registrosPorData = new Map(dados.map((registro) => [registro.data, registro]));
  registrosPorData.set(dado.data, dado);
  salvarEscalaLocal([...registrosPorData.values()]
    .sort((a, b) => (partesParaNumero(a.data) || 0) - (partesParaNumero(b.data) || 0)));

  const escalaRef = colecaoUsuario("escala");
  if (!escalaRef) return true;

  const pendencias = lerPendenciasEscala()
    .filter((registro) => registro.data !== dado.data);
  pendencias.push(dado);
  salvarPendenciasEscala(pendencias);

  try {
    await escalaRef.doc(dado.data).set(dado);
    salvarPendenciasEscala(lerPendenciasEscala()
      .filter((registro) => registro.data !== dado.data));
    return true;
  } catch (erro) {
    console.warn("Registro salvo localmente e aguardando sincronização:", dado.data, erro);
    return false;
  }
}

function getStatus(data) {
  const inicioEscala = parseDataEscala(configAtual.inicioEscala);
  if (!inicioEscala || data < inicioEscala) return "NONE";

  const diff = Math.floor((inicioDoDia(data) - inicioDoDia(inicioEscala)) / 86400000);
  const tipoEscala = configAtual.tipoEscala === "5x2_6x1" ? "5x2_6x1" : "6x2";

  if (tipoEscala === "6x2") {
    return diff % 8 < 6 ? "WORK" : "OFF";
  }

  const faseInicial = configAtual.faseEscala === "6x1" ? "6x1" : "5x2";
  const semanaDoCiclo = Math.floor(diff / 7) % 2;
  const faseAtual = semanaDoCiclo === 0 ? faseInicial : (faseInicial === "5x2" ? "6x1" : "5x2");
  const diaSemana = diff % 7;

  if (faseAtual === "5x2") return diaSemana < 5 ? "WORK" : "OFF";
  return diaSemana < 6 ? "WORK" : "OFF";
}

function mudarMes(v) {
  dataAtual.setMonth(dataAtual.getMonth() + v);
  renderCalendar();
}

function render() {
  aplicarRotaPelaHash();
  renderCalendar();
  renderLista();
  renderTabelaViagens();
  preencherPeriodoExportacaoPadrao();
}

function preencherPeriodoExportacaoPadrao() {
  if (!exportStartDateInput || !exportEndDateInput) return;

  const dados = JSON.parse(localStorage.getItem(chaveUsuarioLocal("escala")) || "[]")
    .map((item) => item?.data)
    .filter(Boolean)
    .sort();

  if (!dados.length) {
    const hoje = formatKey(new Date());
    exportStartDateInput.value = hoje;
    exportEndDateInput.value = hoje;
    return;
  }

  const primeiraData = dados[0];
  const ultimaData = dados[dados.length - 1];

  if (!exportStartDateInput.value) exportStartDateInput.value = primeiraData;
  if (!exportEndDateInput.value) exportEndDateInput.value = ultimaData;
}

function coletarRegistrosPeriodo(dataInicio, dataFim) {
  const inicioNumero = partesParaNumero(dataInicio);
  const fimNumero = partesParaNumero(dataFim);
  if (inicioNumero === null || fimNumero === null) return [];

  return (JSON.parse(localStorage.getItem(chaveUsuarioLocal("escala")) || "[]") || [])
    .filter((item) => {
      const numero = partesParaNumero(item.data);
      return numero !== null && numero >= inicioNumero && numero <= fimNumero;
    })
    .sort((a, b) => (partesParaNumero(a.data) || 0) - (partesParaNumero(b.data) || 0));
}

function exportarEscalaPdf() {
  if (!window.jspdf?.jsPDF) {
    alert("Não foi possível iniciar o exportador de PDF agora. Tente novamente.");
    return;
  }

  const dataInicio = (exportStartDateInput?.value || "").trim();
  const dataFim = (exportEndDateInput?.value || "").trim();

  if (!dataInicio || !dataFim) {
    alert("Selecione a data inicial e final para exportar.");
    return;
  }

  if (partesParaNumero(dataInicio) > partesParaNumero(dataFim)) {
    alert("A data inicial não pode ser maior que a data final.");
    return;
  }

  const registros = coletarRegistrosPeriodo(dataInicio, dataFim);
  if (!registros.length) {
    alert("Nenhuma escala encontrada nesse período.");
    return;
  }

  exportPdfBtn.disabled = true;
  exportPdfBtn.querySelector("span").innerText = "Gerando PDF...";

  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const nomeCabecalho = (configAtual.nomeUsuario || "").trim() || "Usuário não configurado";
    const periodo = `${formatarData(dataInicio)} até ${formatarData(dataFim)}`;
    const modoClaro = document.body.classList.contains("light-mode");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(nomeCabecalho, 40, 46);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Escala exportada: ${periodo}`, 40, 66);
    doc.text(`Gerado em: ${new Date().toLocaleString("pt-BR")}`, 40, 82);

    const linhas = registros.map((item) => {
      const folga = item.status === "FOLGA";
      return [
        formatarData(item.data),
        folga ? "-" : (item.entrada || "-"),
        folga ? "-" : (item.saida || "-"),
        folga ? "FOLGA" : (item.local || "-")
      ];
    });

    doc.autoTable({
      startY: 100,
      head: [["Dia", "Entrada", "Saída", "Local"]],
      body: linhas,
      styles: {
        font: "helvetica",
        fontSize: 10,
        cellPadding: 7,
        lineColor: [203, 213, 225],
        lineWidth: 0.5
      },
      headStyles: {
        fillColor: modoClaro ? [14, 116, 144] : [15, 23, 42],
        textColor: [255, 255, 255],
        fontStyle: "bold"
      },
      alternateRowStyles: {
        fillColor: modoClaro ? [241, 245, 249] : [248, 250, 252]
      },
      bodyStyles: {
        textColor: [15, 23, 42]
      },
      tableLineColor: [148, 163, 184],
      tableLineWidth: 0.5
    });

    const nomeArquivo = `escala-${dataInicio}-a-${dataFim}.pdf`;
    doc.save(nomeArquivo);
  } finally {
    exportPdfBtn.disabled = false;
    exportPdfBtn.querySelector("span").innerText = "Exportar período em PDF";
  }
}

async function exportarImagemMes() {
  if (!exportImageBtn) return;

  if (!window.HTMLCanvasElement) {
    alert("Seu navegador não permite gerar a imagem agora.");
    return;
  }

  exportImageBtn.disabled = true;
  const textoOriginal = exportImageBtn.querySelector("span")?.innerText || "Exportar imagem do mês";
  if (exportImageBtn.querySelector("span")) exportImageBtn.querySelector("span").innerText = "Gerando imagem...";

  try {
    const blob = await gerarImagemMesSelecionado();
    if (!blob) throw new Error("Canvas não gerou a imagem.");

    const ano = dataAtual.getFullYear();
    const mes = String(dataAtual.getMonth() + 1).padStart(2, "0");
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `escala-${ano}-${mes}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (erro) {
    console.error("Erro ao exportar imagem do mês:", erro);
    alert("Não foi possível exportar a imagem do mês. Tente novamente.");
  } finally {
    exportImageBtn.disabled = false;
    if (exportImageBtn.querySelector("span")) exportImageBtn.querySelector("span").innerText = textoOriginal;
  }
}

async function gerarImagemMesSelecionado() {
  const largura = 1400;
  const altura = 1700;
  const margem = 70;
  const canvas = document.createElement("canvas");
  canvas.width = largura;
  canvas.height = altura;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Contexto 2D indisponível.");

  const cores = {
    azul: "#1d1d6b",
    verde: "#199e48",
    laranja: "#fe5e1d",
    branco: "#fff",
    preto: "#000",
    cinza: "#f3f4f6",
    borda: "#d8dce8"
  };
  const ano = dataAtual.getFullYear();
  const mes = dataAtual.getMonth();
  const registrosMes = coletarRegistrosMes(ano, mes);
  const nomeGuerra = obterNomeExibicao(configAtual.nomeUsuario || "");
  const tituloMes = `${mesesNome[mes]} de ${ano}`;

  ctx.fillStyle = cores.branco;
  ctx.fillRect(0, 0, largura, altura);

  desenharRetanguloArredondado(ctx, margem, margem, largura - margem * 2, 240, 34, cores.azul);
  const logo = await carregarImagem("./assets/img-logo-trivia-white.svg").catch(() => null);
  if (logo) {
    desenharImagemContida(ctx, logo, margem + 42, margem + 42, 360, 90);
  } else {
    ctx.fillStyle = cores.branco;
    ctx.font = "bold 42px Arial, sans-serif";
    ctx.fillText("Trivia Trens", margem + 42, margem + 88);
  }

  ctx.fillStyle = cores.branco;
  ctx.textAlign = "right";
  ctx.font = "bold 58px Arial, sans-serif";
  ctx.fillText("Escala mensal", largura - margem - 42, margem + 92);
  ctx.font = "bold 42px Arial, sans-serif";
  ctx.fillText(tituloMes, largura - margem - 42, margem + 150);
  ctx.font = "28px Arial, sans-serif";
  ctx.fillText(`Nome de guerra: ${nomeGuerra || "Não configurado"}`, largura - margem - 42, margem + 197);
  ctx.textAlign = "left";

  const legendaY = margem + 280;
  desenharLegendaImagem(ctx, margem, legendaY, cores);

  const calendarioX = margem;
  const calendarioY = legendaY + 90;
  const calendarioLargura = largura - margem * 2;
  const headerSemanaAltura = 72;
  const celulaLargura = calendarioLargura / 7;
  const celulaAltura = 165;
  const diasSemana = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SAB"];
  const primeiroDia = new Date(ano, mes, 1).getDay();
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  const totalCelulas = Math.ceil((primeiroDia + diasNoMes) / 7) * 7;

  desenharRetanguloArredondado(ctx, calendarioX, calendarioY, calendarioLargura, headerSemanaAltura + (totalCelulas / 7) * celulaAltura, 26, cores.branco, cores.borda);

  diasSemana.forEach((dia, index) => {
    const x = calendarioX + index * celulaLargura;
    ctx.fillStyle = cores.azul;
    ctx.fillRect(x, calendarioY, celulaLargura, headerSemanaAltura);
    ctx.fillStyle = cores.branco;
    ctx.font = "bold 26px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(dia, x + celulaLargura / 2, calendarioY + 45);
  });

  for (let celula = 0; celula < totalCelulas; celula++) {
    const dia = celula - primeiroDia + 1;
    const coluna = celula % 7;
    const linha = Math.floor(celula / 7);
    const x = calendarioX + coluna * celulaLargura;
    const y = calendarioY + headerSemanaAltura + linha * celulaAltura;

    if (dia < 1 || dia > diasNoMes) {
      desenharRetanguloArredondado(ctx, x + 10, y + 10, celulaLargura - 20, celulaAltura - 20, 20, "#f7f7fb", "#eef0f6");
      continue;
    }

    const data = formatKey(criarDataLocal(ano, mes + 1, dia));
    const registro = registrosMes.get(data);
    const status = registro?.status === "FOLGA" ? "OFF" : getStatus(criarDataLocal(ano, mes + 1, dia));

    desenharDiaImagem(ctx, {
      x,
      y,
      largura: celulaLargura,
      altura: celulaAltura,
      dia,
      registro,
      status,
      cores
    });
  }

  ctx.fillStyle = cores.preto;
  ctx.font = "22px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Gerado em ${new Date().toLocaleString("pt-BR")}`, largura / 2, altura - 50);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png", 0.95));
}

function desenharDiaImagem(ctx, { x, y, largura, altura, dia, registro, status, cores }) {
  const padding = 10;
  const cardX = x + padding;
  const cardY = y + padding;
  const cardLargura = largura - padding * 2;
  const cardAltura = altura - padding * 2;
  const ehFolga = registro?.status === "FOLGA" || status === "OFF";
  const ehTrabalho = Boolean(registro && registro.status !== "FOLGA");
  const corPrincipal = ehTrabalho ? cores.verde : ehFolga ? cores.laranja : "#6b7280";
  const corFundo = ehTrabalho ? "#f0fbf4" : ehFolga ? "#fff3ed" : "#f7f7fb";
  const textoStatus = ehTrabalho ? "TRABALHO" : ehFolga ? "FOLGA" : "PREVISTO";

  ctx.save();
  ctx.shadowColor = "rgba(29, 29, 107, 0.10)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 7;
  desenharRetanguloArredondado(ctx, cardX, cardY, cardLargura, cardAltura, 22, corFundo, "#e6e8f0");
  ctx.restore();

  desenharRetanguloArredondado(ctx, cardX, cardY, cardLargura, 12, 8, corPrincipal);

  ctx.fillStyle = corPrincipal;
  ctx.beginPath();
  ctx.arc(cardX + 28, cardY + 38, 23, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = cores.branco;
  ctx.font = "bold 23px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(String(dia), cardX + 28, cardY + 47);

  desenharChipImagem(ctx, textoStatus, cardX + 60, cardY + 21, cardLargura - 74, 34, corPrincipal, cores.branco, 18);

  ctx.textAlign = "left";
  if (ehTrabalho) {
    const local = normalizarTextoPDF(registro.local || "-");
    const corLocal = local === "EGO" ? cores.laranja : local === "BAS" ? cores.azul : cores.preto;
    desenharChipImagem(ctx, local || "-", cardX + 18, cardY + 75, 72, 34, corLocal, cores.branco, 20);

    ctx.fillStyle = cores.preto;
    ctx.font = "bold 31px Arial, sans-serif";
    ctx.fillText(registro.entrada || "-", cardX + 104, cardY + 103);

    ctx.fillStyle = "#4b5563";
    ctx.font = "18px Arial, sans-serif";
    ctx.fillText("Entrada", cardX + 104, cardY + 128);
  } else if (ehFolga) {
    ctx.fillStyle = cores.laranja;
    ctx.font = "bold 30px Arial, sans-serif";
    ctx.fillText("Dia livre", cardX + 18, cardY + 101);
    ctx.fillStyle = "#7c2d12";
    ctx.font = "18px Arial, sans-serif";
    ctx.fillText("Sem turno na escala", cardX + 18, cardY + 128);
  } else {
    ctx.fillStyle = "#4b5563";
    ctx.font = "bold 25px Arial, sans-serif";
    ctx.fillText("Sem horário", cardX + 18, cardY + 101);
    ctx.font = "18px Arial, sans-serif";
    ctx.fillText("Aguardando importação", cardX + 18, cardY + 128);
  }
}

function desenharChipImagem(ctx, texto, x, y, largura, altura, preenchimento, corTexto, tamanhoFonte = 18) {
  desenharRetanguloArredondado(ctx, x, y, largura, altura, altura / 2, preenchimento);
  ctx.fillStyle = corTexto;
  ctx.font = `bold ${tamanhoFonte}px Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(texto, x + largura / 2, y + altura / 2 + tamanhoFonte / 3);
}

function desenharImagemContida(ctx, imagem, x, y, largura, altura) {
  const proporcaoImagem = imagem.naturalWidth / imagem.naturalHeight;
  const proporcaoCaixa = largura / altura;
  const larguraDesenho = proporcaoImagem > proporcaoCaixa ? largura : altura * proporcaoImagem;
  const alturaDesenho = proporcaoImagem > proporcaoCaixa ? largura / proporcaoImagem : altura;
  const desenhoX = x + (largura - larguraDesenho) / 2;
  const desenhoY = y + (altura - alturaDesenho) / 2;
  ctx.drawImage(imagem, desenhoX, desenhoY, larguraDesenho, alturaDesenho);
}

function coletarRegistrosMes(ano, mes) {
  const inicio = formatKey(criarDataLocal(ano, mes + 1, 1));
  const fim = formatKey(criarDataLocal(ano, mes + 1, new Date(ano, mes + 1, 0).getDate()));
  return new Map(coletarRegistrosPeriodo(inicio, fim).map((registro) => [registro.data, registro]));
}

function desenharLegendaImagem(ctx, x, y, cores) {
  const itens = [
    { texto: "Trabalho", cor: cores.verde, tipo: "ponto" },
    { texto: "Folga", cor: cores.laranja, tipo: "ponto" },
    { texto: "BAS", cor: cores.azul, tipo: "chip" },
    { texto: "EGO", cor: cores.laranja, tipo: "chip" }
  ];

  ctx.font = "bold 24px Arial, sans-serif";
  ctx.textAlign = "left";
  itens.forEach((item, index) => {
    const itemX = x + index * 235;
    if (item.tipo === "chip") {
      desenharChipImagem(ctx, item.texto, itemX, y - 18, 72, 36, item.cor, cores.branco, 19);
      ctx.fillStyle = cores.preto;
      ctx.fillText(item.texto === "BAS" ? "Base BAS" : "Base EGO", itemX + 86, y + 8);
      return;
    }

    ctx.fillStyle = item.cor;
    ctx.beginPath();
    ctx.arc(itemX + 16, y, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = cores.preto;
    ctx.fillText(item.texto, itemX + 42, y + 8);
  });
}

function desenharRetanguloArredondado(ctx, x, y, largura, altura, raio, preenchimento, borda = "") {
  ctx.beginPath();
  ctx.moveTo(x + raio, y);
  ctx.lineTo(x + largura - raio, y);
  ctx.quadraticCurveTo(x + largura, y, x + largura, y + raio);
  ctx.lineTo(x + largura, y + altura - raio);
  ctx.quadraticCurveTo(x + largura, y + altura, x + largura - raio, y + altura);
  ctx.lineTo(x + raio, y + altura);
  ctx.quadraticCurveTo(x, y + altura, x, y + altura - raio);
  ctx.lineTo(x, y + raio);
  ctx.quadraticCurveTo(x, y, x + raio, y);
  ctx.closePath();

  if (preenchimento) {
    ctx.fillStyle = preenchimento;
    ctx.fill();
  }

  if (borda) {
    ctx.strokeStyle = borda;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function carregarImagem(src) {
  return new Promise((resolve, reject) => {
    const imagem = new Image();
    imagem.onload = () => resolve(imagem);
    imagem.onerror = reject;
    imagem.src = src;
  });
}

function renderCalendar() {
  const cal = document.getElementById("calendar");
  const mesLabel = document.getElementById("mesAtual");

  cal.innerHTML = "";

  const ano = dataAtual.getFullYear();
  const mes = dataAtual.getMonth();

  mesLabel.innerText = `${mesesNome[mes]} de ${ano}`;

  const dias = new Date(ano, mes + 1, 0).getDate();
  const hoje = formatKey(new Date());

  let dados = JSON.parse(localStorage.getItem(chaveUsuarioLocal("escala"))) || [];

  const primeiroDia = new Date(ano, mes, 1).getDay();

  for (let i = 0; i < primeiroDia; i++) {
    const vazio = document.createElement("div");
    vazio.className = "empty-day";
    cal.appendChild(vazio);
  }

  for (let i = 1; i <= dias; i++) {
    const d = new Date(ano, mes, i);
    const key = formatKey(d);

    const registro = dados.find(x => x.data === key);

    const div = document.createElement("div");
    div.className = "day";
    div.onclick = () => irParaData(key);

    if (key === hoje) div.classList.add("today");

    const status = getStatus(d);

    if (status === "WORK") div.classList.add("work-day");
    else if (status === "OFF") div.classList.add("off-day");
    else div.classList.add("none-day");

    div.innerHTML = `
      <div class="day-topo">
        <div class="day-num">${i}</div>
        ${registro ? `<div class="dot"></div>` : ""}
      </div>
      <div class="day-info">
        ${registro?.local || ""}
        ${registro?.entrada ? `<br>${registro.entrada}` : ""}
      </div>
    `;

    cal.appendChild(div);
  }
}

function renderLista() {
  const lista = document.getElementById("lista");

  let dados = JSON.parse(localStorage.getItem(chaveUsuarioLocal("escala")) || "[]");
  dados.sort((a, b) => {
    const aData = parseDataEscala(a.data);
    const bData = parseDataEscala(b.data);

    if (!aData && !bData) return 0;
    if (!aData) return 1;
    if (!bData) return -1;

    return aData - bData;
  });
  const ocultarPassados = localStorage.getItem(filtroDiasKey) === "1";
  const hoje = formatKey(new Date());

  lista.innerHTML = `
    <div class="lista-topo">
      <div>
        <div class="lista-titulo">Próximos detalhes da escala</div>
        <div class="lista-subtitulo">Toque em um mês para ver os dias.</div>
      </div>
      <div class="lista-badge" id="listaBadgeCount">0 registros</div>
    </div>
    <div class="lista-filtros">
      <label class="filtro-passados">
        <input type="checkbox" id="ocultarPassados" ${ocultarPassados ? "checked" : ""}>
        <span>Ocultar dias que já passaram</span>
      </label>
    </div>
  `;

  lista.innerHTML += renderEscalaHoje(dados, hoje);

  if (!dados.length) {
    atualizarBadgeLista(0);
    lista.innerHTML += '<div class="lista-vazia">Nenhum registro encontrado. Importe um PDF para preencher sua escala.</div>';
    return;
  }

  const agrupado = {};

  dados.forEach(d => {
    const date = parseDataEscala(d.data);
    if (!date) return;

    const ano = date.getFullYear();
    const mes = date.getMonth();

    if (!agrupado[ano]) agrupado[ano] = {};
    if (!agrupado[ano][mes]) agrupado[ano][mes] = [];

    agrupado[ano][mes].push(d);
  });

  Object.keys(agrupado).forEach(ano => {
    const anoBloco = document.createElement("section");
    anoBloco.className = "ano-bloco";

    const anoHeader = document.createElement("div");
    anoHeader.className = "ano-header";
    anoHeader.innerText = ano;

    anoBloco.appendChild(anoHeader);

    Object.keys(agrupado[ano]).forEach(mes => {

      const mesId = `mes-${ano}-${mes}`;

      const mesHeader = document.createElement("div");
      mesHeader.className = "mes-header";
      mesHeader.innerText = `${mesesNome[mes]} de ${ano}`;
      mesHeader.onclick = () => toggleMes(mesId);

      const conteudo = document.createElement("div");
      conteudo.className = "mes-conteudo";
      conteudo.id = mesId;

      const mesInner = document.createElement("div");
      mesInner.className = "mes-inner";

      if (ano == new Date().getFullYear() && mes == new Date().getMonth()) {
        conteudo.classList.add("ativo");
        mesHeader.classList.add("aberto");
      }

      agrupado[ano][mes].forEach(d => {

        const div = document.createElement("div");
        div.className = "card";
        div.id = "dia-" + d.data;
        div.dataset.data = d.data;
        div.addEventListener("click", () => toggleCardExpansao(div));

        if (d.data === hoje) div.classList.add("today");

        if (d.status === "FOLGA") {
          div.innerHTML = `
            <div class="card-topo">
              <div class="card-data">${formatarData(d.data)}</div>
              <div class="card-badge folga">Folga</div>
            </div>
            <div class="card-linha folga">Dia livre para descansar ou planejar a próxima jornada.</div>
            <div class="card-extra">
              <div class="card-extra-inner">
                <button class="btn-editar-dia" type="button" data-action="editar">Editar este dia</button>
              </div>
            </div>
          `;
        } else {
          div.innerHTML = `
            <div class="card-topo">
              <div class="card-data">${formatarData(d.data)}</div>
              <div class="card-badge trabalho">Trabalho</div>
            </div>
            <div class="card-grid">
              <div class="card-linha"><strong>Entrada</strong>${d.entrada}</div>
              <div class="card-linha"><strong>Saída</strong>${d.saida}</div>
              <div class="card-linha"><strong>Local</strong>${d.local}</div>
              <div class="card-linha"><strong>Sair de casa</strong>${d.sairCasa}</div>
              <div class="card-linha"><strong>Começar a arrumar</strong>${d.arrumar}</div>
            </div>
            <div class="card-extra">
              <div class="card-extra-inner">
                <button class="btn-editar-dia" type="button" data-action="editar">Editar este dia</button>
              </div>
            </div>
          `;
        }

        const botaoEditar = div.querySelector('[data-action="editar"]');
        botaoEditar?.addEventListener("click", (event) => {
          event.stopPropagation();
          abrirModalEdicao(d.data);
        });

        if (cardExpandidoData === d.data) {
          div.classList.add("expanded");
        }

        mesInner.appendChild(div);
      });


      conteudo.appendChild(mesInner);

      anoBloco.appendChild(mesHeader);
      anoBloco.appendChild(conteudo);
    });

    lista.appendChild(anoBloco);
  });

  aplicarFiltroDiasPassadosNoDOM();

    const filtroPassadosInput = document.getElementById("ocultarPassados");
    filtroPassadosInput?.addEventListener("change", (event) => {
      localStorage.setItem(filtroDiasKey, event.target.checked ? "1" : "0");
      aplicarFiltroDiasPassadosNoDOM();
    });
}

function toggleCardExpansao(card) {
  const dataCard = card?.dataset?.data;
  if (!dataCard) return;

  const jaExpandido = card.classList.contains("expanded");

  document.querySelectorAll("#lista .card.expanded").forEach((el) => {
    el.classList.remove("expanded");
  });

  if (jaExpandido) {
    cardExpandidoData = null;
    return;
  }

  card.classList.add("expanded");
  cardExpandidoData = dataCard;
}

function atualizarBadgeLista(total) {
  const badge = document.getElementById("listaBadgeCount");
  if (!badge) return;
  badge.innerText = `${total} registro${total === 1 ? "" : "s"}`;
}

function aplicarFiltroDiasPassadosNoDOM() {
  const ocultarPassados = localStorage.getItem(filtroDiasKey) === "1";
  const hojeNumero = partesParaNumero(new Date());
  if (!hojeNumero) return;

  let totalVisiveis = 0;

  document.querySelectorAll("#lista .card").forEach((card) => {
    const numeroCard = partesParaNumero(card.dataset.data);
    if (numeroCard === null) return;

    const esconder = ocultarPassados && numeroCard < hojeNumero;

    card.style.display = esconder ? "none" : "";

    if (!esconder) {
      totalVisiveis += 1;
    }
  });

  document.querySelectorAll("#lista .mes-conteudo").forEach((conteudo) => {
    const cardsVisiveis = [...conteudo.querySelectorAll(".card")].some(
      (card) => card.style.display !== "none"
    );

    const headerMes = conteudo.previousElementSibling;
    if (!cardsVisiveis) {
      conteudo.style.display = "none";
      if (headerMes) headerMes.style.display = "none";
      return;
    }

    conteudo.style.display = "";
    if (headerMes) headerMes.style.display = "";
  });

  document.querySelectorAll("#lista .ano-bloco").forEach((anoBloco) => {
    const temMesVisivel = [...anoBloco.querySelectorAll(".mes-header")].some(
      (mesHeader) => mesHeader.style.display !== "none"
    );
    anoBloco.style.display = temMesVisivel ? "" : "none";
  });

  atualizarBadgeLista(totalVisiveis);
}

function renderEscalaHoje(dados, hoje) {
  const hojeNumero = partesParaNumero(hoje);
  const registroHoje = dados.find((d) => partesParaNumero(d.data) === hojeNumero);

  if (!registroHoje) {
    return `
      <section class="escala-hoje sem-registro">
        <div class="escala-hoje-titulo">Escala de hoje</div>
        <div class="escala-hoje-linha">Hoje (${formatarData(hoje)}) ainda não possui registro importado.</div>
      </section>
    `;
  }

  if (registroHoje.status === "FOLGA") {
    return `
      <section class="escala-hoje">
        <div class="escala-hoje-topo">
          <div class="escala-hoje-titulo">Escala de hoje</div>
          <div class="card-badge folga">Folga</div>
        </div>
        <div class="escala-hoje-linha">Data: ${formatarData(registroHoje.data)}</div>
        <div class="escala-hoje-linha">Dia livre para descansar.</div>
      </section>
    `;
  }

  return `
    <section class="escala-hoje">
      <div class="escala-hoje-topo">
        <div class="escala-hoje-titulo">Escala de hoje</div>
        <div class="card-badge trabalho">Trabalho</div>
      </div>
      <div class="escala-hoje-grid">
        <div class="card-linha"><strong>Entrada</strong>${registroHoje.entrada || "-"}</div>
        <div class="card-linha"><strong>Saída</strong>${registroHoje.saida || "-"}</div>
        <div class="card-linha"><strong>Local</strong>${registroHoje.local || "-"}</div>
        <div class="card-linha"><strong>Sair de casa</strong>${registroHoje.sairCasa || "-"}</div>
      </div>
    </section>
  `;
}

function toggleMes(id) {
  const conteudo = document.getElementById(id);
  const header = conteudo?.previousElementSibling;

  if (!conteudo) return;

  conteudo.classList.toggle("ativo");
  header?.classList.toggle("aberto", conteudo.classList.contains("ativo"));
}

function formatarData(data) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function irParaHoje() {
  const hoje = new Date();
  const key = formatKey(hoje);

  document.querySelectorAll(".mes-conteudo")
    .forEach(el => {
      el.classList.remove("ativo");
      el.previousElementSibling?.classList.remove("aberto");
    });

  const mesAtualId = `mes-${hoje.getFullYear()}-${hoje.getMonth()}`;
  const mesAtual = document.getElementById(mesAtualId);

  if (mesAtual) {
    mesAtual.classList.add("ativo");
    mesAtual.previousElementSibling?.classList.add("aberto");

    setTimeout(() => {
      const el = document.getElementById("dia-" + key);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    }, 100);
  }
}

function irParaData(dataStr) {
  const [ano, mes] = dataStr.split("-");

  document.querySelectorAll(".mes-conteudo")
    .forEach(el => {
      el.classList.remove("ativo");
      el.previousElementSibling?.classList.remove("aberto");
    });

  const mesId = `mes-${ano}-${Number(mes) - 1}`;
  const mesEl = document.getElementById(mesId);

  if (mesEl) {
    mesEl.classList.add("ativo");
    mesEl.previousElementSibling?.classList.add("aberto");

    setTimeout(() => {
      const el = document.getElementById("dia-" + dataStr);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

        setTimeout(() => {
          el.classList.add("flash");

          setTimeout(() => {
            el.classList.remove("flash");
          }, 1200);
        }, 500);
      }
    }, 100);
  }
}

function abrirConfiguracoes() {
  preencherFormularioConfiguracao();
  settingsModal.classList.add("aberto");
  settingsModal.setAttribute("aria-hidden", "false");
}

function fecharConfiguracoes() {
  settingsModal.classList.remove("aberto");
  settingsModal.setAttribute("aria-hidden", "true");
  applyRetroactiveInput.checked = false;
}

function carregarTemaLocal() {
  const temaSalvo = localStorage.getItem(temaClaroKey);
  // Primeira visita começa no tema claro; preferências já salvas são respeitadas.
  return temaSalvo === null ? true : temaSalvo === "1";
}

function salvarTemaLocal(ativo) {
  localStorage.setItem(temaClaroKey, ativo ? "1" : "0");
}

function aplicarTema(modoClaro) {
  document.body.classList.toggle("light-mode", Boolean(modoClaro));
}

function carregarConfigLocal() {
  const raw = localStorage.getItem(chaveUsuarioLocal("escalaConfig"));

  if (!raw) return { ...defaultConfig };

  try {
    const parsed = JSON.parse(raw);

    return {
      nomeUsuario: typeof parsed.nomeUsuario === "string" ? parsed.nomeUsuario.trim().toUpperCase() : defaultConfig.nomeUsuario,
      tipoEscala: parsed.tipoEscala === "5x2_6x1" ? "5x2_6x1" : defaultConfig.tipoEscala,
      inicioEscala: obterPartesData(parsed.inicioEscala) ? parsed.inicioEscala : defaultConfig.inicioEscala,
      faseEscala: parsed.faseEscala === "6x1" ? "6x1" : defaultConfig.faseEscala,
      egoOffsetMin: Number.isFinite(parsed.egoOffsetMin) ? parsed.egoOffsetMin : defaultConfig.egoOffsetMin,
      basOffsetMin: Number.isFinite(parsed.basOffsetMin) ? parsed.basOffsetMin : defaultConfig.basOffsetMin,
      arrumarOffsetMin: Number.isFinite(parsed.arrumarOffsetMin) ? parsed.arrumarOffsetMin : defaultConfig.arrumarOffsetMin
    };
  } catch {
    return { ...defaultConfig };
  }
}

function salvarConfigLocal(config) {
  localStorage.setItem(chaveUsuarioLocal("escalaConfig"), JSON.stringify(config));
}

async function carregarConfigUsuario() {
  if (!usuarioAtual) return { ...defaultConfig };

  try {
    const doc = await db.collection("usuarios").doc(usuarioAtual.uid).collection("config").doc("user").get();

    if (!doc.exists) {
      return { ...configAtual };
    }

    const dados = doc.data() || {};
    const configNormalizada = {
      nomeUsuario: typeof dados.nome === "string" ? dados.nome.trim().toUpperCase() : defaultConfig.nomeUsuario,
      tipoEscala: dados.tipoEscala === "5x2_6x1" ? "5x2_6x1" : defaultConfig.tipoEscala,
      inicioEscala: obterPartesData(dados.inicioEscala) ? dados.inicioEscala : defaultConfig.inicioEscala,
      faseEscala: dados.faseEscala === "6x1" ? "6x1" : defaultConfig.faseEscala,
      egoOffsetMin: Number.isFinite(dados.egoOffsetMin) ? dados.egoOffsetMin : defaultConfig.egoOffsetMin,
      basOffsetMin: Number.isFinite(dados.basOffsetMin) ? dados.basOffsetMin : defaultConfig.basOffsetMin,
      arrumarOffsetMin: Number.isFinite(dados.arrumarOffsetMin) ? dados.arrumarOffsetMin : defaultConfig.arrumarOffsetMin
    };

    salvarConfigLocal(configNormalizada);
    return configNormalizada;
  } catch (erro) {
    console.warn("Não foi possível carregar configurações do banco. Usando cache local.", erro);
    return { ...configAtual };
  }
}

async function salvarConfigUsuario(config) {
  const configNormalizada = {
    nomeUsuario: (config.nomeUsuario || "").trim().toUpperCase(),
    tipoEscala: config.tipoEscala === "5x2_6x1" ? "5x2_6x1" : "6x2",
    inicioEscala: config.inicioEscala,
    faseEscala: config.faseEscala === "6x1" ? "6x1" : "5x2",
    egoOffsetMin: config.egoOffsetMin,
    basOffsetMin: config.basOffsetMin,
    arrumarOffsetMin: config.arrumarOffsetMin
  };

  if (usuarioAtual) {
    try {
      await db.collection("usuarios").doc(usuarioAtual.uid).collection("config").doc("user").set({
        nome: configNormalizada.nomeUsuario,
        tipoEscala: configNormalizada.tipoEscala,
        inicioEscala: configNormalizada.inicioEscala,
        faseEscala: configNormalizada.faseEscala,
        egoOffsetMin: configNormalizada.egoOffsetMin,
        basOffsetMin: configNormalizada.basOffsetMin,
        arrumarOffsetMin: configNormalizada.arrumarOffsetMin
      }, { merge: true });
    } catch (erro) {
      console.warn("Não foi possível salvar configurações no banco. Configuração salva localmente.", erro);
    }
  }

  salvarConfigLocal(configNormalizada);
}

function preencherFormularioConfiguracao() {
  nomeUsuarioInput.value = configAtual.nomeUsuario;
  if (tipoEscalaInput) tipoEscalaInput.value = configAtual.tipoEscala || defaultConfig.tipoEscala;
  if (inicioEscalaInput) inicioEscalaInput.value = configAtual.inicioEscala || defaultConfig.inicioEscala;
  if (faseEscalaInput) faseEscalaInput.value = configAtual.faseEscala || defaultConfig.faseEscala;
  atualizarCamposTipoEscala();
  nomeAtualConfiguradoSpan.innerText = obterNomeExibicao(configAtual.nomeUsuario);

  const ego = paraHoraMinuto(configAtual.egoOffsetMin);
  const bas = paraHoraMinuto(configAtual.basOffsetMin);
  const arrumar = paraHoraMinuto(configAtual.arrumarOffsetMin);

  egoHoursInput.value = ego.h;
  egoMinutesInput.value = ego.m;

  basHoursInput.value = bas.h;
  basMinutesInput.value = bas.m;

  arrumarHoursInput.value = arrumar.h;
  arrumarMinutesInput.value = arrumar.m;

  if (lightModeToggle) {
    lightModeToggle.checked = carregarTemaLocal();
  }
}

function lerConfigDoFormulario() {
  const nomeUsuario = (nomeUsuarioInput.value || "").trim().toUpperCase();
  const tipoEscala = tipoEscalaInput?.value === "5x2_6x1" ? "5x2_6x1" : "6x2";
  const inicioEscala = (inicioEscalaInput?.value || "").trim();
  const faseEscala = faseEscalaInput?.value === "6x1" ? "6x1" : "5x2";
  const egoOffsetMin = paraMinutosTotais(egoHoursInput.value, egoMinutesInput.value);
  const basOffsetMin = paraMinutosTotais(basHoursInput.value, basMinutesInput.value);
  const arrumarOffsetMin = paraMinutosTotais(arrumarHoursInput.value, arrumarMinutesInput.value);

  const partesInicioEscala = obterPartesData(inicioEscala);
  if (!partesInicioEscala) {
    alert("Escolha uma data válida para o início da escala.");
    return null;
  }

  const dataInicioEscala = criarDataLocal(partesInicioEscala.ano, partesInicioEscala.mes, partesInicioEscala.dia);
  if (tipoEscala === "5x2_6x1" && dataInicioEscala.getDay() !== 1) {
    alert("Para escala 5x2 / 6x1, o início da contagem precisa ser uma segunda-feira.");
    return null;
  }

  if (egoOffsetMin === null || basOffsetMin === null || arrumarOffsetMin === null) {
    alert("Preencha horas e minutos com valores válidos.");
    return null;
  }

  return {
    nomeUsuario,
    tipoEscala,
    inicioEscala: formatKey(dataInicioEscala),
    faseEscala,
    egoOffsetMin,
    basOffsetMin,
    arrumarOffsetMin
  };
}


function atualizarCamposTipoEscala() {
  const ehAlternada = tipoEscalaInput?.value === "5x2_6x1";
  if (faseEscalaLabel) {
    faseEscalaLabel.style.display = ehAlternada ? "flex" : "none";
  }
}

function obterNomeExibicao(nome) {
  return nome ? nome : "(sem nome configurado)";
}

function abrirModalNovoDia() {
  registroEditandoData = null;
  preencherFormularioEdicao({
    data: formatKey(new Date()),
    status: "TRABALHO",
    entrada: "-",
    saida: "-",
    local: "-",
    sairCasa: "-",
    arrumar: "-"
  });
  editModal.classList.add("aberto");
  editModal.setAttribute("aria-hidden", "false");
}

function abrirModalEdicao(data) {
  const dados = JSON.parse(localStorage.getItem(chaveUsuarioLocal("escala")) || "[]");
  const registro = dados.find((item) => item.data === data);

  if (!registro) {
    alert("Registro não encontrado para edição.");
    return;
  }

  registroEditandoData = data;
  preencherFormularioEdicao(registro);
  editModal.classList.add("aberto");
  editModal.setAttribute("aria-hidden", "false");
}

function fecharModalEdicao() {
  registroEditandoData = null;
  editModal.classList.remove("aberto");
  editModal.setAttribute("aria-hidden", "true");
}

function preencherFormularioEdicao(registro) {
  const partesData = obterPartesData(registro.data);
  editDataInput.value = partesData ? formatKey(criarDataLocal(partesData.ano, partesData.mes, partesData.dia)) : "";
  editStatusInput.value = registro.status || "TRABALHO";
  editEntradaInput.value = registro.entrada || "-";
  editSaidaInput.value = registro.saida || "-";
  editLocalInput.value = registro.local || "-";
  editSairCasaInput.value = registro.sairCasa || "-";
  editArrumarInput.value = registro.arrumar || "-";
}

async function salvarEdicaoRegistro() {
  const criandoNovoRegistro = !registroEditandoData;
  const dataOriginal = registroEditandoData;

  const dados = JSON.parse(localStorage.getItem(chaveUsuarioLocal("escala")) || "[]");
  const indice = criandoNovoRegistro ? -1 : dados.findIndex((item) => item.data === dataOriginal);

  if (!criandoNovoRegistro && indice === -1) {
    alert("Não foi possível localizar o registro para salvar.");
    return;
  }

  const status = editStatusInput.value === "FOLGA" ? "FOLGA" : "TRABALHO";
  const partesNovaData = obterPartesData((editDataInput.value || "").trim());
  if (!partesNovaData) {
    alert("Informe uma data válida para o dia da escala.");
    return;
  }
  const novaData = formatKey(criarDataLocal(partesNovaData.ano, partesNovaData.mes, partesNovaData.dia));

  const conflitoData = dados.some((item, idx) => idx !== indice && item.data === novaData);
  if (conflitoData) {
    alert("Já existe um registro para esta data.");
    return;
  }

  const valorOuTraco = (valor) => {
    const limpo = (valor || "").trim();
    return limpo ? limpo : "-";
  };

  const registroAtualizado = {
    data: novaData,
    status,
    entrada: status === "FOLGA" ? "-" : valorOuTraco(editEntradaInput.value),
    saida: status === "FOLGA" ? "-" : valorOuTraco(editSaidaInput.value),
    local: status === "FOLGA" ? "-" : valorOuTraco(editLocalInput.value).toUpperCase(),
    sairCasa: status === "FOLGA" ? "-" : valorOuTraco(editSairCasaInput.value),
    arrumar: status === "FOLGA" ? "-" : valorOuTraco(editArrumarInput.value)
  };

  saveEditModalBtn.disabled = true;
  saveEditModalBtn.innerText = "Salvando...";

  try {
    if (criandoNovoRegistro) {
      dados.push(registroAtualizado);
    } else {
      dados[indice] = registroAtualizado;
    }
    localStorage.setItem(chaveUsuarioLocal("escala"), JSON.stringify(dados));
    fecharModalEdicao();
    render();

    if (usuarioAtual) {
      if (!criandoNovoRegistro && dataOriginal !== novaData) {
        await excluirRegistroEscala(dataOriginal);
      }
      await salvar(registroAtualizado);
    }
  } catch (erro) {
    console.error("Erro ao salvar edição do dia:", erro);
    if (usuarioAtual) {
      alert("A escala foi atualizada localmente, mas não foi possível sincronizar com a nuvem agora.");
    }
  } finally {
    saveEditModalBtn.disabled = false;
    saveEditModalBtn.innerText = "Salvar ajuste";
  }
}

function paraHoraMinuto(totalMin) {
  return {
    h: Math.floor(totalMin / 60),
    m: totalMin % 60
  };
}

function paraMinutosTotais(horasRaw, minutosRaw) {
  const horas = Number(horasRaw);
  const minutos = Number(minutosRaw);

  if (!Number.isInteger(horas) || !Number.isInteger(minutos)) return null;
  if (horas < 0 || minutos < 0 || minutos > 59 || horas > 23) return null;

  return horas * 60 + minutos;
}

function navegarPara(rota) {
  const destino = rota === "viagens" ? "viagens" : "escala";
  if (window.location.hash !== `#${destino}`) {
    window.location.hash = destino;
    return;
  }
  aplicarRotaPelaHash();
}

function aplicarRotaPelaHash() {
  const rota = window.location.hash.replace("#", "") === "viagens" ? "viagens" : "escala";
  const mostrarViagens = rota === "viagens";

  pageEscala?.classList.toggle("ativo", !mostrarViagens);
  pageViagens?.classList.toggle("ativo", mostrarViagens);

  document.querySelectorAll(".route-option").forEach((item) => {
    const ativo = item.dataset.route === rota;
    item.classList.toggle("ativo", ativo);
  });

  if (routeMenuLabel) {
    routeMenuLabel.innerText = mostrarViagens ? "Viagens" : "Escala";
  }
}

function carregarViagensLocal() {
  try {
    const raw = localStorage.getItem(chaveUsuarioLocal("viagensRegistros")) || "[]";
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function salvarViagensLocal() {
  localStorage.setItem(chaveUsuarioLocal("viagensRegistros"), JSON.stringify(viagensRegistros));
}

async function carregarViagens() {
  if (!usuarioAtual) {
    viagensRegistros = carregarViagensLocal();
    selecionarUltimoDiaViagens();
    renderTabelaViagens();
    return;
  }

  try {
    const snapshot = await colecaoUsuario("Prefix").get();
    viagensRegistros = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    salvarViagensLocal();
  } catch (erro) {
    console.warn("Não foi possível carregar viagens do banco. Usando cache local.", erro);
    viagensRegistros = carregarViagensLocal();
  }

  selecionarUltimoDiaViagens();
  renderTabelaViagens();
}

function selecionarUltimoDiaViagens() {
  if (!filtroDiaViagensInput || !viagemDataInput) return;

  const ultimoDia = [...viagensRegistros]
    .map((item) => item.data)
    .filter(Boolean)
    .sort()
    .at(-1);

  const dataPadrao = ultimoDia || formatKey(new Date());
  filtroDiaViagensInput.value = dataPadrao;
  viagemDataInput.value = dataPadrao;
}

async function salvarNovaViagem(event) {
  event.preventDefault();

  const payload = coletarDadosViagem({
    data: viagemDataInput.value,
    prefixo: viagemPrefixoInput.value,
    tremId: viagemTremIdInput.value,
    estacaoInicial: viagemEstacaoInicialInput.value,
    horaInicio: viagemHoraInicioInput.value,
    estacaoFinal: viagemEstacaoFinalInput.value,
    horaFinal: viagemHoraFinalInput.value,
    observacao: viagemObservacaoInput?.value
  });

  if (!payload) return;

  const registro = { ...payload, criadoEm: new Date().toISOString() };

  try {
    if (usuarioAtual) {
      const docRef = await colecaoUsuario("Prefix").add(registro);
      registro.id = docRef.id;
    } else {
      registro.id = (window.crypto?.randomUUID?.() || `local-${Date.now()}-${Math.random().toString(16).slice(2)}`);
    }

    viagensRegistros.push(registro);
    salvarViagensLocal();
    filtroDiaViagensInput.value = registro.data;
    viagemForm.reset();
    viagemDataInput.value = registro.data;
    renderTabelaViagens();
  } catch (erro) {
    console.error("Erro ao salvar viagem:", erro);
    alert("Não foi possível registrar a viagem agora.");
  }
}

function coletarDadosViagem(campos) {
  const data = (campos.data || "").trim();
  const prefixo = (campos.prefixo || "").trim().toUpperCase();
  const tremId = (campos.tremId || "").trim().toUpperCase();
  const estacaoInicial = (campos.estacaoInicial || "").trim();
  const horaInicio = normalizarHoraValida((campos.horaInicio || "").trim());
  const estacaoFinal = (campos.estacaoFinal || "").trim();
  const horaFinal = normalizarHoraValida((campos.horaFinal || "").trim());
  const observacao = (campos.observacao || "").trim();

  if (!horaInicio || !horaFinal) {
    alert("Horários inválidos. Use o formato HH:MM (00:00 até 23:59).");
    return null;
  }

  if (!data || !prefixo || !tremId || !estacaoInicial || !estacaoFinal) {
    alert("Preencha todos os campos da viagem com valores válidos.");
    return null;
  }

  return { data, prefixo, tremId, estacaoInicial, horaInicio, estacaoFinal, horaFinal, observacao };
}

function aplicarMascaraHora(input) {
  const digitos = (input.value || "").replace(/\D/g, "").slice(0, 4);
  if (digitos.length <= 2) {
    input.value = digitos;
    return;
  }
  input.value = `${digitos.slice(0, 2)}:${digitos.slice(2)}`;
}

function normalizarHoraValida(valor) {
  const limpo = (valor || "").replace(/\D/g, "").slice(0, 4);
  if (limpo.length !== 4) return null;

  const horas = Number(limpo.slice(0, 2));
  const minutos = Number(limpo.slice(2, 4));

  if (!Number.isInteger(horas) || !Number.isInteger(minutos)) return null;
  if (horas < 0 || horas > 23 || minutos < 0 || minutos > 59) return null;

  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

function renderTabelaViagens() {
  if (!viagensTabelaContainer) return;

  const diaSelecionado = filtroDiaViagensInput?.value;
  if (!diaSelecionado) {
    viagensTabelaContainer.innerHTML = '<div class="lista-vazia">Selecione um dia para visualizar os registros.</div>';
    return;
  }

  const registrosDia = viagensRegistros
    .filter((item) => item.data === diaSelecionado)
    .sort((a, b) => {
      const criadoA = new Date(a.criadoEm || 0).getTime();
      const criadoB = new Date(b.criadoEm || 0).getTime();
      if (criadoA !== criadoB) return criadoA - criadoB;
      return (a.horaInicio || "").localeCompare(b.horaInicio || "");
    });

  if (!registrosDia.length) {
    viagensTabelaContainer.innerHTML = `<div class="lista-vazia">Nenhuma viagem registrada em ${formatarData(diaSelecionado)}.</div>`;
    return;
  }

  viagensTabelaContainer.innerHTML = `
    <div class="viagens-table-wrap">
      <table class="viagens-table">
        <thead>
          <tr>
            <th>Dia</th>
            <th>Prefixo</th>
            <th>ID do Trem</th>
            <th>Estação Inicial</th>
            <th>Hora de Início</th>
            <th>Estação Final</th>
            <th>Hora Final</th>
            <th>Obs.</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${registrosDia.map((item) => `
            <tr>
              <td>${formatarData(item.data)}</td>
              <td>${item.prefixo || "-"}</td>
              <td>${item.tremId || "-"}</td>
              <td>${item.estacaoInicial || "-"}</td>
              <td>${item.horaInicio || "-"}</td>
              <td>${item.estacaoFinal || "-"}</td>
              <td>${item.horaFinal || "-"}</td>
              <td>
                <button type="button" class="btn-observacao ${item.observacao ? "ativo" : ""}" data-action="observacao" data-id="${item.id}" aria-label="Ver observação">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18.18 8.03933L18.6435 7.57589C19.4113 6.80804 20.6563 6.80804 21.4241 7.57589C22.192 8.34374 22.192 9.58868 21.4241 10.3565L20.9607 10.82M18.18 8.03933C18.18 8.03933 18.238 9.02414 19.1069 9.89309C19.9759 10.762 20.9607 10.82 20.9607 10.82M18.18 8.03933L13.9194 12.2999C13.6308 12.5885 13.4865 12.7328 13.3624 12.8919C13.2161 13.0796 13.0906 13.2827 12.9882 13.4975C12.9014 13.6797 12.8368 13.8732 12.7078 14.2604L12.2946 15.5L12.1609 15.901M20.9607 10.82L16.7001 15.0806C16.4115 15.3692 16.2672 15.5135 16.1081 15.6376C15.9204 15.7839 15.7173 15.9094 15.5025 16.0118C15.3203 16.0986 15.1268 16.1632 14.7396 16.2922L13.5 16.7054L13.099 16.8391M13.099 16.8391L12.6979 16.9728C12.5074 17.0363 12.2973 16.9867 12.1553 16.8447C12.0133 16.7027 11.9637 16.4926 12.0272 16.3021L12.1609 15.901M13.099 16.8391L12.1609 15.901" stroke="currentColor" stroke-width="1.5"/><path d="M8 13H10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 9H14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 17H9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M3 14V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H13C16.7712 2 18.6569 2 19.8284 3.17157M21 14C21 17.7712 21 19.6569 19.8284 20.8284M4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284M19.8284 20.8284C20.7715 19.8853 20.9554 18.4796 20.9913 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                </button>
              </td>
              <td class="viagens-acoes-cell">
                <button type="button" class="btn-editar-dia btn-acao-viagem" data-action="editar" data-id="${item.id}">Editar</button>
                <button type="button" class="btn-editar-dia btn-acao-viagem excluir" data-action="excluir" data-id="${item.id}">Excluir</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;

  viagensTabelaContainer.querySelectorAll('[data-action="observacao"]').forEach((botao) => {
    botao.addEventListener("click", () => abrirModalObservacao(botao.dataset.id));
  });

  viagensTabelaContainer.querySelectorAll('[data-action="editar"]').forEach((botao) => {
    botao.addEventListener("click", () => abrirModalEdicaoViagem(botao.dataset.id));
  });

  viagensTabelaContainer.querySelectorAll('[data-action="excluir"]').forEach((botao) => {
    botao.addEventListener("click", () => excluirViagem(botao.dataset.id));
  });
}

function abrirModalEdicaoViagem(id) {
  const registro = viagensRegistros.find((item) => item.id === id);
  if (!registro) return;

  viagemEditandoId = id;
  editViagemDataInput.value = registro.data || "";
  editViagemPrefixoInput.value = registro.prefixo || "";
  editViagemTremIdInput.value = registro.tremId || "";
  editViagemEstacaoInicialInput.value = registro.estacaoInicial || "";
  editViagemHoraInicioInput.value = registro.horaInicio || "";
  editViagemEstacaoFinalInput.value = registro.estacaoFinal || "";
  editViagemHoraFinalInput.value = registro.horaFinal || "";
  editViagemObservacaoInput.value = registro.observacao || "";
  editViagemModal.classList.add("aberto");
  editViagemModal.setAttribute("aria-hidden", "false");
}

function fecharModalEdicaoViagem() {
  viagemEditandoId = null;
  editViagemModal.classList.remove("aberto");
  editViagemModal.setAttribute("aria-hidden", "true");
}

async function salvarEdicaoViagem() {
  if (!viagemEditandoId) return;

  const payload = coletarDadosViagem({
    data: editViagemDataInput.value,
    prefixo: editViagemPrefixoInput.value,
    tremId: editViagemTremIdInput.value,
    estacaoInicial: editViagemEstacaoInicialInput.value,
    horaInicio: editViagemHoraInicioInput.value,
    estacaoFinal: editViagemEstacaoFinalInput.value,
    horaFinal: editViagemHoraFinalInput.value,
    observacao: editViagemObservacaoInput?.value
  });

  if (!payload) return;

  const indice = viagensRegistros.findIndex((item) => item.id === viagemEditandoId);
  if (indice === -1) return;

  const atualizado = { ...viagensRegistros[indice], ...payload };

  saveEditViagemModalBtn.disabled = true;
  saveEditViagemModalBtn.innerText = "Salvando...";

  try {
    viagensRegistros[indice] = atualizado;
    salvarViagensLocal();
    if (usuarioAtual) {
      await colecaoUsuario("Prefix").doc(viagemEditandoId).set(atualizado, { merge: true });
    }
    filtroDiaViagensInput.value = atualizado.data;
    fecharModalEdicaoViagem();
    renderTabelaViagens();
  } catch (erro) {
    console.error("Erro ao editar viagem:", erro);
    alert("Não foi possível salvar a edição da viagem.");
  } finally {
    saveEditViagemModalBtn.disabled = false;
    saveEditViagemModalBtn.innerText = "Salvar viagem";
  }
}

async function excluirViagem(id) {
  const confirmar = window.confirm("Deseja realmente excluir esta viagem?");
  if (!confirmar) return;

  try {
    viagensRegistros = viagensRegistros.filter((item) => item.id !== id);
    salvarViagensLocal();
    if (usuarioAtual) {
      await colecaoUsuario("Prefix").doc(id).delete();
    }
    selecionarUltimoDiaViagens();
    renderTabelaViagens();
  } catch (erro) {
    console.error("Erro ao excluir viagem:", erro);
    alert("Não foi possível excluir a viagem.");
  }
}

function abrirModalObservacao(id) {
  const registro = viagensRegistros.find((item) => item.id === id);
  if (!registro) return;

  observacaoConteudo.innerText = registro.observacao || "Esta viagem não possui observação.";
  viewObservacaoModal.classList.add("aberto");
  viewObservacaoModal.setAttribute("aria-hidden", "false");
}

function fecharModalObservacao() {
  viewObservacaoModal.classList.remove("aberto");
  viewObservacaoModal.setAttribute("aria-hidden", "true");
}

function controlarBotaoTopo() {
  if (!scrollTopBtn) return;
  const mostrar = window.scrollY > 260;
  scrollTopBtn.classList.toggle("visivel", mostrar);
}

async function init() {
  try {
    configAtual = await carregarConfigUsuario();
  } catch (e) {
    console.warn("Erro ao carregar configurações. Mantendo cache local.", e);
  }

  try {
    await carregarDados();
    await carregarViagens();
    render();
  } catch (e) {
    console.error("Erro ao carregar dados:", e);
  }
}
