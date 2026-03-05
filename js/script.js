/**
 * BIOMAS — Atlas dos Ecossistemas Terrestres
 * script.js — Lógica principal da aplicação (refatorado)
 */

'use strict';

/* ================================================================
   DADOS DOS BIOMAS
   ================================================================ */
const B = {
  floresta: {
    name: 'Florestas', label: 'FLORESTAS TROPICAIS', it: 'Floresta Tropical Úmida',
    color: '#4ade80', glow: 'rgba(74,222,128,.15)',
    heroBg: 'radial-gradient(ellipse at 40% 65%,#0a2d12 0%,#000 72%)',
    st: { a: '8.3M', s: '1.4M+', t: '28°C', c: '6%' },
    bg: 'img/floresta.webp',
    sub: 'Floresta Tropical Úmida',
    intro: 'As florestas tropicais são os ecossistemas mais biologicamente diversos da Terra. Apesar de cobrirem apenas 6% da superfície terrestre, abrigam mais da metade de todas as espécies conhecidas. A densidade do dossel, a umidade constante e a temperatura estável criam um mosaico de nichos ecológicos sem paralelo.',
    mapP: 'As Florestas Tropicais se concentram na faixa equatorial: Amazônia, Bacia do Congo e Sudeste Asiático formam os três grandes blocos verdes do planeta.',
    msB: 'FLORESTAS', msS: '10 REGIÕES ATIVAS',
    faunaP: 'Espécies adaptadas ao dossel denso, alta umidade e estratificação vertical complexa das florestas tropicais.',
    regions: [
      { name: 'Amazônia (Brasil)',    lon: -62,  lat: -3,   iso: ['BRA','BOL','PER','COL','VEN','ECU','GUY','SUR'] },
      { name: 'Floresta do Congo',    lon: 24,   lat: -1,   iso: ['COD','COG','CMR','GAB','CAF'] },
      { name: 'Sudeste Asiático',     lon: 118,  lat: 0,    iso: ['IDN','MYS','PNG','PHL','MMR','THA','VNM'] },
      { name: 'Mata Atlântica',       lon: -42,  lat: -20,  iso: ['BRA'] },
    ],
    threats: [
      { t: 'Desmatamento', d: 'A conversão de floresta para agricultura e pecuária destrói 4.7 milhões de hectares por ano, fragmentando habitats críticos.' },
      { t: 'Mudanças Climáticas', d: 'O aumento de temperatura e a alteração dos padrões de chuva ameaçam as condições úmidas essenciais para a floresta.' },
      { t: 'Mineração Ilegal', d: 'Garimpos irregulares contaminam rios com mercúrio e destroem ecossistemas ripários de forma permanente.' },
      { t: 'Espécies Invasoras', d: 'Plantas e animais exóticos competem com espécies nativas, alterando dinamicamente a estrutura dos ecossistemas.' },
    ],
    tvBars: [{ n: 'Desmatamento', v: 78 }, { n: 'Perda Hídrica', v: 55 }, { n: 'Biodiversidade', v: 88 }, { n: 'Status Crítico', v: 65 }],
    quote: 'Estamos destruindo a farmácia mais completa que a natureza já criou, e ainda nem catalogamos todos os seus medicamentos.',
    quoteSrc: '— Dr. Thomas Lovejoy, Biólogo de Conservação',
    hl: {
      // Amazônia e florestas neotropicais
      'BRA':'65%','COL':'58%','PER':'60%','VEN':'50%','ECU':'55%','BOL':'48%','GUY':'80%','SUR':'82%','GUF':'85%',
      // Congo e África Central
      'COD':'55%','COG':'70%','CMR':'45%','GAB':'85%','CAF':'52%','GNQ':'75%','NGA':'30%',
      // Sudeste Asiático
      'IDN':'70%','MYS':'62%','PNG':'72%','PHL':'40%','MMR':'50%','THA':'35%','VNM':'38%','KHM':'42%','LAO':'48%',
      // Índia / Sri Lanka
      'IND':'20%','LKA':'55%',
      // Madagáscar
      'MDG':'60%',
    },
    hd: {
      'BRA':'Amazônia — maior floresta tropical do mundo','COL':'Amazônia e Chocó biodiverso','PER':'Floresta Amazônica peruana','VEN':'Amazônia e tepuis venezuelanos','ECU':'Amazônia e Yasuni (maior biodiversidade/hectare)','BOL':'Amazônia boliviana','GUY':'Florestas virgens da Guiana','SUR':'Suriname — 90% coberto','GUF':'Guiana Francesa — reserva protegida',
      'COD':'Floresta do Congo — 2ª maior','COG':'Bacia do Congo','CMR':'Bacia do Congo central','GAB':'Maior cobertura florestal per capita','CAF':'Rep. Centro-Africana','GNQ':'Guiné Equatorial','NGA':'Floresta nigeriana remanescente',
      'IDN':'Florestas de Sumatra e Borneo','MYS':'Matas pluviais da Malásia','PNG':'Florestas da Melanésia','PHL':'Florestas filipinas ameaçadas','MMR':'Florestas de Mianmar','THA':'Florestas tropicais remanescentes','VNM':'Floresta vietnamita','KHM':'Florestas do Camboja','LAO':'Mekong — corredor florestal',
      'IND':'Ghats Ocidentais e Nordeste','LKA':'Florestas úmidas do Sri Lanka',
      'MDG':'Florestas úmidas do leste malgaxe',
    },
    fauna: [
      { n: 'Jaguar', l: 'Panthera onca', d: 'Maior felino das Américas. Nada com maestria e caça tanto na terra quanto na água.', p: 'img/jaguar.webp', v: 90, s: 80, r: 75,
        habitat: 'Florestas densas e várzeas amazônicas', dieta: 'Carnívoro — capivaras, jacarés, peixes', curiosidade: 'Único felino americano que não ruge — emite um som gutural chamado "prusten". Sua mordida perfura o crânio da presa diretamente.' },
      { n: 'Arara Azul', l: 'Anodorhynchus hyacinthinus', d: 'Maior psitacídeo do mundo. Constrói seus ninhos em ocos de palmeiras.', p: 'img/arara.webp', v: 70, s: 85, r: 90,
        habitat: 'Pantanal e cerrado amazônico', dieta: 'Frugívoro — sementes de palmeiras acuri e bocaiúva', curiosidade: 'Vivem até 60 anos e formam casais monogâmicos para toda a vida. A população selvagem chegou a apenas 2.500 indivíduos nos anos 1990.' },
      { n: 'Preguiça Três Dedos', l: 'Bradypus tridactylus', d: 'Habitante do dossel, move-se apenas 38 metros por dia. Seu pelo abriga algas simbióticas.', p: 'img/preguica.webp', v: 55, s: 20, r: 80,
        habitat: 'Dossel das florestas tropicais úmidas', dieta: 'Herbívoro — folhas tóxicas de cecrópias', curiosidade: 'Desce ao solo apenas uma vez por semana para defecar. Tem temperatura corporal variável como um réptil, poupando energia ao extremo.' },
    ],
    particle: 'leaves',
    introCards: [
      { bg: 'img/pulmao.webp', tag: 'Amazônia', name: 'O Pulmão do Mundo', text: 'A floresta amazônica regula o ciclo hídrico de todo o continente sul-americano através dos chamados "rios voadores" — correntes de umidade que percorrem milhares de quilômetros.', big: true },
      { bg: 'img/quatro.webp', tag: 'Dossel', name: 'Estratificação Vertical', text: 'Quatro camadas distintas — solo, sub-bosque, dossel e emergentes — criam microclimas únicos habitados por espécies altamente especializadas.' },
      { bg: 'img/tucano.webp', tag: 'Biodiversidade', name: 'Capital Biológico', text: 'Em um hectare de floresta tropical podem existir mais espécies de árvores do que em toda a Europa temperada.' },
    ],
  },

  oceano: {
    name: 'Oceanos', label: 'OCEANOS PROFUNDOS', it: 'Abissal & Zona Fótica',
    color: '#38bdf8', glow: 'rgba(56,189,248,.15)',
    heroBg: 'radial-gradient(ellipse at 50% 70%,#0a1a3d 0%,#000 72%)',
    st: { a: '361M', s: '230K+', t: '3°C', c: '71%' },
    bg: 'img/oceano.webp',
    sub: 'Zona Pelágica & Abissal',
    intro: 'Os oceanos cobrem 71% da superfície terrestre e representam 94% do volume habitável do planeta. De suas águas iluminadas à superfície às fossas abissais a 11 km de profundidade, escondem a maior diversidade de formas de vida da Terra — a maioria ainda desconhecida pela ciência.',
    mapP: 'Os oceanos cobrem a maior parte da superfície terrestre. Zonas de recife de coral, como o Triângulo do Coral e a Grande Barreira, concentram a maior biodiversidade marinha.',
    msB: 'OCEANOS', msS: 'COBERTURA GLOBAL 71%',
    faunaP: 'Organismos adaptados a pressões extremas, ausência de luz e temperaturas próximas ao zero nas profundezas abissais.',
    regions: [
      { name: 'Pacífico Norte',       lon: -155, lat: 30,   iso: [], pointId: 'pac-n'     },
      { name: 'Atlântico Sul',        lon: -15,  lat: -30,  iso: [], pointId: 'atl-s'     },
      { name: 'Triângulo do Coral',   lon: 128,  lat: 2,    iso: [], pointId: 'pac-coral' },
      { name: 'Ártico Glacial',       lon: 0,    lat: 78,   iso: [], pointId: 'arc'       },
    ],
    threats: [
      { t: 'Acidificação', d: 'A absorção de CO₂ atmosférico reduz o pH oceânico, dissolvendo esqueletos de corais e conchas de moluscos.' },
      { t: 'Aquecimento', d: 'Eventos de branqueamento de corais se tornaram 5× mais frequentes desde 1980, ameaçando recifes em todo o mundo.' },
      { t: 'Sobrepesca', d: '90% dos estoques pesqueiros do mundo estão totalmente explorados ou superexplotados, colapsando cadeias tróficas marinhas.' },
      { t: 'Plástico', d: '8 milhões de toneladas de plástico entram nos oceanos anualmente. Microplásticos foram encontrados nas fossas mais profundas.' },
    ],
    tvBars: [{ n: 'Acidificação', v: 72 }, { n: 'Aquecimento', v: 68 }, { n: 'Sobrepesca', v: 85 }, { n: 'Poluição', v: 70 }],
    quote: 'Proteger 30% do oceano até 2030 poderia salvar mais de 60% das espécies marinhas ameaçadas de extinção.',
    quoteSrc: '— IUCN, Relatório de Biodiversidade Marinha 2023',
    hl: {},
    hd: {},
    /* Pontos oceânicos — marcados diretamente no SVG (não em países) */
    oceanPoints: [
      { id: 'pac-coral', lat: 2,   lon: 128,  label: 'Triângulo do Coral',        desc: 'Máxima biodiversidade marinha do planeta — 76% das espécies de coral' },
      { id: 'pac-n',     lat: 30,  lon: -155, label: 'Pacífico Norte',             desc: 'Corrente do Kuroshio — berçário de espécies pelágicas' },
      { id: 'pac-s',     lat: -20, lon: -130, label: 'Pacífico Sul',               desc: 'Giro subtropical — zona oligotrófica de baixa produtividade' },
      { id: 'atl-n',     lat: 45,  lon: -30,  label: 'Atlântico Norte',            desc: 'Corrente do Golfo — regula o clima europeu' },
      { id: 'atl-s',     lat: -30, lon: -15,  label: 'Atlântico Sul',              desc: 'Corrente Sul Equatorial — conecta África e Américas' },
      { id: 'ind-o',     lat: -15, lon: 75,   label: 'Oceano Índico',              desc: 'Circulação monçânica — alta biodiversidade costeira' },
      { id: 'arc',       lat: 78,  lon: 0,    label: 'Oceano Ártico',              desc: 'Gelo marinho em retração — habitat crítico para ursos polares' },
      { id: 'ant',       lat: -65, lon: -60,  label: 'Oceano Antártico',           desc: 'Corrente Circumpolar — maior corrente oceânica do mundo' },
      { id: 'great-bar', lat: -18, lon: 148,  label: 'Grande Barreira de Coral',   desc: 'Maior estrutura viva da Terra — visível do espaço' },
      { id: 'carib',     lat: 15,  lon: -75,  label: 'Mar do Caribe',              desc: 'Recifes caribenhos — segunda maior barreira de coral do mundo' },
    ],
    fauna: [
      { n: 'Baleia Jubarte', l: 'Megaptera novaeangliae', d: 'Famosa pelos saltos acrobáticos e cantos complexos que podem durar horas nas profundezas.', p: 'img/baleia.webp', v: 100, s: 50, r: 65,
        habitat: 'Oceanos abertos — migra entre pólos e trópicos', dieta: 'Filtrador — krill e pequenos cardumes via rede de bolhas', curiosidade: 'Seus cantos evoluem anualmente como tendências culturais: uma melodia "nova" se propaga de leste a oeste pelo Pacífico em apenas 2 anos.' },
      { n: 'Tubarão Baleia', l: 'Rhincodon typus', d: 'Maior peixe do planeta. Filtra até 6.000 litros de água por hora para se alimentar de plâncton.', p: 'img/tubarao.webp', v: 85, s: 55, r: 72,
        habitat: 'Zonas tropicais e subtropicais, águas quentes superficiais', dieta: 'Filtrador — plâncton, ovos de peixe, krill', curiosidade: 'Pode viver até 150 anos. Cada indivíduo é identificado pelo padrão único de pintas brancas, catalogado como impressão digital por IA.' },
      { n: 'Manta Ray', l: 'Manta birostris', d: 'Maior raia do mundo, com envergadura de até 7 metros e vida de 40 anos.', p: 'img/manta.webp', v: 80, s: 65, r: 72,
        habitat: 'Recifes tropicais e oceano aberto até 1.000m', dieta: 'Filtrador — zooplâncton e microcrustáceos', curiosidade: 'Possui o maior cérebro proporcional entre os peixes. Demonstra comportamentos de auto-reconhecimento em espelho — habilidade rara no reino animal.' },
    ],
    particle: 'bubbles',
    introCards: [
      { bg: 'img/abismo.webp', tag: 'Profundezas', name: 'O Abismo Inexplorado', text: 'Menos de 20% do fundo oceânico foi mapeado com alta resolução. As fossas abissais escondem ecossistemas completos dependentes de energia química, não solar.', big: true },
      { bg: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=500&q=80', tag: 'Corais', name: 'Florestas Subaquáticas', text: 'Os recifes de coral ocupam menos de 1% do oceano, mas abrigam 25% de todas as espécies marinhas conhecidas.' },
      { bg: 'img/oxigenio.webp', tag: 'Zona Fótica', name: 'Fábrica de Oxigênio', text: 'O fitoplâncton oceânico produz metade do oxigênio que respiramos, absorvendo enormes quantidades de CO₂ atmosférico.' },
    ],
  },

  vulcao: {
    name: 'Vulcânico', label: 'ÁREAS VULCÂNICAS', it: 'Anel de Fogo do Pacífico',
    color: '#f97316', glow: 'rgba(249,115,22,.15)',
    heroBg: 'radial-gradient(ellipse at 60% 50%,#3d0a00 0%,#000 72%)',
    st: { a: '0.5M', s: '12K+', t: '45°C', c: '0.3%' },
    bg: 'img/vulcao.webp',
    sub: 'Anel de Fogo do Pacífico',
    intro: 'As regiões vulcânicas são laboratórios vivos da evolução. O solo enriquecido por minerais e o isolamento geográfico de ilhas vulcânicas criam condições únicas para a especiação acelerada. O Anel de Fogo do Pacífico, com 40.000 km de extensão, concentra 90% dos terremotos e 75% dos vulcões do planeta.',
    mapP: 'O Anel de Fogo circunda o Oceano Pacífico, da Nova Zelândia ao Japão, passando pelas Américas. Islândia e rift zones africanos complementam o mapa vulcânico global.',
    msB: 'VULCÂNICO', msS: '8 ZONAS ATIVAS',
    faunaP: 'Extremófilos e espécies endêmicas adaptadas a solos ácidos, altas temperaturas e isolamento geográfico extremo.',
    regions: [
      { name: 'Islândia',             lon: -18,  lat: 65,   iso: ['ISL'] },
      { name: 'Arco Japonês',         lon: 136,  lat: 36,   iso: ['JPN'] },
      { name: 'Indonésia',            lon: 118,  lat: -5,   iso: ['IDN'] },
      { name: 'Galápagos (Equador)',  lon: -90,  lat: -0.5, iso: ['ECU'] },
    ],
    threats: [
      { t: 'Erupções Imprevisíveis', d: 'Eventos vulcânicos catastróficos destroem habitats estabelecidos em minutos, forçando a recolonização de zero.' },
      { t: 'Acidez do Solo', d: 'Solos ácidos enriquecidos com enxofre limitam drasticamente as espécies capazes de se estabelecer em zonas vulcânicas.' },
      { t: 'Turismo Invasivo', d: 'O apelo estético de paisagens vulcânicas atrai turismo predatório que perturba espécies endêmicas altamente sensíveis.' },
      { t: 'Espécies Introduzidas', d: 'Em ilhas vulcânicas como Galápagos, mamíferos invasores como ratos e cabras devastam fauna sem predadores naturais.' },
    ],
    tvBars: [{ n: 'Atividade Sísmica', v: 92 }, { n: 'Risco de Erupção', v: 78 }, { n: 'Endemismo', v: 85 }, { n: 'Fragilidade', v: 80 }],
    quote: 'As Galápagos são o lugar onde Darwin leu o livro da evolução. Cada espécie ali é um capítulo único, nunca mais se repetirá.',
    quoteSrc: '— Dr. Peter Grant, Biólogo Evolutivo — Princeton',
    hl: {
      // Anel de Fogo Pacífico - América
      'CHL':'70%','PER':'45%','ECU':'65%','COL':'55%','PAN':'40%','CRI':'58%','NIC':'60%','SLV':'65%','GTM':'62%','MEX':'55%','USA':'30%','CAN':'20%',
      // Anel de Fogo Pacífico - Ásia/Oceania
      'RUS':'35%','JPN':'80%','PHL':'75%','IDN':'85%','PNG':'65%','NZL':'60%','VUT':'70%','TON':'68%','WSM':'55%',
      // Atlântico / hotspots
      'ISL':'95%','CPV':'60%','STP':'55%',
      // Rift africano e hotspots
      'ETH':'45%','KEN':'40%','TZA':'38%','UGA':'42%','CMR':'50%','COM':'65%',
      // Mediterrâneo
      'ITA':'55%','GRC':'40%','ESP':'35%',
    },
    hd: {
      'CHL':'Arco vulcânico andino — 90 vulcões ativos','PER':'Vulcões do sul dos Andes','ECU':'Galápagos e vulcões andinos — Cotopaxi','COL':'Nevado del Ruiz e cadeia andina','PAN':'Vulcão Barú — Costa Rica / Panamá','CRI':'Arenal e Poás — mais ativos da América Central','NIC':'Masaya — lago de lava permanente','SLV':'Santa Ana e Izalco — Farol do Pacífico','GTM':'Santiaguito e Pacaya — atividade constante','MEX':'Popocatépetl e Colima','USA':'Yellowstone, Cascades e Kilauea (Havaí)','CAN':'Área vulcânica da Colúmbia Britânica',
      'RUS':'Kamchatka — 29 vulcões ativos','JPN':'111 vulcões ativos — Fuji e Sakurajima','PHL':'Taal, Mayon, Pinatubo','IDN':'130 vulcões — maior concentração do mundo','PNG':'Rabaul e arco vulcânico','NZL':'Rotorua e Ruapehu — zona termal','VUT':'Yasur — um dos mais acessíveis do mundo','TON':'Hunga Tonga — erupção 2022','WSM':'Samoa vulcânica',
      'ISL':'Dorsal Mesoatlântica emergida — atividade constante','CPV':'Fogo — vulcão ativo do Atlântico','STP':'São Tomé — hotspot africano',
      'ETH':'Vale do Rift — Erta Ale, lago de lava perene','KEN':'Monte Quênia e Rift','TZA':'Ol Doinyo Lengai — único vulcão de lava carbonatítica','UGA':'Virunga — fronteira Uganda/Congo','CMR':'Monte Camarões — hotspot atlântico','COM':'Karthala — Grande Comoro',
      'ITA':'Etna, Stromboli e Vesúvio','GRC':'Santorini e Nísiros','ESP':'Teide (Canárias) — 3.o pico mais alto do Atlântico',
    },
    fauna: [
      { n: 'Tentilhão-vampiro', l: 'Geospiza difficilis septentrionalis', d: 'Ave endêmica das Galápagos que se alimenta do sangue de outras aves. Adaptação extrema desenvolvida em ilhas vulcânicas com escassez de recursos.', p: 'img/vampiro.webp', v: 65, s: 45, r: 88,
        habitat: 'Ilhas vulcânicas Wolf e Darwin — Galápagos', dieta: 'Hematófago oportunista — sangue de piqueiros-mascarados', curiosidade: 'Não é naturalmente agressivo: usa o bico para remover carrapatos dos piqueiros e aproveitou o comportamento de tolerância para evoluir para hematofagia.' },
      { n: 'Termófilo', l: 'Thermus aquaticus', d: 'Microrganismo que prospera em fontes hidrotermais acima de 70°C. Sua enzima DNA polimerase revolucionou a biotecnologia moderna.', p: 'img/termofilo.webp', v: 80, s: 25, r: 90,
        habitat: 'Fontes hidrotermais vulcânicas, 50–80°C', dieta: 'Quimiossintético — compostos de enxofre e ferro', curiosidade: 'A enzima Taq polimerase extraída dele permite o PCR — técnica que amplifica DNA e tornou possível testes de COVID, diagnósticos genéticos e medicina forense.' },
      { n: 'Iguana Terrestre', l: 'Conolophus subcristatus', d: 'Habita as ilhas vulcânicas das Galápagos. Alimenta-se de cactos e flores, sendo capaz de sobreviver semanas sem água.', p: 'img/iguana.webp', v: 80, s: 75, r: 70,
        habitat: 'Zonas áridas das ilhas centrais das Galápagos', dieta: 'Herbívoro — frutos e espinhos de cacto Opuntia', curiosidade: 'Absorve calor das pedras vulcânicas pela manhã para ativar o metabolismo. Durante a estação seca, obtém 100% da água necessária das flores e frutos.' },
    ],
    particle: 'embers',
    introCards: [
      { bg: 'img/vulcaogelo.webp', tag: 'Islândia', name: 'Terra de Fogo e Gelo', text: 'A Islândia é o único lugar do mundo onde a Dorsal Mesoatlântica emerge acima do nível do mar. Dois continentes se separam visivelmente a 2,5 cm por ano.', big: true },
      { bg: 'img/laboratorio.webp', tag: 'Galápagos', name: 'Laboratório da Evolução', text: 'O isolamento das ilhas vulcânicas das Galápagos produziu 9.000 espécies endêmicas em 5 milhões de anos — taxa evolutiva sem paralelo.' },
      { bg: 'img/vida.webp', tag: 'Extremófilos', name: 'Vida no Limite', text: 'Microrganismos arqueanos vivem em fontes hidrotermais a 121°C, revelando os limites extremos da bioquímica da vida.' },
    ],
  },

  montanha: {
    name: 'Montanhas', label: 'MONTANHAS CONGELADAS', it: 'Neves Perpétuas & Tundra',
    color: '#93c5fd', glow: 'rgba(147,197,253,.15)',
    heroBg: 'radial-gradient(ellipse at 30% 40%,#1a2744 0%,#000 72%)',
    st: { a: '14M', s: '85K+', t: '-15°C', c: '10%' },
    bg: 'img/montanha.webp',
    sub: 'Neves Perpétuas & Tundra Alpina',
    intro: 'As montanhas congeladas são as caixas d\'água do planeta. 70% da água doce superficial global provém do degelo das cadeias montanhosas. O Himalaia, os Andes, as Montanhas Rochosas e as regiões subárticas definem condições extremas que moldaram adaptações evolutivas únicas ao longo de milhões de anos.',
    mapP: 'O Himalaia, Andes, Alasca e Sibéria concentram as maiores extensões de neve e gelo permanente fora dos polos. A Groenlândia abriga 10% do gelo superficial da Terra.',
    msB: 'MONTANHAS', msS: '7 CADEIAS MAPEADAS',
    faunaP: 'Adaptações extremas para suportar frio intenso, altitude elevada, radiação UV intensa e ventos cortantes.',
    regions: [
      { name: 'Himalaia (Nepal/China)', lon: 86,  lat: 28,  iso: ['NPL','CHN','IND','BTN'] },
      { name: 'Andes (Chile/Peru)',     lon: -70, lat: -20, iso: ['CHL','PER','BOL','ARG','ECU','COL'] },
      { name: 'Ártico Canadense',       lon: -95, lat: 72,  iso: ['CAN','GRL'] },
      { name: 'Sibéria (Rússia)',       lon: 105, lat: 62,  iso: ['RUS'] },
    ],
    threats: [
      { t: 'Derretimento Glacial', d: 'Os glaciares mundiais perdem 267 bilhões de toneladas de gelo por ano, ameaçando o fornecimento de água de 2 bilhões de pessoas.' },
      { t: 'Permafrost', d: 'O degelo do permafrost siberiano libera metano armazenado há milhares de anos, acelerando o aquecimento global em ciclo positivo.' },
      { t: 'Altitude Extrema', d: 'Espécies de altitude não têm para onde migrar diante do aquecimento — a cada grau, as zonas climáticas sobem 150 metros.' },
      { t: 'Isolamento Populacional', d: 'Populações de grandes mamíferos em picos isolados enfrentam problemas genéticos por consanguinidade crescente.' },
    ],
    tvBars: [{ n: 'Degelo Glacial', v: 88 }, { n: 'Permafrost', v: 74 }, { n: 'Biodiversidade', v: 55 }, { n: 'Risco Hídrico', v: 82 }],
    quote: 'Quando os últimos glaciares desaparecerem, milhões de pessoas acordarão sem a fonte de água que sempre consideraram eterna.',
    quoteSrc: '— Lonnie Thompson, Glaciologista — Ohio State University',
    hl: {
      // Andes — toda a cordilheira
      'VEN':'30%','COL':'45%','ECU':'55%','PER':'60%','BOL':'65%','CHL':'50%','ARG':'45%',
      // Himalaia / Tibete
      'NPL':'90%','CHN':'45%','IND':'38%','BTN':'80%','PAK':'55%','AFG':'35%',
      // Ásia Central / Cáucaso
      'TJK':'72%','KGZ':'68%','KAZ':'30%','GEO':'55%','ARM':'48%','AZE':'40%',
      // Europa
      'CHE':'70%','AUT':'65%','ITA':'50%','FRA':'45%','NOR':'60%','SWE':'35%','FIN':'30%','ISL':'80%',
      // América do Norte
      'CAN':'40%','USA':'25%','MEX':'30%',
      // Ásia Oriental
      'RUS':'35%',
      // Groenlândia
      'GRL':'95%',
      // Nova Zelândia e Oceania
      'NZL':'58%',
    },
    hd: {
      'VEN':'Serra de Mérida — Pico Bolívar 4.978m','COL':'Sierra Nevada de Santa Marta e Andes colombianos','ECU':'Chimborazo 6.263m — ponto mais distante do centro da Terra','PER':'Cordilheira Branca — maior glacial tropical do mundo','BOL':'Altiplano 3.800m — Nevado Sajama 6.542m','CHL':'Patagônia chilena e Andes meridionais','ARG':'Aconcágua 6.961m — teto das Américas',
      'NPL':'Everest 8.848m — teto do mundo','CHN':'Tibete — Teto do Mundo 4.500m média','IND':'Ghats, Himalaia e Karakoram','BTN':'Reino Himaláico — picos sagrados','PAK':'K2 8.611m, Karakoram','AFG':'Hindu Kush — cordilheira isolada',
      'TJK':'Pamir — Tetto del Mondo — pico Ismoil 7.495m','KGZ':'Tian Shan e pico Lenin','KAZ':'Altai cazaque','GEO':'Cáucaso — Mkinvartsveri 5.047m','ARM':'Monte Aragats — cume do Cáucaso armênio','AZE':'Bazardüzü 4.466m',
      'CHE':'Alpes suíços — Eiger, Jungfrau, Matterhorn','AUT':'Alpes orientais — Grossglockner','ITA':'Mont Blanc e Alpes italianos','FRA':'Mont Blanc 4.808m — teto da Europa Ocidental','NOR':'Fjords e Galdhøpiggen 2.469m','SWE':'Fjällen escandinavos','FIN':'Lapônia — colinas subarticas','ISL':'Glaciares Vatnajökull e Langjökull',
      'CAN':'Montanhas Rochosas e Ártico','USA':'Alasca — Denali 6.190m e Montanhas Rochosas','MEX':'Pico de Orizaba 5.636m — 3.o das Américas',
      'RUS':'Ural, Sibéria e Caucaso russo — Elbrus 5.642m','GRL':'Calota glacial — espessura até 3.000m',
      'NZL':'Alpes do Sul — Aoraki/Mount Cook 3.724m',
    },
    fauna: [
      { n: 'Leopardo das Neves', l: 'Panthera uncia', d: 'Felino fantasma das altitudes. Cauda enorme serve como manta no frio intenso das montanhas da Ásia Central.', p: 'img/leopardo.webp', v: 80, s: 88, r: 96,
        habitat: 'Montanhas Centrais Asiáticas, 3.000–5.500m', dieta: 'Carnívoro — bharais, tahr, marmotas', curiosidade: 'Nunca foi filmado rugindo — é o único grande felino que ronrona. Seu território chega a 1.000 km² e ele percorre até 40 km por dia entre picos gelados.' },
      { n: 'Urso Polar', l: 'Ursus maritimus', d: 'Maior carnívoro terrestre. Pelo translúcido e pele negra absorvem o máximo de calor solar nas regiões árticas.', p: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=500&q=80', v: 95, s: 55, r: 65,
        habitat: 'Plataformas de gelo ártico e costa da Groenlândia', dieta: 'Carnívoro — focas-aneladas e focas-barbudas', curiosidade: 'Pode nadar continuamente por mais de 9 dias e 687 km sem parar. Possui camada de gordura de 11cm e dois tipos de pelo: um externo translúcido e um interno denso.' },
      { n: 'Lobo do Ártico', l: 'Canis lupus arctos', d: 'Subespécie do lobo cinzento adaptada ao extremo norte. Pelagem branca espessa e patas largas funcionam como raquetes de neve naturais.', p: 'img/lobo.webp', v: 80, s: 88, r: 70,
        habitat: 'Tundra ártica canadense e ilhas do Ártico', dieta: 'Carnívoro — bois almiscarados, lebres-árticas, lemmings', curiosidade: 'Suporta temperaturas de -70°C. Pode ficar meses sem comer e depois ingerir 9 kg de carne de uma vez. As matilhas árticas chegam a 20 indivíduos.' },
    ],
    particle: 'snow',
    introCards: [
      { bg: 'img/teto.webp', tag: 'Himalaia', name: 'O Teto do Mundo', text: 'O Himalaia surgiu da colisão entre as placas Indiana e Eurasiana há 50 milhões de anos e continua crescendo 5mm por ano. Abriga 14 picos acima de 8.000 metros.', big: true },
      { bg: 'img/gelo.webp', tag: 'Ártico', name: 'Gelo em Colapso', text: 'O Ártico aquece 4x mais rápido que o resto do planeta. Em 2023, o gelo marinho atingiu seu mínimo histórico em setembro.' },
      { bg: 'img/musgo.webp', tag: 'Tundra', name: 'Solo de Musgo e Líquen', text: 'A tundra ártica armazena 1,7 trilhão de toneladas de carbono orgânico congelado — mais que toda a atmosfera terrestre atual.' },
    ],
  },

  deserto: {
    name: 'Desertos', label: 'DESERTOS ÁRIDOS', it: 'Aridez Extrema & Adaptação',
    color: '#fbbf24', glow: 'rgba(251,191,36,.15)',
    heroBg: 'radial-gradient(ellipse at 70% 50%,#2d1a00 0%,#000 72%)',
    st: { a: '50M', s: '28K+', t: '38°C', c: '33%' },
    bg: 'img/deserto.webp',
    sub: 'Saara & Desertos Quentes',
    intro: 'Os desertos cobrem um terço das terras emersas e são muito mais do que vazios de areia. São ecossistemas de adaptação extrema, onde cada organismo desenvolveu soluções engenhosas para sobreviver com menos de 250mm de chuva por ano. Da captura de orvalho ao metabolismo noturno, a vida encontra formas de persistir.',
    mapP: 'O Saara, Atacama, Gobi, Kalahari e os desertos australianos formam as principais regiões áridas. O Atacama, no Chile, é o deserto mais árido do mundo com menos de 1mm de chuva anual.',
    msB: 'DESERTOS', msS: '11 REGIÕES MAPEADAS',
    faunaP: 'Sobreviventes evolutivos com adaptações únicas para reter água, dissipar calor e caçar no frescor da noite.',
    regions: [
      { name: 'Saara (Argélia/Egito)', lon: 20,  lat: 24,  iso: ['DZA','LBY','EGY','TUN','MAR','MRT','MLI','NER','TCD','SDN'] },
      { name: 'Atacama (Chile)',        lon: -69, lat: -24, iso: ['CHL','PER'] },
      { name: 'Gobi (China/Mongólia)', lon: 104, lat: 44,  iso: ['MNG','CHN'] },
      { name: 'Kalahari (Namíbia)',     lon: 21,  lat: -22, iso: ['NAM','BWA','ZAF'] },
    ],
    threats: [
      { t: 'Desertificação', d: '12 milhões de hectares de terra produtiva se convertem em deserto a cada ano devido ao manejo inadequado do solo.' },
      { t: 'Urbanização', d: 'O crescimento de cidades em zonas áridas consome aquíferos fósseis formados há 10.000 anos em questão de décadas.' },
      { t: 'Energia Solar', d: 'Instalações de painéis solares em larga escala alteram o albedo e a dinâmica de vento de regiões áridas sensíveis.' },
      { t: 'Caça Ilegal', d: 'Espécies endêmicas como a gazela-dama e o orix-branco foram extintas na natureza por pressão de caça furtiva.' },
    ],
    tvBars: [{ n: 'Desertificação', v: 75 }, { n: 'Escassez Hídrica', v: 88 }, { n: 'Endemismo', v: 60 }, { n: 'Temperatura Extrema', v: 95 }],
    quote: 'O deserto não é vazio. É um arquivo da história climática da Terra, e cada duna é uma página que estamos apagando.',
    quoteSrc: '— Dr. Sharon Nicholson, Climatologista — Florida State University',
    hl: {
      // Saara e desertos norte-africanos
      'DZA':'85%','LBY':'92%','EGY':'95%','MAR':'50%','TUN':'55%','MRT':'88%','MLI':'80%','NER':'82%','TCD':'75%','SDN':'78%',
      // Oriente Médio
      'SAU':'90%','IRN':'65%','IRQ':'60%','JOR':'70%','ARE':'88%','OMN':'85%','YEM':'72%','SYR':'58%','ISR':'62%',
      // Ásia Central — Gobi e desertos da Ásia
      'MNG':'80%','CHN':'35%','KAZ':'45%','UZB':'60%','TKM':'75%','AFG':'55%','PAK':'50%',
      // África Austral — Kalahari e Namib
      'NAM':'80%','BWA':'70%','ZAF':'35%','ZWE':'25%',
      // Américas
      'CHL':'25%','PER':'30%','ARG':'40%','USA':'22%','MEX':'38%',
      // Austrália
      'AUS':'70%',
    },
    hd: {
      'DZA':'Saara argelino — o maior deserto quente do mundo','LBY':'Deserto da Líbia — parte do Saara','EGY':'Saara egípcio e Deserto Oriental','MAR':'Saara marroquino e reg arenoso','TUN':'Deserto tunisiano — oásis de Tozeur','MRT':'Mauritânia — Saara ocidental','MLI':'Deserto do Mali — região de Timbuctu','NER':'Erg du Ténéré — mar de areia do Niger','TCD':'Deserto do Sahel e Tibesti','SDN':'Deserto núbio e parte do Saara',
      'SAU':'Rub al-Khali — "Quarto Vazio" — maior areia contínua','IRN':'Dasht-e Kavir e Dasht-e Lut — até 70,7°C na superfície','IRQ':'Deserto da Mesopotâmia','JOR':'Wadi Rum e deserto sírio','ARE':'Deserto de Rub al-Khali — fronteira','OMN':'Wahiba Sands e Empty Quarter','YEM':'Deserto de Hadramaut','SYR':'Deserto sírio','ISR':'Deserto do Negev',
      'MNG':'Deserto de Gobi — frio e quente','CHN':'Taklamakan — "você entra, não sai"','KAZ':'Steppe árida e Aral seco','UZB':'Deserto de Kyzylkum','TKM':'Deserto de Karakum — cratera de gás Darvaza','AFG':'Deserto de Registan','PAK':'Deserto de Thal e Thar ocidental',
      'NAM':'Namib — o mais antigo do mundo (80M anos)','BWA':'Kalahari — semelhante a savana seca','ZAF':'Karoo e fringes do Kalahari','ZWE':'Ecoregião árida do Zimbabwe',
      'CHL':'Atacama — o mais árido, 0–2mm/ano','PER':'Deserto costeiro peruano','ARG':'Patagônia e Monte árido','USA':'Mojave, Sonora, Chihuahua e Great Basin','MEX':'Sonora e Chihuahua mexicanos',
      'AUS':'Great Victoria, Simpson, Gibson e Tanami deserts',
    },
    fauna: [
      { n: 'Camelo Bactriano', l: 'Camelus bactrianus', d: 'Armazena gordura nas corcovas. Pode perder 30% do peso corporal em água sem morrer.', p: 'img/deserto-1.webp', v: 90, s: 50, r: 65,
        habitat: 'Deserto de Gobi e estepes da Ásia Central', dieta: 'Herbívoro generalista — plantas espinhosas, neve como água', curiosidade: 'Pode beber 130 litros de água em 13 minutos. Seus olhos têm três pálpebras e as narinas fecham completamente contra tempestades de areia.' },
      { n: 'Escorpião do Saara', l: 'Androctonus australis', d: 'Resiste a temperaturas de 45°C. Floresce sob a luz UV que a maioria dos animais evita.', p: 'img/deserto-2.webp', v: 55, s: 40, r: 70,
        habitat: 'Zonas áridas norte-africanas e Oriente Médio', dieta: 'Carnívoro — insetos, lagartos, pequenos roedores', curiosidade: 'Seu veneno é uma das toxinas mais potentes do mundo animal. Brilha azul-esverdeado sob luz ultravioleta — fenômeno ainda sem explicação científica definitiva.' },
      { n: 'Raposa Fennec', l: 'Vulpes zerda', d: 'Orelhas de 15cm funcionam como radiadores térmicos. Caça pela vibração na areia.', p: 'img/deserto-3.jpg', v: 60, s: 72, r: 68,
        habitat: 'Saara e desertos arenosos do norte da África', dieta: 'Onívoro — insetos, roedores, ovos, raízes', curiosidade: 'Os rins são adaptados para produzir urina ultra-concentrada, quase sem perda hídrica. Detecta presa enterrada a 20cm de profundidade pelo som das vibrações.' },
    ],
    particle: 'sand',
    introCards: [
      { bg: 'img/desert-1.webp', tag: 'Saara', name: 'O Maior Deserto Quente', text: 'O Saara foi um savana verde há apenas 6.000 anos. A mudança climática natural transformou o ecossistema, deixando no solo fósseis de hipopótamos e crocodilos.', big: true },
      { bg: 'img/desert-2.webp', tag: 'Atacama', name: 'O Mais Árido do Planeta', text: 'Em certas partes do Atacama não chove há séculos. Mesmo assim, organismos extremófilos sobrevivem em rochas translúcidas usando a luz difusa.' },
      { bg: 'img/desert-3.webp', tag: 'Adaptação', name: 'Engenharia da Sobrevivência', text: 'O cacto pode expandir seu tronco em 20% após a chuva, armazenando centenas de litros de água em tecidos especializados.' },
    ],
  },
};

const BK = ['floresta', 'oceano', 'vulcao', 'montanha', 'deserto'];
let active = 'floresta';

/* ================================================================
   CURSOR PERSONALIZADO
   ================================================================ */
const curEl = document.getElementById('cur');
const curR  = document.getElementById('cur-r');
let cx = 0, cy = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; }, { passive: true });

