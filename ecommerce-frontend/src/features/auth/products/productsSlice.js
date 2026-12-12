
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// API URL
const API_URL = 'https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json';

// Async Thunk: Fetch Products
export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (_, thunkAPI) => {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }

            const data = await response.json();

            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Initial State
const initialState = {
    products: [],
    loading: false,
    error: null,
};

// Products Slice
const productsSlice = createSlice({
    name: 'products',

    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder

            // Pending
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // Fulfilled
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })

            // Rejected
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Something went wrong';
            });

    },
});

export default productsSlice.reducer;
