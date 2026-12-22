process.env.EXPO_PUBLIC_API_URL = 'https://api.test';

// The audio player is native. Nothing here listens.
jest.mock('expo-audio', () => ({ createAudioPlayer: () => ({ play() {}, pause() {}, seekTo: async () => {} }), setAudioModeAsync: async () => {} }));
jest.mock('react-native-audio-api', () => jest.requireActual('react-native-audio-api/mock'));
