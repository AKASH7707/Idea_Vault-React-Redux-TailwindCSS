import { createSlice } from "@reduxjs/toolkit";

const VaultSlice = createSlice({
    name:'vault',
    initialState:{
        vault:[]
    },
    reducers:{
        addVaultItems: (state, argFromVault) => {
            state.vault.push(argFromVault.payload);
        },
        removeFromVault: (state, idFromCmp) => {
            console.log('--id',idFromCmp)
            state.vault.splice(idFromCmp.payload, 1);
        }
    }
})

export const {addVaultItems, removeFromVault} = VaultSlice.actions
export default VaultSlice.reducer