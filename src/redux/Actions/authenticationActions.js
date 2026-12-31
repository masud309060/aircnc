import {
  signInWithPopup,
  updateProfile,
  createUserWithEmailAndPassword as firebaseCreateUserWithEmailAndPassword,
  signInWithEmailAndPassword as firebaseSignInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { GoogleAuthProvider, auth } from '../firebase.config';
import {
  SIGN_IN_WITH_EMAIL_AND_PASSWORD,
  SIGN_IN_WITH_EMAIL_AND_PASSWORD_FAILURE,
  SIGN_IN_WITH_GOOGLE,
  SIGN_UP_WITH_EMAIL_AND_PASSWORD,
  SIGN_UP_WITH_EMAIL_AND_PASSWORD_FAILURE,
  SIGN_OUT,
  AUTH_STATE_CHANGE,
  AUTH_REQUEST,
  CLEAR_AUTH_ERROR,
} from '../Types.js';

const formatAuthError = (error) => {
  const code = error?.code || '';
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Invalid email or password. Please check your credentials.';
  }
  if (code === 'auth/weak-password') {
    return 'Password should be at least 6 characters.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Google sign-in popup was closed before completing.';
  }
  return error?.message || 'Authentication failed. Please try again.';
};

export const clearAuthError = () => ({ type: CLEAR_AUTH_ERROR });

export const singInWithGoogle = () => {
  return async (dispatch) => {
    dispatch({ type: AUTH_REQUEST });
    try {
      const result = await signInWithPopup(auth, GoogleAuthProvider);
      dispatch({
        type: SIGN_IN_WITH_GOOGLE,
        payload: {
          user: result.user,
          error: '',
          authorise: true,
        },
      });
    } catch (err) {
      dispatch({
        type: SIGN_IN_WITH_GOOGLE,
        payload: {
          user: [],
          error: formatAuthError(err),
          authorise: false,
        },
      });
    }
  };
};

export const signUpnWithEmailAndPassword = (name, email, password) => {
  return async (dispatch) => {
    dispatch({ type: AUTH_REQUEST });
    try {
      const data = await firebaseCreateUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      if (name && data.user) {
        await updateProfile(data.user, { displayName: name });
      }
      dispatch({
        type: SIGN_UP_WITH_EMAIL_AND_PASSWORD,
        payload: {
          user: { ...data.user, displayName: name || data.user.displayName },
          error: '',
          authorise: true,
        },
      });
    } catch (error) {
      dispatch({
        type: SIGN_UP_WITH_EMAIL_AND_PASSWORD_FAILURE,
        payload: {
          user: [],
          error: formatAuthError(error),
          authorise: false,
        },
      });
    }
  };
};

export const signInWithEmailAndPassword = (email, password) => {
  return async (dispatch) => {
    dispatch({ type: AUTH_REQUEST });
    try {
      const data = await firebaseSignInWithEmailAndPassword(
        auth,
        email,
        password
      );
      dispatch({
        type: SIGN_IN_WITH_EMAIL_AND_PASSWORD,
        payload: {
          user: data.user,
          error: '',
          authorise: true,
        },
      });
    } catch (error) {
      dispatch({
        type: SIGN_IN_WITH_EMAIL_AND_PASSWORD_FAILURE,
        payload: {
          user: [],
          error: formatAuthError(error),
          authorise: false,
        },
      });
    }
  };
};

export const signOut = () => {
  return (dispatch) => {
    firebaseSignOut(auth)
      .then(() => {
        dispatch({
          type: SIGN_OUT,
          payload: {
            user: [],
            authorise: false,
            error: '',
          },
        });
      })
      .catch((error) => {
        alert(error.message);
      });
  };
};

export const authStateChange = () => {
  return (dispatch) => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch({
          type: AUTH_STATE_CHANGE,
          payload: {
            user: user,
            authorise: true,
          },
        });
      } else {
        dispatch({
          type: AUTH_STATE_CHANGE,
          payload: {
            user: [],
            authorise: false,
          },
        });
      }
    });
  };
};
