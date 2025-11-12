import { useRef, useState, useEffect } from "react";
import styles from '../styles/TwoFactorAut.module.css';
import cn from 'classnames';
import testCode2FA from '../assets/testCode2FA.js';

const TwoFactorInput = ({ length = 6, onComplete }) => {
  const [step, setStep] = useState('');
  const [error, setError] = useState("");
  const inputsRef = useRef([]);

  const stylesBtn = cn([styles.btnActive], {
    [styles.btnError]: error === "Invalid code",
  });
  
   useEffect(() => {
    const timer = setTimeout(() => {
      setStep('getNow');
    }, 5000)

    // Очистка при размонтировании (на всякий случай)
    return () => clearTimeout(timer);
  }, []);
 

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, ""); // только цифры
    e.target.value = value;


    // Если ввели число и есть следующее поле → фокус туда
    if (value && index < length - 1) {
      inputsRef.current[index + 1].focus();
    } else if (value && index === length - 1) {  
      const code = inputsRef.current.map((input) => input.value).join("");
      code === testCode2FA.trueCode ? [setStep('continue'), setError("")] : setError("Invalid code");
    }

  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputsRef.current[index - 1].focus();     
    }
  };

   const handleSubmit = (e) => {
    e.preventDefault();

    // Проверяем, все ли поля заполнены
    const code = inputsRef.current.map((input) => input.value).join("");

    
    if (code === testCode2FA.trueCode) {
      onComplete(code);
      setError("");
    } else {
      setError("Invalid code");
    }
    };


    const createtedBtn = (status) => {
      if (status === 'getNow') {
        return <button type="submit" className={stylesBtn}>{'Get now'}</button>
      } else if (status === 'continue') {
        return <button type="submit" className={stylesBtn}>{'Continue'}</button>
      } else {
        return null
      }
    }


  return (
    <form onSubmit={handleSubmit}>
      <div className={styles.text}>{'Enter the 6-digit code from the Google Authenticator app'}</div>
      <div className={styles.container}>
        {Array.from({ length }).map((_, index) => (
            <input
            key={index}
            type="text"
            maxLength="1"
            inputMode="numeric"
            ref={(el) => (inputsRef.current[index] = el)}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={styles.input}
            />
        ))}
      </div>
      {error && <p className={styles.error}>{error}</p>}
     {createtedBtn(step)}
    </form>
  
  );
};


export default TwoFactorInput;