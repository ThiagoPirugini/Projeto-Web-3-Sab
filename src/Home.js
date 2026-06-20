import React from 'react';
import RuleItem from './components/RuleItem';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container">

      <div>

        <h1>Instruções para o Jogo</h1>

        <RuleItem
          numero="1"
          texto="Leia cada pergunta com atenção."
        />

        <RuleItem
          numero="2"
          texto="Você terá 15 segundos para responder cada questão."
        />

        <RuleItem
          numero="3"
          texto="Clique na alternativa correta para marcar sua resposta."
        />

        <RuleItem
          numero="4"
          texto="No final, você verá sua pontuação."
        />

        <Link to="/Jogar">
          <button>Começar Quiz</button>
        </Link>

      </div>

    </div>
  );
}

export default Home;