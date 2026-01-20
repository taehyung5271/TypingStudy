export function getCorrectLength(text, input) {
  let count = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === text[i]) count++;
    else break;
  }
  return count;
}

export function getTypingStatus(text, userInput) {
  return text.split("").map((char, index) => {
    const inputChar = userInput[index];

    if (inputChar == null) {
      return { char, status: "pending" }; // 아직 안침
    }

    if (char === inputChar) {
      return { char, status: "correct" };
    }

    return { char, status: "wrong" };
  });
}

export function isTypingCompleted(text, userInput) {
  return text.length > 0 && text === userInput;
}
