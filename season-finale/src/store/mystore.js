import { configureStore } from "@reduxjs/toolkit"
import themeReducer from "../features/ThemeSlice.js"
const MyStore = configureStore(
    {
        reducer: {
            theme: themeReducer
        }
    }
)

export default MyStore