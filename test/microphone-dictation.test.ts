import { afterEach, expect, test } from 'bun:test';
import { MicrophoneDictationAdapter } from '../src/ai-elements/microphone-dictation.js';

class TestTrack {
  readyState = 'live';

  stop() {
    this.readyState = 'ended';
  }
}

class TestRecorder {
  state = 'inactive';
  mimeType = 'audio/webm';
  ondataavailable?: (event: { data: Blob }) => void;
  onstop?: () => void;

  start() { this.state = 'recording'; }

  stop() {
    this.state = 'inactive';
    queueMicrotask(() => {
      this.ondataavailable?.({ data: new Blob(['audio']) });
      this.onstop?.();
    });
  }
}

const defaultRecorder = Object.getOwnPropertyDescriptor(globalThis, 'MediaRecorder');
const defaultDevices = Object.getOwnPropertyDescriptor(navigator, 'mediaDevices');

afterEach(() => {
  if (defaultRecorder) Object.defineProperty(globalThis, 'MediaRecorder', defaultRecorder);
  else Reflect.deleteProperty(globalThis, 'MediaRecorder');
  if (defaultDevices) Object.defineProperty(navigator, 'mediaDevices', defaultDevices);
  else Reflect.deleteProperty(navigator, 'mediaDevices');
});

function setMicrophone(getUserMedia: () => Promise<unknown>) {
  Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia }, configurable: true });
  Object.defineProperty(globalThis, 'MediaRecorder', { value: TestRecorder, configurable: true });
}

test('releases the microphone before transcription and reports the resulting text', async () => {
  const track = new TestTrack();
  setMicrophone(async () => ({ getTracks: () => [track], getAudioTracks: () => [track] }));
  const states: string[] = [];
  const adapter = new MicrophoneDictationAdapter({
    onMicrophoneChange: (activeTrack) => states.push(activeTrack.readyState),
    async transcribe(audio) {
      expect(track.readyState).toBe('ended');
      expect(await audio.text()).toBe('audio');
      return '真实麦克风测试';
    },
  });
  const session = adapter.listen();
  const transcripts: string[] = [];
  session.onSpeech(({ transcript }) => transcripts.push(transcript));
  await new Promise<void>((resolve) => { session.onSpeechStart(resolve); });

  const stopped = session.stop();
  expect(track.readyState).toBe('ended');
  await stopped;
  expect(states).toEqual(['live', 'ended']);
  expect(transcripts).toEqual(['真实麦克风测试']);
});

test('stopping while permission is pending releases the track if access arrives later', async () => {
  const track = new TestTrack();
  const stream = { getTracks: () => [track] };
  let grant = () => {};
  setMicrophone(() => new Promise((resolve) => { grant = () => resolve(stream); }));
  const adapter = new MicrophoneDictationAdapter({
    async transcribe() { throw new Error('A canceled recording must never be transcribed'); },
  });
  const session = adapter.listen();
  await session.stop();
  grant();
  await Bun.sleep(0);

  expect(track.readyState).toBe('ended');
  expect(session.status).toMatchObject({ type: 'ended', reason: 'stopped' });
});
