# A5
## Authors
Names: Carlos Corona-Gonzalez, Diego Nunez

Emails: ccoronag@uci.edu, diegon1@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
- React

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
- Run "npm run dev" in the "a5" folder to serve the app. Run "npm install localforage" for local storage"
- For API: paste the ".env" file that was included in the zip submission into the "a5" folder to enable the API. Alternatively there is mock-data.json, which can be used by commenting lines 37-43 in Results.tsx and uncommenting line 45.


3. How long, in hours, did it take you to complete this assignment?
- 10 hours

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
- https://recipeapi.io/docs/resources/recipes/
- https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch
- https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLSelectElement
- https://www.w3schools.com/tags/tag_select.asp
- https://react.dev/learn/updating-arrays-in-state
- https://www.toptal.com/designers/htmlarrows/symbols/
- https://localforage.github.io/localForage/

Sample AI Queries:
- "how good is repiceapi.io", "free and cors enabled", "must be able to search by multiple ingredients", "fetch js", "component not rendering attribute from service react", "functions not properly checking for duplicates", "useEffect causing infinite loop" "page not update on deletion without useEffect dependency"
- Google AI Overview Queries "How to __ in React" (ex. How to use useState hooks in React), "ion-storage equivalent in react"


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
- N/A


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
- Our app uses a variety of CSS properties to style our components. Each components has their own class tag to for customized styling. Some of the advanced properties we used were @media for  responsive pages, :hover and :focus-visble to give users visual cues for the buttons they are selecting, and nested selectors for greater customization of nested tags. 


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
- We used two re-usable components in our app. The recipe card component is where the data of a singular recipe can be stored and then displayed in the results and saved recipes pages. The Navbar enables navigation between pages and is placed on top of every page.

9. pages.

- Our app consists of three pages: the search page, the result page, and saved recipes page. The search page allows the user to choose parameters like ingredients, cuisine, and difficulty. Results shows recipes based on the parameters which are retrieved through a web api. The user can save recipes from the results page and then view them on the saved page. 

10. interactive feature(s).
- On the main page, the user is able to select from a varity of cuisines, the difficulty of making a recipe, and choosing mutliple ingredients. These options are then used as parameters for the api call. On the results page, the user is able to save recipes which they can view later in the saved recipes page. The user is also able to remove recipes from their saved in the saved recipes page. 


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
- Our app utlizes two of the advance features, fetching api data and backing up logged data. We used a public recipe finder api (RecipeAPI) which takes in various types of parameters. This api serves as the core of our application as the user can filter the parameters and view the results of the api call. We also used device storage to allow the user to save recipes they would to try and make them easily accessible. 


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
- We chose to focus on our application being responsive to multiple devices and resolutions. This was achieved through our CSS styling with @media rules that reformat the page in certain resolutions. We viewed this design principle as the most impactful for our app as it tailors to a more casual audience that want to find recipes quickly, whether it be at the grocery store on their phone or on their laptop before heading home from work. 

