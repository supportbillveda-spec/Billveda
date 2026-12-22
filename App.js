import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  // Apni hosted URL ya local asset yahan use kar sakte hain
  // Sabse reliable: GitHub Pages ya Firebase Hosting URL
  const APP_URL = 'https://YOUR_GITHUB_USERNAME.github.io/billveda-app/billveda.html';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5E4AE3" />
      <WebView
        source={{ uri: APP_URL }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowFileAccess={true}
        allowUniversalAccessFromFileURLs={true}
        mixedContentMode="always"
        setSupportMultipleWindows={false}
        onShouldStartLoadWithRequest={(request) => {
          // WhatsApp / tel / mailto links ko bahar open karne ke liye
          if (
            request.url.startsWith('https://wa.me/') ||
            request.url.startsWith('tel:') ||
            request.url.startsWith('mailto:')
          ) {
            return false;
          }
          return true;
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5E4AE3',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  webview: {
    flex: 1,
  },
});
const APP_URL = 'https://<aapka-username>.github.io/<repo-name>/billveda.html';
