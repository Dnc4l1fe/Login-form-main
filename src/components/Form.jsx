import { useState } from "react";
import styles from '../styles/Form.module.css';
import cn from 'classnames';

export default function Form({ onLogin }) {
    const [mail, setMail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const validateEmail = (value) => {
        // простая регулярка для базовой проверки
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(value);
    };
    const validatePasw = (pas) => {
        // простая регулярка для базовой проверки
        return pas.length > 5;
    };

    const stylesBtn = cn({
        [styles.btn]: true,
        [styles.btnActive]: (validateEmail(mail) && validatePasw(password)),
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateEmail(mail)) {
            setError("Введите корректный адрес электронной почты");
        } else if (!validatePasw(password)) {
            setError("Пароль должен быть более 5 символов")
        } else {
            setError("");
            onLogin({ mail, password });
        }
        
        
    };

    

    return (
        <form onSubmit={handleSubmit} className={styles.inputContainer}>
            <input className={styles.input} value={mail} onChange={(e) => setMail(e.target.value)} type="mail" placeholder="Email" />
            <input className={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" />
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit" className={stylesBtn}>{'Log in'}</button>
        </form>
    )

}