import { useState, type ChangeEvent, type FormEvent } from 'react'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const nameIsValid = formData.name.trim().length > 0
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
  const messageIsValid = formData.message.trim().length > 0
  const isFormValid = nameIsValid && emailIsValid && messageIsValid

  const handleChange = (field: 'name' | 'email' | 'message') => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }))
    setSubmitted(false)
  }

  const handleBlur = (field: 'name' | 'email' | 'message') => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched({ name: true, email: true, message: true })

    if (!isFormValid) {
      return
    }

    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <main className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/60 ring-1 ring-slate-200">
        <header className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Contactame</p>
          
          <p className="mt-3 text-slate-600">
            Rellena los datos para poder contactarme.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="name">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange('name')}
              onBlur={handleBlur('name')}
              className={`mt-2 block w-full rounded-2xl border px-4 py-3 text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 ${
                touched.name && !nameIsValid ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-white'
              }`}
              placeholder="Tu nombre"
            />
            {touched.name && !nameIsValid && (
              <p className="mt-2 text-sm text-rose-600">Por favor ingresa tu nombre.</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="email">
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
              className={`mt-2 block w-full rounded-2xl border px-4 py-3 text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 ${
                touched.email && !emailIsValid ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-white'
              }`}
              placeholder="correo@ejemplo.com"
            />
            {touched.email && !emailIsValid && (
              <p className="mt-2 text-sm text-rose-600">Por favor ingresa un correo válido.</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="message">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange('message')}
              onBlur={handleBlur('message')}
              className={`mt-2 block w-full rounded-2xl border px-4 py-3 text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 ${
                touched.message && !messageIsValid ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-white'
              }`}
              placeholder="Cuéntame sobre tu proyecto"
            />
            {touched.message && !messageIsValid && (
              <p className="mt-2 text-sm text-rose-600">Necesitamos un mensaje para enviarlo.</p>
            )}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={!isFormValid}
              className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              Enviar mensaje
            </button>
            <p className="text-sm text-slate-500">
              {isFormValid ? 'Listo para enviar.' : 'Completa todos los campos válidos.'}
            </p>
          </div>

          {submitted && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-800 shadow-sm">
              Gracias por tu mensaje!
            </div>
          )}
        </form>
      </div>
    </main>
  )
}

export default App
