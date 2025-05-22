'use client'

import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

// Crea la instancia de Supabase usando variables de entorno
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleRegister = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password
    })

    if (error) {
      setMessage(`❌ Error: ${error.message}`)
    } else {
      setMessage('✅ Registro exitoso. Revisa tu correo.')
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Crear cuenta</h1>
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <input
          className="border border-gray-300 rounded w-full p-2 mb-4"
          placeholder="Correo electrónico"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="border border-gray-300 rounded w-full p-2 mb-4"
          placeholder="Contraseña"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleRegister}
          className="bg-blue-600 hover:bg-blue-700 text-white w-full p-2 rounded"
        >
          Registrarse
        </button>
        {message && <p className="mt-4 text-center">{message}</p>}
      </div>
    </div>
  )
}
