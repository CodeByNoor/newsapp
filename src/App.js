import './App.css';
import LoadingBar from "react-top-loading-bar";
import React, { useState } from 'react';
import NavBar from './components/NavBar';
import News from './components/News';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';

const App = () => {
  const [mode, setMode] = useState('light'); // dark or light mode
  const [alert, setAlert] = useState(null); // alert message
  const [progress, setProgress] = useState(0); // loading bar progress

  const pageSize = 5;

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.background = "#042743";
      document.body.style.color = "white";
      showAlert("Dark Mode Enabled", "success");
    } else {
      setMode("light");
      document.body.style.background = "white";
      document.body.style.color = "black";
      showAlert("Light Mode Enabled", "success");
    }
  };

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  };

  return (
    <Router>
      <NavBar mode={mode} toggleMode={toggleMode} />
      <LoadingBar color="#f11946" progress={progress} />

      <Routes>
        <Route
          exact path='/'
          element={
            <News
              setProgress={setProgress}
              key='general'
              pageSize={pageSize}
              country='us'
              category='general'
              mode={mode}
            />
          }
        />
        <Route
          exact path='/business'
          element={
            <News
              setProgress={setProgress}
              key='business'
              pageSize={pageSize}
              country='us'
              category='business'
              mode={mode}
            />
          }
        />
        <Route
          exact path='/entertainment'
          element={
            <News
              setProgress={setProgress}
              key='entertainment'
              pageSize={pageSize}
              country='us'
              category='entertainment'
              mode={mode}
            />
          }
        />
        <Route
          exact path='/health'
          element={
            <News
              setProgress={setProgress}
              key='health'
              pageSize={pageSize}
              country='us'
              category='health'
              mode={mode}
            />
          }
        />
        <Route
          exact path='/science'
          element={
            <News
              setProgress={setProgress}
              key='science'
              pageSize={pageSize}
              country='us'
              category='science'
              mode={mode}
            />
          }
        />
        <Route
          exact path='/sports'
          element={
            <News
              setProgress={setProgress}
              key='sports'
              pageSize={pageSize}
              country='us'
              category='sports'
              mode={mode}
            />
          }
        />
        <Route
          exact path='/technology'
          element={
            <News
              setProgress={setProgress}
              key='technology'
              pageSize={pageSize}
              country='us'
              category='technology'
              mode={mode}
            />
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
