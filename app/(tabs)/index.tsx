import React, { useState } from 'react';
import { View, Image, Button, StyleSheet, Alert, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

export default function HomeScreen() {
  // 設定一個狀態來存圖片的路徑，TypeScript 寫法稍微嚴謹一點
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const pickImage = async () => {
    // 1. 請求相簿權限
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert("需要權限", "我們需要讀取相簿的權限才能選取圖片喔！");
      return;
    }

    // 2. 開啟相簿選取圖片
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1], // 我設成 1:1 正方形，你也可以改成 [4, 3]
      quality: 1,
    });

    // 3. 如果沒取消，就把圖片網址存進變數
    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>圖片選取作業</Text>

      {/* 圖片顯示區域 */}
      <View style={styles.imageContainer}>
        {selectedImage ? (
          <Image source={{ uri: selectedImage }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>尚未選取圖片</Text>
          </View>
        )}
      </View>

      {/* 按鈕 */}
      <View style={styles.buttonContainer}>
        <Button title="點我選取圖片" onPress={pickImage} color="#2196F3" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  imageContainer: {
    width: 280,
    height: 280,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    backgroundColor: '#fafafa',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    alignItems: 'center',
  },
  placeholderText: {
    color: '#aaa',
  },
  buttonContainer: {
    marginTop: 40,
    width: 200,
  },
});