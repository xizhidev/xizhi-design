import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { storyNameFromExport, toId } from '@storybook/core/csf';
import ts from 'typescript';
import type { Plugin } from 'vite';

const moduleId = 'virtual:xizhi-example-source';
const styles = '@xizhidev/design/styles.css';
const printer = ts.createPrinter();

function unwrap(node: ts.Expression | undefined): ts.Expression | undefined {
  while (node && (ts.isSatisfiesExpression(node) || ts.isAsExpression(node) || ts.isParenthesizedExpression(node))) {
    node = node.expression;
  }
  return node;
}

function property(node: ts.Expression | undefined, name: string) {
  const object = unwrap(node);
  if (!object || !ts.isObjectLiteralExpression(object)) return undefined;
  const entry = object.properties.find((item) => item.name?.getText().replace(/^['"]|['"]$/g, '') === name);
  return entry && ts.isPropertyAssignment(entry) ? unwrap(entry.initializer) : undefined;
}

function packagePath(path: string) {
  const source = path.match(/(?:^|\/)src\/(.+?)(?:\.js)?$/)?.[1];
  if (!path.startsWith('.') || !source) return path;
  if (source === 'ai-elements/index') return '@xizhidev/design/ai-elements';
  if (source === 'components/terminal-view') return '@xizhidev/design/terminal';
  if (source === 'components/message-scroller') return '@xizhidev/design/message-scroller';
  if (source === 'components/questionnaire') return '@xizhidev/design/questionnaire';
  if (source.endsWith('.css')) return '@xizhidev/design/' + source;
  return '@xizhidev/design';
}

function collectDependencies(checker: ts.TypeChecker, roots: ts.Node[], watch: (file: string) => void) {
  const namedImports = new Map<string, Map<string, string>>();
  const imports = new Set<string>([`import "${styles}";`]);
  const declarations = new Set<string>();
  const localStyles = new Set<string>();
  const seen = new Set<ts.Node>();
  const seenFiles = new Set<ts.SourceFile>();

  function addSideEffects(file: ts.SourceFile) {
    if (seenFiles.has(file)) return;
    seenFiles.add(file);
    watch(file.fileName);
    for (const statement of file.statements) {
      if (!ts.isImportDeclaration(statement) || statement.importClause || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
      const path = statement.moduleSpecifier.text;
      if (path.startsWith('.') && packagePath(path) === path && path.endsWith('.css')) {
        const filename = resolve(dirname(file.fileName), path);
        watch(filename);
        localStyles.add(readFileSync(filename, 'utf8'));
      } else {
        imports.add(`import ${JSON.stringify(packagePath(path))};`);
      }
    }
  }

  function addDeclaration(node: ts.Declaration, name: string) {
    if (seen.has(node)) return;
    seen.add(node);
    const file = node.getSourceFile();
    addSideEffects(file);
    if (ts.isImportSpecifier(node) || ts.isImportClause(node) || ts.isNamespaceImport(node)) {
      const clause = ts.isImportClause(node) ? node : ts.isNamespaceImport(node) ? node.parent : node.parent.parent;
      const module = clause.parent.moduleSpecifier;
      if (!ts.isStringLiteral(module)) return;
      const path = module.text;
      const published = packagePath(path);
      if (path.endsWith('?raw')) {
        const filename = resolve(dirname(file.fileName), path.slice(0, -4));
        watch(filename);
        declarations.add(`const ${name} = ${JSON.stringify(readFileSync(filename, 'utf8'))};`);
      } else if (path.startsWith('.') && published === path) {
        const symbol = checker.getSymbolAtLocation(node.name ?? node);
        const target = symbol && checker.getAliasedSymbol(symbol).declarations?.[0];
        if (target) addDeclaration(target, name);
      } else if (ts.isImportSpecifier(node)) {
        const bindings = namedImports.get(published) ?? new Map<string, string>();
        const specifier = node.propertyName ? `${node.propertyName.text} as ${name}` : name;
        const value = clause.isTypeOnly || node.isTypeOnly ? `type ${specifier}` : specifier;
        if (!bindings.has(name) || !value.startsWith('type ')) bindings.set(name, value);
        namedImports.set(published, bindings);
      } else {
        const binding = ts.isNamespaceImport(node) ? node.getText() : name;
        imports.add(`import ${clause.isTypeOnly ? 'type ' : ''}${binding} from ${JSON.stringify(published)};`);
      }
      return;
    }

    visit(node);
    const code = node.getText().replace(/^export\s+(?:default\s+)?/, '');
    if (ts.isVariableDeclaration(node)) {
      const keyword = node.parent.flags & ts.NodeFlags.Const ? 'const'
        : node.parent.flags & ts.NodeFlags.Let ? 'let' : 'var';
      declarations.add(`${keyword} ${code};`);
    } else {
      declarations.add(code);
    }
    if ('name' in node && node.name && ts.isIdentifier(node.name as ts.Node)) {
      const original = (node.name as ts.Identifier).text;
      if (original !== name) declarations.add(`const ${name} = ${original};`);
    }
  }

  function visit(node: ts.Node) {
    if (ts.isIdentifier(node)) {
      const symbol = ts.isShorthandPropertyAssignment(node.parent)
        ? checker.getShorthandAssignmentValueSymbol(node.parent)
        : checker.getSymbolAtLocation(node);
      const declaration = symbol?.declarations?.[0];
      if (declaration && (
        ts.isImportSpecifier(declaration) || ts.isImportClause(declaration) || ts.isNamespaceImport(declaration) ||
        ts.isSourceFile(declaration.parent) ||
        (ts.isVariableDeclaration(declaration) && ts.isSourceFile(declaration.parent.parent.parent))
      ) && declaration.getSourceFile().fileName.startsWith(resolve('stories') + '/')) {
        addDeclaration(declaration, node.text);
      }
    }
    ts.forEachChild(node, visit);
  }

  for (const root of roots) {
    addSideEffects(root.getSourceFile());
    visit(root);
  }

  for (const [path, bindings] of namedImports) {
    imports.add(`import { ${[...bindings.values()].join(', ')} } from ${JSON.stringify(path)};`);
  }
  return { imports, declarations, localStyles };
}

export function collectExampleSources(watch: (file: string) => void = () => {}) {
  const files = ts.sys.readDirectory(resolve('stories'), ['.ts', '.tsx'], undefined, ['**/*.stories.ts', '**/*.stories.tsx']);
  const program = ts.createProgram(files, { jsx: ts.JsxEmit.Preserve, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, noResolve: false, types: [] });
  const checker = program.getTypeChecker();
  const sources: Record<string, string> = {};

  for (const file of files) {
    watch(file);
    const source = program.getSourceFile(file);
    if (!source) continue;
    const defaultExport = source.statements.find(ts.isExportAssignment);
    const expression = unwrap(defaultExport?.expression);
    const meta = expression && ts.isIdentifier(expression)
      ? (checker.getSymbolAtLocation(expression)?.valueDeclaration as ts.VariableDeclaration | undefined)?.initializer
      : expression;
    const id = property(meta, 'id') ?? property(meta, 'title');
    if (!id || !ts.isStringLiteral(id) || id.text.startsWith('设计基础/')) continue;

    for (const statement of source.statements) {
      if (!ts.isVariableStatement(statement) || !statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
      for (const entry of statement.declarationList.declarations) {
        const scenario = unwrap(entry.initializer);
        if (!scenario || !ts.isObjectLiteralExpression(scenario) || !ts.isIdentifier(entry.name)) continue;
        const render = property(scenario, 'render') ?? property(meta, 'render');
        const component = property(meta, 'component');
        const target = render ?? component;
        if (!target) continue;
        const declaration = ts.isIdentifier(target) ? checker.getSymbolAtLocation(target)?.valueDeclaration : undefined;
        const renderFunction = declaration && ts.isFunctionDeclaration(declaration) ? declaration : target;
        const takesProps = !render || !ts.isFunctionLike(renderFunction) || renderFunction.parameters.length > 0;
        const args = takesProps
          ? [property(meta, 'args'), property(scenario, 'args')].filter((node): node is ts.Expression => Boolean(node))
          : [];
        const roots = [target, ...args];
        if (render && args.length && component) roots.push(component);
        const { imports, declarations, localStyles } = collectDependencies(checker, roots, watch);
        const usedNames = new Set(source.statements.flatMap((item) => ts.isVariableStatement(item)
          ? item.declarationList.declarations.map((item) => item.name.getText()) : []));
        const propsName = usedNames.has('exampleProps') ? 'demoProps' : 'exampleProps';
        const inline = ts.isArrowFunction(target) || ts.isFunctionExpression(target);
        const direct = inline && target.parameters.length === 0 && !localStyles.size;
        const renderName = inline ? 'StoryExample' : target.getText();
        if (args.length) {
          const props = args.length === 1 ? args[0].getText() : `{ ${args.map((arg) => '...' + arg.getText()).join(', ')} }`;
          const constraint = component ? ` satisfies Partial<import("react").ComponentProps<typeof ${component.getText()}>>` : '';
          declarations.add(`const ${propsName} = ${props}${constraint};`);
        }
        if (inline && !direct) {
          const annotation = args.length && component
            ? ` satisfies (props: import("react").ComponentProps<typeof ${component.getText()}>) => import("react").ReactNode`
            : '';
          declarations.add(`const ${renderName} = (${target.getText()})${annotation};`);
        }
        const exportName = /\b(?:const|function|class) Example\b/.test([...declarations].join('\n')) ? 'Demo' : 'Example';
        const renderProps = args.length && (!inline || target.parameters.length > 0) ? ` {...${propsName}}` : '';
        const element = `<${renderName}${renderProps} />`;
        const body = localStyles.size ? `<>\n      <style>{${JSON.stringify([...localStyles].join('\n'))}}</style>\n      ${element}\n    </>` : element;
        const code = [
          [...imports].join('\n'),
          ...declarations,
          direct
            ? `export default function ${exportName}() ${ts.isBlock(target.body) ? target.body.getText() : `{ return ${target.body.getText()}; }`}`
            : `export default function ${exportName}() {\n  return (${body});\n}`,
        ].join('\n\n');
        sources[toId(id.text, storyNameFromExport(entry.name.text))] = printer.printFile(ts.createSourceFile('example.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX));
      }
    }
  }
  return sources;
}

export function exampleSourcePlugin(): Plugin {
  const resolvedId = '\0' + moduleId;
  return {
    name: 'xizhi-example-source',
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    load(id) {
      if (id === resolvedId) {
        return `export default ${JSON.stringify(collectExampleSources((file) => this.addWatchFile(file)))};`;
      }
    },
    handleHotUpdate({ file, server, modules }) {
      if (!file.startsWith(resolve('stories') + '/')) return;
      const source = server.moduleGraph.getModuleById(resolvedId);
      if (source) return [...modules, source];
    },
  };
}
