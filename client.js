window.__ModuleLoader__.load({
  id: 'dsh-full-width-chat',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    // The built-in Session panel floats 280px wide, 8px from the end edge. Keep an
    // additional 16px clear of it. Preserve the full reserve while the transcript can
    // stay at least 400px wide; below that, shrink the reserve to protect readability.
    const RIGHT_RESERVE = 304
    const TRANSCRIPT_INSET = 64
    const COMPOSER_INSET = 32
    const MIN_TRANSCRIPT_WIDTH = 400
    const RESERVE_RAMP_START = RIGHT_RESERVE + TRANSCRIPT_INSET + MIN_TRANSCRIPT_WIDTH

    const styles = [
      '/* Left-filled main conversation with a right-hand reserve for the Session panel.',
      '   Embedded conversations, other panels, and their themes keep their layout. */',
      '[data-conversation-content][data-conversation-variant="main"] {',
      '  --dsh-chat-end-inset: clamp(0px, calc(var(--dsh-conversation-viewport-width) - ' + RESERVE_RAMP_START + 'px), ' + RIGHT_RESERVE + 'px);',
      '  --dsh-chat-content-width: max(0px, calc(var(--dsh-conversation-viewport-width) - var(--dsh-chat-end-inset) - ' + TRANSCRIPT_INSET + 'px));',
      '  --dsh-composer-card-max-width: max(0px, calc(var(--dsh-conversation-viewport-width) - var(--dsh-chat-end-inset) - ' + COMPOSER_INSET + 'px));',
      '}',
      '[data-conversation-content][data-conversation-variant="main"] [data-width-handle] {',
      '  display: none;',
      '}',
    ].join('\n')

    function FullWidthChatStyles() {
      return h('style', { 'data-dsh-full-width-chat': '' }, styles)
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'full-width-chat',
          order: 1000,
        }, FullWidthChatStyles))
      },
    }
  },
})
