import {createSlice} from '@reduxjs/toolkit';
import {navigate} from '../../utils/helpers/RootNaivgation';
const initialState = {
  status: '',
  isLoading: true,
  uid: '',
  email: '',
  token: '',
  error: '',
  loginResponse: {},
  signupResponse: {},
};

const AuthSlice = createSlice({
  name: 'Auth',
  initialState: initialState,
  reducers: {
    // GET TOKEN
    getToken(state, action) {
      state.status = action.type;
    },

    // SET TOKEN
    setToken(state, action) {
      state.status = action.type;
      state.token = action.payload?.token;
      state.uid = action.payload?.id;
      state.email = action.payload?.email;
      state.isLoading = false;
    },

    // LOGIN
    loginRequest(state, action) {
      state.status = action.type;
    },
    loginSuccess(state, action) {
      state.status = action.type;
      state.loginResponse = action.payload;
    },
    loginFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
    },

    // SIGN UP
    signUpRequest(state, action) {
      state.status = action.type;
    },
    signUpSuccess(state, action) {
      state.status = action.type;
      state.loginResponse = action.payload;
    },
    signUpFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
    },
  },
});

export const {
  // GET TOKEN
  getToken,

  // TOKEN
  setToken,

  // LOGIN
  loginRequest,
  loginSuccess,
  loginFailure,

  // SIGN UP
  signUpRequest,
  signUpSuccess,
  signUpFailure,

} = AuthSlice.actions;

export default AuthSlice.reducer;
