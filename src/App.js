import './App.css';
import { useState } from 'react';
import Navbar from './comphonents/navbar';
import Body from './comphonents/body';
import Footer from './comphonents/footer';
import Login from './comphonents/login';
import Register from './comphonents/Register';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login />;
      case 'register':
        return <Register />;
      default:
        return (
          <>
            <Body />
            <Footer />
          </>
        );
    }
  };

  return (
    <div className="App">
      <Navbar setCurrentPage={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;
