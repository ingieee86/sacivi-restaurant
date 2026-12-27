export type Dish = {
  id: string; name: string; category: string; price: number;
  description: string; ingredients: string; image: string; fallbacks?: string[]; tag?: string;
};

export const menu: Dish[] = [
  { id:"khinkali-classic", name:"Хинкали классические", category:"Хинкали", price:450, description:"Сочные мешочки теста с пряной мясной начинкой", ingredients:"Говядина, свинина, кинза, лук, чеснок, чёрный перец, пшеничная мука", image:"https://caswavala.b2c.ge/files/products/doxEm5BvT1kTdn82WzLTpXJBIcGrGx.jpg", tag:"Хит" },
  { id:"khinkali-cheese", name:"Хинкали с сыром", category:"Хинкали", price:480, description:"Нежная сырная начинка с грузинскими травами", ingredients:"Сулугуни, имеретинский сыр, зелень, пшеничная мука", image:"https://img.postershop.me/18040/f5497c2a-8901-4ea7-a4e0-e4c2c9681086_image.jpeg" },
  { id:"adjaruli", name:"Аджарский хачапури", category:"Выпечка", price:690, description:"Румяная лодочка с сыром, яйцом и сливочным маслом", ingredients:"Пшеничная мука, сулугуни, имеретинский сыр, яйцо, сливочное масло", image:"https://hip2go.ru/api2/images/IikoProducts11/5222ec89f8-1_1000x.jpg", tag:"Хит" },
  { id:"imeruli", name:"Хачапури по-имеретински", category:"Выпечка", price:650, description:"Мягкая лепёшка с большим количеством сыра", ingredients:"Пшеничная мука, мацони, сулугуни, имеретинский сыр", image:"https://i.meni.ge/DEMO/menu-photos/a7ntgnq5/large.webp", fallbacks:["https://hip2go.ru/api2/images/IikoProducts11/5222ec89f8-1_1000x.jpg"] },
  { id:"chakhokhbili", name:"Чахохбили", category:"Горячее", price:750, description:"Курица, томлённая с томатами и ароматными травами", ingredients:"Курица, томаты, лук, чеснок, кинза, базилик, специи", image:"https://smachnonews.24tv.ua/resources/photos/news/202212/2209929.jpg?h=675&v=1669976718000&w=1200" },
  { id:"chashushuli", name:"Чашушули", category:"Горячее", price:790, description:"Пряная говядина в густом томатном соусе", ingredients:"Говядина, томаты, сладкий перец, лук, чеснок, кинза, аджика", image:"https://gemrielia.ge/media/uploads/2024/11-12/chashushuli-1731393371.jpg" },
  { id:"pkhali", name:"Пхали ассорти", category:"Закуски", price:490, description:"Три вида традиционной овощной закуски", ingredients:"Шпинат, свёкла, фасоль, грецкий орех, чеснок, гранат", image:"https://vkusvill.ru/upload/resize/1448519/1448519_2400x1200x60_c_o.webp" },
  { id:"eggplant", name:"Баклажаны с орехами", category:"Закуски", price:520, description:"Рулетики с насыщенной ореховой начинкой", ingredients:"Баклажаны, грецкий орех, чеснок, кинза, специи", image:"https://tablestory.ge/storage/38/ec3dbed0-39d2-45f5-aba0-c889615b1202.png" },
  { id:"churchkhela", name:"Чурчхела", category:"Десерты", price:250, description:"Орехи в густом виноградном соке", ingredients:"Грецкий орех, виноградный сок, пшеничная мука", image:"https://georgianjournal.ge/media/images/georgianews/2017/November/Cuisine/church_800.jpg" },
  { id:"medovik", name:"Медовик", category:"Десерты", price:390, description:"Медовые коржи и нежный сливочный крем", ingredients:"Мёд, пшеничная мука, яйца, сметана, сливки, сахар", image:"https://wolt-menu-images-cdn.wolt.com/menu-images/601a49532621451689a6005d/df4bec86-679e-11eb-ba13-ea60313df026_____________.jpeg" }
];