(function animateCursor() {
  curEl.style.left = cx + 'px';
  curEl.style.top  = cy + 'px';
  rx += (cx - rx) * 0.11;
  ry += (cy - ry) * 0.11;
  curR.style.left = rx + 'px';
  curR.style.top  = ry + 'px';
  requestAnimationFrame(animateCursor);
})();

document.addEventListener('mousedown', () => curEl.style.transform = 'translate(-50%,-50%) scale(.45)', { passive: true });
document.addEventListener('mouseup',   () => curEl.style.transform = 'translate(-50%,-50%) scale(1)',   { passive: true });

/* ================================================================
   SISTEMA DE PARTÍCULAS — NO HERO
   ================================================================ */
const pCvs = document.getElementById('ptx');
const pCtx = pCvs.getContext('2d');
let pts = [], ptFrame, lastPtTime = 0;
const PT_COUNT = 60;

function rszPtx() {
  const hero = document.getElementById('hero');
  pCvs.width  = hero.offsetWidth  || window.innerWidth;
  pCvs.height = hero.offsetHeight || window.innerHeight;
}
rszPtx();

class Pt {
  constructor() { this.t = B[active].particle; this.reset(true); }

  reset(ini = false) {
    this.t  = B[active].particle;
    this.x  = Math.random() * pCvs.width;
    this.y  = ini ? Math.random() * pCvs.height
              : (this.t === 'bubbles' || this.t === 'embers' ? pCvs.height + 8 : -8);
    if (this.t === 'sand') {
      /* Começa fora da tela à esquerda, distribuído em toda a altura */
      this.x = ini ? Math.random() * pCvs.width : -12;
      this.y = Math.random() * pCvs.height;
    }
    this.op = Math.random() * 0.7 + 0.18;
    this.c  = B[active].color;
    switch (this.t) {
      case 'leaves':
        this.vx = (Math.random() - 0.5) * 0.9;
        this.vy = Math.random() * 0.55 + 0.18;
        this.rot = Math.random() * 360;
        this.rs  = (Math.random() - 0.5) * 1.6;
        this.sz  = Math.random() * 6 + 2;
        break;
      case 'bubbles':
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = -(Math.random() * 0.35 + 0.18);
        this.sz = Math.random() * 4 + 1.2;
        break;
      case 'embers':
        this.vx = (Math.random() - 0.5) * 1.3;
        this.vy = -(Math.random() * 1.6 + 0.4);
        this.sz = Math.random() * 2.5 + 0.6;
        this.life = 1;
        break;
      case 'snow':
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = Math.random() * 0.6 + 0.18;
        /* x2 tamanho conforme solicitado */
        this.sz = Math.random() * 5.0 + 1.6;
        this.op = Math.random() * 0.75 + 0.25;
        break;
      case 'sand':
        this.vx = Math.random() * 2.8 + 1.2;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.sz = Math.random() * 3.0 + 0.8;
        this.op = Math.random() * 0.65 + 0.2;
        break;
    }
  }

  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.t === 'leaves') this.rot += this.rs;
    if (this.t === 'embers') { this.op *= 0.994; }
    if (this.y > pCvs.height + 12 || this.y < -12 || this.x < -12 || this.x > pCvs.width + 12
        || (this.t === 'embers' && this.op < 0.04)) this.reset();
  }

  draw() {
    pCtx.save();
    pCtx.globalAlpha = this.op;
    pCtx.fillStyle   = this.c;
    pCtx.strokeStyle = this.c;
    pCtx.translate(this.x, this.y);
    switch (this.t) {
      case 'leaves':
        pCtx.rotate(this.rot * Math.PI / 180);
        pCtx.beginPath();
        pCtx.ellipse(0, 0, this.sz, this.sz * 0.38, 0, 0, Math.PI * 2);
        pCtx.fill();
        break;
      case 'bubbles':
        pCtx.beginPath();
        pCtx.arc(0, 0, this.sz, 0, Math.PI * 2);
        pCtx.lineWidth = 0.7;
        pCtx.stroke();
        /* brilho interno */
        pCtx.globalAlpha = this.op * 0.15;
        pCtx.fill();
        break;
      case 'embers':
        pCtx.beginPath();
        pCtx.arc(0, 0, this.sz, 0, Math.PI * 2);
        pCtx.fill();
        /* halo */
        pCtx.globalAlpha = this.op * 0.25;
        pCtx.arc(0, 0, this.sz * 2.2, 0, Math.PI * 2);
        pCtx.fill();
        break;
      case 'snow':
        pCtx.lineWidth = 0.7;
        for (let i = 0; i < 6; i++) {
          pCtx.beginPath();
          const a = i * Math.PI / 3;
          pCtx.moveTo(0, 0);
          pCtx.lineTo(Math.cos(a) * this.sz, Math.sin(a) * this.sz);
          pCtx.stroke();
        }
        break;
      case 'sand':
        /* Grão alongado na direção do movimento */
        pCtx.beginPath();
        pCtx.roundRect(-this.sz * 1.8, -this.sz * 0.35, this.sz * 3.6, this.sz * 0.7, this.sz * 0.3);
        pCtx.fill();
        /* Rastro translúcido */
        pCtx.globalAlpha = this.op * 0.18;
        pCtx.beginPath();
        pCtx.roundRect(-this.sz * 4, -this.sz * 0.2, this.sz * 3, this.sz * 0.4, this.sz * 0.2);
        pCtx.fill();
        break;
    }
    pCtx.restore();
  }
}

