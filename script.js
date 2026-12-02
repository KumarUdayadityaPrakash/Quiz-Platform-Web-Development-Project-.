const quizData = {
  "Web Development": [
    {
      q: "1. What does HTTP stand for?",
      options: ["HyperText Transfer Protocol", "High Transfer Text Program", "Hyperlink Tool Transfer Process", "Host Transfer Text Protocol"],
      ans: 0
    },
    {
      q: "2. Which HTML5 tag is best suited for a navigation menu?",
      options: ["<nav>", "<section>", "<aside>", "<article>"],
      ans: 0
    },
    {
      q: "3. Which attribute creates a bookmark link to id='top'?",
      options: ["href='#top'", "link='top'", "id='#top'", "target='#top'"],
      ans: 0
    },
    {
      q: "4. Which HTML tag is used to embed an image?",
      options: ["<img>", "<image>", "<pic>", "<media>"],
      ans: 0
    },
    {
      q: "5. Which HTML element defines a table row?",
      options: ["<tr>", "<td>", "<th>", "<table>"],
      ans: 0
    },
    {
      q: "6. Which form input type hides typed characters like a password?",
      options: ["type='password'", "type='hidden'", "type='secret'", "type='mask'"],
      ans: 0
    },
    {
      q: "7. Which CSS property changes text color?",
      options: ["color", "text-color", "font-color", "fg-color"],
      ans: 0
    },
    {
      q: "8. Which CSS selector matches an element with id='box'?",
      options: ["#box", ".box", "*box", "box"],
      ans: 0
    },
    {
      q: "9. Which CSS selector targets every element on the page?",
      options: ["*", "#", ".", "&"],
      ans: 0
    },
    {
      q: "10. Which CSS Box Model property sits outside the border?",
      options: ["margin", "padding", "content", "border-box"],
      ans: 0
    },
    {
      q: "11. Which CSS position value sticks within its parent while scrolling?",
      options: ["sticky", "static", "fixed", "relative"],
      ans: 0
    },
    {
      q: "12. Which CSS feature adapts layouts for different screen widths?",
      options: ["@media queries", "@import", "@font-face", "@keyframes"],
      ans: 0
    },
    {
      q: "13. Which JavaScript keyword declares a constant variable?",
      options: ["const", "var", "let", "def"],
      ans: 0
    },
    {
      q: "14. Which method selects the first element matching a CSS selector in JS?",
      options: ["document.querySelector()", "document.getElement()", "document.findAll()", "window.select()"],
      ans: 0
    },
    {
      q: "15. Which method stops a form from refreshing the page on submit?",
      options: ["event.preventDefault()", "event.stop()", "form.cancel()", "return false"],
      ans: 0
    }
  ],

  "Python": [
    {
      q: "1. Which function prints output to the screen in Python?",
      options: ["print()", "echo()", "console.log()", "printf()"],
      ans: 0
    },
    {
      q: "2. What is the output of: print(type(10))?",
      options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'num'>"],
      ans: 0
    },
    {
      q: "3. Which operator is used for exponentiation (power) in Python?",
      options: ["**", "^", "//", "%%"],
      ans: 0
    },
    {
      q: "4. How many times does 'Hello world!' print in: for i in range(4): print('Hello world!')?",
      options: ["4", "3", "5", "0"],
      ans: 0
    },
    {
      q: "5. What does the break statement do inside a loop?",
      options: ["Exits the loop immediately", "Skips one iteration", "Restarts the loop", "Deletes the loop variable"],
      ans: 0
    },
    {
      q: "6. Which data structure in Python uses square brackets [ ] and is mutable?",
      options: ["List", "Tuple", "String", "Integer"],
      ans: 0
    },
    {
      q: "7. What does [1, 2, 3, 4][::-1] produce?",
      options: ["[4, 3, 2, 1]", "[1, 2, 3, 4]", "[1, 3]", "[4, 2]"],
      ans: 0
    },
    {
      q: "8. Which keyword is used to define a function in Python?",
      options: ["def", "function", "func", "define"],
      ans: 0
    },
    {
      q: "9. What is the result of '1' + '2' in Python?",
      options: ["'12'", "3", "Error", "None"],
      ans: 0
    },
    {
      q: "10. What does len('Python') return?",
      options: ["6", "5", "7", "0"],
      ans: 0
    },
    {
      q: "11. Which keyword starts a conditional branch in Python?",
      options: ["if", "when", "switch", "check"],
      ans: 0
    },
    {
      q: "12. What does continue do inside a loop?",
      options: ["Jumps to the next iteration", "Stops the program", "Exits the loop", "Prints None"],
      ans: 0
    },
    {
      q: "13. Which method adds an item to the end of a Python list?",
      options: ["append()", "add()", "push()", "insertEnd()"],
      ans: 0
    },
    {
      q: "14. What is the output of: count = 0; for x in [1,2,3,4,5]: if x % 2 == 1: count += 1; print(count)?",
      options: ["3", "2", "5", "1"],
      ans: 0
    },
    {
      q: "15. Which operator checks equality between two values in Python?",
      options: ["==", "=", "!=", "<>"],
      ans: 0
    }
  ],

  "Java": [
    {
      q: "1. Which method is the entry point of a standard Java application?",
      options: ["main(String[] args)", "start(String[] args)", "run()", "init()"],
      ans: 0
    },
    {
      q: "2. What is the default value of an element in a new int[] array in Java?",
      options: ["0", "null", "-1", "1"],
      ans: 0
    },
    {
      q: "3. Which loop always executes its body at least once in Java?",
      options: ["do-while", "while", "for", "for-each"],
      ans: 0
    },
    {
      q: "4. Which syntax is a valid enhanced for loop over int[] nums?",
      options: ["for (int n : nums)", "for (int n in nums)", "for (n : nums)", "foreach (int n of nums)"],
      ans: 0
    },
    {
      q: "5. How do you find the length of an array named arr in Java?",
      options: ["arr.length", "arr.length()", "arr.size()", "length(arr)"],
      ans: 0
    },
    {
      q: "6. What is the index of the first element in a Java array?",
      options: ["0", "1", "-1", "length - 1"],
      ans: 0
    },
    {
      q: "7. Which keyword exits a loop in Java?",
      options: ["break", "stop", "exit", "returnLoop"],
      ans: 0
    },
    {
      q: "8. Which keyword skips the rest of the current loop iteration in Java?",
      options: ["continue", "skip", "next", "pass"],
      ans: 0
    },
    {
      q: "9. What does: for (int i = 0; i < 5; i++) { } run how many times?",
      options: ["5", "4", "6", "0"],
      ans: 0
    },
    {
      q: "10. Which statement correctly declares an int array of size 5?",
      options: ["int[] arr = new int[5];", "int arr = new int[5];", "array int[5];", "int arr[5];"],
      ans: 0
    },
    {
      q: "11. Which keyword is used to create a class in Java?",
      options: ["class", "struct", "def", "object"],
      ans: 0
    },
    {
      q: "12. Which statement prints text with a newline in Java?",
      options: ["System.out.println();", "Console.WriteLine();", "print();", "System.print();"],
      ans: 0
    },
    {
      q: "13. Which operator is logical AND in Java?",
      options: ["&&", "&", "||", "!"],
      ans: 0
    },
    {
      q: "14. What happens when accessing an index outside an array's bounds in Java?",
      options: ["ArrayIndexOutOfBoundsException", "Returns 0", "Returns null", "Compiles without error"],
      ans: 0
    },
    {
      q: "15. Which keyword is used to inherit a class in Java?",
      options: ["extends", "implements", "inherits", "super"],
      ans: 0
    }
  ],

  "C": [
    {
      q: "1. Who developed the C programming language?",
      options: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Bjarne Stroustrup"],
      ans: 0
    },
    {
      q: "2. In which year was C developed?",
      options: ["1972", "1985", "1991", "1965"],
      ans: 0
    },
    {
      q: "3. Which symbol starts a preprocessor directive in C?",
      options: ["#", "@", "$", "&"],
      ans: 0
    },
    {
      q: "4. Which header file is required for printf() and scanf()?",
      options: ["<stdio.h>", "<stdlib.h>", "<string.h>", "<math.h>"],
      ans: 0
    },
    {
      q: "5. Which header file is required for strcpy()?",
      options: ["<string.h>", "<stdio.h>", "<ctype.h>", "<conio.h>"],
      ans: 0
    },
    {
      q: "6. Which function is used for dynamic memory allocation in <stdlib.h>?",
      options: ["malloc()", "scanf()", "printf()", "gets()"],
      ans: 0
    },
    {
      q: "7. Which pair of functions handles single-character input and output?",
      options: ["getchar() and putchar()", "scanf() and printf()", "gets() and puts()", "fopen() and fclose()"],
      ans: 0
    },
    {
      q: "8. Which operator is the equality operator in C?",
      options: ["==", "=", "!=", "==="],
      ans: 0
    },
    {
      q: "9. What does a += 4 mean in C?",
      options: ["a = a + 4", "a = 4", "a + 4 = a", "a = a * 4"],
      ans: 0
    },
    {
      q: "10. Which pair of characters groups a compound statement block in C?",
      options: ["{ and }", "( and )", "[ and ]", "< and >"],
      ans: 0
    },
    {
      q: "11. What does the continue statement do inside a C loop?",
      options: ["Goes to the next iteration of the loop", "Exits the loop", "Terminates the program", "Resets all variables"],
      ans: 0
    },
    {
      q: "12. Which format specifier is commonly used to print a decimal integer with printf()?",
      options: ["%d", "%f", "%c", "%s"],
      ans: 0
    },
    {
      q: "13. Which operator is used to get the memory address of a variable in C?",
      options: ["&", "*", "%", "#"],
      ans: 0
    },
    {
      q: "14. Which data type stores a single character in C?",
      options: ["char", "int", "float", "double"],
      ans: 0
    },
    {
      q: "15. Every C statement normally ends with which character?",
      options: [";", ":", ".", ","],
      ans: 0
    }
  ]
};

