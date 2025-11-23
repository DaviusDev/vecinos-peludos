// app/services/authService.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebaseConfig";

// Tipo para datos de registro
export interface RegisterData {
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  password: string;
}

// Tipo para datos de login
export interface LoginData {
  email: string;
  password: string;
}

// Servicio de registro
export const registerUser = async (data: RegisterData): Promise<User> => {
  try {
    // Crear usuario en Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

    const user = userCredential.user;

    // Actualizar el perfil con el nombre
    await updateProfile(user, {
      displayName: data.nombre,
    });

    // Guardar información adicional en Firestore
    await setDoc(doc(db, "users", user.uid), {
      nombre: data.nombre,
      email: data.email,
      telefono: data.telefono,
      direccion: data.direccion,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return user;
  } catch (error: any) {
    console.error("Error en registro:", error);
    throw handleAuthError(error);
  }
};

// Servicio de login
export const loginUser = async (data: LoginData): Promise<User> => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );
    return userCredential.user;
  } catch (error: any) {
    console.error("Error en login:", error);
    throw handleAuthError(error);
  }
};

// Servicio de logout
export const logoutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error: any) {
    console.error("Error en logout:", error);
    throw new Error("Error al cerrar sesión");
  }
};

// Manejador de errores de Firebase Auth
const handleAuthError = (error: any): Error => {
  let message = "Error desconocido";

  switch (error.code) {
    case "auth/email-already-in-use":
      message = "Este correo electrónico ya está registrado";
      break;
    case "auth/invalid-email":
      message = "Correo electrónico inválido";
      break;
    case "auth/operation-not-allowed":
      message = "Operación no permitida";
      break;
    case "auth/weak-password":
      message = "La contraseña es muy débil (mínimo 6 caracteres)";
      break;
    case "auth/user-disabled":
      message = "Esta cuenta ha sido deshabilitada";
      break;
    case "auth/user-not-found":
      message = "Usuario no encontrado";
      break;
    case "auth/wrong-password":
      message = "Contraseña incorrecta";
      break;
    case "auth/too-many-requests":
      message = "Demasiados intentos fallidos. Intenta más tarde";
      break;
    case "auth/network-request-failed":
      message = "Error de conexión. Verifica tu internet";
      break;
    default:
      message = error.message || "Error en la autenticación";
  }

  return new Error(message);
};

// Agregar al final de services/authService.ts
import { onAuthStateChanged } from "firebase/auth";
import { getDoc, updateDoc } from "firebase/firestore";

// Obtener datos del usuario desde Firestore
export const getUserData = async (userId: string) => {
  try {
    const userDoc = await getDoc(doc(db, "users", userId));

    if (userDoc.exists()) {
      return {
        id: userId,
        ...userDoc.data(),
      };
    } else {
      throw new Error("Usuario no encontrado");
    }
  } catch (error: any) {
    console.error("Error obteniendo datos del usuario:", error);
    throw new Error("Error al obtener los datos del usuario");
  }
};

// Obtener usuario actual
export const getCurrentUser = () => {
  return auth.currentUser;
};

// Observar cambios en el estado de autenticación
export const onAuthStateChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Actualizar datos del usuario en Firestore
export const updateUserData = async (userId: string, data: Partial<any>) => {
  try {
    await updateDoc(doc(db, "users", userId), {
      ...data,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error actualizando usuario:", error);
    throw new Error("Error al actualizar los datos");
  }
};
