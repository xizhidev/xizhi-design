import type { AutomaticSpeechRecognitionPipeline } from '@huggingface/transformers';

let recognizer: Promise<AutomaticSpeechRecognitionPipeline> | undefined;

async function loadRecognizer() {
  const { env, pipeline } = await import('@huggingface/transformers');
  env.allowLocalModels = false;
  env.backends.onnx.wasm!.numThreads = 1;
  return pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny', {
    device: 'wasm',
    dtype: 'q8',
  });
}

export async function transcribeChinese(audio: Blob, signal: AbortSignal) {
  const context = new AudioContext();
  let decoded: AudioBuffer;
  try {
    decoded = await context.decodeAudioData(await audio.arrayBuffer());
  } finally {
    await context.close();
  }

  const sampleRate = 16_000;
  const resampler = new OfflineAudioContext(1, Math.ceil(decoded.duration * sampleRate), sampleRate);
  const source = resampler.createBufferSource();
  source.buffer = decoded;
  source.connect(resampler.destination);
  source.start();
  const pcm = (await resampler.startRendering()).getChannelData(0);

  signal.throwIfAborted();
  recognizer ??= loadRecognizer().catch((error: unknown) => {
    recognizer = undefined;
    throw error;
  });
  const transcribe = await recognizer;
  signal.throwIfAborted();
  const result = await transcribe(pcm, { language: 'chinese', task: 'transcribe' });
  signal.throwIfAborted();
  return Array.isArray(result) ? result.map(({ text }) => text).join(' ') : result.text;
}
