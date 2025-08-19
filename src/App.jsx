// ...existing code...
import { useState } from "react";

// Import your pages
import Home from "./pages/Home";
import Payment from "./pages/Payment";
import Ride from "./pages/Ride";
import User from "./pages/user";
import Welcome from "./pages/Welcome";

// Demo counter screen (from Vite + React starter)
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function DemoScreen() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  );
}

function App() {
  const [currentScreen, setCurrentScreen] = useState("welcome");
  const [user, setUser] = useState(null);

  const signOut = () => {
    // simple sign out handler for dev
    setUser(null);
    setCurrentScreen("welcome");
  };

  const renderScreen = () => {
    // If user is not signed in, force the welcome screen
    if (!user && currentScreen !== "welcome") {
      return <Welcome setCurrentScreen={setCurrentScreen} />;
    }

    switch (currentScreen) {
      case "welcome":
        return <Welcome setCurrentScreen={setCurrentScreen} />;
      case "home":
        return <Home setCurrentScreen={setCurrentScreen} />;
      case "ride":
        return <Ride setCurrentScreen={setCurrentScreen} />;
      case "payment":
        return <Payment setCurrentScreen={setCurrentScreen} />;
      case "user":
        return (
          <User
            setCurrentScreen={setCurrentScreen}
            user={user}
            signOut={signOut}
          />
        );
      case "demo":
        return <DemoScreen />;
      default:
        return <Home setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    <div>
      {/* Quick navigation (for dev/testing) */}
      <nav className="flex gap-4 p-4 bg-gray-100">
        <button onClick={() => setCurrentScreen("welcome")}>Welcome</button>
        <button onClick={() => setCurrentScreen("home")}>Home</button>
        <button onClick={() => setCurrentScreen("ride")}>Ride</button>
        <button onClick={() => setCurrentScreen("payment")}>Payment</button>
        <button onClick={() => setCurrentScreen("user")}>User</button>
        <button onClick={() => setCurrentScreen("demo")}>Demo</button>
        <button
          onClick={() =>
            setUser({
              displayName: "Dev User",
              email: "dev@example.com",
              rating: "4.9",
              trips: 42,
            })
          }
        >
          Sign in (dev)
        </button>
      </nav>

      <main className="p-6">{renderScreen()}</main>
    </div>
  );
}

export default App;
// ...existing code...