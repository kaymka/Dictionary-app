import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


const rootElement = document.getElementById('root');
const reactRoot = createRoot(rootElement);


function saveTermList(terms) {
  localStorage.setItem("termList", JSON.stringify(terms)); //могут храниться только строки, поэтому сначала приводим массив к строке
}

function restoreTermList() {
  const rawTermList = localStorage.getItem("termList");

  if (!rawTermList) {
    return []
  }

  return JSON.parse(rawTermList); //Превращаем из строки в массив 
}

let terms = restoreTermList();

function syncTermList() {
  saveTermList(terms);

  // reactRoot.render(<TermList terms={terms} onDelete={deleteItem}/>);
  reactRoot.render(
      <StrictMode>
        <App 
          terms={terms} 
          onAddTerm={addTerm}
          onDeleteTerm={deleteItem}
        />
      </StrictMode>
    );
}

function addTerm(title, description) {
  terms.push({
    id: Date.now(), //crypto.randomUUID(), библиотека для создания уникальные идентификаторы
    title,
    description
  });

  terms.sort((term1, term2) => (term1.title < term2.title ? -1: 1));

  syncTermList();
}

function deleteItem(id) {
  terms = terms.filter((term) => term.id !== id);

  syncTermList();
}


syncTermList();