let chosenTopic = "";
let currentQuestions = [];
let currentIndex = 0;
let selectedAnswers = [];
let studentName = "";
let rollNumber = "";

const startForm = document.getElementById("start-form");
const nameInput = document.getElementById("student-name");
const rollInput = document.getElementById("roll-number");
const topicSelect = document.getElementById("topic-choice");
const formMessage = document.getElementById("form-message");
const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");

const activeTopicLabel = document.getElementById("active-topic-label");
const qProgress = document.getElementById("q-progress");
const qText = document.getElementById("q-text");
const qOptions = document.getElementById("q-options");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const finishBtn = document.getElementById("finish-btn");
const retakeBtn = document.getElementById("retake-btn");

const candidateInfo = document.getElementById("candidate-info");
const scorePercent = document.getElementById("score-percent");
const scoreFraction = document.getElementById("score-fraction");
const resultRemark = document.getElementById("result-remark");
const reviewList = document.getElementById("review-list");

startForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const nameVal = nameInput.value.trim();
  const rollVal = rollInput.value.trim();
  const topicVal = topicSelect.value;

  if (nameVal === "") {
    formMessage.textContent = "Please enter your name.";
    return;
  }

  if (rollVal === "") {
    formMessage.textContent = "Please enter your roll number.";
    return;
  }

  if (topicVal === "") {
    formMessage.textContent = "Please select one of the four quiz topics.";
    return;
  }

  formMessage.textContent = "";
  studentName = nameVal;
  rollNumber = rollVal;
  chosenTopic = topicVal;
  currentQuestions = quizData[chosenTopic];
  currentIndex = 0;
  selectedAnswers = new Array(currentQuestions.length).fill(null);

  startForm.classList.add("hidden");
  resultArea.classList.add("hidden");
  quizArea.classList.remove("hidden");

  activeTopicLabel.textContent = "Topic: " + chosenTopic;
  showQuestion();
});

