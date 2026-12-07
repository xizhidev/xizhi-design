import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { DocsContainer, type DocsContainerProps } from '@storybook/blocks';
import { themes } from '@storybook/theming';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';

const DarkDocs = createContext(false);
export const useDarkDocs = () => useContext(DarkDocs);

export function ThemeDocsContainer({ context, children }: PropsWithChildren<DocsContainerProps>) {
  const [dark, setDark] = useState(() => {
    const globals = new URLSearchParams(window.location.search).get('globals');
    return globals?.split(';').includes('theme:dark') ?? false;
  });

  useEffect(() => {
    function update({ globals }: { globals: { theme?: string } }) {
      setDark(globals.theme === 'dark');
    }
    context.channel.on(GLOBALS_UPDATED, update);
    return () => context.channel.off(GLOBALS_UPDATED, update);
  }, [context.channel]);

  return (
    <DarkDocs.Provider value={dark}>
      <div data-xizhi-docs-theme={dark ? 'dark' : 'light'} className={dark ? 'dark' : undefined}>
        <DocsContainer context={context} theme={dark ? themes.dark : themes.light}>
          {children}
        </DocsContainer>
      </div>
    </DarkDocs.Provider>
  );
}
