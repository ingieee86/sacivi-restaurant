export type Dish = {
  id: string; name: string; category: string; price: number;
  description: string; ingredients: string; image: string; fallbacks?: string[]; tag?: string;
};

export const menu: Dish[] = [
  { id:"khinkali-classic", name:"Хинкали классические", category:"Хинкали", price:450, description:"Сочные мешочки теста с пряной мясной начинкой", ingredients:"Говядина, свинина, кинза, лук, чеснок, чёрный перец, пшеничная мука", image:"/dishes/khinkali.webp", tag:"Хит" },
  { id:"khinkali-cheese", name:"Хинкали с сыром", category:"Хинкали", price:480, description:"Нежная сырная начинка с грузинскими травами", ingredients:"Сулугуни, имеретинский сыр, зелень, пшеничная мука", image:"/dishes/khinkali-cheese.webp" },
  { id:"adjaruli", name:"Аджарский хачапури", category:"Выпечка", price:690, description:"Румяная лодочка с сыром, яйцом и сливочным маслом", ingredients:"Пшеничная мука, сулугуни, имеретинский сыр, яйцо, сливочное масло", image:"/dishes/khachapuri-adjarian.webp", tag:"Хит" },
  { id:"imeruli", name:"Хачапури по-имеретински", category:"Выпечка", price:650, description:"Мягкая лепёшка с большим количеством сыра", ingredients:"Пшеничная мука, мацони, сулугуни, имеретинский сыр", image:"/dishes/khachapuri-imeruli.webp" },
  { id:"chakhokhbili", name:"Чахохбили", category:"Горячее", price:750, description:"Курица, томлённая с томатами и ароматными травами", ingredients:"Курица, томаты, лук, чеснок, кинза, базилик, специи", image:"/dishes/chakhokhbili.webp" },
  { id:"chashushuli", name:"Чашушули", category:"Горячее", price:790, description:"Пряная говядина в густом томатном соусе", ingredients:"Говядина, томаты, сладкий перец, лук, чеснок, кинза, аджика", image:"/dishes/chashushuli.webp" },
  { id:"pkhali", name:"Пхали ассорти", category:"Закуски", price:490, description:"Три вида традиционной овощной закуски", ingredients:"Шпинат, свёкла, фасоль, грецкий орех, чеснок, гранат", image:"/dishes/pkhali.webp" },
  { id:"eggplant", name:"Баклажаны с орехами", category:"Закуски", price:520, description:"Рулетики с насыщенной ореховой начинкой", ingredients:"Баклажаны, грецкий орех, чеснок, кинза, специи", image:"/dishes/eggplant-walnut.webp" },
  { id:"churchkhela", name:"Чурчхела", category:"Десерты", price:250, description:"Орехи в густом виноградном соке", ingredients:"Грецкий орех, виноградный сок, пшеничная мука", image:"/dishes/churchkhela.webp" },
  { id:"medovik", name:"Медовик", category:"Десерты", price:390, description:"Медовые коржи и нежный сливочный крем", ingredients:"Мёд, пшеничная мука, яйца, сметана, сливки, сахар", image:"/dishes/medovik.webp" }
];
