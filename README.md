# Smart Recipe Generator 🧑‍🍳

This project is a technical assessment for the Software Engineer position at Unthinkable Solutions. It's a React application that suggests recipes based on ingredients, with an option to identify ingredients from a user-uploaded image.

**Live Application URL:** [Add Your Vercel URL Here After Deployment]

---

### ## Approach & Design Choices

My primary goal was to build a clean, modern, and user-friendly application. I chose **React** for its component-based architecture, which keeps the codebase modular and maintainable. For managing the application's state (like the list of recipes and user ingredients), I used the **Context API** to avoid prop-drilling and provide a centralized state accessible to any component.

For the core feature of ingredient recognition, I integrated **TensorFlow.js** with the pre-trained **MobileNet model**. This approach allows for powerful, client-side image classification without needing a separate backend server, making the application fast and reducing infrastructure complexity.

The recipe matching logic is straightforward: it filters a predefined JSON database of recipes, prioritizing those that contain the highest number of user-provided ingredients. To enhance the user experience, I implemented loading states for asynchronous operations and ensured the entire design is mobile-responsive using modern CSS techniques like Flexbox and Grid.

---

### ## Key Features

* **Ingredient Input**: Add ingredients via text input or by uploading an image for recognition.
* **Dynamic Recipe Matching**: Instantly see recipes that match your available ingredients.
* **Advanced Filtering**: Filter recipes by cuisine, difficulty, or dietary needs.
* **Detailed Recipe View**: Click on any recipe to see full instructions, nutritional information, and more.
* **Mobile-Responsive Design**: A seamless experience on both desktop and mobile devices.

---

### ## Tech Stack

* **Frontend**: React.js
* **Routing**: React Router
* **State Management**: React Context API
* **Image Recognition**: TensorFlow.js (MobileNet)
* **Styling**: Plain CSS with Flexbox & Grid
* **Deployment**: Vercel

---

### ## How to Run Locally

1.  Clone the repository:
    ```bash
    git clone [https://github.com/](https://github.com/)[your-username]/[your-repo-name].git
    ```
2.  Navigate into the project directory:
    ```bash
    cd [your-repo-name]
    ```
3.  Install the necessary dependencies:
    ```bash
    npm install
    ```
4.  Start the development server:
    ```bash
    npm start
    ```
    The application will be available at `http://localhost:3000`.