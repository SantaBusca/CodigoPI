const state = {
  produtos: [],
  categorias: [],
  coordsMap: {}
};

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const count = document.getElementById("count");
const clearBtn = document.getElementById("clearBtn");
const listaProdutosArea = document.getElementById("listaProdutosArea");
const userLatInput = document.getElementById("userLat");
const userLonInput = document.getElementById("userLon");
const btnGeoAtual = document.getElementById("btnGeoAtual");
const statusDiv = document.getElementById("status");

const getUserLocation = () => {
  const lat = parseFloat(userLatInput.value);
  const lon = parseFloat(userLonInput.value);
  return Number.isFinite(lat) && Number.isFinite(lon) ? { lat, lon } : null;
};

const distance = (lat1, lon1, lat2, lon2) => {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLon = (lon2 - lon1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const setStatus = (text) => { statusDiv.textContent = text; };

const updateCoordsMap = () => {
  state.coordsMap = {};
  state.categorias.forEach(cat => cat.locais.forEach(local => {
    state.coordsMap[local.nome] = { lat: local.lat, lon: local.lon };
  }));
};

const formatPrice = (value) => `R$ ${Number(value).toFixed(2)}`;

const renderProductList = (filter = "") => {
  const query = filter.trim().toLowerCase();
  const produtosFiltrados = query
    ? state.produtos.filter(prod =>
        prod.nome.toLowerCase().includes(query) ||
        prod.categoria.toLowerCase().includes(query) ||
        prod.itens.some(item => item.marca.toLowerCase().includes(query))
      )
    : state.produtos;

  count.textContent = produtosFiltrados.length;
  listaProdutosArea.querySelector("#listaProdutos").innerHTML = produtosFiltrados.length
    ? produtosFiltrados.map(prod => `
        <div class="produtoDisponivel" data-prod="${prod.nome}">
          <span>${prod.emoji}</span>
          <span>${prod.nome}</span>
        </div>
      `).join("")
    : `<span style="color:#777; padding: 10px;">Nenhum produto disponível</span>`;

  const items = produtosFiltrados.map(prod => {
    const userLocation = getUserLocation();
    const itensHTML = prod.itens.map(item => {
      const mercados = item.mercados
        .map(m => ({
          ...m,
          distancia: userLocation && state.coordsMap[m.nome]
            ? distance(userLocation.lat, userLocation.lon, state.coordsMap[m.nome].lat, state.coordsMap[m.nome].lon)
            : null
        }))
        .sort((a, b) => (a.distancia ?? Infinity) - (b.distancia ?? Infinity))
        .map(m => {
          const coords = state.coordsMap[m.nome];
          const dataCoords = coords ? `data-lat="${coords.lat}" data-lon="${coords.lon}"` : "";
          return `
            <div class="mercadoLinha${coords ? " mercadoClicavel" : ""}" ${dataCoords}>
              <div>
                <span>${m.nome}</span>
                ${m.distancia !== null ? `<small style="color:#777; display:block;">(${m.distancia.toFixed(2)} km de distância)</small>` : ""}
              </div>
              <div class="mercadoPrecoBloco">
                <strong>${formatPrice(m.preco)}</strong>
                ${coords ? `<small class="mapsTxt">🗺️ Ver rota</small>` : ""}
              </div>
            </div>
          `;
        }).join("");

      return `
        <div class="produtoComparacao">
          <div class="marcaTitulo">${item.marca}</div>
          ${mercados}
        </div>
      `;
    }).join("");

    return `
      <div class="cardPesquisa">
        <div class="pesquisaHeader">
          <span class="emojiGrande">${prod.emoji}</span>
          <div>
            <h2>${prod.nome}</h2>
            <span class="categoriaPesquisa">${prod.categoria}</span>
          </div>
        </div>
        <div class="comparacoesGrid">${itensHTML}</div>
      </div>
    `;
  }).join("");

  grid.innerHTML = produtosFiltrados.length ? items : `<div class="empty">Nenhum produto encontrado</div>`;
};

const renderCategories = () => {
  const userLocation = getUserLocation();
  grid.innerHTML = state.categorias.map(cat => {
    const locais = cat.locais
      .map(local => ({
        ...local,
        distancia: userLocation ? distance(userLocation.lat, userLocation.lon, local.lat, local.lon) : null
      }))
      .sort((a, b) => (a.distancia ?? Infinity) - (b.distancia ?? Infinity))
      .map(local => `
        <div class="localCard">
          <h3>${local.nome}</h3>
          <span>${cat.nome}</span>
          ${local.distancia !== null ? `<span class="distanciaTxt">📍 a ${local.distancia.toFixed(2)} km</span>` : ""}
        </div>
      `).join("");

    return `
      <div class="categoriaBox">
        <h2 class="categoriaTitulo">${cat.nome}</h2>
        <div class="locaisGrid">${locais}</div>
      </div>
    `;
  }).join("");
};

const debounce = (fn, ms) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), ms);
  };
};