function mkPts() {
  pts = Array.from({ length: PT_COUNT }, () => new Pt());
}

/* Throttle a ~30fps, pausa quando aba oculta */
function aPts(ts) {
  ptFrame = requestAnimationFrame(aPts);
  if (document.hidden) return;
  if (ts - lastPtTime < 33) return;
  lastPtTime = ts;
  pCtx.clearRect(0, 0, pCvs.width, pCvs.height);
  pts.forEach(p => { p.update(); p.draw(); });
}

/* ================================================================
   TELA DE CARREGAMENTO
   ================================================================ */
(function initLoading() {
  const f  = document.getElementById('ld-bf');
  const n  = document.getElementById('ld-n');
  const lb = document.getElementById('ld-lb');
  const gh = document.getElementById('ld-ghost');

  const biomes = [
    { ghost: 'FLORESTAS', label: 'Florestas Tropicais' },
    { ghost: 'OCEANOS',   label: 'Oceanos Profundos'  },
    { ghost: 'VULCÂNICO', label: 'Zonas Vulcânicas'   },
    { ghost: 'MONTANHAS', label: 'Cadeias Montanhosas' },
    { ghost: 'DESERTOS',  label: 'Desertos Áridos'    },
  ];

  let v = 0, bi = 0;

  function rotateBiome() {
    bi = (bi + 1) % biomes.length;
    const b = biomes[bi];
    if (gh) gh.style.opacity = '0';
    if (lb) lb.style.opacity = '0';
    setTimeout(() => {
      if (gh) { gh.textContent = b.ghost; gh.style.opacity = '1'; }
      if (lb) { lb.textContent = b.label; lb.style.opacity = '1'; }
    }, 280);
  }

  const biomeIv = setInterval(rotateBiome, 520);

  const iv = setInterval(() => {
    const remaining = 100 - v;
    const step = remaining > 30 ? Math.random() * 5 + 2 : Math.random() * 2 + 0.5;
    v = Math.min(v + step, 100);
    if (f) f.style.width = v + '%';
    if (n) n.textContent = Math.floor(v);

    if (v >= 100) {
      clearInterval(iv);
      clearInterval(biomeIv);
      if (gh) { gh.style.opacity = '0'; setTimeout(() => { gh.textContent = 'BIOMAS'; gh.style.opacity = '1'; }, 280); }
      if (lb) { lb.style.opacity = '0'; setTimeout(() => { lb.style.opacity = '1'; lb.textContent = 'Pronto'; }, 280); }
      setTimeout(() => {
        const ld = document.getElementById('loading');
        ld.style.transition = 'opacity .7s cubic-bezier(.4,0,.2,1), transform .7s cubic-bezier(.4,0,.2,1)';
        ld.style.opacity   = '0';
        ld.style.transform = 'scale(1.04)';
        setTimeout(() => { ld.style.display = 'none'; boot(); }, 720);
      }, 320);
    }
  }, 38);
})();

