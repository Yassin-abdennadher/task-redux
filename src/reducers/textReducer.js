import { createSlice } from '@reduxjs/toolkit';

const textSlice = createSlice({
  name: 'text',
  initialState: {
    inputText: '',
    textList: [] // Maintenant on stocke une liste de textes
  },
  reducers: {
    updateInput: (state, action) => {
      state.inputText = action.payload;
    },
    addText: (state) => {
      if (state.inputText.trim()) {
        // Ajoute le nouveau texte à la liste avec un ID unique
        state.textList.push({
          id: Date.now(), // ID unique basé sur le timestamp
          content: state.inputText,
          timestamp: new Date().toLocaleTimeString()
        });
        state.inputText = ''; // Vide l'input après ajout
      }
    },
    removeText: (state, action) => {
      // Retire un texte de la liste par son ID
      state.textList = state.textList.filter(item => item.id !== action.payload);
    },
    clearAll: (state) => {
      state.textList = [];
    }
  }
});

export const { updateInput, addText, removeText, clearAll } = textSlice.actions;
export default textSlice.reducer;