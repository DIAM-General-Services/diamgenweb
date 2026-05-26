import './App.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Capabilities } from './components/Capabilities';
import { Vehicles } from './components/Vehicles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Vehicles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
