import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

const API_BASE_URL = "http://localhost:8000/api/v1";

export async function api<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    credentials: "include",
    ...options,
  });

  if (!res.ok) {
    let errorMessage = "API Error";
    try {
      const error = await res.json();
      errorMessage = error.detail || error.message || errorMessage;
    } catch {}
    throw new Error(errorMessage);
  }

  if (res.status === 204) return undefined as unknown as T;
  return res.json();
}

export type StockItem = {
  id: number;
  itemName: string;
  categoryId: number;
  quantity: number;
  price: number;
};

interface Filters {
  itemName: string;
  category: number | "all";
}

interface StockState {
  items: StockItem[];
  loading: boolean;
  error?: string;
  filters: Filters;
}

const initialState: StockState = {
  items: [],
  loading: false,
  error: undefined,
  filters: { itemName: "", category: "all" },
};

/* ===== Async Thunks ===== */
export const fetchStock = createAsyncThunk<StockItem[], void, { rejectValue: string }>(
  "stock/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api<any[]>("/stock/");
      return res.map(item => ({
        id: item.id,
        itemName: item.item_name,
        categoryId: item.category_id,
        quantity: item.quantity,
        price: item.price,
      }));
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const addStock = createAsyncThunk<
  StockItem,
  { itemName: string; categoryId: number; quantity: number; price: number },
  { rejectValue: string }
>(
  "stock/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await api<any>("/stock/", {
        method: "POST",
        body: JSON.stringify({
          item_name: data.itemName,
          category_id: data.categoryId,
          quantity: data.quantity,
          price: data.price,
        }),
      });
      return {
        id: res.id,
        itemName: res.item_name,
        categoryId: res.category_id,
        quantity: res.quantity,
        price: res.price,
      };
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateStock = createAsyncThunk<
  StockItem,
  { id: number; quantity: number; price: number },
  { rejectValue: string }
>(
  "stock/update",
  async (data, { rejectWithValue }) => {
    try {
      const res = await api<any>(`/stock/${data.id}`, {
        method: "PUT",
        body: JSON.stringify({ quantity: data.quantity, price: data.price }),
      });
      return {
        id: res.id,
        itemName: res.item_name,
        categoryId: res.category_id,
        quantity: res.quantity,
        price: res.price,
      };
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteStock = createAsyncThunk<number, number, { rejectValue: string }>(
  "stock/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api(`/stock/${id}`, { method: "DELETE" });
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

/* ===== Slice ===== */
const stockSlice = createSlice({
  name: "stock",
  initialState,
  reducers: {
    setItemNameFilter: (state, action: PayloadAction<string>) => {
      state.filters.itemName = action.payload;
    },
    setCategoryFilter: (state, action: PayloadAction<number | "all">) => {
      state.filters.category = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStock.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchStock.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addStock.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateStock.fulfilled, (state, action) => {
        const index = state.items.findIndex((i) => i.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteStock.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload);
      });
  },
});

export const { setItemNameFilter, setCategoryFilter } = stockSlice.actions;
export default stockSlice.reducer;
