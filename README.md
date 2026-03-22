# Events and Debugging Assessment

Time to assess how well you have learned to use the debugging tools in Chrome Dev Tools, and writing click event listeners. This application is to show kids with illnesses and the memories the would like to make. Celebrities sign up to help kids make memories.

> 🧨 Make sure you answer the vocabulary and understanding questions at the end of this document before notifying your coaches that you are done with the project

## Event Listeners to Create

1. When the kid name is clicked, it should display their wish.
1. When the celebrity name is clicked, it should display their sport.
1. The pairings list should should contain the pairing in the following format.
    ```html
    {child name} will be making memories with {celebrity name}, a {celebrity sport} star, by {child wish}
    ```

Below is an animation showing how the application should look when complete and how the event listeners should work.

<img src="./images/debugging-events-assessment.gif" width="700px">

## Setup

Your instruction team will provide a link for you to create your assessment repository. Once your repo is created, clone it to your machine.

1. Make sure you are in your `workspace` directory.
1. `git clone {github repo SSH string}`.
1. `cd` into the directory it creates.
1. `code .` to open the project code.
1. Use the `serve` command to start the web server.
1. Open the URL provided in Chrome.

Make sure your Developer Tools are open at all times while working on this project. Use the messages provided in the Console to determine what code needs to be fixed or implemented, and use breakpoints in the Sources tab to step through your code as you debug.

## Vocabulary and Understanding

Before you click the "Complete Assessment" button on the Learning Platform, add your answers below each question and make a commit.

1. When a child is clicked on in the browser, which module contains the code that will execute on that event happening? Can you explain the algorithm of that logic?
   > the main.js calls the Kids function from the Kids.js module (that creates the kids HTML) that will be called with the click event when the DOM loads via the innerHTML. When someone clicks on a child in the kids list, the condition checks if what was clicked is the same dataset.type as "kid", and if that condition is true, then the DOM will show the window alert that shows the child's name and their wish which is getting pulled from the data attributes in the kids HTML.
2. In the **Pairings** module, why must the `findCelebrityMatch()` function be invoked inside the `for..of` loop that iterates the kids array?
   > because the findCelebratoryMatch() function is checking to see if the primary key id of a celebrity object matches the foreign key of celebratoryId on a kids object. This then has to be called inside the kid for loop because the returned celebrity from the findCelebrityMatch function needs to be stored in a variable to use later in the code. Each time time the loop runs it will find and return a different celebrity and kid match and create the html string showing which kid will be making a memory with which celebrity 
3. In the **CelebrityList** module, can you describe how the name of the sport that the celebrity plays can be displayed in the window alert text?
   > the sport the celebrity plays is initially imported through the getCelebrities function which is exported from the database. This allows celebrityList.js to have access to the celebrity objects in the celebrity array. We then iterate through each celebrity object and embed the properties as data attributes in the HTML string. We later access the sport each celebrity plays when someone clicks and we pull that data from the DOM element. The message will then display showing what sport each celebrity plays with the interpolated string we made. 
4. Can you describe, in detail, the algorithm that is in the `main` module?
   > main.js imports the functions Pairings, Celebrities, and Kids from Pairings.js, CelebrityList.js, and Kids.js. These functions create separate html strings for the each module: The Kids() function creates an html string that returns each child in a list, the celebrities() function creates an html string that returns each celebrity in a list, and the Pairings() function creates an html string that returns a list of strings that show which child is paired with which celebrity, what sport that celebrity plays and what the child's wish is. We then define a variable called mainContainer that references the element in the DOM and selects the id "container" from the main element in the index. We then define a variable called application HTML which holds our main html string that will be inserted into the index. Inside this html string we invoke the kids, celebrities, and pairing functions that return our html strings. We then insert all this into the index via inner html. The event listeners we have created only become functional after the HTML is inserted into the DOM and the user interacts with the elements.
# Kids-Dreams
