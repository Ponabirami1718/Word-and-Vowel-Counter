import React, { Component } from "react";
import WordCount from "./components/WordCount.jsx";
import VowelCount from "./components/VowelCount.jsx";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      text: ""
    };
  }

  handleChange = (event) => {
    this.setState({ text: event.target.value });
  };

  render() {
    const { text } = this.state;

    return (
      <div className="container">
        <h1>Vowel & Word Counter</h1>
        <textarea
          placeholder="Type your text here..."
          value={text}
          onChange={this.handleChange}
        ></textarea>

        <div className="result-box">
          {/* Separate Components */}
          <WordCount text={text} />
          <VowelCount text={text} />
        </div>
      </div>
    );
  }
}

export default App;