/* ================================================================
   CARROSSEL
   ================================================================ */
const REEL_W_BASE = 368;
let sX = 0, drag = false, dSX = 0, dSS = 0, gTween = null;

function getReelW() {
  const r = document.querySelector('.reel');
  if (r) return r.offsetWidth + (window.innerWidth <= 480 ? 6 : 8);
  return REEL_W_BASE;
}

function buildCarousel() {
  const strip = document.getElementById('sstrip');
  const nav   = document.getElementById('cnav');
  strip.innerHTML = '';
  nav.innerHTML   = '';

  BK.forEach((k, i) => {
    const b = B[k];
    const s = document.createElement('div');
    s.className = 'reel' + (k === active ? ' active' : '');
    s.dataset.k = k;
    s.dataset.i = i;
    s.setAttribute('role', 'listitem');
    s.setAttribute('aria-label', b.name);
    s.innerHTML = `
      <div class="rbg" style="background-image:url('${b.bg}')"></div>
      <div class="rgrad"></div>
      <div class="rdot"></div>
      <div class="rinfo">
        <div class="rnum">0${i + 1}&nbsp;/&nbsp;0${BK.length}</div>
        <div class="rname">${b.name}</div>
        <div class="rsub">${b.sub}</div>
      </div>`;
    s.addEventListener('click', () => { switchBiome(k); snapTo(i); });
    strip.appendChild(s);

    const p = document.createElement('button');
    p.className = 'cpill' + (k === active ? ' active' : '');
    p.textContent = b.name;
    p.dataset.k = k;
    p.dataset.i = i;
    p.setAttribute('aria-label', 'Selecionar bioma: ' + b.name);
    p.addEventListener('click', () => { switchBiome(k); snapTo(i); });
    nav.appendChild(p);
  });

  requestAnimationFrame(() => snapTo(BK.indexOf(active), true));
}

function sctr() {
  const rw = getReelW();
  return document.getElementById('souter').offsetWidth / 2 - rw / 2;
}

function snapTo(idx, instant = false) {
  const rw = getReelW();
  const t  = sctr() - idx * rw;
  if (gTween) gTween.kill();
  const strip = document.getElementById('sstrip');
  if (instant) {
    sX = t;
    strip.style.transform = `translateX(${sX}px)`;
    updActive(idx);
    return;
  }
  gTween = gsap.to({ v: sX }, {
    v: t, duration: 0.55, ease: 'power3.out',
    onUpdate: function () { sX = this.targets()[0].v; strip.style.transform = `translateX(${sX}px)`; },
    onComplete: () => updActive(idx),
  });
}

function updActive(idx) {
  document.querySelectorAll('.reel').forEach((r, i) => r.classList.toggle('active', i === idx));
}

const so       = document.getElementById('souter');
const strip_el = document.getElementById('sstrip');

function onDS(e) {
  drag = true;
  const cl = e.touches ? e.touches[0].clientX : e.clientX;
  dSX = cl; dSS = sX;
  if (gTween) gTween.kill();
  strip_el.style.willChange = 'transform';
}

function onDM(e) {
  if (!drag) return;
  if (e.cancelable && e.type === 'touchmove') e.preventDefault();
  const cl = e.touches ? e.touches[0].clientX : e.clientX;
  sX = dSS + (cl - dSX);
  strip_el.style.transform = `translateX(${sX}px)`;
}

function onDE() {
  if (!drag) return;
  drag = false;
  strip_el.style.willChange = 'auto';
  const rw = getReelW();
  let idx = Math.round((sctr() - sX) / rw);
  idx = Math.max(0, Math.min(BK.length - 1, idx));
  if (BK[idx] !== active) switchBiome(BK[idx]);
  snapTo(idx);
}

so.addEventListener('mousedown',  onDS);
so.addEventListener('touchstart', onDS, { passive: true });
document.addEventListener('mousemove', onDM, { passive: false });
document.addEventListener('touchmove', onDM, { passive: false });
document.addEventListener('mouseup',   onDE);
document.addEventListener('touchend',  onDE);

/* ================================================================
   FAIXA DE FATOS — LOOP INFINITO PURO (JS, sem CSS animation)
   Um único elemento .fs-inner clonado 1x via JS após medir.
   ================================================================ */
let stripRAF    = null;
let stripOffset = 0;
let stripW      = 0;        /* largura de 1 conjunto de itens */
let stripDrag   = false;
let stripDragSX = 0;
let stripDragOS = 0;
let stripSpeed  = 0.55;
let stripLast   = 0;

function buildStrip(b) {
  const track = document.getElementById('fs-track');
  if (!track) return;

  /* Parar animação enquanto reconstrói */
  if (stripRAF) { cancelAnimationFrame(stripRAF); stripRAF = null; }

  const base = [
    `Temperatura Média`,    `<em>${b.st.t}</em>`,
    `Área Total`,           `<em>${b.st.a} km²</em>`,
    `Espécies Conhecidas`,  `<em>${b.st.s}</em>`,
    `Cobertura Global`,     `<em>${b.st.c}</em>`,
    `Bioma Ativo`,          `<em>${b.name}</em>`,
  ];

  /* Monta pares label + valor como itens separados */
  const pairs = [];
  for (let i = 0; i < base.length; i += 2) {
    pairs.push(`<span class="fs-label">${base[i]}</span><span class="fs-val">${base[i+1]}</span>`);
  }

  /* Separa cada par com um divisor */
  const items = pairs.map(p => `<span class="fs-item">${p}</span>`).join('<span class="fs-sep">◆</span>');

  /* Preenche o inner-a e inner-b com o mesmo conteúdo */
  const a  = document.getElementById('fs-inner-a');
  const bEl = document.getElementById('fs-inner-b');
  if (!a || !bEl) return;

  a.innerHTML  = items;
  bEl.innerHTML = items;

  /* Reset offset */
  stripOffset = 0;
  track.style.transform = 'translateX(0)';

  /* Aguardar layout para medir largura real do conteúdo */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      /* scrollWidth retorna a largura real mesmo dentro de overflow:hidden */
      stripW = a.scrollWidth;

      /* Fallback: se scrollWidth = 0 ou igual ao container, medir somando filhos */
      if (!stripW || stripW <= window.innerWidth) {
        let w = 0;
        Array.from(a.children).forEach(el => {
          const s = window.getComputedStyle(el);
          w += el.offsetWidth
            + parseFloat(s.marginLeft  || 0)
            + parseFloat(s.marginRight || 0);
        });
        if (w > 0) stripW = w;
      }

      stripOffset = 0;
      /* Iniciar loop */
      stripRAF = requestAnimationFrame(animateStrip);
    });
  });
}

function applyStripTransform() {
  const track = document.getElementById('fs-track');
  if (track) track.style.transform = `translateX(${-stripOffset}px)`;
}

function animateStrip(ts) {
  stripRAF = requestAnimationFrame(animateStrip);
  if (document.hidden) return;
  /* Throttle ~60fps */
  if (ts - stripLast < 14) return;
  stripLast = ts;

  if (!stripDrag && stripW > 0) {
    stripOffset += stripSpeed;
    /* Loop: subtrai exatamente 1 conjunto quando passa do limite */
    if (stripOffset >= stripW) stripOffset -= stripW;
  }
  applyStripTransform();
}

/* ── Drag na faixa ── */
const stripWrap = document.getElementById('facts-strip-wrap');
if (stripWrap) {
  stripWrap.addEventListener('mousedown', e => {
    stripDrag   = true;
    stripDragSX = e.clientX;
    stripDragOS = stripOffset;
    stripWrap.style.cursor = 'grabbing';
  });
  document.addEventListener('mousemove', e => {
    if (!stripDrag) return;
    const delta = stripDragSX - e.clientX;
    stripOffset = stripDragOS + delta;
    if (stripW > 0) {
      stripOffset = ((stripOffset % stripW) + stripW) % stripW;
    }
    applyStripTransform();
  });
  document.addEventListener('mouseup', () => {
    if (!stripDrag) return;
    stripDrag = false;
    stripWrap.style.cursor = 'grab';
  });
  stripWrap.addEventListener('touchstart', e => {
    stripDrag   = true;
    stripDragSX = e.touches[0].clientX;
    stripDragOS = stripOffset;
  }, { passive: true });
  stripWrap.addEventListener('touchmove', e => {
    if (!stripDrag) return;
    const delta = stripDragSX - e.touches[0].clientX;
    stripOffset = stripDragOS + delta;
    if (stripW > 0) {
      stripOffset = ((stripOffset % stripW) + stripW) % stripW;
    }
    applyStripTransform();
  }, { passive: true });
  stripWrap.addEventListener('touchend', () => { stripDrag = false; });
}

/* ================================================================
   DROPDOWN DE BIOMA NO HEADER
   ================================================================ */

