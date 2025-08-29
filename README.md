# Simple Ecommerce React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm

### Installation & Running Locally

1.  **Clone the repository:**
    ```sh
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Create a `.env` file** in the root of the project and add your API endpoint:
    ```
    REACT_APP_API_BASE_URL=http://localhost:3000
    ```

4.  **Start the development server:**
    The application will run on port 4000.
    ```sh
    npm start
    ```

    Open [http://localhost:4000](http://localhost:4000) to view it in the browser.

### Building for Production

To create a production-ready build:
```sh
npm run build
```
This will create a `build` folder with the optimized static assets.

### Running with Docker

1.  **Build the Docker image:**
    ```sh
    docker build -t simple-ecommerce-frontend .
    ```

2.  **Run the Docker container:**
    ```sh
    docker run -p 4000:80 simple-ecommerce-frontend
    ```

    Alternatively, you can use Docker Compose:
    ```sh
    docker-compose up
    ```
The application will be available at [http://localhost:4000](http://localhost:4000).