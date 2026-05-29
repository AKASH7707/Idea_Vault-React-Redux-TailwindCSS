import { configureStore } from "@reduxjs/toolkit";
import VaultSlice from './slices/VaultSlice'

const store = configureStore({
    reducer:{
        vaultReducer: VaultSlice
    }
})

export default store