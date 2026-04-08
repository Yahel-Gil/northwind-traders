// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Layout } from './Components/LayoutArea/Layout/Layout'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './Redux/Store'
import { interceptor } from './Utils/Interceptor'
import { ThemeProvider } from '@mui/material'
import { appTheme } from './Utils/Thin'


//זה הפונקציה שמוסיפה את הנתון של הטוקן לריקווסט של השרת
interceptor.create();

createRoot(document.getElementById('root')!).render(


      <ThemeProvider theme={appTheme}>
        <BrowserRouter>
            <Provider store={store}>
              <Layout />
            </Provider>
        </BrowserRouter>
      </ThemeProvider>


   
)
