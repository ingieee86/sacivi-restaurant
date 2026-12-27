export type Dish = {
  id: string; name: string; category: string; price: number;
  description: string; ingredients: string; image: string; tag?: string;
};

export const menu: Dish[] = [
  { id:"khinkali-classic", name:"Хинкали классические", category:"Хинкали", price:450, description:"Сочные мешочки теста с пряной мясной начинкой", ingredients:"Говядина, свинина, кинза, лук, чеснок, чёрный перец, пшеничная мука", image:"https://adjika.ge/wp-content/uploads/2021/06/imgonline-com-ua-Resize-CdrTcqpER2r1zdLJ.jpg", tag:"Хит" },
  { id:"khinkali-cheese", name:"Хинкали с сыром", category:"Хинкали", price:480, description:"Нежная сырная начинка с грузинскими травами", ingredients:"Сулугуни, имеретинский сыр, зелень, пшеничная мука", image:"https://img.postershop.me/18040/f5497c2a-8901-4ea7-a4e0-e4c2c9681086_image.jpeg" },
  { id:"adjaruli", name:"Аджарский хачапури", category:"Выпечка", price:690, description:"Румяная лодочка с сыром, яйцом и сливочным маслом", ingredients:"Пшеничная мука, сулугуни, имеретинский сыр, яйцо, сливочное масло", image:"https://hip2go.ru/api2/images/IikoProducts6/b136c665c9-1_1000x.jpg", tag:"Хит" },
  { id:"imeruli", name:"Хачапури по-имеретински", category:"Выпечка", price:650, description:"Мягкая лепёшка с большим количеством сыра", ingredients:"Пшеничная мука, мацони, сулугуни, имеретинский сыр", image:"https://i.meni.ge/DEMO/menu-photos/a7ntgnq5/large.webp" },
  { id:"chakhokhbili", name:"Чахохбили", category:"Горячее", price:750, description:"Курица, томлённая с томатами и ароматными травами", ingredients:"Курица, томаты, лук, чеснок, кинза, базилик, специи", image:"https://menu2go.ru/images/food/244/244_402_20210922160256_7483.jpg" },
  { id:"chashushuli", name:"Чашушули", category:"Горячее", price:790, description:"Пряная говядина в густом томатном соусе", ingredients:"Говядина, томаты, сладкий перец, лук, чеснок, кинза, аджика", image:"https://cdn.gutekueche.de/media/recipe/56500/chashushuli.jpg" },
  { id:"pkhali", name:"Пхали ассорти", category:"Закуски", price:490, description:"Три вида традиционной овощной закуски", ingredients:"Шпинат, свёкла, фасоль, грецкий орех, чеснок, гранат", image:"https://cdn-ru4.foodpicasso.com/assets/2024/11/21/2345da993335d317a25a07a0779d14c4---jpeg_1000x_103c0_convert.jpeg" },
  { id:"eggplant", name:"Баклажаны с орехами", category:"Закуски", price:520, description:"Рулетики с насыщенной ореховой начинкой", ingredients:"Баклажаны, грецкий орех, чеснок, кинза, специи", image:"https://tablestory.ge/storage/38/ec3dbed0-39d2-45f5-aba0-c889615b1202.png" },
  { id:"churchkhela", name:"Чурчхела", category:"Десерты", price:250, description:"Орехи в густом виноградном соке", ingredients:"Грецкий орех, виноградный сок, пшеничная мука", image:"https://georgianjournal.ge/media/images/georgianews/2017/November/Cuisine/church_800.jpg" },
  { id:"medovik", name:"Медовик", category:"Десерты", price:390, description:"Медовые коржи и нежный сливочный крем", ingredients:"Мёд, пшеничная мука, яйца, сметана, сливки, сахар", image:"https://wolt-menu-images-cdn.wolt.com/menu-images/601a49532621451689a6005d/df4bec86-679e-11eb-ba13-ea60313df026_____________.jpeg" }
];
