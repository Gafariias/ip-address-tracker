import ArrowIcon from '@/assets/icons/icon-arrow.svg?react'
import styles from './SearchForm.module.scss';
import { useState } from 'react';


export default function SearchForm() {
    const [entry, setEntry] = useState("")
    
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log(entry)
    }

    return(
        <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label} htmlFor="input-ip">Input IP address or domain</label>
            <input 
                id='input-ip' 
                name='input-ip' 
                type="text" 
                onChange={(e) => setEntry(e.target.value)} 
                value={entry} 
                className={styles.input} 
                autoCapitalize="off"
                spellCheck="false"
                autoCorrect="off"
                placeholder="Search for any IP address or domain" />
            
            <button className={styles.button} type="submit" aria-label='Search for IP address or Domain'><ArrowIcon aria-hidden /></button>
        </form>
    )
}