// Tabela estruturada das 16 categorias principais e respetivas subcategorias
export const CATEGORY_CATALOG = [
  {
    name: "Frutas e legumes",
    subcategories: [
      "Frutas",
      "Legumes",
      "Verduras e folhas",
      "Raízes e tubérculos",
      "Ervas aromáticas",
      "Frutos secos",
    ],
  },
  {
    name: "Talho e carnes",
    subcategories: [
      "Carne de vaca",
      "Carne de porco",
      "Frango e peru",
      "Borrego e cabrito",
      "Carne picada",
      "Enchidos e charcutaria",
    ],
  },
  {
    name: "Peixaria",
    subcategories: [
      "Peixe fresco",
      "Peixe congelado",
      "Marisco",
      "Bacalhau",
      "Conservas de peixe",
      "Preparados de peixe",
    ],
  },
  {
    name: "Lacticínios e ovos",
    subcategories: [
      "Leite",
      "Iogurtes",
      "Queijos",
      "Manteiga e margarina",
      "Natas",
      "Ovos",
      "Sobremesas lácteas",
    ],
  },
  {
    name: "Padaria e pastelaria",
    subcategories: [
      "Pão",
      "Pão de forma",
      "Croissants e bolos",
      "Pastelaria",
      "Bolachas",
      "Biscoitos",
      "Massas frescas",
    ],
  },
  {
    name: "Mercearia e despensa",
    subcategories: [
      "Arroz",
      "Massas",
      "Farinha",
      "Açúcar",
      "Sal",
      "Cereais",
      "Leguminosas",
      "Conservas",
      "Molhos",
      "Óleos e azeites",
      "Temperos e especiarias",
      "Produtos para sobremesas",
    ],
  },
  {
    name: "Congelados",
    subcategories: [
      "Legumes congelados",
      "Frutas congeladas",
      "Pizzas",
      "Refeições prontas",
      "Batatas congeladas",
      "Peixe e carne congelados",
      "Gelados",
    ],
  },
  {
    name: "Bebidas",
    subcategories: [
      "Água",
      "Sumos",
      "Refrigerantes",
      "Chás",
      "Cafés",
      "Bebidas vegetais",
      "Bebidas energéticas",
      "Bebidas alcoólicas",
    ],
  },
  {
    name: "Limpeza doméstica",
    subcategories: [
      "Detergente da roupa",
      "Detergente da loiça",
      "Limpeza de chão",
      "Limpeza de cozinha",
      "Limpeza de casa de banho",
      "Desinfetantes",
      "Lixívia",
      "Limpa-vidros",
      "Ambientadores",
      "Esponjas e esfregões",
      "Sacos do lixo",
      "Panos e acessórios",
    ],
  },
  {
    name: "Higiene pessoal",
    subcategories: [
      "Champôs",
      "Condicionadores",
      "Gel de banho",
      "Sabonetes",
      "Pasta de dentes",
      "Escovas de dentes",
      "Desodorizantes",
      "Cremes e loções",
      "Produtos de barbear",
      "Higiene íntima",
      "Papel higiénico",
    ],
  },
  {
    name: "Bebé e criança",
    subcategories: [
      "Fraldas",
      "Toalhitas",
      "Leites infantis",
      "Papas",
      "Alimentação infantil",
      "Produtos de banho",
      "Cremes de bebé",
      "Acessórios infantis",
    ],
  },
  {
    name: "Animais de estimação",
    subcategories: [
      "Ração para cães",
      "Ração para gatos",
      "Comida húmida",
      "Areia para gatos",
      "Snacks e biscoitos",
      "Higiene animal",
      "Acessórios",
    ],
  },
  {
    name: "Snacks e doces",
    subcategories: [
      "Chocolates",
      "Rebuçados",
      "Pastilhas",
      "Batatas fritas",
      "Aperitivos",
      "Pipocas",
      "Frutos secos",
      "Barras de cereais",
    ],
  },
  {
    name: "Casa e utilidades",
    subcategories: [
      "Papel de cozinha",
      "Guardanapos",
      "Papel de alumínio",
      "Película aderente",
      "Utensílios de cozinha",
      "Pilhas",
      "Lâmpadas",
      "Organização e arrumação",
      "Descartáveis",
    ],
  },
  {
    name: "Saúde e primeiros socorros",
    subcategories: [
      "Pensos rápidos",
      "Ligaduras",
      "Desinfetantes",
      "Termómetros",
      "Produtos de primeiros socorros",
      "Produtos de cuidados pessoais",
    ],
  },
  {
    name: "Jardim, bricolage e exterior",
    subcategories: [
      "Plantas",
      "Terra e fertilizantes",
      "Sementes",
      "Acessórios de jardim",
      "Produtos para churrasco",
      "Carvão",
      "Isqueiros",
    ],
  },
];

