import { CameraView, CameraType, useCameraPermissions, } from 'expo-camera';
import { useRef, useState } from 'react';
import { Button, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import ModalEditImage from './src/components/ModalEditImage';
import { takePictureAsync } from "expo-camera"
import { advanceAnimationByFrame } from 'react-native-reanimated';
import * as ImagePicker from "expo-image-picker"
import StickerPicker from './src/components/StickerPicker';
export default function App() {
  const [facing, setFacing] = useState('front');
  const [open, setOpen] = useState(true);
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [image, setImage] = useState()

  const [imageMirror, setImageMirror] = useState(-1)

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Para utilizar essse aplicativo, autorize a câmera</Text>
        <Button onPress={requestPermission} title="Habilite a câmera" />
      </View>
    );
  }

  async function pickImage() {
    let media = await ImagePicker.launchImageLibraryAsync({
      quality: 1,
    })
    setImageMirror(1)
    if (!media.canceled) {
      setImage(media.assets[0])
      setOpen(true)
    }
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  async function takePhoto() {
    setImageMirror(facing === 'front' ? -1 : 1)
    if (cameraRef) {
      const photo = await cameraRef.current.takePictureAsync();
      
      setImage(photo)
    setOpen(true)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" barStyle={'light-content'} />
      <View style={styles.cameraContainer}>
        <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={pickImage}>
              <MaterialIcons name="collections" size={24} color="white" style />
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonPhoto} onPress={takePhoto}>
              <View style={styles.buttonPhotoInterior}>


              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
              <MaterialIcons name="flip-camera-android" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>
      {image && <ModalEditImage image={image} visible={open} imageMirror={imageMirror} onClose={() => { setOpen(false); setImage() } }/>}
  
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  cameraContainer: {
    flex: 1,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    overflow: 'hidden',

  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 50,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    padding: 16,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  button: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 8, borderRadius: 8,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  buttonPhoto: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
    borderColor: '#5a5555',
    borderWidth: 2,
  },
  buttonPhotoInterior: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',

  },
});