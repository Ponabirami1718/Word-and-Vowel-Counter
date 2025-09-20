import React, { Component } from "react";

class VowelCount extends Component {
  countVowels = (str) => {
    const vowels = "aeiouAEIOU";
    return str.split("").filter((ch) => vowels.includes(ch)).length;
  };

  render() {
    const { text } = this.props;
    return (
      <p>
        Vowels: <strong>{this.countVowels(text)}</strong>
      </p>
    );
  }
}

export default VowelCount;
