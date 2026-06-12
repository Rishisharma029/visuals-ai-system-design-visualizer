'use client';

import { useEffect } from 'react';
import { useCanvasStore } from '@/app/stores/canvasStore';

export const useKeyboardShortcuts = () => {
  const { undo, redo, duplicateNode, selectedNodeId } = useCanvasStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't fire shortcuts if the user is typing in an input, textarea, or contentEditable element
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'z':
            e.preventDefault();
            if (e.shiftKey) {
              redo();
            } else {
              undo();
            }
            break;
          case 'y':
            e.preventDefault();
            redo();
            break;
          case 'd':
            e.preventDefault();
            if (selectedNodeId) {
              duplicateNode(selectedNodeId);
            }
            break;
          case 'k':
            e.preventDefault();
            window.dispatchEvent(new CustomEvent('open-command-palette'));
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, duplicateNode, selectedNodeId]);
};

export default useKeyboardShortcuts;
