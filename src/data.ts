import { MenuItem, Participant, ChatMessage } from './types';

export const LOGO_URL = "https://lh3.googleusercontent.com/aida/ADBb0uiIIYyfSGjpymxfXXS5V_MDMDAShUmRE4gyF2ClrpmN7eO8hPlTwDGDQZSOfs7FkhhKj6JAIQ6Ucmoti8pNebzc34WeflYS0HPB9xI0EupaWreGRVMCXFy5aqJ3F_5tZ5pgBMhBmQJOcWncqdpiaZtkt1P-4Zpv_MBoMpMvgzw7JHu5ssu6uOmd0VMYpQYli2h9F9HuVukG3xdL9kE5frAoNzwWOje1Y5edVla_NEV9X2WNTHiUIHK7MTzAyQ-f-YbjKc2vKrknsAE";
export const PROMO_BANNER_DECORATION_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuBi9KMCFobdtP4Ilp8artlCyjS2bES4JJPYzsPVvF3zW38tqebZIQ9CyCtxMtRGuzCjjnJYGiAvK4o17oZuOmJn_PoiyoDEvRexOD5yjbxGnkE-1bnadlovRCIauph5qUJTgMafAhrjaBLZeARNKLcFCvkzrdqcNbr_iibuP4bn68KLe04aL1aceN1dtMIMHT95OWeXfv7yQUav2lxdlui_dDebIWIY4jLYkAkvywPU5wAke3GUi5a_jrKyd8Wr2QqTTFuWP-AbRThS";
export const MAP_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuDOsgS8Ha1QitqO76nyQdg36n7bh_fxNGd4y0VZ6Dqddh1A-IYPa_Du4k-V60V5-Xw6u2Vty8u2JGF839bOHQNMdXHcFOMhUwfKsB6AYm2lsSQZzkq_J_JNkVAyq-DHkJm6bam5JR9CnM4M0i4kJEKViwEuvwwXBhlXj8QB_XGZSodBJRZnzaVn-s2Xq1miTSywuvd_l3oAu4DQDV2RXNB40h9IcA2Z4L9lQF5pq1ZGBzYU1e7FeURxdh9LMS3WuVprbTLFSbdvt_cC";
export const RIDER_AVATAR_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuBbhf-6KuCV-jVTn6oJQAE6VcHnbVK62OIFUNsIs_7-6RG0oufwMvSCA4bT51oQGMQtTlfzeHG7031AwFiBd0HBV1zAFVlyvam55pHMtwRzl8l1hZOy91NzMwMQxEBuHajH6ne-JJyveXqqxSkXNfr6y5Ks9D-l2eDW5RYXjTNBYqKSVESPExHa9LqumcpkLwECgQ3oaiHKFBugNU1i4xTM5R3a3BU8n2cdCzgCextzInoY31xVgd5jV_v4-tKdUFqh10ZWYtSPCqLN";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'americano',
    name: 'Americano',
    price: 250,
    description: 'Regular (112ml), Heavy (213 ml)',
    category: 'Most Popular',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxSaqzQOKa_33en9Qiq4vIXt4cNZrF0GSMplBqzFS-WS9U6wuX5GR8QI9EHczAcIJGzeG9JaeVr8PSJz49ilXWu3S3PCo4wEj2KmLYkDS4DwvFvaXjlgGyLag--3my20C8Ixnv_nrr_SRvba2FD04c9Xwsup8zffpp0naRbxxpRG61P230B5RZVMc-0LmHVXlESHPb7PjMOdkWsSx2Z1-iiVGu4U2LHGCw0nf0rzVyz2rr55VEKT9SkBrbi6CPoQJMzJXc5lf6bszy',
  },
  {
    id: 'iced_americano',
    name: 'Iced Americano',
    price: 280,
    description: 'Perfectly brewed cold espresso over crisp ice blocks',
    category: 'Most Popular',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8AFpTzeULxItx_6HTI0i79PqPU5Ugasvowpjf7hoX957u3-gW8ETI13zBa_N17G1DyrndcZFa0ezopHiapwlLLYEkEjmF7Dbb_tcIcexHW-MIOkcVg4bJXN21PCeqEehaK2IxIXTQHMZEJEpCCsNFkz2d9TWXEWEF8C7AcwEXza_-lnrDVAQsuvECdB9Umn104FE7RsVix6pHJso8komNRnzt7LJcreYK5BhzhRImhLPWMZLtFAiNhlxQcb218Zc2uBTvBpV3tEsH',
  },
  {
    id: 'caramel_latte',
    name: 'Caramel Latte',
    price: 370,
    description: 'Espresso with steamed milk and delicious salted caramel drizzle',
    category: 'Hot & Iced Drinks',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlt8ZwG2aloOjgUc9S6DrtTH4y1UkxzBVsnFN165T18wFrx1vAjuDtIEurJiT2Xzx5DPri3zxXa1hcJIrem-FDItAAReQL9u4s7hXF-6ra6u8HTpKRmJAATvZTH80ml52G0uIjoloq7Kcx1veJHeO8DKNRMndvGkuRDsdc_E8R0yB_giL2OJF_uX91yURKz9-h3oK4dc4htDceiwThIRAih3biLRmv-Pl2pLUUZWYs7eA2nmapztFsc11iMo39fO_UasA22RPPxwWV',
  },
  {
    id: 'almond_croissant',
    name: 'House Almond Croissant',
    price: 620,
    description: 'Freshly baked flaky butter croissant stuffed with rich frangipane',
    category: 'Hot & Iced Drinks',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWaowMTaYhZtOoW-YhUL2ftsy-3bDVIsSne97uQec5x-3vhrQB2CZZzLUZGxI_iQLCl7_5dKbUIW-I3wiiN0v0ghB1xcpcn7lGrDPiEvYW0a6vB5tSqWICNxPNbuc_DMCySj8ccKOtk5GkGT5In5PTBReqEOcKwlJBB3mTEBZajdgjakn_wEubOLjmgCbMYpSTaBWwQoHPMZPlwOtTKU23f7iTpWTOKSVjw_cepImxJagL6aBaTWb8Bz8ePjVW9TE3stVGdmkbB0BA',
  },
];

