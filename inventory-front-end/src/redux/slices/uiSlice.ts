import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UIState {
  activeMenu: string;
  isSidebarOpen: boolean;
}

const initialState: UIState = {
  activeMenu: "settings",
  isSidebarOpen: true,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setActiveMenu(state, action: PayloadAction<string>) {
      state.activeMenu = action.payload;
    },
    toggleSidebar(state) {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
  },
});

export const { setActiveMenu, toggleSidebar } = uiSlice.actions;
export default uiSlice.reducer;
