import { LoginForm } from './components/LoginForm.jsx'
import styles from './Auth.module.css'
import { useEffect } from 'react'
import { Toaster, toast } from 'sonner'
import { Info } from 'lucide-react'

export const Login = () => {

    // Fixed id so React's double effect run in development doesn't show it twice
    useEffect(() => {
        toast(
            <div className={styles.demoToast}>
                <Info size={20} className={styles.demoIcon} />
                <p>Try it instantly with user@gmail.com / 1234</p>
            </div>, {
            id: 'demo-account',
            duration: Infinity,
        })
    }, [])

    return (
        <div className={styles.page}>
            {/* Only on the login page, so the demo message never appears elsewhere */}
            <Toaster
                position="top-center"
                className={styles.demoToaster}
                closeButton
                toastOptions={{
                    style: {
                        fontFamily: "'Poppins', sans-serif",
                        background: '#fff',
                        // sonner's own border color, the same one its close (✕) circle uses
                        border: '1px solid var(--normal-border)',
                        borderRadius: '24px',
                        boxShadow: '0 1px 8px 0 rgb(0 0 0 / 0.08)',
                        padding: '12px 12px',
                        // Fit the message instead of sonner's fixed width, kept centered and within small screens
                        width: 'fit-content',
                        maxWidth: 'calc(100vw - 32px)',
                        left: 0,
                        right: 0,
                        margin: '0 auto',
                    },
                }}
            />

            <div className={styles.container}>

                {/* Logo */}
                <div className={styles.logoWrapper}>
                    <span className={styles.logo}>ARTFORM</span>
                </div>

                {/* Header */}
                <div className={styles.header}>
                    <h1>Welcome back</h1>
                    <p className='subtitle'>Sign in to your account</p>
                </div>

                <LoginForm />

            </div>
        </div>
    )
}
