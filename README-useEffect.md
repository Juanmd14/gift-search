# Guía práctica: useEffect en React

## ¿Qué es useEffect?
`useEffect` es un hook de React que permite ejecutar código como efectos secundarios en componentes funcionales. Es útil para tareas como llamadas a APIs, suscripciones, manipulación del DOM, y sincronización de datos.

---


## Sintaxis básica
```jsx
import { useEffect } from 'react';

useEffect(() => {
  // Código a ejecutar
}, [dependencias]);
```

- El primer argumento es una función que contiene el efecto.
- El segundo argumento es un array de dependencias.

---

### ¿Qué es el array de dependencias?
El array de dependencias (`[dependencias]`) le indica a React cuándo debe volver a ejecutar el efecto:

- Si el array está vacío (`[]`), el efecto solo se ejecuta una vez al montar el componente.
- Si contiene variables o estados, el efecto se ejecuta cada vez que alguna de esas dependencias cambia.
- Si se omite el array, el efecto se ejecuta después de cada renderizado (esto suele ser una mala práctica).

**Ejemplo:**
```jsx
useEffect(() => {
  // Se ejecuta cada vez que 'count' cambia
}, [count]);
```

**Importante:**
Siempre incluye en el array todas las variables, props o estados que uses dentro del efecto y que puedan cambiar. Así evitas comportamientos inesperados y bugs difíciles de detectar.

---

## Ejemplo simple: Mostrar un mensaje en consola
```jsx
import { useEffect } from 'react';

function Ejemplo() {
  useEffect(() => {
    console.log('El componente se montó');
  }, []); // Se ejecuta solo una vez

  return <div>Hola Mundo</div>;
}
```

---

## Ejemplo con dependencias
```jsx
import { useState, useEffect } from 'react';

function Contador() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('El contador cambió:', count);
  }, [count]); // Se ejecuta cada vez que count cambia

  return (
    <button onClick={() => setCount(count + 1)}>
      Contar: {count}
    </button>
  );
}
```

---

## Limpieza de efectos (cleanup)
Cuando el efecto crea suscripciones, timers, o listeners, es importante limpiarlos:
```jsx
useEffect(() => {
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);

  return () => {
    clearInterval(timer); // Limpieza
  };
}, []);
```

---

## Buenas prácticas
- **Coloca solo las dependencias necesarias** en el array de dependencias.
- **Realiza la limpieza** de efectos para evitar fugas de memoria.
- **Evita efectos innecesarios**: no pongas lógica que no dependa de cambios de estado o props.
- **No modifiques el estado directamente dentro del efecto** sin una condición clara.

---

## Malas prácticas
- No limpiar suscripciones, timers o listeners.
- Usar efectos para lógica que debería estar en eventos (ej: onClick).
- Olvidar dependencias importantes en el array.

---

## ¿Para qué se usa?
- Llamadas a APIs (fetch)
- Suscripciones a servicios externos
- Manipulación del DOM
- Sincronización de datos

---

## Resumen visual
```jsx
useEffect(() => {
  // Efecto
  return () => {
    // Limpieza
  };
}, [dependencias]);
```

---

## Recursos adicionales
- [Documentación oficial de React](https://react.dev/reference/react/useEffect)
- [Guía de Hooks en React](https://es.react.dev/learn/state-a-components-memory)

---

¡Practica creando tus propios efectos y recuerda siempre limpiar los recursos!

---

## Ejemplo completo: Llamada a una API con limpieza


Este ejemplo muestra cómo usar `useEffect` para pedir datos a una API, manejar estados de carga y error, y limpiar el efecto si el componente se desmonta. Usamos `async/await` y `try/catch` para mayor claridad:

```jsx
import { useState, useEffect } from 'react';

function FetchUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController(); // Permite cancelar la petición
    setLoading(true);
    setError(null);

    // Definimos una función asíncrona para la petición
    const fetchUser = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1', {
          signal: controller.signal
        });
        if (!response.ok) throw new Error('Error en la respuesta');
        const data = await response.json();
        setUser(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();

    // Limpieza: aborta la petición si el componente se desmonta
    return () => {
      controller.abort();
    };
  }, []); // Solo se ejecuta al montar

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div>
      <h3>Usuario:</h3>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}
```

**Puntos clave:**
- Se usa `AbortController` para cancelar la petición si el componente se desmonta.
- Se manejan los estados de carga y error de forma clara con `try/catch` y `finally`.
- El array de dependencias vacío `[]` indica que el efecto solo se ejecuta al montar.

Este patrón es ideal para trabajar con APIs y evitar fugas de memoria en React.
