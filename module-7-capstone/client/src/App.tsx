import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: 1200, margin: "2rem auto", padding: "0 1rem" }}>
        <h1>Capstone Project</h1>
        <p>Start building your full-stack application here!</p>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* TODO: Add your routes here */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function Home() {
  return (
    <div>
      <h2>Welcome</h2>
      <p>Replace this with your capstone project UI.</p>
      <ul>
        <li>Set up Redux store in <code>src/store/</code></li>
        <li>Create pages in <code>src/pages/</code></li>
        <li>Build components in <code>src/components/</code></li>
        <li>Add authentication flow</li>
        <li>Connect to your backend API</li>
      </ul>
    </div>
  );
}

export default App;
