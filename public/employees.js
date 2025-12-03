let zak = 'Zak Ruvalcaba';
let sally = 'Sally Smith';
let holly = 'Holly Inlikely';
let amol = 'Amol Shookup';
let joe = 'Joe Brighton';
const element = /*#__PURE__*/React.createElement("ul", {
  style: {
    'color': 'blue',
    'fontSize': '24px'
  }
}, /*#__PURE__*/React.createElement("li", null, zak), /*#__PURE__*/React.createElement("li", null, sally), /*#__PURE__*/React.createElement("li", null, holly), /*#__PURE__*/React.createElement("li", null, amol), /*#__PURE__*/React.createElement("li", null, joe));
ReactDOM.render(element, document.getElementById('content'));