const QUESTIONS = [
  { q: 'Which HTML element holds the main navigation links?', options: ['<nav>', '<menu-list>', '<links>', '<header-links>'], answer: 0, why: '<nav> marks a block of navigation links and helps screen readers.' },
  { q: 'Which CSS property controls the space inside an element, between content and border?', options: ['margin', 'padding', 'gap', 'outline'], answer: 1, why: 'Padding is inside the border; margin is outside it.' },
  { q: 'What does a CSS media query like @media (max-width: 600px) do?', options: ['Loads a smaller image', 'Applies styles only on screens up to 600px wide', 'Hides the page on desktops', 'Sets the font size to 600px'], answer: 1, why: 'Media queries apply rules only when a condition is true. They are the base of responsive design.' },
  { q: 'Which keyword declares a variable that cannot be reassigned?', options: ['var', 'let', 'const', 'static'], answer: 2, why: 'const prevents reassignment of the variable.' },
  { q: 'What does document.querySelector(".card") return?', options: ['All elements with class card', 'The first element with class card', 'The element with id card', 'A string'], answer: 1, why: 'querySelector returns the first match. Use querySelectorAll for all matches.' },
  { q: 'Which display value turns an element into a flex container?', options: ['display: flex', 'display: block', 'flex: on', 'position: flex'], answer: 0, why: 'display: flex enables Flexbox layout for the element’s children.' },
  { q: 'What is the result of "5" + 3 in JavaScript?', options: ['8', '"53"', 'NaN', 'Error'], answer: 1, why: 'The + operator joins strings, so 3 is converted to "3" and the result is "53".' },
  { q: 'Which attribute makes an image accessible to screen readers?', options: ['title', 'src', 'alt', 'name'], answer: 2, why: 'alt gives a text description of the image.' },
  { q: 'Which method sends a network request and returns a Promise?', options: ['fetch()', 'get()', 'request()', 'load()'], answer: 0, why: 'fetch() is built into browsers and resolves to a Response object.' },
  { q: 'Which meta tag is essential for responsive pages on mobile?', options: ['<meta charset>', '<meta name="viewport">', '<meta name="author">', '<meta http-equiv>'], answer: 1, why: 'The viewport tag tells mobile browsers to use the device width instead of zooming out.' }
];
