import { createRef } from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';

import { ScrollArea } from '@/components/ui/scroll-area';

describe('ScrollArea', () => {
  it('forwards the ref to the scrollable viewport', () => {
    const viewportRef = createRef<HTMLDivElement>();

    render(
      <ScrollArea ref={viewportRef} className="h-40">
        <div>Conteudo</div>
      </ScrollArea>,
    );

    expect(viewportRef.current).not.toBeNull();
    expect(viewportRef.current?.dataset.slot).toBe('scroll-area-viewport');
    expect(viewportRef.current?.textContent).toContain('Conteudo');
  });
});