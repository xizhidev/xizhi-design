import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker.js?worker';
import JsonWorker from 'monaco-editor/esm/vs/language/json/json.worker.js?worker';
import TypeScriptWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker.js?worker';

export function getWorker(_moduleId, label) {
  if (label === 'json') return new JsonWorker();
  if (label === 'typescript' || label === 'javascript') return new TypeScriptWorker();
  return new EditorWorker();
}
