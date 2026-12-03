import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../api/settingsApi";

/* =======================
   TYPES
======================= */

export type UserRole = "Admin" | "Staff" | "Viewer";

/* ---------- Users ---------- */

export interface User {
  id: string;
  employee_id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

// Used for CREATE & UPDATE (no id)
export type UserCreate = Omit<User, "id">;

/* ---------- Warehouses ---------- */

export interface Warehouse {
  id: string;
  name: string;
  location: string;
}

// Used for CREATE & UPDATE
export type WarehouseCreate = Omit<Warehouse, "id">;

/* ---------- Organization ---------- */

export interface Organization {
  name: string;
  businessType: string;
  email: string;
}

/* ---------- UI ---------- */

export type SettingsSection =
  | "settings"
  | "organization"
  | "users"
  | "categories"
  | "warehouses";

/* =======================
   STATE
======================= */

interface SettingsState {
  activeSection: SettingsSection;
  organization: Organization | null;
  users: User[];
  warehouses: Warehouse[];
}

const initialState: SettingsState = {
  activeSection: "settings",
  organization: null,
  users: [],
  warehouses: [],
};

/* =======================
   ASYNC THUNKS
======================= */

/* ---------- Users ---------- */
export const loadUsers = createAsyncThunk(
  "settings/loadUsers",
  async () => api.fetchUsers()
);

export const addUserAsync = createAsyncThunk(
  "settings/addUser",
  async (user: UserCreate) => api.createUser(user)
);

export const updateUserAsync = createAsyncThunk(
  "settings/updateUser",
  async ({ id, data }: { id: string; data: UserCreate }) =>
    api.updateUserApi(id, data)
);

export const deleteUserAsync = createAsyncThunk(
  "settings/deleteUser",
  async (id: string) => {
    await api.deleteUserApi(id);
    return id;
  }
);

/* ---------- Organization ---------- */
export const loadOrganization = createAsyncThunk(
  "settings/loadOrganization",
  async () => api.fetchOrganization()
);

export const saveOrganizationAsync = createAsyncThunk(
  "settings/saveOrganization",
  async (org: Organization) => api.saveOrganizationApi(org)
);

export const updateOrganizationAsync = createAsyncThunk(
  "settings/updateOrganization",
  async (org: Organization) => api.updateOrganizationApi(org)
);

/* ---------- Warehouses ---------- */
export const loadWarehouses = createAsyncThunk(
  "settings/loadWarehouses",
  async () => api.fetchWarehouses()
);

export const addWarehouseAsync = createAsyncThunk(
  "settings/addWarehouse",
  async (wh: WarehouseCreate) => api.createWarehouse(wh)
);

export const updateWarehouseAsync = createAsyncThunk(
  "settings/updateWarehouse",
  async ({ id, data }: { id: string; data: WarehouseCreate }) =>
    api.updateWarehouseApi(id, data)
);

export const deleteWarehouseAsync = createAsyncThunk(
  "settings/deleteWarehouse",
  async (id: string) => {
    await api.deleteWarehouseApi(id);
    return id;
  }
);

/* =======================
   SLICE
======================= */

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setActiveSection(state, action: PayloadAction<SettingsSection>) {
      state.activeSection = action.payload;
    },
  },
  extraReducers: (builder) => {
    /* ---------- Users ---------- */
    builder.addCase(loadUsers.fulfilled, (state, action) => {
      state.users = action.payload;
    });
    builder.addCase(addUserAsync.fulfilled, (state, action) => {
      state.users.push(action.payload);
    });
    builder.addCase(updateUserAsync.fulfilled, (state, action) => {
      const index = state.users.findIndex(u => u.id === action.payload.id);
      if (index !== -1) state.users[index] = action.payload;
    });
    builder.addCase(deleteUserAsync.fulfilled, (state, action) => {
      state.users = state.users.filter(u => u.id !== action.payload);
    });

    /* ---------- Organization ---------- */
    builder.addCase(loadOrganization.fulfilled, (state, action) => {
      state.organization = action.payload;
    });
    builder.addCase(saveOrganizationAsync.fulfilled, (state, action) => {
      state.organization = action.payload;
    });
    builder.addCase(updateOrganizationAsync.fulfilled, (state, action) => {
      state.organization = action.payload;
    });

    /* ---------- Warehouses ---------- */
    builder.addCase(loadWarehouses.fulfilled, (state, action) => {
      state.warehouses = action.payload;
    });
    builder.addCase(addWarehouseAsync.fulfilled, (state, action) => {
      state.warehouses.push(action.payload);
    });
    builder.addCase(updateWarehouseAsync.fulfilled, (state, action) => {
      const index = state.warehouses.findIndex(w => w.id === action.payload.id);
      if (index !== -1) state.warehouses[index] = action.payload;
    });
    builder.addCase(deleteWarehouseAsync.fulfilled, (state, action) => {
      state.warehouses = state.warehouses.filter(w => w.id !== action.payload);
    });
  },
});

/* =======================
   EXPORTS
======================= */
export const { setActiveSection } = settingsSlice.actions;
export default settingsSlice.reducer;
