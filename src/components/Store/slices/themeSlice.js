// import { createSlice } from '@reduxjs/toolkit';

// const themeSlice = createSlice({
//   name: 'theme',
//   initialState: {
//     isDarkMode: localStorage.getItem('darkMode') === 'true' || false,
//   },
//   reducers: {
//     toggleTheme: (state) => {
//       state.isDarkMode = !state.isDarkMode;
//       localStorage.setItem('darkMode', state.isDarkMode);
//     },
//     setTheme: (state, action) => {
//       state.isDarkMode = action.payload;
//       localStorage.setItem('darkMode', state.isDarkMode);
//     },
//   },
// });

// export const { toggleTheme, setTheme } = themeSlice.actions;
// export default themeSlice.reducer;