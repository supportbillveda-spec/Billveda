import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar, Platform, Linking } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const APP_URL = 'https://supportbillveda-spec.github.io/Billveda/?v=99';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5E4AE3" />
      <WebView
        source={{ uri: APP_URL }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        cacheEnabled={false}
        allowFileAccess={true}
        allowUniversalAccessFromFileURLs={true}
        mixedContentMode="always"
        setSupportMultipleWindows={false}
        startInLoadingState={true}
        onShouldStartLoadWithRequest={(request) => {
          // WhatsApp / tel / mailto links ko bahar open karne ke liye
          if (
            request.url.startsWith('https://wa.me/') ||
            request.url.startsWith('tel:') ||
            request.url.startsWith('mailto:')
          ) {
            Linking.openURL(request.url).catch(() => {});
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
