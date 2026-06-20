import React, { Component } from 'react'
import {db} from './firebase';
import {collection,addDoc,getDocs,deleteDoc,doc} from 'firebase/firestore';

class Admin extends Component {
    state = {
        pergunta:"",
        alternativas:[
            "",
            "",
            "",
            ""
        ],
        correta: 0,
    }

    //Ciclos de vida

    componentDidMount()
    {
        this.carregarPerguntas();
    }

    //Métodos

    //Busca Perguntas
    carregarPerguntas = async ()=> {

        //Busca a coleção
        const snapshot = 
        await getDocs(collection(db,"perguntasquizweb3"));

        //Converter documentos
        const perguntas = 
        snapshot.docs.map(doc =>({
            id:doc.id,

            //Dados - Campos
            ...doc.data()
        }));

        //Atualiza state
        this.setState({perguntas});
    };

    //Adicionar Perguntas
    adicionarPerguntas = async ()=> {
        //Pega o State
        const {
            pergunta,
            alternativas,
            correta
        } = this.state;

        //adiciona no Firestore
        await addDoc(
            collection(db,"perguntasquizweb3")
        ,{pergunta,alternativas,correta:Number(correta)});

        //Limpa o formulário
        this.setState({
            pergunta:"",
            alternativas:[
                "",
                "",
                "",
                ""
            ],
            correta: 0,

        });

        //recarregar perguntas
        this.carregarPerguntas();
    };

    //Deleta Perguntas
    deletarPerguntas = async ()=> {
        await deleteDoc(doc(db,"perguntas",id))

        //Atualizar a lista
        this.carregarPerguntas();
    };

  render() {
    return (
      <div>
        {/*Formulário*/}
        <div>
            <h2>Nova Pergunta</h2>
        </div>

        {/*Input da Pergunta*/}
        <input 
            placeholder='Pergunta'
            value={this.state.pergunta}
        />
      </div>
    )
  }
}

export default Admin;
