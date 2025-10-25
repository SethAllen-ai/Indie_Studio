// import { base44 } from './base44Client';


// export const Game = base44.entities.Game;

// export const NewsPost = base44.entities.NewsPost;

// export const Player = base44.entities.Player;



// // auth sdk:
// export const User = base44.auth;

import Web_Data from '@/data/Web_Data.json';

export const Game = {
  list: async () => Web_Data.Game || []
};

export const NewsPost = {
  list: async () => Web_Data.NewsPost || []
};
export const Player = {
  list: async () => Web_Data.Player || []
};
export const User = {
  list: async () => Web_Data.User || []
};