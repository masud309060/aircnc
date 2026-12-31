import {
  SIGN_IN_WITH_GOOGLE,
  SIGN_IN_WITH_EMAIL_AND_PASSWORD,
  SIGN_IN_WITH_EMAIL_AND_PASSWORD_FAILURE,
  SIGN_UP_WITH_EMAIL_AND_PASSWORD,
  SIGN_UP_WITH_EMAIL_AND_PASSWORD_FAILURE,
  SIGN_OUT,
  AUTH_STATE_CHANGE,
  AUTH_REQUEST,
  CLEAR_AUTH_ERROR,
} from "../Types.js";

const initialState = {
  user: [],
  authorise: false,
  loading: false,
  error: "",
};

export const authenticationReducers = (state = initialState, action) => {
  switch (action.type) {
    case AUTH_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case CLEAR_AUTH_ERROR:
      return {
        ...state,
        error: "",
      };
    case SIGN_IN_WITH_GOOGLE:
      return {
        ...state,
        user: action.payload.user,
        authorise: action.payload.authorise,
        error: action.payload.error,
        loading: false,
      };
    case SIGN_UP_WITH_EMAIL_AND_PASSWORD:
      return {
        ...state,
        user: action.payload.user,
        error: action.payload.error,
        authorise: action.payload.authorise,
        loading: false,
      };
    case SIGN_UP_WITH_EMAIL_AND_PASSWORD_FAILURE:
      return {
        ...state,
        user: [],
        error: action.payload.error,
        authorise: action.payload.authorise,
        loading: false,
      };
    case SIGN_IN_WITH_EMAIL_AND_PASSWORD:
      return {
        ...state,
        user: action.payload.user,
        error: "",
        authorise: action.payload.authorise,
        loading: false,
      };
    case SIGN_IN_WITH_EMAIL_AND_PASSWORD_FAILURE:
      return {
        ...state,
        user: [],
        error: action.payload.error,
        authorise: action.payload.authorise,
        loading: false,
      };
    case SIGN_OUT:
      return {
        ...state,
        user: action.payload.user,
        error: action.payload.error,
        authorise: action.payload.authorise,
        loading: false,
      };
    case AUTH_STATE_CHANGE:
      return {
        ...state,
        user: action.payload.user,
        authorise: action.payload.authorise,
        loading: false,
      };
    default:
      return state;
  }
};
