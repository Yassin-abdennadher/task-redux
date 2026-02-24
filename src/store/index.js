import { configureStore } from '@reduxjs/toolkit';
import textReducer from '../reducers/textReducer';

const store = configureStore({
  reducer: {
    text: textReducer
  }
});

export default store;