export const HOST_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuCvFjc7NW9EqxuESKDnPjxBNruvZ9rpi1NI0c0YmCo7L2VGFGNM8aHt1c4poD2ns23fPxEnO-qythPKtHCCl02yJiZIdbkMfYbLU9LjepU2u5Cvae_y4socoxHDrGibl5dCS2_uS_dBzb6kTLv_keqKu_wz6x5Ze8yzqLJ2MrwOAbmTxtHpY6Sfps-zbV9txlotIE8ZWaxc6jhgMMVSBj1R7cr2IbA5jmgbI3CEoHoWAiH-6uRKltIUmsvY4WU7Z_IwPquVUvLzPF-5";

export const PARTICIPANTS_AVATARS = {
  ishmam: HOST_AVATAR,
  ishmi: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIJm6iBrixL5YwIhPuE6dm5CNV5ZzLChLUj4ExHCe-1c9qRAZVO9wqefSznePGngo6hCuixqhFnjL7meL0oRgWmHGXPsYBKaeStm2SFU6zB_rwIZZ2YA-csyBOXlSMJX2hNpJI-BTvbqcEMNe0TyJDgEnRM5fqhYt8mIP6nQce740I0fpmPFsALnh8LNdMnXx5ErKnJawx72p0Sp5W02o9r0bL-FoYDClbuyPZ02WjmTPs_wBH0CFz9yHSrFm7kXQdAGJvP2QhfKYV",
  bobby: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiXJeyqtE7DXyTmeIk3-urLPiFpGIolH_2mLD17lc4m0aMtxEtuuncpuYHNnDg7o9hg4cneHEZTlkSor6HqOClmK-V-xFVUTSSp368vezjTJ4px0tu3El3H-QXOwhuLfq3YfUfpIAhyQ9-RiYUUFt9Zgnimqg13MpKD3go_irBvhRxGEju9PEh1CamPg-GZJKFup7S0UJM0JffheTSaSjYVsSjqyhzJKm1d765qeJ4P6Y9NfCdYME6JgkaME7rkMcsuJ3gmTw5QUoP",
  claire: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkvMAKwFCavW4yyMEnsCtPbcOivyjwvytSbo3VutxGeJ2HQL36cOBUW_vqW02V4Xz4PVpZSAXYorv1OatWwZtrxX4VVLN5goKpbhYWoMqDwQxhYhihxw05M0Vbi0TNCjT6eyPmqpmOVhvKxWvAoPYpKktFuHo9eacF5GUiu0AFZdLKqBSboi588G5Jp_81ey4DM-CfCjyej19zvEoqwWXhV4tCcPP0c4QK3tQvm2BWFxfK1AECu0bJFheWu0qLWY2BL0bo9v7XLf_k",
  diana: "https://lh3.googleusercontent.com/aida-public/AB6AXuDToSdhNjgNhL8-IPF42ALoLa4-1xH8S4UMlqARyqTPzomIe20zSFHNJy9hcGNmPqPf9XU6MuXyZJy5oW6yg0RP2vfDOhfImrPkHRkD_V_NWKoZuLUHQ0OwHopXVls5N7n-e4sZ6plFGdUv87wIMvK-1i-Iwn-IaDe-RFonX7pM4-6e6ARd3tu_Ctdd8E5vBrnR1OycQse7NUYFGTjIrCZ2uD8B8ciG1ApQXx-p6RQLJJxWtXJ_sF3p1q62pKAhfrhDLehQj_TY3VLs"
};

