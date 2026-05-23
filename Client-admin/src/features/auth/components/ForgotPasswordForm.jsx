import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { forgotPassword } from '../../../shared/api'
import { showSuccess, showError } from '../../../shared/utils/toast'

export const ForgotPasswordForm = ({ onSwitch }) => {
  const [isLoading, setIsLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    try {
      setIsLoading(true)
      const res = await forgotPassword(data.email)
      
      if (res.data?.success || res.status === 200) {
        showSuccess("Hemos enviado un correo de recuperación si la cuenta existe.")
        onSwitch()
      } else {
        showError(res.data?.message || "Error al enviar el correo.")
      }
    } catch (error) {
      console.error("Forgot password error:", error)
      const errorMsg = error.response?.data?.message || "Ocurrió un error inesperado."
      showError(errorMsg)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1.5">
          Email
        </label>

        <input
          type="email"
          placeholder="correo@ejemplo.com"
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          disabled={isLoading}
          {...register("email", {
            required: "El email es obligatorio",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Dirección de correo inválida"
            }
          })}
        />
        {errors.email && (
          <p className="text-red-600 text-xs mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-main-blue text-white py-2.5 rounded-lg font-medium disabled:opacity-50 hover:opacity-90 transition-opacity"
      >
        {isLoading ? "Enviando..." : "Enviar Correo"}
      </button>

      <p className="text-center text-sm text-gray-600">
        ¿Recordaste tu contraseña?{" "}
        <button
          type="button"
          disabled={isLoading}
          className="text-main-blue font-medium hover:opacity-80 disabled:opacity-50"
          onClick={onSwitch}
        >
          Iniciar Sesión
        </button>
      </p>
    </form>
  )
}
