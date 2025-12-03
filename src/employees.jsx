let zak = 'Zak Ruvalcaba'
let sally = 'Sally Smith'
let holly = 'Holly Inlikely'
let amol = 'Amol Shookup'
let joe = 'Joe Brighton'
const element = (
    <ul style={{ 'color': 'blue', 'fontSize': '24px' }}>
        <li>{zak}</li>
        <li>{sally}</li>
        <li>{holly}</li>
        <li>{amol}</li>
        <li>{joe}</li>
    </ul>
)
ReactDOM.render(element, document.getElementById('content'))