/* Atualiza o dropdown quando o bioma muda */
function updateDropdown(key) {
  const b   = B[key];
  const txt = document.getElementById('hbadge-txt');
  if (txt) txt.textContent = b.label;

  /* Cor dinâmica no botão */
  const btn = document.getElementById('hbadge');
  if (btn) {
    btn.style.color       = b.color;
    btn.style.borderColor = b.color;
    btn.style.boxShadow   = `0 0 10px ${b.glow}`;
  }

  document.querySelectorAll('.bdrop-item').forEach(item => {
    const ik = item.dataset.k;
    const isActive = ik === key;
    item.classList.toggle('active', isActive);
    item.setAttribute('aria-selected', isActive ? 'true' : 'false');
    /* Cor do dot por bioma (sempre colorida) */
    const bItem = B[ik];
    const dot   = item.querySelector('.bdrop-dot');
    if (dot && bItem) {
      dot.style.background = bItem.color;
      dot.style.boxShadow  = `0 0 5px ${bItem.glow}`;
    }
    /* Destaque do item ativo */
    const nameEl = item.querySelector('.bdrop-name');
    if (nameEl) nameEl.style.color = isActive ? b.color : '';
  });
}

/* ================================================================
   TROCA DE BIOMA
   ================================================================ */
function switchBiome(key) {
  if (key === active) return;
  active = key;
  const b = B[key];

  if (txRaf) { cancelAnimationFrame(txRaf); txRaf = null; txCtx.clearRect(0, 0, txCvs.width, txCvs.height); }

  /* Flash overlay */
  const ov = document.getElementById('tov');
  ov.style.transition = 'opacity .18s ease';
  ov.style.opacity    = '.22';
  setTimeout(() => { ov.style.transition = 'opacity .4s ease'; ov.style.opacity = '0'; }, 180);

  /* Atualiza variáveis CSS */
  document.documentElement.style.setProperty('--bc',  b.color);
  document.documentElement.style.setProperty('--bg2', b.glow);

  /* Partículas no Hero */
  mkPts();

  /* Atualiza Hero */
  document.getElementById('hbg').style.background = b.heroBg;
  document.getElementById('hey').textContent  = 'Atlas dos Ecossistemas — ' + b.name;
  document.getElementById('hit').textContent  = b.it;
  document.getElementById('hsa').textContent  = b.st.a;
  document.getElementById('hss').textContent  = b.st.s;
  document.getElementById('hst').textContent  = b.st.t;
  document.getElementById('hsc').textContent  = b.st.c;

  /* Dropdown do header */
  updateDropdown(key);

  document.querySelectorAll('.cpill').forEach(p => p.classList.toggle('active', p.dataset.k === key));
  document.querySelectorAll('.sdot').forEach(d  => d.classList.toggle('active', d.dataset.biome === key));

  playBiomeAudio(key);

  requestAnimationFrame(() => {
    document.getElementById('map-p').textContent = b.mapP;
    document.getElementById('msb').textContent   = b.msB;
    document.getElementById('mss').textContent   = b.msS;
    updateMapWithCSS(key);
    buildLegend(key);
    buildStrip(b);
  });

  setTimeout(() => {
    buildIntro(b);
    buildThreats(b);
    buildFauna(b);
    buildClimateChart(key);
  }, 350);
}

(function initDropdown() {
  let isOpen = false;
  let lastToggle = 0;

  function getEls() {
    return {
      btn: document.getElementById('hbadge'),
      dd:  document.getElementById('biome-dropdown'),
    };
  }

  function openDrop() {
    const { btn, dd } = getEls();
    if (!btn || !dd) return;
    isOpen = true;
    dd.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }

  function closeDrop() {
    const { btn, dd } = getEls();
    if (!btn || !dd) return;
    isOpen = false;
    dd.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  function toggleDrop(e) {
    e.stopPropagation();
    e.preventDefault();
    const now = Date.now();
    if (now - lastToggle < 250) return;
    lastToggle = now;
    isOpen ? closeDrop() : openDrop();
  }

  /* Aguardar DOM — o script pode rodar antes dos elementos existirem */
  function attach() {
    const { btn, dd } = getEls();
    if (!btn || !dd) { setTimeout(attach, 80); return; }

    /* Um único listener pointerdown cobre mouse e touch */
    btn.addEventListener('pointerdown', toggleDrop);

    /* Fechar ao tocar fora */
    document.addEventListener('pointerdown', e => {
      if (isOpen && !btn.contains(e.target) && !dd.contains(e.target)) closeDrop();
    });

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrop(); });

    dd.addEventListener('keydown', e => {
      const items = Array.from(dd.querySelectorAll('.bdrop-item'));
      const idx   = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(idx + 1) % items.length]?.focus(); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); items[(idx - 1 + items.length) % items.length]?.focus(); }
      if (e.key === 'Tab')       { closeDrop(); }
    });

    /* Selecionar bioma — event delegation no container */
    dd.addEventListener('pointerdown', e => {
      const item = e.target.closest('.bdrop-item');
      if (!item) return;
      e.stopPropagation();
      e.preventDefault();
      const key = item.dataset.k;
      if (key) {
        switchBiome(key);
        snapTo(BK.indexOf(key));
        closeDrop();
      }
    });
  }

  attach();
})();


/* ================================================================
   CARDS DE INTRODUÇÃO
   ================================================================ */
function buildIntro(b) {
  const grid = document.getElementById('intro-grid');
  document.getElementById('intro-p').textContent = b.intro;
  grid.innerHTML = '';
  b.introCards.forEach(c => {
    const div = document.createElement('div');
    div.className = 'icard' + (c.big ? ' big' : '');
    div.innerHTML = `
      <div class="icard-bg" style="background-image:url('${c.bg}')"></div>
      <div class="icard-ov"></div>
      <div class="icard-body">
        <div class="icard-tag">${c.tag}</div>
        <div class="icard-name">${c.name}</div>
        <div class="icard-rule"></div>
        <div class="icard-text">${c.text}</div>
      </div>`;
    grid.appendChild(div);
  });
}

/* ================================================================
   SEÇÃO DE AMEAÇAS
   ================================================================ */
function buildThreats(b) {
  document.getElementById('thr-p').textContent = b.threats[0]
    ? `${b.name}: ${b.threats.length} ameaças prioritárias identificadas.` : '';

  const list = document.getElementById('thr-list');
  list.innerHTML = '';
  b.threats.forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'thr';
    div.setAttribute('role', 'listitem');
    /* Dados de impacto curados por bioma × ameaça (linha=ameaça, coluna=bioma) */
    const _biomeKey = b.name;
    const _impactTable = {
      'Floresta Amazônica':       ['4.7M ha destruídos/ano', '1.5°C já alterou chuvas',  'Mercúrio em 28 rios',     'Ratos eliminam ninhos'  ],
      'Oceanos':                  ['pH −0.1 desde 1950',     '5× mais branqueamentos',   '90% estoques exauridos',  '8M t de plástico/ano'   ],
      'Vulcânicos':               ['Habitat zerado em min.', 'Solo pH 3 — flora mínima', 'Ratos extinguem fauna',   'Fluxo de 2M turistas/ano'],
      'Glaciares e Montanhas':    ['267 Gt gelo perdidos/ano','CH₄ em ciclo acelerado',  'Sem rota de fuga altit.', 'Isolamento genético'     ],
      'Desertos Áridos':          ['12M ha/ano viram deserto','Aquíferos 10k anos secos', 'Albedo alterado em escala','Gazela-dama: extinta silv.'],
    };
    const _row = (_impactTable[_biomeKey] || []);
    const impactVal = _row[i] || (b.tvBars[i] ? b.tvBars[i].v + '% de impacto' : 'Ameaça crítica');
    div.setAttribute('data-impact', impactVal);
    div.innerHTML = `<div class="thr-num">0${i + 1}</div><div><div class="thr-title">${t.t}</div><div class="thr-body">${t.d}</div></div>`;
    list.appendChild(div);
  });

  const bars = document.getElementById('tv-bars');
  bars.innerHTML = '';
  b.tvBars.forEach(item => {
    const div = document.createElement('div');
    div.className = 'tv-item';
    div.innerHTML = `
      <div class="tv-label">
        <span class="tv-name">${item.n}</span>
        <span class="tv-val">${item.v}%</span>
      </div>
      <div class="tv-track"><div class="tv-fill" style="width:${item.v}%"></div></div>`;
    bars.appendChild(div);
  });

  document.getElementById('tv-qt').textContent = b.quote;
  document.getElementById('tv-qs').textContent = b.quoteSrc;
}

/* ================================================================
   MAPA MUNDIAL COM D3
   ================================================================ */
const ISONUM = {
  // Existentes
  76:'BRA',180:'COD',360:'IDN',458:'MYS',170:'COL',604:'PER',120:'CMR',266:'GAB',598:'PNG',862:'VEN',
  352:'ISL',392:'JPN',608:'PHL',152:'CHL',218:'ECU',840:'USA',484:'MEX',124:'CAN',643:'RUS',304:'GRL',
  578:'NOR',156:'CHN',524:'NPL',12:'DZA',682:'SAU',36:'AUS',818:'EGY',364:'IRN',516:'NAM',504:'MAR',
  434:'LBY',788:'TUN',566:'NGA',24:'AGO',
  // Florestas tropicais adicionais
  68:'BOL',328:'GUY',740:'SUR',254:'GUF',356:'IND',144:'LKA',450:'MDG',
  116:'KHM',418:'LAO',764:'THA',704:'VNM',104:'MMR',288:'GHA',646:'RWA',
  686:'SEN',384:'CIV',324:'GIN',694:'SLE',231:'ETH',404:'KEN',800:'UGA',
  834:'TZA',508:'MOZ',710:'ZAF',716:'ZWE',720:'YEM',
  // Vulcão adicionais
  188:'CRI',558:'NIC',222:'SLV',320:'GTM',591:'PAN',554:'NZL',548:'VUT',776:'TON',882:'WSM',
  132:'CPV',678:'STP',174:'COM',380:'ITA',300:'GRC',724:'ESP',31:'AZE',268:'GEO',51:'ARM',
  // Montanhas adicionais
  858:'URY',32:'ARG',64:'BTN',356:'IND',760:'SYR',792:'TUR',398:'KAZ',417:'KGZ',762:'TJK',860:'UZB',795:'TKM',
  40:'AUT',756:'CHE',250:'FRA',528:'NLD',752:'SWE',246:'FIN',
  // Desertos adicionais
  434:'LBY',788:'TUN',478:'MRT',466:'MLI',562:'NER',148:'TCD',736:'SDN',
  368:'IRQ',400:'JOR',784:'ARE',512:'OMN',704:'VNM',275:'PSE',376:'ISR',
  496:'MNG',398:'KAZ',860:'UZB',795:'TKM',4:'AFG',586:'PAK',72:'BWA',
};

function gISO(d) { return ISONUM[+d.id] || String(d.id); }

let mSvg, mPath, mG, pRaf;

function initMap() {
  const W = 960, H = 480;
  const proj = d3.geoNaturalEarth1().scale(153).translate([W / 2, H / 2 + 10]);
  mPath = d3.geoPath().projection(proj);
  mSvg  = d3.select('#wmap');
  mSvg.append('rect').attr('width', W).attr('height', H).attr('fill', '#050c12');
  mSvg.append('path').datum({ type: 'Sphere' }).attr('d', mPath).attr('fill', '#071820');
  mSvg.append('path').datum(d3.geoGraticule()()).attr('d', mPath).attr('fill', 'none').attr('stroke', 'rgba(255,255,255,.04)').attr('stroke-width', 0.3);
  mG = mSvg.append('g');

  const ts = document.createElement('script');
  ts.src = 'https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js';
  ts.onload = () => {
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then(r => r.json())
      .then(w => {
        drawCountries(topojson.feature(w, w.objects.countries).features);
        buildLegend(active);
        updateMapWithCSS(active);
      })
      .catch(() => mSvg.append('text').attr('x', W / 2).attr('y', H / 2)
        .attr('text-anchor', 'middle').attr('fill', 'rgba(255,255,255,.12)')
        .attr('font-family', 'DM Mono,monospace').attr('font-size', 10)
        .text('Conecte-se à internet para carregar o mapa'));
  };
  document.head.appendChild(ts);
}

function drawCountries(data) {
  const mf = document.getElementById('mframe');
  const tt = document.getElementById('mtt');

  /* ── helpers de tooltip ── */
  function mttShow() {
    tt.classList.remove('out');
    tt.classList.add('on');
  }
  function mttHide(fast) {
    if (fast) {
      tt.classList.remove('on', 'out');
    } else {
      tt.classList.add('out');
      tt.classList.remove('on');
      setTimeout(() => tt.classList.remove('out'), 1400);
    }
  }

  function showTooltip(ev, d, isTouch) {
    const iso = gISO(d), hl = B[active].hl || {};
    if (!hl[iso]) return;
    document.getElementById('mttc').textContent = (B[active].hd || {})[iso]?.split('—')[0]?.trim() || iso;
    document.getElementById('mttp').textContent = '◉ ' + hl[iso] + ' de cobertura';
    document.getElementById('mttd').textContent = (B[active].hd || {})[iso]?.split('—').slice(1).join('—').trim() || '';
    const f = document.getElementById('mtt-flag'); if (f) f.textContent = '';

    const fr = mf.getBoundingClientRect();
    let clientX, clientY;
    if (isTouch && ev.touches?.[0])             { clientX = ev.touches[0].clientX;        clientY = ev.touches[0].clientY; }
    else if (isTouch && ev.changedTouches?.[0]) { clientX = ev.changedTouches[0].clientX; clientY = ev.changedTouches[0].clientY; }
    else { clientX = ev.clientX; clientY = ev.clientY; }

    const ttW = tt.offsetWidth || 200, ttH = tt.offsetHeight || 90;
    let tx = clientX - fr.left + 14;
    let ty = clientY - fr.top  - ttH / 2;
    if (tx + ttW + 6 > fr.width)  tx = clientX - fr.left - ttW - 14;
    if (tx < 5)                    tx = 5;
    if (ty < 5)                    ty = clientY - fr.top + 10;
    if (ty + ttH + 5 > fr.height)  ty = fr.height - ttH - 5;
    tt.style.left = tx + 'px';
    tt.style.top  = ty + 'px';
    mttShow();
  }

  mG.selectAll('path').data(data).enter().append('path')
    .attr('d', mPath)
    .attr('fill', 'rgba(32,44,54,.9)')
    .attr('stroke', 'rgba(255,255,255,.055)')
    .attr('stroke-width', 0.35)
    .attr('class', d => 'cnt cnt-' + gISO(d))
    .on('mouseover', function (ev, d) {
      const iso = gISO(d), hl = B[active].hl || {};
      if (!hl[iso]) return;
      if (activeRegion) return;
      showTooltip(ev, d, false);
      d3.select(this)
        .classed('cnt-hover', true)
        .raise()
        .attr('fill',         B[active].color + 'aa')
        .attr('stroke',       B[active].color)
        .attr('stroke-width', 1.2);
    })
    .on('mouseout', function (ev, d) {
      if (activeRegion) return;
      mttHide(true);
      const iso2 = gISO(d), hl2 = B[active].hl || {};
      d3.select(this)
        .classed('cnt-hover', false)
        .attr('fill',         hl2[iso2] ? B[active].color + '28' : 'rgba(32,44,54,.9)')
        .attr('stroke',       hl2[iso2] ? B[active].color       : 'rgba(255,255,255,.055)')
        .attr('stroke-width', hl2[iso2] ? 0.6                   : 0.35);
    })
    .on('touchstart', function (ev, d) {
      if (ev.cancelable) ev.preventDefault();
      /* Se região ativa: clique toggle o balão fixo, não abre novo */
      if (activeRegion) {
        const iso = gISO(d);
        const inFocus = new Set(activeRegion.iso || []).has(iso);
        if (inFocus) toggleMttVisibility();
        return;
      }
      const iso = gISO(d), hl = B[active].hl || {};
      if (!hl[iso]) { tt.classList.remove('on'); return; }
      showTooltip(ev, d, true);
      d3.select(this).raise()
        .attr('fill',   B[active].color + '80')
        .attr('stroke', B[active].color)
        .attr('stroke-width', 1.2);
      setTimeout(() => tt.classList.remove('on'), 2500);
    }, { passive: false });
}

