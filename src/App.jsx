import Display from './Components/Display';
import styles from './App.module.css';
import ButtonsContainer from './Components/ButtonsContainer';

function App() {
  
  return (
    
    <div className={styles.calculator}>
      <h1 className={styles.h1}>Calculator</h1>
      <Display></Display>
      <ButtonsContainer></ButtonsContainer>

      

    </div>
   
  )
}

export default App
