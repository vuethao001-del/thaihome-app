import { GoogleAuthProvider, createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth'
import { auth, db, firebaseReady } from './firebase'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'

const googleProvider = new GoogleAuthProvider()

export async function signIn(email: string, password: string) {
  if (!firebaseReady) throw new Error('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local.')
  return signInWithEmailAndPassword(auth, email, password)
}

export async function signUp(email: string, password: string, displayName: string) {
  if (!firebaseReady) throw new Error('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local.')
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(credential.user, { displayName })
  await setDoc(doc(db, 'users', credential.user.uid), { email, displayName, role: 'customer', createdAt: serverTimestamp() }, { merge: true })
  await sendEmailVerification(credential.user)
  return credential
}

export async function signInWithGoogle() {
  if (!firebaseReady) throw new Error('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local.')
  const credential = await signInWithPopup(auth, googleProvider)
  await setDoc(doc(db, 'users', credential.user.uid), { email: credential.user.email, displayName: credential.user.displayName, role: 'customer', updatedAt: serverTimestamp() }, { merge: true })
  return credential
}

export async function resetPassword(email: string) {
  if (!firebaseReady) throw new Error('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local.')
  return sendPasswordResetEmail(auth, email)
}

export { signOut }
