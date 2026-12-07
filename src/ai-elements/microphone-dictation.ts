import type { DictationAdapter } from '@assistant-ui/react';

export interface MicrophoneDictationOptions {
  /** Convert a completed recording to text. */
  transcribe(audio: Blob, signal: AbortSignal): Promise<string>;
  /** Observe the actual microphone track when acquired and released. */
  onMicrophoneChange?(track: MediaStreamTrack): void;
}

/** Captures microphone audio and releases the input before transcription begins. */
export class MicrophoneDictationAdapter implements DictationAdapter {
  static isSupported() {
    return typeof navigator !== 'undefined' && !!navigator.mediaDevices && typeof MediaRecorder !== 'undefined';
  }

  constructor(private readonly options: MicrophoneDictationOptions) {}

  listen(): DictationAdapter.Session {
    const { transcribe, onMicrophoneChange } = this.options;
    const controller = new AbortController();
    const results = new Set<(result: DictationAdapter.Result) => void>();
    const starts = new Set<() => void>();
    const chunks: Blob[] = [];
    let stream: MediaStream | undefined;
    let recorder: MediaRecorder | undefined;
    let stopping = false;
    let resolveEnd: () => void = () => {};
    const ended = new Promise<void>((resolve) => { resolveEnd = resolve; });

    const releaseMicrophone = () => {
      const tracks = stream?.getTracks() ?? [];
      stream = undefined;
      for (const track of tracks) {
        track.stop();
        onMicrophoneChange?.(track);
      }
    };

    const isEnded = () => session.status.type === 'ended';
    function finish(reason: 'stopped' | 'cancelled' | 'error', error?: unknown) {
      if (isEnded()) return;
      session.status = { type: 'ended', reason, error };
      controller.abort();
      releaseMicrophone();
      resolveEnd();
    }

    const fail = (error: unknown) => finish('error', error instanceof DOMException
      ? { code: error.name, message: error.message }
      : error);

    const session: DictationAdapter.Session = {
      status: { type: 'starting' },
      stop() {
        if (stopping || isEnded()) return ended;
        stopping = true;
        if (!recorder || recorder.state === 'inactive') {
          finish('stopped');
        } else {
          try {
            recorder.stop();
          } catch (error) {
            fail(error);
          } finally {
            releaseMicrophone();
          }
        }
        return ended;
      },
      cancel() {
        finish('cancelled');
        if (recorder && recorder.state !== 'inactive') recorder.stop();
      },
      onSpeechStart(listener) {
        starts.add(listener);
        return () => { starts.delete(listener); };
      },
      onSpeechEnd: () => () => {},
      onSpeech(listener) {
        results.add(listener);
        return () => { results.delete(listener); };
      },
    };

    const openMicrophone = async () => {
      const acquired = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (isEnded()) {
        for (const track of acquired.getTracks()) track.stop();
        return;
      }
      stream = acquired;
      recorder = new MediaRecorder(acquired);
      const recording = recorder;
      recording.ondataavailable = ({ data }) => { if (data.size) chunks.push(data); };
      recording.onerror = (event) => fail((event as Event & { error?: DOMException }).error);
      recording.onstop = () => {
        releaseMicrophone();
        if (isEnded() || chunks.length === 0) {
          finish('stopped');
          return;
        }
        const audio = new Blob(chunks, { type: recording.mimeType });
        chunks.length = 0;
        void Promise.resolve().then(() => transcribe(audio, controller.signal)).then((text) => {
          if (isEnded()) return;
          const transcript = text.trim();
          if (transcript) {
            for (const listener of results) listener({ transcript, isFinal: true });
          }
          finish('stopped');
        }).catch(fail);
      };
      recording.start();
      session.status = { type: 'running' };
      for (const track of acquired.getAudioTracks()) onMicrophoneChange?.(track);
      for (const listener of starts) listener();
    };
    void openMicrophone().catch(fail);
    return session;
  }
}
