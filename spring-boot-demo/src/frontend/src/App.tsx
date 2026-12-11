import { useEffect, useState } from 'react'

interface HelloResponse {
    message: string
}

function App() {
    const [message, setMessage] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>('')

    useEffect(() => {
        fetch('/api/hello')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to communicate with backend')
                }

                return response.json() as Promise<HelloResponse>
            })
            .then((data) => {
                setMessage(data.message)
            })
            .catch((error: Error) => {
                setError(error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    return (
        <main className="container">
            <div className="card">
                <h1>React + Spring Boot</h1>

                <p className="subtitle">
                    Full-stack application using Java 25 and TypeScript
                </p>

                {loading && <p>Loading...</p>}

                {error && <p className="error">{error}</p>}

                {message && (
                    <div className="message">
                        <h2>{message}</h2>
                        <p>Successfully connected to the Spring Boot backend!</p>
                    </div>
                )}
            </div>
        </main>
    )
}

export default App
