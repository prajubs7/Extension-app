import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Card {
  id: number;
  title: string;
  description: string;
  removeStatus: boolean;
  image: { uri: string } | number;  
}

interface CardState {
  cards: Card[];
  filter: 'All' | 'active' | 'inactive';
}

const initialState: CardState = {
  cards: [
    {
      id: 1,
      title: 'DevLens',
      description: 'Quickly inspect page layouts and visualize element boundaries.',
      image: {uri: 'https://img.icons8.com/fluency/96/multiple-devices.png' },
      removeStatus: true,
    },
    {
      id: 2,
      title: 'StyleSpy',
      description: 'Instantly analyze and copy CSS from any webpage element.',
      image: { uri: 'https://img.icons8.com/fluency/96/css3.png' },
      removeStatus: true,
    },
    {
      id: 3,
      title: 'SpeedBoost',
      description: 'Optimizes browser resource usage to accelerate page loading.',
      image: { uri: 'https://img.icons8.com/fluency/96/speed.png' },
      removeStatus: false,
    },
    {
      id: 4,
      title: 'JSONWizard',
      description: 'Formats, validates, and prettifies JSON responses in-browser.',
      image: { uri: 'https://img.icons8.com/fluency/96/json.png' },
      removeStatus: true,
    },
    {
      id: 5,
      title: 'TabMaster Pro',
      description: 'Organizes browser tabs into groups and sessions.',
      image: { uri: 'https://img.icons8.com/fluency/96/multiple-devices.png' },
      removeStatus: true,
    },
    {
      id: 6,
      title: 'ViewportBuddy',
      description: 'Simulates various screen resolutions directly within the browser.',
      image: { uri: 'https://img.icons8.com/fluency/96/multiple-devices.png' },
      removeStatus: false,
    },
    {
      id: 7,
      title: 'Markup Notes',
      description: 'Enables annotation and notes directly onto webpages for collaborative debugging.',
      image: { uri: 'https://img.icons8.com/fluency/96/note.png' },
      removeStatus: true,
    },
    {
      id: 8,
      title: 'GridGuides',
      description: 'Overlay customizable grids and alignment guides on any webpage.',
      image: {  uri: 'https://img.icons8.com/fluency/96/color-palette.png' },
      removeStatus: false,
    },
    {
      id: 9,
      title: 'Palette Picker',
      description: 'Instantly extracts color palettes from any webpage.',
      image: { uri: 'https://img.icons8.com/fluency/96/color-palette.png' },
      removeStatus: true,
    },
  ],
  filter: 'All',
};

export const cardSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    addCard: (state, action: PayloadAction<Card>) => {
      state.cards.push(action.payload);
    },
    removeCard: (state, action: PayloadAction<number>) => {
      state.cards = state.cards.filter(card => card.id !== action.payload);
    },
    toggleRemoveStatus: (state, action: PayloadAction<number>) => {
      const card = state.cards.find(card => card.id === action.payload);
      if (card) {
        card.removeStatus = !card.removeStatus;
      }
    },
    setFilter: (state, action: PayloadAction<'All' | 'active' | 'inactive'>) => {
      state.filter = action.payload;
    },
  },
});

export const { addCard, removeCard, toggleRemoveStatus, setFilter } = cardSlice.actions;
export const cardReducer = cardSlice.reducer;