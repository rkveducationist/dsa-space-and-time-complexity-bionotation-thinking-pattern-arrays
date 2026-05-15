const questions = [

/* =========================
MCQ - DSA INTRODUCTION
========================= */

{
type:"mcq",
question:"What is DSA?",
options:[
"Data Structures and Algorithms",
"Database System Analysis",
"Digital System Architecture",
"None"
],
answer:"Data Structures and Algorithms",
hint:"Core programming concept"
},

{
type:"mcq",
question:"Why is DSA important?",
options:[
"Efficient problem solving",
"UI design",
"Database creation",
"Styling"
],
answer:"Efficient problem solving",
hint:"Optimization"
},

{
type:"mcq",
question:"Which area heavily uses DSA?",
options:[
"Problem solving",
"Styling",
"Animation",
"Design"
],
answer:"Problem solving",
hint:"Logic building"
},

/* =========================
MCQ - SPACE COMPLEXITY
========================= */

{
type:"mcq",
question:"What is space complexity?",
options:[
"Memory used by program",
"Time taken",
"CPU usage",
"Network usage"
],
answer:"Memory used by program",
hint:"Memory analysis"
},

{
type:"mcq",
question:"What is constant space complexity?",
options:[
"O(1)",
"O(n)",
"O(n²)",
"O(log n)"
],
answer:"O(1)",
hint:"Fixed memory"
},

{
type:"mcq",
question:"What is linear space complexity?",
options:[
"O(n)",
"O(1)",
"O(n²)",
"O(log n)"
],
answer:"O(n)",
hint:"Depends on input size"
},

{
type:"mcq",
question:"What is auxiliary space?",
options:[
"Extra space used",
"Main memory",
"Cache memory",
"Permanent memory"
],
answer:"Extra space used",
hint:"Temporary memory"
},

/* =========================
MCQ - TIME COMPLEXITY
========================= */

{
type:"mcq",
question:"What is time complexity?",
options:[
"Time taken by algorithm",
"Memory used",
"CPU speed",
"Internet speed"
],
answer:"Time taken by algorithm",
hint:"Execution time"
},

{
type:"mcq",
question:"What is constant time complexity?",
options:[
"O(1)",
"O(n)",
"O(n²)",
"O(log n)"
],
answer:"O(1)",
hint:"Independent of input"
},

{
type:"mcq",
question:"What is linear time complexity?",
options:[
"O(n)",
"O(1)",
"O(n²)",
"O(log n)"
],
answer:"O(n)",
hint:"Proportional to input"
},

{
type:"mcq",
question:"What is quadratic time complexity?",
options:[
"O(n²)",
"O(n)",
"O(1)",
"O(log n)"
],
answer:"O(n²)",
hint:"Nested loops"
},

/* =========================
MCQ - BIG O NOTATION
========================= */

{
type:"mcq",
question:"Big O notation represents?",
options:[
"Worst case complexity",
"Best case",
"Average case",
"None"
],
answer:"Worst case complexity",
hint:"Upper bound"
},

{
type:"mcq",
question:"Which is fastest complexity?",
options:[
"O(1)",
"O(n)",
"O(n²)",
"O(n log n)"
],
answer:"O(1)",
hint:"Constant time"
},

{
type:"mcq",
question:"Which is slowest among given?",
options:[
"O(n²)",
"O(n)",
"O(1)",
"O(log n)"
],
answer:"O(n²)",
hint:"Quadratic"
},

/* =========================
MCQ - THINKING PATTERN
========================= */

{
type:"mcq",
question:"What is thinking pattern in DSA?",
options:[
"Problem solving approach",
"UI design",
"Database structure",
"Styling"
],
answer:"Problem solving approach",
hint:"Logical thinking"
},

{
type:"mcq",
question:"First step in solving problem?",
options:[
"Understand problem",
"Write code",
"Run program",
"Debug"
],
answer:"Understand problem",
hint:"Clarity first"
},

/* =========================
MCQ - ARRAYS INTRODUCTION
========================= */

{
type:"mcq",
question:"What is an array?",
options:[
"Collection of elements",
"Single variable",
"Loop",
"Function"
],
answer:"Collection of elements",
hint:"Same type"
},

{
type:"mcq",
question:"Array index starts from?",
options:[
"0",
"1",
"-1",
"Depends"
],
answer:"0",
hint:"Zero-based index"
},

{
type:"mcq",
question:"Array size is?",
options:[
"Fixed",
"Dynamic",
"Random",
"Flexible"
],
answer:"Fixed",
hint:"Declared size"
},

/* =========================
MCQ - ARRAY OPERATIONS
========================= */

{
type:"mcq",
question:"Which loop is commonly used for arrays?",
options:[
"for",
"switch",
"if",
"try"
],
answer:"for",
hint:"Iteration"
},

{
type:"mcq",
question:"forEach is used for?",
options:[
"Iterating array",
"Sorting",
"Searching",
"Deleting"
],
answer:"Iterating array",
hint:"Loop alternative"
},

{
type:"mcq",
question:"Array sum means?",
options:[
"Addition of elements",
"Multiplication",
"Sorting",
"Searching"
],
answer:"Addition of elements",
hint:"Total value"
},

/* =========================
CODING - ARRAY BASICS
========================= */

{
type:"code",
question:"Create an array",

required:["array"],

hint:"Basic array",

solution:`int arr[] = {1,2,3,4,5};`
},

{
type:"code",
question:"Print array elements",

required:["for"],

hint:"Loop",

solution:`int arr[] = {1,2,3};

for(int i=0;i<arr.length;i++){
  System.out.println(arr[i]);
}`
},

/* =========================
CODING - ARRAY SUM
========================= */

{
type:"code",
question:"Find sum of array",

required:["for","sum"],

hint:"Add elements",

solution:`int arr[] = {1,2,3};
int sum = 0;

for(int i=0;i<arr.length;i++){
  sum += arr[i];
}

System.out.println(sum);`
},

/* =========================
CODING - FOREACH
========================= */

{
type:"code",
question:"Array using forEach loop",

required:["foreach"],

hint:"Enhanced loop",

solution:`int arr[] = {1,2,3};

for(int num : arr){
  System.out.println(num);
}`
},

/* =========================
CODING - TIME COMPLEXITY DEMO
========================= */

{
type:"code",
question:"Example of linear time complexity",

required:["for"],

hint:"Single loop",

solution:`for(int i=0;i<n;i++){
  System.out.println(i);
}`
},

{
type:"code",
question:"Example of quadratic time complexity",

required:["nested loop"],

hint:"Two loops",

solution:`for(int i=0;i<n;i++){
  for(int j=0;j<n;j++){
    System.out.println(i + " " + j);
  }
}`
},

/* =========================
CODING - CONSTANT TIME
========================= */

{
type:"code",
question:"Example of constant time",

required:["o(1)"],

hint:"Direct access",

solution:`int arr[] = {1,2,3};

System.out.println(arr[0]);`
}

];