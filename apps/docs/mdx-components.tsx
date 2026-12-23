import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs';
import { Callout, FileTree } from 'nextra/components';

// Get the default MDX components
const themeComponents = getThemeComponents();
const ThemeTable = themeComponents.table;

// Wide tables scroll sideways, so keyboard users must be able to focus them.
function ScrollableTable(props: React.ComponentProps<'table'>) {
  return <ThemeTable tabIndex={0} {...props} />;
}

// Merge components
export function useMDXComponents() {
  return {
    ...themeComponents,
    table: ScrollableTable,
    Callout: Callout,
    FileTree: FileTree,
  };
}
