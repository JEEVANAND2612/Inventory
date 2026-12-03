import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/lib/api";
import { StockItem } from "./stockSlice";

/* ================= STATE ================= */

interface ReportsState {
  stockData: StockItem[];
  loading: boolean;
  error?: string;
}

const initialState: ReportsState = {
  stockData: [],
  loading: false,
  error: undefined,
};

/* ================= THUNKS ================= */

// 🔹 Fetch stock report
export const fetchStockReport = createAsyncThunk<
  StockItem[],
  void,
  { rejectValue: string }
>("reports/fetchStockReport", async (_, { rejectWithValue }) => {
  try {
    const res = await api<any[]>("/reports/stock");

    // 🔥 Normalize API response (snake_case → camelCase)
    return res.map((item) => ({
      id: item.id,
      itemName: item.item_name,        // ✅ FIX
      categoryId: item.category_id,
      quantity: item.quantity,
      price: item.price,
    }));
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

/* ================= SLICE ================= */

const reportSlice = createSlice({
  name: "reports",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStockReport.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchStockReport.fulfilled, (state, action) => {
        state.loading = false;
        state.stockData = action.payload;
      })
      .addCase(fetchStockReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

/* ================= SELECTORS ================= */

export const selectLowStock = (state: { reports: ReportsState }) =>
  state.reports.stockData.filter((item) => item.quantity < 5);

export default reportSlice.reducer;
