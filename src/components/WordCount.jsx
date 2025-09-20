import React, { Component } from "react";

class WordCount extends Component {
  countWords = (str) => {
    return str.trim() === "" ? 0 : str.trim().split(/\s+/).length;
  };

  render() {
    const { text } = this.props;
    return (
      <p>
        Words: <strong>{this.countWords(text)}</strong>
      </p>
    );
  }
}

export default WordCount;