const carregarDados = async () => {
  setStatus("Carregando dados...");
  try {
    const response = await fetch("/api/dados");
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const data = await response.json();
    state.produtos = data.produtos || [];
    state.categorias = data.categorias || [];
    updateCoordsMap();
    setStatus("Dados carregados.");
    renderCategories();
    renderProductList();
  } catch (error) {
    setStatus("Erro ao carregar dados da API.");
    console.error(error);
  }
};

const handleSearch = () => {
  const query = search.value.trim();
  if (!query) {
    renderCategories();
    renderProductList();
    return;
  }
  renderProductList(query);
};

const attachEvents = () => {
  search.addEventListener("focus", () => {
    listaProdutosArea.classList.add("active");
    renderProductList(search.value);
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".searchContainer")) {
      listaProdutosArea.classList.remove("active");
    }
  });

  search.addEventListener("input", debounce(handleSearch, 150));
  userLatInput.addEventListener("input", debounce(handleSearch, 150));
  userLonInput.addEventListener("input", debounce(handleSearch, 150));

  clearBtn.addEventListener("click", () => {
    search.value = "";
    renderCategories();
    renderProductList();
  });

  listaProdutosArea.addEventListener("click", (event) => {
    const prodCard = event.target.closest(".produtoDisponivel");
    if (!prodCard) return;
    search.value = prodCard.dataset.prod;
    handleSearch();
    listaProdutosArea.classList.remove("active");
  });

  btnGeoAtual.addEventListener("click", () => {
    if (!navigator.geolocation) {
      setStatus("Geolocalização não é suportada pelo seu navegador.");
      return;
    }
    btnGeoAtual.innerText = "Carregando...";
    btnGeoAtual.disabled = true;
    navigator.geolocation.getCurrentPosition(
      (position) => {
        userLatInput.value = position.coords.latitude.toFixed(6);
        userLonInput.value = position.coords.longitude.toFixed(6);
        btnGeoAtual.innerText = "📍 Localização Ativa";
        btnGeoAtual.disabled = false;
        setStatus("Localização obtida com sucesso.");
        handleSearch();
      },
      (error) => {
        btnGeoAtual.innerText = "📍 Usar minha localização";
        btnGeoAtual.disabled = false;
        const msgs = {
          [error.PERMISSION_DENIED]: "Permissão negada. Clique no cadeado da barra de endereço e permita a localização.",
          [error.POSITION_UNAVAILABLE]: "Localização indisponível. Verifique o GPS ou digite as coordenadas manualmente.",
          [error.TIMEOUT]: "Tempo esgotado. Tente novamente ou digite as coordenadas manualmente.",
        };
        setStatus(msgs[error.code] || "Erro ao obter localização. Digite manualmente.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });

  grid.addEventListener("click", (event) => {
    const linha = event.target.closest(".mercadoClicavel");
    if (!linha) return;
    const destLat = linha.dataset.lat;
    const destLon = linha.dataset.lon;
    const userLocation = getUserLocation();

    if (userLocation) {
      window.open(
        `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lon}&destination=${destLat},${destLon}&travelmode=driving`,
        "_blank"
      );
    } else if (navigator.geolocation) {
      const newTab = window.open("", "_blank");
      navigator.geolocation.getCurrentPosition(
        (position) => {
          newTab.location.href = `https://www.google.com/maps/dir/?api=1&origin=${position.coords.latitude},${position.coords.longitude}&destination=${destLat},${destLon}&travelmode=driving`;
        },
        () => {
          newTab.location.href = `https://www.google.com/maps/search/?api=1&query=${destLat},${destLon}`;
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      window.open(`https://www.google.com/maps/search/?api=1&query=${destLat},${destLon}`, "_blank");
    }
  });
};

attachEvents();
carregarDados();
