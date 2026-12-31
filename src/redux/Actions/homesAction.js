import { 
  FETCH_HOMES_REQUEST, 
  FETCH_HOMES_SUCCESS,
  FETCH_HOMES_FAILURE
} from "../Types"

const fetchHomesRequest = () => {
  return {
    type: FETCH_HOMES_REQUEST
  }
}

const fetchHomesSuccess = (homes) => {
  return {
    type: FETCH_HOMES_SUCCESS,
    payload: homes.data
  }
}

const fetchHomesFailure = (error) => {
  return {
    type: FETCH_HOMES_FAILURE,
    payload: error
  }
}


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const fetchHomes = () => {
  return async (dispatch) => {
    dispatch(fetchHomesRequest())
    try {
      const res = await fetch(`${API_URL}/api/homes`)
      const data = await res.json()
      dispatch(fetchHomesSuccess(data))
    } catch (e) {
      dispatch(fetchHomesFailure(e.message))
    }
  }
}