const produtos = [
    {
      nome:"Arroz",
      emoji:"🍚",
      categoria:"Supermercados",
      itens:[
        {
          marca:"Tio João",
          mercados:[
            { nome:"Varejão Supermercado", preco:22.90 },
            { nome:"Supermercado Rodrigues", preco:21.50 },
            { nome:"Mercadinho Santa Rita", preco:24.90 }
          ]
        },
        {
          marca:"Caçarola",
          mercados:[
            { nome:"Mercadinho Santa Rita", preco:20.90 },
            { nome:"Supermercado Rodrigues", preco:19.99 },
            { nome:"Varejão Supermercado", preco:21.90 }
          ]
        }
      ]
    },
    {
      nome:"Feijão",
      emoji:"🫘", 
      categoria:"Supermercados",
      itens:[
        {
          marca:"Kicaldo",
          mercados:[
            { nome:"Varejão Supermercado", preco:8.90 },
            { nome:"Supermercado Rodrigues", preco:7.99 },
            { nome:"Mercadinho Santa Rita", preco:9.50 }
          ]
        }
      ]
    },
    {
      
      nome:"Macarrão",
      emoji:"🍝",

      categoria:"Supermercados",
      itens:[
        {
          marca:"Vitarella",
          mercados:[
            { nome:"Varejão Supermercado", preco:5.99 },
            { nome:"Supermercado Rodrigues", preco:5.50 },
            { nome:"Mercadinho Santa Rita", preco:6.20 }
          ]
        },
        {
          marca:"Dona Benta",
          mercados:[
            { nome:"Mercadinho Santa Rita", preco:4.90 },
            { nome:"Supermercado Rodrigues", preco:6.99 },
            { nome:"Varejão Supermercado", preco:5.90 }
          ]
        }
      ]
    },
    {
      nome:"Café",
      emoji:"☕",
      categoria:"Supermercados",
      itens:[
        {
          marca:"Santa Clara",
          mercados:[
            { nome:"Varejão Supermercado", preco:14.90 },
            { nome:"Supermercado Rodrigues", preco:15.20 },
            { nome:"Mercadinho Santa Rita", preco:14.50 }
          ]
        }
      ]
    },
    {
      nome:"Leite",
      emoji:"🥛",
      categoria:"Supermercados",
      itens:[
        {
          marca:"Betânia",
          mercados:[
            { nome:"Varejão Supermercado", preco:6.99 },
            { nome:"Supermercado Rodrigues", preco:7.20 },
            { nome:"Mercadinho Santa Rita", preco:6.80 }
          ]
        }
      ]
    },
    {
      nome:"Dipirona",
      emoji:"💊",
      categoria:"Farmácias",
      itens:[
        {
          marca:"Neo Química",
          mercados:[
            { nome:"Farmácia Chacon", preco:7.50 },
            { nome:"Farmácia Santa Cruz", preco:6.70 },
            { nome:"Farmácia Tradição Rocha", preco:6.99 }
          ]
        }
      ]
    },
    {
      nome:"Paracetamol",
      emoji:"💉",
      categoria:"Farmácias",
      itens:[
        {
          marca:"Tylenol",
          mercados:[
            { nome:"Farmácia Chacon", preco:13.50 },
            { nome:"Farmácia Santa Cruz", preco:11.99 },
            { nome:"Farmácia Tradição Rocha", preco:12.90 }
          ]
        }
      ]
    },
    {
      nome:"Ibuprofeno",
      emoji:"🩺",
      categoria:"Farmácias",
      itens:[
        {
          marca:"Alivium",
          mercados:[
            { nome:"Farmácia Chacon", preco:19.50 },
            { nome:"Farmácia Santa Cruz", preco:17.99 },
            { nome:"Farmácia Tradição Rocha", preco:18.90 }
          ]
        }
      ]
    },
    {
      nome:"Gasolina",
      emoji:"⛽",
      categoria:"Postos",
      itens:[
        {
          marca:"Comum",
          mercados:[
            { nome:"Posto Santa Rita", preco:6.29 },
            { nome:"Posto Apollo 11", preco:6.19 },
            { nome:"Rede StopCar", preco:6.35 }
          ]
        }
      ]
    },
    {
      nome:"Etanol",
      emoji:"🛢️",
      categoria:"Postos",
      itens:[
        {
          marca:"Etanol Comum",
          mercados:[
            { nome:"Posto Santa Rita", preco:4.79 },
            { nome:"Posto Apollo 11", preco:4.69 },
            { nome:"Rede StopCar", preco:4.85 }
          ]
        }
      ]
    }
  ];
  
  
  const categorias = [
    {
      nome:"Supermercados",
      locais:[
        { nome: "Varejão Supermercado", lat: -6.2291, lon: -36.0123 },
        { nome: "Supermercado Rodrigues", lat: -6.2245, lon: -36.0150 },
        { nome: "Mercadinho Santa Rita", lat: -6.2310, lon: -36.0090 }
      ]
    },
    {
      nome:"Farmácias",
      locais:[
        { nome: "Farmácia Chacon", lat: -6.2272, lon: -36.0115 },
        { nome: "Farmácia Santa Cruz", lat: -6.2260, lon: -36.0130 },
        { nome: "Farmácia Tradição Rocha", lat: -6.2285, lon: -36.0102 }
      ]
    },
    {
      nome:"Postos",
      locais:[
        { nome: "Posto Santa Rita", lat: -6.2350, lon: -36.0040 },
        { nome: "Posto Apollo 11", lat: -6.2190, lon: -36.0210 },
        { nome: "Rede StopCar", lat: -6.2410, lon: -36.0010 }
      ]
    }
  ];
  
  const grid = document.getElementById("grid");
  const search = document.getElementById("search");
  const count = document.getElementById("count");
  const clearBtn = document.getElementById("clearBtn");
  const listaProdutosArea = document.getElementById("listaProdutosArea");
  const userLatInput = document.getElementById("userLat");
  const userLonInput = document.getElementById("userLon");
  const btnGeoAtual = document.getElementById("btnGeoAtual");
  
  // Função matemática Haversine para calcular distância entre duas coordenadas (retorna em Km)
  function calcularDistancia(lat1, lon1, lat2, lon2) {
    if (!lat1 || !lon1 || !lat2 || !lon2) return null;
    const R = 6371; // Raio da Terra em Km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
  
  // Retorna as coordenadas de um local buscando pelo nome na lista de categorias
  function obterCoordenadasLocal(nomeLocal) {
    for (const cat of categorias) {
      const localObj = cat.locais.find(l => l.nome === nomeLocal);
      if (localObj) return { lat: localObj.lat, lon: localObj.lon };
    }
    return null;
  }
  
  // Mostra a lista suspensa filtrando conforme o termo digitado
  function mostrarListaProdutos(filtro = ""){
    const lista = document.getElementById("listaProdutos");
    lista.innerHTML = "";
  
    const produtosFiltrados = produtos.filter(p => 
      p.nome.toLowerCase().includes(filtro.toLowerCase())
    );
  
    if(produtosFiltrados.length === 0) {
      lista.innerHTML = `<span style="color:#777; padding: 10px;">Nenhum produto disponível</span>`;
      return;
    }
  
    produtosFiltrados.forEach(produto => {
      const div = document.createElement("div");
      div.className = "produtoDisponivel";
      div.innerHTML = `<span>${produto.emoji}</span> <span>${produto.nome}</span>`;
      
      // Ao clicar no produto da lista, joga o valor pro input e roda a busca oficial
      div.addEventListener("click", () => {
        search.value = produto.nome;
        pesquisar();
        listaProdutosArea.classList.remove("active");
      });
  
      lista.appendChild(div);
    });
  }
  
  function mostrarCategorias(){
    grid.innerHTML = "";
    const uLat = parseFloat(userLatInput.value);
    const uLon = parseFloat(userLonInput.value);
  
    categorias.forEach(categoria => {
      let locaisHTML = "";
  
      // Mapeia adicionando a distância caso o usuário tenha inserido coordenadas
      const locaisComDistancia = categoria.locais.map(local => {
        const dist = calcularDistancia(uLat, uLon, local.lat, local.lon);
        return { ...local, distancia: dist };
      });
  
      // Se houver localização, ordena do mais perto para o mais longe
      if (!isNaN(uLat) && !isNaN(uLon)) {
        locaisComDistancia.sort((a, b) => a.distancia - b.distancia);
      }
  
      locaisComDistancia.forEach(local => {
        const textoDistancia = local.distancia !== null && !isNaN(local.distancia)
          ? `<span class="distanciaTxt">📍 a ${local.distancia.toFixed(2)} km</span>` 
          : "";
  
        locaisHTML += `
          <div class="localCard">
            <h3>${local.nome}</h3>
            <span>${categoria.nome}</span>
            ${textoDistancia}
          </div>
        `;
      });
  
      grid.innerHTML += `
        <div class="categoriaBox">
          <h2 class="categoriaTitulo">${categoria.nome}</h2>
          <div class="locaisGrid">${locaisHTML}</div>
        </div>
      `;
    });
  }
  
  function pesquisar(){
    const valor = search.value.toLowerCase().trim();
    const uLat = parseFloat(userLatInput.value);
    const uLon = parseFloat(userLonInput.value);
  
    // Filtra também a caixinha suspensa enquanto digita
    mostrarListaProdutos(valor);
  
    if(valor === ""){
      count.innerText = "0";
      mostrarCategorias();
      return;
    }
  
    grid.innerHTML = "";
  
    const encontrados = produtos.filter(produto =>
      produto.nome.toLowerCase().includes(valor)
    );
  
    count.innerText = encontrados.length;
  
    if(encontrados.length === 0){
      grid.innerHTML = `<div class="empty">Nenhum produto encontrado</div>`;
      return;
    }
  
    encontrados.forEach(produto => {
      let itensHTML = "";
  
      produto.itens.forEach(item => {
        // Adiciona cálculo de distância nas linhas de mercados do produto pesquisado
        let mercadosComDistancia = item.mercados.map(m => {
          const coords = obterCoordenadasLocal(m.nome);
          const dist = coords ? calcularDistancia(uLat, uLon, coords.lat, coords.lon) : null;
          return { ...m, distancia: dist };
        });
  
        // Se houver geolocalização ativa, ordena os mercados pelo MAIS PRÓXIMO primeiro
        if (!isNaN(uLat) && !isNaN(uLon)) {
          mercadosComDistancia.sort((a, b) => a.distancia - b.distancia);
        }
  
        let mercadosHTML = "";
        mercadosComDistancia.forEach(mercado => {
          const textoDistancia = mercado.distancia !== null && !isNaN(mercado.distancia)
            ? `<small style="color:#777; display:block;">(${mercado.distancia.toFixed(2)} km de distância)</small>` 
            : "";
  
          mercadosHTML += `
            <div class="mercadoLinha">
              <div>
                <span>${mercado.nome}</span>
                ${textoDistancia}
              </div>
              <strong>R$ ${mercado.preco.toFixed(2)}</strong>
            </div>
          `;
        });
  
        itensHTML += `
          <div class="produtoComparacao">
            <div class="marcaTitulo">${item.marca}</div>
            ${mercadosHTML}
          </div>
        `;
      });
  
      grid.innerHTML += `
        <div class="cardPesquisa">
          <div class="pesquisaHeader">
            <span class="emojiGrande">${produto.emoji}</span>
            <div>
              <h2>${produto.nome}</h2>
              <span class="categoriaPesquisa">${produto.categoria}</span>
            </div>
          </div>
          <div class="comparacoesGrid">${itensHTML}</div>
        </div>
      `;
    });
  }
  
  // Listeners para abrir/fechar a caixinha de sugestões de produtos
  search.addEventListener("focus", () => {
    listaProdutosArea.classList.add("active");
    mostrarListaProdutos(search.value);
  });
  
  // Fecha a caixinha se clicar fora dela
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".searchContainer")) {
      listaProdutosArea.classList.remove("active");
    }
  });
  
  search.addEventListener("input", pesquisar);
  userLatInput.addEventListener("input", pesquisar);
  userLonInput.addEventListener("input", pesquisar);
  
  clearBtn.addEventListener("click", () => {
    search.value = "";
    mostrarListaProdutos("");
    mostrarCategorias();
  });
  
  // API de Geolocalização nativa do navegador para capturar lat/lon reais do usuário
  btnGeoAtual.addEventListener("click", () => {
    if (navigator.geolocation) {
      btnGeoAtual.innerText = "Carregando...";
      navigator.geolocation.getCurrentPosition(
        (position) => {
          userLatInput.value = position.coords.latitude.toFixed(6);
          userLonInput.value = position.coords.longitude.toFixed(6);
          btnGeoAtual.innerText = "📍 Localização Ativa";
          pesquisar();
        },
        () => {
          alert("Não foi possível obter sua localização. Digite manualmente.");
          btnGeoAtual.innerText = "📍 Usar minha localização";
        }
      );
    } else {
      alert("Geolocalização não é suportada pelo seu navegador.");
    }
  });
  
  // Inicialização das funções base
  mostrarCategorias();
  mostrarListaProdutos();