import styles from './Simple_Spinner.module.css'

export default function SimpleSpinner() {
    return (
        <>
            <h1 className={styles.h1}>Simple Spinner</h1>
            <section className={styles.loading}>
                <span className={styles.loading__author}> - Simple spinner:</span>
                <span className={styles.loading__anim}></span>
            </section>
        </>
    )
}