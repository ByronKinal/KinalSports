import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import { resetPassword } from '../../../shared/api'
import { showSuccess, showError } from '../../../shared/utils/toast'
import logo from "../../../assets/img/kinal_sports.png"

export const ResetPasswordPage = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const token = new URLSearchParams(location.search).get("token")
    
    const [isLoading, setIsLoading] = useState(false)
    
    const { register, handleSubmit, watch, formState: { errors } } = useForm()
    
    const newPassword = watch("newPassword")
    
    const onSubmit = async (data) => {
        if (!token) {
            showError("El token de recuperación no es válido o ha expirado.")
            return
        }
        
        try {
            setIsLoading(true)
            const res = await resetPassword(token, data.newPassword)
            
            if (res.data?.success || res.status === 200) {
                showSuccess("Contraseña restablecida con éxito. Inicia sesión con tu nueva contraseña.")
                setTimeout(() => {
                    navigate("/")
                }, 2000)
            } else {
                showError(res.data?.message || "Error al restablecer la contraseña.")
            }
        } catch (error) {
            console.error("Reset password error:", error)
            const errorMsg = error.response?.data?.message || "Ocurrió un error inesperado."
            showError(errorMsg)
        } finally {
            setIsLoading(false)
        }
    }
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-xl bg-white rounded-xl shadow-lg border border-gray-200 p-6 md:p-10">
                <div className="flex justify-center mb-6">
                    <img
                        src={logo}
                        alt="Kinal Sports"
                        className="h-20 w-auto"
                    />
                </div>

                <div className="text-center mb-6">
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                        Restablecer Contraseña
                    </h1>

                    <p className="text-gray-600 text-base max-w-md mx-auto">
                        Ingresa tu nueva contraseña para acceder a Kinal Sports
                    </p>
                </div>

                {!token ? (
                    <div className="text-center py-4">
                        <p className="text-red-600 font-semibold mb-4">
                            Token de recuperación faltante o no válido.
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="text-main-blue font-medium hover:underline"
                        >
                            Ir al Inicio de Sesión
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-800 mb-1.5">
                                Nueva Contraseña
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                disabled={isLoading}
                                {...register("newPassword", {
                                    required: "La contraseña es obligatoria",
                                    minLength: {
                                        value: 8,
                                        message: "La contraseña debe tener al menos 8 caracteres"
                                    }
                                })}
                            />
                            {errors.newPassword && (
                                <p className="text-red-600 text-xs mt-1">
                                    {errors.newPassword.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-800 mb-1.5">
                                Confirmar Contraseña
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                disabled={isLoading}
                                {...register("confirmPassword", {
                                    required: "Debes confirmar la contraseña",
                                    validate: value => 
                                        value === newPassword || "Las contraseñas no coinciden"
                                })}
                            />
                            {errors.confirmPassword && (
                                <p className="text-red-600 text-xs mt-1">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-main-blue hover:opacity-90 text-white font-medium py-2.5 px-4 rounded-lg
                                        transition-colors duration-200 text-sm disabled:opacity-50 cursor-pointer"
                        >
                            {isLoading ? "Guardando..." : "Restablecer Contraseña"}
                        </button>

                        <p className="text-center text-sm">
                            <button
                                type="button"
                                disabled={isLoading}
                                onClick={() => navigate("/")}
                                className="text-main-blue hover:underline disabled:opacity-50 cursor-pointer"
                            >
                                Volver al Iniciar Sesión
                            </button>
                        </p>
                    </form>
                )}
            </div>
        </div>
    )
}
