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
} from '../Types.js';

export const singInWithGoogle = () => {
  return (dispatch) => {
    signInWithPopup(auth, GoogleAuthProvider)
      .then((result) => {
        const userData = result.user;
        dispatch({
          type: SIGN_IN_WITH_GOOGLE,
          payload: {
            user: userData,
            error: '',
            authorise: true,
          },
        });
      })
      .catch((err) => {
        dispatch({
          type: SIGN_IN_WITH_GOOGLE,
          payload: {
            user: null,
            error: err.message,
            authorise: false,
          },
        });
      });
  };
};

const updateDisplayName = (name) => {
  const user = auth.currentUser;
  if (!user) return;
  updateProfile(user, {
    displayName: name,
  })
    .then(function () {
      // Update successful.
    })
    .catch(function (error) {
      // An error happened.
    });
};

export const signUpnWithEmailAndPassword = (name, email, password) => {
  return (dispatch) => {
    firebaseCreateUserWithEmailAndPassword(auth, email, password)
      .then((data) => {
        const user = data.user;
        dispatch({
          type: SIGN_UP_WITH_EMAIL_AND_PASSWORD,
          payload: {
            user: user,
            error: '',
            authorise: true,
          },
        });
        updateDisplayName(name);
      })
      .catch((error) => {
        dispatch({
          type: SIGN_UP_WITH_EMAIL_AND_PASSWORD_FAILURE,
          payload: {
            user: [],
            error: error.message,
            authorise: false,
          },
        });
      });
  };
};

export const signInWithEmailAndPassword = (email, password) => {
  return (dispatch) => {
    firebaseSignInWithEmailAndPassword(auth, email, password)
      .then((data) => {
        const user = data.user;
        dispatch({
          type: SIGN_IN_WITH_EMAIL_AND_PASSWORD,
          payload: {
            user: user,
            error: '',
            authorise: true,
          },
        });
      })
      .catch((error) => {
        dispatch({
          type: SIGN_IN_WITH_EMAIL_AND_PASSWORD_FAILURE,
          payload: {
            user: [],
            error: error.message,
            authorise: false,
          },
        });
      });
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
