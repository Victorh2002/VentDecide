import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { isMobile, isTablet, isDesktop } from 'react-device-detect'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {!isMobile && !isTablet ?
            <div className='containerProhibitedUser'>
                <h1 className='prohibitedUser'>
                    Por enquanto o VentDecide está disponível só para Celulares!
                    <br/>
                    Utilize um navegador móvel para acessar.
                    <br/>
                    Obrigado pela Compreensão.
                </h1>
            </div>
            :
            <App />
        }
    </StrictMode>,
)
