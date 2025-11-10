import React, {createContext, useContext, useEffect, useState} from 'react'

type User = { id: number; email: string; role: string }
type Ctx = { user: User | null; token: string | null; setAuth: (t: string | null, u: User | null) => void }
const AuthCtx = createContext<Ctx>({
    user: null, token: null, setAuth: () => {
    }
})

export const AuthProvider = ({children}: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<string | null>(null)

    useEffect(() => {
        const t = localStorage.getItem('token')
        const u = localStorage.getItem('user')
        if (t) setToken(t)
        if (u) setUser(JSON.parse(u))
    }, [])

    const setAuth = (t: string | null, u: User | null) => {
        setToken(t);
        setUser(u)
        if (t) localStorage.setItem('token', t); else localStorage.removeItem('token')
        if (u) localStorage.setItem('user', JSON.stringify(u)); else localStorage.removeItem('user')
    }

    return <AuthCtx.Provider value={{user, token, setAuth}}>{children}</AuthCtx.Provider>
}
export const useAuth = () => useContext(AuthCtx)
