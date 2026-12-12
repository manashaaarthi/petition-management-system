import {
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from './firebase.js'
import { read } from './mockStore.js'
import { OFFICERS } from '../workflow/departments.js'

const SESSION = 'pms.session.v1'
const LOCAL_PROFILES = 'pms.citizen-profiles.v1'
const strip = ({ password, ...rest }) => rest // eslint-disable-line no-unused-vars

function firebaseMessage(error) {
  if (error.code === 'auth/email-already-in-use') return 'An account with this email already exists. Please log in.'
  if (error.code === 'auth/invalid-email') return 'Enter a valid email address.'
  if (error.code === 'auth/weak-password') return 'Password must be at least 6 characters.'
  if (error.code === 'auth/invalid-credential') return 'Email or password is incorrect.'
  return error.message || 'Authentication failed. Please try again.'
}

function localProfiles() {
  const raw = localStorage.getItem(LOCAL_PROFILES)
  if (!raw) return {}
  const profiles = JSON.parse(raw)
  if (!profiles || typeof profiles !== 'object' || Array.isArray(profiles)) {
    throw new Error('Locally saved profile data is invalid. Clear this app’s site data and sign in again.')
  }
  return profiles
}

function saveLocalPhone(uid, phone) {
  const profiles = localProfiles()
  profiles[uid] = { phone }
  localStorage.setItem(LOCAL_PROFILES, JSON.stringify(profiles))
}

function localPhone(uid) {
  return localProfiles()[uid]?.phone || ''
}

export function currentUser() {
  try {
    const user = JSON.parse(localStorage.getItem(SESSION))
    if (user?.role === 'admin' || user?.role === 'officer') return user
  } catch {
    // Ignore an invalid legacy session and start signed out.
  }
  localStorage.removeItem(SESSION)
  return null
}

function startMock(role, user) {
  const session = { ...strip(user), role }
  localStorage.setItem(SESSION, JSON.stringify(session))
  return session
}

async function citizenProfile(firebaseUser) {
  return {
    id: firebaseUser.uid,
    name: firebaseUser.displayName || '',
    email: firebaseUser.email || '',
    phone: localPhone(firebaseUser.uid),
    role: 'citizen',
  }
}

export function observeUser(onUser, onError) {
  let latestRequest = 0
  return onAuthStateChanged(auth, async (firebaseUser) => {
    const request = ++latestRequest
    try {
      const user = firebaseUser ? await citizenProfile(firebaseUser) : currentUser()
      if (request === latestRequest) onUser(user)
    } catch (error) {
      if (request === latestRequest) onError(error)
    }
  }, onError)
}

export async function login(role, email, password) {
  const normalizedEmail = email.trim().toLowerCase()

  if (role === 'citizen') {
    localStorage.removeItem(SESSION)
    try {
      const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password)
      const profile = await citizenProfile(credential.user)
      return profile
    } catch (error) {
      throw new Error(firebaseMessage(error))
    }
  }

  const database = read()
  const pool = role === 'admin' ? database.admins : role === 'officer' ? OFFICERS : []
  const user = pool.find((entry) => entry.email.toLowerCase() === normalizedEmail && entry.password === password)
  if (!user) throw new Error('Email or password is incorrect.')

  await signOut(auth)
  return startMock(role, user)
}

export async function registerCitizen({ name, email, phone, password }) {
  localStorage.removeItem(SESSION)
  let credential

  try {
    credential = await createUserWithEmailAndPassword(auth, email.trim().toLowerCase(), password)
    const cleanName = name.trim()
    const cleanPhone = phone.trim()
    await updateProfile(credential.user, { displayName: cleanName })
    saveLocalPhone(credential.user.uid, cleanPhone)
    return {
      id: credential.user.uid,
      name: cleanName,
      email: credential.user.email,
      phone: cleanPhone,
      role: 'citizen',
    }
  } catch (error) {
    if (credential?.user) {
      try {
        await deleteUser(credential.user)
      } catch (cleanupError) {
        throw new Error(`Profile saving failed: ${firebaseMessage(error)} The new Authentication account could not be removed: ${cleanupError.message}`)
      }
    }
    throw new Error(firebaseMessage(error))
  }
}

export async function logout() {
  localStorage.removeItem(SESSION)
  await signOut(auth)
}
