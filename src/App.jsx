import { useState } from 'react'
import styles from './styles/App.module.css';
import formName from './assets/formName';
import Form from './components/Form.jsx';
import TwoFactorAut from './components/TwoFactorAut.jsx';
import './App.css'

function App() {
  const [step, setStep] = useState("login");
  const [data, setData] = useState({
    mail: '',
    password: '',
  });

  const handlLogin = (data) => {
    setData(data);
    setStep("2fa");
  }

   const handl2FA = (code) => {
    alert("Congratulation")
    console.log("2FA код введён:", code);
    // например, можно вызвать API для проверки
  };


  return (
    <div className={styles.container}>

      <div className={styles.formContainer}>
        <div className={styles.logoContainer}>
          <div className={styles.logo}></div>
          <div>{'Company'}</div>
        </div>

        <div className={styles.textForm}>
          <h1>{formName.logIn}</h1>
        </div>
        {step === 'login' ? <Form onLogin={handlLogin}/> : <TwoFactorAut length={6} onComplete={handl2FA}/>}  

      </div>
      
    </div>
  )
}

export default App