function updateMapWithCSS(key) {
  if (!mG) return;
  if (pRaf) { cancelAnimationFrame(pRaf); pRaf = null; }
  const b = B[key], hl = b.hl || {};

  /* Países */
  mG.selectAll('.cnt').each(function (d) {
    const iso      = gISO(d);
    const isActive = !!hl[iso];
    const el       = d3.select(this);
    el.classed('cnt-active', false);
    el.transition().duration(520)
      .attr('fill',         isActive ? b.color + '28' : 'rgba(32,44,54,.9)')
      .attr('stroke',       isActive ? b.color : 'rgba(255,255,255,.055)')
      .attr('stroke-width', isActive ? 0.6 : 0.35)
      .attr('filter', null)
      .on('end', function () { if (isActive) d3.select(this).classed('cnt-active', true); });
  });

  /* Parar pulso anterior antes de redesenhar */
  if (_oceanPulseId) { clearTimeout(_oceanPulseId); _oceanPulseId = null; }
  /* Pontos oceânicos — limpa e redesenha */
  mSvg.selectAll('.ocean-pt-g').remove();
  if (b.oceanPoints && mPath && b.oceanPoints.length > 0) {
    const proj = d3.geoNaturalEarth1().scale(153).translate([960 / 2, 480 / 2 + 10]);
    b.oceanPoints.forEach(pt => {
      const [px, py] = proj([pt.lon, pt.lat]);
      if (!px || !py) return;
      const g = mSvg.append('g').attr('class','ocean-pt-g')
        .attr('transform',`translate(${px},${py})`)
        .attr('data-pt-id', pt.id);
      /* anel pulsante */
      g.append('circle').attr('r', 10).attr('fill','none').attr('stroke', b.color).attr('stroke-width', 0.8).attr('opacity', 0.25)
       .attr('class','ocean-ring')
       .attr('data-color', b.color);
      /* ponto central */
      g.append('circle').attr('r', 3.5).attr('fill', b.color).attr('opacity', 0.85)
       .attr('stroke','rgba(0,0,0,.4)').attr('stroke-width',0.5);
      /* label — pill escuro + texto maior */
      g.append('rect').attr('x', 7).attr('y', -18)
       .attr('width', pt.label.length * 5.2 + 10).attr('height', 13).attr('rx', 3)
       .attr('fill', 'rgba(0,0,0,.78)');
      /* Contorno escuro para legibilidade */
      g.append('text').attr('x', 12).attr('y', -8)
       .attr('fill','rgba(0,0,0,.0)').attr('font-family','DM Mono,monospace')
       .attr('font-size','9.5px').attr('font-weight','700').attr('opacity',1)
       .attr('stroke','rgba(0,0,0,.95)').attr('stroke-width','3px')
       .attr('stroke-linejoin','round').attr('paint-order','stroke')
       .text(pt.label);
      /* Label colorido sobre o contorno */
      g.append('text').attr('x', 12).attr('y', -8)
       .attr('fill', b.color).attr('font-family','DM Mono,monospace')
       .attr('font-size','9.5px').attr('font-weight','700').attr('opacity',1)
       .attr('letter-spacing','0.03em')
       .text(pt.label);
      /* interatividade */
      const tt = document.getElementById('mtt');
      const mf = document.getElementById('mframe');
      g.style('cursor','pointer')
       .on('mouseover', function(ev) {
         if (activeRegion) return;   /* região activa — sem hover tooltip */
         document.getElementById('mttc').textContent = pt.label;
         document.getElementById('mttp').textContent = '◉ Bioma oceânico';
         document.getElementById('mttd').textContent = pt.desc;
         const fr = mf.getBoundingClientRect();
         let tx = ev.clientX - fr.left + 12, ty = ev.clientY - fr.top - 78;
         tx = Math.min(tx, fr.width - 200); ty = Math.max(ty, 5);
         tt.style.left = tx + 'px'; tt.style.top = ty + 'px';
         tt.classList.add('on');
         /* Hover via CSS class — não interrompe a animação do anel */
         d3.select(this).classed('ocean-pt-hover', true);
       })
       .on('mouseout', function() {
         if (activeRegion) return;   /* região activa — não remover balão fixo */
         tt.classList.remove('on');
         d3.select(this).classed('ocean-pt-hover', false);
       });
    });
  }

  setTimeout(enhanceMapTooltip, 600);
  /* Iniciar pulso sincronizado em todos os anéis oceânicos */
  startOceanPulse();
}

/* Pulso sincronizado — todos os anéis partem da mesma fase */
let _oceanPulseId = null;
function startOceanPulse() {
  if (_oceanPulseId) { clearTimeout(_oceanPulseId); _oceanPulseId = null; }
  const DURATION = 1400; /* meio ciclo */

  function expandAll() {
    if (!mSvg) return;
    mSvg.selectAll('.ocean-ring:not(.ocean-ring-focused)').each(function() {
      d3.select(this).transition().ease(d3.easeSinInOut).duration(DURATION)
        .attr('r', 22).attr('opacity', 0.55)
        .on('end', shrinkAll);
    });
  }

  function shrinkAll() {
    if (!mSvg) return;
    mSvg.selectAll('.ocean-ring:not(.ocean-ring-focused)').each(function() {
      d3.select(this).transition().ease(d3.easeSinInOut).duration(DURATION)
        .attr('r', 10).attr('opacity', 0.22)
        .on('end', expandAll);
    });
  }

  expandAll();
}

function enhanceMapTooltip() {
  const tt = document.getElementById('mtt');
  if (!document.getElementById('mtt-flag')) {
    const f = document.createElement('div');
    f.className = 'mtt-flag'; f.id = 'mtt-flag';
    tt.appendChild(f);
  }
  if (!mG) return;
  mG.selectAll('.cnt')
    .on('mouseover.enhanced', function (ev, d) {
      const iso = gISO(d), hl = B[active].hl || {};
      if (!hl[iso]) return;
      if (activeRegion) return;
      document.getElementById('mttc').textContent = (B[active].hd || {})[iso]?.split('—')[0]?.trim() || iso;
      document.getElementById('mttp').textContent = '◉ ' + hl[iso] + ' de cobertura';
      document.getElementById('mttd').textContent = (B[active].hd || {})[iso]?.split('—').slice(1).join('—').trim() || '';
      document.getElementById('mtt-flag').textContent = 'ISO: ' + iso;
      const mf = document.getElementById('mframe');
      const fr = mf.getBoundingClientRect();
      let tx = ev.clientX - fr.left + 14, ty = ev.clientY - fr.top - 78;
      tx = Math.min(tx, fr.width - 190); ty = Math.max(ty, 5);
      tt.style.left = tx + 'px'; tt.style.top = ty + 'px';
      tt.classList.add('on');
    })
    .on('mouseout.enhanced', function (ev, d) {
      if (activeRegion) return;
      mttHide(true);
    });
}

/* Região selecionada atualmente */
let activeRegion = null;

function buildLegend(key) {
  const b  = B[key];
  const lg = document.getElementById('mleg');
  lg.innerHTML = '';
  activeRegion = null;

  b.regions.forEach((r, idx) => {
    const item = document.createElement('button');
    item.className = 'ml';
    item.setAttribute('role', 'option');
    item.setAttribute('aria-selected', 'false');
    item.setAttribute('aria-label', r.name);
    item.dataset.idx = idx;
    item.innerHTML = `
      <span class="mldot" style="background:${b.color};box-shadow:0 0 5px ${b.color}40" aria-hidden="true"></span>
      <span class="ml-name">${r.name}</span>
      <span class="ml-arrow" aria-hidden="true">→</span>`;

    item.addEventListener('click', () => focusRegion(key, r, item, lg));
    lg.appendChild(item);
  });
}

function focusRegion(key, r, clickedEl, lg) {
  const b = B[key];
  const isSame = clickedEl.classList.contains('ml-active');

  /* Resetar todos */
  lg.querySelectorAll('.ml').forEach(el => {
    el.classList.remove('ml-active');
    el.setAttribute('aria-selected', 'false');
  });

  if (isSame) {
    activeRegion = null;
    /* Restaurar pontos oceânicos */
    mSvg.selectAll('.ocean-pt-g').each(function() {
      const g = d3.select(this);
      g.classed('ocean-pulsing', false);
      g.on('click.region', null);
      g.select('.ocean-ring').classed('ocean-ring-focused', false)
        .attr('r', 10).attr('opacity', 0.25);
      g.select('circle:nth-child(2)').attr('r', 3.5).attr('opacity', 0.85);
      g.select('text').attr('opacity', 0.75).attr('font-size', '8px');
    });
    mG.selectAll('.cnt').on('click.region', null);
    hideRegionTooltip();
    updateMapWithCSS(key);
    return;
  }

  /* Ativar item */
  clickedEl.classList.add('ml-active');
  clickedEl.setAttribute('aria-selected', 'true');
  activeRegion = r;

  /* Destacar apenas países desta região no mapa */
  focusMapRegion(key, r);

  /* Fazer scroll suave até o mapa em mobile */
  const mframe = document.getElementById('mframe');
  if (mframe && window.innerWidth <= 768) {
    mframe.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function hideRegionTooltip() {
  hideMtt(document.getElementById('mtt'));
  const panel = document.getElementById('minfo-mobile');
  if (panel) { panel.classList.remove('on'); setTimeout(() => { panel.hidden = true; }, 400); }
}

function focusMapRegion(key, r) {
  if (!mG) return;
  const b        = B[key];
  const focusSet = new Set(r.iso || []);
  const isMobile = window.innerWidth <= 768;

  /* ── 1. Parar pulsos anteriores ── */
  mSvg.selectAll('.ocean-pt-g').each(function() {
    const g = d3.select(this);
    g.classed('ocean-pulsing', false);
    /* Remover classes de animação — sem interrupt para preservar sincronização */
    g.select('.ocean-ring').classed('ocean-ring-anim ocean-ring-focused', false)
      .attr('r', 10).attr('opacity', 0.25);
    g.select('circle:nth-child(2)').attr('r', 3.5).attr('opacity', 0.85);
    g.select('text').attr('opacity', 0.75).attr('font-size', '8px');
  });

  /* ── 2. Colorir países ── */
  mG.selectAll('.cnt').each(function(d) {
    const iso     = gISO(d);
    const inFocus = focusSet.has(iso);
    const inBiome = !!(b.hl[iso]);
    d3.select(this).transition().duration(400)
      .attr('fill',         inFocus ? b.color + '55' : inBiome ? b.color + '14' : 'rgba(22,30,38,.95)')
      .attr('stroke',       inFocus ? b.color        : 'rgba(255,255,255,.03)')
      .attr('stroke-width', inFocus ? 1.2            : 0.3)
      .attr('filter',       inFocus ? `drop-shadow(0 0 6px ${b.color}88)` : null);
  });

  /* ── 3. Clique em país destacado: toggle visibilidade do balão existente ── */
  mG.selectAll('.cnt').on('click.regionfocus', function(ev, d) {
    if (!activeRegion) return;
    const iso = gISO(d);
    if (!focusSet.has(iso)) return;
    ev.stopPropagation();
    toggleMttVisibility();
  });

  /* ── 4. Pontos oceânicos ── */
  let ptSvgPos = null;
  if (b.oceanPoints) {
    const proj = d3.geoNaturalEarth1().scale(153).translate([480, 250]);
    const targetPt = b.oceanPoints.find(p => p.id === r.pointId);
    if (targetPt) ptSvgPos = proj([targetPt.lon, targetPt.lat]);

    mSvg.selectAll('.ocean-pt-g').each(function() {
      const g       = d3.select(this);
      const isMatch = r.pointId && g.attr('data-pt-id') === r.pointId;

      if (isMatch) {
        g.classed('ocean-pulsing', true);
        if (!ptSvgPos) {
          const t = g.attr('transform');
          const m = t && t.match(/translate\(([^,]+),([^)]+)\)/);
          if (m) ptSvgPos = [parseFloat(m[1]), parseFloat(m[2])];
        }
        /* Marcar este anel como focado para excluí-lo do pulso global */
        g.select('.ocean-ring').classed('ocean-ring-focused', true);
        g.select('circle:nth-child(2)')
          .transition().duration(300).attr('r', 5.5).attr('opacity', 1);
        g.select('text')
          .transition().duration(300).attr('opacity', 1).attr('font-size', '9px');

        /* Clique no ponto oceânico: toggle visibilidade do balão existente */
        g.on('click.regionfocus', function(ev) {
          ev.stopPropagation();
          toggleMttVisibility();
        });
      } else {
        g.on('click.regionfocus', null);
        /* Remover classe de animação — volta ao estado padrão sem interrupt */
        g.select('.ocean-ring').classed('ocean-ring-anim ocean-ring-focused', false);
        g.select('circle:nth-child(2)').attr('opacity', 0.18);
        g.select('text').attr('opacity', 0.12);
      }
    });
  }

  /* ── 5. Dados do tooltip ── */
  const desc = r.pointId
    ? (b.oceanPoints?.find(p => p.id === r.pointId)?.desc || '')
    : focusSet.size + ' território(s) em foco';

  /* ── 6. Mobile: painel abaixo do mapa ── */
  const panel = document.getElementById('minfo-mobile');
  if (panel) {
    document.getElementById('minfo-name').textContent = r.name;
    document.getElementById('minfo-desc').textContent = desc;
    document.getElementById('minfo-badge').textContent = '◉ Região em destaque';
    const dot = document.getElementById('minfo-dot');
    if (dot) { dot.style.background = b.color; dot.style.boxShadow = `0 0 6px ${b.color}`; }
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('on'));
    const closeBtn = document.getElementById('minfo-close');
    if (closeBtn) {
      closeBtn.onclick = () => {
        panel.classList.remove('on');
        setTimeout(() => { panel.hidden = true; }, 400);
      };
    }
  }

  /* ── 7. Desktop: tooltip flutuante ── */
  if (!isMobile) {
    const mttEl = document.getElementById('mtt');
    if (mttEl) {
      fillMtt(key, r, desc, mttEl);
      showMtt(key, r, mttEl, ptSvgPos);
    }
  }
}

