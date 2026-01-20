
export function getTypingStatus(text, userInput) {``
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
// utils/typing.js
export function getCorrectLength(text, input) {
  let count = 0;
  for (let i = 0; i < input.length; i++) {
    if (text[i] === input[i]) {
      count++;
    } else {
      break; // ❗ 틀린 순간 멈춤
    }
  }
  return count;
}

export function getProgressPercent(text, input) {
  const correctLength = getCorrectLength(text, input);
  return Math.floor((correctLength / text.length) * 100);
}

export function getTotalProgress(lines, inputs) {
  const totalLength = lines.join("").length;

  let correct = 0;

  lines.forEach((line, i) => {
    for (let j = 0; j < inputs[i].length; j++) {
      if (line[j] === inputs[i][j]) {
        correct++;
      } else {
        break;
      }
    }
  });

  return Math.floor((correct / totalLength) * 100);
}
