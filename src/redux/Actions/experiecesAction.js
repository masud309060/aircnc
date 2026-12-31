import { 
  FETCH_EXPERIENCES_FAILURE, 
  FETCH_EXPERIENCES_REQUEST, 
  FETCH_EXPERIENCES_SUCCESS 
} from "../Types"

const fetchExperiencesRequest = () => {
  return {
    type: FETCH_EXPERIENCES_REQUEST,
  }
}

const fetchExperiencesSuccess = (experiences) => {
  return {
    type: FETCH_EXPERIENCES_SUCCESS,
    payload: experiences.data
  }
}

const fetchExperiencesFailure = (error) => {
  return {
    type: FETCH_EXPERIENCES_FAILURE,
    payload: error
  }
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const fetchExperiences = () => {
  return async (dispatch) => {
    dispatch(fetchExperiencesRequest())
    try {
      const res = await fetch(`${API_URL}/api/experiences`)
      const data = await res.json()
      dispatch(fetchExperiencesSuccess(data))
    } catch (error) {
      dispatch(fetchExperiencesFailure(error.message))
    }
  }
}