/* ── Helpers de tooltip desktop ── */
function fillMtt(key, r, desc, mttEl) {
  const b = B[key];
  document.getElementById('mttc').textContent = r.name;
  document.getElementById('mttp').textContent = '◉ Região em destaque';
  document.getElementById('mttd').textContent = desc;
  const flag = document.getElementById('mtt-flag');
  if (flag) flag.textContent = '';
  if (mttEl.style.borderLeftColor !== undefined)
    mttEl.style.borderLeftColor = b.color;
}

function showMtt(key, r, mttEl, ptSvgPos) {
  if (!mttEl) return;
  const mframe = document.getElementById('mframe');
  if (!mframe) return;

  /* Cancelar timers anteriores */
  if (mttEl._t1) clearTimeout(mttEl._t1);
  if (mttEl._t2) clearTimeout(mttEl._t2);
  mttEl.classList.remove('out');

  /* Posicionar antes de mostrar */
  const proj2  = d3.geoNaturalEarth1().scale(153).translate([480, 250]);
  const [rawX, rawY] = ptSvgPos || proj2([r.lon, r.lat]);
  const svgEl  = document.getElementById('wmap');
  const fRect  = mframe.getBoundingClientRect();
  const svgW   = svgEl.clientWidth  || fRect.width;
  const svgH   = svgEl.clientHeight || fRect.height;
  const scaleX = svgW / 960;
  const scaleY = svgH / 480;
  const ptPxX  = rawX * scaleX;
  const ptPxY  = rawY * scaleY;

  const TTW = mttEl.offsetWidth  || 200;
  const TTH = mttEl.offsetHeight || 90;
  const GAP = 20;

  let tx = ptPxX + GAP;
  let ty = ptPxY - TTH / 2;
  if (tx + TTW + 8 > fRect.width)  tx = ptPxX - TTW - GAP;
  if (tx < 6)                       tx = Math.max(6, ptPxX - TTW / 2);
  if (ty < 6)                       ty = ptPxY + GAP;
  if (ty + TTH + 6 > fRect.height)  ty = fRect.height - TTH - 6;

  mttEl.style.left      = Math.round(tx) + 'px';
  mttEl.style.top       = Math.round(ty) + 'px';
  mttEl.style.transform = 'none';

  requestAnimationFrame(() => {
    mttEl.classList.add('on');
    /* Auto-hide após 5s com fade de 1.4s */
    mttEl._t1 = setTimeout(() => hideMtt(mttEl), 5000);
  });
}

/* Só alterna visibilidade — sem mover nem alterar conteúdo */
function toggleMttVisibility() {
  const isMobile = window.innerWidth <= 768;
  if (isMobile) {
    const panel = document.getElementById('minfo-mobile');
    if (!panel) return;
    if (panel.classList.contains('on')) {
      panel.classList.remove('on');
      setTimeout(() => { panel.hidden = true; }, 400);
    } else {
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.add('on'));
    }
    return;
  }
  /* Desktop */
  const mttEl = document.getElementById('mtt');
  if (!mttEl) return;
  if (mttEl.classList.contains('on')) {
    /* Esconder com fade */
    hideMtt(mttEl);
  } else {
    /* Reaparecer na mesma posição — apenas remover 'out' e adicionar 'on' */
    if (mttEl._t1) clearTimeout(mttEl._t1);
    if (mttEl._t2) clearTimeout(mttEl._t2);
    mttEl.classList.remove('out');
    requestAnimationFrame(() => {
      mttEl.classList.add('on');
      /* Reiniciar timer de 5s */
      mttEl._t1 = setTimeout(() => hideMtt(mttEl), 5000);
    });
  }
}

function hideMtt(mttEl) {
  if (!mttEl) return;
  if (mttEl._t1) clearTimeout(mttEl._t1);
  if (mttEl._t2) clearTimeout(mttEl._t2);
  mttEl.classList.add('out');
  mttEl.classList.remove('on');
  mttEl._t2 = setTimeout(() => mttEl.classList.remove('out'), 1400);
}
/* ================================================================
   FAUNA — CORRIGIDO: SEM TELA PRETA, EXPAND LIMPO
   ================================================================ */
function buildFauna(b) {
  const grid = document.getElementById('fgrid');
  grid.style.opacity    = '0';
  grid.style.transition = 'opacity .2s';

  setTimeout(() => {
    document.getElementById('fauna-p').textContent = b.faunaP;
    grid.innerHTML = '';
    let activeCard = null;

    b.fauna.forEach(a => {
      const card = document.createElement('article');
      card.className = 'fc';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `${a.n} — ${a.l}. Pressione Enter para expandir detalhes.`);

      card.innerHTML = `
        <div class="fc-glow" aria-hidden="true"></div>
        <div class="fc-sheen" aria-hidden="true"></div>
        <div class="fcpw">
          <img class="fcp" src="${a.p}" alt="Foto de ${a.n} (${a.l})" loading="lazy">
        </div>
        <div class="fcb">
          <div class="fcn">${a.n}</div>
          <div class="fcl">${a.l}</div>
          <div class="fcd">${a.d}</div>
          <div class="fcbars" aria-label="Indicadores biológicos">
            <div class="frow"><span class="frl">Vitalidade</span><div class="frt" role="progressbar" aria-valuenow="${a.v}" aria-valuemin="0" aria-valuemax="100"><div class="frf" style="width:${a.v}%"></div></div><span class="frv">${a.v}</span></div>
            <div class="frow"><span class="frl">Velocidade</span><div class="frt" role="progressbar" aria-valuenow="${a.s}" aria-valuemin="0" aria-valuemax="100"><div class="frf" style="width:${a.s}%"></div></div><span class="frv">${a.s}</span></div>
            <div class="frow"><span class="frl">Raridade</span><div class="frt" role="progressbar" aria-valuenow="${a.r}" aria-valuemin="0" aria-valuemax="100"><div class="frf" style="width:${a.r}%"></div></div><span class="frv">${a.r}</span></div>
          </div>
        </div>
        <div class="fc-expand" aria-hidden="true">
          <div class="fc-expand-inner">
            <span class="fc-tag">↗ Informações adicionais</span>
            <div class="fc-info-grid">
              <div class="fc-info-item">
                <span class="fc-info-label">Habitat</span>
                <span class="fc-info-val">${a.habitat || '—'}</span>
              </div>
              <div class="fc-info-item">
                <span class="fc-info-label">Dieta</span>
                <span class="fc-info-val">${a.dieta || '—'}</span>
              </div>
            </div>
            <div class="fc-curiosidade">
              <span class="fc-info-label">Curiosidade</span>
              <p class="fc-curiosidade-txt">${a.curiosidade || ''}</p>
            </div>
          </div>
        </div>`;

      /* Tilt + glow */
      const glowEl  = card.querySelector('.fc-glow');
      const sheenEl = card.querySelector('.fc-sheen');

      card.addEventListener('mousemove', e => {
        const r   = card.getBoundingClientRect();
        const mx  = (e.clientX - r.left) / r.width;
        const my  = (e.clientY - r.top)  / r.height;
        /* Tilt simples sem preserve-3d para não causar repaint das barras */
        const rotY = (mx - 0.5) * 10;
        const rotX = (0.5 - my) * 6;
        card.style.transform = `perspective(900px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.015)`;
        if (glowEl)  glowEl.style.setProperty('--mx', mx * 100 + '%');
        if (glowEl)  glowEl.style.setProperty('--my', my * 100 + '%');
        if (sheenEl) sheenEl.style.setProperty('--sx', mx * 150 + '%');
        if (sheenEl) sheenEl.style.setProperty('--sy', my * 100 + '%');
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        card.style.transition = 'border-color .3s, transform .3s ease, box-shadow .3s';
        card.style.transform  = '';
        setTimeout(() => card.style.transition = 'border-color .3s, box-shadow .3s', 320);
      }, { passive: true });

      /* Referência local ao expand deste card específico */
      const expandEl = card.querySelector('.fc-expand');

      /* Clique / teclado — toggle estritamente neste card */
      card.addEventListener('click', function(ev) {
        ev.stopPropagation();
        const isActive = this.dataset.open === '1';
        if (isActive) {
          this.dataset.open = '0';
          this.classList.remove('fc-active');
          if (expandEl) expandEl.setAttribute('aria-hidden', 'true');
          this.setAttribute('aria-label', `${a.n} — ${a.l}. Pressione Enter para expandir detalhes.`);
        } else {
          this.dataset.open = '1';
          this.classList.add('fc-active');
          if (expandEl) expandEl.setAttribute('aria-hidden', 'false');
          this.setAttribute('aria-label', `${a.n} — ${a.l}. Pressione Enter para fechar.`);
        }
      });
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
      });

      grid.appendChild(card);
    });

    grid.style.opacity = '1';
  }, 220);
}

/* ================================================================
   PONTOS LATERAIS DE NAVEGAÇÃO
   ================================================================ */
(function() {
  const lbl = document.getElementById('sdot-label');
  let hideTimer = null;

  function showLabel(dot) {
    if (!lbl) return;
    const rect = dot.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    lbl.textContent = dot.dataset.l;
    lbl.style.top = midY + 'px';
    lbl.classList.add('visible');
    clearTimeout(hideTimer);
  }

  function hideLabel() {
    hideTimer = setTimeout(() => { if (lbl) lbl.classList.remove('visible'); }, 120);
  }

  document.querySelectorAll('.sdot').forEach(d => {
    d.addEventListener('click', () => {
      switchBiome(d.dataset.biome);
      snapTo(BK.indexOf(d.dataset.biome));
    }, { passive: true });
    d.addEventListener('mouseenter', () => showLabel(d));
    d.addEventListener('mouseleave', hideLabel);
    d.addEventListener('focus',      () => showLabel(d));
    d.addEventListener('blur',       hideLabel);
  });
})();

/* ================================================================
   REVEAL POR SCROLL
   ================================================================ */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.transition = 'opacity .55s ease, transform .55s ease';
        e.target.style.opacity    = '1';
        e.target.style.transform  = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

  document.querySelectorAll('.reveal').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.95) {
      el.style.opacity   = '1';
      el.style.transform = 'translateY(0)';
    } else {
      obs.observe(el);
    }
  });
}

/* ================================================================
   CANVAS DE TRANSIÇÃO
   ================================================================ */
const txCvs = document.getElementById('bio-tx');
const txCtx = txCvs.getContext('2d');
let txRaf = null, txParticles = [];

function resizeTx() { txCvs.width = window.innerWidth; txCvs.height = window.innerHeight; }
resizeTx();

const TX_CONFIGS = {
  deserto:  { color: '#fbbf24', count: 28, spawn: () => ({ x: -8, y: Math.random() * txCvs.height, vx: Math.random() * 6 + 3, vy: (Math.random() - 0.5) * 0.6, sz: Math.random() * 2.5 + 0.5, op: Math.random() * 0.5 + 0.2, life: 1 }) },
  oceano:   { color: '#38bdf8', count: 22, spawn: () => ({ x: Math.random() * txCvs.width, y: txCvs.height * 0.3 + Math.random() * txCvs.height * 0.5, vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2, sz: Math.random() * 18 + 8, op: 0.12 + Math.random() * 0.1, life: 1, ripple: true }) },
  vulcao:   { color: '#f97316', count: 25, spawn: () => ({ x: Math.random() * txCvs.width, y: txCvs.height + 5, vx: (Math.random() - 0.5) * 2.2, vy: -(Math.random() * 4 + 2), sz: Math.random() * 3 + 0.8, op: Math.random() * 0.6 + 0.2, life: 1 }) },
  montanha: { color: '#93c5fd', count: 24, spawn: () => ({ x: Math.random() * txCvs.width, y: -8, vx: (Math.random() - 0.5) * 0.4, vy: Math.random() * 1.4 + 0.5, sz: Math.random() * 6 + 2, op: Math.random() * 0.35 + 0.1, life: 1 }) },
  floresta: { color: '#4ade80', count: 26, spawn: () => ({ x: Math.random() * txCvs.width, y: -10, vx: (Math.random() - 0.5) * 0.9, vy: Math.random() * 0.8 + 0.3, sz: Math.random() * 6 + 2, op: Math.random() * 0.35 + 0.12, rot: Math.random() * 360, rs: (Math.random() - 0.5) * 3, life: 1 }) },
};

function runTransition(key) {
  if (txRaf) { cancelAnimationFrame(txRaf); txRaf = null; }
  txCtx.clearRect(0, 0, txCvs.width, txCvs.height);
  txCvs.style.opacity = '1';
  const cfg = TX_CONFIGS[key];
  if (!cfg) return;
  txParticles = Array.from({ length: cfg.count }, () => cfg.spawn());
  const startTime = performance.now();
  const duration  = 600;

  function tick(ts) {
    const elapsed  = ts - startTime;
    const progress = Math.min(elapsed / duration, 1);
    txCtx.clearRect(0, 0, txCvs.width, txCvs.height);
    const fade = progress < 0.4 ? progress / 0.4 : 1 - ((progress - 0.4) / 0.6);
    txParticles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.rot !== undefined) p.rot += p.rs;
      txCtx.save();
      txCtx.globalAlpha = p.op * fade;
      txCtx.fillStyle   = cfg.color;
      txCtx.strokeStyle = cfg.color;
      txCtx.translate(p.x, p.y);
      if (p.ripple) {
        txCtx.beginPath(); txCtx.arc(0, 0, p.sz * (1 + progress * 0.8), 0, Math.PI * 2);
        txCtx.lineWidth = 0.8; txCtx.stroke();
      } else if (p.rot !== undefined) {
        txCtx.rotate(p.rot * Math.PI / 180);
        txCtx.beginPath(); txCtx.ellipse(0, 0, p.sz, p.sz * 0.35, 0, 0, Math.PI * 2); txCtx.fill();
      } else {
        txCtx.beginPath(); txCtx.arc(0, 0, p.sz, 0, Math.PI * 2); txCtx.fill();
      }
      txCtx.restore();
    });
    if (elapsed < duration) { txRaf = requestAnimationFrame(tick); }
    else { txCtx.clearRect(0, 0, txCvs.width, txCvs.height); txCvs.style.opacity = '0'; txRaf = null; txParticles = []; }
  }
  txRaf = requestAnimationFrame(tick);
}

