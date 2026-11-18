    console.log("Sobrevivente conectado ao DOM");

    const cabecalho = document.querySelector('#boas-vindas');
    const tituloSite = document.querySelector('header h1');
    const listaBeneficios = document.querySelectorAll('ol li');
    console.log(listaBeneficios.length);

    const campoNome = document.querySelector("input[type='text']");
    const campoEmail = document.querySelector("input[type='email']");

    tituloSite.textContent = "The walking date";
    document.querySelector('cite').innerHTML = "-<strong>Zezinho da foice</strong> Sobrevivente Nível 5";

    const textoBoasVindas = document.querySelector('#boas-vindas p').textContent;
    console.log(textoBoasVindas);

    const aside = document.querySelector('aside');
    aside.style.borderColor = "var(--cor-sangue)";
    aside.style.fontSize = "1.1rem";

    document.querySelector('img').getAttribute('alt');
    document.querySelector('img').setAttribute('alt', 'Casal de zumbis apaixonados caminhando ao pôr do sol');

    campoNome.value = "Sobrevivente anonimo";

    const aviso = document.createElement('p');
    aviso.textContent = "ALERTA DE HORDA: Encontros hoje apenas em zonas seguras";
    const barraAlerta = document.querySelector('#barra-alerta');
    barraAlerta.appendChild(aviso);

    const novoBeneficio = document.createElement('li');
    novoBeneficio.textContent = "Seguro contra mordidas no primeiro encontro";
    document.querySelector('#beneficios').appendChild(novoBeneficio);

    const botaoFechar = document.querySelector('#fechar-alerta');
    botaoFechar.addEventListener('click', function() {
    barraAlerta.remove();
    });

    const htmlRoot = document.documentElement;
    const btnTema = document.querySelector('#btn-tema');

    btnTema.addEventListener('click', function() {
    if (htmlRoot.getAttribute('data-theme') === 'light') {
        htmlRoot.removeAttribute('data-theme');
        btnTema.textContent = "Tema sobrevivência";
    } else {
        htmlRoot.setAttribute('data-theme', 'light');
        btnTema.textContent = "Modo sombrio";
    }
    });
EncontrarmeuMatch.addEventListener('click', function(event){}
    event.target("Match confirmado")
    event.target.disabled = true;

