import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { LocalNotifications } from '@capacitor/local-notifications';
import { App } from '@capacitor/app';

window.OptiLifeSpeech = SpeechRecognition;
window.OptiLifeLocalNotifications = LocalNotifications;
window.OptiLifeCapacitorApp = App;

window.Capacitor = window.Capacitor || {};
window.Capacitor.Plugins = window.Capacitor.Plugins || {};
window.Capacitor.Plugins.SpeechRecognition = SpeechRecognition;
window.Capacitor.Plugins.LocalNotifications = LocalNotifications;
window.Capacitor.Plugins.App = App;
window.dispatchEvent(new Event('optilife:capacitor-ready'));

try {
  if (window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
    App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) window.dispatchEvent(new Event('optilife:resume'));
    }).catch(error => console.error('[OptiLife] App lifecycle listener failed', error));
  }
} catch (error) {
  console.error('[OptiLife] App lifecycle listener failed', error);
}
