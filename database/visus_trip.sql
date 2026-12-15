
-- =========================================================
-- Visus Trip · Fase 3 · Base de datos (MySQL / MariaDB en XAMPP)
-- Tablas: usuarios y alertas (entidad principal)
-- =========================================================

CREATE DATABASE IF NOT EXISTS visus_trip
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE visus_trip;

-- Usuarios que pueden iniciar sesión
CREATE TABLE IF NOT EXISTS usuarios (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    nombre     VARCHAR(100) NOT NULL,
    usuario    VARCHAR(50) NOT NULL UNIQUE,
    clave      VARCHAR(255) NOT NULL,
    creado_en  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB;

-- Alertas de viaje de cada usuario
CREATE TABLE IF NOT EXISTS alertas (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id   INT NOT NULL,
    origen       VARCHAR(60) NOT NULL,
    destino      VARCHAR(100) NOT NULL,
    fecha        DATE NULL,
    tipo         VARCHAR(20) NOT NULL DEFAULT 'vuelo',
    comentarios  TEXT NULL,
    creado_en    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_alertas_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
        ON DELETE CASCADE
) ENGINE = InnoDB;

-- Usuario de PRUEBA (no es una contraseña real)
-- usuario: demo · contraseña: Demo2026!
INSERT INTO usuarios (nombre, usuario, clave)
VALUES ('Usuario Demo', 'demo', '$2y$10$KCr/O5UhIvrfppat6g8a/u/.ielhMTqh.41tPFqmIvqV1lk8DvSGO');

-- Alertas de ejemplo para el usuario de prueba
INSERT INTO alertas (usuario_id, origen, destino, fecha, tipo, comentarios)
VALUES
(1, 'Santo Domingo (SDQ)', 'Madrid', '2027-06-15', 'vuelo', 'Viaje de vacaciones'),
(1, 'Santiago (STI)', 'Orlando', '2027-08-20', 'vuelo_hotel', 'Viaje en familia');