export const MARKET_CATEGORIES = CATEGORY_CATALOG.map((entry) => entry.name);

export function getSubcategoriesByCategory(categoryName) {
  const found = CATEGORY_CATALOG.find((entry) => entry.name === categoryName);
  return found ? found.subcategories : ["Outros"];
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// Regras de correspondência para sugerir categoria e subcategoria a partir do nome do produto
const CLASSIFICATION_RULES = [
  {
    category: "Lacticínios e ovos",
    subcategory: "Leite",
    terms: ["leite", "meio-gordo", "magro", "mimosa", "uht"],
  },
  {
    category: "Lacticínios e ovos",
    subcategory: "Iogurtes",
    terms: ["iogurte", "kefir", "skyr"],
  },
  {
    category: "Lacticínios e ovos",
    subcategory: "Queijos",
    terms: ["queijo", "requeijao", "mozzarella", "parmesao", "feta"],
  },
  {
    category: "Lacticínios e ovos",
    subcategory: "Manteiga e margarina",
    terms: ["manteiga", "margarina", "becel"],
  },
  {
    category: "Lacticínios e ovos",
    subcategory: "Natas",
    terms: ["nata", "natas"],
  },
  {
    category: "Lacticínios e ovos",
    subcategory: "Ovos",
    terms: ["ovo", "ovos"],
  },
  {
    category: "Lacticínios e ovos",
    subcategory: "Sobremesas lácteas",
    terms: ["pudim", "leite creme", "mousse"],
  },

  {
    category: "Talho e carnes",
    subcategory: "Frango e peru",
    terms: ["frango", "peru", "asa de frango", "peito de frango"],
  },
  {
    category: "Talho e carnes",
    subcategory: "Carne de vaca",
    terms: ["vaca", "bife", "alcatra", "novilho"],
  },
  {
    category: "Talho e carnes",
    subcategory: "Carne de porco",
    terms: ["porco", "lombo", "costeleta", "entremeada"],
  },
  {
    category: "Talho e carnes",
    subcategory: "Borrego e cabrito",
    terms: ["borrego", "cabrito", "cordeiro"],
  },
  {
    category: "Talho e carnes",
    subcategory: "Carne picada",
    terms: ["picada", "carne moida"],
  },
  {
    category: "Talho e carnes",
    subcategory: "Enchidos e charcutaria",
    terms: [
      "chourico",
      "chouriço",
      "fiambre",
      "presunto",
      "bacon",
      "morcela",
      "alheira",
      "salsicha",
    ],
  },

  { category: "Peixaria", subcategory: "Bacalhau", terms: ["bacalhau"] },
  {
    category: "Peixaria",
    subcategory: "Marisco",
    terms: [
      "camarao",
      "camarão",
      "ameijoa",
      "amêijoa",
      "polvo",
      "lula",
      "mexilhao",
    ],
  },
  {
    category: "Peixaria",
    subcategory: "Conservas de peixe",
    terms: ["atum em lata", "sardinha em lata", "conserva de peixe"],
  },
  {
    category: "Peixaria",
    subcategory: "Peixe congelado",
    terms: ["douradinho", "pescada congelada", "peixe congelado"],
  },
  {
    category: "Peixaria",
    subcategory: "Peixe fresco",
    terms: [
      "salmao",
      "salmão",
      "dourada",
      "robalo",
      "pescada",
      "sardinha",
      "peixe",
    ],
  },

  {
    category: "Frutas e legumes",
    subcategory: "Frutas",
    terms: [
      "maca",
      "maçã",
      "banana",
      "laranja",
      "pera",
      "pêra",
      "morango",
      "uva",
      "abacate",
      "limao",
      "limão",
      "ananás",
      "abacaxi",
    ],
  },
  {
    category: "Frutas e legumes",
    subcategory: "Verduras e folhas",
    terms: [
      "alface",
      "espinafre",
      "couve",
      "rucula",
      "rúcula",
      "agriao",
      "agrião",
    ],
  },
  {
    category: "Frutas e legumes",
    subcategory: "Raízes e tubérculos",
    terms: ["batata", "cenoura", "cebola", "alho", "beterraba", "gengibre"],
  },
  {
    category: "Frutas e legumes",
    subcategory: "Ervas aromáticas",
    terms: [
      "coentro",
      "salsa",
      "manjericao",
      "manjericão",
      "hortela",
      "hortelã",
      "alecrim",
      "oregao",
      "orégão",
    ],
  },
  {
    category: "Frutas e legumes",
    subcategory: "Legumes",
    terms: [
      "tomate",
      "pepino",
      "courgette",
      "beringela",
      "pimento",
      "broculo",
      "bróculo",
      "legume",
      "legumes",
    ],
  },

  {
    category: "Padaria e pastelaria",
    subcategory: "Pão de forma",
    terms: ["pao de forma", "pão de forma", "forma"],
  },
  {
    category: "Padaria e pastelaria",
    subcategory: "Croissants e bolos",
    terms: ["croissant", "bolo", "brioche"],
  },
  {
    category: "Padaria e pastelaria",
    subcategory: "Pastelaria",
    terms: ["pastel de nata", "pastelaria", "queijada", "bola de berlim"],
  },
  {
    category: "Padaria e pastelaria",
    subcategory: "Bolachas",
    terms: ["bolacha", "bolachas", "maria", "oreo"],
  },
  {
    category: "Padaria e pastelaria",
    subcategory: "Biscoitos",
    terms: ["biscoito", "biscoitos"],
  },
  {
    category: "Padaria e pastelaria",
    subcategory: "Massas frescas",
    terms: ["massa fresca", "ravioli", "gnocchi"],
  },
  {
    category: "Padaria e pastelaria",
    subcategory: "Pão",
    terms: ["pao", "pão", "carcaça", "carcaça", "baguete", "broa"],
  },

  {
    category: "Mercearia e despensa",
    subcategory: "Arroz",
    terms: ["arroz", "carolino", "basmati"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Massas",
    terms: ["massa", "espaguete", "macarrao", "macarrão", "fusilli", "penne"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Farinha",
    terms: ["farinha", "fermento"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Açúcar",
    terms: ["acucar", "açúcar", "adocante", "adoçante"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Sal",
    terms: ["sal marinho", "sal fino", "sal grosso", "sal"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Cereais",
    terms: ["aveia", "muesli", "granola", "cereal", "cereais", "flocos"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Leguminosas",
    terms: ["feijao", "feijão", "grao", "grão", "lentilha"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Conservas",
    terms: ["atum", "milho doce", "polpa de tomate", "conserva"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Molhos",
    terms: ["ketchup", "maionese", "mostarda", "molho"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Óleos e azeites",
    terms: ["azeite", "oleo", "óleo"],
  },
  {
    category: "Mercearia e despensa",
    subcategory: "Temperos e especiarias",
    terms: ["pimenta", "canela", "cominhos", "caril", "tempero", "especiaria"],
  },

  {
    category: "Congelados",
    subcategory: "Batatas congeladas",
    terms: ["batata frita congelada", "batatas congeladas"],
  },
  { category: "Congelados", subcategory: "Pizzas", terms: ["pizza"] },
  {
    category: "Congelados",
    subcategory: "Gelados",
    terms: ["gelado", "gelados", "sorvete"],
  },
  {
    category: "Congelados",
    subcategory: "Refeições prontas",
    terms: ["lasanha", "refeicao pronta", "refeição pronta"],
  },
  {
    category: "Congelados",
    subcategory: "Legumes congelados",
    terms: ["ervilha", "legumes congelados"],
  },
  {
    category: "Congelados",
    subcategory: "Frutas congeladas",
    terms: ["frutos vermelhos congelados", "frutas congeladas"],
  },
  {
    category: "Congelados",
    subcategory: "Peixe e carne congelados",
    terms: ["congelado", "congelados"],
  },

  { category: "Bebidas", subcategory: "Água", terms: ["agua", "água"] },
  {
    category: "Bebidas",
    subcategory: "Sumos",
    terms: ["sumo", "sumos", "nectar", "néctar"],
  },
  {
    category: "Bebidas",
    subcategory: "Refrigerantes",
    terms: [
      "refrigerante",
      "cola",
      "guaraná",
      "guarana",
      "ice tea",
      "iced tea",
    ],
  },
  {
    category: "Bebidas",
    subcategory: "Chás",
    terms: ["cha", "chá", "infusao", "infusão"],
  },
  {
    category: "Bebidas",
    subcategory: "Cafés",
    terms: ["cafe", "café", "capsula", "cápsula", "descafeinado"],
  },
  {
    category: "Bebidas",
    subcategory: "Bebidas vegetais",
    terms: [
      "bebida de aveia",
      "bebida de soja",
      "bebida de amendoa",
      "bebida vegetal",
    ],
  },
  {
    category: "Bebidas",
    subcategory: "Bebidas energéticas",
    terms: ["energetica", "energética", "red bull", "monster"],
  },
  {
    category: "Bebidas",
    subcategory: "Bebidas alcoólicas",
    terms: ["vinho", "cerveja", "gin", "whisky", "licor"],
  },

  {
    category: "Limpeza doméstica",
    subcategory: "Detergente da roupa",
    terms: ["detergente da roupa", "detergente roupa", "amaciador"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Detergente da loiça",
    terms: [
      "detergente da loica",
      "detergente da loiça",
      "lava-loica",
      "lava-loiça",
      "maquina da loica",
    ],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Lixívia",
    terms: ["lixivia", "lixívia", "agua sanitaria"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Desinfetantes",
    terms: ["desinfetante", "desinfetantes"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Limpa-vidros",
    terms: ["limpa-vidros", "limpa vidros", "vidros"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Ambientadores",
    terms: ["ambientador", "ambientadores", "difusor"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Esponjas e esfregões",
    terms: ["esponja", "esfregao", "esfregão"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Sacos do lixo",
    terms: ["saco do lixo", "sacos do lixo", "saco de lixo"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Panos e acessórios",
    terms: ["pano", "panos", "mopa", "vassoura"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Limpeza de chão",
    terms: ["chao", "chão", "soalho"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Limpeza de cozinha",
    terms: ["desengordurante", "forno"],
  },
  {
    category: "Limpeza doméstica",
    subcategory: "Limpeza de casa de banho",
    terms: ["casa de banho", "sanita", "calcario", "calcário"],
  },

  {
    category: "Higiene pessoal",
    subcategory: "Champôs",
    terms: ["shampoo", "champo", "champô"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Condicionadores",
    terms: ["condicionador", "amaciador de cabelo"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Gel de banho",
    terms: ["gel de banho", "banho"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Sabonetes",
    terms: ["sabonete", "sabonetes"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Pasta de dentes",
    terms: ["pasta de dentes", "dentifrico", "dentífrico"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Escovas de dentes",
    terms: ["escova de dentes", "escova dentes"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Desodorizantes",
    terms: ["desodorizante", "desodorizantes", "antitranspirante"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Cremes e loções",
    terms: ["creme corporal", "locao", "loção", "hidratante", "protetor solar"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Produtos de barbear",
    terms: ["barbear", "lamina", "lâmina", "espuma de barbear"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Higiene íntima",
    terms: ["pensos higienicos", "pensos higiénicos", "intimo", "íntimo"],
  },
  {
    category: "Higiene pessoal",
    subcategory: "Papel higiénico",
    terms: ["papel higienico", "papel higiénico", "papel higienico"],
  },

  {
    category: "Bebé e criança",
    subcategory: "Fraldas",
    terms: ["fralda", "fraldas"],
  },
  {
    category: "Bebé e criança",
    subcategory: "Toalhitas",
    terms: ["toalhita", "toalhitas"],
  },
  {
    category: "Bebé e criança",
    subcategory: "Leites infantis",
    terms: ["leite infantil", "formula infantil", "fórmula infantil"],
  },
  {
    category: "Bebé e criança",
    subcategory: "Papas",
    terms: ["papa", "papas"],
  },
  {
    category: "Bebé e criança",
    subcategory: "Cremes de bebé",
    terms: ["creme de bebe", "creme de bebé", "assaduras"],
  },
  {
    category: "Bebé e criança",
    subcategory: "Alimentação infantil",
    terms: ["boiao", "boião", "bebe", "bebé", "crianca", "criança"],
  },

  {
    category: "Animais de estimação",
    subcategory: "Ração para cães",
    terms: ["racao caes", "ração cães", "cao", "cão"],
  },
  {
    category: "Animais de estimação",
    subcategory: "Ração para gatos",
    terms: ["racao gatos", "ração gatos"],
  },
  {
    category: "Animais de estimação",
    subcategory: "Areia para gatos",
    terms: ["areia para gatos", "areia gato"],
  },
  {
    category: "Animais de estimação",
    subcategory: "Comida húmida",
    terms: ["lata gato", "lata cao", "comida humida", "comida húmida"],
  },
  {
    category: "Animais de estimação",
    subcategory: "Snacks e biscoitos",
    terms: ["snack animal", "biscoito cao", "biscoito gato"],
  },
  {
    category: "Animais de estimação",
    subcategory: "Higiene animal",
    terms: ["champo cao", "champô cão", "higiene animal"],
  },

  {
    category: "Snacks e doces",
    subcategory: "Chocolates",
    terms: ["chocolate", "chocolates", "cacau"],
  },
  {
    category: "Snacks e doces",
    subcategory: "Rebuçados",
    terms: ["rebucado", "rebuçados", "goma", "gomas"],
  },
  {
    category: "Snacks e doces",
    subcategory: "Pastilhas",
    terms: ["pastilha", "pastilhas"],
  },
  {
    category: "Snacks e doces",
    subcategory: "Batatas fritas",
    terms: ["batatas fritas", "batata frita"],
  },
  {
    category: "Snacks e doces",
    subcategory: "Pipocas",
    terms: ["pipoca", "pipocas"],
  },
  {
    category: "Snacks e doces",
    subcategory: "Barras de cereais",
    terms: ["barra de cereais", "barra proteica", "barra energética"],
  },
  {
    category: "Snacks e doces",
    subcategory: "Aperitivos",
    terms: ["aperitivo", "aperitivos", "nachos"],
  },
  {
    category: "Snacks e doces",
    subcategory: "Frutos secos",
    terms: [
      "amendoim",
      "caju",
      "amendoa",
      "amêndoa",
      "noz",
      "nozes",
      "avela",
      "avelã",
    ],
  },

  {
    category: "Casa e utilidades",
    subcategory: "Papel de cozinha",
    terms: ["papel de cozinha", "rolo de cozinha"],
  },
  {
    category: "Casa e utilidades",
    subcategory: "Guardanapos",
    terms: ["guardanapo", "guardanapos"],
  },
  {
    category: "Casa e utilidades",
    subcategory: "Papel de alumínio",
    terms: ["papel de aluminio", "papel de alumínio", "aluminio", "alumínio"],
  },
  {
    category: "Casa e utilidades",
    subcategory: "Película aderente",
    terms: ["pelicula aderente", "película aderente"],
  },
  {
    category: "Casa e utilidades",
    subcategory: "Pilhas",
    terms: ["pilha", "pilhas"],
  },
  {
    category: "Casa e utilidades",
    subcategory: "Lâmpadas",
    terms: ["lampada", "lâmpada", "led"],
  },
  {
    category: "Casa e utilidades",
    subcategory: "Descartáveis",
    terms: ["copo descartavel", "prato descartavel", "palhinha"],
  },
  {
    category: "Casa e utilidades",
    subcategory: "Organização e arrumação",
    terms: ["caixa organizadora", "cabide", "organizador"],
  },
  {
    category: "Casa e utilidades",
    subcategory: "Utensílios de cozinha",
    terms: [
      "tacho",
      "panela",
      "frigideira",
      "colher",
      "faca",
      "utensilio",
      "utensílio",
    ],
  },

  {
    category: "Saúde e primeiros socorros",
    subcategory: "Pensos rápidos",
    terms: ["penso rapido", "penso rápido", "pensos"],
  },
  {
    category: "Saúde e primeiros socorros",
    subcategory: "Ligaduras",
    terms: ["ligadura", "ligaduras", "gaze"],
  },
  {
    category: "Saúde e primeiros socorros",
    subcategory: "Termómetros",
    terms: ["termometro", "termómetro"],
  },
  {
    category: "Saúde e primeiros socorros",
    subcategory: "Produtos de primeiros socorros",
    terms: [
      "soro fisiologico",
      "soro fisiológico",
      "alcool",
      "álcool",
      "betadine",
      "primeiros socorros",
    ],
  },

  {
    category: "Jardim, bricolage e exterior",
    subcategory: "Plantas",
    terms: ["planta", "plantas", "vaso", "flor", "flores"],
  },
  {
    category: "Jardim, bricolage e exterior",
    subcategory: "Terra e fertilizantes",
    terms: ["terra", "substrato", "fertilizante", "adubo"],
  },
  {
    category: "Jardim, bricolage e exterior",
    subcategory: "Sementes",
    terms: ["semente", "sementes"],
  },
  {
    category: "Jardim, bricolage e exterior",
    subcategory: "Carvão",
    terms: ["carvao", "carvão", "acendalhas"],
  },
  {
    category: "Jardim, bricolage e exterior",
    subcategory: "Isqueiros",
    terms: ["isqueiro", "isqueiros", "fosforos", "fósforos"],
  },
  {
    category: "Jardim, bricolage e exterior",
    subcategory: "Produtos para churrasco",
    terms: ["churrasco", "grelhador"],
  },
  {
    category: "Jardim, bricolage e exterior",
    subcategory: "Acessórios de jardim",
    terms: ["mangueira", "jardim", "regador"],
  },
];

// Sugere categoria e subcategoria automaticamente a partir do nome do produto
export function suggestCategoryAndSubcategory(name) {
  const normalized = normalizeText(name);

  if (normalized) {
    for (const rule of CLASSIFICATION_RULES) {
      const matched = rule.terms.some((term) =>
        normalized.includes(normalizeText(term)),
      );
      if (matched) {
        return {
          category: rule.category,
          subcategory: rule.subcategory,
          matched: true,
        };
      }
    }

    // Tenta casar diretamente com nomes de categorias ou subcategorias do catálogo
    for (const entry of CATEGORY_CATALOG) {
      for (const sub of entry.subcategories) {
        if (normalized.includes(normalizeText(sub))) {
          return {
            category: entry.name,
            subcategory: sub,
            matched: true,
          };
        }
      }
      if (normalized.includes(normalizeText(entry.name))) {
        return {
          category: entry.name,
          subcategory: entry.subcategories[0],
          matched: true,
        };
      }
    }
  }

  return {
    category: "Mercearia e despensa",
    subcategory: "Conservas",
    matched: false,
  };
}

export function inferCategory(name) {
  return suggestCategoryAndSubcategory(name).category;
}

export function inferSubcategory(name, category) {
  const suggestion = suggestCategoryAndSubcategory(name);
  if (suggestion.matched && (!category || suggestion.category === category)) {
    return suggestion.subcategory;
  }
  const subs = getSubcategoriesByCategory(category || suggestion.category);
  return subs[0] || "Outros";
}