export const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: 'ishmam',
    name: 'Ishmam (Host)',
    avatar: PARTICIPANTS_AVATARS.ishmam,
    initials: 'I',
    items: [
      { menuItemId: 'americano', quantity: 1 }
    ],
    customNote: 'Double shot espresso, extra hot',
    isHost: true,
    status: 'LOCKED',
  },
  {
    id: 'bobby',
    name: 'Bobby',
    avatar: PARTICIPANTS_AVATARS.bobby,
    initials: 'B',
    items: [
      { menuItemId: 'iced_americano', quantity: 1 }
    ],
    isHost: false,
    status: 'ADDING', // Starts off adding items!
  },
  {
    id: 'ishmi',
    name: 'Ishmi',
    avatar: PARTICIPANTS_AVATARS.ishmi,
    initials: 'I',
    items: [
      { menuItemId: 'caramel_latte', quantity: 1 }
    ],
    customNote: 'Make it iced please!',
    isHost: false,
    status: 'LOCKED',
  },
  {
    id: 'diana',
    name: 'Diana',
    avatar: PARTICIPANTS_AVATARS.diana,
    initials: 'D',
    items: [
      { menuItemId: 'almond_croissant', quantity: 1 }
    ],
    isHost: false,
    status: 'LOCKED',
  }
];

export const SAMPLE_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    senderName: 'Ishmam',
    avatar: PARTICIPANTS_AVATARS.ishmam,
    message: 'Hey group, starting the coffee run. Pick your favorites soon!',
    timestamp: '08:12 PM',
    isSystem: false,
  },
  {
    id: 'm2',
    senderName: 'System',
    avatar: '',
    message: 'Group Order timer initialized: 45 minutes remaining.',
    timestamp: '08:13 PM',
    isSystem: true,
  },
  {
    id: 'm3',
    senderName: 'Ishmi',
    avatar: PARTICIPANTS_AVATARS.ishmi,
    message: 'Oh thank god, desperately need that Caramel Latte today 😭☕️',
    timestamp: '08:15 PM',
    isSystem: false,
  },
  {
    id: 'm4',
    senderName: 'Diana',
    avatar: PARTICIPANTS_AVATARS.diana,
    message: 'Almond Croissant is locked in. Let me know when the rider starts!',
    timestamp: '08:17 PM',
    isSystem: false,
  },
];
