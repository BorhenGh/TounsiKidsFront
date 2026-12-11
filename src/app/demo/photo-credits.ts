/**
 * DEMO ONLY: the seeded products are toys shown with real photos from Wikimedia Commons,
 * hotlinked (nothing is copied into the repo). Their credits live here, keyed by imageUrl,
 * so the Product DTO keeps exactly the fields of the Spring entity.
 */
export interface PhotoCredit { author: string; license: string; page: string; }

const COMMONS = 'https://upload.wikimedia.org/wikipedia/commons/thumb';

export const DEMO_PHOTOS = {
  marionnettes: `${COMMONS}/a/a9/Tunisia-3030_-_Puppets_%287846583436%29.jpg/960px-Tunisia-3030_-_Puppets_%287846583436%29.jpg`,
  tambour: `${COMMONS}/b/b9/Kids_Drum_28122011.jpg/960px-Kids_Drum_28122011.jpg`,
  toupie: `${COMMONS}/4/47/Toupie_de_jeu%2C_Tunisie_2019_01.jpg/960px-Toupie_de_jeu%2C_Tunisie_2019_01.jpg`,
  voiture: `${COMMONS}/4/4f/Trade_Aid_Store_Gifts%2C_Metal_Car_Model.jpg/960px-Trade_Aid_Store_Gifts%2C_Metal_Car_Model.jpg`,
  cerfVolant: `${COMMONS}/9/9f/Pakistan_Kites_and_String.JPG/960px-Pakistan_Kites_and_String.JPG`,
  chateau: `${COMMONS}/6/65/Wooden_toy_castle.jpg/960px-Wooden_toy_castle.jpg`,
  mancala: `${COMMONS}/0/03/Mancala_Board.jpg/960px-Mancala_Board.jpg`,
  poupee: `${COMMONS}/6/65/Knitted_rag_doll.jpg/960px-Knitted_rag_doll.jpg`,
};

export const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  [DEMO_PHOTOS.marionnettes]: { author: 'Dennis G. Jarvis', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Tunisia-3030_-_Puppets_(7846583436).jpg' },
  [DEMO_PHOTOS.tambour]: { author: 'Thomas Kohler from Waren, Deutschland', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Kids_Drum_28122011.jpg' },
  [DEMO_PHOTOS.toupie]: { author: "Habib M'henni", license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Toupie_de_jeu,_Tunisie_2019_01.jpg' },
  [DEMO_PHOTOS.voiture]: { author: 'Ingolfson', license: 'Domaine public', page: 'https://commons.wikimedia.org/wiki/File:Trade_Aid_Store_Gifts,_Metal_Car_Model.jpg' },
  [DEMO_PHOTOS.cerfVolant]: { author: 'Paavans', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Pakistan_Kites_and_String.JPG' },
  [DEMO_PHOTOS.chateau]: { author: 'Lars A', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Wooden_toy_castle.jpg' },
  [DEMO_PHOTOS.mancala]: { author: 'TaurusEmerald', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Mancala_Board.jpg' },
  [DEMO_PHOTOS.poupee]: { author: 'Petey21', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Knitted_rag_doll.jpg' },
};
