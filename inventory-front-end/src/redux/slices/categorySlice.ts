import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
} from "@reduxjs/toolkit";
import { api } from "@/lib/api";

/* =====================
   TYPES
===================== */

export interface Category {
  id: number;
  name: string;
  description?: string;
}

interface CategoryState {
  items: Category[];
  loading: boolean;
  error?: string;
}

/* =====================
   INITIAL STATE
===================== */

const initialState: CategoryState = {
  items: [],
  loading: false,
  error: undefined,
};

/* =====================
   THUNKS
===================== */

export const fetchCategories = createAsyncThunk<
  Category[],
  void,
  { rejectValue: string }
>("category/fetch", async (_, { rejectWithValue }) => {
  try {
    return await api<Category[]>("/categories/");
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const addCategory = createAsyncThunk<
  Category,
  Omit<Category, "id">,
  { rejectValue: string }
>("category/add", async (data, { rejectWithValue }) => {
  try {
    return await api<Category>("/categories/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const updateCategory = createAsyncThunk<
  Category,
  Category,
  { rejectValue: string }
>("category/update", async (data, { rejectWithValue }) => {
  try {
    return await api<Category>(`/categories/${data.id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const deleteCategory = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("category/delete", async (id, { rejectWithValue }) => {
  try {
    await api(`/categories/${id}`, { method: "DELETE" });
    return id;
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

/* =====================
   SLICE
===================== */

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(
        fetchCategories.fulfilled,
        (state, action: PayloadAction<Category[]>) => {
          state.items = action.payload;
          state.loading = false;
        }
      )
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ADD
      .addCase(addCategory.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })

      // UPDATE
      .addCase(updateCategory.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (c) => c.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      // DELETE
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (c) => c.id !== action.payload
        );
      });
  },
});

export default categorySlice.reducer;
