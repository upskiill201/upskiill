process.env.EXPO_PUBLIC_API_URL = 'https://api.test';

// The audio player is native. Nothing here listens.
jest.mock('expo-audio', () => ({ createAudioPlayer: () => ({ play() {}, pause() {}, seekTo: async () => {} }), setAudioModeAsync: async () => {} }));
