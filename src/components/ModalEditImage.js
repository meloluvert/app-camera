import { StyleSheet, TouchableOpacity, Modal, View, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useRef } from "react";

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Gesture, GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { ColorSpace, useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import StickerPicker from "./StickerPicker";
import Sticker from "./Sticker"; // Certifique-se de que o import está correto

import { captureRef } from "react-native-view-shot";

import * as MediaLibrary from "expo-media-library"

const { width, height } = Dimensions.get("screen");

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

export default function ModalEditImage({ image, imageMirror, visible, onClose }) {
    const imageRef = useRef()
    const [modalSticker, setmodalSticker] = useState(false);
    const [selectedSticker, setSelectedSticker] = useState();

    const startScale = useSharedValue(1);
    const scale = useSharedValue(1);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const startAngle = useSharedValue(0);
    const angle = useSharedValue(0);

    const pinch = Gesture.Pinch()
        .onStart(() => { startScale.value = scale.value })
        .onUpdate((event) => {
            scale.value = clamp(startScale.value * event.scale, 0.3, 8);
        });

    const drag = Gesture.Pan().onChange((event) => {
        translateX.value += event.changeX / scale.value;
        translateY.value += event.changeY / scale.value;
    });

    const rotation = Gesture.Rotation().onStart(() => {
        startAngle.value = angle.value;
    }).onUpdate((event) => {
        angle.value = startAngle.value + event.rotation;
    });

    const gestures = Gesture.Simultaneous(rotation, pinch, drag);

    const imageAnimatedStyles = useAnimatedStyle(() => ({
        transform: [
            { scaleX: imageMirror },
            { scale: scale.value },
            { translateX: imageMirror === -1 ? -translateX.value : translateX.value },
            { translateY: translateY.value },
            { rotate: imageMirror === -1 ? `${-angle.value}rad` : `${angle.value}rad` }
        ]
    }));


    async function saveImage() {
        try{
        const data = await captureRef(imageRef,{quality:1})
        await MediaLibrary.saveToLibraryAsync(data);

        if(data){
            alert("a imagem foi salva!")
        }}catch(err){
            console.log(err)
        }
    }
    return (
        <Modal visible={visible} animationType="slide">
            <GestureHandlerRootView style={{ flex: 1, backgroundColor: 'black' }}>
                <SafeAreaView style={styles.container}>
                    <View style={styles.imageArea} ref={imageRef}>
                        <GestureDetector gesture={gestures}>
                            <Animated.Image
                                source={{ uri: image.uri }}
                                style={[
                                    {
                                        width: image.width * height / image.height,
                                        height: height,
                                    },
                                    imageAnimatedStyles
                                ]}
                            />
                        </GestureDetector>

                        {selectedSticker && <Sticker stickerSource={selectedSticker} />}
                    </View>

                    <View style={styles.buttonContainerModal}>
                        <TouchableOpacity style={styles.buttonModal} onPress={onClose}>
                            <MaterialIcons size={36} name="close" color={"white"} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.buttonContainerModal2}>
                        <TouchableOpacity style={styles.buttonModal} onPress={() => setmodalSticker(true)}>
                            <MaterialIcons size={36} name="filter-frames" color={"white"} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.buttonModal} onPress={() => setSelectedSticker(null)}>
                            <MaterialIcons size={36} name="delete" color={"white"} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.buttonModal} onPress={saveImage}>
                            <MaterialIcons size={36} name="download" color={"white"} />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>

                <StickerPicker
                    isVisible={modalSticker}
                    onClose={() => setmodalSticker(false)}
                    onSelect={setSelectedSticker}
                />
            </GestureHandlerRootView>
        </Modal>
    );
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000000",
    },
    imageArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: "center",
        overflow: "hidden",
    },
    buttonContainerModal: {
        position: 'absolute',
        top: 10,
        left: 10,
    },
    buttonContainerModal2: {
        position: 'absolute',
        bottom: 20,
        right: 10,
        flexDirection: "row",
        gap: 10,
    },
    buttonModal: {
        alignItems: 'center',
        backgroundColor: '#4e4e4e',
        padding: 8,
        borderRadius: 8,
    },
});