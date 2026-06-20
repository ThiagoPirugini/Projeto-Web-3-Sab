import React, { Component } from 'react';
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

class Quiz extends Component {

  constructor(props) {
    super(props);

    this.state = {
      perguntas: [],
      atual: 0,
      score: 0,
      tempo: 20,
      feedback: "",
      mostrarFeedback: false,
      corFeedback: ""
    };
  }

  interval = null;

  async componentDidMount() {
    this.iniciarTimer();

    const snapshot = await getDocs(
      collection(db, "perguntasquizweb3")
    );

    const perguntas = snapshot.docs.map(doc => doc.data());

    this.setState({ perguntas });
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  iniciarTimer = () => {
    this.interval = setInterval(() => {

      this.setState(prev => {

        if (prev.tempo === 1) {
          return {
            tempo: 20,
            atual: prev.atual + 1,
            mostrarFeedback: false
          };
        }

        return {
          tempo: prev.tempo - 1
        };
      });

    }, 1000);
  }

  responder = (index) => {

    const { perguntas, atual, score } = this.state;

    let novoScore = score;
    let mensagem = "";
    let cor = "";

    if (index === perguntas[atual].correta) {
      novoScore += 10;
      mensagem = "Correto!";
      cor = "green";
    }
    else {
      mensagem = "Errado!";
      cor = "red";
    }

    this.setState({
      score: novoScore,
      feedback: mensagem,
      mostrarFeedback: true,
      corFeedback: cor
    });

    setTimeout(() => {

      this.setState(prev => ({
        atual: prev.atual + 1,
        mostrarFeedback: false
      }));

    }, 1000);
  }

  render() {

    if (this.state.perguntas.length === 0) {
      return (
        <div className="quiz-container">
          <h2>Carregando...</h2>
        </div>
      );
    }

    if (this.state.atual >= this.state.perguntas.length) {
      return (
        <div className="quiz-container">
          <h1>Fim do Jogo</h1>
          <h2>Score: {this.state.score}</h2>
        </div>
      );
    }

    const pergunta = this.state.perguntas[this.state.atual];

    return (
      <div className="quiz-container">

        <div className="quiz-header">

          <div className="quiz-question">
            {pergunta.pergunta}
          </div>

          <div className="quiz-timer">
            ⏱ {this.state.tempo}
          </div>

        </div>

        {this.state.mostrarFeedback && (
          <h2
            style={{
              color: this.state.corFeedback
            }}
          >
            {this.state.feedback}
          </h2>
        )}

        <div className="quiz-answers">

          {pergunta.alternativas.map((alt, index) => (

            <div key={index}>
              <button
                onClick={() => this.responder(index)}
              >
                {alt}
              </button>
            </div>

          ))}

        </div>

      </div>
    );
  }
}

export default Quiz;