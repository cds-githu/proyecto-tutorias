import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../context/AuthContext";
import "../styles/LoginStyle.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    rol: "tutor"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (formData.password !== formData.confirmPassword) {
      Swal.fire({ icon: "error", title: "Error", text: "Las contraseñas no coinciden" });
      setIsSubmitting(false);
      return;
    }

    if (formData.password.length < 6) {
      Swal.fire({ icon: "error", title: "Error", text: "La contraseña debe tener al menos 6 caracteres" });
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await auth.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        rol: formData.rol
      });

      if (res.success) {
        Swal.fire({
          icon: "success",
          title: "Registro exitoso",
          text: "Tu cuenta ha sido creada correctamente",
          timer: 1500,
          showConfirmButton: false
        });

        setTimeout(() => navigate("/login"), 1400);
      } else {
        Swal.fire({ icon: "error", title: "Error", text: res.error || "Error al registrar usuario" });
      }
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: error.message || "Error de conexión" });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="login-wrapper">
      <div className="login-background"></div>

      <div className="login-container">
        <div className="login-header">
          <h2>Crear Cuenta</h2>
          <p>Regístrate para acceder al sistema</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {/* Nombre */}
          <div className="form-group">
            <label>Nombre Completo</label>
            <input
              type="text"
              name="name"
              placeholder="Juan Pérez"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Correo Electrónico</label>
            <input
              type="email"
              name="email"
              placeholder="tu@correo.com"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Rol */}
          <div className="form-group">
            <label>Rol</label>
            <select
              name="rol"
              value={formData.rol}
              onChange={handleChange}
              disabled={isSubmitting}
              className="custom-select"
            >
              <option value="tutor">Tutor</option>
              <option value="coordinacion">Coordinación</option>
              <option value="jefeDivision">Jefe de División</option>
              <option value="docenteAsesor">Docente Asesor</option>
            </select>
          </div>

          {/* Contraseña */}
          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Confirmación */}
          <div className="form-group">
            <label>Confirmar contraseña</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Creando cuenta...
              </>
            ) : (
              "Crear cuenta"
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>
            ¿Ya tienes una cuenta?{" "}
            <Link to="/login" className="register-link">
              Inicia sesión aquí
            </Link>
          </p>

          <Link to="/" className="btn-volver">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
