import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import Toast from '../utils/Toast';

export function createNewUser(payload, img) {
  let _obj = payload;

  return new Promise((resolve, reject) => {
    auth()
      .createUserWithEmailAndPassword(_obj.email.toLowerCase(), _obj.password)
      .then(user => {
        if (user) {
          _obj.userId = user?.user?.uid;

          if (img !== '') {
            let filePath = img;
            if (Object.keys(filePath).length !== 0) {
              console.log('Uploading ...');
              // const imageName = getUniqueId();
              const imageName = filePath.name;
              const imagePath = 'profile_images/' + imageName + '.jpg';

              let reference = storage().ref(imagePath);
              let task = reference.putFile(filePath.uri);

              // task.on('state_changed', taskSnapshot => {
              //   console.log(
              //     `${taskSnapshot.bytesTransferred} transferred out of ${task.totalBytes}`,
              //   );
              // });

              task
                .then(async () => {
                  console.log('Image uploaded to the bucket!');
                  const mDownloadUrl = await storage()
                    .ref(imagePath)
                    .getDownloadURL();

                  _obj.profileImage = mDownloadUrl;
                  firestore()
                    .collection('Users')
                    .doc(_obj.userId)
                    .set(_obj)
                    .then(() => {
                      console.log('Created Successfully');
                      resolve(true);
                    });
                })
                .catch(e => {
                  console.log('uploading image error => ', e);
                  Toast('Register Failed');
                  resolve(false);
                });
            }
          } else {
            firestore()
              .collection('Users')
              .doc(_obj.userId)
              .set(_obj)
              .then(() => {
                console.log('Created Successfully');
                resolve(true);
              });
          }
        }
      })
      .catch(error => {
        if (error.code === 'auth/email-already-in-use') {
          Toast('That email address is already in use!');
          resolve(false);
        } else {
          Toast('Password must be at least 6 numbers');
          resolve(false);
        }
      });
  });
}

// export const addNumbers = (a, b) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve(a + b);
//     }, 3000);
//   });
// };
