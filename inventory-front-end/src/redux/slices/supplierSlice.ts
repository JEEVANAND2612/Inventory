import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { api } from "@/lib/api"; // your existing API helper

export interface Supplier {
  id: number;
  name: string;
  contactName: string;
  phone: string;
  email: string;
  items: string;
  attachment?: string;
}

interface SupplierState {
  list: Supplier[];
  loading: boolean;
  error?: string;
}

const initialState: SupplierState = {
  list: [],
  loading: false,
  error: undefined,
};

/* =======================
   ASYNC THUNKS
======================= */

// 🔹 Fetch all suppliers
export const fetchSuppliers = createAsyncThunk<Supplier[]>(
  "supplier/fetch",
  async () => {
    const res = await api<any[]>("/suppliers/");
    return res.map((s) => ({
      id: s.id,
      name: s.name,
      contactName: s.contact_name, // ✅ map here
      phone: s.phone,
      email: s.email,
      items: s.items,
      attachment: s.attachment,
    }));
  }
);


// 🔹 Add a supplier
export const addSupplier = createAsyncThunk<Supplier, Omit<Supplier, "id">>(
  "supplier/add",
  async (supplier) => {
    const res = await api<Supplier>("/suppliers/", {
      method: "POST",
      body: JSON.stringify({
        name: supplier.name,
        contact_name: supplier.contactName,
        phone: supplier.phone,
        email: supplier.email,
        items: supplier.items,
        attachment: supplier.attachment,
      }),
    });
    return res;
  }
);

// 🔹 Update a supplier
export const updateSupplier = createAsyncThunk<Supplier, Supplier>(
  "supplier/update",
  async (supplier) => {
    const res = await api<any>(`/suppliers/${supplier.id}`, {
      method: "PUT",
      body: JSON.stringify({
        name: supplier.name,
        contact_name: supplier.contactName,
        phone: supplier.phone,
        email: supplier.email,
        items: supplier.items,
        attachment: supplier.attachment,
      }),
    });

    return {
      id: res.id,
      name: res.name,
      contactName: res.contact_name, // ✅
      phone: res.phone,
      email: res.email,
      items: res.items,
      attachment: res.attachment,
    };
  }
);


// 🔹 Delete a supplier
export const deleteSupplier = createAsyncThunk<number, number>(
  "supplier/delete",
  async (id) => {
    await api(`/suppliers/${id}`, { method: "DELETE" });
    return id;
  }
);

/* =======================
   SLICE
======================= */

const supplierSlice = createSlice({
  name: "supplier",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchSuppliers.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Add
      .addCase(addSupplier.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })

      // Update
      .addCase(updateSupplier.fulfilled, (state, action) => {
        const index = state.list.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })

      // Delete
      .addCase(deleteSupplier.fulfilled, (state, action) => {
        state.list = state.list.filter((s) => s.id !== action.payload);
      });
  },
});

export default supplierSlice.reducer;