/* ================================================================
   SISTEMA DE ÁUDIO AMBIENTE
   ================================================================ */
const AUDIO_SRC = {
  floresta: 'https://cdn.freesound.org/previews/416/416529_5121236-lq.mp3',
  vulcao:   'https://cdn.freesound.org/previews/385/385098_5937039-lq.mp3',
  montanha: 'https://cdn.freesound.org/previews/102/102572_321967-lq.mp3',
  oceano:   null,
  deserto:  'https://cdn.freesound.org/previews/104/104320_382855-lq.mp3',
};

const AUDIO = {
  enabled: false, ctx: null, activeNodes: [], playTimer: null, bufCache: {},

  getCtx() {
    if (!this.ctx || this.ctx.state === 'closed')
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    return this.ctx;
  },

  async fetchBuf(url) {
    if (this.bufCache[url]) return this.bufCache[url];
    try {
      const ctx = this.getCtx();
      const res = await fetch(url, { mode: 'cors' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const arr = await res.arrayBuffer();
      const buf = await ctx.decodeAudioData(arr);
      this.bufCache[url] = buf;
      return buf;
    } catch (e) { return null; }
  },

  stopAll(fadeMs = 350) {
    clearTimeout(this.playTimer);
    const nodes  = this.activeNodes;
    this.activeNodes = [];
    const master = nodes.find(n => n._isMaster);
    if (master) {
      try {
        const ctx = this.getCtx();
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0, now + fadeMs / 1000);
        setTimeout(() => {
          nodes.forEach(n => { try { if (n.stop) n.stop(); } catch (e) {} });
          nodes.forEach(n => { try { if (n.disconnect) n.disconnect(); } catch (e) {} });
        }, fadeMs + 80);
      } catch (e) {
        nodes.forEach(n => { try { if (n.stop) n.stop(); } catch (e2) {} });
      }
    } else {
      nodes.forEach(n => { try { if (n.stop) n.stop(); } catch (e) {} });
    }
  },

  async play(key) {
    if (!this.enabled) return;
    this.stopAll(250);
    const ctx = this.getCtx();
    if (ctx.state === 'suspended') await ctx.resume().catch(() => {});
    if (!this.enabled) return;

    const dur = 9, fadeIn = 1.0, fadeOut = 1.5;
    const now = ctx.currentTime;
    const nodes = [];
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, now);
    master.gain.linearRampToValueAtTime(0.3, now + fadeIn);
    master.gain.setValueAtTime(0.3, now + dur - fadeOut);
    master.gain.linearRampToValueAtTime(0, now + dur);
    master.connect(ctx.destination);
    master._isMaster = true;
    nodes.push(master);

    const url = AUDIO_SRC[key];
    if (url) {
      const buf = await this.fetchBuf(url);
      if (!this.enabled) return;
      if (buf) {
        const src = ctx.createBufferSource();
        src.buffer = buf; src.loop = false;
        src.connect(master);
        src.start(now); src.stop(now + dur);
        nodes.push(src);
      } else {
        this._buildBirdSynth(ctx, master, nodes, now, dur);
      }
    } else if (key === 'oceano') {
      const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
      const d   = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = false;
      const lp  = ctx.createBiquadFilter(); lp.type = 'lowpass';  lp.frequency.value = 900; lp.Q.value = 0.5;
      const hp  = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 55;
      const wg  = ctx.createGain();
      wg.gain.setValueAtTime(0.05, now);
      wg.gain.linearRampToValueAtTime(0.9, now + 2.0);
      wg.gain.linearRampToValueAtTime(0.2, now + 4.0);
      wg.gain.linearRampToValueAtTime(0.85, now + 6.2);
      wg.gain.linearRampToValueAtTime(0.08, now + 8.5);
      src.connect(lp); lp.connect(hp); hp.connect(wg); wg.connect(master);
      src.start(now); src.stop(now + dur);
      nodes.push(src);
    }

    this.activeNodes = nodes;
    this.playTimer = setTimeout(() => {
      const old = this.activeNodes;
      this.activeNodes = [];
      old.forEach(n => { try { if (n.stop) n.stop(); } catch (e) {} });
      old.forEach(n => { try { if (n.disconnect) n.disconnect(); } catch (e) {} });
    }, (dur + 0.3) * 1000);
  },

  _buildBirdSynth(ctx, master, nodes, now, dur) {
    const wBuf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const wd   = wBuf.getChannelData(0);
    for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1;
    const wSrc = ctx.createBufferSource(); wSrc.buffer = wBuf; wSrc.loop = false;
    const wLp  = ctx.createBiquadFilter(); wLp.type = 'bandpass'; wLp.frequency.value = 380; wLp.Q.value = 0.25;
    const wGn  = ctx.createGain(); wGn.gain.value = 0.055;
    wSrc.connect(wLp); wLp.connect(wGn); wGn.connect(master);
    wSrc.start(now); nodes.push(wSrc);
    const freqs = [2800, 3400, 2200, 3900, 2600, 4100, 3000, 3600];
    const times = [0.5, 1.3, 2.2, 3.0, 4.1, 4.9, 5.8, 6.6, 7.4];
    times.forEach((t, bi) => {
      if (t >= dur - 0.4) return;
      const f  = freqs[bi % freqs.length];
      const cd = 0.16 + Math.random() * 0.1;
      const o  = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(f, now + t);
      o.frequency.linearRampToValueAtTime(f * 1.2, now + t + cd * 0.5);
      o.frequency.linearRampToValueAtTime(f * 0.9, now + t + cd);
      const eg = ctx.createGain();
      eg.gain.setValueAtTime(0, now + t);
      eg.gain.linearRampToValueAtTime(0.16, now + t + cd * 0.25);
      eg.gain.linearRampToValueAtTime(0, now + t + cd);
      o.connect(eg); eg.connect(master);
      o.start(now + t); o.stop(now + t + cd + 0.05);
      nodes.push(o);
    });
  },

  stop() {
    this.stopAll(400);
    this.enabled = false;
    document.getElementById('audio-btn').classList.remove('on');
  },

  toggle(key) {
    this.enabled = !this.enabled;
    document.getElementById('audio-btn').classList.toggle('on', this.enabled);
    if (this.enabled) {
      const ctx = this.getCtx();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      this.play(key);
    } else {
      this.stop();
    }
  },
};

function playBiomeAudio(key) {
  if (!AUDIO.enabled) return;
  AUDIO.stopAll(200);
  document.getElementById('audio-btn').classList.add('on');
  setTimeout(() => { if (AUDIO.enabled) AUDIO.play(key); }, 240);
}

document.getElementById('audio-btn').addEventListener('click', () => AUDIO.toggle(active));

/* ================================================================
   GRÁFICO CLIMÁTICO (Canvas)
   ================================================================ */
const CLIMATE_DATA = {
  floresta: [27, 27, 27, 27, 27, 26, 26, 26, 27, 27, 27, 27],
  oceano:   [22, 22, 22, 21, 20, 18, 17, 17, 18, 19, 21, 22],
  vulcao:   [40, 42, 45, 45, 44, 38, 32, 32, 38, 42, 43, 41],
  montanha: [-18, -16, -10, -2, 5, 10, 12, 11, 5, -3, -12, -17],
  deserto:  [35, 37, 40, 43, 46, 48, 50, 49, 46, 43, 38, 34],
};
const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

let chartInstance = null;
let chartState    = { xS: null, yS: null, data: null, pad: null, W: 0, H: 0, color: '', canvas: null };

const chartTT = (() => {
  const el = document.createElement('div');
  el.id = 'chart-tt';
  Object.assign(el.style, {
    position: 'absolute', pointerEvents: 'none', opacity: '0',
    transition: 'opacity .12s', zIndex: '100',
    background: 'rgba(6,6,6,.96)', border: '1px solid rgba(255,255,255,.1)',
    borderRadius: '5px', padding: '8px 13px',
    fontFamily: 'DM Mono,monospace', minWidth: '90px',
    boxShadow: '0 4px 20px rgba(0,0,0,.6)',
  });
  document.getElementById('chart-wrap')?.appendChild(el);
  return el;
})();

function buildClimateChart(key) {
  if (chartInstance) { cancelAnimationFrame(chartInstance); chartInstance = null; }

  const canvas = document.getElementById('climate-chart');
  if (!canvas) return;

  const fresh = canvas.cloneNode(false);
  canvas.parentNode.replaceChild(fresh, canvas);
  const cvs = document.getElementById('climate-chart');

  const data  = CLIMATE_DATA[key] || [];
  const color = B[key].color;
  const dpr   = Math.min(window.devicePixelRatio || 1, 2);

  const wrapEl    = document.getElementById('chart-wrap');
  const wrapStyle = wrapEl ? window.getComputedStyle(wrapEl) : null;
  const wrapPadH  = wrapStyle ? (parseFloat(wrapStyle.paddingLeft) || 0) + (parseFloat(wrapStyle.paddingRight) || 0) : 48;
  const availW    = wrapEl ? (wrapEl.clientWidth - wrapPadH) : (cvs.parentElement?.clientWidth || 600);
  const W = Math.max(availW, 200);
  const H = window.innerWidth <= 480 ? 150 : window.innerWidth <= 768 ? 170 : 200;

  cvs.style.width  = '100%';
  cvs.style.height = H + 'px';
  cvs.width  = W * dpr;
  cvs.height = H * dpr;

  const ctx = cvs.getContext('2d');
  ctx.scale(dpr, dpr);

  const pad = { t: 22, r: 24, b: 36, l: 44 };
  const iW  = W - pad.l - pad.r;
  const iH  = H - pad.t - pad.b;
  const min = Math.min(...data) - 5;
  const max = Math.max(...data) + 5;
  const xS  = i => pad.l + i * (iW / (data.length - 1));
  const yS  = v => pad.t + iH - (v - min) / (max - min) * iH;

  chartState = { xS, yS, data, pad, W, H, color, canvas: cvs };

  function render(prog) {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const y = pad.t + iH * (i / 3);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + iW, y); ctx.stroke();
      const val = Math.round(max - (max - min) * (i / 3));
      ctx.fillStyle = 'rgba(255,255,255,.3)';
      ctx.font = '9px DM Mono,monospace'; ctx.textAlign = 'right';
      ctx.fillText(val + '°', pad.l - 6, y + 4);
    }

    const nPts  = Math.max(1, Math.ceil(prog * (data.length - 1)));
    const bgGrad = ctx.createLinearGradient(0, pad.t, 0, pad.t + iH);
    bgGrad.addColorStop(0, color + '20'); bgGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    for (let i = 0; i <= nPts; i++) {
      const x = xS(i), y = yS(data[i]);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.lineTo(xS(nPts), pad.t + iH); ctx.lineTo(xS(0), pad.t + iH);
    ctx.closePath(); ctx.fill();

    ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineJoin = 'round';
    for (let i = 0; i <= nPts; i++) {
      const x = xS(i), y = yS(data[i]);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();

    for (let i = 0; i <= nPts; i++) {
      ctx.beginPath(); ctx.arc(xS(i), yS(data[i]), 3.5, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      ctx.beginPath(); ctx.arc(xS(i), yS(data[i]), 1.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
    }

    data.forEach((_, i) => {
      ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.font = '9px DM Mono,monospace';
      ctx.textAlign = 'center'; ctx.fillText(MONTHS[i], xS(i), H - pad.b + 16);
    });
  }

  let prog = 0;
  function tick() {
    render(prog);
    if (prog < 1) { prog = Math.min(prog + 0.05, 1); chartInstance = requestAnimationFrame(tick); }
    else { chartInstance = null; render(1); }
  }
  tick();

  const wrap = document.getElementById('chart-wrap');
  if (!wrap) return;
  if (!wrap.contains(chartTT)) wrap.appendChild(chartTT);
  wrap.style.position = 'relative';

  cvs.addEventListener('mousemove', e => {
    const r  = cvs.getBoundingClientRect();
    const mx = e.clientX - r.left;
    let best = -1, bestDist = Infinity;
    data.forEach((_, i) => {
      const dist = Math.abs(mx - xS(i));
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    if (best < 0 || bestDist > iW / (data.length - 1) * 0.8) { chartTT.style.opacity = '0'; return; }
    const px  = xS(best), py = yS(data[best]);
    const val = data[best];
    chartTT.innerHTML = `
      <div style="font-size:.46rem;letter-spacing:.22em;color:${color};margin-bottom:3px;">${MONTHS[best]}</div>
      <div style="font-size:1rem;color:#fff;font-family:Archivo Black,sans-serif;line-height:1;">${val}°C</div>`;
    const wr = wrap.getBoundingClientRect();
    const cr = cvs.getBoundingClientRect();
    let tx = cr.left - wr.left + px + 12;
    let ty = cr.top  - wr.top  + py - 48;
    if (tx + 100 > wr.width - 8) tx = cr.left - wr.left + px - 112;
    chartTT.style.left    = tx + 'px';
    chartTT.style.top     = Math.max(4, ty) + 'px';
    chartTT.style.opacity = '1';
  }, { passive: true });

  cvs.addEventListener('mouseleave', () => { chartTT.style.opacity = '0'; }, { passive: true });
}

/* ================================================================
   DEBOUNCE PARA RESIZE
   ================================================================ */
let resizeTimer = null;

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    buildClimateChart(active);
    rszPtx();
    resizeTx();
    snapTo(BK.indexOf(active), true);
    /* Recalcular faixa após resize */
    buildStrip(B[active]);
  }, 250);
}, { passive: true });

/* ================================================================
   BOOT — inicialização pós-loading
   ================================================================ */
function boot() {
  mkPts();
  requestAnimationFrame(aPts);

  /* Inicia faixa de fatos */
  buildStrip(B[active]);

  buildCarousel();
  buildIntro(B[active]);
  buildThreats(B[active]);
  buildFauna(B[active]);
  initMap();
  initReveal();
  setTimeout(() => buildClimateChart(active), 800);

  /* Inicializa dropdown */
  updateDropdown(active);

  /* Entrada do Hero */
  const hb = document.querySelector('.hbot');
  hb.style.opacity   = '1';
  hb.style.transform = 'translateY(0)';
  document.querySelector('header').style.opacity = '1';

  setTimeout(() => {
    const strip = document.getElementById('sstrip');
    if (strip) strip.style.willChange = 'auto';
  }, 700);
}
