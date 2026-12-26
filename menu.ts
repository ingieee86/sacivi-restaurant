export type Dish = {
  id: string; name: string; category: string; price: number;
  description: string; ingredients: string; image: string; tag?: string;
};

export const menu: Dish[] = [
  { id:"khinkali-classic", name:"Хинкали классические", category:"Хинкали", price:450, description:"Сочные мешочки теста с пряной мясной начинкой", ingredients:"Говядина, свинина, кинза, лук, чеснок, чёрный перец, пшеничная мука", image:"https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=900", tag:"Хит" },
  { id:"khinkali-cheese", name:"Хинкали с сыром", category:"Хинкали", price:480, description:"Нежная сырная начинка с грузинскими травами", ingredients:"Сулугуни, имеретинский сыр, зелень, пшеничная мука", image:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900" },
  { id:"adjaruli", name:"Аджарский хачапури", category:"Выпечка", price:690, description:"Румяная лодочка с сыром, яйцом и сливочным маслом", ingredients:"Пшеничная мука, сулугуни, имеретинский сыр, яйцо, сливочное масло", image:"https://images.unsplash.com/photo-1574484284002-952d92456975?w=900", tag:"Хит" },
  { id:"imeruli", name:"Хачапури по-имеретински", category:"Выпечка", price:650, description:"Мягкая лепёшка с большим количеством сыра", ingredients:"Пшеничная мука, мацони, сулугуни, имеретинский сыр", image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900" },
  { id:"chakhokhbili", name:"Чахохбили", category:"Горячее", price:750, description:"Курица, томлённая с томатами и ароматными травами", ingredients:"Курица, томаты, лук, чеснок, кинза, базилик, специи", image:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=900" },
  { id:"chashushuli", name:"Чашушули", category:"Горячее", price:790, description:"Пряная говядина в густом томатном соусе", ingredients:"Говядина, томаты, сладкий перец, лук, чеснок, кинза, аджика", image:"https://images.unsplash.com/photo-1547592180-85f173990554?w=900" },
  { id:"pkhali", name:"Пхали ассорти", category:"Закуски", price:490, description:"Три вида традиционной овощной закуски", ingredients:"Шпинат, свёкла, фасоль, грецкий орех, чеснок, гранат", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900" },
  { id:"eggplant", name:"Баклажаны с орехами", category:"Закуски", price:520, description:"Рулетики с насыщенной ореховой начинкой", ingredients:"Баклажаны, грецкий орех, чеснок, кинза, специи", image:"https://images.unsplash.com/photo-1547592180-85f173990554?w=900" },
  { id:"churchkhela", name:"Чурчхела", category:"Десерты", price:250, description:"Орехи в густом виноградном соке", ingredients:"Грецкий орех, виноградный сок, пшеничная мука", image:"https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?w=900" },
  { id:"medovik", name:"Медовик", category:"Десерты", price:390, description:"Медовые коржи и нежный сливочный крем", ingredients:"Мёд, пшеничная мука, яйца, сметана, сливки, сахар", image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900" }
];
