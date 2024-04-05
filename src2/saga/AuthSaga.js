import {call, put, select, take, takeLatest} from 'redux-saga/effects';
import {
  loginFailure,
  loginSuccess,
  setToken,
  signUpFailure,
  signUpSuccess,
} from '../redux/reducer/AuthReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import Toast from '../utils/Toast';
import {goBack} from '../utils/RootNaivgation';
import {createNewUser} from '../database/databse';

const getItems = state => state.AuthReducer;

export function* loginSaga(action) {
  // try {
  //   let response = yield call(
  //     postApi,
  //     'MemberLogin',
  //     action.payload,
  //     obj,
  //     header,
  //   );
  //   if (response.data.Status == 1) {
  //     yield put(loginSuccess(response.data));
  //   } else {
  //     yield put(loginFailure(response.data.ErrorMessage));
  //   }
  // } catch (error) {
  //   //console.log(error);
  //   yield put(loginFailure(error?.message));
  // }
}

function* getTokenSaga() {
  try {
    let token = yield call(AsyncStorage.getItem, constants.TOKEN);
    let id = yield call(AsyncStorage.getItem, constants.ID);
    let email = yield call(AsyncStorage.getItem, constants.EMAIL);

    if (token && id && email) {
      yield put(
        setToken({
          token: token,
          id: id,
          email: email,
        }),
      );
    } else {
      yield put(
        setToken({
          token: '',
          id: '',
          email: '',
        }),
      );
    }
  } catch (err) {
    yield put(
      setToken({
        token: '',
        id: '',
        email: '',
      }),
    );
  }
}

export function* signUpSaga(action) {
  let obj = {};
  obj.name = action.payload?.name;
  obj.contact = action.payload?.phone;
  obj.email = action.payload?.email.toLowerCase();
  obj.password = action.payload?.password;
  obj.gender = action.payload?.gender;
  obj.address = action.payload?.address;
  if (action.payload?.about) {
    obj.about = action.payload?.about;
  }

  let img = action.payload?.profileImage ? action.payload?.profileImage : '';

  try {
    let response = yield call(createNewUser, obj, img);

    if (response) {
      yield put(signUpSuccess('Success'));
      goBack();
    } else {
      yield put(signUpFailure('Failed'));
    }
  } catch (error) {
    //console.log(error);
    yield put(signUpFailure(error?.message));
  }
}

const watchFunction = [
  (function* () {
    yield takeLatest('Auth/getToken', getTokenSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/loginRequest', loginSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/signUpRequest', signUpSaga);
  })(),
];

export default watchFunction;
