import React from 'react';
import './styles.css';

const cards = [
  { title:'Mount Fuji, Japan', location:'Japan', img:'https://scrimba.com/links/travel-journal-japan-image-url' },
  { title:'Sydney Opera House, Australia', location:'Australia', img:'https://scrimba.com/links/travel-journal-australia-image-url' },
  { title:'Fjord, Norway', location:'Norway', img:'https://scrimba.com/links/travel-journal-norway-image-url' }
];

function Card({c}){
  return (
    <div className="card">
      <img src={c.img} className="card-img" alt={c.title}/>
      <div className="card-body">
        <h3>{c.title}</h3>
        <p className="location">{c.location}</p>
      </div>
    </div>
  );
}

export default function App(){
  return (
    <div className="app">
      <header className="hero">
        <h1>My Travel Journal</h1>
        <p>Places I dream of visiting</p>
      </header>
      <main className="cards-grid">
        {cards.map((c,i)=><Card c={c} key={i}/>)}
      </main>
    </div>
  );
}
