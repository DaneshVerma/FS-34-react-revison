import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice(
    {
        name: "theme",
        initialState: {
            value: true
        },
        reducers: {
            chaangeTheme: (state) => {
                state.value = !state.value
            }
        }
    }
)

export const { chaangeTheme } = themeSlice.actions

export default themeSlice.reducer