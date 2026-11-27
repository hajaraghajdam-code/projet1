import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { store } from './redux205/store'
import { Provider } from 'react-redux'
{/*import App from './App.jsx'*/}
{/*import App from './TP2/App.jsx'*/}
{/*import App from "./TP3/App.jsx";*/}
{/*import App from "./State/App.jsx";*/}
{/*import App from "./State/classConteur/App.jsx"*/}
{/*import App from './State/communicationinterncomposant/Exercice1/Parent'*/}
{/*import App from './State/communicationinterncomposant/ExempleGestionProduits/App'*/}
{/*import App from './teste/ex7/App'*/}
import App from "./useEffect/App"
{/*import App from "./redux205/App"*/}
{/*import App from "./todoList/App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";*/}



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
      {/*<Parent/>*/}   
    </Provider>
  </StrictMode>
)
