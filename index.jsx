/**
 * challenge - create a custom "Page" component
 * 
 * it should return an ordered list with the 
 * reasons why you're excited to learn React
 * 
 */
import {createRoot} from 'react-dom/client';
import Page from './components/Page/Page'
createRoot(
        document.getElementById('root')
    ).render(
    <Page/>
)