function showQuestion() {
  const item = currentQuestions[currentIndex];
  qProgress.textContent = "Question " + (currentIndex + 1) + " of " + currentQuestions.length;
  qText.textContent = item.q;
  qOptions.innerHTML = "";

  for (let i = 0; i < item.options.length; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-item";
    btn.textContent = item.options[i];

    if (selectedAnswers[currentIndex] === i) {
      btn.classList.add("selected-option");
    }

    btn.addEventListener("click", function () {
      selectedAnswers[currentIndex] = i;
      showQuestion();
    });

    qOptions.appendChild(btn);
  }

  prevBtn.disabled = currentIndex === 0;

  if (currentIndex === currentQuestions.length - 1) {
    nextBtn.classList.add("hidden");
    finishBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.remove("hidden");
    finishBtn.classList.add("hidden");
  }
}

prevBtn.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--;
    showQuestion();
  }
});

nextBtn.addEventListener("click", function () {
  if (currentIndex < currentQuestions.length - 1) {
    currentIndex++;
    showQuestion();
  }
});

finishBtn.addEventListener("click", function () {
  let score = 0;
  reviewList.innerHTML = "";

  for (let i = 0; i < currentQuestions.length; i++) {
    const item = currentQuestions[i];
    const userPick = selectedAnswers[i];
    const isRight = userPick === item.ans;

    if (isRight) {
      score++;
    }

    const card = document.createElement("div");
    card.className = "review-card";

    const userText = userPick !== null ? item.options[userPick] : "No answer selected";
    const rightText = item.options[item.ans];

    card.innerHTML =
      "<p><strong>" + item.q + "</strong></p>" +
      "<p>Your Answer: " + userText + "</p>" +
      "<p>Correct Answer: " + rightText + "</p>" +
      "<p class='" + (isRight ? "correct-text" : "wrong-text") + "'>" +
      (isRight ? "Correct" : "Incorrect") + "</p>";

    reviewList.appendChild(card);
  }

  const totalQuestions = currentQuestions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  candidateInfo.textContent = "Candidate: " + studentName + " | Roll No: " + rollNumber;
  scorePercent.textContent = percentage + "%";
  scoreFraction.textContent = score + " / " + totalQuestions + " Correct";

  if (percentage >= 50) {
    resultRemark.textContent = "Good job! Keep practicing " + chosenTopic + " concepts.";
  } else {
    resultRemark.textContent = "Needs revision. Refer to the course syllabus and try again.";
  }

  quizArea.classList.add("hidden");
  resultArea.classList.remove("hidden");
});

retakeBtn.addEventListener("click", function () {
  resultArea.classList.add("hidden");
  startForm.classList.remove("hidden");
  topicSelect.value = "";
});