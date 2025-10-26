'use server';

import { firebaseAdmin } from '@/firebase/firebase-admin';
import { AuthErrorCodes } from 'firebase/auth';

const getErrorMessage = (error: any) => {
  if (typeof error.code === 'string') {
    switch (error.code) {
      case `auth/invalid-credential`:
      case `auth/wrong-password`:
      case `auth/user-not-found`:
        return 'Invalid email or password. Please try again.';
      case `auth/email-already-in-use`:
        return 'This email is already in use. Please try logging in.';
      case `auth/weak-password`:
        return 'The password is too weak. Please use at least 6 characters.';
      case `auth/invalid-email`:
        return 'Please enter a valid email address.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  }
  return 'An unexpected error occurred. Please try again.';
};

export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email and password are required.', success: false };
  }

  // This is a server action, but we are calling a client-side SDK method
  // which is not supported. We can't directly sign in a user from the server
  // without a custom token flow. The UI will optimistically redirect and
  // the client-side Firebase listener will handle the auth state.
  // The purpose of this action is to return a potential error message.
  
  // This is a placeholder for server-side validation if needed in the future.
  // For now, we rely on the client to attempt the sign-in and the listener to catch it.
  // The error handling will be based on what Firebase returns on the client.
  // In a real app, you would create a custom token here and send it to the client.

  return { error: null, success: true };
}

export async function signup(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email and password are required.', success: false };
  }

  // See comment in login action.
  return { error: null, success: true };
}

export async function anonymousLogin(prevState:any, formData: FormData) {
  // See comment in login action.
  return { error: null, success: true };
}
